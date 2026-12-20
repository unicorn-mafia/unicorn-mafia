"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import posthog from "posthog-js";
import type { StartupEvent, EventTopic } from "../../_types/startup-events";
import { EVENT_TOPICS } from "../../_types/startup-events";
import {
  countryFlag,
  countryName,
  eventMonth,
  lastDay,
  monthLabel,
  regionOf,
  REGION_LABELS,
  REGIONS,
  sortKey,
  type Region,
} from "../../_lib/startup-events";
import { YearTimeline } from "./year-timeline";
import { EventRow } from "./event-row";

// Leaflet reads window on import, so the map renders on the client only.
const EventsMap = dynamic(() => import("./events-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] md:h-[400px] bg-neutral-100 border border-neutral-300" />
  ),
});

const TOPIC_LABELS: Record<EventTopic, string> = {
  general: "General",
  ai: "AI",
  developers: "Developers",
  investors: "Investors",
  fintech: "Fintech",
  deeptech: "Deep tech",
  climate: "Climate",
  crypto: "Crypto",
  hackathon: "Hackathons",
  mobile: "Mobile",
  marketing: "Marketing",
};

const AOE_OFFSET_MS = 12 * 60 * 60 * 1000;

export function EventsExplorer({ events }: { events: StartupEvent[] }) {
  const [query, setQuery] = useState("");
  const [topics, setTopics] = useState<EventTopic[]>([]);
  const [country, setCountry] = useState("all");
  const [region, setRegion] = useState<Region | "all">("all");
  const [showPast, setShowPast] = useState(false);
  // Unknown until mount, so the server render lists every event for crawlers.
  const [today, setToday] = useState<string | null>(null);
  // The timeline's "today" marker shows the visitor's own date instead.
  const [localToday, setLocalToday] = useState<string | null>(null);

  // "Today" is the date at UTC-12 (Anywhere on Earth): an event hides only
  // once its last day has ended in every timezone, so a Las Vegas event is not
  // hidden while it is still running there. A tab left open overnight
  // refreshes at whichever comes first: AoE midnight or local midnight.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      const now = new Date();
      const aoe = new Date(now.getTime() - AOE_OFFSET_MS);
      setToday(aoe.toISOString().slice(0, 10));
      setLocalToday(
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
      );
      clearTimeout(timer);
      const nextAoeMidnight =
        Date.UTC(
          aoe.getUTCFullYear(),
          aoe.getUTCMonth(),
          aoe.getUTCDate() + 1,
        ) + AOE_OFFSET_MS;
      const nextLocalMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
      ).getTime();
      const next = Math.min(nextAoeMidnight, nextLocalMidnight);
      timer = setTimeout(refresh, next - now.getTime() + 1000);
    };
    refresh();
    // Timers are throttled in background tabs, so also refresh on return.
    window.addEventListener("focus", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const sorted = useMemo(
    () => [...events].sort((a, b) => sortKey(a).localeCompare(sortKey(b))),
    [events],
  );

  // Timeline covers the year most events fall in; the list still shows every event.
  const year = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of events) {
      const y = sortKey(e).slice(0, 4);
      counts.set(y, (counts.get(y) ?? 0) + 1);
    }
    return Number([...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]);
  }, [events]);

  const usedTopics = useMemo(
    () => EVENT_TOPICS.filter((t) => events.some((e) => e.topics.includes(t))),
    [events],
  );

  const countries = useMemo(
    () =>
      [...new Set(events.map((e) => e.country))]
        .filter((c) => region === "all" || regionOf(c) === region)
        .sort((a, b) => countryName(a).localeCompare(countryName(b))),
    [events, region],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((e) => {
      if (!showPast && today && lastDay(e) < today) return false;
      if (region !== "all" && regionOf(e.country) !== region) return false;
      if (country !== "all" && e.country !== country) return false;
      if (topics.length && !topics.some((t) => e.topics.includes(t)))
        return false;
      if (
        q &&
        ![e.name, e.city, countryName(e.country), e.description]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [sorted, query, topics, region, country, showPast, today]);

  const byMonth = useMemo(() => {
    const groups = new Map<string, StartupEvent[]>();
    for (const e of filtered) {
      const m = eventMonth(e);
      if (!groups.has(m)) groups.set(m, []);
      groups.get(m)!.push(e);
    }
    return [...groups.entries()];
  }, [filtered]);

  const pastCount = today ? sorted.filter((e) => lastDay(e) < today).length : 0;

  const toggleTopic = (t: EventTopic) => {
    posthog.capture("startup_events_topic_toggled", { topic: t });
    setTopics((cur) =>
      cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t],
    );
  };

  const filtersActive =
    query || topics.length || country !== "all" || region !== "all";

  const chooseRegion = (r: Region | "all") => {
    posthog.capture("startup_events_region_selected", { region: r });
    setRegion(r);
    setCountry("all");
  };

  return (
    <>
      <section className="px-6 md:px-12 lg:px-20 py-4 border-b border-neutral-300">
        <div className="max-w-6xl mx-auto flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex border border-neutral-900"
              role="group"
              aria-label="Region"
            >
              {(["all", ...REGIONS] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => chooseRegion(r)}
                  aria-pressed={region === r}
                  className={`px-3 py-1.5 text-[10px] font-body tracking-wide uppercase transition-colors ${
                    region === r
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {r === "all" ? "Everywhere" : REGION_LABELS[r]}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search events or cities"
              aria-label="Search events"
              className="border border-neutral-300 px-3 py-1.5 text-xs font-body w-full sm:w-64 focus:outline-none focus:border-neutral-900"
            />
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label="Filter by country"
              className="border border-neutral-300 px-2 py-1.5 text-xs font-body bg-white focus:outline-none focus:border-neutral-900"
            >
              <option value="all">All countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {countryFlag(c)} {countryName(c)}
                </option>
              ))}
            </select>
            {pastCount > 0 && (
              <label className="flex items-center gap-1.5 text-[10px] font-body tracking-wide text-neutral-600 uppercase cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPast}
                  onChange={(e) => setShowPast(e.target.checked)}
                  className="accent-neutral-900"
                />
                show past ({pastCount})
              </label>
            )}
            {filtersActive ? (
              <button
                onClick={() => {
                  setQuery("");
                  setTopics([]);
                  setCountry("all");
                  setRegion("all");
                }}
                className="text-[10px] font-body tracking-wide uppercase text-neutral-500 underline hover:text-neutral-900"
              >
                clear
              </button>
            ) : null}
          </div>
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Topics"
          >
            {usedTopics.map((t) => {
              const on = topics.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => toggleTopic(t)}
                  aria-pressed={on}
                  className={`px-2.5 py-1 text-[10px] font-body tracking-wide uppercase border transition-colors ${
                    on
                      ? "bg-neutral-900 text-white border-neutral-900"
                      : "border-neutral-300 text-neutral-600 hover:border-neutral-600"
                  }`}
                >
                  {TOPIC_LABELS[t]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-20 py-6 border-b border-neutral-300">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs font-body tracking-widest uppercase text-neutral-500 mb-3 flex flex-wrap justify-between gap-x-4 gap-y-1">
            <span>where</span>
            <span className="normal-case tracking-normal text-neutral-400">
              filled pin: dates confirmed · hollow pin: TBC
            </span>
          </h2>
          <EventsMap events={filtered} />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-20 py-6 border-b border-neutral-300">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs font-body tracking-widest uppercase text-neutral-500 mb-3">
            {year} at a glance
          </h2>
          <YearTimeline events={filtered} year={year} today={localToday} />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-20 py-6">
        <div className="max-w-6xl mx-auto">
          {byMonth.length === 0 ? (
            <p className="text-sm font-body text-neutral-500 py-12 text-center">
              No events match these filters.
            </p>
          ) : (
            byMonth.map(([month, list]) => (
              <div key={month} className="mb-8">
                <h2 className="text-xs font-body tracking-widest uppercase text-neutral-900 border-b border-neutral-900 pb-1 mb-1 flex justify-between">
                  <span>{monthLabel(month)}</span>
                  <span className="text-neutral-400">{list.length}</span>
                </h2>
                <ul>
                  {list.map((e) => (
                    <EventRow
                      key={e.slug}
                      event={e}
                      topicLabels={TOPIC_LABELS}
                    />
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}

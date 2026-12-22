"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { eventStart, isSameDay, loadEvents } from "../_lib/calendar-data";
import type { CalendarEvent } from "../_types/calendar";
import { EventListItem } from "../_components/calendar/event-list-item";
import { EventCard } from "../_components/calendar/event-card";
import { MiniCalendar } from "../_components/calendar/mini-calendar";
import {
  CalendarView,
  type CalendarMode,
} from "../_components/calendar/calendar-view";
import PageHeader from "../_components/page/page-header";
import Segmented from "../_components/page/segmented";

type SourceFilter = "all" | "um" | "community";
type ViewMode = "list" | "grid" | "calendar";

const VIEWS = [
  {
    value: "list",
    label: "List view",
    icon: <ViewIcon d="M2 3h12v2H2V3zm0 4h12v2H2V7zm0 4h12v2H2v-2z" />,
  },
  {
    value: "grid",
    label: "Grid view",
    icon: <ViewIcon d="M1 1h6v6H1V1zm8 0h6v6H9V1zM1 9h6v6H1V9zm8 0h6v6H9V9z" />,
  },
  {
    value: "calendar",
    label: "Calendar view",
    icon: (
      <ViewIcon d="M4 1v1.5H2v12h12v-12h-2V1h-1.5v1.5h-5V1H4zm-.5 5h9v7h-9V6z" />
    ),
  },
] as const;

const SOURCES = [
  { value: "all", label: "All" },
  { value: "um", label: "Unicorn Mafia" },
  { value: "community", label: "Community" },
] as const;

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

function ViewIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="size-4" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function groupEventsByDate(events: CalendarEvent[]) {
  const groups: { label: string; events: CalendarEvent[] }[] = [];
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const grouped = new Map<string, CalendarEvent[]>();

  for (const event of events) {
    const date = eventStart(event);
    const dayKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    if (!grouped.has(dayKey)) grouped.set(dayKey, []);
    grouped.get(dayKey)!.push(event);
  }

  for (const [, dayEvents] of grouped) {
    const date = eventStart(dayEvents[0]);

    let label: string;
    if (isSameDay(date, today)) {
      label = "Today";
    } else if (isSameDay(date, tomorrow)) {
      label = "Tomorrow";
    } else {
      label = date.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
    }

    groups.push({ label, events: dayEvents });
  }

  return groups;
}

export default function EventsPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showUpcomingOnly, setShowUpcomingOnly] = useState(true);
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [calendarMode, setCalendarMode] = useState<CalendarMode>("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await loadEvents();
        setEvents(data.events);
      } catch (err) {
        console.error("Failed to load events:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get("filter") ?? params.get("source");
    if (f === "um") setSourceFilter("um");
    const v = params.get("view");
    if (v === "grid" || v === "list" || v === "calendar") setViewMode(v);
    const cm = params.get("cal");
    if (cm === "week" || cm === "month") setCalendarMode(cm);
    const w = params.get("w");
    if (w !== null) {
      const n = parseInt(w, 10);
      if (!isNaN(n)) setWeekOffset(n);
    }
    const m = params.get("m");
    if (m !== null) {
      const n = parseInt(m, 10);
      if (!isNaN(n)) setMonthOffset(n);
    }
  }, []);

  // Persist view state to URL so refresh keeps state
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (viewMode === "list") params.delete("view");
    else params.set("view", viewMode);

    if (viewMode === "calendar") {
      if (calendarMode === "week") params.delete("cal");
      else params.set("cal", calendarMode);
      if (calendarMode === "week" && weekOffset !== 0) {
        params.set("w", String(weekOffset));
      } else {
        params.delete("w");
      }
      if (calendarMode === "month" && monthOffset !== 0) {
        params.set("m", String(monthOffset));
      } else {
        params.delete("m");
      }
    } else {
      params.delete("cal");
      params.delete("w");
      params.delete("m");
    }

    const qs = params.toString();
    const newUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    window.history.replaceState(null, "", newUrl);
  }, [viewMode, calendarMode, weekOffset, monthOffset]);

  const filteredEvents = useMemo(() => {
    const now = new Date();
    let result = events;

    if (showUpcomingOnly) {
      result = result.filter((e) => eventStart(e) >= now);
    }

    if (sourceFilter === "um") {
      result = result.filter((e) => e.hostedByUM);
    } else if (sourceFilter === "community") {
      result = result.filter((e) => !e.hostedByUM);
    }

    if (selectedDate) {
      result = result.filter((e) => isSameDay(eventStart(e), selectedDate));
    }

    // Always sort nearest first (ascending by date)
    return [...result].sort(
      (a, b) => eventStart(a).getTime() - eventStart(b).getTime(),
    );
  }, [events, showUpcomingOnly, sourceFilter, selectedDate]);

  const groupedEvents = useMemo(
    () => groupEventsByDate(filteredEvents),
    [filteredEvents],
  );

  const inCalendar = viewMode === "calendar";
  // ElevenLabs sponsorship, expires 2026-09-27
  const now = new Date();
  const showElevenLabs =
    now >= new Date("2026-03-31T00:00:00Z") &&
    now < new Date("2026-09-30T00:00:00Z");

  let content;
  if (loading) {
    content = (
      <div
        className="grid gap-2 md:gap-4"
        role="status"
        aria-label="Loading events"
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-tile bg-fog motion-reduce:animate-none"
          />
        ))}
      </div>
    );
  } else if (error) {
    content = (
      <div className="grid justify-items-start gap-6 rounded-tile bg-fog p-6 md:p-12">
        <h2 className="bit-m">Events didn&apos;t load</h2>
        <p>Check your connection, then reload the page.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={cn("pill", FOCUS)}
        >
          Reload
        </button>
      </div>
    );
  } else if (inCalendar) {
    content = (
      <CalendarView
        events={events.filter((e) =>
          sourceFilter === "um"
            ? e.hostedByUM
            : sourceFilter === "community"
              ? !e.hostedByUM
              : true,
        )}
        mode={calendarMode}
        onModeChange={setCalendarMode}
        weekOffset={weekOffset}
        monthOffset={monthOffset}
        onPrev={() => {
          if (calendarMode === "week") setWeekOffset((w) => w - 1);
          else setMonthOffset((m) => m - 1);
        }}
        onNext={() => {
          if (calendarMode === "week") setWeekOffset((w) => w + 1);
          else setMonthOffset((m) => m + 1);
        }}
        onToday={() => {
          if (calendarMode === "week") setWeekOffset(0);
          else setMonthOffset(0);
        }}
      />
    );
  } else if (filteredEvents.length === 0) {
    content = (
      <div className="grid justify-items-start gap-6 rounded-tile bg-fog p-6 md:p-12">
        <h2 className="bit-m">Nothing here yet</h2>
        <p>
          {showUpcomingOnly
            ? "No upcoming events match. Past ones are still here to look through."
            : "No events match. Try another date or filter."}
        </p>
        {showUpcomingOnly && (
          <button
            type="button"
            onClick={() => setShowUpcomingOnly(false)}
            className={cn("pill", FOCUS)}
          >
            Show past events
          </button>
        )}
      </div>
    );
  } else if (viewMode === "list") {
    content = (
      <div className="grid gap-2 md:gap-4">
        {groupedEvents.map((group) => (
          <section
            key={eventStart(group.events[0]).toDateString()}
            className="grid gap-4 rounded-tile bg-fog p-4 md:grid-cols-[176px_minmax(0,1fr)] md:p-8"
          >
            <h2 className="bit-m px-4 pt-4 md:px-0">{group.label}</h2>
            <div>
              {group.events.map((event) => (
                <EventListItem key={event.id} event={event} />
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  } else {
    content = (
      <div className="grid gap-2 sm:grid-cols-2 md:gap-4 wide:grid-cols-3">
        {filteredEvents.map((event, i) => (
          <EventCard key={event.id} event={event} index={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Events">
        <p>London tech events, including the ones we host.</p>
        {showElevenLabs && (
          <a
            href="https://elevenlabs.io"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-2 justify-self-start rounded-control bg-fog px-4 py-2 text-sm hover:bg-fog-deep",
              FOCUS,
            )}
          >
            Powered by
            <Image
              src="/elevenlabs-logo.svg"
              alt="ElevenLabs"
              width={100}
              height={12}
              className="h-3 w-auto"
            />
          </a>
        )}
      </PageHeader>

      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Segmented
            label="Who hosts"
            options={SOURCES}
            value={sourceFilter}
            onChange={setSourceFilter}
          />
          <Segmented
            label="View"
            options={VIEWS}
            value={viewMode}
            onChange={setViewMode}
          />
          {/* The calendar always shows past and future days */}
          {!inCalendar && (
            <button
              type="button"
              role="switch"
              aria-checked={showUpcomingOnly}
              onClick={() => setShowUpcomingOnly((v) => !v)}
              className={cn(
                "flex h-12 cursor-pointer items-center gap-3 rounded-control px-2 text-[15px] font-semibold",
                FOCUS,
              )}
            >
              <span
                className={cn(
                  "h-6 w-10 rounded-full p-1",
                  showUpcomingOnly ? "bg-black" : "bg-neutral-400",
                )}
              >
                <span
                  className={cn(
                    "block size-4 rounded-full bg-white transition-transform",
                    showUpcomingOnly && "translate-x-4",
                  )}
                />
              </span>
              Upcoming only
            </button>
          )}
          {!inCalendar && !loading && !error && (
            <p
              className="flex gap-4 text-[15px] text-soft lg:ml-auto"
              aria-live="polite"
            >
              {filteredEvents.length}{" "}
              {filteredEvents.length === 1 ? "event" : "events"}
              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="cursor-pointer text-black underline underline-offset-4"
                >
                  Clear date
                </button>
              )}
            </p>
          )}
        </div>

        <div
          className={cn(
            "grid items-start gap-4",
            !inCalendar && "lg:grid-cols-[minmax(0,1fr)_320px]",
          )}
        >
          <div className="min-w-0">{content}</div>

          {!inCalendar && (
            <aside className="sticky top-24 hidden gap-4 lg:grid">
              <MiniCalendar
                events={events}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
              <Link
                href="/l"
                className={cn(
                  "grid gap-4 rounded-tile bg-horn-mint p-8 text-[17px] leading-6",
                  FOCUS,
                )}
              >
                <span className="bit-m">London</span>
                See events on the map
              </Link>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

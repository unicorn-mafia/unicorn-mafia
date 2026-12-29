"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  NO_FILTERS,
  filtersFromParams,
  filtersToParams,
  matches,
  visibleLocations,
} from "../../_lib/world-filters";
import {
  ACCESS,
  ANYWHERE,
  COSTS,
  REGIONS,
  TYPES,
  cityKey,
  type Filters,
  type Place,
  type PlaceType,
} from "../../_types/world";
import { PlaceCard } from "./place-card";
import type { MapPoint } from "./world-map";

const WorldMap = dynamic(() => import("./world-map"), { ssr: false });

const SUGGEST_URL =
  "https://github.com/unicorn-mafia/unicorn-mafia/edit/main/public/communities-data.yaml";

const TYPE_KEYS = Object.keys(TYPES) as PlaceType[];

const control =
  "h-8 border border-neutral-300 bg-white px-2 text-xs text-neutral-900 hover:border-neutral-900";

function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | "";
  options: [T, string][];
  onChange: (value: T | "") => void;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as T | "")}
      className={`${control} min-w-0 ${value ? "border-neutral-900 font-bold" : ""}`}
    >
      <option value="">{label}</option>
      {options.map(([key, text]) => (
        <option key={key} value={key}>
          {text}
        </option>
      ))}
    </select>
  );
}

export function WorldDirectoryFromUrl({ places }: { places: Place[] }) {
  return (
    <WorldDirectory places={places} urlQuery={useSearchParams().toString()} />
  );
}

const parse = (query = "") => filtersFromParams(new URLSearchParams(query));

export function WorldDirectory({
  places,
  urlQuery,
}: {
  places: Place[];
  urlQuery?: string;
}) {
  const [filters, setFilters] = useState(() => parse(urlQuery));
  const [view, setView] = useState<"map" | "list">("map");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const update = useCallback(
    (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch })),
    [],
  );
  const selectCities = useCallback(
    (cities: string[]) => update({ cities }),
    [update],
  );

  useEffect(() => {
    const query = filtersToParams(filters);
    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname,
    );
  }, [filters]);

  // Follows links and the back button. `urlQuery` lags behind the replaceState
  // above, so a value the address bar has moved past is our own write.
  useEffect(() => {
    if (urlQuery === undefined) return;
    const next = parse(urlQuery);
    const query = filtersToParams(next);
    if (
      query === filtersToParams(parse(window.location.search)) &&
      query !== filtersToParams(filters)
    )
      setFilters(next);
  }, [urlQuery, filters]);

  const shown = useMemo(
    () => places.filter((p) => matches(p, filters)),
    [places, filters],
  );

  const typeCounts = useMemo(() => {
    const counts = {} as Record<PlaceType, number>;
    for (const p of places)
      if (matches(p, { ...filters, types: [] }))
        counts[p.type] = (counts[p.type] ?? 0) + 1;
    return counts;
  }, [places, filters]);

  // Other cities stay on the map when one is selected, so you can hop between them.
  const points = useMemo<MapPoint[]>(() => {
    const anyCity = { ...filters, cities: [] };
    return places
      .filter((p) => matches(p, anyCity))
      .flatMap((p) =>
        visibleLocations(p, anyCity).map((l) => ({
          placeId: p.id,
          type: p.type,
          city: l.city,
          country: l.country,
          lat: l.lat,
          lng: l.lng,
        })),
      );
  }, [places, filters]);

  const cityCount = useMemo(
    () => new Set(points.map((p) => `${p.city}, ${p.country}`)).size,
    [points],
  );

  const toggleType = (type: PlaceType) =>
    update({
      types: filters.types.includes(type)
        ? filters.types.filter((t) => t !== type)
        : [...filters.types, type],
    });

  const filtered = filtersToParams(filters) !== "";

  return (
    <div className="flex flex-col font-body md:h-[calc(100vh-10rem)] md:min-h-[36rem]">
      <header className="flex flex-col gap-3 border-b border-neutral-300 p-4">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h1 className="font-title text-3xl leading-none text-neutral-900">
              Where to build
            </h1>
            <p className="mt-1 text-xs text-neutral-600">
              Hacker houses, hubs, programmes and communities for builders
              around the world.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={SUGGEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-900 underline underline-offset-4"
            >
              Suggest a place
            </a>
            <div className="flex" role="group" aria-label="View">
              {(["map", "list"] as const).map((v) => (
                <button
                  key={v}
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`h-8 cursor-pointer border border-neutral-900 px-3 text-xs ${
                    view === v
                      ? "bg-neutral-900 text-white"
                      : "bg-white text-neutral-900"
                  }`}
                >
                  {v === "map" ? "Map" : "List"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto md:flex-wrap">
          {TYPE_KEYS.map((type) => {
            const on = filters.types.includes(type);
            return (
              <button
                key={type}
                aria-pressed={on}
                onClick={() => toggleType(type)}
                className={`flex h-8 shrink-0 cursor-pointer items-center gap-2 border px-2.5 text-xs text-neutral-900 ${
                  on
                    ? "border-neutral-900 bg-neutral-100 font-bold"
                    : "border-neutral-300 hover:border-neutral-900"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: TYPES[type].color }}
                />
                {TYPES[type].label}
                <span className="font-normal text-neutral-600">
                  {typeCounts[type] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 items-center gap-2 md:flex md:flex-wrap">
          <input
            type="search"
            aria-label="Search"
            placeholder="Search name, city or focus"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            className={`${control} col-span-2 md:w-60`}
          />
          <Select
            label="Region"
            value={filters.region}
            options={[...REGIONS, ANYWHERE].map(
              (r) => [r, r] as [typeof r, string],
            )}
            onChange={(region) => update({ region, cities: [] })}
          />
          <Select
            label="Cost"
            value={filters.cost}
            options={Object.entries(COSTS) as [keyof typeof COSTS, string][]}
            onChange={(cost) => update({ cost })}
          />
          <Select
            label="How to get in"
            value={filters.access}
            options={Object.entries(ACCESS) as [keyof typeof ACCESS, string][]}
            onChange={(access) => update({ access })}
          />
          <label className="flex h-8 cursor-pointer items-center gap-2 text-xs text-neutral-900">
            <input
              type="checkbox"
              checked={filters.liveIn}
              onChange={(e) => update({ liveIn: e.target.checked })}
              className="accent-neutral-900"
            />
            Live-in
          </label>
          {filters.cities.length > 0 && (
            <button
              onClick={() => selectCities([])}
              className="col-span-2 min-h-8 cursor-pointer bg-neutral-900 px-2.5 text-xs text-white"
            >
              {filters.cities[0]}
              {filters.cities.length > 1 &&
                ` + ${filters.cities.length - 1} more`}{" "}
              <span aria-hidden="true">×</span>
              <span className="sr-only">Clear location</span>
            </button>
          )}
          {filtered && (
            <button
              onClick={() => setFilters(NO_FILTERS)}
              className="h-8 cursor-pointer justify-self-start text-xs text-neutral-900 underline underline-offset-4"
            >
              Clear all
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-col-reverse md:min-h-0 md:flex-1 md:flex-row">
        <section
          aria-label="Listings"
          className={`flex flex-col md:min-h-0 md:flex-1 ${
            view === "map" ? "md:w-96 md:flex-none md:border-r" : ""
          } border-neutral-300`}
        >
          <p
            aria-live="polite"
            className="border-b border-neutral-200 px-4 py-2 text-[11px] text-neutral-600"
          >
            {shown.length} of {places.length} listings
            {!filters.cities.length &&
              cityCount > 0 &&
              ` in ${cityCount} cities`}
          </p>
          {shown.length ? (
            <ul
              className={`md:min-h-0 md:flex-1 md:overflow-y-auto ${
                view === "list"
                  ? "grid auto-rows-max sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : ""
              }`}
            >
              {shown.map((p) => (
                <PlaceCard
                  key={p.id}
                  place={p}
                  matching={visibleLocations(p, filters)}
                  onHover={setHoveredId}
                  onSelectCity={(city) =>
                    update({
                      cities: [city],
                      // Cards also list cities outside the chosen region.
                      region: p.locations.some(
                        (l) =>
                          cityKey(l) === city && l.region === filters.region,
                      )
                        ? filters.region
                        : "",
                    })
                  }
                />
              ))}
            </ul>
          ) : (
            <p className="p-4 text-xs text-neutral-700">
              Nothing matches those filters. Clear one, or suggest a place we
              have missed.
            </p>
          )}
        </section>

        {view === "map" && (
          // `isolate` keeps Leaflet's z-index stack below the navbar overlays.
          <div className="relative isolate h-80 border-b border-neutral-300 md:h-auto md:flex-1 md:border-b-0">
            <WorldMap
              points={points}
              selectedCities={filters.cities}
              highlightedId={hoveredId}
              onSelectCities={selectCities}
            />
          </div>
        )}
      </div>
    </div>
  );
}

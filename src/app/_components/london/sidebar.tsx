"use client";

import { useMemo, useState, useCallback } from "react";
import type { LondonLocation, LocationCategory } from "../../_types/london";
import { CATEGORY_META } from "../../_types/london";
import { geocodeSearch } from "../../_lib/london-data";
import { cn } from "@/lib/utils";
import { CategoryChips } from "./category-chips";

interface SidebarProps {
  locations: LondonLocation[];
  activeCategories: Set<LocationCategory>;
  onToggleCategory: (cat: LocationCategory) => void;
  selectedLocation: LondonLocation | null;
  onSelectLocation: (loc: LondonLocation) => void;
  onSearchArea: (center: { lat: number; lng: number } | null) => void;
  searchCenter: { lat: number; lng: number } | null;
  nearbyIds: Set<string>;
}

const CATEGORY_ORDER: LocationCategory[] = [
  "coworking",
  "vc",
  "startup",
  "bigtech",
];

const FIELD =
  "h-12 w-full min-w-0 rounded-inner bg-white px-4 text-base placeholder:text-soft focus:outline-3 focus:outline-horn-blue";

export function Sidebar({
  locations,
  activeCategories,
  onToggleCategory,
  selectedLocation,
  onSelectLocation,
  onSearchArea,
  searchCenter,
  nearbyIds,
}: SidebarProps) {
  const [search, setSearch] = useState("");
  const [postcodeQuery, setPostcodeQuery] = useState("");
  const [postcodeLabel, setPostcodeLabel] = useState("");
  const [searching, setSearching] = useState(false);

  const filtered = useMemo(() => {
    let result = locations.filter((loc) => activeCategories.has(loc.category));
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (loc) =>
          loc.name.toLowerCase().includes(q) ||
          loc.area.toLowerCase().includes(q) ||
          (loc.tagline || "").toLowerCase().includes(q) ||
          (loc.stages || "").toLowerCase().includes(q),
      );
    }
    // If searching by area, show nearby first
    if (searchCenter) {
      result.sort((a, b) => {
        const aNear = nearbyIds.has(a.id) ? 0 : 1;
        const bNear = nearbyIds.has(b.id) ? 0 : 1;
        return aNear - bNear;
      });
    }
    return result;
  }, [locations, activeCategories, search, searchCenter, nearbyIds]);

  const grouped = useMemo(() => {
    if (searchCenter) {
      // When searching by area, show nearby vs far
      const nearby = filtered.filter((l) => nearbyIds.has(l.id));
      const far = filtered.filter((l) => !nearbyIds.has(l.id));
      const groups: {
        category: string;
        label: string;
        items: LondonLocation[];
        dimmed?: boolean;
      }[] = [];
      if (nearby.length)
        groups.push({ category: "nearby", label: "Nearby", items: nearby });
      if (far.length)
        groups.push({
          category: "other",
          label: "Further away",
          items: far,
          dimmed: true,
        });
      return groups;
    }
    const groups: {
      category: string;
      label: string;
      items: LondonLocation[];
      dimmed?: boolean;
    }[] = [];
    for (const cat of CATEGORY_ORDER) {
      const items = filtered.filter((l) => l.category === cat);
      if (items.length > 0)
        groups.push({
          category: cat,
          label: CATEGORY_META[cat].label,
          items,
        });
    }
    return groups;
  }, [filtered, searchCenter, nearbyIds]);

  const handlePostcodeSearch = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!postcodeQuery.trim()) {
        onSearchArea(null);
        setPostcodeLabel("");
        return;
      }
      setSearching(true);
      try {
        const result = await geocodeSearch(postcodeQuery);
        if (result) {
          onSearchArea({ lat: result.lat, lng: result.lng });
          setPostcodeLabel(result.label);
        } else {
          setPostcodeLabel("Postcode not found");
          onSearchArea(null);
        }
      } finally {
        setSearching(false);
      }
    },
    [postcodeQuery, onSearchArea],
  );

  const clearPostcode = useCallback(() => {
    setPostcodeQuery("");
    setPostcodeLabel("");
    onSearchArea(null);
  }, [onSearchArea]);

  return (
    <div className="flex h-full flex-col gap-4 rounded-tile bg-fog p-4">
      <form onSubmit={handlePostcodeSearch}>
        <label
          htmlFor="map-postcode"
          className="mb-2 block text-[15px] font-semibold"
        >
          Find your area
        </label>
        <div className="flex gap-2">
          <input
            id="map-postcode"
            type="text"
            value={postcodeQuery}
            onChange={(e) => setPostcodeQuery(e.target.value)}
            placeholder="EC2A 4NE"
            autoComplete="postal-code"
            className={FIELD}
          />
          <button
            type="submit"
            disabled={searching}
            className="pill shrink-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black"
          >
            {searching ? "Finding" : "Go"}
          </button>
        </div>
        {postcodeLabel && (
          <div className="mt-2 flex justify-between gap-4 text-sm">
            <span role="status">{postcodeLabel}</span>
            <button
              type="button"
              onClick={clearPostcode}
              className="cursor-pointer underline underline-offset-4"
            >
              Clear
            </button>
          </div>
        )}
      </form>

      <CategoryChips
        categories={CATEGORY_ORDER}
        active={activeCategories}
        locations={locations}
        onToggle={onToggleCategory}
        onFog
      />

      <input
        type="search"
        aria-label="Filter by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Filter by name"
        className={FIELD}
      />

      <div className="-mx-2 min-h-0 flex-1 overflow-y-auto">
        {grouped.length === 0 ? (
          <p className="p-4 text-[15px] text-soft">
            No places match. Try another name or turn more kinds on.
          </p>
        ) : (
          grouped.map(({ category, label, items, dimmed }) => (
            <div key={category} className="pb-4">
              <h2 className="sticky top-0 z-10 bg-fog px-4 py-2 text-[15px] font-semibold">
                {label}{" "}
                <span className="font-normal text-soft">{items.length}</span>
              </h2>
              {items.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  aria-pressed={selectedLocation?.id === loc.id}
                  onClick={() => onSelectLocation(loc)}
                  className={cn(
                    "flex w-full cursor-pointer items-start gap-3 rounded-inner px-4 py-3 text-left hover:bg-fog-deep focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-black",
                    selectedLocation?.id === loc.id && "bg-white",
                  )}
                >
                  <span
                    className="mt-1.5 size-2 shrink-0 rounded-[2px]"
                    style={{
                      backgroundColor: CATEGORY_META[loc.category].color,
                    }}
                  />
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block truncate text-[15px] leading-5 font-medium",
                        dimmed && "text-soft",
                      )}
                    >
                      {loc.name}
                    </span>
                    <span className="block truncate text-sm leading-5 text-soft">
                      {[loc.area, loc.stages || loc.tagline]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

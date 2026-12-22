"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import type { LondonLocation, LocationCategory } from "../_types/london";
import { loadLocations } from "../_lib/london-data";
import { LocationCard } from "../_components/london/location-card";
import { Sidebar } from "../_components/london/sidebar";
import { CategoryChips } from "../_components/london/category-chips";
import PageHeader from "../_components/page/page-header";

const LondonMap = dynamic(() => import("../_components/london/london-map"), {
  ssr: false,
});

const CATEGORIES: LocationCategory[] = [
  "coworking",
  "vc",
  "startup",
  "bigtech",
];

interface Point {
  lat: number;
  lng: number;
}

/** Places this close to the searched postcode count as nearby. */
const NEARBY_METERS = 1500;

function distanceMeters(a: Point, b: Point): number {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export default function LondonPage() {
  const [locations, setLocations] = useState<LondonLocation[]>([]);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<Set<LocationCategory>>(
    new Set(CATEGORIES),
  );
  const [selected, setSelected] = useState<LondonLocation | null>(null);
  const [searchCenter, setSearchCenter] = useState<Point | null>(null);

  const nearbyIds = useMemo(
    () =>
      new Set(
        searchCenter
          ? locations
              .filter((l) => distanceMeters(searchCenter, l) <= NEARBY_METERS)
              .map((l) => l.id)
          : [],
      ),
    [locations, searchCenter],
  );

  useEffect(() => {
    loadLocations()
      .then(setLocations)
      .catch((err) => {
        console.error("Failed to load locations:", err);
        setFailed(true);
      });
  }, []);

  const toggle = (category: LocationCategory) => {
    const next = new Set(active);
    if (!next.delete(category)) next.add(category);
    setActive(next);
    // A hidden place can't stay open
    if (selected && !next.has(selected.category)) setSelected(null);
  };

  const searchArea = (center: Point | null) => {
    setSearchCenter(center);
    setSelected(null);
  };

  return (
    <div className="wrap page">
      <PageHeader title="London">
        <p>Co-working spaces, VCs, startups and big tech.</p>
      </PageHeader>

      <div className="grid gap-4">
        <CategoryChips
          categories={CATEGORIES}
          active={active}
          locations={locations}
          onToggle={toggle}
          className="tab:hidden"
        />
        {failed && (
          <p role="alert">
            Places didn&apos;t load. Check your connection, then reload the
            page.
          </p>
        )}
        <div className="flex h-100 gap-6 tab:h-180">
          <div className="hidden w-80 shrink-0 tab:block">
            <Sidebar
              locations={locations}
              activeCategories={active}
              onToggleCategory={toggle}
              selectedLocation={selected}
              onSelectLocation={setSelected}
              onSearchArea={searchArea}
              searchCenter={searchCenter}
              nearbyIds={nearbyIds}
            />
          </div>
          <div className="relative isolate min-w-0 flex-1 overflow-hidden rounded-[24px] bg-fog tab:rounded-[32px]">
            <LondonMap
              locations={locations}
              activeCategories={active}
              selectedLocation={selected}
              onSelectLocation={setSelected}
              searchCenter={searchCenter}
              searchRadius={NEARBY_METERS}
              nearbyIds={nearbyIds}
            />
            <LocationCard
              location={selected}
              onClose={() => setSelected(null)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

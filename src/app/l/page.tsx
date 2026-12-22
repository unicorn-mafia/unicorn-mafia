"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import type { LondonLocation, LocationCategory } from "../_types/london";
import type { CalendarEvent } from "../_types/calendar";
import { loadLocations, calendarEventsToLocations } from "../_lib/london-data";
import { loadEvents } from "../_lib/calendar-data";
import { Sidebar } from "../_components/london/sidebar";
import { LocationCard } from "../_components/london/location-card";
import { EventTimeline } from "../_components/london/event-timeline";
import { CategoryChips } from "../_components/london/category-chips";
import PageHeader from "../_components/page/page-header";
import { cn } from "@/lib/utils";

const LondonMap = dynamic(() => import("../_components/london/london-map"), {
  ssr: false,
});

// Permanent location categories only (events go in the timeline)
const MAP_CATEGORIES: LocationCategory[] = [
  "coworking",
  "vc",
  "startup",
  "bigtech",
];

function distanceMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Map event locations to the nearest permanent venue (within 300m)
function matchEventToVenue(
  eventLoc: LondonLocation,
  venues: LondonLocation[],
): string | null {
  let closest: { id: string; dist: number } | null = null;
  for (const v of venues) {
    const dist = distanceMeters(eventLoc.lat, eventLoc.lng, v.lat, v.lng);
    if (dist <= 300 && (!closest || dist < closest.dist)) {
      closest = { id: v.id, dist };
    }
  }
  return closest?.id || null;
}

export default function LondonPage() {
  const [locations, setLocations] = useState<LondonLocation[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [eventLocations, setEventLocations] = useState<LondonLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategories, setActiveCategories] = useState<
    Set<LocationCategory>
  >(new Set(MAP_CATEGORIES));
  const [selectedLocation, setSelectedLocation] =
    useState<LondonLocation | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchCenter, setSearchCenter] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [locData, eventsData] = await Promise.all([
          loadLocations(),
          loadEvents().catch(() => ({ events: [] })),
        ]);
        const evLocs = calendarEventsToLocations(eventsData.events);
        setLocations(locData);
        setCalendarEvents(eventsData.events);
        setEventLocations(evLocs);
      } catch (err) {
        console.error("Failed to load locations:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const toggleCategory = useCallback((cat: LocationCategory) => {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }, []);

  const handleSelectLocation = useCallback((loc: LondonLocation | null) => {
    setSelectedLocation(loc);
  }, []);

  const handleSearchArea = useCallback(
    (center: { lat: number; lng: number } | null) => {
      setSearchCenter(center);
      setSelectedLocation(null);
    },
    [],
  );

  // Map each event location to its nearest permanent venue
  const eventToVenueMap = useMemo(() => {
    const m = new Map<string, string>(); // event location id -> venue id
    for (const evLoc of eventLocations) {
      const venueId = matchEventToVenue(evLoc, locations);
      if (venueId) m.set(evLoc.id, venueId);
    }
    return m;
  }, [eventLocations, locations]);

  // Count events per venue for the ring indicators
  const venueEventCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const venueId of eventToVenueMap.values()) {
      counts.set(venueId, (counts.get(venueId) || 0) + 1);
    }
    return counts;
  }, [eventToVenueMap]);

  // When hovering an event in the timeline, find its matching venue
  const highlightedVenueId = useMemo(() => {
    if (!hoveredEventId) return null;
    // Find the event location that matches this calendar event
    const evLoc = eventLocations.find(
      (el) => el.id === `event-${hoveredEventId}`,
    );
    if (!evLoc) return null;
    return eventToVenueMap.get(evLoc.id) || null;
  }, [hoveredEventId, eventLocations, eventToVenueMap]);

  const nearbyIds = useMemo(() => {
    if (!searchCenter) return new Set<string>();
    const ids = new Set<string>();
    for (const loc of locations) {
      if (
        distanceMeters(searchCenter.lat, searchCenter.lng, loc.lat, loc.lng) <=
        1500
      )
        ids.add(loc.id);
    }
    return ids;
  }, [locations, searchCenter]);

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="London">
        <p>
          Co-working spaces, VCs, startups and big tech, all on one map of the
          city.
        </p>
      </PageHeader>

      {loading ? (
        <div
          role="status"
          aria-label="Loading map"
          className="h-[calc(100dvh-8rem)] min-h-[560px] animate-pulse rounded-tile bg-fog motion-reduce:animate-none"
        />
      ) : (
        <div className="grid min-w-0 gap-4">
          <CategoryChips
            categories={MAP_CATEGORIES}
            active={activeCategories}
            locations={locations}
            onToggle={toggleCategory}
            className="md:hidden"
          />

          <div className="flex h-[calc(100dvh-8rem)] min-h-[560px] gap-4">
            <div
              className={cn("hidden w-80 shrink-0", sidebarOpen && "md:block")}
            >
              <Sidebar
                locations={locations}
                activeCategories={activeCategories}
                onToggleCategory={toggleCategory}
                selectedLocation={selectedLocation}
                onSelectLocation={handleSelectLocation}
                onSearchArea={handleSearchArea}
                searchCenter={searchCenter}
                nearbyIds={nearbyIds}
              />
            </div>

            <div className="relative isolate min-w-0 flex-1 overflow-hidden rounded-tile">
              <LondonMap
                locations={locations}
                activeCategories={activeCategories}
                selectedLocation={selectedLocation}
                onSelectLocation={handleSelectLocation}
                searchCenter={searchCenter}
                venueEventCounts={venueEventCounts}
                highlightedVenueId={highlightedVenueId}
              />

              <button
                type="button"
                aria-expanded={sidebarOpen}
                onClick={() => setSidebarOpen((v) => !v)}
                className="absolute top-4 left-4 z-[1000] hidden h-12 cursor-pointer items-center rounded-control bg-white px-6 text-[15px] font-semibold hover:bg-fog-deep focus-visible:outline-3 focus-visible:outline-black md:flex"
              >
                {sidebarOpen ? "Hide list" : "Show list"}
              </button>

              <LocationCard
                location={selectedLocation}
                onClose={() => setSelectedLocation(null)}
              />
            </div>
          </div>
        </div>
      )}

      <EventTimeline
        events={calendarEvents}
        hoveredEventId={hoveredEventId}
        onHoverEvent={setHoveredEventId}
      />
    </div>
  );
}

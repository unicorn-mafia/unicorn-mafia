"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LondonLocation, LocationCategory } from "../../_types/london";
import { cn } from "@/lib/utils";
import { CATEGORY_META } from "../../_types/london";

interface LondonMapProps {
  locations: LondonLocation[];
  activeCategories: Set<LocationCategory>;
  selectedLocation: LondonLocation | null;
  onSelectLocation: (loc: LondonLocation) => void;
  /** Middle of the searched area, drawn as a circle. */
  searchCenter: { lat: number; lng: number } | null;
  searchRadius: number;
  nearbyIds: Set<string>;
}

/** Rough line of the river, west to east. It is the only thing drawn under the
 * places, so the map needs no tile service. */
const THAMES: [number, number][] = [
  [51.468, -0.24],
  [51.487, -0.222],
  [51.466, -0.196],
  [51.482, -0.178],
  [51.485, -0.15],
  [51.487, -0.129],
  [51.5, -0.123],
  [51.508, -0.117],
  [51.5095, -0.098],
  [51.506, -0.077],
  [51.502, -0.06],
  [51.508, -0.046],
  [51.505, -0.032],
  [51.49, -0.028],
  [51.484, -0.01],
  [51.495, -0.002],
  [51.506, 0.003],
  [51.495, 0.02],
];

/** Shown when the page opens. */
const CENTRAL_LONDON = L.latLngBounds([51.487, -0.215], [51.552, -0.005]);

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LondonMap({
  locations,
  activeCategories,
  selectedLocation,
  onSelectLocation,
  searchCenter,
  searchRadius,
  nearbyIds,
}: LondonMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: false,
      // Let the page scroll when the pointer is over the map
      scrollWheelZoom: false,
      zoomSnap: 0,
      maxZoom: 16,
      maxBoundsViscosity: 1,
    });

    const river = L.polyline(THAMES, {
      color: "#dbe3ec",
      interactive: false,
    }).addTo(map);
    markersRef.current = L.layerGroup().addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    mapRef.current = map;

    // Fits central London to the box, and stops the map from leaving it
    const fit = () => {
      map.invalidateSize({ animate: false });
      map.setMinZoom(0);
      map.setMaxBounds(undefined);
      map.fitBounds(CENTRAL_LONDON, { animate: false });
      map.setMinZoom(map.getZoom());
      map.setMaxBounds(map.getBounds());
      river.setStyle({ weight: map.getSize().x < 700 ? 10 : 18 });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  useEffect(() => {
    const markers = markersRef.current;
    if (!markers) return;
    markers.clearLayers();

    for (const loc of locations) {
      if (!activeCategories.has(loc.category)) continue;
      const isSelected = selectedLocation?.id === loc.id;
      const marker = L.marker([loc.lat, loc.lng], {
        icon: L.divIcon({
          className: cn(
            "london-pin",
            isSelected && "london-pin-on",
            searchCenter &&
              !isSelected &&
              !nearbyIds.has(loc.id) &&
              "london-pin-far",
          ),
          html: `<span style="background:${CATEGORY_META[loc.category].color}"></span>`,
          iconSize: [20, 20],
        }),
        zIndexOffset: isSelected ? 1000 : 0,
      });
      marker.bindTooltip(loc.name, {
        className: "london-map-tooltip",
        direction: "top",
        offset: [0, -8],
      });
      marker.on("click", () => onSelectLocation(loc));
      marker.addTo(markers);
      marker.getElement()?.setAttribute("aria-label", loc.name);
    }
  }, [
    locations,
    activeCategories,
    selectedLocation,
    onSelectLocation,
    searchCenter,
    nearbyIds,
  ]);

  // Move to the searched area, and back out when it is cleared
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !searchCenter) return;
    const circle = L.circle([searchCenter.lat, searchCenter.lng], {
      radius: searchRadius,
      color: "#000",
      weight: 2,
      dashArray: "6 6",
      fillOpacity: 0.04,
      interactive: false,
    }).addTo(map);
    map.flyToBounds(circle.getBounds(), {
      duration: 0.6,
      animate: !reducedMotion(),
    });
    return () => {
      circle.remove();
      // The map itself may already be gone when leaving the page
      if (mapRef.current)
        map.fitBounds(CENTRAL_LONDON, { animate: !reducedMotion() });
    };
  }, [searchCenter, searchRadius]);

  // Bring a place picked from the list into view
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedLocation) return;
    map.flyTo(
      [selectedLocation.lat, selectedLocation.lng],
      Math.max(map.getZoom(), map.getMinZoom() + 1),
      { duration: 0.6, animate: !reducedMotion() },
    );
  }, [selectedLocation]);

  return (
    <>
      <style>{`
        .london-pin {
          display: grid;
          place-items: center;
        }
        .london-pin span {
          width: 12px;
          height: 12px;
          border-radius: 2.5px;
        }
        .london-pin:hover span,
        .london-pin-on span {
          width: 16px;
          height: 16px;
          box-shadow: 0 0 0 2px #000;
        }
        .london-pin-far {
          opacity: 0.25;
        }
        @media (max-width: 860px) {
          .london-pin span {
            width: 8px;
            height: 8px;
            border-radius: 2px;
          }
        }
        .london-map-tooltip {
          background: #000;
          border: none;
          color: #fff;
          font-family: var(--font-read), sans-serif;
          font-size: 14px;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 8px;
          box-shadow: none;
        }
        .london-map-tooltip::before {
          border-top-color: #000 !important;
        }
        .leaflet-control-zoom {
          border: none !important;
          border-radius: 12px;
          overflow: hidden;
          margin: 0 16px 16px 0 !important;
        }
        .leaflet-control-zoom a {
          width: 40px !important;
          height: 40px !important;
          line-height: 40px !important;
          background: #fff !important;
          color: #000 !important;
          border: none !important;
          border-radius: 0 !important;
        }
        .leaflet-control-zoom a:hover {
          background: #e3e8ef !important;
        }
      `}</style>
      <div
        ref={containerRef}
        role="group"
        aria-label="Map of places in London"
        className="size-full !bg-fog"
      />
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { TYPES, cityKey, type PlaceType } from "../../_types/world";

export interface MapPoint {
  placeId: string;
  type: PlaceType;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

interface City {
  key: string;
  name: string;
  lat: number;
  lng: number;
  points: MapPoint[];
}

interface Cluster {
  cities: City[];
  points: MapPoint[];
  x: number;
  y: number;
}

interface WorldMapProps {
  points: MapPoint[];
  selectedCities: string[];
  highlightedId: string | null;
  onSelectCities: (cities: string[]) => void;
}

const TYPE_ORDER = Object.keys(TYPES) as PlaceType[];
// The coastline file is too coarse to look right any closer than this.
const MAX_ZOOM = 8;
const WORLD: L.LatLngBoundsExpression = [
  [-45, -125],
  [66, 155],
];

function groupByCity(points: MapPoint[]): City[] {
  const cities = new Map<string, City>();
  for (const p of points) {
    const key = cityKey(p);
    const city = cities.get(key);
    if (city) city.points.push(p);
    else
      cities.set(key, {
        key,
        name: p.city,
        lat: p.lat,
        lng: p.lng,
        points: [p],
      });
  }
  // One organisation can have two sites in a city; it still counts once.
  for (const c of cities.values()) {
    c.lat = c.points.reduce((s, p) => s + p.lat, 0) / c.points.length;
    c.lng = c.points.reduce((s, p) => s + p.lng, 0) / c.points.length;
    c.points = [...new Map(c.points.map((p) => [p.placeId, p])).values()];
  }
  return [...cities.values()].sort((a, b) => b.points.length - a.points.length);
}

const radiusFor = (count: number) => Math.min(13 + Math.sqrt(count) * 3, 34);

/** Merges cities whose bubbles would overlap at the current zoom. */
function cluster(cities: City[], map: L.Map): Cluster[] {
  const clusters: Cluster[] = [];
  for (const city of cities) {
    const { x, y } = map.project([city.lat, city.lng]);
    const near = clusters.find(
      (c) =>
        Math.hypot(c.x - x, c.y - y) <
        radiusFor(c.points.length) + radiusFor(city.points.length),
    );
    if (near) {
      near.cities.push(city);
      near.points = [
        ...new Map(
          [...near.points, ...city.points].map((p) => [p.placeId, p]),
        ).values(),
      ];
    } else clusters.push({ cities: [city], points: city.points, x, y });
  }
  return clusters;
}

function donut(
  points: MapPoint[],
  active: boolean,
  dimmed: boolean,
): L.DivIcon {
  const r = radiusFor(points.length);
  const size = r * 2;
  const ring = r - 3;
  const circumference = 2 * Math.PI * ring;
  const present = TYPE_ORDER.map((type) => ({
    type,
    n: points.filter((p) => p.type === type).length,
  })).filter((s) => s.n);
  const gap = present.length > 1 ? 1.5 : 0;
  let offset = 0;
  const arcs = present
    .map(({ type, n }) => {
      const length = (n / points.length) * circumference;
      const arc = `<circle cx="${r}" cy="${r}" r="${ring}" fill="none" stroke="${TYPES[type].color}" stroke-width="5" stroke-dasharray="${Math.max(length - gap, 1)} ${circumference}" stroke-dashoffset="${-offset}"/>`;
      offset += length;
      return arc;
    })
    .join("");
  return L.divIcon({
    className: `world-bubble${active ? " is-active" : ""}${dimmed ? " is-dimmed" : ""}`,
    iconSize: [size, size],
    html: `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${r}" cy="${r}" r="${r - 1}" fill="${active ? "#14120B" : "#fff"}"/><g transform="rotate(-90 ${r} ${r})">${arcs}</g></svg><span>${points.length}</span>`,
  });
}

export default function WorldMap({
  points,
  selectedCities,
  highlightedId,
  onSelectCities,
}: WorldMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, {
      zoomControl: false,
      minZoom: 1,
      zoomSnap: 0.25,
      maxZoom: MAX_ZOOM,
      attributionControl: false,
      renderer: L.canvas({ padding: 0.5 }),
      maxBounds: [
        [-62, -190],
        [85, 200],
      ],
    }).fitBounds(WORLD, { padding: [36, 24] });
    // Self-hosted Natural Earth coastlines. Free tile hosts now demand API keys.
    // No borders: the bubbles carry city names, and borders are disputed.
    const abort = new AbortController();
    fetch("/world-land.json", { signal: abort.signal })
      .then((res) => res.json())
      .then((land) => {
        L.geoJSON(land, {
          interactive: false,
          style: {
            fillColor: "#D9DBE0",
            fillOpacity: 1,
            color: "#B4B8C0",
            weight: 0.75,
          },
        }).addTo(map);
      })
      .catch((err) => {
        if (!abort.signal.aborted) console.error("World map outline:", err);
      });
    L.control.zoom({ position: "topright" }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(containerRef.current);
    return () => {
      abort.abort();
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    const cities = groupByCity(points);

    const draw = () => {
      const focused = document.activeElement;
      const focusedCity =
        focused instanceof HTMLElement &&
        containerRef.current?.contains(focused)
          ? focused.dataset.city
          : undefined;
      layer.clearLayers();
      for (const c of cluster(cities, map)) {
        const [lead] = c.cities;
        const single = c.cities.length === 1;
        const active = c.cities.every((x) => selectedCities.includes(x.key));
        const highlighted = c.points.some((p) => p.placeId === highlightedId);
        const refocus = c.cities.some((x) => x.key === focusedCity);
        const label = single
          ? lead.name
          : `${lead.name} + ${c.cities.length - 1} more`;
        const count = `${c.points.length} ${c.points.length === 1 ? "listing" : "listings"}`;
        const marker = L.marker([lead.lat, lead.lng], {
          icon: donut(
            c.points,
            active || highlighted,
            highlightedId !== null && !highlighted,
          ),
          title: `${label}: ${count}`,
          alt: `${label}: ${count}`,
          // Panning to a refocused marker would cut short the zoom to its cities.
          autoPanOnFocus: !refocus,
          zIndexOffset: active || highlighted ? 1000 : c.points.length,
        });
        const select = () => {
          if (active) return onSelectCities([]);
          onSelectCities(c.cities.map((x) => x.key));
          if (!single)
            map.flyToBounds(
              L.latLngBounds(c.cities.map((x) => [x.lat, x.lng])),
              { padding: [80, 80], maxZoom: MAX_ZOOM, duration: 0.6 },
            );
        };
        marker.on("click", select);
        // Leaflet gives markers role="button" but never turns keys into clicks.
        marker.on("keydown", ({ originalEvent: e }: L.LeafletKeyboardEvent) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          if (!e.repeat) select();
        });
        if (c.points.length >= 12 || map.getZoom() >= 4)
          marker.bindTooltip(single ? lead.name : `${lead.name} +`, {
            permanent: true,
            direction: "top",
            offset: [0, 4 - radiusFor(c.points.length)],
            className: "world-label",
          });
        marker.addTo(layer);
        const element = marker.getElement();
        if (element) element.dataset.city = lead.key;
        if (refocus) element?.focus({ preventScroll: true });
      }
    };

    draw();
    map.on("zoomend", draw);
    return () => {
      map.off("zoomend", draw);
    };
  }, [points, selectedCities, highlightedId, onSelectCities]);

  return (
    <>
      <style>{`
        .world-bubble { cursor: pointer; transition: opacity 0.15s; }
        .world-bubble svg { display: block; filter: drop-shadow(0 1px 3px rgba(0,0,0,0.25)); }
        .world-bubble span {
          position: absolute; inset: 0; display: grid; place-items: center;
          font: 700 11px var(--font-mono), monospace; color: #14120B;
        }
        .world-bubble.is-active span { color: #fff; }
        .world-bubble.is-dimmed { opacity: 0.3; }
        .world-bubble:focus-visible { outline: 2px solid #14120B; outline-offset: 2px; }
        .world-map .leaflet-control-zoom a { color: #14120B; border-radius: 0; }
        .world-map.leaflet-container { background: #F7F8FA; }
        .world-label.leaflet-tooltip {
          background: none; border: 0; box-shadow: none; padding: 0;
          font: 700 11px var(--font-mono), monospace; color: #14120B;
          text-shadow: 0 0 3px #fff, 0 0 3px #fff, 0 0 3px #fff;
        }
        .world-label::before { display: none; }
      `}</style>
      <div
        ref={containerRef}
        className="world-map h-full w-full"
        role="region"
        aria-label="World map of listings by city"
      />
    </>
  );
}

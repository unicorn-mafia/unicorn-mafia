"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countries110m from "world-atlas/countries-110m.json";
import type { StartupEvent } from "../../_types/startup-events";
import { cityCoords, formatDates } from "../../_lib/startup-events";

// Country outlines ship with the page (Natural Earth, public domain), so the
// map needs no tile server or API key.
const topology = countries110m as unknown as Topology<{
  countries: GeometryCollection;
}>;
const COUNTRIES = feature(topology, topology.objects.countries);

type CityPin = { city: string; events: StartupEvent[] };

function groupByCity(events: StartupEvent[]): CityPin[] {
  const byCity = new Map<string, StartupEvent[]>();
  for (const e of events) {
    if (!byCity.has(e.city)) byCity.set(e.city, []);
    byCity.get(e.city)!.push(e);
  }
  return [...byCity.entries()].map(([city, list]) => ({ city, events: list }));
}

function popupContent(pin: CityPin): HTMLElement {
  const root = document.createElement("div");
  const title = document.createElement("div");
  title.className = "events-map-popup-title";
  title.textContent = pin.city;
  root.appendChild(title);
  const ul = document.createElement("ul");
  for (const e of pin.events) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${e.slug}`;
    a.textContent = e.name;
    const when = document.createElement("span");
    when.textContent = ` · ${formatDates(e)}`;
    li.append(a, when);
    ul.appendChild(li);
  }
  root.appendChild(ul);
  return root;
}

export default function EventsMap({ events }: { events: StartupEvent[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [45, -40],
      zoom: 2,
      minZoom: 1,
      maxZoom: 7,
      zoomControl: false,
      scrollWheelZoom: false,
      maxBounds: [
        [-60, -180],
        [80, 180],
      ],
      attributionControl: false,
    });
    L.geoJSON(COUNTRIES, {
      interactive: false,
      style: {
        color: "#ffffff",
        weight: 0.8,
        fillColor: "#e5e5e5",
        fillOpacity: 1,
      },
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();

    const pins = groupByCity(events);
    for (const pin of pins) {
      const allEstimated = pin.events.every((e) => e.status === "estimated");
      const marker = L.circleMarker(cityCoords(pin.city), {
        radius: Math.min(5 + pin.events.length * 1.5, 14),
        color: "#171717",
        weight: allEstimated ? 1.5 : 1,
        dashArray: allEstimated ? "2 2" : undefined,
        fillColor: allEstimated ? "#ffffff" : "#171717",
        fillOpacity: allEstimated ? 1 : 0.85,
      });
      marker.bindTooltip(
        `${pin.city} · ${pin.events.length} event${pin.events.length > 1 ? "s" : ""}`,
        { className: "events-map-tooltip", direction: "top", offset: [0, -6] },
      );
      marker.bindPopup(() => popupContent(pin), {
        className: "events-map-popup",
        closeButton: false,
      });
      marker.addTo(layer);
    }

    if (pins.length) {
      const bounds = L.latLngBounds(pins.map((p) => cityCoords(p.city)));
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 5 });
    }
  }, [events]);

  return (
    <>
      <style>{`
        .events-map.leaflet-container { background: #ffffff; }
        .events-map-tooltip {
          background: #171717;
          border: none;
          color: #fff;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 0;
          box-shadow: none;
        }
        .events-map-tooltip::before { border-top-color: #171717 !important; }
        .events-map-popup .leaflet-popup-content-wrapper {
          border-radius: 0;
          border: 1px solid #171717;
          box-shadow: none;
        }
        .events-map-popup .leaflet-popup-content {
          margin: 8px 10px;
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          line-height: 1.5;
          color: #525252;
        }
        .events-map-popup .leaflet-popup-content a { color: #171717; text-decoration: underline; }
        .events-map-popup-title {
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #171717;
          margin-bottom: 4px;
        }
        .leaflet-control-zoom a {
          border-radius: 0 !important;
          color: #171717 !important;
        }
      `}</style>
      <div
        ref={containerRef}
        className="events-map w-full h-[320px] md:h-[400px] bg-white border border-neutral-300"
        role="region"
        aria-label="Map of event cities"
      />
    </>
  );
}

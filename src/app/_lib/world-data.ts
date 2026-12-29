import { readFileSync } from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import {
  ACCESS,
  COSTS,
  TYPES,
  type Place,
  type PlaceLocation,
  type Region,
} from "../_types/world";

const FILE = "public/communities-data.yaml";

const COUNTRIES: Record<Region, string[]> = {
  Europe: [
    "Austria",
    "Belgium",
    "Czechia",
    "Denmark",
    "Estonia",
    "Finland",
    "France",
    "Germany",
    "Greece",
    "Hungary",
    "Ireland",
    "Italy",
    "Latvia",
    "Lithuania",
    "Netherlands",
    "Norway",
    "Poland",
    "Portugal",
    "Romania",
    "Spain",
    "Sweden",
    "Switzerland",
    "Türkiye",
    "Ukraine",
    "United Kingdom",
  ],
  "North America": ["Canada", "United States"],
  "Latin America": [
    "Argentina",
    "Brazil",
    "Chile",
    "Colombia",
    "Costa Rica",
    "Mexico",
    "Peru",
    "Uruguay",
    "Venezuela",
  ],
  Asia: [
    "Bangladesh",
    "Bhutan",
    "China",
    "Hong Kong",
    "India",
    "Indonesia",
    "Japan",
    "Kazakhstan",
    "Malaysia",
    "Nepal",
    "Pakistan",
    "Philippines",
    "Singapore",
    "South Korea",
    "Sri Lanka",
    "Taiwan",
    "Thailand",
    "Vietnam",
  ],
  "Middle East & Africa": [
    "Benin",
    "Egypt",
    "Ethiopia",
    "Ghana",
    "Israel",
    "Kenya",
    "Lebanon",
    "Morocco",
    "Nigeria",
    "Qatar",
    "Rwanda",
    "Saudi Arabia",
    "Senegal",
    "South Africa",
    "Tanzania",
    "Uganda",
    "United Arab Emirates",
  ],
  Oceania: ["Australia", "New Zealand"],
};

const REGION_OF = new Map(
  Object.entries(COUNTRIES).flatMap(([region, countries]) =>
    countries.map((c) => [c, region as Region] as const),
  ),
);

type RawPlace = Omit<Place, "id" | "locations" | "focus"> & {
  locations?: Omit<PlaceLocation, "region">[];
  focus?: string[];
};

const typeOrder = Object.keys(TYPES);

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Runs at build time, so a bad entry fails the build and never reaches the page. */
export function loadPlaces(): Place[] {
  const raw = yaml.load(readFileSync(path.join(process.cwd(), FILE), "utf8"), {
    // Keeps `checked: 2026-12-25` a string; the default schema makes it a Date.
    schema: yaml.JSON_SCHEMA,
  }) as RawPlace[];

  const seen = new Set<string>();
  return raw
    .map((p): Place => {
      const fail = (why: string): never => {
        throw new Error(`${FILE}: "${p.name}" ${why}`);
      };
      const id = slug(p.name ?? "");
      if (!id) fail("has no name");
      if (seen.has(id)) fail("is listed twice");
      seen.add(id);
      if (!Object.hasOwn(TYPES, p.type)) fail(`has unknown type "${p.type}"`);
      if (!p.tagline) fail("has no tagline");
      if (!/^https?:\/\//.test(p.url ?? "")) fail("needs an http(s) url");
      if (p.cost && !Object.hasOwn(COSTS, p.cost))
        fail(`has unknown cost "${p.cost}"`);
      if (p.access && !Object.hasOwn(ACCESS, p.access))
        fail(`has unknown access "${p.access}"`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(p.checked ?? ""))
        fail("needs a checked date (YYYY-MM-DD)");

      return {
        ...p,
        id,
        remote: p.remote ?? false,
        liveIn: p.liveIn ?? false,
        unconfirmed: p.unconfirmed ?? false,
        focus: p.focus ?? [],
        locations: (p.locations ?? []).map((l) => {
          const region =
            REGION_OF.get(l.country) ??
            fail(
              `is in "${l.country}", which has no region in src/app/_lib/world-data.ts`,
            );
          if (!(Math.abs(l.lat) <= 90 && Math.abs(l.lng) <= 180))
            fail(`has bad coordinates for ${l.city}`);
          return { ...l, region };
        }),
      };
    })
    .sort(
      (a, b) =>
        typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type) ||
        Number(a.unconfirmed) - Number(b.unconfirmed) ||
        a.name.localeCompare(b.name, "en"),
    );
}

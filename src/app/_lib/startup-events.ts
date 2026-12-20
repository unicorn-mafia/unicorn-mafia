import type { StartupEvent } from "../_types/startup-events";

export const EVENTS_PATH = "/startup-events";

export const REGIONS = ["europe", "north-america"] as const;
export type Region = (typeof REGIONS)[number];

export const REGION_LABELS: Record<Region, string> = {
  europe: "Europe",
  "north-america": "US & Canada",
};

const NORTH_AMERICA = new Set(["US", "CA"]);

export function regionOf(country: string): Region {
  return NORTH_AMERICA.has(country) ? "north-america" : "europe";
}

// Map pins sit on the city centre. The build fails on a city missing here, so
// a new event never renders without a pin.
const CITY_COORDS: Record<string, [lat: number, lng: number]> = {
  Amsterdam: [52.37, 4.9],
  Austin: [30.27, -97.74],
  Barcelona: [41.39, 2.17],
  Berlin: [52.52, 13.4],
  Boston: [42.36, -71.06],
  Bucharest: [44.43, 26.1],
  Cannes: [43.55, 7.02],
  Chicago: [41.88, -87.63],
  Copenhagen: [55.68, 12.57],
  Denver: [39.74, -104.99],
  Dublin: [53.35, -6.26],
  Edinburgh: [55.95, -3.19],
  Hamburg: [53.55, 9.99],
  Helsinki: [60.17, 24.94],
  "Las Vegas": [36.17, -115.14],
  Lisbon: [38.72, -9.14],
  London: [51.51, -0.13],
  "Los Angeles": [34.05, -118.24],
  Madrid: [40.42, -3.7],
  Miami: [25.76, -80.19],
  Munich: [48.14, 11.58],
  Nashville: [36.16, -86.78],
  "New York": [40.71, -74.01],
  "Miami Beach": [25.79, -80.13],
  Paris: [48.86, 2.35],
  Phoenix: [33.45, -112.07],
  "Redwood City": [37.49, -122.24],
  Salamanca: [40.97, -5.66],
  "San Francisco": [37.77, -122.42],
  "San Jose": [37.34, -121.89],
  "San Mateo": [37.56, -122.32],
  Seattle: [47.61, -122.33],
  Tallinn: [59.44, 24.75],
  Toronto: [43.65, -79.38],
  Valletta: [35.9, 14.51],
  Vancouver: [49.28, -123.12],
  Warsaw: [52.23, 21.01],
  "Washington, DC": [38.91, -77.04],
  Zadar: [44.12, 15.23],
};

export function cityCoords(city: string): [number, number] {
  const c = CITY_COORDS[city];
  if (!c) throw new Error(`No map coordinates for city "${city}"`);
  return c;
}

const COUNTRY_NAMES: Record<string, string> = {
  AT: "Austria",
  BE: "Belgium",
  CH: "Switzerland",
  CA: "Canada",
  CZ: "Czechia",
  DE: "Germany",
  DK: "Denmark",
  EE: "Estonia",
  ES: "Spain",
  FI: "Finland",
  FR: "France",
  GB: "United Kingdom",
  GR: "Greece",
  HR: "Croatia",
  IE: "Ireland",
  IT: "Italy",
  LT: "Lithuania",
  LV: "Latvia",
  MT: "Malta",
  NL: "Netherlands",
  NO: "Norway",
  PL: "Poland",
  PT: "Portugal",
  RO: "Romania",
  SE: "Sweden",
  UA: "Ukraine",
  US: "United States",
};

export function countryName(code: string): string {
  return COUNTRY_NAMES[code] ?? code;
}

export function countryFlag(code: string): string {
  return String.fromCodePoint(
    ...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65),
  );
}

/** YYYY-MM the event falls in. */
export function eventMonth(e: StartupEvent): string {
  return e.status === "confirmed" ? e.start.slice(0, 7) : e.month;
}

/** Sort key: real start date, or the 1st of the estimated month. */
export function sortKey(e: StartupEvent): string {
  return e.status === "confirmed" ? e.start : `${e.month}-01`;
}

/** Last day the event could still be on, used to hide past events. */
export function lastDay(e: StartupEvent): string {
  if (e.status === "confirmed") return e.end;
  const [y, m] = e.month.split("-").map(Number);
  const d = new Date(Date.UTC(y, m, 0));
  return d.toISOString().slice(0, 10);
}

function parse(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

const DAY = { day: "numeric", timeZone: "UTC" } as const;
const DAY_MONTH = { day: "numeric", month: "short", timeZone: "UTC" } as const;

export function formatDates(e: StartupEvent): string {
  if (e.status === "estimated") {
    return `${parse(`${e.month}-01`).toLocaleDateString("en-GB", {
      month: "long",
      timeZone: "UTC",
    })} (TBC)`;
  }
  const s = parse(e.start);
  const end = parse(e.end);
  if (e.start === e.end) return s.toLocaleDateString("en-GB", DAY_MONTH);
  if (s.getUTCMonth() === end.getUTCMonth()) {
    return `${s.toLocaleDateString("en-GB", DAY)}–${end.toLocaleDateString("en-GB", DAY_MONTH)}`;
  }
  return `${s.toLocaleDateString("en-GB", DAY_MONTH)} – ${end.toLocaleDateString("en-GB", DAY_MONTH)}`;
}

export function monthLabel(ym: string): string {
  return parse(`${ym}-01`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Day after an ISO date, for all-day calendar end dates (exclusive). */
export function nextDay(iso: string): string {
  const d = parse(iso);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function googleCalendarUrl(e: StartupEvent): string | null {
  if (e.status !== "confirmed") return null;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.name,
    dates: `${e.start.replaceAll("-", "")}/${nextDay(e.end).replaceAll("-", "")}`,
    details: `${e.description}\n\n${e.url}`,
    location: `${e.city}, ${countryName(e.country)}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

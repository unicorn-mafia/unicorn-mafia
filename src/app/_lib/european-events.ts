import type { EuropeanEvent } from "../_types/european-events";

export const EVENTS_PATH = "/european-startup-events";

const COUNTRY_NAMES: Record<string, string> = {
  AT: "Austria",
  BE: "Belgium",
  CH: "Switzerland",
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
export function eventMonth(e: EuropeanEvent): string {
  return e.status === "confirmed" ? e.start.slice(0, 7) : e.month;
}

/** Sort key: real start date, or the 1st of the estimated month. */
export function sortKey(e: EuropeanEvent): string {
  return e.status === "confirmed" ? e.start : `${e.month}-01`;
}

/** Last day the event could still be on, used to hide past events. */
export function lastDay(e: EuropeanEvent): string {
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

export function formatDates(e: EuropeanEvent): string {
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

export function googleCalendarUrl(e: EuropeanEvent): string | null {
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

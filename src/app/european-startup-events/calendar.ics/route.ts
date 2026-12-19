import { EUROPEAN_EVENTS } from "../../_data/european-events";
import { EVENTS_PATH, countryName, nextDay } from "../../_lib/european-events";
import { SITE_URL } from "../../_lib/seo";

export const dynamic = "force-static";

// RFC 5545 requires commas, semicolons and backslashes escaped in text fields.
function escape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/([,;])/g, "\\$1");
}

// RFC 5545 caps content lines at 75 octets; longer ones continue after CRLF + space.
function fold(line: string): string {
  const out: string[] = [];
  let rest = line;
  while (Buffer.byteLength(rest) > 75) {
    let cut = 75;
    while (Buffer.byteLength(rest.slice(0, cut)) > 75) cut--;
    out.push(rest.slice(0, cut));
    rest = ` ${rest.slice(cut)}`;
  }
  out.push(rest);
  return out.join("\r\n");
}

export function GET() {
  const stamp =
    new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Unicorn Mafia//European Startup Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:European startup events (Unicorn Mafia)",
    `X-WR-CALDESC:${escape(`Big European startup and tech events. ${SITE_URL}${EVENTS_PATH}`)}`,
  ];

  for (const e of EUROPEAN_EVENTS) {
    if (e.status !== "confirmed") continue;
    lines.push(
      "BEGIN:VEVENT",
      // Keyed on the edition year, not the start date, so a corrected date
      // updates the subscriber's existing entry instead of adding a second one.
      `UID:${e.slug}-${e.start.slice(0, 4)}@unicornmafia.ai`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${e.start.replaceAll("-", "")}`,
      `DTEND;VALUE=DATE:${nextDay(e.end).replaceAll("-", "")}`,
      `SUMMARY:${escape(e.name)}`,
      `LOCATION:${escape(`${e.city}, ${countryName(e.country)}`)}`,
      `DESCRIPTION:${escape(`${e.description}\n\n${e.url}`)}`,
      `URL:${e.url}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");

  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="european-startup-events.ics"',
    },
  });
}

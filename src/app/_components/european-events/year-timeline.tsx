import type { EuropeanEvent } from "../../_types/european-events";
import { countryFlag, formatDates, lastDay } from "../../_lib/european-events";

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MONTHS_LONG = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function dayOfYear(iso: string, year: number): number {
  const d = Date.UTC(
    Number(iso.slice(0, 4)),
    Number(iso.slice(5, 7)) - 1,
    Number(iso.slice(8, 10)),
  );
  return Math.round((d - Date.UTC(year, 0, 1)) / 86_400_000);
}

function span(e: EuropeanEvent, year: number, days: number) {
  const start = e.status === "confirmed" ? e.start : `${e.month}-01`;
  const startDay = Math.max(0, dayOfYear(start, year));
  const endDay = Math.min(days - 1, dayOfYear(lastDay(e), year));
  return {
    left: (startDay / days) * 100,
    width: Math.max(((endDay - startDay + 1) / days) * 100, 0.8),
  };
}

export function YearTimeline({
  events,
  year,
  today,
}: {
  events: EuropeanEvent[];
  year: number;
  today: string | null;
}) {
  const days = dayOfYear(`${year + 1}-01-01`, year);
  // Bars are placed by day, so each month column must be as wide as its days.
  const monthColumns = MONTHS.map(
    (_, i) => `${new Date(Date.UTC(year, i + 1, 0)).getUTCDate()}fr`,
  ).join(" ");
  const inYear = events.filter(
    (e) =>
      Number(lastDay(e).slice(0, 4)) >= year &&
      Number((e.status === "confirmed" ? e.start : e.month).slice(0, 4)) <=
        year,
  );
  const todayPct =
    today && today.startsWith(String(year))
      ? (dayOfYear(today, year) / days) * 100
      : null;

  if (inYear.length === 0) {
    return (
      <p className="text-xs font-body text-neutral-500">
        No events in {year} match these filters.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto -mx-2 px-2">
      <div className="min-w-[560px]">
        <div className="grid grid-cols-[150px_1fr] md:grid-cols-[220px_1fr] text-[10px] font-body text-neutral-400 uppercase tracking-wider">
          <div />
          <div
            className="grid border-b border-neutral-300"
            style={{ gridTemplateColumns: monthColumns }}
          >
            {MONTHS.map((m, i) => (
              <div key={i} className="pl-1 pb-1 border-l border-neutral-200">
                <span className="md:hidden">{m}</span>
                <span className="hidden md:inline">{MONTHS_LONG[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          {todayPct !== null && (
            <div
              className="absolute top-0 bottom-0 z-10 pointer-events-none grid grid-cols-[150px_1fr] md:grid-cols-[220px_1fr] w-full"
              aria-hidden
            >
              <div />
              <div className="relative">
                <div
                  className="absolute top-0 bottom-0 w-px bg-red-500"
                  style={{ left: `${todayPct}%` }}
                />
              </div>
            </div>
          )}
          {inYear.map((e) => {
            const { left, width } = span(e, year, days);
            const estimated = e.status === "estimated";
            return (
              <a
                key={e.slug}
                href={`#${e.slug}`}
                className="group grid grid-cols-[150px_1fr] md:grid-cols-[220px_1fr] items-center hover:bg-neutral-50"
                title={`${e.name}, ${e.city}: ${formatDates(e)}`}
              >
                <span className="truncate pr-3 py-1 text-[11px] font-body text-neutral-700 group-hover:text-neutral-900">
                  {countryFlag(e.country)} {e.name}
                </span>
                <span
                  className="relative h-5 grid"
                  style={{ gridTemplateColumns: monthColumns }}
                >
                  {MONTHS.map((_, i) => (
                    <span key={i} className="border-l border-neutral-100" />
                  ))}
                  <span
                    className={`absolute top-1 bottom-1 ${
                      estimated
                        ? "border border-dashed border-neutral-400 bg-[repeating-linear-gradient(45deg,#e5e5e5_0,#e5e5e5_2px,transparent_2px,transparent_6px)]"
                        : "bg-neutral-900 group-hover:bg-neutral-600"
                    }`}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
              </a>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[10px] font-body text-neutral-500 uppercase tracking-wide">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-2.5 bg-neutral-900" />
            dates confirmed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-2.5 border border-dashed border-neutral-400 bg-[repeating-linear-gradient(45deg,#e5e5e5_0,#e5e5e5_2px,transparent_2px,transparent_6px)]" />
            month expected, dates tbc
          </span>
          {todayPct !== null && (
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-px h-3 bg-red-500" />
              today
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

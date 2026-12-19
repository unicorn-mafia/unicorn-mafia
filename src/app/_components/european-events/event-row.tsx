import type { EuropeanEvent, EventTopic } from "../../_types/european-events";
import {
  countryFlag,
  countryName,
  formatDates,
  googleCalendarUrl,
} from "../../_lib/european-events";

function formatAttendees(n: number): string {
  return n >= 1000
    ? `${Math.round(n / 1000).toLocaleString("en-GB")}k`
    : `${n}`;
}

export function EventRow({
  event: e,
  topicLabels,
}: {
  event: EuropeanEvent;
  topicLabels: Record<EventTopic, string>;
}) {
  const gcal = googleCalendarUrl(e);
  return (
    <li
      id={e.slug}
      className="scroll-mt-6 grid grid-cols-[88px_1fr] md:grid-cols-[120px_1fr_auto] gap-x-4 gap-y-2 py-4 border-b border-neutral-200 target:bg-yellow-50"
    >
      <div className="text-xs font-body text-neutral-900 pt-0.5">
        <div className={e.status === "estimated" ? "text-neutral-500" : ""}>
          {formatDates(e)}
        </div>
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-body font-medium text-neutral-900">
          <a
            href={e.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {e.name}
          </a>
        </h3>
        <p className="text-[11px] font-body text-neutral-500 tracking-wide uppercase mt-0.5">
          {countryFlag(e.country)} {e.city}, {countryName(e.country)}
          {e.attendees ? ` · ${formatAttendees(e.attendees)} attendees` : ""}
        </p>
        <p className="text-xs font-body text-neutral-700 mt-1.5 leading-relaxed max-w-2xl">
          {e.description}
        </p>
        {e.status === "estimated" && e.lastEdition && (
          <p className="text-[11px] font-body text-neutral-400 mt-1">
            Last edition:{" "}
            {formatDates({
              ...e,
              status: "confirmed",
              start: e.lastEdition.start,
              end: e.lastEdition.end,
            })}{" "}
            {e.lastEdition.start.slice(0, 4)}
          </p>
        )}
        <div className="flex flex-wrap gap-1 mt-2">
          {e.topics.map((t) => (
            <span
              key={t}
              className="px-1.5 py-0.5 text-[9px] font-body tracking-wider uppercase text-neutral-500 border border-neutral-200"
            >
              {topicLabels[t]}
            </span>
          ))}
        </div>
      </div>
      <div className="col-start-2 md:col-start-auto flex md:flex-col gap-3 md:gap-1.5 md:items-end text-[10px] font-body tracking-wide uppercase">
        <a
          href={e.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-900 underline hover:text-neutral-500"
        >
          website ↗
        </a>
        {gcal && (
          <a
            href={gcal}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 underline hover:text-neutral-900"
          >
            + google cal
          </a>
        )}
      </div>
    </li>
  );
}

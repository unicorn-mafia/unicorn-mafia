"use client";

import { useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "../../_types/calendar";
import {
  eventStart,
  eventTitle,
  formatDateRange,
  getEventLink,
} from "../../_lib/calendar-data";
import { isHidden } from "../../_lib/hidden-pages";
import { EventStatus } from "../calendar/event-status";

interface EventTimelineProps {
  events: CalendarEvent[];
  hoveredEventId: string | null;
  onHoverEvent: (id: string | null) => void;
}

/** Next events in a row. Pointing at one lights up its venue on the map. */
export function EventTimeline({
  events,
  hoveredEventId,
  onHoverEvent,
}: EventTimelineProps) {
  const upcoming = useMemo(() => {
    const now = new Date();
    return events
      .filter((e) => eventStart(e) >= now)
      .sort((a, b) => eventStart(a).getTime() - eventStart(b).getTime())
      .slice(0, 30);
  }, [events]);

  if (upcoming.length === 0) return null;

  return (
    <section className="grid min-w-0 gap-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="bit-l">Upcoming events</h2>
        {!isHidden("/e") && (
          <Link
            href="/e"
            className="pill focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black"
          >
            View all
          </Link>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto rounded-tile [scrollbar-width:none] md:gap-4 [&::-webkit-scrollbar]:hidden">
        {upcoming.map((event) => (
          <a
            key={event.id}
            href={getEventLink(event)}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => onHoverEvent(event.id)}
            onMouseLeave={() => onHoverEvent(null)}
            onFocus={() => onHoverEvent(event.id)}
            onBlur={() => onHoverEvent(null)}
            className={cn(
              "flex w-64 shrink-0 flex-col gap-2 rounded-tile bg-fog p-6 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-black",
              hoveredEventId === event.id && "bg-fog-deep",
            )}
          >
            <span className="text-[15px] leading-5 text-soft">
              {formatDateRange(event)}
            </span>
            <span className="line-clamp-3 text-[17px] leading-6 font-semibold">
              {eventTitle(event)}
            </span>
            {event.location && (
              <span className="truncate text-[15px] leading-5 text-soft">
                {event.location}
              </span>
            )}
            <EventStatus event={event} />
          </a>
        ))}
      </div>
    </section>
  );
}

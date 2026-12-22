import { cn } from "@/lib/utils";
import type { CalendarEvent } from "../../_types/calendar";
import {
  eventEnd,
  eventStart,
  eventTitle,
  formatEventTime,
  formatTime,
  getEventLink,
  isPast,
} from "../../_lib/calendar-data";
import { EventStatus } from "./event-status";

export function EventListItem({ event }: { event: CalendarEvent }) {
  const time =
    event.start.dateTime && event.end.dateTime
      ? `${formatTime(eventStart(event))} to ${formatTime(eventEnd(event))}`
      : formatEventTime(event);

  return (
    <a
      href={getEventLink(event)}
      target="_blank"
      rel="noopener noreferrer"
      className="grid gap-x-4 gap-y-1 rounded-inner p-4 hover:bg-fog-deep focus-visible:outline-3 focus-visible:outline-black sm:grid-cols-[112px_minmax(0,1fr)]"
    >
      <span className="text-[15px] leading-6 text-soft">{time}</span>
      <span className="grid gap-1">
        <h3
          className={cn(
            "text-[17px] leading-6 font-semibold",
            isPast(event) && "text-soft",
          )}
        >
          {eventTitle(event)}
        </h3>
        {event.location && (
          <span className="truncate text-[15px] leading-5 text-soft">
            {event.location}
          </span>
        )}
        <EventStatus event={event} />
      </span>
    </a>
  );
}

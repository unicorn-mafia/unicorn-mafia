import type { CalendarEvent } from "../../_types/calendar";
import { isHappeningNow } from "../../_lib/calendar-data";

/** Says whether an event is on right now and whether we host it. */
export function EventStatus({ event }: { event: CalendarEvent }) {
  const live = isHappeningNow(event);
  if (!live && !event.hostedByUM) return null;
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-4 font-medium">
      {live && (
        <span className="flex items-center gap-2">
          <span className="size-2 animate-pulse rounded-[2px] bg-horn-red motion-reduce:animate-none" />
          Live now
        </span>
      )}
      {event.hostedByUM && (
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-[2px] bg-horn-purple" />
          Hosted by us
        </span>
      )}
    </span>
  );
}

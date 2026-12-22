"use client";

import Image from "next/image";
import posthog from "posthog-js";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "../../_types/calendar";
import {
  eventTitle,
  formatDateRange,
  getEventLink,
  isHappeningNow,
  isPast,
} from "../../_lib/calendar-data";
import { EventStatus } from "./event-status";

const FALLBACK_IMAGES = [
  "/fallback-hackathon.png",
  "/fallback-code-review.png",
  "/fallback-clean-code.png",
  "/fallback-branching.png",
  "/fallback-bug-fixed.png",
  "/fallback-deprecated.png",
];

interface EventCardProps {
  event: CalendarEvent;
  index: number;
}

export function EventCard({ event, index }: EventCardProps) {
  const past = isPast(event);
  const title = eventTitle(event);
  const [colorA, colorB] =
    event.featured && event.borderColors?.length === 2
      ? event.borderColors
      : [];

  return (
    <a
      href={getEventLink(event)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        posthog.capture("event_card_clicked", {
          event_name: event.summary,
          is_live: isHappeningNow(event),
          is_past: past,
          hosted_by_um: event.hostedByUM ?? false,
        })
      }
      // Featured events get a frame in the host's two colours
      style={
        colorA
          ? {
              background: `repeating-linear-gradient(135deg, ${colorA} 0 8px, ${colorB} 8px 16px)`,
            }
          : undefined
      }
      className={cn(
        "group flex flex-col rounded-tile focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black",
        colorA && "p-1",
      )}
    >
      <div
        className={cn(
          "flex flex-1 flex-col bg-fog p-2 group-hover:bg-fog-deep",
          colorA ? "rounded-[28px]" : "rounded-tile",
        )}
      >
        {/* Square, to match Luma poster covers */}
        <div className="relative aspect-square overflow-hidden rounded-control bg-fog-deep">
          <Image
            src={
              event.imageUrl || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]
            }
            alt=""
            fill
            unoptimized={Boolean(event.imageUrl)}
            sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="grid gap-2 p-4">
          <span className="text-[15px] leading-5 text-soft">
            {formatDateRange(event)}
          </span>
          <h3
            className={cn(
              "line-clamp-3 text-[17px] leading-6 font-semibold",
              past && "text-soft",
            )}
          >
            {title}
          </h3>
          <EventStatus event={event} />
        </div>
      </div>
    </a>
  );
}

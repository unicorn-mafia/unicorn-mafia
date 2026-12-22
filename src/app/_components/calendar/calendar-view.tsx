"use client";

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from "react";
import type { CalendarEvent } from "../../_types/calendar";
import { cn } from "@/lib/utils";
import {
  eventStart,
  eventTitle,
  formatTime,
  getEventLink,
  isSameDay,
} from "../../_lib/calendar-data";
import Segmented from "../page/segmented";
import { ArrowButton } from "./arrow-button";
import { EventListItem } from "./event-list-item";

export interface WeekGridHandle {
  scrollDays: (n: number) => void;
  scrollToToday: () => void;
}

export type CalendarMode = "week" | "month";

interface CalendarViewProps {
  events: CalendarEvent[];
  mode: CalendarMode;
  onModeChange: (m: CalendarMode) => void;
  weekOffset: number;
  monthOffset: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

function getMonthGridStart(monthOffset: number): {
  gridStart: Date;
  viewMonth: number;
  viewYear: number;
} {
  const now = new Date();
  const viewDate = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const viewMonth = viewDate.getMonth();
  const viewYear = viewDate.getFullYear();
  const dayOfWeek = viewDate.getDay();
  const daysBack = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const gridStart = new Date(viewDate);
  gridStart.setDate(viewDate.getDate() - daysBack);
  return { gridStart, viewMonth, viewYear };
}

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function groupEventsByDay(
  events: CalendarEvent[],
): Map<string, CalendarEvent[]> {
  const map = new Map<string, CalendarEvent[]>();
  for (const e of events) {
    const start = new Date(e.start.dateTime || e.start.date || "");
    const k = dayKey(start);
    const arr = map.get(k) ?? [];
    arr.push(e);
    map.set(k, arr);
  }
  for (const arr of map.values()) {
    arr.sort((a, b) => {
      const aTime = eventStart(a).getTime();
      const bTime = eventStart(b).getTime();
      return aTime - bTime;
    });
  }
  return map;
}

function EventChip({ event }: { event: CalendarEvent }) {
  return (
    <a
      href={getEventLink(event)}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-[8px] bg-white p-2 hover:bg-fog-deep focus-visible:outline-3 focus-visible:outline-black"
    >
      <span className="flex items-center gap-2 text-xs text-soft">
        {formatTime(eventStart(event))}
        {event.hostedByUM && (
          <span
            role="img"
            aria-label="Hosted by us"
            className="size-2 rounded-[2px] bg-horn-purple"
          />
        )}
      </span>
      <span className="line-clamp-3 text-[13px] leading-4 font-medium break-words">
        {eventTitle(event)}
      </span>
    </a>
  );
}

function DayEventList({ day, events }: { day: Date; events: CalendarEvent[] }) {
  const dayLabel = day.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="mt-2 rounded-tile bg-fog p-4 md:mt-4 md:p-8">
      <h2 className="p-4 text-xl font-semibold">
        {isSameDay(day, new Date()) ? `Today, ${dayLabel}` : dayLabel}
      </h2>
      {events.length === 0 ? (
        <p className="px-4 pb-4 text-soft">No events this day.</p>
      ) : (
        events.map((event) => <EventListItem key={event.id} event={event} />)
      )}
    </section>
  );
}

// Continuous infinite-feel scroll: render a wide range of days as a single
// horizontal strip. User scrolls smoothly through individual days; prev/next
// buttons scroll by 7 days at a time.
const DAYS_BACK = 7 * 8; // 8 weeks of history
const DAYS_FORWARD = 7 * 16; // 16 weeks ahead
const TOTAL_DAYS = DAYS_BACK + DAYS_FORWARD;

const WeekGrid = forwardRef<WeekGridHandle, { events: CalendarEvent[] }>(
  function WeekGrid({ events }, ref) {
    const today = new Date();
    const todayMidnight = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );
    const start = new Date(todayMidnight);
    start.setDate(todayMidnight.getDate() - DAYS_BACK);

    const days = Array.from({ length: TOTAL_DAYS }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });

    const eventsByDay = groupEventsByDay(events);
    const containerRef = useRef<HTMLDivElement>(null);

    // Scroll to today on mount (instant, no animation)
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const colWidth = el.scrollWidth / TOTAL_DAYS;
      el.scrollLeft = DAYS_BACK * colWidth;
    }, []);

    // Convert vertical mouse wheel into horizontal scroll, but only when the
    // user's gesture is dominantly vertical (regular mouse) and we have room
    // to scroll horizontally. Lets shift-less mouse users navigate the strip.
    const onWheel = useCallback((e: React.WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // already horizontal — let native handle
      const el = containerRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const next = el.scrollLeft + e.deltaY;
      if (
        (e.deltaY < 0 && el.scrollLeft <= 0) ||
        (e.deltaY > 0 && el.scrollLeft >= max)
      ) {
        return; // at edge — let page scroll vertically
      }
      e.preventDefault();
      el.scrollLeft = Math.max(0, Math.min(max, next));
    }, []);

    useImperativeHandle(ref, () => ({
      scrollDays: (n: number) => {
        const el = containerRef.current;
        if (!el) return;
        const colWidth = el.scrollWidth / TOTAL_DAYS;
        el.scrollBy({ left: n * colWidth, behavior: "smooth" });
      },
      scrollToToday: () => {
        const el = containerRef.current;
        if (!el) return;
        const colWidth = el.scrollWidth / TOTAL_DAYS;
        el.scrollTo({ left: DAYS_BACK * colWidth, behavior: "smooth" });
      },
    }));

    return (
      <div
        ref={containerRef}
        onWheel={onWheel}
        className="snap-x snap-mandatory overflow-x-auto rounded-tile [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex">
          {days.map((day) => {
            const isToday = isSameDay(day, today);
            const dayEvents = eventsByDay.get(dayKey(day)) ?? [];

            return (
              // The gap is padding, so every column has the same width and the
              // scroll position can be worked out from the day number.
              <div
                key={day.toISOString()}
                className="w-[148px] shrink-0 snap-start pr-2 md:w-[188px] lg:w-[228px]"
              >
                <div className="flex h-full min-h-[400px] flex-col gap-2 rounded-tile bg-fog p-4">
                  <div
                    className={cn(
                      "mb-2 flex items-baseline justify-between text-[15px]",
                      isToday ? "font-semibold" : "text-soft",
                    )}
                  >
                    <span>
                      {isToday
                        ? "Today"
                        : day.toLocaleDateString("en-GB", { weekday: "short" })}
                    </span>
                    <span
                      className={cn(
                        isToday &&
                          "rounded-control bg-black px-3 py-1 text-white",
                      )}
                    >
                      {day.getDate()}
                      {day.getDate() === 1 &&
                        ` ${day.toLocaleDateString("en-GB", { month: "short" })}`}
                    </span>
                  </div>
                  {dayEvents.map((event) => (
                    <EventChip key={event.id} event={event} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

function MonthGrid({
  events,
  monthOffset,
}: {
  events: CalendarEvent[];
  monthOffset: number;
}) {
  const { gridStart, viewMonth } = getMonthGridStart(monthOffset);
  const today = new Date();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const cells = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    return d;
    // Drop trailing weeks that hold no day of this month
  }).filter((_, i, all) => i < 7 || all[i - (i % 7)].getMonth() === viewMonth);

  const eventsByDay = groupEventsByDay(events);

  const weekdayHeaders = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const selectedDay =
    selectedKey === null
      ? null
      : (cells.find((c) => dayKey(c) === selectedKey) ?? null);
  const selectedEvents =
    selectedDay !== null ? (eventsByDay.get(dayKey(selectedDay)) ?? []) : [];

  return (
    <>
      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {weekdayHeaders.map((h) => (
          <div key={h} className="py-2 text-center text-sm text-soft">
            {h}
          </div>
        ))}
        {cells.map((day) => {
          const isToday = isSameDay(day, today);
          const inMonth = day.getMonth() === viewMonth;
          const k = dayKey(day);
          const dayEvents = eventsByDay.get(k) ?? [];
          const visible = dayEvents.slice(0, 2);
          const overflow = dayEvents.length - visible.length;
          const isSelected = k === selectedKey;

          return (
            <div
              key={day.toISOString()}
              className={cn(
                "relative flex min-h-16 flex-col gap-1 rounded-inner p-1 md:min-h-40 md:p-2",
                inMonth && "bg-fog",
                isSelected && "outline-3 -outline-offset-3 outline-black",
              )}
            >
              {/* Covers the whole cell; event links sit on top of it */}
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={`${day.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                })}, ${dayEvents.length} ${dayEvents.length === 1 ? "event" : "events"}`}
                onClick={() => setSelectedKey(isSelected ? null : k)}
                className="absolute inset-0 cursor-pointer rounded-inner hover:bg-black/5 focus-visible:outline-3 focus-visible:outline-black"
              />
              <span
                className={cn(
                  "pointer-events-none relative flex size-8 items-center justify-center self-center rounded-control text-sm font-medium md:self-start",
                  isToday ? "bg-black text-white" : !inMonth && "text-soft",
                )}
              >
                {day.getDate()}
              </span>
              {dayEvents.length > 0 && (
                <span className="pointer-events-none relative flex justify-center gap-1 md:hidden">
                  {dayEvents.slice(0, 3).map((event) => (
                    <span
                      key={event.id}
                      className={cn(
                        "size-1.5 rounded-[2px]",
                        event.hostedByUM ? "bg-horn-purple" : "bg-horn-blue",
                      )}
                    />
                  ))}
                </span>
              )}
              <div className="relative hidden gap-1 md:grid">
                {visible.map((event) => (
                  <EventChip key={event.id} event={event} />
                ))}
              </div>
              {overflow > 0 && (
                <span className="pointer-events-none relative hidden px-2 text-xs text-soft md:block">
                  {overflow} more
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Every event of the picked day, including the ones a cell can't fit */}
      {selectedDay !== null && (
        <DayEventList day={selectedDay} events={selectedEvents} />
      )}
    </>
  );
}

export function CalendarView({
  events,
  mode,
  onModeChange,
  monthOffset,
  onPrev,
  onNext,
  onToday,
}: CalendarViewProps) {
  const weekGridRef = useRef<WeekGridHandle>(null);

  // In week mode the grid has its own continuous scroll, so prev/next/today
  // drive the grid directly instead of incrementing weekOffset.
  const handlePrev =
    mode === "week" ? () => weekGridRef.current?.scrollDays(-7) : onPrev;
  const handleNext =
    mode === "week" ? () => weekGridRef.current?.scrollDays(7) : onNext;
  const handleToday =
    mode === "week" ? () => weekGridRef.current?.scrollToToday() : onToday;

  let rangeLabel = "";
  if (mode === "month") {
    const now = new Date();
    const viewDate = new Date(
      now.getFullYear(),
      now.getMonth() + monthOffset,
      1,
    );
    rangeLabel = viewDate.toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    });
  } else {
    // Week mode: show the current calendar week's Mon–Sun span
    const now = new Date();
    const dow = now.getDay();
    const back = dow === 0 ? 6 : dow - 1;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    monday.setDate(monday.getDate() - back);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const short = { day: "numeric", month: "short" } as const;
    rangeLabel = `${monday.toLocaleDateString("en-GB", short)} to ${sunday.toLocaleDateString("en-GB", { ...short, year: "numeric" })}`;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ArrowButton
            direction="left"
            label={mode === "week" ? "Previous week" : "Previous month"}
            onClick={handlePrev}
          />
          <button
            type="button"
            onClick={handleToday}
            className="h-12 cursor-pointer rounded-control bg-fog px-6 text-[15px] font-semibold hover:bg-fog-deep focus-visible:outline-3 focus-visible:outline-black"
          >
            Today
          </button>
          <ArrowButton
            direction="right"
            label={mode === "week" ? "Next week" : "Next month"}
            onClick={handleNext}
          />
          <span className="ml-2 text-[15px] font-semibold md:text-[17px]">
            {rangeLabel}
          </span>
        </div>
        <Segmented
          label="Calendar range"
          options={[
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
          value={mode}
          onChange={onModeChange}
        />
      </div>

      {mode === "week" ? (
        <WeekGrid ref={weekGridRef} events={events} />
      ) : (
        <MonthGrid events={events} monthOffset={monthOffset} />
      )}
    </div>
  );
}

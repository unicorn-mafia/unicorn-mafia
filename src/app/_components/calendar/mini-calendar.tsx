"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "../../_types/calendar";
import { eventStart, isSameDay } from "../../_lib/calendar-data";
import { ArrowButton } from "./arrow-button";

interface MiniCalendarProps {
  events: CalendarEvent[];
  selectedDate: Date | null;
  onSelectDate: (date: Date | null) => void;
}

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0

  const days: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) days.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }
  return days;
}

export function MiniCalendar({
  events,
  selectedDate,
  onSelectDate,
}: MiniCalendarProps) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const days = getMonthDays(viewYear, viewMonth);
  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  const monthLabel = new Date(viewYear, viewMonth).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  // Build a set of dates that have events, tracking if UM or community
  const eventDates = new Map<
    string,
    { hasUM: boolean; hasCommunity: boolean }
  >();
  events.forEach((event) => {
    const d = eventStart(event);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const existing = eventDates.get(key) || {
      hasUM: false,
      hasCommunity: false,
    };
    if (event.hostedByUM) existing.hasUM = true;
    else existing.hasCommunity = true;
    eventDates.set(key, existing);
  });

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  return (
    <div className="rounded-tile bg-fog p-4">
      <div className="mb-4 flex items-center justify-between">
        <ArrowButton
          direction="left"
          label="Previous month"
          onClick={prevMonth}
        />
        <span className="text-[15px] font-semibold">{monthLabel}</span>
        <ArrowButton direction="right" label="Next month" onClick={nextMonth} />
      </div>

      <div className="grid grid-cols-7">
        {weekDays.map((d) => (
          <div key={d} className="py-2 text-center text-xs text-soft">
            {d}
          </div>
        ))}

        {days.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;

          const key = `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;
          const eventInfo = eventDates.get(key);
          const isSelected = !!selectedDate && isSameDay(day, selectedDate);

          return (
            <button
              key={key}
              type="button"
              aria-pressed={isSelected}
              aria-label={day.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
              })}
              onClick={() => onSelectDate(isSelected ? null : day)}
              className={cn(
                "relative flex aspect-square cursor-pointer items-center justify-center rounded-control text-sm focus-visible:outline-3 focus-visible:outline-black",
                isSelected
                  ? "bg-black text-white"
                  : isSameDay(day, today)
                    ? "bg-white font-semibold"
                    : "hover:bg-fog-deep",
              )}
            >
              {day.getDate()}
              {eventInfo && (
                <span className="absolute bottom-1 flex gap-0.5">
                  {eventInfo.hasUM && (
                    <span className="size-1 rounded-[1px] bg-horn-purple" />
                  )}
                  {eventInfo.hasCommunity && (
                    <span className="size-1 rounded-[1px] bg-horn-blue" />
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex gap-4 text-xs text-soft">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-[2px] bg-horn-purple" />
          Hosted by us
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-[2px] bg-horn-blue" />
          Community
        </span>
      </div>
    </div>
  );
}

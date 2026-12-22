"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SegmentedProps<T extends string> {
  /** Names the group for screen readers. */
  label: string;
  options: readonly {
    value: T;
    label: string;
    /** Shown instead of the label, which stays as the accessible name. */
    icon?: ReactNode;
  }[];
  value: T;
  onChange: (value: T) => void;
  /** Set when the switch sits on a fog tile. */
  onFog?: boolean;
}

/** Pill-shaped switch between a few views or filters. */
export default function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  onFog,
}: SegmentedProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex max-w-full rounded-control",
        onFog ? "bg-white" : "bg-fog",
      )}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          aria-label={o.icon ? o.label : undefined}
          className={cn(
            "flex h-12 cursor-pointer items-center rounded-control px-2.5 text-[15px] font-semibold whitespace-nowrap min-[381px]:px-3 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black sm:px-6",
            o.icon && "px-4 sm:px-4",
            value === o.value ? "bg-black text-white" : "hover:bg-fog-deep",
          )}
        >
          {o.icon ?? o.label}
        </button>
      ))}
    </div>
  );
}

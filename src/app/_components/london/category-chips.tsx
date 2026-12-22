import { cn } from "@/lib/utils";
import {
  CATEGORY_META,
  type LocationCategory,
  type LondonLocation,
} from "../../_types/london";

interface CategoryChipsProps {
  categories: LocationCategory[];
  active: Set<LocationCategory>;
  locations: LondonLocation[];
  onToggle: (category: LocationCategory) => void;
  className?: string;
  /** Set when the chips sit on a fog tile. */
  onFog?: boolean;
}

/** Turns the kinds of places on the map on and off. */
export function CategoryChips({
  categories,
  active,
  locations,
  onToggle,
  className,
  onFog,
}: CategoryChipsProps) {
  return (
    <div
      role="group"
      aria-label="Show on the map"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {categories.map((cat) => {
        const on = active.has(cat);
        return (
          <button
            key={cat}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(cat)}
            className={cn(
              "flex cursor-pointer items-center rounded-full font-semibold",
              onFog
                ? "gap-2 px-4 py-2 text-[15px]/6"
                : "gap-2.5 px-5 py-2.5 text-base/[26px]",
              on
                ? onFog
                  ? "bg-white"
                  : "bg-fog"
                : "text-soft inset-ring inset-ring-black/14",
            )}
          >
            <span
              className={cn("size-3 rounded-[3px]", !on && "opacity-30")}
              style={{ backgroundColor: CATEGORY_META[cat].color }}
            />
            {CATEGORY_META[cat].label}
            <span className="font-normal text-soft">
              {locations.filter((l) => l.category === cat).length}
            </span>
          </button>
        );
      })}
    </div>
  );
}

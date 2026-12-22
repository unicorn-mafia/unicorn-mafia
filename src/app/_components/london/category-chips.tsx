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
              "flex h-10 cursor-pointer items-center gap-2 rounded-control px-4 text-sm font-semibold focus-visible:outline-3 focus-visible:outline-black",
              onFog ? "bg-white" : "bg-fog",
              !on && "text-soft line-through",
            )}
          >
            <span
              className="size-2 rounded-[2px]"
              style={{
                backgroundColor: on ? CATEGORY_META[cat].color : "#a3a3a3",
              }}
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

import posthog from "posthog-js";
import {
  ACCESS,
  COSTS,
  TYPES,
  cityKey,
  type Place,
  type PlaceLocation,
} from "../../_types/world";

interface PlaceCardProps {
  place: Place;
  /** Locations matching the current filters, shown ahead of the rest. */
  matching: PlaceLocation[];
  onHover: (id: string | null) => void;
  onSelectCity: (city: string) => void;
}

const MAX_CITIES = 3;

export function PlaceCard({
  place,
  matching,
  onHover,
  onSelectCity,
}: PlaceCardProps) {
  const type = TYPES[place.type];
  const cities = [
    ...new Map(
      [...matching, ...place.locations].map((l) => [cityKey(l), l]),
    ).values(),
  ];
  const facts = [
    place.access && ACCESS[place.access],
    place.cost && COSTS[place.cost],
    place.liveIn && "Live-in",
  ].filter(Boolean);

  return (
    <li
      className="flex flex-col gap-1.5 border-b border-r border-neutral-200 p-4 font-body hover:bg-neutral-50"
      onMouseEnter={() => onHover(place.id)}
      onMouseLeave={() => onHover(null)}
    >
      <span className="flex items-center gap-1.5 text-[11px] text-neutral-600">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: type.color }}
        />
        {type.one}
      </span>
      <a
        href={place.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-bold text-neutral-900 underline-offset-4 hover:underline"
        onClick={() =>
          posthog.capture("world_listing_clicked", {
            name: place.name,
            type: place.type,
          })
        }
      >
        {place.name} <span aria-hidden="true">↗</span>
      </a>
      <p className="text-xs leading-relaxed text-neutral-700">
        {place.tagline}
      </p>
      <p className="flex flex-wrap gap-x-2 text-[11px] text-neutral-600">
        {cities.slice(0, MAX_CITIES).map((l) => (
          <button
            key={cityKey(l)}
            onClick={() => onSelectCity(cityKey(l))}
            className="cursor-pointer underline decoration-neutral-300 underline-offset-2 hover:text-neutral-900 hover:decoration-neutral-900"
          >
            {l.city}
          </button>
        ))}
        {cities.length > MAX_CITIES && (
          <span>+{cities.length - MAX_CITIES} more</span>
        )}
        {place.remote && <span>Remote</span>}
        {!place.remote && !cities.length && <span>Location not published</span>}
      </p>
      <p className="text-[11px] text-neutral-900">
        {facts.join(" · ")}
        {place.costNote && (
          <span className="text-neutral-600">
            {facts.length ? " · " : ""}
            {place.costNote}
          </span>
        )}
      </p>
      {place.unconfirmed && (
        <p className="text-[11px] text-amber-700">
          We couldn't confirm recent activity. Check before you go.
        </p>
      )}
    </li>
  );
}

import {
  ACCESS,
  ANYWHERE,
  COSTS,
  REGIONS,
  TYPES,
  cityKey,
  type Access,
  type Cost,
  type Filters,
  type Place,
  type PlaceLocation,
  type PlaceType,
} from "../_types/world";

export const NO_FILTERS: Filters = {
  types: [],
  region: "",
  cost: "",
  access: "",
  liveIn: false,
  query: "",
  cities: [],
};

export function filtersFromParams(params: URLSearchParams): Filters {
  const region = params.get("region") ?? "";
  const cost = params.get("cost") ?? "";
  const access = params.get("access") ?? "";
  return {
    types: (params.get("type") ?? "")
      .split(",")
      .filter((t): t is PlaceType => Object.hasOwn(TYPES, t)),
    region: ([...REGIONS, ANYWHERE] as string[]).includes(region)
      ? (region as Filters["region"])
      : "",
    cost: Object.hasOwn(COSTS, cost) ? (cost as Cost) : "",
    access: Object.hasOwn(ACCESS, access) ? (access as Access) : "",
    liveIn: params.get("livein") === "1",
    query: params.get("q") ?? "",
    cities: params.getAll("city"),
  };
}

export function filtersToParams(f: Filters): string {
  const params = new URLSearchParams();
  if (f.types.length) params.set("type", f.types.join(","));
  if (f.region) params.set("region", f.region);
  if (f.cost) params.set("cost", f.cost);
  if (f.access) params.set("access", f.access);
  if (f.liveIn) params.set("livein", "1");
  if (f.query) params.set("q", f.query);
  for (const city of f.cities) params.append("city", city);
  return params.toString();
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Locations of a place that survive the region and city filters. */
export function visibleLocations(place: Place, f: Filters): PlaceLocation[] {
  if (f.region === ANYWHERE) return [];
  return place.locations.filter(
    (l) =>
      (!f.region || l.region === f.region) &&
      (!f.cities.length || f.cities.includes(cityKey(l))),
  );
}

export function matches(place: Place, f: Filters): boolean {
  if (f.types.length && !f.types.includes(place.type)) return false;
  if (f.cost && place.cost !== f.cost) return false;
  if (f.access && place.access !== f.access) return false;
  if (f.liveIn && !place.liveIn) return false;
  if (f.region === ANYWHERE && !place.remote && place.locations.length)
    return false;
  if (
    ((f.region && f.region !== ANYWHERE) || f.cities.length) &&
    !visibleLocations(place, f).length
  )
    return false;
  if (f.query) {
    const haystack = fold(
      [
        place.name,
        place.tagline,
        TYPES[place.type].one,
        ...place.focus,
        ...place.locations.flatMap((l) => [l.city, l.country, l.area ?? ""]),
      ].join(" "),
    );
    if (
      !fold(f.query)
        .split(/\s+/)
        .every((word) => haystack.includes(word))
    )
      return false;
  }
  return true;
}

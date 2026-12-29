import { BRAND_COLOURS } from "@/lib/brand";

export const TYPES = {
  house: {
    label: "Hacker houses",
    one: "Hacker house",
    color: BRAND_COLOURS.purple,
  },
  hub: { label: "Hubs", one: "Hub", color: BRAND_COLOURS.blue },
  programme: {
    label: "Programmes",
    one: "Programme",
    color: BRAND_COLOURS.green,
  },
  community: {
    label: "Communities",
    one: "Community",
    color: BRAND_COLOURS.red,
  },
  hackathon: {
    label: "Hackathons",
    one: "Hackathon",
    color: "#EC4899",
  },
  popup: { label: "Pop-ups", one: "Pop-up", color: "#F59E0B" },
  hackerspace: { label: "Hackerspaces", one: "Hackerspace", color: "#14120B" },
} as const;

export const COSTS = {
  free: "Free",
  paid: "You pay",
  funded: "Pays you",
  equity: "Invests for equity",
} as const;

export const ACCESS = {
  open: "Open to all",
  apply: "Apply",
  invite: "Invite only",
} as const;

export const REGIONS = [
  "Europe",
  "North America",
  "Latin America",
  "Asia",
  "Middle East & Africa",
  "Oceania",
] as const;

export const ANYWHERE = "Remote or no fixed place" as const;

export type PlaceType = keyof typeof TYPES;
export type Cost = keyof typeof COSTS;
export type Access = keyof typeof ACCESS;
export type Region = (typeof REGIONS)[number];

export interface PlaceLocation {
  city: string;
  country: string;
  region: Region;
  area?: string;
  lat: number;
  lng: number;
}

export interface Place {
  id: string;
  name: string;
  type: PlaceType;
  tagline: string;
  url: string;
  locations: PlaceLocation[];
  remote: boolean;
  liveIn: boolean;
  access?: Access;
  cost?: Cost;
  costNote?: string;
  focus: string[];
  checked: string;
  unconfirmed: boolean;
}

export interface Filters {
  types: PlaceType[];
  region: Region | typeof ANYWHERE | "";
  cost: Cost | "";
  access: Access | "";
  liveIn: boolean;
  query: string;
  cities: string[];
}

export const cityKey = (l: Pick<PlaceLocation, "city" | "country">) =>
  `${l.city}, ${l.country}`;

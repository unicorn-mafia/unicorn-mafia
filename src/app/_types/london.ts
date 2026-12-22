export type LocationCategory =
  | "coworking"
  | "vc"
  | "startup"
  | "bigtech"
  | "events";

export interface LondonLocation {
  id: string;
  name: string;
  category: LocationCategory;
  lat: number;
  lng: number;
  area: string;
  url: string;
  tagline?: string;
  logo?: string;
  // VC-specific
  stages?: string;
  twitter?: string[];
  // Events only
  eventDate?: string;
}

export const CATEGORY_META: Record<
  LocationCategory,
  { label: string; color: string; icon: string; cta: string }
> = {
  coworking: {
    label: "Co-working",
    color: "#4EF9BD",
    icon: "laptop",
    cta: "Book a desk",
  },
  vc: { label: "VCs", color: "#B307EB", icon: "bank", cta: "See portfolio" },
  startup: {
    label: "Startups",
    color: "#3198F1",
    icon: "rocket",
    cta: "See careers",
  },
  bigtech: {
    label: "Big tech",
    color: "#EE1701",
    icon: "building",
    cta: "See careers",
  },
  events: {
    label: "Events",
    color: "#F59E0B",
    icon: "calendar",
    cta: "RSVP",
  },
};

export const EVENT_TOPICS = [
  "general",
  "ai",
  "developers",
  "investors",
  "fintech",
  "deeptech",
  "climate",
  "crypto",
  "hackathon",
  "mobile",
  "marketing",
] as const;

export type EventTopic = (typeof EVENT_TOPICS)[number];

type EventBase = {
  slug: string;
  name: string;
  city: string;
  /** ISO 3166-1 alpha-2 */
  country: string;
  url: string;
  /** Page the dates were checked against. */
  source: string;
  description: string;
  attendees?: number;
  topics: EventTopic[];
};

export type ConfirmedEvent = EventBase & {
  status: "confirmed";
  /** YYYY-MM-DD, inclusive */
  start: string;
  end: string;
};

// Organisers often publish next year's dates late. An estimated event carries
// only the month its last edition ran in, so the page never shows a made-up day.
export type EstimatedEvent = EventBase & {
  status: "estimated";
  /** YYYY-MM */
  month: string;
  /** Dates of the previous edition, shown as context. */
  lastEdition?: { start: string; end: string };
};

export type EuropeanEvent = ConfirmedEvent | EstimatedEvent;

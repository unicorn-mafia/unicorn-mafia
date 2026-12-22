"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Segmented from "../page/segmented";

const HELSINKI_IMG = "/hackathons-events/events/helsinki-pixel.jpg";
const NYC_IMG = "/hackathons-events/events/nyc-pixel.jpg";
const WARSAW_IMG = "/hackathons-events/events/warsaw-pixel.jpg";
const MOZART_IMG = "/hackathons-events/events/london-mozart.jpg";
const HACKEUROPE_IMG = "/hackathons-events/events/london-hackeurope.jpg";

type CardLabel = "Hosted" | "Forward deployed" | "Co-op";

/** Partner / sponsor marks on the card image — same shell for every sticker. */
type EventSticker =
  | { kind: "img"; src: string; alt: string }
  | { kind: "text"; label: string };

interface MetricLine {
  label: string;
  value: string;
}

interface EventData {
  title: string;
  date: string;
  sortDate: number;
  location: string;
  cardLabel: CardLabel;
  image: string;
  tagline: string;
  metrics: MetricLine[];
  trophies: number;
  stickers?: EventSticker[];
}

const events: EventData[] = [
  {
    title: "Mozart AI Hackathon",
    date: "March 2026",
    sortDate: 202603,
    location: "London",
    cardLabel: "Co-op",
    image: MOZART_IMG,
    tagline: "OpenAI × ElevenLabs × Unicorn Mafia",
    metrics: [
      { label: "Signups", value: "300+" },
      { label: "Partners", value: "OpenAI, ElevenLabs" },
      { label: "Format", value: "48 hours" },
    ],
    trophies: 0,
    stickers: [
      {
        kind: "img",
        src: "/hackathons-events/stickers/openai.png",
        alt: "OpenAI",
      },
      {
        kind: "img",
        src: "/hackathons-events/stickers/elevenlabs.svg",
        alt: "ElevenLabs",
      },
    ],
  },
  {
    title: "Project ElevenLabs",
    date: "December 2025",
    sortDate: 202512,
    location: "Warsaw, Poland",
    cardLabel: "Forward deployed",
    image: WARSAW_IMG,
    tagline: "Voice AI hackathon in Warsaw",
    metrics: [
      { label: "X views", value: "111K+" },
      { label: "Builders", value: "50+" },
      { label: "Sponsor", value: "ElevenLabs" },
    ],
    trophies: 1,
    stickers: [
      {
        kind: "img",
        src: "/hackathons-events/stickers/elevenlabs.svg",
        alt: "ElevenLabs",
      },
    ],
  },
  {
    title: "Junction Helsinki",
    date: "November 2025",
    sortDate: 202511,
    location: "Helsinki, Finland",
    cardLabel: "Forward deployed",
    image: HELSINKI_IMG,
    tagline: "Europe's largest hackathon",
    metrics: [
      { label: "Flown out", value: "25" },
      { label: "Teams won", value: "2" },
      { label: "Hackers", value: "1,500+" },
    ],
    trophies: 2,
    stickers: [
      {
        kind: "img",
        src: "/hackathons-events/stickers/junction.png",
        alt: "Junction",
      },
    ],
  },
  {
    title: "Mafia in Manhattan",
    date: "October 2025",
    sortDate: 202510,
    location: "New York City",
    cardLabel: "Hosted",
    image: NYC_IMG,
    tagline: "Transatlantic builder invasion",
    metrics: [
      { label: "Builders", value: "35" },
      { label: "Prizes", value: "$100k" },
      { label: "City", value: "New York" },
    ],
    trophies: 1,
    stickers: [
      {
        kind: "img",
        src: "/hackathons-events/stickers/coral.png",
        alt: "Coral",
      },
    ],
  },
  {
    title: "HackEurope",
    date: "2025",
    sortDate: 202509,
    location: "Europe",
    cardLabel: "Forward deployed",
    image: HACKEUROPE_IMG,
    tagline: "Flew builders out to compete",
    metrics: [
      { label: "Builders", value: "30+" },
      { label: "Format", value: "Flew out" },
      { label: "Status", value: "Complete" },
    ],
    trophies: 0,
    stickers: [{ kind: "text", label: "HackEurope" }],
  },
];

const sortedEvents = [...events].sort((a, b) => b.sortDate - a.sortDate);

const LABEL_COLOR: Record<CardLabel, string> = {
  Hosted: "bg-horn-purple",
  "Forward deployed": "bg-horn-blue",
  "Co-op": "bg-horn-mint",
};

const FILTERS = [
  { value: "all", label: "All", text: "Everywhere we have hacked so far." },
  { value: "Hosted", label: "Hosted", text: "Hosted in the stable." },
  {
    value: "Forward deployed",
    label: "Deployed",
    text: "Builders sent to win globally.",
  },
  { value: "Co-op", label: "Co-op", text: "Run alongside partners." },
] as const;

type Filter = (typeof FILTERS)[number]["value"];

const MILESTONES = [
  {
    value: "6",
    label: "hackathons hosted",
    color: "bg-horn-purple text-white",
  },
  { value: "500+", label: "hackathon wins", color: "bg-horn-blue" },
  { value: "361k+", label: "views on X", color: "bg-horn-mint" },
  { value: "5", label: "cities", color: "bg-horn-red text-white" },
];

function EventCard({ event, lead }: { event: EventData; lead: boolean }) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-tile bg-fog p-2",
        lead && "md:col-span-2",
      )}
    >
      {/* The black and white art takes on the colour behind it */}
      <div
        className={cn(
          "relative h-80 overflow-hidden rounded-control wide:h-96",
          LABEL_COLOR[event.cardLabel],
        )}
      >
        <Image
          src={event.image}
          alt=""
          fill
          sizes={
            lead
              ? "(min-width: 768px) 66vw, 100vw"
              : "(min-width: 1100px) 33vw, (min-width: 768px) 50vw, 100vw"
          }
          className={cn(
            "object-cover mix-blend-screen brightness-80 contrast-160",
            lead ? "object-[50%_30%]" : "object-top",
          )}
        />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
          {event.stickers?.map((s) => (
            <span
              key={s.kind === "img" ? s.src : s.label}
              className="flex h-10 items-center rounded-control bg-white px-4 text-sm font-semibold"
            >
              {s.kind === "img" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.src}
                  alt={s.alt}
                  className="h-5 w-auto max-w-24 object-contain"
                />
              ) : (
                s.label
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-8 p-4 pt-8 md:p-6 md:pt-8">
        <div className="grid gap-4">
          <h2 className="bit-m">{event.title}</h2>
          <p className="text-[17px] leading-6">{event.tagline}</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] leading-5 text-soft">
            <span className="flex items-center gap-2 font-medium text-black">
              <span
                className={cn(
                  "size-2 rounded-[2px]",
                  LABEL_COLOR[event.cardLabel],
                )}
              />
              {event.cardLabel}
            </span>
            {event.location}, {event.date}
          </p>
        </div>
        <dl className="grid gap-2 text-[15px] leading-5">
          {event.metrics.map((m) => (
            <div key={m.label} className="flex justify-between gap-4">
              <dt className="text-soft">{m.label}</dt>
              <dd className="text-right font-semibold">{m.value}</dd>
            </div>
          ))}
          {event.trophies > 0 && (
            <div className="flex justify-between gap-4">
              <dt className="text-soft">Trophies</dt>
              <dd className="font-semibold">{event.trophies}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  );
}

export default function EventsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = sortedEvents.filter(
    (e) => filter === "all" || e.cardLabel === filter,
  );

  return (
    <>
      <dl className="grid grid-cols-2 gap-2 md:gap-4 wide:grid-cols-4">
        {MILESTONES.map((m) => (
          <div
            key={m.label}
            className={cn(
              "flex min-h-40 flex-col-reverse justify-between gap-8 rounded-tile p-4 md:min-h-64 md:p-8",
              m.color,
            )}
          >
            <dt className="text-[17px] leading-6">{m.label}</dt>
            <dd className="bit-l">{m.value}</dd>
          </div>
        ))}
      </dl>

      <section id="events" className="grid scroll-mt-24 gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <Segmented
            label="Kind of hackathon"
            options={FILTERS}
            value={filter}
            onChange={setFilter}
          />
          <p className="text-[15px] text-soft" aria-live="polite">
            {FILTERS.find((f) => f.value === filter)?.text}
          </p>
        </div>
        <div className="grid gap-2 md:grid-cols-2 md:gap-4 wide:grid-cols-3">
          {shown.map((event, i) => (
            <EventCard
              key={event.title}
              event={event}
              lead={filter === "all" && i === 0}
            />
          ))}
        </div>
      </section>
    </>
  );
}

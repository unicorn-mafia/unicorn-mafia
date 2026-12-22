import Image from "next/image";

interface EventData {
  place: string;
  title: string;
  date: string;
  tagline: string;
  image: string;
  /** Colour the black and white art is printed on. */
  tint: string;
  metrics: { label: string; value: string }[];
}

/** Newest first. */
const EVENTS: EventData[] = [
  {
    place: "London",
    title: "Mozart AI Hackathon",
    date: "March 2026",
    tagline: "OpenAI × ElevenLabs × Unicorn Mafia",
    image: "/hackathons-events/events/london-mozart.jpg",
    tint: "var(--color-horn-mint)",
    metrics: [
      { label: "Signups", value: "300+" },
      { label: "Partners", value: "OpenAI, ElevenLabs" },
      { label: "Format", value: "48 hours" },
    ],
  },
  {
    place: "Warsaw",
    title: "Project ElevenLabs",
    date: "December 2025",
    tagline: "Voice AI hackathon in Warsaw",
    image: "/hackathons-events/events/warsaw-pixel.jpg",
    tint: "var(--color-horn-blue)",
    metrics: [
      { label: "X views", value: "111K+" },
      { label: "Builders", value: "50+" },
      { label: "Sponsor", value: "ElevenLabs" },
      { label: "Trophies", value: "1" },
    ],
  },
  {
    place: "Helsinki",
    title: "Junction Helsinki",
    date: "November 2025",
    tagline: "Europe's largest hackathon",
    image: "/hackathons-events/events/helsinki-pixel.jpg",
    tint: "var(--color-horn-purple)",
    metrics: [
      { label: "Flown out", value: "25" },
      { label: "Teams won", value: "2" },
      { label: "Hackers", value: "1,500+" },
      { label: "Trophies", value: "2" },
    ],
  },
  {
    place: "New York",
    title: "Mafia in Manhattan",
    date: "October 2025",
    tagline: "Transatlantic builder invasion",
    image: "/hackathons-events/events/nyc-pixel.jpg",
    tint: "var(--color-horn-red)",
    metrics: [
      { label: "Builders", value: "35" },
      { label: "Prizes", value: "$100k" },
      { label: "Trophies", value: "1" },
    ],
  },
  {
    place: "Europe",
    title: "HackEurope",
    date: "2025",
    tagline: "Flew builders out to compete",
    image: "/hackathons-events/events/london-hackeurope.jpg",
    tint: "#c4cfdb",
    metrics: [
      { label: "Builders", value: "30+" },
      { label: "Format", value: "Flew out" },
    ],
  },
];

function EventCard({ event }: { event: EventData }) {
  return (
    <article className="cut grid min-h-100 bg-fog [--r:28px] [--step:16px] tab:grid-cols-2 tab:[--r:40px] tab:[--step:24px]">
      <div className="flex flex-col justify-between gap-7 px-5 pt-7 pb-3 tab:gap-10 tab:p-12">
        <div className="text-[17px]/[26px]">
          <h2 className="bit text-[44px]/10 tab:text-[60px]/[52px]">
            {event.place}
          </h2>
          <h3 className="mt-6 text-[22px]/[30px] font-semibold">
            {event.title}, {event.date}
          </h3>
          <p className="text-soft">{event.tagline}</p>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {event.metrics.map((m) => (
            <div key={m.label}>
              <dt className="text-[15px]/[26px] text-soft">{m.label}</dt>
              <dd className="text-xl/7 font-semibold">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div
        className="relative h-60 tab:h-auto"
        style={{ backgroundColor: event.tint }}
      >
        <Image
          src={event.image}
          alt=""
          fill
          sizes="(min-width: 861px) 50vw, 100vw"
          className="object-cover object-[50%_30%] mix-blend-multiply contrast-135 grayscale"
        />
      </div>
    </article>
  );
}

export default function EventsSection() {
  return (
    <section
      id="events"
      aria-label="Hackathons"
      className="grid gap-4 tab:gap-6"
    >
      {EVENTS.map((event) => (
        <EventCard key={event.title} event={event} />
      ))}
    </section>
  );
}

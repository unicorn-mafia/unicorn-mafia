import Image from "next/image";
import Link from "next/link";
import ClosingTile from "../_components/page/closing-tile";
import PageHeader from "../_components/page/page-header";

const DEMO_EVENTS = [
  {
    name: "Chapter 1",
    date: "January 2025",
    location: "King's Cross",
    stamp: "/demos/chapter1-stamp.png",
    link: "/d/1",
  },
];

export default function Demos() {
  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Demo nights & demo days">
        <p>
          Curated events we run for developers from our community in London.
          Generally open to the public and catered for any developer or
          technical person who wants to learn from some of the best people out
          there.
        </p>
        <p>
          The goal is simple: inspire more people to build and keep up with the
          latest trends and hacks in tech. Think of it as bringing your X feed
          into a curated room.
        </p>
        <p>Cool shit, real builders, no fluff.</p>
      </PageHeader>

      <section aria-label="Past events" className="grid gap-2 md:gap-4">
        {DEMO_EVENTS.map((event) => (
          <Link
            key={event.link}
            href={event.link}
            className="flex flex-col justify-between gap-8 rounded-tile bg-horn-red p-6 text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black md:flex-row md:items-end md:p-12"
          >
            <div className="grid gap-6">
              <h2 className="bit-l">{event.name}</h2>
              <p className="text-[17px] leading-6">
                {event.date}, {event.location}
              </p>
            </div>
            <Image
              src={event.stamp}
              alt=""
              width={800}
              height={800}
              sizes="(min-width: 768px) 384px, 90vw"
              className="order-first w-full max-w-96 md:order-last md:w-1/2"
            />
          </Link>
        ))}
      </section>

      <ClosingTile title="Want to demo?" />
    </div>
  );
}

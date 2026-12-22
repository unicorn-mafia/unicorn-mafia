import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import PixelArt, { ICONS } from "../pixel/pixel-art";

const BLOCKS = [
  {
    title: "Events",
    text: "London tech events, including the ones we host.",
    href: "/e",
    icon: ICONS.calendar,
    color: "bg-horn-blue",
  },
  {
    title: "1,000+ devs",
    text: "Developers and founders. Meet the team behind it.",
    href: "/t",
    icon: ICONS.people,
    color: "bg-horn-mint",
  },
  {
    title: "Demo nights",
    text: "Members show what they have built.",
    href: "/d",
    icon: ICONS.screen,
    color: "bg-horn-red text-white",
  },
  {
    title: "30+ companies",
    text: "Founded or run by our members.",
    href: "/c",
    icon: ICONS.rocket,
    color: "bg-fog",
  },
];

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

export default function ColorBlocks() {
  return (
    <section className="grid grid-cols-2 gap-2 md:gap-4 wide:grid-cols-4">
      <Link
        href="/h"
        className={cn(
          "relative col-span-full flex min-h-[480px] flex-col justify-end overflow-hidden rounded-tile bg-horn-purple p-6 text-white md:p-8",
          FOCUS,
        )}
      >
        <div className="absolute inset-x-0 top-0 h-[64%] mix-blend-screen mask-b-from-76% md:left-auto md:h-full md:w-3/5 md:mask-b-from-100% md:mask-l-from-76%">
          <Image
            src="/hackathons-events/events/nyc-pixel.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover object-[50%_20%] brightness-80 contrast-160"
          />
        </div>
        <div className="relative md:max-w-[40%]">
          <h2 className="bit-l">500+ hackathon wins</h2>
          <p className="mt-4 text-[17px] leading-6">
            We&apos;ve taken teams to New York, Helsinki and Warsaw.
          </p>
        </div>
      </Link>

      {BLOCKS.map((b) => (
        <Link
          key={b.href}
          href={b.href}
          className={cn(
            "flex min-h-64 flex-col justify-between gap-8 rounded-tile p-4 md:min-h-80 md:p-8",
            b.color,
            FOCUS,
          )}
        >
          <PixelArt cells={b.icon} beads className="size-14 md:size-[72px]" />
          <div>
            <h2 className="bit-m">{b.title}</h2>
            <p className="mt-4 text-[15px] leading-5 md:text-[17px] md:leading-6">
              {b.text}
            </p>
          </div>
        </Link>
      ))}
    </section>
  );
}

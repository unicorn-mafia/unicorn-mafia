import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { isHidden } from "../../_lib/hidden-pages";
import PixelArt, { ICONS, type Cells } from "../pixel/pixel-art";

interface Block {
  title: string;
  text: string;
  /** Leave out for a tile that is not a link. */
  href?: string;
  icon: Cells;
}

const ALL_BLOCKS: Block[] = [
  {
    title: "Events",
    text: "London tech events, including the ones we host.",
    href: "/e",
    icon: ICONS.calendar,
  },
  {
    title: "1,000+ devs",
    text: "Developers and founders. Meet the team behind it.",
    href: "/t",
    icon: ICONS.people,
  },
  {
    title: "Demo nights",
    text: "Members show what they have built.",
    href: "/d",
    icon: ICONS.screen,
  },
  {
    title: "30+ companies",
    text: "Founded or run by our members.",
    href: "/c",
    icon: ICONS.rocket,
  },
  // These fill in while pages above are hidden.
  {
    title: "London map",
    text: "Co-working spaces, VCs, startups and big tech.",
    href: "/l",
    icon: ICONS.pin,
  },
  {
    title: "Sponsors",
    text: "The companies that back our events.",
    href: "/s",
    icon: ICONS.heart,
  },
  {
    title: "1,000+ devs",
    text: "Developers and founders.",
    icon: ICONS.people,
  },
];

const BLOCKS = ALL_BLOCKS.filter((b) => !b.href || !isHidden(b.href)).slice(
  0,
  4,
);

const COLORS = [
  "bg-horn-blue",
  "bg-horn-mint",
  "bg-horn-red text-white",
  "bg-fog",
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

      {BLOCKS.map((b, i) => {
        const className = cn(
          "flex min-h-64 flex-col justify-between gap-8 rounded-tile p-4 md:min-h-80 md:p-8",
          COLORS[i],
          b.href && FOCUS,
        );
        const content = (
          <>
            <PixelArt cells={b.icon} beads className="size-14 md:size-[72px]" />
            <div>
              <h2 className="bit-m">{b.title}</h2>
              <p className="mt-4 text-[15px] leading-5 md:text-[17px] md:leading-6">
                {b.text}
              </p>
            </div>
          </>
        );
        return b.href ? (
          <Link key={b.title} href={b.href} className={className}>
            {content}
          </Link>
        ) : (
          <div key={b.title} className={className}>
            {content}
          </div>
        );
      })}
    </section>
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal/reveal";

// Heights balance the empty space baked into each logo file.
// Crests and the YC tile have inner detail that solid black would fill in.
const companies = [
  { name: "Anthropic", logo: "/companies/anthropic.svg", height: 18 },
  { name: "OpenAI", logo: "/companies/openai.svg", height: 56 },
  { name: "Google", logo: "/companies/google.svg", height: 64 },
  { name: "Meta", logo: "/companies/meta.svg", height: 64 },
  { name: "Nvidia", logo: "/companies/nvidia.svg", height: 26 },
  { name: "Amazon", logo: "/companies/amazon.svg", height: 64 },
  { name: "Apple", logo: "/companies/apple.svg", height: 64 },
  { name: "Palantir", logo: "/companies/palantir-hd.svg", height: 64 },
  { name: "xAI", logo: "/companies/xai-hd.svg", height: 64 },
  {
    name: "Y Combinator",
    logo: "/companies/ycombinator.svg",
    height: 64,
    detailed: true,
  },
  {
    name: "Cambridge",
    logo: "/companies/cambridge.svg",
    height: 40,
    detailed: true,
  },
  { name: "Oxford", logo: "/companies/oxford.svg", height: 40, detailed: true },
  { name: "Imperial", logo: "/companies/imperial.svg", height: 18 },
  { name: "UCL", logo: "/companies/ucl.svg", height: 30 },
];

function Strip({ copy }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy}
      className={cn(
        "flex h-18 flex-none animate-[logo-strip_84s_linear_infinite] items-center gap-14 pr-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none tab:gap-24 tab:pr-24",
        copy && "motion-reduce:hidden",
      )}
    >
      {companies.map((c) => (
        <li key={c.name} className="flex-none">
          <Image
            src={c.logo}
            alt={copy ? "" : c.name}
            width={160}
            height={c.height}
            unoptimized
            // Lazy loading would change widths while the strip moves
            loading="eager"
            className={cn(
              "w-auto max-w-none opacity-85",
              c.detailed ? "grayscale" : "brightness-0",
            )}
            style={{ height: c.height }}
          />
        </li>
      ))}
    </ul>
  );
}

export default function TrustBy() {
  return (
    <section className="pb-32 tab:pb-52">
      <Reveal>
        <h2 className="wrap bit-h">Our hackers come from</h2>
      </Reveal>
      {/* Two extra copies keep very wide screens full while it loops */}
      <Reveal delay={150}>
        <div className="group mt-14 flex overflow-hidden motion-reduce:overflow-x-auto">
          <Strip />
          <Strip copy />
          <Strip copy />
        </div>
      </Reveal>
    </section>
  );
}

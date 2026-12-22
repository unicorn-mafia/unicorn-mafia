import Image from "next/image";
import { cn } from "@/lib/utils";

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

export default function TrustBy() {
  return (
    <section>
      <h2 className="text-center text-2xl font-medium leading-8 text-soft">
        Our hackers come from
      </h2>
      <ul className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-6 md:grid-cols-4 wide:grid-cols-7">
        {companies.map((c) => (
          <li key={c.name} className="flex justify-center">
            <Image
              src={c.logo}
              alt={c.name}
              width={160}
              height={c.height}
              unoptimized
              className={cn(
                "w-auto max-w-full object-contain",
                c.detailed ? "grayscale" : "brightness-0",
              )}
              style={{ height: c.height }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

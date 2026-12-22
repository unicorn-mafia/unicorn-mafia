import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Sponsor } from "../../_data/sponsors";

interface SponsorCardProps {
  sponsor: Sponsor;
  showLabel?: boolean;
}

export function SponsorCard({ sponsor, showLabel }: SponsorCardProps) {
  return (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex aspect-square flex-col rounded-tile bg-fog p-4 hover:bg-fog-deep focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black"
    >
      {showLabel && sponsor.label && (
        <span className="absolute top-4 left-4 flex items-center gap-2 text-sm leading-4 font-medium">
          <span
            className="size-2 rounded-[2px]"
            style={{ backgroundColor: sponsor.label.color }}
          />
          {sponsor.label.text}
        </span>
      )}
      <div className="flex min-h-0 flex-1 items-center justify-center">
        {sponsor.logo ? (
          // Padded logos need the whole tile to read at the same size as the
          // rest. Multiply hides the white background some of the files have.
          <div
            className={cn(
              "relative mix-blend-multiply",
              !sponsor.logoFit && "h-8 w-32 max-w-full",
              sponsor.logoFit === "padded" && "size-full",
              sponsor.logoFit === "mark" && "size-20",
              sponsor.logoFit === "solid" &&
                "size-20 overflow-hidden rounded-inner md:size-24",
            )}
          >
            <Image
              src={sponsor.logo}
              alt=""
              fill
              sizes="256px"
              className="object-contain grayscale transition-[filter] group-hover:grayscale-0"
            />
          </div>
        ) : (
          <span aria-hidden="true" className="bit-m text-center">
            {sponsor.name}
          </span>
        )}
      </div>
      <h3
        className={cn(
          "truncate text-center text-sm leading-4 font-medium",
          !sponsor.logo && "sr-only",
        )}
      >
        {sponsor.name}
      </h3>
    </a>
  );
}

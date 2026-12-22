"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { MONO_LOGOS } from "../../_data/logos";

export const TILE_GRID = "grid grid-cols-2 gap-3 tab:grid-cols-4 tab:gap-6";

interface LogoTileProps {
  name: string;
  href: string;
  /** Used when there is no black logo for this name in _data/logos.ts. */
  fallbackLogo?: string;
  /** Short note in the top left corner. */
  note?: { text: string; color: string };
  onClick?: () => void;
}

/** Link to a company, showing its logo in black, or its name. */
export default function LogoTile({
  name,
  href,
  fallbackLogo,
  note,
  onClick,
}: LogoTileProps) {
  const [failed, setFailed] = useState(false);
  const logo = MONO_LOGOS[name];
  const fallback = !logo && !failed ? fallbackLogo : undefined;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="cut relative flex h-32 items-center justify-center gap-2.5 bg-fog p-4 hover:bg-fog-deep tab:h-42 tab:gap-3.5 tab:p-6"
    >
      {note && (
        <span className="absolute top-3 left-3 flex items-center gap-2 text-xs font-medium tab:top-5 tab:left-5 tab:text-sm">
          <span
            className="size-2 rounded-[2px]"
            style={{ backgroundColor: note.color }}
          />
          {note.text}
        </span>
      )}
      {logo && (
        <Image
          src={logo.src}
          alt={logo.symbol ? "" : name}
          width={logo.width}
          height={logo.height}
          style={
            {
              "--w": `${logo.width}px`,
              aspectRatio: `${logo.width}/${logo.height}`,
            } as CSSProperties
          }
          className="h-auto w-[calc(var(--w)*0.76)] max-w-full min-w-0 tab:w-(--w)"
        />
      )}
      {fallback && (
        // Multiply hides the white background some logos have
        <span className="relative h-10 w-32 max-w-full mix-blend-multiply">
          <Image
            src={fallback}
            alt={name}
            fill
            sizes="256px"
            unoptimized={fallback.startsWith("http")}
            className="object-contain grayscale"
            onError={() => setFailed(true)}
          />
        </span>
      )}
      {(logo?.symbol || (!logo && !fallback)) && (
        <span className="text-base/5 font-semibold tab:text-xl/[26px]">
          {name}
        </span>
      )}
    </a>
  );
}

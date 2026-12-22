"use client";

import { motion, AnimatePresence } from "framer-motion";
import PixelArt, { ICONS } from "../pixel/pixel-art";
import type { LondonLocation } from "../../_types/london";
import { CATEGORY_META } from "../../_types/london";

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

interface LocationCardProps {
  location: LondonLocation | null;
  onClose: () => void;
}

export function LocationCard({ location, onClose }: LocationCardProps) {
  const detail = location?.stages
    ? `Invests in ${location.stages}`
    : location?.tagline;
  return (
    <AnimatePresence>
      {location && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="absolute inset-x-4 bottom-4 z-[1000] grid gap-4 rounded-control bg-white p-6 md:right-auto md:w-80"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span
                className="size-2 rounded-[2px]"
                style={{
                  backgroundColor: CATEGORY_META[location.category].color,
                }}
              />
              {CATEGORY_META[location.category].label}
            </span>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className={`-m-2 flex size-10 cursor-pointer items-center justify-center rounded-control hover:bg-fog ${FOCUS}`}
            >
              <PixelArt cells={ICONS.close} className="size-4" />
            </button>
          </div>

          <div className="text-[15px] leading-5">
            <h3 className="text-xl leading-6 font-semibold">{location.name}</h3>
            <p className="mt-1 text-soft">{location.area}</p>
            {detail && <p className="mt-3">{detail}</p>}
            {location.twitter && location.twitter.length > 0 && (
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {location.twitter.map((handle) => (
                  <a
                    key={handle}
                    href={`https://x.com/${handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-4 hover:no-underline ${FOCUS}`}
                  >
                    @{handle}
                  </a>
                ))}
              </p>
            )}
          </div>

          <a
            href={location.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`pill justify-self-start ${FOCUS}`}
          >
            {CATEGORY_META[location.category].cta}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

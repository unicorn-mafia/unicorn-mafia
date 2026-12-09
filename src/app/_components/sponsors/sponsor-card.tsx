"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Sponsor } from "../../_data/sponsors";

interface SponsorCardProps {
  sponsor: Sponsor;
}

export function SponsorCard({ sponsor }: SponsorCardProps) {
  return (
    <Link
      href={sponsor.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block aspect-square border border-neutral-600 bg-neutral-50 hover:bg-neutral-100 transition-colors group"
    >
      <div className="h-full flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          {sponsor.logo ? (
            // Logos with a logoSize override are square files with wide padding,
            // so they need the whole tile to read at the same size as the rest.
            <div
              className={`relative ${sponsor.logoSize ? "w-full h-full scale-125" : "w-[128px] h-[30px]"}`}
            >
              <Image
                src={sponsor.logo}
                alt={`${sponsor.name} logo`}
                fill
                className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ) : (
            <span className="font-title text-lg tracking-tight text-center text-neutral-900">
              {sponsor.name}
            </span>
          )}
        </div>

        <div className="border-t border-neutral-400 px-1 py-2 text-center">
          <h3 className="text-[10px] font-body font-medium text-neutral-900 tracking-wide leading-none truncate group-hover:text-neutral-700">
            {sponsor.name.toUpperCase()}
          </h3>
        </div>
      </div>
    </Link>
  );
}

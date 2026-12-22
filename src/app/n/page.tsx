"use client";

import { useState } from "react";
import newsFeedRaw from "@/data/news-feed.json";
import { cn } from "@/lib/utils";
import PageHeader from "../_components/page/page-header";
import Segmented from "../_components/page/segmented";

interface NewsItem {
  id: string;
  platform: "x" | "linkedin";
  category: "launches" | "product" | "hackathon_wins";
  author: string;
  date: string;
  blurb: string;
  postUrl: string;
}

const newsFeed = newsFeedRaw as NewsItem[];

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "launches", label: "Launches" },
  { value: "product", label: "Product" },
  { value: "hackathon_wins", label: "Hackathon wins" },
] as const;

type FilterKey = (typeof CATEGORIES)[number]["value"];

const CATEGORY = {
  launches: { label: "Launch", tile: "bg-horn-blue", dot: "bg-horn-blue" },
  product: {
    label: "Product",
    tile: "bg-horn-purple text-white",
    dot: "bg-horn-purple",
  },
  hackathon_wins: {
    label: "Hackathon win",
    tile: "bg-horn-mint",
    dot: "bg-horn-mint",
  },
};

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T12:00:00Z");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NewsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const items = newsFeed
    .filter((i) => filter === "all" || i.category === filter)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="News">
        <p>Launches, products and wins from the Unicorn Mafia community.</p>
      </PageHeader>

      <div className="grid gap-4">
        <div className="flex">
          <Segmented
            label="Category"
            options={CATEGORIES}
            value={filter}
            onChange={setFilter}
          />
        </div>

        {items.length === 0 ? (
          <p className="rounded-tile bg-fog p-6 md:p-12">No posts yet.</p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 md:gap-4 wide:grid-cols-3">
            {items.map((item, i) => {
              // The newest post leads the page in its category colour
              const lead = i === 0;
              const category = CATEGORY[item.category];
              return (
                <a
                  key={item.id}
                  href={item.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex min-h-64 flex-col justify-between gap-8 rounded-tile p-6 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black",
                    lead
                      ? cn("col-span-full md:min-h-80 md:p-12", category.tile)
                      : "bg-fog hover:bg-fog-deep",
                  )}
                >
                  <div className="grid gap-4">
                    <span className="flex items-center gap-2 text-sm leading-4 font-medium">
                      {!lead && (
                        <span
                          className={cn("size-2 rounded-[2px]", category.dot)}
                        />
                      )}
                      {category.label}
                    </span>
                    <p
                      className={cn(
                        lead
                          ? "max-w-[880px] text-2xl leading-8 font-semibold text-pretty md:text-4xl md:leading-12"
                          : "text-[17px] leading-6",
                      )}
                    >
                      {item.blurb}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-4 text-[15px] leading-5">
                    <div>
                      <p className="font-semibold">{item.author}</p>
                      <p className={cn(!lead && "text-soft")}>
                        {formatDate(item.date)}
                      </p>
                    </div>
                    <span className="flex items-center gap-2 font-medium">
                      {item.platform === "x" ? <XIcon /> : <LinkedInIcon />}
                      {item.platform === "x" ? "View on X" : "View on LinkedIn"}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

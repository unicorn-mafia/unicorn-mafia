"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ClosingTile from "../_components/page/closing-tile";
import PageHeader from "../_components/page/page-header";

const ORGANIZATION = {
  name: "Unicorn Mafia",
  website: "https://www.unicornmafia.ai",
  email: "stable@unicornmafia.ai",
  linkedInCompanyId: "108478332",
};

function generateLinkedInUrl(year: number, month: number): string {
  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: "Community Member",
    issueYear: year.toString(),
    issueMonth: month.toString(),
    certUrl: ORGANIZATION.website,
    organizationId: ORGANIZATION.linkedInCompanyId,
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

const ANNOUNCEMENT_POST = `joined ${ORGANIZATION.name} — the highest signal developer community in the UK.

we remove every excuse not to build. tools, knowledge, connections — whatever you need to go from idea to shipped, it's here. no fluff, just builders helping builders move faster.

500+ devs, 500+ hackathon wins, 30+ companies in the works.

${ORGANIZATION.website}`;

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

const SELECT = `h-12 cursor-pointer rounded-control border-r-16 border-transparent bg-white pr-2 pl-6 text-base font-semibold text-black ${FOCUS}`;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={`pill ${FOCUS}`}
    >
      {copied ? "Copied" : "Copy post"}
    </button>
  );
}

export default function LinkedInBadgePage() {
  const START_YEAR = 2025;
  const START_MONTH = 3;

  const [joinYear, setJoinYear] = useState(START_YEAR);
  const [joinMonth, setJoinMonth] = useState(START_MONTH);
  const [linkedInUrl, setLinkedInUrl] = useState("");

  useEffect(() => {
    if (joinYear === START_YEAR && joinMonth < START_MONTH) {
      setJoinMonth(START_MONTH);
    }
    setLinkedInUrl(generateLinkedInUrl(joinYear, joinMonth));
  }, [joinYear, joinMonth]);

  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - START_YEAR + 1 },
    (_, i) => currentYear - i,
  );
  const allMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const firstMonthIndex = joinYear === START_YEAR ? START_MONTH - 1 : 0;

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="LinkedIn badge">
        <p>Add Unicorn Mafia to your profile.</p>
      </PageHeader>

      <div className="grid gap-2 md:gap-4 wide:grid-cols-2">
        <section className="flex min-h-80 flex-col items-start justify-between gap-12 rounded-tile bg-horn-blue p-6 md:p-12">
          <div className="grid gap-8">
            <h2 className="bit-l">When did you join?</h2>
            <div className="flex flex-wrap gap-2">
              <select
                aria-label="Month"
                value={joinMonth}
                onChange={(e) => setJoinMonth(parseInt(e.target.value))}
                className={SELECT}
              >
                {allMonths.map(
                  (month, idx) =>
                    idx >= firstMonthIndex && (
                      <option key={month} value={idx + 1}>
                        {month}
                      </option>
                    ),
                )}
              </select>
              <select
                aria-label="Year"
                value={joinYear}
                onChange={(e) => setJoinYear(parseInt(e.target.value))}
                className={SELECT}
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`pill ${FOCUS}`}
          >
            <span className="flex items-center gap-3">
              <svg
                className="size-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Add to LinkedIn
            </span>
          </a>
        </section>

        <section className="flex flex-col items-start justify-between gap-8 rounded-tile bg-fog p-6 md:p-12">
          <div className="grid gap-8">
            <h2 className="bit-m">Announcement post</h2>
            <p className="text-[17px] leading-6 break-words whitespace-pre-wrap">
              {ANNOUNCEMENT_POST}
            </p>
          </div>
          <CopyButton text={ANNOUNCEMENT_POST} />
        </section>

        {[
          { name: "Black", file: "black", tile: "bg-fog hover:bg-fog-deep" },
          {
            name: "White",
            file: "white",
            tile: "bg-black text-white hover:bg-neutral-800",
          },
        ].map((logo) => (
          <a
            key={logo.file}
            href={`/brand/um-${logo.file}.svg`}
            download={`unicorn-mafia-logo-${logo.file}.svg`}
            className={`flex min-h-64 flex-col justify-between gap-8 rounded-tile p-6 md:p-12 ${logo.tile} ${FOCUS}`}
          >
            <Image
              src={`/brand/um-${logo.file}.svg`}
              alt=""
              width={96}
              height={96}
              className="h-24 w-auto self-start"
            />
            <span className="text-[17px] leading-6 font-semibold">
              Download {logo.name.toLowerCase()} logo
            </span>
          </a>
        ))}
      </div>

      <ClosingTile title="Questions?" />
    </div>
  );
}

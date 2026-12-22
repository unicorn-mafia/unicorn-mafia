"use client";

import Link from "next/link";
import posthog from "posthog-js";

const SOCIALS = [
  {
    label: "GitHub",
    platform: "github",
    href: "https://github.com/unicorn-mafia",
  },
  {
    label: "Luma",
    platform: "luma",
    href: "https://lu.ma/mafia?period=past",
  },
  {
    label: "LinkedIn",
    platform: "linkedin",
    href: "https://www.linkedin.com/company/unicorn-mafia/",
  },
  { label: "X", platform: "x", href: "https://x.com/unicorn_mafia" },
];

// Pages the navbar leaves out. Linking them here lets crawlers reach them.
const PAGES = [
  { label: "Companies", href: "/c" },
  { label: "London map", href: "/l" },
  { label: "Big Tony", href: "/bt" },
  { label: "Brand", href: "/brand" },
];

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-wrap gap-x-6 gap-y-4 px-4 py-12 text-base text-soft md:px-8">
      {SOCIALS.map((s) => (
        <a
          key={s.platform}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-black"
          onClick={() =>
            posthog.capture("social_link_clicked", { platform: s.platform })
          }
        >
          {s.label}
        </a>
      ))}
      {PAGES.map((p) => (
        <Link key={p.href} href={p.href} className="hover:text-black">
          {p.label}
        </Link>
      ))}
      <span className="w-full md:ml-auto md:w-auto">UM ©2026</span>
    </footer>
  );
}

"use client";

import Link from "next/link";
import posthog from "posthog-js";
import ContactForm from "@/components/contact-form";
import { Reveal } from "../reveal/reveal";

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
  { label: "Brand", href: "/brand" },
];

const LINKS = "flex flex-wrap gap-x-8 gap-y-3";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="overflow-hidden bg-ink pt-28 text-white tab:pt-44"
    >
      <div className="px-5 tab:px-12">
        <div className="flex flex-col gap-10 tab:flex-row tab:items-center tab:justify-between tab:gap-12">
          {/* Fades along the line, or down the lines on phones */}
          <Reveal>
            <h2 className="bit mask-[linear-gradient(170deg,#000_25%,rgba(0,0,0,0.28))] text-[40px]/10 tab:mask-[linear-gradient(90deg,#000_25%,rgba(0,0,0,0.22))] tab:text-[44px]/11 desk:text-[60px]/[58px]">
              Want to build the next unicorn together?
            </h2>
          </Reveal>
          <Reveal delay={200} className="grid tab:block">
            <ContactForm>
              <button type="button" className="pill pill-light">
                Get in touch
              </button>
            </ContactForm>
          </Reveal>
        </div>

        <div className="mt-28 flex flex-col gap-6 text-[17px]/[26px] text-ink-soft tab:mt-44 tab:flex-row tab:flex-wrap tab:justify-between tab:gap-x-12 tab:gap-y-4">
          <nav aria-label="Pages" className={LINKS}>
            {PAGES.map((p) => (
              <Link key={p.href} href={p.href} className="hover:text-white">
                {p.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Social" className={LINKS}>
            {SOCIALS.map((s) => (
              <a
                key={s.platform}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
                onClick={() =>
                  posthog.capture("social_link_clicked", {
                    platform: s.platform,
                  })
                }
              >
                {s.label}
              </a>
            ))}
          </nav>
          <span>UM ©2026</span>
        </div>
      </div>

      {/* Giant wordmark, cropped by the bottom of the page */}
      <svg
        viewBox="0 0 1000 150"
        aria-hidden="true"
        className="mt-16 -mb-[2.2vw] block w-full fill-[#1d1f22] font-title text-[200px] font-bold tab:mt-24"
      >
        <text
          x="500"
          y="146"
          textAnchor="middle"
          textLength="960"
          lengthAdjust="spacingAndGlyphs"
        >
          UnicornMafia
        </text>
      </svg>
    </footer>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import ContactForm from "@/components/contact-form";
import { cn } from "@/lib/utils";
import { BRAND_PALETTE } from "../_lib/consts";
import PageHeader from "../_components/page/page-header";

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

const DARK_BG = "#14120B";

const DOWNLOADS = [
  { label: "Logo mark, black (SVG)", href: "/brand/um-black.svg" },
  { label: "Logo mark, white (SVG)", href: "/brand/um-white.svg" },
  { label: "Wordmark, black (SVG)", href: "/brand/wm-black.svg" },
  { label: "Wordmark, white (SVG)", href: "/brand/wm-white.svg" },
];

const FONTS = [
  {
    name: "PP Neue Bit Bold",
    use: "Headings and display text. Bold and pixelated, with the corners softened.",
    className: "bit-m",
  },
  {
    name: "Figtree",
    use: "Reading text, navigation and buttons.",
    className: "text-2xl leading-8",
  },
  {
    name: "PP Neue Montreal Mono",
    use: "Code and technical details.",
    className: "font-mono text-xl leading-8",
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <h2 className="bit-l">{title}</h2>
      {children}
    </section>
  );
}

function Notes({ children }: { children: ReactNode }) {
  return (
    <div className="grid max-w-[720px] gap-4 text-[17px] leading-6">
      {children}
    </div>
  );
}

function RuleList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="grid content-start gap-6 rounded-tile bg-fog p-6 md:p-8">
      <h3 className="bit-m">{title}</h3>
      <ul className="grid gap-3 text-[17px] leading-6">
        {items.map((item) => (
          <li key={item} className="flex gap-4">
            <span className="mt-2 size-2 shrink-0 rounded-[2px] bg-black" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The same artwork in black on a light tile and in white on a dark one. */
function ArtworkPair({ file, name }: { file: string; name: string }) {
  return (
    <div className="grid gap-2 md:grid-cols-2 md:gap-4">
      {["black", "white"].map((color) => (
        <div
          key={color}
          className="flex min-h-64 items-center justify-center rounded-tile bg-fog p-8"
          style={color === "white" ? { backgroundColor: DARK_BG } : undefined}
        >
          <Image
            src={`/brand/${file}-${color}.svg`}
            alt={`Unicorn Mafia ${name} ${color}`}
            width={400}
            height={112}
            className={cn(
              "w-auto max-w-full",
              file === "um" ? "h-28" : "h-12 object-contain",
            )}
          />
        </div>
      ))}
    </div>
  );
}

function ColorCard({ color }: { color: (typeof BRAND_PALETTE)[number] }) {
  const [copied, setCopied] = useState(false);
  const darkText = ["#FFFFFF", "#4EF9BD", "#3198F1"].includes(color.hex);

  return (
    <button
      type="button"
      aria-label={`Copy ${color.name}, ${color.hex}`}
      onClick={() => {
        navigator.clipboard.writeText(color.hex);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={cn(
        "flex min-h-48 cursor-pointer flex-col justify-between gap-8 rounded-control p-4 text-left md:p-6",
        darkText ? "text-black" : "text-white",
        FOCUS,
      )}
      style={{ backgroundColor: color.hex }}
    >
      <span className="bit-m">{color.name}</span>
      <span className="grid gap-1 font-mono text-sm leading-5">
        <span aria-live="polite">{copied ? "Copied" : color.hex}</span>
        <span>{color.rgb}</span>
      </span>
    </button>
  );
}

function ContactLink({ children }: { children: ReactNode }) {
  return (
    <ContactForm>
      <button
        type="button"
        className={cn(
          "cursor-pointer font-semibold underline underline-offset-4 hover:no-underline",
          FOCUS,
        )}
      >
        {children}
      </button>
    </ContactForm>
  );
}

export default function BrandPage() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-16 px-4 md:gap-24 md:px-8">
      <PageHeader title="Brand guidelines">
        <p>Resources and guidelines for using the Unicorn Mafia brand.</p>
      </PageHeader>

      <Section title="Logo construction">
        <div className="rounded-tile bg-fog p-4 md:p-8">
          <Image
            src="/brand/logo-guidelines.png"
            alt="Logo construction guidelines"
            width={2579}
            height={416}
            sizes="(min-width: 1440px) 1312px, 100vw"
            className="w-full mix-blend-multiply"
          />
        </div>
        <Notes>
          <p>
            The logo lockup combines the unicorn mark with the wordmark.
            Maintain the spacing shown in the grid above.
          </p>
          <p>
            The hatched areas represent the minimum clear space required around
            the logo.
          </p>
        </Notes>
      </Section>

      <Section title="Logo mark">
        <ArtworkPair file="um" name="logo" />
        <Notes>
          <p>
            The Unicorn Mafia logo mark is a pixelated unicorn with a
            rainbow-colored horn. The horn colors, from base to tip, are purple,
            blue, green and red.
          </p>
        </Notes>
      </Section>

      <Section title="Wordmark">
        <ArtworkPair file="wm" name="wordmark" />
        <Notes>
          <p>
            The wordmark can be used independently when the logo mark is not
            suitable or when horizontal space is limited.
          </p>
        </Notes>
      </Section>

      <Section title="Colors">
        {/* The fog behind the swatches keeps the white one visible */}
        <div className="grid gap-2 rounded-tile bg-fog p-2">
          <div className="grid grid-cols-2 gap-2 wide:grid-cols-4">
            {BRAND_PALETTE.slice(0, 4).map((color) => (
              <ColorCard key={color.hex} color={color} />
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {BRAND_PALETTE.slice(4).map((color) => (
              <ColorCard key={color.hex} color={color} />
            ))}
          </div>
        </div>
        <Notes>
          <p>
            The primary brand colors are derived from the unicorn horn. Use them
            sparingly for accents and highlights. Click a color to copy it.
          </p>
          <p>
            Black and white are the primary colors for text and backgrounds.
          </p>
        </Notes>
      </Section>

      <Section title="Typography">
        <div className="grid gap-2 md:gap-4 wide:grid-cols-3">
          {FONTS.map((font) => (
            <div
              key={font.name}
              className="flex flex-col justify-between gap-12 rounded-tile bg-fog p-6 md:p-8"
            >
              <div className={cn("wrap-anywhere", font.className)}>
                <p>The quick brown fox jumps over the lazy dog.</p>
                <p className="mt-6">
                  AaBbCcDdEeFfGgHhIiJjKkLlMm NnOoPpQqRrSsTtUuVvWwXxYyZz
                </p>
                <p className="mt-6">0123456789</p>
              </div>
              <div className="grid gap-2 text-[17px] leading-6">
                <h3 className="font-semibold">{font.name}</h3>
                <p>{font.use}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Downloads">
        <div className="grid gap-2 sm:grid-cols-2 md:gap-4">
          {DOWNLOADS.map((d) => (
            <a
              key={d.href}
              href={d.href}
              download
              className={cn(
                "flex items-center justify-between gap-4 rounded-tile bg-fog p-6 text-[17px] leading-6 font-semibold hover:bg-fog-deep md:p-8",
                FOCUS,
              )}
            >
              {d.label}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 shrink-0"
                aria-hidden="true"
              >
                <path d="M8 2v8m-4-3 4 4 4-4M3 14h10" />
              </svg>
            </a>
          ))}
        </div>
      </Section>

      <Section title="Usage">
        <div className="grid gap-2 md:grid-cols-2 md:gap-4">
          <RuleList
            title="Do"
            items={[
              "Use the logo on white or dark backgrounds",
              "Maintain the colored horn in all versions",
              "Keep the pixel aesthetic intact",
              "Use official brand colors for accents",
            ]}
          />
          <RuleList
            title="Don't"
            items={[
              "Stretch or distort the logo",
              "Change the horn colors or order",
              "Add effects like shadows or gradients",
              "Use on busy or low-contrast backgrounds",
            ]}
          />
        </div>
      </Section>

      <Section title="For members & partners">
        <Notes>
          <p>
            We love that you&apos;re part of the community, and we want to make
            it easy to reference that. Here&apos;s a simple framework for how
            members and partners can use the Unicorn Mafia name and brand.
          </p>
        </Notes>
        <div className="grid gap-2 md:grid-cols-2 md:gap-4">
          <RuleList
            title="Generally fine"
            items={[
              'Mentioning Unicorn Mafia in your bio, LinkedIn, or personal website (e.g. "Member of Unicorn Mafia")',
              "Linking to unicornmafia.ai from your own site or project",
              "Referencing Unicorn Mafia when talking about events you've attended or projects you've built within the community",
            ]}
          />
          <RuleList
            title="Ask permission first"
            items={[
              "Printing the Unicorn Mafia name or logo on any physical merchandise, including t-shirts, stickers, hoodies, or event materials",
              "Using the logo or name in any commercial context, product, or promotional material",
              'Co-branding anything as "in partnership with Unicorn Mafia" or similar',
              "Reproducing brand assets in any form for distribution",
            ]}
          />
          <p className="col-span-full rounded-tile bg-horn-mint p-6 text-[17px] leading-6 md:p-8">
            If you&apos;re unsure, just ask.{" "}
            <ContactLink>Reach out to us</ContactLink> and we&apos;ll get back
            to you quickly. We&apos;re generally very supportive of members
            representing the community. We just want to be in the loop.
          </p>
        </div>
      </Section>

      <Section title="Legal">
        <Notes>
          <p>
            The Unicorn Mafia name, logo, and associated brand assets are the
            intellectual property of Unicorn Mafia. All rights reserved.
          </p>
          <p>
            Unauthorised use of the Unicorn Mafia brand — including
            reproduction, distribution, or commercial use of the name or logo
            without prior written consent — is not permitted. This applies to
            both digital and physical use.
          </p>
          <p>
            Nothing in these guidelines grants you a licence to use the Unicorn
            Mafia brand beyond what is described above. Any permitted use must
            accurately represent your relationship with the community and must
            not imply official endorsement without explicit agreement.
          </p>
          <p>
            We reserve the right to revoke permission at any time. If you become
            aware of misuse of the brand, please{" "}
            <ContactLink>let us know</ContactLink>.
          </p>
        </Notes>
      </Section>
    </div>
  );
}

import Image from "next/image";
import PageHeader from "../_components/page/page-header";
import PixelArt, {
  ICONS,
  MARK,
  type Cells,
} from "../_components/pixel/pixel-art";
import { SITE_URL, jsonLd, pageMetadata } from "../_lib/seo";

const DESCRIPTION =
  "Big Tony is Unicorn Mafia's AI bouncer on WhatsApp. Message Big Tony to apply to join the London developer community. Josh Warwick built it on Wassist.";

export const metadata = pageMetadata({
  title: "Big Tony, the WhatsApp Bouncer",
  description: DESCRIPTION,
  path: "/bt",
  keywords: [
    "Big Tony",
    "Unicorn Mafia bouncer",
    "join Unicorn Mafia",
    "WhatsApp AI agent",
    "Wassist",
  ],
});

const bigTonyLd = jsonLd({
  "@type": "WebPage",
  url: `${SITE_URL}/bt`,
  name: "Big Tony, the WhatsApp Bouncer",
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: {
    "@type": "SoftwareApplication",
    name: "Big Tony",
    description:
      "An AI agent on WhatsApp that screens people applying to join Unicorn Mafia.",
    applicationCategory: "CommunicationApplication",
    operatingSystem: "WhatsApp",
    url: `${SITE_URL}/bt`,
    creator: {
      "@type": "Person",
      name: "Josh Warwick",
      sameAs: "https://www.linkedin.com/in/joshwarwick/",
    },
    isBasedOn: {
      "@type": "SoftwareApplication",
      name: "Wassist",
      url: "https://wassist.app/",
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
});

const FEATURES: { title: string; description: string; icon: Cells }[] = [
  { title: "Support", description: "24/7 resolution", icon: ICONS.chat },
  { title: "Sales", description: "Recommend and sell", icon: ICONS.bag },
  { title: "Leads", description: "Qualify and convert", icon: ICONS.check },
];

const FACTS = [
  "Remembers full conversation history",
  "No flow builders, live in minutes",
  "98% open rate on WhatsApp, 24/7",
];

// The message WhatsApp opens with, also shown on the page
const OPENER = "i've got what it takes";

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

export default function BigTony() {
  return (
    <div className="grid gap-16 px-4 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={bigTonyLd} />
      <PageHeader title="Big Tony">
        <p>
          Unicorn Mafia&apos;s bouncer. Message Big Tony on WhatsApp to apply to
          join.
        </p>
      </PageHeader>

      <a
        href={`https://wa.me/447488895960?text=${encodeURIComponent(OPENER)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex min-h-[480px] flex-col justify-between gap-8 rounded-tile bg-horn-mint p-6 md:p-12 ${FOCUS}`}
      >
        <PixelArt cells={MARK} className="h-32 self-start md:h-48" />
        <span className="flex flex-col gap-8 md:flex-row-reverse md:items-end md:justify-between">
          <span className="self-end rounded-tile rounded-br-[8px] bg-white p-6 md:p-8">
            <span className="bit-l block">{OPENER}</span>
          </span>
          <span className="pill self-start md:self-end">
            Message on WhatsApp
          </span>
        </span>
      </a>

      <section className="grid gap-2 md:grid-cols-3 md:gap-4">
        <div className="col-span-full grid gap-8 rounded-tile bg-fog p-6 md:grid-cols-2 md:items-end md:p-12">
          <div className="grid justify-items-start gap-6">
            <h2 className="text-xl font-semibold">Built with</h2>
            <a
              href="https://wassist.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={FOCUS}
            >
              <Image
                src="https://wassist.app/logo-full.svg"
                alt="Wassist"
                width={320}
                height={64}
                className="h-12 w-auto md:h-16"
              />
            </a>
            <p className="text-[17px] leading-6">
              By{" "}
              <a
                href="https://www.linkedin.com/in/joshwarwick/"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-semibold underline underline-offset-4 hover:no-underline ${FOCUS}`}
              >
                Josh Warwick
              </a>
            </p>
          </div>
          <ul className="grid gap-4 text-[17px] leading-6">
            {FACTS.map((fact) => (
              <li key={fact} className="flex items-center gap-4">
                <PixelArt cells={ICONS.check} className="size-6 shrink-0" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {FEATURES.map((f) => (
          <a
            key={f.title}
            href="https://wassist.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-48 flex-col justify-between gap-8 rounded-tile bg-fog p-6 hover:bg-fog-deep md:min-h-64 md:p-8 ${FOCUS}`}
          >
            <PixelArt cells={f.icon} beads className="size-14" />
            <span className="grid gap-4">
              <h3 className="bit-m">{f.title}</h3>
              <span className="text-[17px] leading-6">{f.description}</span>
            </span>
          </a>
        ))}
      </section>
    </div>
  );
}

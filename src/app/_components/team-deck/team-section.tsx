"use client";

import { motion } from "framer-motion";
import YugiohCard, { type YugiohCardProps } from "./yugioh-card";

// ── The Team ─────────────────────────────────────────────────────────────────
const theTeam: YugiohCardProps[] = [
  {
    name: "CHARLIE CHEESMAN",
    title: "Founder / Director",
    avatar: "/team-deck/avatar-charlie.png",
    description:
      "Strategic leader and ex-EY Parthenon consultant who helped define the UK's national AI strategy. Founder of Unicorn Mafia.",
    faction: "purple",
    isFounder: true,
    personalIcon: "/team-deck/icon-charlie.png",
    linkedinUrl: "https://www.linkedin.com/in/charliecheesman/",
  },
  {
    name: "JIAQI CHEN",
    title: "Chief Hackathon Builder",
    avatar: "/team-deck/avatar-jiaqi.png",
    description:
      "AI builder working across early-stage products, from LLM applications to deployed systems. Focused on turning ideas into working products.",
    faction: "red",
    isFounder: false,
    personalIcon: "/team-deck/icon-jiaqi.png",
    linkedinUrl: "https://www.linkedin.com/in/jqai/",
  },
  {
    name: "CORDELIA KNIGHT-WEBB",
    title: "Director of Operations",
    // No portrait yet: swap in /team-deck/avatar-cordelia.png once it lands.
    avatar: "/team-deck/um-logo-icon.png",
    description: "",
    faction: "green",
    isFounder: false,
    pixelArt: true,
    linkedinUrl: "https://www.linkedin.com/in/cordelia-knight-webb-25745a252/",
  },
  {
    name: "FATEMA AL KHALIFA",
    title: "Stablemaster Emeritus",
    avatar: "/team-deck/avatar-fatema.png",
    avatarPosition: "center 22%",
    description:
      "Ecosystem builder who started at Aaltoes, running events for Slush. Architects Unicorn Mafia around the vibe flywheel: more connections, more luck, more unicorns.",
    faction: "blue",
    isFounder: false,
    personalIcon: "/team-deck/icon-fatema.png",
    linkedinUrl: "https://www.linkedin.com/in/fatemaalkhalifa/",
    xUrl: "https://x.com/fatemallk",
  },
];

// ── Founding Members ──────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const foundingMembers: YugiohCardProps[] = [
  {
    name: "CHARLIE CHEESMAN",
    title: "Founding Member",
    avatar: "/team-deck/avatar-charlie.png",
    description:
      "Strategic leader and ex-EY Parthenon consultant who helped define the UK's national AI strategy. Founder of Unicorn Mafia.",
    faction: "purple",
    isFounder: true,
    hideBadge: true,
    personalIcon: "/team-deck/icon-charlie.png",
    linkedinUrl: "https://www.linkedin.com/in/charliecheesman/",
  },
  {
    name: "DAVID GELBERG",
    title: "Founding Member",
    avatar: "/team-deck/avatar-david.png",
    description:
      "Working at No.10, building tech across prisons, courts, and probation with the Ministry of Justice. Ex–fastest-exited founder, 7× hackathon winner, former quant dev.",
    faction: "black",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-david.png",
    linkedinUrl: "https://www.linkedin.com/in/davidgelberg/",
  },
  {
    name: "EDDY",
    title: "Founding Member",
    avatar: "/team-deck/avatar-eddy.png",
    description:
      "Serial founder and AI consultant. Long-time community builder. Passionate about moral ambition. Working on open source agent orchestration and education to prevent big tech monopolising the AI transition.",
    faction: "purple",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-eddy.png",
  },
  {
    name: "HENRY ALLEN",
    title: "Founding Member",
    avatar: "/team-deck/avatar-henry.png",
    description:
      "Builder and community member. Always shipping something interesting.",
    faction: "blue",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-henry.png",
    linkedinUrl: "https://www.linkedin.com/in/henryallen/",
  },
  {
    name: "JACK JACKSON",
    title: "Founding Member",
    avatar: "/team-deck/avatar-jack.png",
    description:
      "Builder and community member. Bringing energy and creativity to every hackathon.",
    faction: "green",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-jack.png",
    linkedinUrl: "https://www.linkedin.com/in/jackjacksoncs/",
  },
];

// ── Unicorn Council ───────────────────────────────────────────────────────────
const unicornCouncil: YugiohCardProps[] = [
  {
    name: "JACK JACKSON",
    title: "Founder",
    avatar: "/team-deck/avatar-jack.png",
    description:
      "Builder and community member. Bringing energy and creativity to every hackathon.",
    faction: "green",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-jack.png",
    linkedinUrl: "https://www.linkedin.com/in/jackjacksoncs/",
  },
  {
    name: "HENRY ALLEN",
    title: "Founder",
    avatar: "/team-deck/avatar-henry.png",
    description:
      "Builder and community member. Always shipping something interesting.",
    faction: "blue",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-henry.png",
    linkedinUrl: "https://www.linkedin.com/in/henryallen/",
  },
  {
    name: "DAVID GELBERG",
    title: "No.10 / Ministry of Justice",
    avatar: "/team-deck/avatar-david.png",
    description:
      "Working at No.10, building tech across prisons, courts, and probation with the Ministry of Justice. Ex–fastest-exited founder, 7× hackathon winner, former quant dev.",
    faction: "black",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    personalIcon: "/team-deck/icon-david.png",
    linkedinUrl: "https://www.linkedin.com/in/davidgelberg/",
    xUrl: "https://x.com/davidgelberg",
  },
  {
    name: "ADAM O'NEILL",
    title: "Meta",
    avatar: "/team-deck/avatar-adam-oneill.png",
    description: "Now at Meta. Previously CTO & Co-founder at Stag.",
    faction: "red",
    isFounder: false,
    hideBadge: true,
    personalIcon: "/team-deck/icon-adam.png",
    linkedinUrl: "https://www.linkedin.com/in/adam-oneill-uk/",
  },
  {
    name: "JOSH WARWICK",
    title: "WhatsApp Wizard",
    // No portrait yet: swap in /team-deck/avatar-josh.png once it lands.
    avatar: "/team-deck/um-logo-icon.png",
    description:
      "Founder of Wassist. Built Big Tony, the WhatsApp bouncer guarding the Unicorn Mafia door.",
    faction: "green",
    isFounder: false,
    hideBadge: true,
    pixelArt: true,
    linkedinUrl: "https://www.linkedin.com/in/joshwarwick/",
    xUrl: "https://x.com/Jaw9c",
  },
];

// ── Open seat card ────────────────────────────────────────────────────────────
function OpenSeatCard() {
  return (
    <div
      className="relative w-full max-w-[190px] aspect-[29/45] mx-auto rounded-lg flex flex-col items-center justify-center gap-2"
      style={{
        background: "linear-gradient(160deg, #0a0a14, #0c0c18)",
        border: "1px dashed rgba(179,7,235,0.3)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      }}
    >
      <div
        className="font-deck-pixel text-[18px]"
        style={{ color: "rgba(179,7,235,0.35)" }}
      >
        ?
      </div>
      <p
        className="font-deck-pixel text-[5px] uppercase tracking-[0.3em] text-center px-4"
        style={{ color: "rgba(179,7,235,0.3)" }}
      >
        Seat being filled
      </p>
    </div>
  );
}

// ── Deck component ─────────────────────────────────────────────────────────────
interface DeckProps {
  title: string;
  subtitle: string;
  members: YugiohCardProps[];
  openSeats?: number;
  accentColour?: string;
  size?: "md" | "sm";
}

function Deck({
  title,
  subtitle,
  members,
  openSeats = 0,
  accentColour = "#B307EB",
  size = "sm",
}: DeckProps) {
  const cardWidth =
    size === "md"
      ? "w-[calc(50%-0.5rem)] sm:w-[190px]"
      : "w-[calc(50%-0.5rem)] sm:w-[158px]";

  return (
    <section className="py-8 px-6 md:px-12 lg:px-20 border-b border-neutral-200 last:border-b-0">
      <div className="max-w-6xl mx-auto mb-6 flex items-end justify-between gap-4">
        <div
          className="border border-neutral-300 bg-neutral-50 p-4 inline-block"
          style={{ borderLeft: `3px solid ${accentColour}` }}
        >
          <h2 className="text-lg font-medium font-body text-neutral-900 tracking-wide uppercase">
            {title}
          </h2>
          <p className="text-xs text-neutral-500 font-body mt-0.5">
            {subtitle}
          </p>
        </div>
        <p className="font-deck-pixel text-[8px] tracking-widest uppercase text-neutral-400 pb-1">
          {members.length + openSeats} cards
        </p>
      </div>

      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-4">
        {members.map((member, i) => (
          <motion.div
            key={member.name}
            className={cardWidth}
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              delay: (i % 6) * 0.06,
              duration: 0.5,
              type: "spring",
              stiffness: 200,
              damping: 22,
            }}
          >
            <YugiohCard {...member} size="sm" />
          </motion.div>
        ))}
        {Array.from({ length: openSeats }).map((_, i) => (
          <motion.div
            key={`seat-${i}`}
            className={cardWidth}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: ((members.length + i) % 6) * 0.06 }}
          >
            <OpenSeatCard />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ── Page export ───────────────────────────────────────────────────────────────
export default function TeamDeckSection() {
  return (
    <div className="team-deck-root">
      <Deck
        title="The Team"
        subtitle="Core operators keeping the mafia running"
        members={theTeam}
        accentColour="#3198F1"
        size="md"
      />
      <Deck
        title="Unicorn Council"
        subtitle="Founders, builders and operators who steer the mafia"
        members={unicornCouncil}
        openSeats={3}
        accentColour="#B307EB"
      />
    </div>
  );
}

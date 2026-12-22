import TeamCard, { type TeamMember } from "./team-card";

// ── The Team ─────────────────────────────────────────────────────────────────
const theTeam: TeamMember[] = [
  {
    name: "Charlie Cheesman",
    title: "Founder / Director",
    avatar: "/team-deck/avatar-charlie.png",
    description:
      "Strategic leader and ex-EY Parthenon consultant who helped define the UK's national AI strategy. Founder of Unicorn Mafia.",
    faction: "purple",
    personalIcon: "/team-deck/icon-charlie.png",
    linkedinUrl: "https://www.linkedin.com/in/charliecheesman/",
  },
  {
    name: "Fatema Al Khalifa",
    title: "Unicorn Stable Master (CEO)",
    avatar: "/team-deck/avatar-fatema.png",
    description:
      "Ecosystem builder who started at Aaltoes, running events for Slush. Architects Unicorn Mafia around the vibe flywheel: more connections, more luck, more unicorns.",
    faction: "blue",
    personalIcon: "/team-deck/icon-fatema.png",
    linkedinUrl: "https://www.linkedin.com/in/fatemaalkhalifa/",
  },
  {
    name: "Jiaqi Chen",
    title: "Chief Hackathon Builder",
    avatar: "/team-deck/avatar-jiaqi.png",
    description:
      "AI builder working across early-stage products, from LLM applications to deployed systems. Focused on turning ideas into working products.",
    faction: "red",
    personalIcon: "/team-deck/icon-jiaqi.png",
    linkedinUrl: "https://www.linkedin.com/in/jqai/",
  },
];

// ── Founding Members ──────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const foundingMembers: TeamMember[] = [
  {
    name: "Charlie Cheesman",
    title: "Founding Member",
    avatar: "/team-deck/avatar-charlie.png",
    description:
      "Strategic leader and ex-EY Parthenon consultant who helped define the UK's national AI strategy. Founder of Unicorn Mafia.",
    faction: "purple",
    personalIcon: "/team-deck/icon-charlie.png",
    linkedinUrl: "https://www.linkedin.com/in/charliecheesman/",
  },
  {
    name: "David Gelberg",
    title: "Founding Member",
    avatar: "/team-deck/avatar-david.png",
    description:
      "Working at No.10, building tech across prisons, courts, and probation with the Ministry of Justice. Ex–fastest-exited founder, 7× hackathon winner, former quant dev.",
    faction: "black",
    personalIcon: "/team-deck/icon-david.png",
    linkedinUrl: "https://www.linkedin.com/in/davidgelberg/",
  },
  {
    name: "Eddy",
    title: "Founding Member",
    avatar: "/team-deck/avatar-eddy.png",
    description:
      "Serial founder and AI consultant. Long-time community builder. Passionate about moral ambition. Working on open source agent orchestration and education to prevent big tech monopolising the AI transition.",
    faction: "purple",
    personalIcon: "/team-deck/icon-eddy.png",
  },
  {
    name: "Henry Allen",
    title: "Founding Member",
    avatar: "/team-deck/avatar-henry.png",
    description:
      "Builder and community member. Always shipping something interesting.",
    faction: "blue",
    personalIcon: "/team-deck/icon-henry.png",
    linkedinUrl: "https://www.linkedin.com/in/henryallen/",
  },
  {
    name: "Jack Jackson",
    title: "Founding Member",
    avatar: "/team-deck/avatar-jack.png",
    description:
      "Builder and community member. Bringing energy and creativity to every hackathon.",
    faction: "green",
    personalIcon: "/team-deck/icon-jack.png",
    linkedinUrl: "https://www.linkedin.com/in/jackjacksoncs/",
  },
];

// ── Unicorn Council ───────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const unicornCouncil: TeamMember[] = [
  {
    name: "Eddy",
    title: "Serial Founder & AI Consultant",
    avatar: "/team-deck/avatar-eddy.png",
    description:
      "Serial founder and AI consultant. Long-time community builder. Passionate about moral ambition. Working on open source agent orchestration and education to prevent big tech monopolising the AI transition.",
    faction: "purple",
    personalIcon: "/team-deck/icon-eddy.png",
  },
  {
    name: "Jack Jackson",
    title: "Founder",
    avatar: "/team-deck/avatar-jack.png",
    description:
      "Builder and community member. Bringing energy and creativity to every hackathon.",
    faction: "green",
    personalIcon: "/team-deck/icon-jack.png",
    linkedinUrl: "https://www.linkedin.com/in/jackjacksoncs/",
  },
  {
    name: "Henry Allen",
    title: "Founder",
    avatar: "/team-deck/avatar-henry.png",
    description:
      "Builder and community member. Always shipping something interesting.",
    faction: "blue",
    personalIcon: "/team-deck/icon-henry.png",
    linkedinUrl: "https://www.linkedin.com/in/henryallen/",
  },
  {
    name: "Adam",
    title: "CTO & Co-founder, Stag",
    avatar: "/team-deck/avatar-adam.png",
    description: "CTO & Co-founder at Stag, building the last software in CRE.",
    faction: "red",
    personalIcon: "/team-deck/icon-adam.png",
  },
];

export default function TeamDeckSection() {
  return (
    <section
      aria-label="The team"
      className="grid gap-2 md:grid-cols-3 md:gap-4"
    >
      {theTeam.map((member) => (
        <TeamCard key={member.name} member={member} />
      ))}
      {/* Founding Members and Unicorn Council hidden — accepting submissions via card tool */}
    </section>
  );
}

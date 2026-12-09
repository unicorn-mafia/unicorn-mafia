export interface Sponsor {
  name: string;
  href: string;
  // Sponsors without a logo file render their name as a wordmark.
  logo?: string;
  // One object so a badge can never have text without a colour.
  label?: { text: string; color: string };
  logoSize?: string;
}

// Current and past sponsors, taken from the Unicorn Mafia Luma event pages.
export const SPONSORS: Sponsor[] = [
  {
    name: "Wassist",
    logo: "/sponsors/wassist.svg",
    href: "https://wassist.app",
    label: { text: "Big Tony", color: "#EE1701" },
  },
  {
    name: "Halkin",
    logo: "/companies/halkin.svg",
    href: "https://www.halkin.com",
    label: { text: "stable sponsor", color: "#3198F1" },
  },
  {
    name: "Anthropic",
    logo: "/companies/anthropic.svg",
    href: "https://www.anthropic.com",
  },
  {
    name: "ElevenLabs",
    logo: "/elevenlabs-logo.svg",
    href: "https://elevenlabs.io",
  },
  { name: "OpenAI", logo: "/companies/openai.svg", href: "https://openai.com" },
  {
    name: "Cognition AI",
    logo: "/sponsors/cognition.png",
    href: "https://cognition.ai",
  },
  {
    name: "Pydantic",
    logo: "/sponsors/pydantic2.png",
    href: "https://pydantic.dev",
    logoSize: "max-w-full max-h-[240px]",
  },
  {
    name: "Render",
    logo: "/sponsors/render.png",
    href: "https://render.com",
    logoSize: "max-w-full max-h-[140px]",
  },
  {
    name: "JetBrains",
    logo: "/sponsors/jetbrains.svg",
    href: "https://www.jetbrains.com",
  },
  { name: "VEED", logo: "/companies/veed.svg", href: "https://www.veed.io" },
  {
    name: "incident.io",
    logo: "/companies/incidentio.png",
    href: "https://incident.io",
  },
  {
    name: "Recurse ML",
    logo: "/companies/recurse.svg",
    href: "https://www.recurse.ml",
  },
  { name: "LocalGlobe", href: "https://localglobe.vc" },
  {
    name: "Entrepreneurs First",
    logo: "/sponsors/entrepreneurs-first.svg",
    href: "https://www.joinef.com",
    logoSize: "max-w-full max-h-[64px]",
  },
  {
    name: "Axiometa",
    logo: "/sponsors/axiometa.svg",
    href: "https://www.axiometa.io",
  },
  {
    name: "Coral Protocol",
    logo: "/hackathons-events/stickers/coral.png",
    href: "https://www.coralos.ai",
  },
  {
    name: "Fyxer AI",
    logo: "/sponsors/fyxer.webp",
    href: "https://www.fyxer.com",
  },
  {
    name: "Expedite",
    logo: "/sponsors/expedite.png",
    href: "https://expedite.com",
    logoSize: "max-w-full max-h-[140px]",
  },
  {
    name: "The Residency",
    logo: "/sponsors/residency.png",
    href: "https://www.livetheresidency.com",
  },
  { name: "Mubit", logo: "/sponsors/mubit2.png", href: "https://mubit.co.uk" },
  {
    name: "Encode Club",
    logo: "/sponsors/encode-club.png",
    href: "https://www.encodeclub.com",
    logoSize: "max-w-full max-h-[80px]",
  },
  {
    name: "BuilderBase",
    logo: "/sponsors/builderbase.svg",
    href: "https://builderbase.com",
  },
  { name: "Aptura", logo: "/sponsors/aptura.svg", href: "https://aptura.ai" },
  {
    name: "Zo Computer",
    logo: "/sponsors/zo.svg",
    href: "https://zo.computer",
  },
];

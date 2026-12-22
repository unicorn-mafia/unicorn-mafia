export interface MonoLogo {
  src: string;
  /** Size on a desktop tile, in pixels. */
  width: number;
  height: number;
  /** The logo is a symbol, so its name goes beside it. */
  symbol?: boolean;
}

/** Black, transparent logos for the company and sponsor tiles, by name. */
export const MONO_LOGOS: Record<string, MonoLogo> = {
  Prism: { src: "/logos/prism.png", width: 47, height: 44, symbol: true },
  "01C": { src: "/logos/01c.png", width: 59, height: 64 },
  Sailia: { src: "/logos/sailia.png", width: 128, height: 44 },
  NearHuman: { src: "/logos/nearhuman.png", width: 176, height: 20 },
  "First Concepts": {
    src: "/logos/first.png",
    width: 44,
    height: 44,
    symbol: true,
  },
  T1V: { src: "/logos/t1v.png", width: 99, height: 56 },
  "60x": { src: "/logos/60x.png", width: 115, height: 49 },
  "Recurse ML": { src: "/logos/recurse.png", width: 176, height: 29 },
  reltix: { src: "/logos/reltix.png", width: 131, height: 43 },
  Remedy: { src: "/logos/remedy.png", width: 140, height: 40 },
  Noggin: { src: "/logos/noggin.png", width: 160, height: 35 },
  "Stag Ai": { src: "/logos/stag.png", width: 38, height: 44, symbol: true },
  tbc: { src: "/logos/tbc.png", width: 108, height: 52 },
  Halkin: { src: "/logos/halkin.png", width: 156, height: 36 },
  Attensira: {
    src: "/logos/attensira.png",
    width: 34,
    height: 44,
    symbol: true,
  },
  Semaloop: { src: "/logos/semaloop.png", width: 174, height: 32 },
  "Structured AI": { src: "/logos/structured.png", width: 156, height: 36 },
  VoltView: { src: "/logos/voltview.png", width: 72, height: 44, symbol: true },
  Wassist: { src: "/logos/wassist.png", width: 166, height: 34 },
  "Suna Health": { src: "/logos/suna.png", width: 131, height: 43 },
  "Movable Voice": { src: "/logos/movable.png", width: 176, height: 25 },
  Casero: { src: "/logos/casero.png", width: 137, height: 41 },
  Anthropic: { src: "/logos/anthropic.png", width: 176, height: 20 },
  ElevenLabs: { src: "/logos/eleven.png", width: 176, height: 23 },
  OpenAI: { src: "/logos/openai.png", width: 144, height: 39 },
  "Cognition AI": { src: "/logos/cognition.png", width: 160, height: 35 },
  Pydantic: { src: "/logos/pydantic.png", width: 176, height: 30 },
  Render: { src: "/logos/render.png", width: 171, height: 33 },
  JetBrains: { src: "/logos/jetbrains.png", width: 162, height: 35 },
  VEED: { src: "/logos/veed.png", width: 163, height: 34 },
  "incident.io": { src: "/logos/incident.png", width: 151, height: 37 },
  "Entrepreneurs First": {
    src: "/logos/entrepreneurs-first.png",
    width: 176,
    height: 12,
  },
  Axiometa: { src: "/logos/axiometa.png", width: 167, height: 33 },
  "Coral Protocol": {
    src: "/logos/coral.png",
    width: 42,
    height: 44,
    symbol: true,
  },
  "Fyxer AI": { src: "/logos/fyxer.png", width: 125, height: 45 },
  Expedite: { src: "/logos/expedite.png", width: 152, height: 37 },
  "The Residency": {
    src: "/logos/residency.png",
    width: 34,
    height: 44,
    symbol: true,
  },
  Mubit: { src: "/logos/mubit.png", width: 172, height: 33 },
  "Encode Club": { src: "/logos/encode.png", width: 137, height: 41 },
  BuilderBase: { src: "/logos/builderbase.png", width: 176, height: 28 },
  Aptura: { src: "/logos/aptura.png", width: 164, height: 34 },
  "Zo Computer": { src: "/logos/zo.png", width: 115, height: 49 },
};

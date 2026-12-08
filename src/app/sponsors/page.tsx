import Image from "next/image";
import { pageMetadata } from "../_lib/seo";
import { SPONSORS } from "../_data/sponsors";

export const metadata = pageMetadata({
  title: "Current and Past Sponsors: Anthropic, ElevenLabs and More",
  description:
    "Anthropic, ElevenLabs, OpenAI, Cognition AI, Pydantic and Render are among the current and past sponsors of Unicorn Mafia's hackathons and events in London.",
  path: "/sponsors",
  keywords: ["Unicorn Mafia sponsors", "hackathon sponsors London"],
});

export default function SponsorsPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="py-10 px-6 md:px-12 lg:px-20 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-title text-4xl sm:text-5xl tracking-tight text-neutral-900 mb-3">
            current and past sponsors
          </h1>
          <p className="font-mono text-sm text-neutral-500 max-w-xl leading-relaxed">
            The companies that have backed our hackathons, demo nights and
            events.{" "}
            <a
              href="mailto:hello@unicornmafia.dev"
              className="text-neutral-900 underline underline-offset-2"
            >
              Get in touch
            </a>
            .
          </p>
        </div>
      </section>

      {/* Sponsor grid — equal squares */}
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-neutral-200">
            {SPONSORS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white flex flex-col items-center justify-center gap-3 aspect-square p-8 hover:bg-neutral-50 transition-colors duration-150"
              >
                {s.label && (
                  <span
                    className="absolute top-3 left-3 font-title text-[11px] tracking-widest uppercase leading-none px-2.5 py-1.5"
                    style={{
                      color: s.label.color,
                      background: `${s.label.color}18`,
                      border: `1px solid ${s.label.color}50`,
                    }}
                  >
                    {s.label.text}
                  </span>
                )}
                {s.logo ? (
                  <Image
                    src={s.logo}
                    alt={s.name}
                    width={200}
                    height={80}
                    className={`w-full h-auto object-contain opacity-75 group-hover:opacity-100 transition-opacity duration-200 ${s.logoSize ?? "max-w-[150px] max-h-[64px]"}`}
                  />
                ) : (
                  <span className="font-title text-xl sm:text-2xl tracking-tight text-center text-neutral-900 opacity-75 group-hover:opacity-100 transition-opacity duration-200">
                    {s.name}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

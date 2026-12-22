import Link from "next/link";
import { CountUp, Reveal } from "../reveal/reveal";
import PixelArt, { MARK } from "../pixel/pixel-art";

const STATS = [
  { value: "1,000+", label: "developers and founders" },
  { value: "500+", label: "hackathon wins", href: "/h" },
  { value: "30+", label: "companies founded or run by members", href: "/c" },
];

// The horn in the logo is coloured; here the whole mark is one faint shade
const GHOST = MARK.map((row) => row.replace(/[^.]/g, "k"));

export default function StatsBand() {
  return (
    <section
      aria-label="Unicorn Mafia in numbers"
      className="relative overflow-hidden bg-ink text-white"
    >
      <PixelArt
        cells={GHOST}
        className="absolute -right-[20%] -bottom-[6%] h-3/5 w-auto opacity-7 tab:-top-[18%] tab:-right-[3%] tab:bottom-auto tab:h-[150%]"
      />
      <div className="wrap relative grid gap-16 py-20 text-center tab:grid-cols-3 tab:gap-8 tab:py-34">
        {STATS.map(({ value, label, href }, i) => {
          const delay = i * 180;
          const content = (
            <>
              <span className="bit block text-[60px]/[50px] tab:text-[64px]/[54px] desk:text-[76px]/[64px]">
                <CountUp value={value} delay={delay} />
              </span>
              <span className="mx-auto mt-5 block max-w-[14em] text-[17px]/[26px] text-balance text-ink-soft group-hover:text-white tab:max-w-none">
                {label}
              </span>
            </>
          );
          return (
            <Reveal key={label} delay={delay}>
              {href ? (
                <Link href={href} className="group block">
                  {content}
                </Link>
              ) : (
                content
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

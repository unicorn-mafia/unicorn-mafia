import { Fragment } from "react";
import CommitGraph from "./commit-graph";

const HEADLINE = "The invite-only community for Europe's best developers".split(
  " ",
);

export default function Hero() {
  return (
    // The menu (5rem, 6rem on desktop) and headline together fill 95% of the
    // screen, with the headline centred in that space
    <section className="relative">
      {/* Right side only, and only where it fits beside the headline */}
      <div className="absolute inset-y-0 right-0 hidden w-[55%] mask-[linear-gradient(90deg,transparent,#000_26%),linear-gradient(#0000,#000_12%)] mask-intersect lg:block">
        <CommitGraph />
      </div>
      <div className="wrap relative flex min-h-[calc(95svh-5rem)] flex-col justify-center pt-12 pb-20 tab:min-h-[calc(95svh-6rem)] tab:pb-24">
        <h1 className="bit max-w-[9.6em] text-[42px]/[42px] tab:text-[64px]/[62px] desk:text-[76px]/[72px]">
          <span className="sr-only">Unicorn Mafia: </span>
          {HEADLINE.map((word, i) => (
            <Fragment key={word}>
              <span
                className="inline-block animate-[word-in_0.6s_cubic-bezier(0.2,0.7,0.2,1)_both] motion-reduce:animate-none"
                style={{ animationDelay: `${150 + i * 120}ms` }}
              >
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </h1>
      </div>
    </section>
  );
}

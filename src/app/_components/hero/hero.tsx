import Link from "next/link";
import CommitGraph from "./commit-graph";

export default function Hero() {
  return (
    <section>
      <CommitGraph />
      <div className="mt-12 grid justify-items-center gap-10 text-center md:mt-16 md:gap-14">
        <h1 className="bit-xl w-full">
          <span className="sr-only">Unicorn Mafia: </span>The invite-only
          community for Europe&apos;s best developers.
        </h1>
        <Link href="/bt" className="pill">
          Apply to join
        </Link>
      </div>
    </section>
  );
}

import CommitGraph from "./commit-graph";

export default function Hero() {
  return (
    <section>
      <CommitGraph />
      <div className="mt-12 text-center md:mt-16">
        <h1 className="bit-xl w-full">
          <span className="sr-only">Unicorn Mafia: </span>The invite-only
          community for Europe&apos;s best developers.
        </h1>
      </div>
    </section>
  );
}

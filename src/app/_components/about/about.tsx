export default function About() {
  return (
    <section className="wrap grid gap-8 py-32 tab:grid-cols-[1fr_2fr] tab:py-56">
      <h2 className="bit text-[28px]/[30px] tab:text-[36px]/9">About</h2>
      <div className="grid gap-6 text-[21px]/[33px] text-pretty text-soft tab:gap-8 tab:text-[26px]/10">
        <p className="max-w-[24em]">
          We&apos;re building this community on a simple observation:{" "}
          <strong className="font-medium text-black">
            when exceptional builders collide often enough, companies start
            appearing.
          </strong>
        </p>
        <p className="max-w-[24em]">
          Our goal is to architect an ecosystem that turns those companies into
          unicorns.
        </p>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    // The menu (5rem, 6rem on desktop) and headline together fill 95% of the
    // screen, with the headline centred in that space
    <section className="wrap flex min-h-[calc(95svh-5rem)] flex-col justify-center pt-12 pb-20 tab:min-h-[calc(95svh-6rem)] tab:pb-24">
      <h1 className="bit max-w-[9.6em] text-[42px]/[42px] tab:text-[64px]/[62px] desk:text-[76px]/[72px]">
        <span className="sr-only">Unicorn Mafia: </span>The invite-only
        community for Europe&apos;s best developers
      </h1>
    </section>
  );
}

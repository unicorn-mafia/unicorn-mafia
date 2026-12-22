import Hero from "./_components/hero/hero";
import StatsBand from "./_components/home/stats-band";
import About from "./_components/about/about";
import TrustBy from "./_components/trustby/trustby";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <About />
      <TrustBy />
    </>
  );
}

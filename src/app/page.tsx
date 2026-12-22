import Hero from "./_components/hero/hero";
import ColorBlocks from "./_components/home/color-blocks";
import About from "./_components/about/about";
import TrustBy from "./_components/trustby/trustby";
import Contact from "./_components/contact/contact";

export default function Home() {
  return (
    <div className="grid gap-16 px-4 md:gap-24 md:px-8">
      <div className="grid gap-12 md:gap-16">
        <Hero />
        <ColorBlocks />
      </div>
      <About />
      <TrustBy />
      <Contact />
    </div>
  );
}

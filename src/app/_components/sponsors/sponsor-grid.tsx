import { SPONSORS } from "../../_data/sponsors";
import { SponsorCard } from "./sponsor-card";

export default function SponsorGrid({ showLabels }: { showLabels?: boolean }) {
  return (
    <section
      aria-label="Current and past sponsors"
      className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 md:gap-4 wide:grid-cols-6"
    >
      {SPONSORS.map((s) => (
        <SponsorCard key={s.name} sponsor={s} showLabel={showLabels} />
      ))}
    </section>
  );
}

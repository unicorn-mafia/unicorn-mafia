import ClosingTile from "../_components/page/closing-tile";
import PageHeader from "../_components/page/page-header";
import SponsorGrid from "../_components/sponsors/sponsor-grid";

export default function Sponsors() {
  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Sponsors" />
      <SponsorGrid />
      <ClosingTile title="Become a sponsor">
        <p>
          Partner with one of London&apos;s most active AI and tech communities.
          Get your brand in front of 500+ builders, founders, and engineers.
        </p>
        <p className="text-neutral-400">
          Partnership tiers and framework coming soon.
        </p>
      </ClosingTile>
    </div>
  );
}

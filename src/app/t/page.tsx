import PageHeader from "../_components/page/page-header";
import TeamDeckSection from "../_components/team-deck/team-section";

export default function TeamPage() {
  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Team">
        <p>Core operators keeping the mafia running.</p>
      </PageHeader>
      <TeamDeckSection />
    </div>
  );
}

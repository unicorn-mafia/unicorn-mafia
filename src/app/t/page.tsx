import PageHeader from "../_components/page/page-header";
import TeamDeckSection from "../_components/team-deck/team-section";

export default function TeamPage() {
  return (
    <div className="wrap page">
      <PageHeader title="Team">
        <p>Core operators keeping the mafia running.</p>
      </PageHeader>
      <TeamDeckSection />
    </div>
  );
}

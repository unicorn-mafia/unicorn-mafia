import EventsSection from "../_components/hackathons/events-section";
import PageHeader from "../_components/page/page-header";

export default function Hackathons() {
  return (
    <div className="wrap page">
      <PageHeader title="Hackathons">
        <p>We host them, and fly teams out to compete.</p>
      </PageHeader>
      <EventsSection />
    </div>
  );
}

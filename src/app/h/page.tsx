import EventsSection from "../_components/hackathons/events-section";
import PageHeader from "../_components/page/page-header";

export default function Hackathons() {
  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Hackathons">
        <p>
          We host our own hackathons, deploy the best builders to compete
          globally, and co-run events with partners.
        </p>
      </PageHeader>
      <EventsSection />
    </div>
  );
}

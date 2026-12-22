import { pageMetadata } from "../_lib/seo";
import PageHeader from "../_components/page/page-header";
import SponsorGrid from "../_components/sponsors/sponsor-grid";

export const metadata = pageMetadata({
  title: "Current and Past Sponsors: Anthropic, ElevenLabs and More",
  description:
    "Anthropic, ElevenLabs, OpenAI, Cognition AI, Pydantic and Render are among the current and past sponsors of Unicorn Mafia's hackathons and events in London.",
  path: "/sponsors",
  keywords: ["Unicorn Mafia sponsors", "hackathon sponsors London"],
});

export default function SponsorsPage() {
  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Current and past sponsors">
        <p>
          The companies that have backed our hackathons, demo nights and events.{" "}
          <a
            href="mailto:hello@unicornmafia.dev"
            className="underline underline-offset-4"
          >
            Get in touch
          </a>
          .
        </p>
      </PageHeader>
      <SponsorGrid showLabels />
    </div>
  );
}

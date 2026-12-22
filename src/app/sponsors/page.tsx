import { pageMetadata } from "../_lib/seo";
import SponsorsView from "../_components/sponsors/sponsors-view";

export const metadata = pageMetadata({
  title: "Current and Past Sponsors: Anthropic, ElevenLabs and More",
  description:
    "Anthropic, ElevenLabs, OpenAI, Cognition AI, Pydantic and Render are among the current and past sponsors of Unicorn Mafia's hackathons and events in London.",
  path: "/sponsors",
  keywords: ["Unicorn Mafia sponsors", "hackathon sponsors London"],
});

export default function SponsorsPage() {
  return (
    <SponsorsView
      title="Current and past sponsors"
      intro="The companies that have backed our hackathons, demo nights and events."
      showLabels
    />
  );
}

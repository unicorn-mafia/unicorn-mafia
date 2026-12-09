import { ReactNode } from "react";
import { pageMetadata } from "../../_lib/seo";

export const metadata = pageMetadata({
  title: "Demo Night Chapter 1 in King's Cross",
  description:
    "6 builders demoed at Unicorn Mafia's first demo night in King's Cross: OpenClaw, Amp, review.fast, MCP, Agentica and A2A Net. Each demo links to its post on X.",
  path: "/d/1",
  keywords: [
    "demo night London",
    "King's Cross tech event",
    "OpenClaw",
    "Amp",
    "Agentica",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

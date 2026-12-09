import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Hackathon Wins by Our Members",
  description:
    "Unicorn Mafia members have 500+ hackathon wins. Browse them by category; each win links to the winner's post on LinkedIn.",
  path: "/h",
  keywords: [
    "hackathon wins",
    "London hackathons",
    "AI hackathons",
    "hackathon projects",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

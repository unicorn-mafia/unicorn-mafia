import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Community News",
  description:
    "Read the latest launches, product updates and hackathon wins from Unicorn Mafia members. Each item links to the member's post on X or LinkedIn.",
  path: "/n",
  keywords: [
    "London startup launches",
    "hackathon wins",
    "developer news London",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

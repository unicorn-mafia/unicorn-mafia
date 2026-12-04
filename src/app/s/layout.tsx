import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Sponsors & Partners",
  description:
    "These companies sponsor Unicorn Mafia's hackathons and events in London. Sponsor us to put your brand in front of 1,000+ developers and founders.",
  path: "/s",
  keywords: [
    "tech community sponsorship",
    "sponsor a hackathon London",
    "developer community partners",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

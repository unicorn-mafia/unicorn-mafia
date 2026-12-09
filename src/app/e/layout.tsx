import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "London Tech Events Calendar",
  description:
    "Find hackathons, meetups and demo nights for developers in London. Unicorn Mafia lists the events it hosts next to events from other London organisers.",
  path: "/e",
  keywords: [
    "tech events London",
    "hackathons London",
    "developer meetups London",
    "AI events London",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

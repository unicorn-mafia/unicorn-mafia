import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Demo Nights & Demo Days in London",
  description:
    "Unicorn Mafia runs demo nights in London where developers from the community show what they have built. Most are open to any developer or technical person.",
  path: "/d",
  keywords: [
    "demo night London",
    "demo day London",
    "developer demos",
    "AI demos London",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

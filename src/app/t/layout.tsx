import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Meet the Team",
  description:
    "Meet the people who run Unicorn Mafia, the London developer community. Each person has a trading card with their role and links.",
  path: "/t",
  keywords: ["Unicorn Mafia team", "Unicorn Mafia founders"],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

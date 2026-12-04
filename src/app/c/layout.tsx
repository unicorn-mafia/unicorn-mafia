import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Companies Built by Our Members",
  description:
    "Unicorn Mafia members have founded 30+ companies or hold key roles in them. See what each company builds and which members work there.",
  path: "/c",
  keywords: [
    "London startups",
    "AI startups London",
    "companies founded by developers",
    "Unicorn Mafia companies",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

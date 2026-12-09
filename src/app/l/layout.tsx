import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "London Tech Map",
  description:
    "Find coworking spaces, event venues, VCs and startups in London on an interactive map that the Unicorn Mafia developer community keeps up to date.",
  path: "/l",
  keywords: [
    "London tech map",
    "coworking spaces London",
    "VCs London",
    "London startups",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

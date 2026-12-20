import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Startup Events Calendar 2027: Europe and the US",
  description:
    "Dates for the big startup and tech events in Europe and the US in 2027: London Tech Week, Slush, VivaTech, Web Summit, SF Tech Week, TechCrunch Disrupt and more. Browse on a map, filter by topic, or subscribe in your calendar.",
  path: "/startup-events",
  keywords: [
    "European startup events 2027",
    "tech conferences Europe 2027",
    "startup conferences Europe",
    "startup events 2027",
    "tech conferences USA 2027",
    "SF Tech Week 2027",
    "TechCrunch Disrupt 2027",
    "London Tech Week 2027",
    "Slush 2027",
    "VivaTech 2027",
    "Web Summit 2027",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "European Startup Events Calendar 2027",
  description:
    "Dates for the big European startup and tech events in 2027: London Tech Week, Slush, VivaTech, Web Summit and more. Filter by city and topic, or subscribe in your calendar.",
  path: "/european-startup-events",
  keywords: [
    "European startup events 2027",
    "tech conferences Europe 2027",
    "startup conferences Europe",
    "London Tech Week 2027",
    "Slush 2027",
    "VivaTech 2027",
    "Web Summit 2027",
  ],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

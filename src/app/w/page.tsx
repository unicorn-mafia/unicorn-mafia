import { Suspense } from "react";
import {
  WorldDirectory,
  WorldDirectoryFromUrl,
} from "../_components/world/world-directory";
import { pageMetadata } from "../_lib/seo";
import { loadPlaces } from "../_lib/world-data";

export const metadata = pageMetadata({
  title: "Hacker Houses and Builder Communities Worldwide",
  description:
    "A world map and list of hacker houses, startup hubs, programmes, pop-ups and communities for developers and founders. Filter by city, cost and how to get in.",
  path: "/w",
  keywords: [
    "hacker houses",
    "builder communities",
    "startup hubs",
    "founder fellowships",
    "hackerspaces",
  ],
});

export default function WorldPage() {
  const places = loadPlaces();
  // The fallback is what gets prerendered, so crawlers see every listing even
  // though reading filters from the URL needs the browser.
  return (
    <Suspense fallback={<WorldDirectory places={places} />}>
      <WorldDirectoryFromUrl places={places} />
    </Suspense>
  );
}

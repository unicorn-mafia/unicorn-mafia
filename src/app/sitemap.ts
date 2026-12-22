import type { MetadataRoute } from "next";
import { isHidden } from "./_lib/hidden-pages";
import { SITE_URL } from "./_lib/seo";

const ROUTES: {
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
}[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/e", changeFrequency: "daily", priority: 0.8 },
  { path: "/h", changeFrequency: "weekly", priority: 0.8 },
  { path: "/c", changeFrequency: "monthly", priority: 0.7 },
  { path: "/d", changeFrequency: "monthly", priority: 0.7 },
  { path: "/d/1", changeFrequency: "monthly", priority: 0.5 },
  { path: "/t", changeFrequency: "monthly", priority: 0.6 },
  { path: "/n", changeFrequency: "weekly", priority: 0.6 },
  { path: "/l", changeFrequency: "monthly", priority: 0.6 },
  { path: "/s", changeFrequency: "monthly", priority: 0.6 },
  { path: "/sponsors", changeFrequency: "monthly", priority: 0.5 },
  { path: "/bt", changeFrequency: "monthly", priority: 0.6 },
  { path: "/brand", changeFrequency: "monthly", priority: 0.4 },
  { path: "/linkedin", changeFrequency: "monthly", priority: 0.3 },
  { path: "/spritegen", changeFrequency: "monthly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.filter(({ path }) => !isHidden(path)).map(
    ({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    }),
  );
}

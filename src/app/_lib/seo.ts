import type { Metadata } from "next";

// The old hosts (unicornmafia.ai, unicrnmafia.com) redirect here from
// src/proxy.ts. Every canonical points here so search engines index one copy.
export const SITE_HOST = "www.unicornmafia.dev";
export const SITE_URL = `https://${SITE_HOST}`;

// The unicornmafia.dev Worker sets this on requests it forwards to Vercel, so
// src/proxy.ts serves them instead of redirecting them back. Keep in step with
// edge/src/index.ts.
export const EDGE_HOST_HEADER = "x-um-edge-host";
export const SITE_NAME = "Unicorn Mafia";
export const X_HANDLE = "@unicorn_mafia";

export const SOCIAL_IMAGE = {
  url: "/social-preview.png",
  width: 2275,
  height: 1300,
  alt: "Unicorn Mafia, London's developer community",
};

export const SAME_AS = [
  "https://x.com/unicorn_mafia",
  "https://www.linkedin.com/company/unicorn-mafia/",
];

type PageSeo = {
  title: string;
  description: string;
  path: `/${string}`;
  keywords?: string[];
  noindex?: boolean;
};

// Next shallow-merges metadata, so a child's openGraph replaces the root's
// entirely. Every page therefore needs the full set built here.
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  noindex,
}: PageSeo): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    // Next applies the root title template one segment deep only, so nested
    // routes such as /d/1 would lose the suffix without an absolute title.
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_GB",
      type: "website",
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: X_HANDLE,
      images: [SOCIAL_IMAGE.url],
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }),
  };
}

import type { NextConfig } from "next";
import { HIDDEN_PAGES } from "./src/app/_lib/hidden-pages";

const nextConfig: NextConfig = {
  async redirects() {
    return HIDDEN_PAGES.map((page) => ({
      source: `${page}/:path*`,
      destination: "/",
      permanent: false,
    }));
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
  // Required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "60x.ai",
      },
      {
        protocol: "https",
        hostname: "images.lumacdn.com",
      },
      {
        protocol: "https",
        hostname: "og.luma.com",
      },
      {
        protocol: "https",
        hostname: "www.recurse.ml",
      },
      {
        protocol: "https",
        hostname: "t1v.co",
      },
      {
        protocol: "https",
        hostname: "www.t1v.co",
      },
      {
        protocol: "https",
        hostname: "wassist.app",
      },
    ],
  },
};

export default nextConfig;

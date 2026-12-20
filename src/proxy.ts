import { NextResponse, type NextRequest } from "next/server";
import { EDGE_HOST_HEADER, SITE_HOST } from "./app/_lib/seo";

// Hosts the 60x Vercel project still answers on. We cannot change their DNS
// or the Vercel domain settings, so the app itself sends them to the new host.
const LEGACY_HOSTS = new Set([
  "unicornmafia.ai",
  "www.unicornmafia.ai",
  "unicrnmafia.com",
  "www.unicrnmafia.com",
]);

// Search Console and Bing verify the old property by fetching these files from
// it. A redirect would fail verification and block the Change of Address tool.
const VERIFICATION_FILE = /^\/(google[0-9a-f]+\.html|BingSiteAuth\.xml)$/;

export function proxy(request: NextRequest) {
  // The unicornmafia.dev Worker fetches pages from this deployment through a
  // legacy host and marks the request, so it must be served, not redirected.
  if (request.headers.get(EDGE_HOST_HEADER) === SITE_HOST) {
    return NextResponse.next();
  }

  const host = request.headers.get("host")?.split(":")[0].toLowerCase();
  if (!host || !LEGACY_HOSTS.has(host)) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  if (VERIFICATION_FILE.test(pathname)) return NextResponse.next();

  // 308 is permanent like 301, and Google treats the two the same, but 308
  // keeps POST bodies intact for any form or API call still aimed at the old host.
  return NextResponse.redirect(`https://${SITE_HOST}${pathname}${search}`, 308);
}

export const config = {
  // Skip Next's build assets: the redirected HTML loads them from the new host.
  matcher: ["/((?!_next/static|_next/image).*)"],
};

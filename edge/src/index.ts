// Serves www.unicornmafia.dev by fetching each page from the Vercel deployment,
// which keeps building from main. Vercel answers on www.unicrnmafia.com; this
// header tells src/proxy.ts to serve the request rather than redirect it here.
const ORIGIN = "https://www.unicrnmafia.com";
const SITE_HOST = "www.unicornmafia.dev";
const EDGE_HOST_HEADER = "x-um-edge-host";

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname !== SITE_HOST) {
      url.hostname = SITE_HOST;
      return Response.redirect(url.toString(), 301);
    }

    const headers = new Headers(request.headers);
    // Vercel picks the project by Host; unicornmafia.dev is not one of its domains.
    headers.delete("host");
    headers.set(EDGE_HOST_HEADER, SITE_HOST);
    // Vercel replaces X-Forwarded-For with this Worker's address, so pass the
    // visitor's address on in a header it leaves alone.
    const visitor = request.headers.get("cf-connecting-ip");
    if (visitor) headers.set("x-um-client-ip", visitor);

    const upstream = await fetch(ORIGIN + url.pathname + url.search, {
      method: request.method,
      headers,
      body: request.body,
      redirect: "manual",
    });

    const response = new Response(upstream.body, upstream);
    // Vercel's own redirects (trailing slashes, route redirects) name the
    // origin host; visitors must stay on unicornmafia.dev.
    const location = response.headers.get("location");
    if (location?.startsWith(ORIGIN)) {
      response.headers.set(
        "location",
        `https://${SITE_HOST}${location.slice(ORIGIN.length)}`,
      );
    }
    return response;
  },
};

# Deploy

## Domain: unicornmafia.dev

The site moved from unicornmafia.ai to unicornmafia.dev. We have no access to the .ai DNS or the 60x Vercel project, so two pieces of code do the move.

| Piece           | File           | Job                                                                                                                                                           |
| --------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Legacy redirect | `src/proxy.ts` | Vercel still serves unicornmafia.ai and unicrnmafia.com. The app answers every request on those hosts with a 308 to the same path on www.unicornmafia.dev     |
| .dev edge       | `edge/`        | A Cloudflare Worker on unicornmafia.dev fetches pages from Vercel through www.unicrnmafia.com, marked with `x-um-edge-host` so the redirect lets them through |

Order matters. Merging the redirect before .dev serves pages sends every visitor to a parked domain.

| Step                           | Command or action                                                                                                                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Move .dev DNS to Cloudflare    | Add unicornmafia.dev to the Cloudflare account, then set its nameservers at Porkbun to the two Cloudflare gives you                                                                                                    |
| Deploy the Worker from `edge/` | `npx wrangler deploy`                                                                                                                                                                                                  |
| Check .dev serves the site     | `curl -sI https://www.unicornmafia.dev/` returns 200; `curl -sI https://unicornmafia.dev/e` returns 301 to `https://www.unicornmafia.dev/e`                                                                            |
| Merge the redirect PR          | Vercel deploys main as before                                                                                                                                                                                          |
| Check the redirect             | `curl -sI https://www.unicornmafia.ai/e` returns 308 to `https://www.unicornmafia.dev/e`                                                                                                                               |
| Search Console                 | Verify www.unicornmafia.dev. Verify the .ai property with the HTML file method: put the `google….html` file in `public/`, which `src/proxy.ts` serves without redirecting. Then run Change of Address from .ai to .dev |
| Bing Webmaster Tools           | Same, with `BingSiteAuth.xml`, then Site Move                                                                                                                                                                          |
| Backlinks                      | Ask partners, sponsors and profile pages (X, LinkedIn, Luma, GitHub) to update links to unicornmafia.dev                                                                                                               |

The redirect lasts only while 60x keeps the Vercel project and the .ai domain renews. Google transfers ranking within months of seeing the 308s, so the backlink updates matter more than the redirect's lifespan.

Run wrangler from `edge/` or `relay/`, never the repo root: at the root it starts OpenNext setup for the whole Next app.

## Contact relay

The contact form posts to `/api/contact`, which forwards to the Worker in `relay/`. The Worker posts to `DESTINATION_WEBHOOK`.

| Step                            | Command or action                                                                                                          |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Sign in to Cloudflare           | `npx wrangler login`                                                                                                       |
| Deploy the Worker from `relay/` | `npx wrangler deploy`                                                                                                      |
| Set the destination             | `npx wrangler secret put DESTINATION_WEBHOOK`                                                                              |
| Point the site at it            | Set `CONTACT_RELAY_URL` in `src/app/api/contact/route.ts` to the `workers.dev` URL from the deploy output                  |
| Test it                         | `curl -X POST <relay-url> -H 'Content-Type: application/json' -d '{"name":"Test","email":"t@example.com","message":"hi"}'` |

`DESTINATION_WEBHOOK` takes any webhook that accepts `{ "text": "..." }`, which includes Slack and Google Chat incoming webhooks.

To change where leads go, run `wrangler secret put DESTINATION_WEBHOOK` again. The site needs no redeploy.

The relay URL is public. The Worker rejects malformed or oversized submissions, then allows about 10 deliveries a minute per Cloudflare location. Cloudflare does not share the count across locations, so this is not a strict worldwide cap.

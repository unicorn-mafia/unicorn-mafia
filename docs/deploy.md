# Deploy

## Domain: unicornmafia.dev

We moved the site from unicornmafia.ai to unicornmafia.dev without access to the .ai DNS or the 60x Vercel project. Two Vercel projects build this repo from `main`.

| Vercel project | Hosts                                             | What it serves                                                     |
| -------------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| Ours           | unicornmafia.dev, www.unicornmafia.dev            | The site                                                           |
| 60x            | unicornmafia.ai, unicrnmafia.com, and www on both | A 308 from `src/proxy.ts` to the same path on www.unicornmafia.dev |

Get .dev serving the site before you merge the redirect. Otherwise visitors to the old hosts land on a parked page.

| Step                      | Command or action                                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create the project        | Import `unicorn-mafia/unicorn-mafia` into our Vercel account, production branch `main`                                                                                          |
| Set environment variables | Add the Vercel variables in `docs/environment.md`, then redeploy, because Next.js reads `NEXT_PUBLIC_*` at build time                                                           |
| Add the domains           | Add www.unicornmafia.dev as the primary domain and set unicornmafia.dev to redirect to it                                                                                       |
| Point DNS                 | At Porkbun, replace the parking records for the apex and `www` with the records Vercel shows. Leave the nameservers and MX records alone: Google Workspace mail depends on them |
| Check .dev                | `curl -sI https://www.unicornmafia.dev/e` returns 200. The events page and contact form work                                                                                    |
| Merge the redirect PR     | Both projects deploy `main`                                                                                                                                                     |
| Check the redirect        | `curl -sI https://www.unicornmafia.ai/e` returns 308 to `https://www.unicornmafia.dev/e`                                                                                        |
| Search Console            | Verify both sites, then run Change of Address from .ai to .dev. To verify .ai, put Google's `google….html` file in `public/`; `src/proxy.ts` does not redirect it               |
| Bing Webmaster Tools      | Verify both sites with `BingSiteAuth.xml`, then run Site Move                                                                                                                   |
| Backlinks                 | Ask partners and sponsors to link to unicornmafia.dev, and update our X, LinkedIn, Luma and GitHub profiles                                                                     |

The redirect stops if 60x deletes its project, disconnects this repo, or lets the .ai domain expire.

Run wrangler from `relay/`. At the repo root it starts OpenNext setup for the whole Next app.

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

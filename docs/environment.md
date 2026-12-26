# Environment

| Variable                              | Where                    | Purpose                                                                         |
| ------------------------------------- | ------------------------ | ------------------------------------------------------------------------------- |
| `GOOGLE_CALENDAR_ID`                  | Vercel                   | Unicorn Mafia calendar. Without it, `/e` shows only the events in the YAML file |
| `GOOGLE_CALENDAR_API_KEY`             | Vercel                   | Reads both calendars. Same fallback                                             |
| `GOOGLE_CALENDAR_ID_COMMUNITY`        | Vercel (optional)        | Community events calendar                                                       |
| `GEMINI_API_KEY`                      | Vercel                   | Sprite generation. Without it, `/api/generate-sprite` returns 500               |
| `GITHUB_TOKEN`                        | Vercel                   | Read-only token for `members-db`. Without it, `/api/queue-count` returns 500    |
| `NEXT_PUBLIC_POSTHOG_KEY`             | Vercel                   | PostHog project key. Without it, PostHog records nothing                        |
| `NEXT_PUBLIC_POSTHOG_HOST`            | Vercel                   | PostHog host for server-side events                                             |
| `NEXT_PUBLIC_BIRTHDAY_APP_URL`        | Vercel (optional)        | Overrides the default in `src/app/birthday/page.tsx`                            |
| `NEXT_PUBLIC_TEAM_DECK_ASSET_VERSION` | Vercel (optional)        | Overrides the default in `deck-assets.ts`                                       |
| `CONTACT_RELAY_URL`                   | Vercel (optional)        | Overrides the relay URL hardcoded in `src/app/api/contact/route.ts`             |
| `DESTINATION_WEBHOOK`                 | Worker secret (`relay/`) | Slack or Google Chat webhook that receives contact form leads                   |
| `GOOGLE_CHAT_WEBHOOK`                 | 60x Vercel               | No longer read                                                                  |

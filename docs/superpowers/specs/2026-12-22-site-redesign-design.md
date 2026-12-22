# Site redesign: "Commits"

Status: awaiting approval. Visual reference: `design/redesign/` (direction 3, pill menu, rounded bit).

## Intent

Overhaul unicornmafia.ai so it feels modern and built for developers while staying recognisably 8-bit. Borrow Meta's design approach: flat surfaces, large rounded tiles, pill controls, generous and even space.

## Decided

- Direction 3, "Commits": the unicorn mark drawn in a contribution graph is the hero.
- The hero graph cannot be drawn on.
- Pill menu, on desktop and phone.
- Rounded bit font for headlines. The logo keeps the bit lettering.
- Round corners, flat page, linear spacing.

## Goals

- One visual system, defined once as tokens and shared by every page.
- No loss of function: keyboard shortcuts, contact form, analytics events, SEO metadata and the terminal easter egg keep working.

## Non-goals

- New features, new content, or changes to APIs and data files.
- Dark mode.
- A command-line hero or menu (direction 2).

## Anti-goals

- Rounding so heavy that the pixel steps vanish from the headlines.
- Looking like a Meta property: no Meta blue, no Meta typeface.

## System

| Token           | Value                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------------- |
| Spacing         | Multiples of 8px. Sections 96 (64 on phone), tile gap 16 (8 on phone), tile padding 32 (24 on phone) |
| Radius          | 32 tiles, 16 inside tiles, full pill for controls                                                    |
| Surfaces        | White page, `#F1F4F8` fog, `#E3E8EF` fog hover, black closing block                                  |
| Accents         | The logo's horn: `#B307EB`, `#3198F1`, `#4EF9BD`, `#EE1701`                                          |
| Text on accents | White on purple and red, black on blue and mint                                                      |
| Type            | PP Neue Bit for headlines, Figtree for reading, PP Neue Montreal Mono for code-like data only        |

Removed: page frame and grey background, galloping horses, section divider lines, bevelled buttons, hard shadows, gradient text, Press Start 2P.

## Shell (every page)

- **Pill menu.** One floating fog capsule, centred, sticky at the top: logo, the six existing links, black "Apply to join" button leading to `/bt`. Below 1100px the links collapse behind a pixel menu icon and the capsule expands to show them in two columns.
- Keyboard shortcuts keep working. Their badges leave the menu.
- **Footer.** GitHub, Luma, LinkedIn, X, Big Tony, Brand.

## Home page, top to bottom

1. Contribution graph with the mark in ink and horn colours, and a trail of coloured cells leaving the horn. Cells fill left to right once on load; no animation under reduced motion. The grey cells are decorative and are not presented as real activity.
2. "Devs helping devs ship", one-line description, "Apply to join".
3. Colour blocks: 500+ hackathon wins (`/h`), events (`/e`), 1,000+ devs (`/t`), demo nights (`/d`), 30+ companies (`/c`).
4. "When exceptional builders collide often enough, companies start appearing."
5. Company and university logos, static, one colour.
6. "Want to build the next unicorn together?" with "Get in touch", opening the existing contact form.

## Approaches to the rollout

1. **Shell and home first, then other pages in batches (proposed).** Tokens and shell reach every page at once; pages not yet restyled sit in the new shell for a short time. Each batch is small enough to review.
2. **Everything in one release.** No mixed state, but about 19 routes in one large, slow review.
3. **Home page only.** Fastest, but the site splits into two looks permanently.

Batches for approach 1:

- **A:** tokens, fonts, shell, home, contact form dialog.
- **B:** menu pages: hackathons (using the city tiles from direction 1), events, demos, team, news, sponsors.
- **C:** companies, map, Big Tony, brand (updated with the new system), LinkedIn, remaining routes.

## Rounded font

The mockup rounds the font with an SVG filter in the browser. It needs checking in Safari and on low-density screens, and each headline size needs its own filter strength. Batch A ships with the filter, and falls back to the square font where the filter looks poor. A true rounded font file would be crisper, but modifying PP Neue Bit needs the foundry's permission.

## Checks

The repo has no test framework, so each batch is checked with lint, a production build, screenshots at 390 and 1440 wide, keyboard-only navigation, and reduced motion. Safari is checked by hand.

## Left to the builder

Component boundaries, graph rendering method, icon drawing, exact breakpoints.

# Redesign batch A: shell and home page

**Goal:** Put the new design system, pill menu, footer and home page live across the site without breaking any existing page.

**Architecture:** Tokens and headline classes live in `globals.css`. The root layout owns the pill menu, footer and SVG rounding filters. The home page is composed from small section components. Pixel art (mark, icons, hero graph) shares one cell-map format.

**Spec:** `docs/superpowers/specs/2026-12-22-site-redesign-design.md`. Visual reference: `design/redesign/` (direction 3, pill, rounded).

## Constraints

- Spacing in multiples of 8px; radii 32 / 16 / pill.
- No new dependencies.
- Keep PostHog events: `nav_link_clicked`, `mobile_menu_toggled`, `social_link_clicked`, `contact_form_*`.
- Keep page metadata, JSON-LD, `TerminalEasterEgg`, `Analytics`, and shortcuts from `useKeyboardNav`.
- Press Start 2P stays loaded until batch B, because the team deck still uses it.
- No test framework: each task is checked by lint, build and browser.

## Review focus

- Phone menu: closes after navigating, and with Escape.
- Shortcuts still work, and do nothing while typing in the contact form.
- Contact dialog scrolls when taller than the screen.
- Hero graph redraws on resize, and is static under reduced motion.
- Pages not yet restyled do not scroll sideways or lose content in the new shell, especially the full-height map (`/l`).

## Tasks

- [ ] **1. Foundation.** `globals.css`: colour, radius and font tokens; `.bit-xl`, `.bit-l`, `.bit-m`; `.pill`. `layout.tsx`: Figtree as `--font-read`, rounding filters, white page, no frame, no horses.
- [ ] **2. Pixel parts.** `_components/pixel/pixel-art.tsx`: `MARK`, `ICONS`, `HORN`, `<PixelArt cells gap round />`.
- [ ] **3. Shell.** Rewrite `navbar/navbar.tsx` as the sticky pill; add `footer/footer.tsx` with the social and extra links moved from `contact.tsx`.
- [ ] **4. Home.** `hero/commit-graph.tsx`, `hero/hero.tsx`, `home/color-blocks.tsx`, `trustby/trustby.tsx`, `about/about.tsx`, `contact/contact.tsx`, `page.tsx`.
- [ ] **5. Contact dialog.** Restyle `contact-form.tsx`; same fields, limits, validation and events.
- [ ] **6. Clean up.** Remove files and styles left unused by tasks 1 to 5.
- [ ] **7. Verify.** Lint, format, build; every route at 390 and 1440 wide; the review focus list.

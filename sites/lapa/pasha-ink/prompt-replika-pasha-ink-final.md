# Maren Lind 90 — Tattoo Artist Portfolio Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites 1:1: a dark, editorial tattoo-artist portfolio with full-bleed monochrome photography, sparse white type, giant uppercase wide-tracked headlines, small mono-ish uppercase labels and a few iridescent rainbow accents (a mouse-reactive ring and a star divider).

## Goal
Build a 1:1 replica of the Maren Lind 90 site (marenlind90.example), a fictional tattoo artist working in Solana Bay, North Haven and Kaimara. One `index.html` that keeps the multi-page architecture as hash views: home (`#/`), Gallery (`#/gallery`), About (`#/about`), Pre-care (`#/pre-care`), Aftercare (`#/aftercare`) and FAQ (`#/faq`), reached from a numbered fullscreen menu. English copy verbatim. Build only from the specification below; do not add, change or "improve" anything.

## Rules
- Copy text verbatim: no paraphrasing, no shortening, no case changes, no punctuation changes. "SOLANA BAY / NORTH HAVEN / KAIMARA", "15 projects each quarter", "BUILT FOR ONE BODY. NEVER REPEATED." stay exactly so. Keep the double spaces in "BEGIN  A PROJECT" and "REALISM,  INTERRUPTED." as written.
- Do not fix typos. The truncated quote "…The result belongs to one…" stays truncated with the ellipsis — never complete it.
- Do not change numbers: "GALLERY (41)", "1:35", "©2026", "01 / 05"–"05 / 05", "1 / 5".
- Add nothing that is not in the specification: no extra sections, pages, buttons, forms, popups, cookie banner, badges, eyebrow labels, marquee/ticker or decoration. Do not invent gallery item titles, a DESIGNS page or legal page content.
- Keep the interaction model: the process accordion has 4 steps with step 01 open by default ("−") and 02–04 closed ("＋"); navigation is a numbered fullscreen menu, not a conventional top bar; Selected Work is a drag carousel; the gallery is 41 video items with "DOWNLOAD VIDEO" and a lightbox.
- Keep element positions: "Maren Lind 90 ©2026 ALL RIGHTS RESERVED" and "SOLANA BAY / UNITED STATES" sit on the bottom footer row; the "USA" label sits top left.
- Headlines are uppercase and wide-tracked — not extra-bold; font weight was not recorded.
- Photos and videos are copyrighted: use CSS gradient / inline SVG stand-ins with the same composition. Video playback could not be verified ("Unable to play media."): build black poster placeholders with a play marker and duration; never invent video content; no `<video>` tag.
- Colours (visual estimates, not stylesheet values): background black / near-black #000000–#0a0a0a; type white #ffffff; secondary grey #888888–#aaaaaa; divider lines #1a1a1a–#222222. Rainbow accent (ring and star divider): pink-purple → blue → cyan → green → yellow. No font names are published: use a generic sans for headlines and body and a generic monospace for numbers and labels.
- When older text-fetch notes and the live browser observation conflict, follow the live observation (see §14).

---

# Replica Specification

## §1 Identity
- Site name: Maren Lind 90. Type: portfolio / service site of a tattoo artist (Solana Bay / North Haven / Kaimara). Address: marenlind90.example.
- Observed 22 Nov 2026 (text/DOM fetch and live browser) and 23 Nov 2026 (live motion check), desktop only.
- Multi-page, English only, dark theme with no toggle, no login or paywall. Static content with heavy video (showreel 1:35 + gallery videos; playback unverified).
- Layout: full-bleed tattoo photography filling the width, sparse text, generous dark space, one vertical column. External links carry "↗".

## §2 Header & fullscreen menu
- Top left label "USA" plus a menu trigger (its label was not recorded).
- Fullscreen menu, numbered: "(1) HOME", "(2) GALLERY", "(3) ABOUT", "(4) PRE-CARE", "(5) AFTERCARE", "(6) FAQ", plus "APPLY" (booking form — never submitted). The close control label was not recorded.

## §3 Hero
- Wordmark "Maren Lind 90". H1 "SOLANA BAY / NORTH HAVEN / KAIMARA". Lines "15 projects each quarter" / "Each request is reviewed individually."
- Iridescent star divider: a row of 4-point stars graded pink-purple → blue → cyan → green → yellow between two thin rainbow gradient lines (static; no motion seen in 4 s idle).

## §4 Showreel
- Video block labelled "showreel", duration "1:35", play icon. The element reported "Unable to play media." and stayed a still poster (a colourful bird / face tattoo). Clicking the thumbnail did nothing.

## §5 Begin a project
- Heading "BEGIN  A PROJECT". Sub-line "SOLANA BAY / NORTH HAVEN / KAIMARA". Button "APPLY". Copy "15 projects each quarter" / "Each request is reviewed individually."
- A large iridescent rainbow ring with a lens-flare sits behind the heading, centred on "BEGIN A PROJECT"; it warps with the mouse (§8A row 2).
- "APPLY" opens the booking form as a static overlay; its fields were not recorded — show a labelled placeholder and never submit.

## §6 How a project moves
- Heading "HOW A PROJECT MOVES". Studio photo ("Maren Lind 90 studio").
- Accordion:
  - "01 PROJECT REQUEST −" (open by default) — "Begin with the idea, the references, and what matters to you. That becomes the starting point for the work."
  - "02 ARTISTIC REVIEW ＋" — "Each request is reviewed for visual fit, placement, scale, and the level of creative freedom required to build the strongest version of the idea."
  - "03 RESERVATION ＋" — "Once the direction is confirmed, the reservation is secured and the session plan is set."
  - "04 SESSION ＋" — "The session is a focused execution, with precision, close attention to the skin, and careful control throughout every stage of the process."
- Link "VIEW THE PROCESS ↗".

## §7 Artist quote
- Photo of Maren Lind 90 at work. Quote, truncated as displayed: "My work begins with the person. Their world becomes part of the process. The result belongs to one…"
- Link "BEHIND THE WORK ↗".

## §8 Realism, Interrupted
- Heading "REALISM,  INTERRUPTED." Copy "Natural form, monochrome foundation with sculptural detail." and "Selective color shifts perception, transforming material, surface, and the sense of reality."
- Tags "NATURE / STRUCTURE / REFRACTION". Realism artwork with the label "drag" (label only; drag on this artwork is unverified and not built).

## §9 Selected work
- Label "CURATED SELECTION". Heading "SELECTED WORK". Carousel labelled "DRAG" / "SWIPE TO EXPLORE →".
- Five projects with a thin progress line under each image: "01 EYE BUTTERFLY", "02 SNAKE", "03 MOTH", "04 SHELL", "05 CACTUS", counters "01 / 05"–"05 / 05".

## §10 Editorial feature
- Label "EDITORIAL FEATURE". Heading "ROWAN VALE  NORTHLINE TATTOO TOUR". Pull-quote "“ONE OF THE BEST IN THE WORLD.”" Link "WATCH ON NORTHLINE ↗".
- Second video element also reported "Unable to play media." — still black-and-white portrait poster.

## §11 Testimonials
- Counter "1 / 5"; five quotes (section heading and exact placement not recorded):
  - "No waiting, no uncertainty, the whole process was clear from the first message." — Marco
  - "I came with a tattoo idea… and now I've changed completely…" — Nadia
  - "He didn't just create a design… he created a style for my whole team." — Detective
  - "I feel like it wasn't just a tattoo, it was a part of my story…" — Riley
  - "It feels like everything is under control…" — Bram
- Rotation was never observed: show quote 1 static.

## §12 Closing & footer
- Closing line "BUILT FOR ONE BODY. NEVER REPEATED."
- Footer columns: "SOCIALS": "Instagram", "Telegram". "NEWSLETTER": "Subscribe to the newsletter" + email field (static, never submits). "CONTACT": "hello@marenlind90.example". "DISCOVER": "FAQ", "DESIGNS", "GALLERY", "PRE-CARE", "ABOUT", "AFTERCARE". "LEGALS": "Privacy Policy", "Cookie Policy", "Terms of Use".
- Bottom row: "Maren Lind 90 ©2026 ALL RIGHTS RESERVED" and "SOLANA BAY / UNITED STATES".

## §13 Inner views
- Gallery: H1 "GALLERY (41)"; 41 video cards numbered 01–41 (titles not recorded), each with "DOWNLOAD VIDEO"; clicking a card opens a placeholder lightbox.
- About: H1 "ABOUT Maren Lind 90"; subhead "CRAFTING IDENTITY" / "CREATIVE PRECISION AND MASTERY"; first paragraph "At the core of Maren Lind 90 lie precision, control, and mastery. Creativity here is conscious and refined. Every decision is intentional and carefully considered. You work only with the best specialists — tattoo artists, jewelry designers, videographers, photographers — while Maren Lind 90 oversees every stage."; then the truncated intro quote from §7. Other About content not recorded.
- Pre-care / Aftercare / FAQ: title from the menu label ("PRE-CARE", "AFTERCARE", "FAQ") and a marker "[Content not recorded]"; never invent content.

## §14 Source conflicts (resolved toward the live observation)
- Hero: the text fetch listed "2027 APPLICATIONS OPEN"; the live browser did not show it — not built.
- Quote: the text fetch had the full "…one body only."; the live page showed "…one…" — build truncated.
- Navigation: fullscreen menu + "USA" label (live) instead of no navigation.
- Footer: full footer columns (live) although the text fetch had none.
- Selected Work: earlier notes said a plain sequence without titles; the live check showed a drag carousel with titles — build the carousel.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Process accordion opens / closes | click | 01 open by default ("−"); clicking "02 ARTISTIC REVIEW" expands its panel below, "＋" turns "−", steps 03/04 are pushed down | not recorded | verified |
| 2 | Iridescent ring reacts to the mouse | mouse move | Large rainbow ring / lens-flare on black, centred on "BEGIN A PROJECT"; identical after 5 s idle with a still mouse; moving to the ring's upper arc shifts the flare and rounds the ring; moving to the lower-left corner returns it to rest | not recorded | verified |
| 3 | Selected Work drag carousel | drag / swipe | Row of 5 projects follows the drag and stops with 01/02/03 in new positions | not recorded | verified |
| 4 | Showreel (1:35) plays | load / click | "Unable to play media."; still poster | not recorded | unverified |
| 5 | Editorial video plays | load | "Unable to play media."; still portrait | not recorded | unverified |
| 6 | Star divider moves | idle | Identical after 4 s idle | not recorded | unverified |
| 7 | Testimonial carousel rotates | auto / click (not tested) | Markup tripled, counter "1 / 5"; no change observed | not recorded | unverified |
| 8 | Section scroll reveal | scroll | Headings and images appeared in place; no intermediate frame | not recorded | unverified |
| 9 | Fullscreen menu opens / closes | click | Menu opens from the header and closes; exact animation not recorded | not recorded | unverified (build as instant show/hide) |
| 10 | Gallery videos play | click | "Unable to play media" | not recorded | unverified |
| 11 | Drag on the Realism artwork | drag | Claimed before/after drag | not recorded | not verified (older note only) |
| 12 | Hover zoom on Selected Work images | hover | Claimed subtle zoom | not recorded | not verified (older note only) |

Documented: 3 verified motions. Not observed: 9.

## Responsive
- Desktop only was observed; tablet and mobile layouts are not verified. Keep one column and let the carousel and gallery grid shrink naturally without inventing new layouts.

## What Does Not Exist
- No conventional top nav bar, no prices, studio address or phone number, no language switcher (only the "USA" label), no light/dark toggle, no search, cart, checkout, popup, cookie banner, login or paywall.
- No invented gallery titles, no DESIGNS page, no legal page content, no APPLY form fields, no newsletter submission.
- No playing video, no testimonial rotation, no scroll reveal, no Realism drag, no hover zoom.

## Build
- One `index.html`, inline CSS and JS only, hash routing for the six views, fullscreen menu as instant show/hide, accordion (01 open by default), mouse-reactive CSS ring behind "BEGIN  A PROJECT", pointer-drag carousel for Selected Work, gallery lightbox placeholder, static APPLY overlay.
- Under `prefers-reduced-motion: reduce` the ring stays at rest and transitions are removed. No external requests, no `<video>`.

## Verify
- All copy matches §2–§13 verbatim, including the truncated quote, "GALLERY (41)" with 41 cards, and "1:35".
- Accordion starts with 01 open; the ring shifts with the mouse; the Selected Work row drags.
- Menu links route to the six views; footer bottom row and "USA" label are in place; no external URLs.

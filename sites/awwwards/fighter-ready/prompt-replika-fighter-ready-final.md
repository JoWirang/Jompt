# Final Prompt — 1:1 Replica of BriefcaseOps

## Role
You are a senior frontend engineer and UI architect tasked with rebuilding the BriefcaseOps web experience as a faithful 1:1 replica from the verified observation and measured CSS specification below.

## Goal
Rebuild the BriefcaseOps website so that it matches the reference in layout, copy, numbers, colour palette, typography, components, animations, and interactive behaviour — without adding unverified sections, prices, banners, or extra marketing fluff. Build strictly from this specification.

## Rules
- Copy all verified text verbatim. Do not alter numbers, stats, or dates.
- Do not add sections, pages, forms, popups, cookie banners, newsletters, or three-letter currency codes not present in the specification.
- Replace WebGL / 3D canvas / moving scenes with composition-only generated/mockup panels (custom SVG/CSS layered scenes) and CSS animations; use zero `<video>` tags and zero external non-font URLs.
- Use ONLY `BriefcaseOps`, `https://briefcaseops.example`, and `hello@briefcaseops.example`.

---

# Replica Specification — BriefcaseOps

- **URL:** `https://briefcaseops.example`
- **Site Type:** Company profile / single-page landing page — UK combat sports matchmaking platform (boxing / kickboxing / MMA / Muay Thai) structured as one long scrolling experience with a continuous 3D gym/ring scene
- **Observation Date:** 27 Nov 2026 (01:55–02:34 +03); homepage loaded, reloaded once, and scrolled top-to-bottom; five secondary paths opened in separate tabs — live desktop visual observation via browser
- **Note:** Visual hexes are visual approximations unless noted under the Measured CSS Values section.

## 1. Identity

- **Site Name:** BriefcaseOps
- **URL:** `https://briefcaseops.example`
- **Site Type:** Company profile / landing page — combat sports matchmaking platform (UK)
- **Observed Viewport:** Desktop `1919×998`
- **Page Titles:** Homepage (`BriefcaseOps — Combat Sports Matchmaking`); secondary paths tab title: `Page not found — BriefcaseOps`

## 2. Site Map

The site is effectively a single long-scroll page (8 rounds: Round 00 through Round 07). All five checked secondary paths resolve to the same custom dark 404 template.

| Page | URL | Observation Status |
|---|---|---|
| Homepage | `/` | Loaded (single long-scroll page, 8 rounds) |
| Pricing | `/pricing` | Custom dark 404 (`PAGE NOT FOUND`) |
| About | `/about` | Custom dark 404 (identical to `/pricing`) |
| Blog | `/blog` | Custom dark 404 (identical to `/pricing`) |
| Contact | `/contact` | Custom dark 404 (identical to `/pricing`) |
| Careers | `/careers` | Custom dark 404 (identical to `/pricing`) |

- No cookie consent dialog is visible at any point.

## 3. Colour Palette

Visual hexes are visual approximations alongside the measured CSS tokens documented in the Terminal Inspection section below.

| Colour | Hex | Usage |
|---|---|---|
| Black / deep charcoal | `#0E0E0E` (measured `--ink`: `#080808`) | Primary ground, header, footer |
| White | `#FFFFFF` | Primary body copy, large display headings |
| Bright orange | `#FF6A00` (`--flame`: `#ff6a00`) | Primary accent: launch line, CTA buttons, active nav underline, left progress bar, ring ropes, logo accent |
| Red | `#C8102E` | Boxing gloves, corner post, headguard |
| Yellow | `#FFC800` | "BOUT / PASS" sign |
| Muted grey | `#888888` | Secondary text, labels, metadata |

Additional measured CSS colour values: `#ffc000`, `#f5c518`, `#cc5500`, green `#2cc55c`, red `#ef5350`, warm dark brown `#241203`.

## 4. Typography

- **Display (`--display`):** `Barlow Condensed` (weight `700`), tall condensed uppercase for massive round headlines (`clamp(3.25rem, 9.5vw, 9.5rem)`, `line-height: .86`).
- **Labels & Navigation:** Smaller uppercase with wide letter-spacing for top nav links, round counters, tags, and buttons.
- **Body (`--body`):** `Inter`, regular sans-serif for narrative copy, form inputs, and secondary descriptions.
- No `.woff2` files were bundled directly in the raw captured HTML/CSS.

## 5. General Layout

- One long-scroll page built around a continuous dark gym/ring visual stage (`min-height: 190vh` per `.round`, with `.round__inner` sticky at `100vh`), featuring a left-aligned copy panel (`max-width: min(46rem, 62vw)`) while the atmospheric gym/ring scene fills the remaining viewport.
- **Sticky / Fixed Header:** Dark bar present at all times containing:
  - Brand lockup: `"BO"` monogram badge alongside `"BriefcaseOps"` and subtitle `"COMBAT SPORTS MATCHMAKING"`
  - Nav buttons: `"OVERVIEW"`, `"THE PROBLEM"`, `"MATCHMAKING"`, `"SPARRING"`, `"ASSESSMENT"`, `"YOUR PROFILE"`, `"EVENTS & TICKETING"`, `"WHO IT'S FOR"` (active item highlighted with a bright `#FF6A00` underline)
  - Social icons: Instagram, Facebook, TikTok, X, and YouTube
  - Boxed button: `"SKIP TO SIGN UP"` (plus in-page `"Skip to early access"` link)
- **Left Edge Progress Bar (`.progress`):** A thin bright `#FF6A00` vertical progress indicator running along the left viewport edge whose `span` height updates smoothly (`150ms linear`) as the user scrolls through the rounds.
- Note: Scrolling on the original WebGL site felt heavy around Round 06; the replica uses smooth native scrolling without artificial lag.

## 6. Section Order

1. Fixed Header (dark bar) + Left Progress Bar + Preloader layer (`.preloader`, fixed `z-index: 100`, `--ink` `#080808` ground)
2. `ROUND 00 — OVERVIEW` (Hero)
3. `ROUND 01 — THE PROBLEM`
4. `ROUND 02 — MATCHMAKING`
5. `ROUND 03 — SPARRING`
6. `ROUND 04 — ASSESSMENT`
7. `ROUND 05 — YOUR PROFILE`
8. `ROUND 06 — EVENTS & TICKETING`
9. `ROUND 07 — WHO IT'S FOR` + Early Access Sign-Up Form
10. Footer (black strip) + `"QUESTIONS"` bottom-centre trigger (with accessible interactive drawer/modal)
11. Custom 404 Template (demonstrable via the five secondary paths or view switcher)

## 7. Per-Section Spec

- **Hero — `ROUND 00 — OVERVIEW`:**
  - Full-screen dark gym corridor / doorway composition with a silhouetted fighter figure backlit by a bright doorway (rendered as a bespoke SVG/CSS atmospheric scene panel with depth lighting and floating dust motes, NOT WebGL or `<video>`).
  - Massive condensed white uppercase heading: `"BriefcaseOps"`.
  - Orange subline (`#FF6A00`): `"LAUNCHING AUTUMN 2026"`.
  - Intro copy: `"Matchmaking with an opinion. For boxing, kickboxing, MMA and Muay Thai — the app decides whether a bout is safe, fair and worth making."`
  - Bottom-centre scroll cue: `"SCROLL TO ENTER"` with an animated mouse wheel icon (`scrollhint-wheel`, `1.9s cubic-bezier(.22,1,.36,1) infinite`).
  - Just below as scroll begins, the giant word `"READY"` fills the screen in huge white condensed typography.

- **`ROUND 01 — THE PROBLEM`:**
  - Heading: `"MATCHMAKING IS BROKEN."` with sub-headline `"Everyone knows it."`
  - Visual scene: Dark gym composition with a heavy punch bag, compact ring corner, framed boxer portraits, and a red `#C8102E` corner post.
  - Narrative summary: Matchmaking today lives in scattered inboxes and group chats, with no single record and no shared standard — the platform replaces that chaos.
  - Visible labels & demo stats: `"THE FIXTURE LIST"` / `"IS IN THE INBOX"`, `"The problem is old. The fix is new."`, plus illustrative demo counters: `"14 / CLUBS"`, `"36 / FIGHTERS"`, `"9 / MATCHED BOUTS"`, `"0 / DISPUTED"`.
  - Interactive `"+ READ MORE"` button (expands detailed platform context cleanly).

- **`ROUND 02 — MATCHMAKING`:**
  - Heading: `"EVERY MATCH, SAFELY."` with sub-headline `"Weight. Age. Experience. Skill. One traffic light."`
  - Visual scene: Boxing ring composition with `#FF6A00` orange and `#FFFFFF` white ropes, `"BO"` monogram on the ring apron, event posters (`"APEX FC 9"`, `"WHITE COLLAR BOXING"`, `"FRIDAY 20th OCTOBER 2023"`, `"MANCHESTER"`), and a `"BOUTPASS"` poster.
  - Narrative summary: Matching based on weight, age, experience, and skill, outputting a clear safety verdict.
  - Visible discipline & status labels: `"AMATEUR BOXING"`, `"KICKBOXING"`, `"MMA"`, `"MUAY THAI"`, `"WHITE-COLLAR"`; traffic-light badges `"GREEN"` (`#2cc55c`), `"AMBER"` (`#FFC800`), `"RED"` (`#ef5350`); callouts `"100% AMATEUR"`, `"NO SHORTCUTS"`, `"THE CARD IS THE CARD"`.
  - Interactive `"+ READ MORE"` button.

- **`ROUND 03 — SPARRING`:**
  - Heading: `"THE RIGHT ROUNDS."` with sub-headline `"Post what you need. The right clubs answer."`
  - Visual scene: Two boxers sparring on gym mats (red `#C8102E` vs blue headguard), ring silhouette on the left, gym posters, and a digital wall round timer reading `"1:42"`.
  - Narrative summary: Users post the sparring they need — weight, experience, rounds, and date — and verified clubs reply when they can host or match it.
  - Interactive `"+ READ MORE"` button.

- **`ROUND 04 — ASSESSMENT`:**
  - Heading: `"GET BriefcaseOps."` with sub-headline `"Officially. Eight attributes, one verdict."`
  - Visual scene: Sparring evaluation composition paired with an `"01 / 02 / 03"` progress indicator and right-side demo metrics: `"7 / CLUBS"`, `"42 / FIGHTERS"`, `"9 / MATCHED BOUTS"`, `"1 / DISPUTED"`.
  - Narrative summary: Eight attributes combine into an overall `0–100` score and a traffic-light matchmaking verdict.
  - Interactive `"+ READ MORE"` button.

- **`ROUND 05 — YOUR PROFILE`:**
  - Heading: `"ANYONE CAN START."` with sub-headline `"Make a profile. Join a club. Get on a card."`
  - Visual scene: Gallery wall of framed fighter portraits lit by warm overhead spotlights, accompanied by status boards reading `"PUBLIC PROFILES / LIVE"`, `"BOUT RECORDS / VERIFIED"`, `"REELS / SCOUT READY"`.
  - Narrative summary: Fight records, video reels, and club affiliations in one place, backed by verified bouts and authentic footage.
  - Names visible on the framed portraits: `"JAMIE CROSS"`, `"LUCIA REYES"`, `"TOMMY JENKINS"`, `"MASON HALE"`, `"CALLUM DOYLE"`, `"JACK NOLAN"`, `"SAM CARTER"`, `"MILO FOSTER"`, `"JAMES DUNN"`.
  - Interactive `"+ READ MORE"` button.

- **`ROUND 06 — EVENTS & TICKETING`:**
  - Heading: `"FIRST SLOT TO FINAL BELL."` with sub-headline `"Build the card. Run the box cup. Kit up. Sell the tickets."`
  - Visual scene: Crowd silhouette surrounding an illuminated boxing ring, yellow (`#FFC800`) and orange (`#FF6A00`) `"BOUT / PASS"` signage, and a ring corner post in the foreground.
  - Narrative summary: Build the fight card, promote the event, and sell tickets in one place.
  - Displayed status counters: `"0 / MATCHED"`, `"0 / READY"`, `"7 / PENDING"`.
  - Interactive `"+ READ MORE"` button.

- **`ROUND 07 — WHO IT'S FOR` + Sign-Up:**
  - Heading: `"EVERY CORNER OF THE SPORT."` with sub-headline `"Get early access. It's free."`
  - Visual scene: Wooden gym bench composition with `#C8102E` red boxing gloves and a smartphone mockup displaying the BriefcaseOps mobile UI, with a `"BriefcaseOps"` banner behind it.
  - Narrative summary: Built for fighters, coaches, club owners, promoters, officials, suppliers, and fans.
  - Listed categories: `"FIGHTERS"`, `"COACHES"`, `"CLUB OWNERS"`, `"PROMOTERS"`, `"OFFICIALS"`, `"SUPPLIERS"`, `"WHITE-COLLAR"`, `"FANS"`.
  - Early-access form fields:
    - `"Full Name"` (text input)
    - `"I am a…"` (select: `Coach`, `Club Owner`, `Fighter (club roster)`, `Fighter (independent)`, `White-collar participant`, `Promoter`, `Official`, `Supplier`)
    - `"My sport is…"` (select: `Amateur Boxing`, `Kickboxing`, `MMA`, `Muay Thai`, `White-Collar`)
    - `"Club or organisation (optional)"` (text input)
    - Email input with placeholder `"hello@briefcaseops.example"`
    - Orange submit button: `"GET ACCESS"`
    - Subtext: `"NO SPAM. JUST LAUNCH UPDATES."` and `"By joining, you agree to our Terms and Privacy Policy."`

- **Footer (black strip):**
  - Links: `"BOUTPASS"`, `"PARTNERSHIPS & MEDIA"`, `"SUPPORT"`, `"PRIVACY POLICY"`, `"TERMS & CONDITIONS"`
  - Social icons: Instagram, Facebook, TikTok, X, YouTube
  - Legal line: `"© 2026 BriefcaseOps Ltd · Company 17188544 · UK Combat Sports Matchmaking Platform"`
  - Bottom-centre button: `"QUESTIONS"` (opens an expandable FAQ panel)

- **Custom 404 Template (`/pricing`, `/about`, `/blog`, `/contact`, `/careers`):**
  - Plain black ground (`#0E0E0E`): heading `"PAGE NOT FOUND"`, `"ERROR 404"`, `"That page does not exist, or it has moved."`, `"← BriefcaseOps"` back link, and orange-bulleted links:
    - `"Home: the platform and early access"`
    - `"Answers: how matchmaking, safety, sparring and events work"`
    - `"Partnerships & Media: work with us or write about us"`
    - `"Support: help with the app"`

- **Pricing:** Zero prices, currency symbols, or monetary amounts anywhere on the homepage or 404 pages. The only money-related phrases are `"It's free."` (early access) and `"Sell the tickets."`

## 8. Components & Interactions

- Scroll-linked transitions move through the 8 rounds (`ROUND 00` – `ROUND 07`), updating the active scene panel with crossfade/slide transitions, fading in `.round__copy`, drifting atmospheric dust particles, filling the left-edge `#FF6A00` progress bar (`.progress span`), and updating the active header navigation item.
- Giant `"READY"` display overlay scales/fades smoothly as scroll begins out of Round 00.
- Seven `"+ READ MORE"` buttons (one per Round 01–07) toggle clean inline `.panel` detail drawers with `0.5s cubic-bezier(.22,1,.36,1)` transitions.
- Footer `"QUESTIONS"` trigger toggles a clean FAQ modal/drawer covering matchmaking, safety verdicts, sparring, and events.
- Early-access sign-up form validates required fields and displays an inline confirmation state without leaving the page.
- Include `@media (prefers-reduced-motion: reduce)` rules disabling scroll-linked parallax, dust drift, pulse animations, and transitions.

### 8A. Motion & Animation Specification Table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Slow camera travel through 3D scene on scroll | Scroll | Labelled scene panels crossfade and gently translate as the user scrolls | `0.5s–0.9s cubic-bezier(.22,1,.36,1)` | V |
| 2 | Scene crossfade/slide on round arrival | Scroll | Each round scene enters with opacity/translate transition | `0.7s cubic-bezier(.22,1,.36,1)` | V |
| 3 | Round copy fade-in on scroll | Scroll | `.round.is-active .round__copy` fades and slides in on viewport entry | `700ms cubic-bezier(.22,1,.36,1)` (`opacity` + `transform`) | V |
| 4 | Floating dust particles in gym scene | Ambient / Scroll | Subtle CSS particles drift through spotlight beams | Ambient loop (disabled under reduced-motion) | V |
| 5 | Left-edge orange progress bar fill | Scroll | `.progress span` height tracks scroll percentage | `150ms linear` (`height`) | V |
| 6 | Active header nav item updates on scroll | Scroll | Active nav link and `#FF6A00` underline follow the active round | `0.3s cubic-bezier(.22,1,.36,1)` | V |
| 7 | Giant `'READY'` typography fills viewport on scroll start | Scroll | Oversized `'READY'` wordmark reveals as Round 00 transitions into Round 01 | Scroll-linked opacity/scale | V |
| 8 | `"+ READ MORE"` ×7 detail panels | Click | Expands/collapses round supplementary breakdown (`.panel`) | `0.5s cubic-bezier(.22,1,.36,1)` (`opacity`/`visibility`) | B |
| 9 | `"QUESTIONS"` FAQ drawer/modal | Click | Opens/closes FAQ panel | `0.3s–0.5s cubic-bezier(.22,1,.36,1)` | B |
| 10 | Early access form submission | Submit | Validates inputs and shows confirmation feedback | `0.3s cubic-bezier(.22,1,.36,1)` | B |
| 11 | `.preloader` overlay | Page load | Exists in CSS (`preloader-pulse 2.6s`, exit `900ms cubic-bezier(.22,1,.36,1)`); quick non-blocking exit | `2.6s` pulse / `900ms` exit | X |
| 12 | Autoplay video | Page load | Not present in build (0 `<video>` tags) | — | X |
| 13 | Carousel | Page load | Not present in build | — | X |

## Responsive

- Desktop target: `1440px` – `1919×998` with sticky `100vh` split-stage rounds (`min-height: 190vh` or responsive equivalent) and equal container edges.
- Tablet (`<= 1240px` / `<= 860px`) & Mobile (`<= 52rem` / `390px`): Top nav collapses cleanly into a responsive drawer/menu button, `.round` stacks scene visual and `.round__copy` cleanly without horizontal overflow, and form/category grids adapt to single-column / 2-column layouts.

## What Does Not Exist

- No pricing tiers, currency symbols, or monetary figures anywhere in the build.
- No separate `/pricing`, `/about`, `/blog`, `/contact`, or `/careers` pages (all five map to the custom black 404 template).
- No autoplay `<video>` elements, no image carousels, and no cookie consent banners.
- No login, checkout, or payment flow.

## Terminal Inspection — Measured CSS Values

- **Measured Asset Stats:** Homepage `33,855 bytes`, single stylesheet `16,649 chars`.
- **Fonts:** `--display: 'Barlow Condensed'`, `--body: 'Inter'`.
- **Tokens & Palette:** `--ink: #080808`, `--flame: #ff6a00`, `#ffc000`, `#f5c518`, `#cc5500`, green `#2cc55c`, red `#ef5350`, `#241203`.
- **Key Elements & Layout:**
  - `.preloader`: fixed, `z-index: 100`, background `var(--ink)`, transition `opacity .9s`.
  - `.progress`: left-edge vertical bar, `span` `height` transition `.15s linear`.
  - `h1.round__headline`: `clamp(3.25rem, 9.5vw, 9.5rem)`, `Barlow Condensed` `700`, `line-height: .86`.
  - `.round`: `height: 190vh`, `.round__inner`: `position: sticky`, `height: 100vh`, content `max-width: min(46rem, 62vw)`.
  - Breakpoints: `max-width: 1240px`, `max-width: 860px`, `52rem`.
  - Accessibility: `@media (prefers-reduced-motion: reduce)` rules present.
  - Border radii: `1px`, `2px`, `1rem`, `50%`.
- **Measured Animation Timings:**
  - `preloader-pulse`: `2.6s var(--ease)` (`cubic-bezier(.22,1,.36,1)`) `infinite`
  - Preloader exit: `0.9s cubic-bezier(.22,1,.36,1)` (`opacity`/`visibility`)
  - `scrollhint-wheel`: `1.9s cubic-bezier(.22,1,.36,1)` `infinite`
  - Round copy fade-in (`.round__copy`): `0.7s cubic-bezier(.22,1,.36,1)` (`opacity` + `transform`)
  - Progress bar (`.progress span`): `0.15s linear` (`height`)
  - Detail panel (`.panel`): `0.5s cubic-bezier(.22,1,.36,1)` (`opacity`/`visibility`)
  - General transitions: `0.3–0.9s cubic-bezier(.22,1,.36,1)`

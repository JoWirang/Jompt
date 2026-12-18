# ClearLedger North — SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer with deep experience in UI design, interaction design, visual hierarchy, design systems, responsive web design and accessibility. You rebuild existing websites faithfully; you do not redesign them.

## Goal
Rebuild the ClearLedger North website (https://clearledgernorth.example) — a realtime sync infrastructure platform for collaborative apps and AI agents (presence, storage/CRDT sync, comments, notifications, AI copilots) — so that it matches the live site 1:1 in look, copy, numbers, colours, layout, components, motion and behaviour. Deliver one self-contained `index.html` with three hash views: `#/` (homepage), `#/pricing` and `#/about`. Observation dates: Phase 1 text/DOM fetch 22 Nov 2026; Phase 0 browser pass 22 Nov 2026, 21:20–21:26 (UTC+7). The curated gallery entry dates from a January 2026 crawl; this replica follows the live site as of 22 Nov 2026. All hex values and font names are third-party reported (Emblema Notes, Referio, Nov 2026), not published by ClearLedger North and not measured visually. This replica is for study and design reference only.

## Rules
- Copy text verbatim. Do not paraphrase, shorten, re-case or re-punctuate. "Build realtime features in days—not months. Storage, presence, comments, and AI Agents powered by the only platform built for agents and humans to share state." stays exactly so. "ClearLedger North is a game-changing developer tool. It abstracts away realtime infrastructure we never want to think about." stays exactly so.
- Do not fix spelling or hyphenation. No typos were recorded, but change nothing that was recorded.
- Do not change numbers, prices or dates. "Pro $30/mo ($25/mo billed yearly)" must not become "$25/mo". "Sync $0.002 per minute" must not become "$0.002/min". "Up to $5,000 of credits" must not become "$5000".
- Add nothing: no extra sections, pages, copy, buttons, forms, popups, cookie banners, newsletters, badges, eyebrow labels, marquees, arrow icons or other decoration not in this specification. In particular: no free-plan watermark footnote next to "Get started"; no "you only pay for what you use" pricing line under the closing; no CTA button in the hero or closing (presence and label not recorded); no SOC 2 / HIPAA badges in pillar 4; no company names in the logo strip. All of those came from older audit recommendations or invention, not from the live site.
- Do not change the interaction model. The live multiplayer demo is a scripted simulation that cannot be reproduced from a static file — show it as a static composition (canvas + example cursors + avatar stack) with only the light motion listed in §8A, and record the limitation.
- Do not change the page architecture: homepage + /pricing + /about stay separate views. Do not build Products, Solutions, Resources or Changelog pages, whose content was not recorded.
- Do not move elements. The position of the Theo Nash quote was not recorded; placing it after the pillars is a synthesis, not an observation.
- Do not change font weight. Headlines are weight 500 (third-party reported) — never extra-bold.
- No scramble or glitch text was recorded; do not add any.
- Replace every original photo, product screenshot and customer logo with a rebuilt UI mockup or neutral stand-in of the same composition, and record it as a difference in the verification report.
- Do not beautify or "improve" the design. Do not lighten the muted text for WCAG — that was an old audit recommendation, not the live site.
- Where a detail is uncertain, choose the version closest to the live site, invent nothing, and list it under the open questions in "What Does Not Exist".

---

# Replica Specification

## §1 Identity
ClearLedger North — https://clearledgernorth.example — SaaS landing page for realtime/sync infrastructure: presence, storage/CRDT sync, comments, notifications, AI copilots. Reported to be built with NextFrame + Tailstyle and hosted on Hostcel (per Tole's notes). Observation: Phase 1 (Tole) 22 Nov 2026 text/DOM fetch — only 29 lines, the page is heavily JavaScript-rendered — plus the Phase 0 browser pass on the same day.

## §2 Site Map
Multi-page site, rebuilt as hash views.
- Header nav: Products, Solutions, Resources, Pricing (`#/pricing`), Changelog, Company; right side "Sign in" / "Get started" (both lead to the gated app — not entered, not built). Dropdown contents for Products / Solutions / Resources / Company were not recorded; links use `#` with an explanatory comment.
- Footer (three columns): PRODUCTS (ClearLedger North Sync, Comments, Notifications, Presence, Text Editor, AI Copilot, Storage), RESOURCES (Documentation, Examples, Tutorials, Changelog, Blog, Community, Status), COMPANY (About, Careers, Contact, Press, Legal, Privacy, Terms, Security). Only About → `#/about` is known; all other footer URLs were not recorded.
- No copyright row or social links were recorded — do not create them.
- Static content plus a scripted multiplayer demo on the homepage. English only. Black/dark theme; no light/dark toggle.

## §3 Colour Palette (third-party reported, not observed values)
- Canvas: absolute black `#000000` (~88.5% of the painted area).
- Text: `#ffffff`; muted `#918d8d`; secondary grey `#b7b4b4`; lowest-priority `#635f5f`.
- Panels: `#161616`, `#1e1e1e`, `#272626`, `#2e2e2e`; warm near-black `#100f0f`; blue-graphite stage `#21222b`.
- Hairlines: `rgba(253,252,252,0.12–0.16)`.
- Accent mint `#6cefce` — ONLY for the status line and its 6px dot, never a button fill.
- Showcase interiors: warm cream `#f6ece2`, pale blue `#f9fbfd`.
- Syntax: strings seafoam `#70e1c8`, keywords lavender `#9f8dfc`.

## §4 Typography
One compact neo-grotesque family across the site. Third-party reported: Alpine Grotesk — display ~60–64px, weight 500, line-height 1.1, tracking −0.02em; section titles ~32px, weight 500; body ~16px, weight 400, line-height 1.375; small text 14px; nav 14px weight 500. Code: Codeline Mono ~14px. One family, two weights (400/500) — medium, never bold. In the build use generic stacks (system sans-serif; system monospace).

## §5 Layout
Centred single column, container ~1280px (third-party DOM extraction), generous vertical rhythm. Demo panels and bento compartments are charcoal with 1px graphite outlines; inside them sit light interface showcases on cream or pale-blue backing — the only light surfaces on the page.

## §6 Section Order
Homepage (top to bottom): Header → Hero (headline + subhead + multiplayer demo) → Trust bar → Tile carousel → Pillar 1 (Realtime infrastructure for collaborative AI) → Pillar 2 (Build engaging agentic apps) → Pillar 3 (First-class developer experience) → Pillar 4 (A platform you can trust at scale) → Quote (Theo Nash — position synthesised, not verified) → Pricing teaser (placeholder) → Closing → Footer.
`#/pricing`: Header → H1 "Pricing" + "Start free. Upgrade as you scale." → four plans → Footer.
`#/about`: Header → H1 "About" + "ClearLedger North helps teams build collaborative products." → placeholder → Footer.

## §7 Sections (verbatim copy)
### Header
Left: ClearLedger North wordmark. Centre: Products, Solutions, Resources, Pricing, Changelog, Company. Right: "Sign in" + white button "Get started". Conflict: Tole's DOM extraction reported "Get started for free"; the Phase 0 live browser pass recorded "Get started". Build follows Phase 0. Dropdown contents not recorded — do not invent.

### Hero
- Headline: "Unlock the secret sauce behind world-class products. In just a few lines of code."
- Subhead: "Build realtime features in days—not months. Storage, presence, comments, and AI Agents powered by the only platform built for agents and humans to share state."
- Hero buttons: presence not recorded — do not add. The pilot observed an "Install with AI" button inside the demo only (see §8A row 12); build it as part of the demo mockup.
- Multiplayer demo: collaborative canvas + cursors + avatar stack, shown statically. Mint status line with a 6px dot; the label "Live — in sync" comes from an old-format generation prompt, not verbatim observation — show it with a placeholder marker.
- Behind the demo: a grey 3D scene (two metallic arrow shapes with a green glow, rippling rings) observed by the pilot — rebuild as a flat CSS stand-in.

### Trust bar
Label: "Trusted by leading engineering, product, and design teams". Logo strip: company names not recorded — neutral placeholders with a marker.

### Tile carousel
Region headed by the hero hook with 10 tiles: Annotations, Inbox, AI agents, Co-editing, Multiplayer, Comments, 3D tools, Whiteboard, Spreadsheets, Creative tools, AI companion (11 labels recorded for 10 tiles — keep all labels). Scroll-linked horizontal shift (§8A row 14).

### Pillar 1 — Realtime infrastructure for collaborative AI
"When people and AI agents work on the same data, concurrency becomes the problem. ClearLedger North keeps everything in sync so updates stay consistent." A code sample is reported — its lines were not recorded (placeholder, do not invent).

### Pillar 2 — Build engaging agentic apps
"Combine realtime data syncing with comments and notifications to build agentic experiences users want to return to." A comment thread + notification feed demo panel is reported — its contents were not recorded (placeholder). The pilot also observed the heading "Magic happens when humans and AI collaborate" with "Human" and "AI" cursors above it.

### Pillar 3 — First-class developer experience
"Every API is carefully crafted to provide the best developer experience. Avoid hiring and ship faster with our React pre-built components and SDKs." SDK/API cards: Presence, Storage, Comments, Notifications, AI Copilots — names only, descriptions not recorded. A "Live cursors" demo with simulated cursors "Pierre" (yellow, left panel) and "Stacy" (blue, right panel).

### Pillar 4 — A platform you can trust at scale
"Behind every ClearLedger North feature is a battle-tested platform built for scale, reliability, and security—trusted by teams shipping to millions of users." Reliability badges/figures are unverified — do not build.

### Quote
"ClearLedger North is a game-changing developer tool. It abstracts away realtime infrastructure we never want to think about." — Theo Nash, Co-founder & CTO at Pattern Forge. With "Previous" / "Next" buttons (transition not tested). Position on the page not recorded.

### Pricing teaser (homepage)
Reported to exist; copy, prices and position not recorded (placeholder).

### Closing
"Turn your product into the space where people and AI collaborate". Closing button not recorded — do not add.

### Pricing view
H1 "Pricing". First paragraph "Start free. Upgrade as you scale."
- Free — $0/mo — permanently free, watermark visible.
- Pro — $30/mo ($25/mo billed yearly) — with $30 of credits, watermark removed.
- Team — $600/mo ($500/mo billed yearly) — with up to $5,000 of credits, SSO, extended version history.
- Enterprise — custom — volume discounts, multi-region hosting, custom terms.
Every plan includes the full platform: Sync, Comments, Notifications, dashboard, SDKs and APIs.
Metered rates: Sync $0.002 per minute, storage $1 per 1M updates, $0.15 per GB.
Plan order, per-plan button labels and other explanatory copy were not recorded.

### About view
H1 "About". First paragraph "ClearLedger North helps teams build collaborative products." Everything after it was not recorded (placeholder).

### Footer
Three columns PRODUCTS, RESOURCES, COMPANY with the link labels from §2. No copyright row, no social links.

## §8 Components & Interactions
- Buttons: white fill with black text ("Get started"); ghost/outline secondary with a translucent-white border (reported).
- Demo panels / bento: charcoal, 1px graphite outline, light showcase interior (cream / pale blue).
- Status line: mint line + 6px dot — status only.
- Code blocks: dark, monospace, seafoam strings, lavender keywords.
- Presence avatars / live cursors: avatar stack + coloured cursors with name tags. Names observed live: Chris, Steven, Pierre, Stacy.
- Systematic empty/loading/error/hover states, filtering, sorting, search and pagination were not recorded on the public landing page.

## §8A Motion Table
Documented: 7 motions. Not yet observed: 11 motions/elements.

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Live cursor drift in demo panel | mouse | Coloured cursors with name tags drift slowly in the demo (generic claim; the actual observed behaviour is the scripted simulation in rows 12 and 17) | not recorded | NOT verified (source: Tole's notes / old generation prompt — claim, not fact) |
| 2 | Avatar stack pulse when a user joins | auto | Avatar stack pulses softly when a user joins | not recorded | NOT verified (claim) |
| 3 | Mint status dot pulse | auto | 6px mint dot pulses softly | not recorded | NOT verified (claim) |
| 4 | Code sample line-by-line reveal on scroll | scroll | Code appears line by line | not recorded | NOT verified (claim) |
| 5 | Section fade-and-rise on scroll | scroll | Sections fade and rise (what was observed is the word-by-word grey→white reveal in row 15) | not recorded | NOT verified (claim) |
| 6 | Soft glow behind demo panel | load | Static soft glow, not motion | not recorded | NOT verified (claim) |
| 7 | Subtle button hover | hover | Buttons change subtly on hover; detail not recorded | not recorded | NOT verified (claim) |
| 8 | Interactive live multiplayer demo | mouse | Collaborative canvas; the pilot observed a scripted simulation, not real users: "Chris" (purple) / "Steven" (green) type in the headline, an "AI agent" cursor clicks "Install with AI"; real-time sync cannot be reproduced 1:1 | not recorded | Verified (Phase 0; clarified by pilot 22 Nov 2026 — simulation, not real live) |
| 9 | Transparent top-fixed header | scroll | Header claimed to be fixed and transparent at the top (DOM extraction) | not recorded | NOT verified (claim) |
| 10 | Video/audio/map/3D elements | auto | Old claim: none on the homepage — REFUTED for 3D: a grey 3D scene (two metallic arrow shapes with green glow, rippling rings) sits behind the hero demo; video/audio/map still not observed | not recorded | Refuted for 3D by pilot 22 Nov 2026 |
| 11 | Loader / preloader | load | Unknown; the pilot recorded no loader — only the hero blur sharpening (row 13) | not recorded | NOT YET OBSERVED — reload and watch the first frame |
| 12 | Hero multiplayer simulation (signature) | load, automatic loop | Cursors "Chris" (purple) and "Steven" (green) type in the headline ("mul|apps", then "ag|apps" — caret mid-word, text typed/deleted); "AI agent" (purple) cursor moves to "Install with AI" and clicks it; user count flips 2–4 ("2 users connected" → "4 users connected", "● 4" bottom centre); grey 3D scene shifts slowly | not recorded | Verified (pilot animation inspection 22 Nov 2026, §3.1) |
| 13 | Hero demo blur-to-focus on load | load | The grey 3D demo area is heavily blurred on first paint, then sharpens as the simulated cursors appear | ~5 s / not recorded | Verified (pilot §3.2, ~5 s from stills) |
| 14 | Scroll-linked horizontal tile carousel | scroll | The "Unlock the secret sauce…" region (tiles Annotations … AI companion) shifts ~400 px left per 0.7 viewport of vertical scroll; no auto-scroll when idle for 5 s | not recorded | Verified (pilot §3.3) |
| 15 | Word-by-word heading reveal on scroll | scroll | Large headings light up word by word from grey to white on entering the viewport ("concurrency becomes the problem", "updates stay consistent"; "Magic happens when humans and AI collaborate"; "the best developer experience") | not recorded | Verified (pilot §3.4) |
| 16 | "Human" / "AI" cursors above heading | scroll to "Magic happens…" | Grey "Human" cursor and white "AI" cursor sit above the heading; their positions change with scroll position | not recorded | Verified (pilot §3.5) |
| 17 | Live cursors demo (simulated presence) | mouse over demo panel | Simulated cursors roam between two panels ("Pierre" yellow left, "Stacy" blue right); the observer's own pointer does NOT appear as a named presence cursor | not recorded | Verified (pilot §3.6) |
| 18 | Testimonial carousel | click Previous / Next | "Previous"/"Next" buttons exist (Theo Nash quote); transition not tested | not recorded | NOT YET OBSERVED — click and watch the transition |

Note: DevTools could not be opened in the cloud browser during the 22 Nov 2026 pilot, so all keyframes, durations and easings are "not recorded" except the ~5 s sharpening in row 13. Live cursor names are Chris, Steven, Pierre, Stacy — not the Alex/Maya/Sam placeholders of the earlier replica.

## Responsive
Observed on DESKTOP only. Tablet and mobile layouts are NOT verified — do not guess them from desktop. Third-party note (unverified): the page reflows at 390px. The build may stack columns below ~900px as a neutral fallback, recorded as unverified.

## What Does Not Exist
- No video, audio, map or embeds on the homepage (the only 3D is the hero background scene, §8A row 10); no language switcher; no site-wide light/dark toggle; no form, search field, cart, checkout, popup, modal, cookie banner, newsletter or media player on the public landing pages. The gated app is not built. No free-plan watermark footnote and no pricing framing line under the closing.
- Open questions: heading level of the hero hook; "Get started for free" vs "Get started"; hero/closing buttons; dropdown contents and nav URLs other than Pricing; logo strip names; code lines (pillar 1), comment/notification contents (pillar 2), SDK card descriptions (pillar 3); reliability badges (pillar 4, unverified); quote position; homepage pricing teaser; the "Live — in sync" label; plan order and button labels on Pricing; About content after the first paragraph; footer URLs; header scroll behaviour; loader; page title tag; tablet/mobile layout. All hex values and font names are third-party reported.

## Build
Build only from this specification; do not revisit the live site to add extras.
- One self-contained `index.html` with inline CSS and JS, no external resources, no web fonts (generic font stacks), no `<video>`/`<audio>`.
- Hash routing: `#/` homepage, `#/pricing`, `#/about`. Products, Solutions, Resources, Changelog and Company child pages other than About are not built; their links use `#`. Sign-in/sign-up pages are not built.
- Rebuild copyrighted screenshots and logos as UI mockups and neutral placeholders; record this as a difference.
- Honour `prefers-reduced-motion`: disable the simulation loop, the blur-to-focus, the word reveal and the carousel shift.

## Verify
Open the replica and the live site side by side and scroll both from top to bottom, section by section and view by view. Write a difference report with columns: No. | Page | Section | On the live site | In the replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage to likeness: (1) wrong architecture, typography and line breaks, wrong interaction model; (2) missing elements and invented elements to remove; (3) paraphrased copy, "fixed" typos, changed numbers; (4) small details: spacing, punctuation, date position, link styling, overused accent colour.

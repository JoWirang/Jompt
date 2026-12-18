# Lumen Craft 99 — Open-Source AGI Foundation (1:1 Replica Prompt)

## Role
You are a senior front-end developer and motion designer who rebuilds editorial, research-foundation sites: a very tall black hero, off-white reading sections, a slate-blue contact band, small capital labels and bracketed "[ + ]" text buttons.

## Goal
Build a 1:1 replica of Lumen Craft 99, a fictional non-profit foundation for open-source artificial general intelligence. One `index.html` with hash views for the observed pages: Home (`#/`), About (`#/about`), Contact Us (`#/contact`) and one shared 404 view used for `#/pricing`, `#/blog` and `#/careers`. Tab titles: "Lumen Craft 99 | Open-Source AGI", "About | Lumen Craft 99", "Contact Us | Lumen Craft 99", "404 - Page not found". English copy verbatim, including truncated lines.

## Rules
- Copy text verbatim; keep capitals, punctuation and the truncated endings ("governan", "artificial", "AGI ", "and the", "survive", "developers,"). Add a small "not verified" note where text was cut. Do not invent the missing words.
- Do not add sections, pages, prices, statistics, a cookie banner, pop-ups, newsletter forms, a copyright line or contact details. None exist on the source.
- Palette (from the source tokens, approximate): white `#f9f8f6`, black-blue `#04041b` (hero), black `#2a281f` (ink), black-blue `#222a30`, slate blue `#718698` (contact band, contact form), gold `#98926f`.
- Type: one neo-grotesk sans for everything, plus a monospace for code, loader text and small capital labels. Generic stacks only (`system-ui, sans-serif` and `ui-monospace, monospace`). H1 4rem desktop, 2.2rem mobile.
- Layout values: radius mostly 24 px, then 100 px (pills), 8 px; grids of 1 / 2 / 3 / 6 columns; breakpoints 991 / 767 / 479 px.
- Transitions from CSS: transform 0.2–0.3 s, opacity 0.2 s, all 0.3 s (ease); nav width / max-width 300 ms cubic-bezier(0.42, 0, 0.58, 1). Every other motion duration was not measured; pick calm values and do not claim them as measured.
- Videos, the particle canvas and photos become labelled CSS panels or CSS-drawn dot figures. No `<video>` tag, no external images, no external fonts.
- Honour `prefers-reduced-motion` (skip the loader, stop warps and fades).

---

# Replica Specification

## §1 Identity
Lumen Craft 99, a non-profit, open-source AGI research foundation. Language: English. Observed on desktop at 1919×998. The only money figures are the news headline "$42 Million" and the footer link "$42M BUILDER FOUNDATION GRANT"; neither is a product price.

## §2 Site Map
Home `/` loaded. About `/about` loaded. Contact `/contact` loaded. `/pricing`, `/blog` and `/careers` all returned the same plain white 404 page with no header, navigation or footer. Where the footer links ABOUT, CAREERS and CONTACT point was not verified (they were not clicked).

## §3 Header (Home, About, Contact)
Fixed header that stays visible throughout scroll and changes colour with the section behind it: white logo and text over the black hero and the slate band, dark over light sections. It never hides on scroll direction. Left: logo mark "SF" in a circle. Right: three menu labels with a down chevron — "FOUNDATION", "BUILD", "RESOURCES" — then a pill button "Apply for Grant". The menus were not opened: show the labels and, on click, a small panel that says the menu contents were not verified.

## §4 Loader (first load only)
A mostly black screen with faint, scrambled code-like text in the centre, including the fragments `#{{#|▷—_}: ?} thought == "open AGI":` and `/*turn "∞ (machine's dream ∩ human's dream)" ={ta =collect_from_contributors(thought) _{turn synthesize([dream(fragment) for fragment in data])`. While it runs, the hero eyebrow reads as glitch fragments such as "BU—+*{" and "FU—]—". No progress bar, percentage or spinner. After roughly five seconds the hero is fully visible. Duration was not measured; fade the overlay out.

## §5 Home — sections in order
1. Hero, black, very tall (heading still visible after one full screen of scroll). Eyebrow in two small capital lines "BUILDING THE OPEN-SOURCE / FUTURE OF INTELLIGENCE". H1 "We empower the development of open-source artificial intelligence that is aligned with humanity and never controlled by a single entity". Bottom-left H2 "A neutral, transparent steward of the open AGI ecosystem, with a mandate spanning research, governan" (cut). Bottom-right label "OUR MISSION" with link "LEARN MORE [ + ]". Small capital text on the right: "WHERE AI LEARNS TO FEEL, AND YOU SHAPE WHAT IT BECOMES" and below it "UNITING BUILDERS, RESEARCHERS, AND COMMUNITIES TO EMPOWER THE DEVELOPMENT OF OPEN-SOURCE AGI".
2. Off-white. H2 "Where AI learns to feel, and you shape what it becomes". Three large capital lines "OPEN SOURCE." / "OPEN SENSES." / "OPEN FUTURE.". H2 "We are a growing collective of researchers, engineers, thinkers exploring the frontier of artificial" (cut). Link "JOIN US [ + ]". Photo panel: person in a white outfit running through a field of tall grass or wildflowers at sunset. Role list in capitals: RESEARCHERS, BUILDERS, CEOS, FOUNDERS, COMMUNITY BUILDERS, ENGINEERS. An abstract dot/particle figure starts small at the bottom right and grows towards the centre while scrolling; do not name what it depicts.
3. Code section, off-white, with a large faint "SF" watermark at the bottom right. A full Python code block shown as text (see §6), fading in as it enters the viewport. Small scrambled text runs along the left edge, e.g. "OPEN SOURCE. OPEN SENSE\( OP?-.[+>=".
4. Contact band, slate blue. H2 "Contact us to talk about how we can shape the Lumen Craft 99 together". Link "CONTACT US [ + ]". Capital text on the right "Lumen Craft 99 GROWS WITH" / "EVERY INTERACTION". The dot figure returns much larger and centred, white dots on slate, with a row of white dots along the bottom edge.
5. Open AGI Summit, full-bleed photo panel of a person in white standing on a mountain ridge under a pale sky. H2 "Open AGI Summit". Capital sub-line "A SPACE FOR BUILDERS, FOUNDERS, AND RESEARCHERS TO DISCUSS THE FUTURE OF OPEN-SOURCE AI". Link "LEARN MORE [ + ]". Date "02.19.2026". Intro "Bringing together researchers, developers, and communities united by the shared conviction that AGI " (cut). Mid-scroll the photo warps (ridge bends, edges stretch), then straightens back to a normal rectangle.
6. News, off-white. H2 "Research releases, announcements, and milestones from Lumen Craft 99". Link "SEE ALL THE ARTICLES [ + ]". Eight articles, each with a "//" marker, date, short excerpt and "READ MORE [ + ]":
   1. "This Week In OS AI Field Notes: 20 November 2026" — 20 NOVEMBER 2026 — "New open models, agent tools, AI policy, podcasts, and the latest from Lumen Craft 99."
   2. "Julia Bellamy joins Lumen Craft 99 as VP of Product" — 10 NOVEMBER 2026 — "Former Firefly Labs VP Julia Bellamy joins Lumen Craft 99 to lead open-source AI product development."
   3. "This Week In OS AI Field Notes: 6 November 2026" — 6 NOVEMBER 2026 — "Kiwi K3.1 Pro, new agent tools, AI policy, EvolveKit v2, and upcoming Open AGI events."
   4. "This Week In OS AI Field Notes: 23 October 2026" — 23 OCTOBER 2026 — "This week's open-source AI updates: new models, agent tools, policy and security, podcasts, and the" (cut).
   5. "Can we verify where an AI model came from? Introducing Fingerprinting Leaderboard" — 14 OCTOBER 2026 — "An open benchmark for comparing how reliably model-fingerprinting methods verify provenance, survive" (cut).
   6. "This Week In OS AI Field Notes: 9 October 2026" — 9 OCTOBER 2026 — same cut excerpt as item 4.
   7. "This Week In OS AI Field Notes: 25 September 2026" — 25 SEPTEMBER 2026 — same cut excerpt as item 4.
   8. "Lumen Craft 99 Commits $42 Million to Advance Open Source AGI" — no date shown — "One of the largest commitments dedicated exclusively to open-source AGI, supporting the developers," (cut).
7. Footer (§9), the last section.

## §6 Code block (render as monospace text, verbatim)
Use the full Python listing from the specification file: imports from `pyflow` and `orbit_flow`, a `get_weather` tool, an Executor on `emberhost/models/kiwi-k2-instruct-0905`, an Atomizer on `relayhub/findr/gemstone-2.5-flash`, a Planner, Aggregator and Verifier on `relayhub/northlab/nova-4o-mini`, the `run_pipeline` function, and the final line `print(run_pipeline("Plan a weekend in Barcelona and include a packing list."))`.

## §7 About
Same header and footer. H1 "About". Three values with capital sub-lines: "Openness" — "INTELLIGENCE SHOULD BE / SHARED, NOT OWNED."; "Alignment" — "AGI MUST BE GUIDED BY HUMANITY'S INTERESTS"; "Collaboration" — "PROGRESS THROUGH SHARED WORK, / NOT CLOSED COMPETITION.". Intro "Lumen Craft 99 is a non-profit organization committed to building open-source AGI, independent of single-entity control." Hero photo panel: the same runner, with a strong radial streak / tunnel blur. "WHO WE EXIST FOR?" rows: "Researchers seeking scientific freedom and credibility.", "Engineers who want to build AGI infrastructure in the open.", "Artists and thinkers exploring consciousness, intelligence, and human–machine co-creation.", "Universities, labs, and independent collectives that believe knowledge should not be gatekept." Rows fade to different opacities while scrolling. "OUR BELIEFS": "We believe intelligence should be shared, not owned", "We believe AGI must be built in daylight, not behind closed doors", "We believe that open science, debate, and doubt create safer intelligence than secrecy". H2 "We are Lumen Craft 99" with "WORK WITH US [ + ]". Anything further down was not verified.

## §8 Contact Us
Same header and footer. H1 "Contact Us", link "TAKE ME BACK [ ]", text "Lumen Craft 99 GROWS WITH EVERY INTERACTION". Form titled "Contact Form" on a slate-blue background fading to light grey downwards. Fields in order: Name, Country, Email, Wireline Handle, Message — minimal bracket-style "[ ]" outlines; only Message shows a placeholder, "Your message here". Button "SUBMIT [ + ]" at the bottom left. The form was never sent: make it non-functional and say so.

## §9 Footer (Home, About, Contact)
Off-white. Columns left to right: FOUNDATION — ABOUT, CAREERS, EVENTS, Lumen Craft 99 LABS; BUILD — FINGERPRINTING LEADERBOARD, $42M BUILDER FOUNDATION GRANT; RESOURCES — NEWS, RESEARCH/PUBLICATIONS; APPLY FOR GRANT (own column); CONTACT, PRIVACY, TERMS (own column); CHIRP, LINKEDUP, VIEWTUBE, CHATHALL. Bottom left: large "SF" circle logo followed by "Lumen Craft 99" in large letters, with a collapsed language button "EN" ("Language: EN"). Bottom right tagline "WHERE AI LEARNS TO FEEL," / "AND YOU SHAPE WHAT IT BECOMES." No contact details, no copyright line, no newsletter.

## §10 404 (pricing, blog, careers)
Plain white page with no header, navigation or footer: small "404" at the top left, heading "Page not found", text "The page you are looking for doesn't exist or has been moved." Nothing else.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Scrambled-code loader fades to the hero | First load | Black screen, faint glitch code, hero after a pause | Not timed | Verified |
| 2 | Code block fades in | Scroll | Code appears as it enters the viewport | Not timed | Verified |
| 3 | Dot figure changes size and position | Scroll | Small at bottom right of section 2, large and centred in the contact band | Not timed | Verified |
| 4 | Summit photo warps then straightens | Scroll | Ridge bends and edges stretch mid-scroll, then the photo is a normal rectangle | Not timed | Verified |
| 5 | About rows fade to different opacities | Scroll | "Researchers…" and "Engineers…" rows at different opacities | Not timed | Verified |
| 6 | News heading blurred / ghosted | Scroll | Seen once; cause unknown | Not verified | Not verified |
| 7 | FOUNDATION / BUILD / RESOURCES dropdowns | Click | Contents not seen | Not verified | Not verified |
| 8 | Carousel / slider | — | None | — | Does not exist |
| 9 | Autoplay video | — | None visible in the browser (raw HTML holds video tags; not replicated) | — | Does not exist |
| 10 | Cookie dialog | — | None on any page | — | Does not exist |

## Responsive
Breakpoints 991 / 767 / 479 px. Header labels collapse behind a menu button under 991 px; H1 drops to 2.2rem; footer columns go to two, then one; article list and role list go to one column.

## What Does Not Exist
Pricing, statistics or counters, carousels, autoplay video, cookie banner, pop-ups, chat widget, newsletter form, copyright line, footer contact details, header hiding on scroll.

## Build
A single self-contained `index.html` with inline CSS and JS, hash routing for `#/`, `#/about`, `#/contact`, `#/pricing`, `#/blog`, `#/careers` (the last three share the 404 view, which hides header and footer). CSS placeholders for every photo and video, a CSS/JS dot figure for the particle canvas, scroll-linked transforms for the warp and fades, and a once-per-visit loader overlay.

## Verify
Every listed text appears verbatim; truncated lines carry a "not verified" note; the header changes colour over dark sections; the loader shows once and fades; the 404 view has no header or footer; no external URLs, fonts, images or video tags; reduced-motion users see no loader or warps.

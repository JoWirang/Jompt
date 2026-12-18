# Sable & Co Group — Product Engineer Portfolio, Scroll Film (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds one-page, scroll-driven portfolio "films": near-black canvas, huge rounded pale headings that blur and slide between chapters, a field of glowing glass spheres and a vertical scroll-spy rail.

## Goal
Build a 1:1 replica of the Sable & Co Group portfolio, the one-page site of a fictional product engineer. One `index.html`: a long single page that scrolls like a film through four chapters (Noise, Core, Whole, Live), selected-work plates, recognition, a "how this page is made" panel and contact. There is no internal second page. English copy verbatim.

## Rules
- Copy text verbatim, including the typo "Nortwhave" in the first recognition entry and the email split over two lines ("studio.sable" / "@sablecogroup.example").
- PL03, PL05, "More work" and "Experience" were never legible in the source: do not write copy for them (rail links may exist; their sections stay out).
- Text inside plate images is rendered as image-placeholder text. The PL04 image text is cut off ("UKRAINE'S", "KRAIOVE") — keep it cut.
- Live counters are built as static values as observed: RUNTIME DEPENDENCIES 0, FRAME RATE 1, GLASS SPHERES SIMULATED 1050, TRANSFER 383 KB.
- "COPY EMAIL", "LINKEDIN" and the "ROLE · RESULT · STACK +" disclosures were not activated in the source; build them as static labels/links.
- Colours (`:root`): `--bg:#070707`, `--ink:#ecebe6`, `--ink1:#c6c5c0`, `--ink2:#c3cbd6`, `--ink3:#a6b0be`, `--line:#1c1c1b`, `--cold:#bcd8ff`. Hero glow pink `#ff4f86` (radial glow only); nav hover text gradient `#ffc6a0 → #c6adff 45% → #a4deff`; other accents `#1e8f78`, `#f3b23c`.
- Type: a rounded grotesk for headings (H1 weight 500, `clamp(72px,10.5vw,176px)`, line-height .85; closing H1 weight 300, `clamp(56px,6.4vw,104px)`/.94), a mono for small uppercase labels, a soft serif accent. Generic font stacks only.
- Grid: 12 columns, `--g:24px` gap and side padding; sections `padding-top:150px`. Layout uses `clamp()`/vw — no media queries in the source.
- Radii: 2px, 50%, 24px, 999px.
- No cookie notice on the homepage; no loader.

---

# Replica Specification

## §1 Identity
- Name: Sable & Co Group — https://sablecogroup.example
- Type: one long page, scroll-driven film with a WebGL glass-sphere field. Language: English. No login, no age gate.

## §2 Fixed chrome
- Top left: "Sable & Co Group" (page heading).
- Top right: vertical section rail, always visible: "01 Noise", "02 Core", "03 Whole", "04 Live", "About", "Work", "Price of Principle", "Orbit OS", "Knight Hopper", "Kraiove", "This site", "More work", "Recognition", "Experience", "Contact". The active item is bright with a cold-blue indicator line (width 28px, glow `0 0 8px var(--cold)`); hovering an item shows the warm-to-cold gradient text.
- Background: a field of glass spheres with a bright glow in the centre, drifting behind all content.

## §3 Hero — 01 Noise
Heading "Starting in the noise"; label "01 NOISE"; intro "I am Sable & Co Group, a product engineer. Every product starts as a hundred loose thoughts; for fifteen years I have turned them into things people use."; line "NORTHWAVE CAMPAIGN · ORBIT OS · CORVEX · VAULTCOIN"; cue "SCROLL".

## §4 About
"ABOUT"; "What I do"; "For fifteen years I have built products for screens and software that quietly runs behind them. My work is design-led and engineering-deep: I design, build and ship products end to end."; "For each product, a hundred decisions become one clear story — design, interaction, performance, release."; principles "Own the whole product", "Keep it light", "Design in systems", "Make it last", "Ship what matters"; "SELECTED WORK"; "05 PLATES · 05 MORE BELOW".

## §5 02 Core
"Finding the core"; "02 CORE"; "One person for every layer of the product: design, interaction, front end, back end, apps."; "Own it end to end. Concept, architecture, release."; "Keep it fast. Performance is part of the feature."; "One room. Design, product and engineering agree before the code."; "TYPESCRIPT · REACT · REACT NATIVE · NEXT.JS · NODE · GRAPHQL · WEBGL".

## §6 03 Whole
"Making it whole"; "03 WHOLE"; "A working whole first, polish second, on whatever screen it lives: a browser, a TV, a phone."; "Prove it early. Rough MVPs that test the idea."; "Build all of it. Site, API and app from scratch."; "Lead it. React Native lead at VaultCoin, team lead at Clover Labs."; "WEB · TV · IOS · ANDROID".

## §7 04 Live
"Letting it live"; "04 LIVE"; "Shipped, and still changing: a Northwave campaign that won a Web Honor, a TV platform with 18 million users and a crypto app that still ships."; timeline: "Crown Studio 2023–24 A Northwave campaign, Last Round: The Challenge. Web Honor 2024."; "Orbit OS 2025–now A TV launcher where features and experiments ship without a firmware release."; "Corvex 2022–23 Internal tools for traders."; "VaultCoin 2018–20 Led the mobile app for a custodial crypto wallet."; "WEB HONORS · SITE LAURELS · STYLE DESIGN PRIZE · KAF ×2".

## §8 Selected Work plates
- PL01 "Price of Principle" — "A Northwave campaign that asked the internet a question: how much is your integrity worth?"; tags "PRICE OF PRINCIPLE, NORTHWAVE, THE PRICE OF PRINCIPLE"; "ROLE · RESULT · STACK +"; "OPEN THE CASE ↗". Image text: "ON AVERAGE, PEOPLE WOULD LEAVE THEIR DOG'S POOP ON THE SIDEWALK FOR $100"; "EVERYONE HAD A PRICE."; "HOW MUCH WOULD IT TAKE FOR YOU TO DO WHAT YOU SWORE YOU'D NEVER DO?"; "LAST ROUND: THE CHALLENGE". Callouts that fade in as the plate enters view: "DELIVERY — A one-day delivery made of motion, not a static page. Built to be played with, not to be stared at."; "MOTION — Movement on a grid and 1,000+ pieces of debris that scatter, regroup and explode."; "DATA DRIVEN MEDIA — Video and images generated, then cut together automatically from a data model."
- PL02 "ORBIT OS" — "The TV OS that treats new features like websites: experiments, new screens and apps go live without a firmware release."; "ROLE · RESULT · STACK +". Image text: "THE WAY YOU WATCH"; "ORBIT OS"; "AN OPERATING SYSTEM FOR SMART TV THAT HELPS YOU DISCOVER WHAT TO WATCH — YOUR TIME. YOUR CHOICE."; "WATCH A SHORT DEMO"; "NO ADS · NO TRACKING · NO SPAM"; "FREE IN 1 CLICK".
- PL04 "KRAIOVE" — "The story of Ukraine, told with no words at all."; "OPEN THE WEBSITE ↗"; "ROLE · RESULT · STACK +". Image text cut off: "UKRAINE'S", "KRAIOVE".

## §9 Recognition
"RECOGNITION"; "LAST ROUND: THE CHALLENGE"; entries (award · project · client · year · result):
- "Web Honors · People's Voice" — "Last Round: The Challenge" — "Nortwhave · 2024 · Winner"
- "Web Honors · Winner" — "Last Round: The Challenge" — "Northwave · 2024 · Winner"
- "Site Laurels · Site of the Day" — "Last Round: The Challenge" — "Northwave · 2024 · Winner"
- "Style Design Prize · Website of the Day" — "Last Round: The Challenge" — "Northwave · 2024 · Winner"
- "Web Honors · People's Voice" — "VaultCoin · 2020 · Nominee"
- "KAF · Silver" — "Kraiove · 2022 · Winner"
- "KAF · Silver" — "Knight Hopper · 2021 · Winner"
- "FWD · Site of the Day" — "VaultCoin · 2019 · Winner"

## §10 How this page is made
"HOW THIS PAGE IS MADE"; "READ LIVE FROM THE SCENE"; four counters: "RUNTIME DEPENDENCIES 0 Raw WebGL and GLSL, nothing else at runtime."; "FRAME RATE, THIS DEVICE 1 Measured in your browser right now."; "GLASS SPHERES SIMULATED 1050 Schooling and collisions computed every frame."; "TRANSFER 383 KB Everything this visit has downloaded so far. Pictures arrive as you reach them, so it grows."

## §11 Contact
"CONTACT"; email on two lines "studio.sable" / "@sablecogroup.example"; "COPY EMAIL"; "LINKEDIN"; "© 2026"; "THE FILM, AGAIN" (back to top).

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Timing |
|---|---|---|---|---|---|
| 1 | Scroll | Chapter headings + sphere field | Headings blur/scale/slide between sections; field shifts | verified | out: opacity .45s ease-in, filter .45s ease-in, transform .55s cubic-bezier(.5,0,.9,.4), blur(.22em), translateY(-.42em); in: opacity .7s ease-out .28s, filter .9s ease-out .28s, transform 1s cubic-bezier(.16,.8,.2,1) .28s |
| 2 | Load + scroll | Glass spheres | Drift, school and collide around the central glow | verified | not recorded (WebGL config count 1050, speed 1.45 — unitless); stand-in 12s linear infinite alternate drift |
| 3 | Scroll | PL01 callouts | Fade in when the plate enters view | verified | opacity .7s ease-out .95s, transform .8s cubic-bezier(.16,.8,.2,1) .95s |
| 4 | Hover | "OPEN THE CASE" | No visible change (pointer cursor) | unverified | not recorded |
| 5 | Hover | Rail item | Gradient text, cold indicator | unverified | candidate: span opacity/transform .25s |
| 6 | Scroll | Rail | Scroll-spy active item | verified | height .45s cubic-bezier(.2,.7,.1,1), color .3s; indicator width/background .3s |

Scroll in the source feels slow and sticky; Home/End keys did not move the page. Do not reproduce the scroll-jacking — use native scroll. All motion stops under `prefers-reduced-motion`.

## Responsive
Only desktop was checked. Keep `clamp()`/vw sizing; on narrow screens hide the rail and stack the 12-column grid to one column.

## What Does Not Exist
PL03, PL05, More work and Experience copy; the external case page reached via "OPEN THE CASE" (an agency work index — documentation only, not built); a homepage cookie notice; working copy-to-clipboard or disclosure panels.

## Build
One self-contained `index.html`: inline CSS and JS, a canvas or CSS sphere field (no libraries), IntersectionObserver scroll-spy and heading transitions with the measured timings, static counters, no external requests, no `<video>`.

## Verify
- Four chapter headings with the measured blur/slide transitions; the rail tracks the active section.
- Plates PL01, PL02, PL04 only; PL01 callouts fade in; PL04 image text cut off.
- Recognition keeps "Nortwhave"; counters read 0 / 1 / 1050 / 383 KB; email split on two lines.

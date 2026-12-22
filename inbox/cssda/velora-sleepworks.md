---
title: Velora Sleepworks
sourceUrl: https://hmgbedtextiel.nl/en/
siteType: Product
author: tole
tags: bedding, manufacturer, b2b, editorial, factory
---

# Velora Sleepworks

## Role

You are a senior front-end developer and interaction designer rebuilding a single marketing homepage for a fictional bedding manufacturer. Work from this specification alone: every name, place, product line, date, figure and sentence below is invented for the build, and the layout, rhythm and motion described here are the contract. Build one polished, self-contained page — no backend, no real catalogue, no checkout.

## Goal

Recreate the feeling of a confident, family-owned factory that sells sleep at industrial scale: warm linen tones, oversized serif headlines, a red thread accent used sparingly, generous whitespace, numbered editorial lists, a scroll-driven history timeline, and slow, silky motion throughout. A trade buyer should understand within one screen that this company develops, manufactures, warehouses and delivers bedding under one roof, and should find a clear route to request a quote.

## Rules

- Fictional content only: the brand is **Velora Sleepworks**, based in the invented town of Aldermere. Never use any real company name, town, person, phone number, registration number or brand outside the sourceUrl header above.
- All contact links use `.example` addresses only, for example `hello@velora-sleepworks.example`. Never link to a real domain.
- Media is represented by clearly labelled placeholder boxes (for example "Placeholder: factory at dusk, wide photograph"). Do not hotlink stock photography and do not invent image URLs.
- Do not build a cookie or consent banner of any kind.
- Respect `prefers-reduced-motion`: when it is set, reveals become instant, loops stop, and scroll-driven transforms are disabled.
- Motion timings come only from the motion table in §8A. Where the table says "not recorded", use a plain instant state change rather than inventing a duration.
- Keep the page fully responsive and keyboard accessible: visible focus states, a skip-to-content link, semantic landmarks, and a menu that can be opened and closed from the keyboard.
- No prices, no cart, no account area. This is a manufacturer showcase with a quote call to action, not a shop.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these seven values; everything else is derived with opacity):

- Warm cotton background: `#fbf9f5` — the page ground.
- Pale linen surface: `#f7f3ec` — alternating section bands and cards.
- Linen mid-tone: `#e5dccd` — borders, dividers, placeholder fills, quiet panels.
- Taupe text accent: `#7c6b55` — eyebrows, captions, secondary labels on light ground.
- Ink: `#231f20` — primary text and dark section ground.
- Near-black ink: `#151213` — footer ground and deepest shadows.
- Thread red: `#d93636` — the single accent: small dots, rules, active states, one word or mark per section at most. Never flood a section with it.

Type character (choose freely available equivalents; do not name or load proprietary faces):

- **Display:** a warm, high-contrast serif with soft bracketed serifs and a slightly old-style feel, used at very large sizes with tight leading (about 0.9–1.05) and slightly negative letter-spacing. Headlines run from roughly 2.5rem on small screens up to about 6rem, with one hero line allowed to reach roughly 9–12.5rem on very wide screens via fluid `clamp()` sizing.
- **Body / UI:** a clean humanist sans with open apertures, regular and medium weights, 0.875–1.0625rem for interface text and a lead size of about 1.125–1.5rem with 1.5 line-height for introductory paragraphs.
- **Accent:** an italic serif used sparingly for a single emphasised word inside a headline, a signature-like sign-off, and pull quotes.
- **Eyebrows and numerals:** the sans at 0.6875–0.75rem, uppercase, letterspaced, often paired with a two-digit index such as "01".
- Corner radius is restrained: pill shapes (999px) for buttons and chips, about 1–1.25rem for cards and media frames, full circles for dots and icon buttons, and square corners for full-bleed bands.

## Header and navigation

A fixed header sits over the hero and condenses on scroll. Left: the wordmark "Velora Sleepworks" with a small red dot that occasionally hops (see §8A). Centre or right: four primary items — Collection, Services, About, Resources — plus a language selector (four languages listed as code, dash, name), a Contact button in pill form, and a Menu button that opens the full overlay.

Each primary item opens a mega-menu panel: a short descriptive sentence on the left, then a numbered list of sub-pages (for example Collection → "01 Pillow line", "02 Duvet line", "03 Brands"), and a small caption line at the foot of the panel such as "High volumes, short lead times". Panels are pale linen on the cotton ground with hairline dividers; the active item carries a red dot or underline that draws in.

The full-screen menu overlay covers the viewport in ink with cotton text. It lists five numbered groups (01 Collection, 02 Services, 03 About, 04 Resources, 05 Contact), each with its sub-links, followed by the language list and two contact blocks: "Call us" with a fictional number in the form +00 (0)00 000 00 00, and "Email us" with a `.example` address. A Close control sits top-right. The overlay wipes down with a clip-path reveal and its items rise in sequence (§8A). A thin scroll-progress rule in thread red runs along the very top of the viewport and fills as the page scrolls.

## Hero

Full-viewport opening on the cotton ground. An eyebrow line reads "Making better sleep since 1986". The headline is set in the display serif across two or three lines, for example "Producing for the best sleeping experience" with the word "sleeping" in italic accent serif and a red full stop. Beneath it, a lead paragraph: "In our own 9,800 m² factory in Aldermere we make pillows, duvets and toppers for retail, e-commerce and hospitality — in high volumes, with short lead times."

Two pill calls to action: a filled ink button "Discover our products" and an outlined button "Contact us", each with a small arrow glyph that morphs on hover (§8A). Behind or below the type, a wide placeholder media frame labelled "Placeholder: production hall at dusk, slow ambient video" with two layered states (a forward and a return layer) suggesting a looping factory film; keep it muted, decorative and aria-hidden in spirit — a still labelled box is an acceptable substitute. A second placeholder, "Placeholder: pillow and duvet on red pedestals above clouds", may sit offset to the right as a surreal product still life. At the bottom edge, a scroll cue: the word "Scroll" with a thin vertical line whose fill travels downward on a loop, plus visually hidden text "Scroll down to continue". As the reader scrolls away, the hero media drifts down slightly and the headline block lifts and fades, driven by scroll position rather than time (§8A).

## Two product lines

A section headed "Two lines, one standard" in display serif. Two large side-by-side panels — "Pillow line" and "Duvet line" — each a tall placeholder media frame (labelled, for example, "Placeholder: pillow line, conveyor and filling machines") with the line name in large serif at the lower edge and a small "details" link with arrow. On hover the media scales very slowly and a red rule draws under the title. On mobile the panels stack full-width. This section is the visual hinge between hero and story: keep it mostly imagery, almost no body copy.

## The maker, not the middleman

An editorial two-column section. Eyebrow: "Who we are". Headline: "The maker, not the middleman", with "maker" in italic accent. Body copy explains, in invented terms, that Velora began as a wholesaler in 1986, became a manufacturer in 1997, and still works directly with buyers from first sample to last pallet. A caption strip under a wide placeholder photograph reads "100% made in Aldermere" and "The pillow line in our factory". Include a text link "Our story" with the morphing arrow. Numbers may appear as quiet stats in taupe, but keep them fictional and modest.

## History timeline

Eyebrow "Our story", headline "From wholesale to factory", and a short paragraph about three generations and remaining family-owned. Below, a horizontal-feeling timeline of eight stops, each with a year in large serif, a short title and two lines of copy. Invented stops, for example: 1986 "A bedding wholesaler" (founder starts trading), 1997 "Velora becomes a manufacturer", 2003 "Growth at home and abroad", 2006 "The first headquarters", 2020 "The third generation", 2023 "Building starts at Northgate Park", 2025 "Capacity doubled", 2026 "The new Velora at Northgate Park" (solar roof, battery storage, showroom). A progress indicator shows the current stop as "01 / 08" with the caption "Scroll through the years", and a large stat block anchors the section: "9,800 m² under one roof" with a note "Target for 2028: fully robotised pillow production." As the reader scrolls, stops advance one at a time; the incoming stop brightens and settles while the outgoing one dims and lifts (§8A, slide rows). Provide buttons or keyboard focus so the timeline is not scroll-only.

## Quote call to action and under one roof

A contrasting band (pale linen or ink) headed "Your collection, made in Aldermere" with the eyebrow "A quote, or a conversation". Copy invites the buyer to share product, sizes, quantities and delivery needs, promising a reply within one working day. Two pill buttons: "Request a quote" and "Contact us".

Directly beneath, a four-step numbered row titled "Everything under one roof": 01 Development — "Materials, sizes and samples"; 02 Production — "Automated filling, weighing and packing"; 03 Own warehouse — "4,500 pallet positions, with AGVs and WMS"; 04 Delivery — "To your distribution centre, store or hotel". Each step is separated by hairlines, numerals in taupe, titles in medium sans, descriptions in muted ink.

## Who we make for

Headline: "For everyone who sells a good night's sleep", eyebrow "Who we make for", and an introductory paragraph about supplying businesses across many markets and shaping product, packaging and delivery around how each customer sells. Four numbered audience rows follow, each expandable or simply presented as an editorial list: 01 Retail and discount, 02 E-commerce and marketplaces, 03 Specialist stores, 04 Hospitality and contract — each with two lines of invented copy about packaging, palletisation and lead times. A fifth highlighted row, marked with a "+" and the title "Private label", explains that any channel can carry the buyer's own brand, or choose the house label "Alpenrose" for natural, high-value bedding. Rows reveal with a staggered rise as they enter the viewport (§8A).

## Contact

A generous closing section on ink or cotton. Eyebrow "Contact". Headline in display serif: "Let's make something beautiful together." with "beautiful" in italic accent. Short copy about own collections, private label and quotes to measure. A filled pill button "Get in touch", then contact details in columns: Call (fictional number), Email (`.example` address), and the fictional address "Velora Sleepworks, Northgate Park 412, 0000 AA Aldermere" with a "Get directions" link pointing to a `.example` address. A live-clock style detail shows "--:-- local time" beside the sign-off "Warm regards from Aldermere." in italic accent serif, with a small pulsing red dot indicating the factory is awake (§8A).

## Footer

Near-black ground, cotton text. Top area repeats the four navigation groups with numbered headings (01 Collection, 02 Services, 03 About, 04 Resources) and their sub-links, plus utility links: Customer portal, Privacy statement, Cookies, Terms and conditions, Cookie settings — all pointing to `.example` addresses and none of them opening any banner. A language list repeats the four languages. A "Lite view" toggle is shown in the off state with helper text "Less motion and fewer effects: runs more smoothly on slow computers and remote desktops. Your choice is remembered in this browser." Toggling it on suppresses loops and scroll-driven effects, mirroring reduced-motion behaviour. Bottom row: "100% made in Aldermere · Since 1986", a fictional copyright line with an invented registration number, "All rights reserved", and a credit line "Designed & Developed by Studio Example".

## §8A Motion Table

Easing vocabulary measured from the stylesheet: "silk" = cubic-bezier(0.22, 1, 0.36, 1); "drape" = cubic-bezier(0.65, 0, 0.35, 1); "out-expo" = cubic-bezier(0.16, 1, 0.3, 1). Rows marked CSS are measured stylesheet values; rows marked JS-literal are measured script literals whose exact on-screen mapping was not isolated, so apply them only where the description matches. Anything not listed here is not recorded — do not invent timings for it.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Headline and hero copy lines | Fade in while rising, staggered by index (90ms per step plus 150ms base delay) | 900ms opacity, 1100ms transform | silk | CSS |
| Page load | Hero media | Slow scale settle with a 100ms delay | 1200ms | drape | CSS |
| Scroll (position-driven) | Hero media | Drifts downward as hero leaves viewport | scroll-driven, no fixed ms | linear | CSS |
| Scroll (position-driven) | Hero headline block | Lifts and fades to transparent | scroll-driven, no fixed ms | linear | CSS |
| Idle loop | Scroll cue line | Fill travels from top to bottom, repeating | 2200ms | drape | CSS |
| Hover / focus | Arrow glyph in links and buttons | Strokes redraw into a rotated arrow; segments stagger 0ms / 50ms / 100ms | 600ms (900ms where the linear() spring variant is supported) | silk | CSS |
| Hover | Product-line media | Slow scale-up | 1400ms | silk | CSS |
| Hover | Buttons | Background, text colour and shadow cross-fade | 350ms | silk | CSS |
| Hover | Text links with underline | Underline background-size sweeps in | 500ms | silk | CSS |
| Menu open | Full-screen overlay | Clip-path wipe from top | 650ms | silk | CSS |
| Menu open | Overlay items | Fade and rise into place, staggered | 900ms | silk | CSS |
| Menu close | Full-screen overlay | Clip-path wipe away | 420ms | drape | CSS |
| Menu button hover | Menu icon strokes | Line-draw (dash offset) then a pop | 1300ms draw, 700ms pop | silk | CSS |
| Logo hover / load | Red dot in wordmark | Hop: rise, squash on landing, small second bounce | 950ms | cubic-bezier(0.2, 0.7, 0.3, 1) / cubic-bezier(0.55, 0, 0.85, 0.35) per keyframe | CSS |
| Scroll into view | Section rows and list items | Fade in while rising, staggered 90ms per index | 800–900ms opacity, 1100ms transform | silk | CSS |
| Scroll into view | Stitched rule / seam motif | Dash pattern marches in a loop | 1400ms | linear | CSS |
| Timeline advance | Outgoing history stop | Lifts, slides out and dims (180ms delay) | 340ms lift, 600ms slide/dim | drape | CSS |
| Timeline advance | Incoming history stop | Slides in, brightens (180ms delay), then settles (680ms delay) | 600ms slide/brighten, 420ms settle | drape, then silk | CSS |
| Scroll (position-driven) | Top progress rule | Fills across the viewport width | scroll-driven, no fixed ms | linear | CSS |
| Idle loop | Live dot by local time | Expanding ring pulse, fading out | 2400ms | ease-out | CSS |
| Load failsafe | Intro overlay, if present | Fades away after a long hold so content is never trapped | 600ms after 3500ms delay | default | CSS |
| Scripted sequence | Hero / chapter choreography | Timed tweens of mixed properties | 450ms, 500ms, 550ms, 600ms, 1000ms, 1100ms, 1200ms, 1250ms, 1300ms, 1600ms, 1617ms, 1800ms, 2200ms | power1/power2 in-out, power3 out, expo, elastic-out and back-out variants | JS-literal |
| Scripted sequence | Delayed accent tween | Single delayed start | 350ms delay | not recorded | JS-literal |

Not recorded: mega-menu panel open/close timing beyond the overlay values above, language selector animation, lite-view toggle transition, form or quote-flow behaviour (no form exists on the homepage), and any hover effect on audience rows beyond the reveal. Implement those as instant state changes.

## Responsive

Breakpoints measured in the stylesheet cluster at 40rem, 48rem, 64rem, 80rem, 96rem and 120rem, with hover-only effects gated behind a hover-capable media query and reduced-motion variants present. Build mobile-first: single column, stacked product panels, overlay menu as the primary navigation, headline sizes via the fluid clamps in §1. From 48rem, audience rows and the four-step row gain columns; from 64rem the mega-menu, two-column editorial sections and side-by-side product panels appear; from 80rem and above, margins widen and the hero type reaches its largest clamp values. Aspect-ratio queries suggest the hero media re-crops on short or narrow viewports — keep the placeholder frame's focal label centred when it does. Honest limits: layout behaviour between breakpoints, exact mega-menu geometry, and timeline behaviour on touch devices were inferred from stylesheet structure and homepage text rather than observed frame-by-frame; treat those as design judgement, not measured fact.

## What does not exist

- No shop, cart, checkout, prices or product detail pages.
- No cookie or consent banner, and no preferences dialog.
- No account login form on the homepage (only a footer link label).
- No newsletter signup, search field, chat widget or social feed.
- No blog article content on the homepage — Resources is navigation only.
- No real photography or video files; every visual is a labelled placeholder box.
- No map embed; the address is text with a `.example` directions link.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script for menu, timeline and reveals). Use CSS custom properties for the seven palette values and the three easings. Implement reveals with an intersection observer adding a class that triggers the §8A transitions; implement hero drift/lift and the progress rule with scroll-driven animations where supported, falling back to a passive scroll listener that sets the same transforms. The timeline advances on scroll position within its section and via prev/next buttons, updating the "01 / 08" indicator. The menu overlay traps focus while open, closes on Escape, and returns focus to the Menu button. The lite-view toggle and `prefers-reduced-motion` both add a class that kills loops, scroll-driven transforms and stagger delays. Placeholder media boxes carry visible labels and a subtle linen fill with a hairline border and 1–1.25rem radius. Keep total script small; no framework is required, though a component framework is acceptable if the output remains one page.

## Verify

- Header metadata matches the required format and the fictional brand appears in the title.
- No real brand, town, person, phone or registration number appears anywhere; search the file for the source domain and confirm it occurs only in the sourceUrl header.
- Exactly seven distinct hex values are used, all from §1.
- All links and emails use `.example`; no real domain is referenced.
- No cookie or consent banner exists in the build.
- Every animation duration and easing matches §8A; nothing labelled "not recorded" has an invented timing.
- With reduced motion enabled, the page is fully readable with no loops or scroll-driven movement.
- At 390px wide and at 1440px wide there is no horizontal scrolling, the menu opens and closes by keyboard, and the timeline indicator updates.
- Placeholder boxes are labelled and no external media is loaded.

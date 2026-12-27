---
title: Meridian Autonomy Research
sourceUrl: https://chaoslabs.xyz
siteType: Tech & SaaS
author: tole
tags: ai-research, cybersecurity, landing-page, dark, animation
---

# Meridian Autonomy Research

## Role

You are a front-end developer building a single-page marketing site for Meridian, a fictional applied AI research organisation working on autonomous intelligence, cybersecurity, alignment, and inference. Build one long, dark, grid-ruled landing page — not a dashboard, not a documentation portal, not a product console. Every name, statistic, article, partner, and date in this specification is invented placeholder copy for the fictional brand; use it as written and do not substitute real organisations or real research.

## Goal

Recreate the structure, rhythm, and feel of a serious frontier-research homepage: a near-black navy canvas divided by hairline grid rules, white display type with tight tracking, small uppercase mono labels, one saturated blue accent reserved for calls to action, an animated odometer-style statistic in the hero, five research-area cells, a credibility section with a partner wordmark grid, three research article cards, a short FAQ accordion, a closing call to action, and a ruled footer. The mood is precise, adversarial, and calm — engineering confidence, not startup playfulness.

## Rules

- One page only. Navigation links, cards, and calls to action are in-page anchors or inert placeholder links (`href="#"` or `https://meridian.example/...`); never link to a real research organisation, social network, or payment service. The only email-style placeholder allowed is of the form `hello@meridian.example`.
- All imagery is a labelled placeholder box: a tinted rectangle with a centred caption such as `[Diagram: autonomous agent loop]`, `[Portrait: researcher]`, or `[Wordmark: partner]`. Never hotlink stock imagery, never generate faces, and never reproduce a real company logo.
- No cookie or consent banner, no chat widget, no promotional pop-up, no exit-intent modal. The page starts directly with the header and hero.
- Motion is measured and restrained: word-by-word headline reveals, an odometer statistic, colour fades on interactive elements, accordion expansion, and hover lifts on cards. No parallax, no scroll-jacking, no bouncing decoration, no auto-playing video. Respect `prefers-reduced-motion` by disabling transitions and reveal animations entirely and showing final states immediately.
- Copy tone: declarative, technical, short sentences. Statistics always carry a qualifier naming what was measured. Research claims stay next to their scope ("in simulated markets", "across evaluated agents").
- Accessibility is part of the design: visible focus rings, semantic headings in order, buttons for anything that toggles, `aria-expanded` on the menu and accordions, alt text on every placeholder box, and body text that never drops below a comfortable reading size.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven colours and no others:

- Canvas navy-black `#0b101c` — page background, dark section fills, text on light chips.
- Grid ink `#243342` — hairline grid rules, cell borders, dividers on the dark canvas.
- Deep slate ink `#25354b` — headline-adjacent dark text on light panels, footer panel text.
- Mist grey `#98a9b3` — secondary body text, captions, muted labels on dark.
- Pale steel `#cddce6` — quaternary borders, placeholder fills, quiet chips, wordmark tint.
- Signal blue `#2d6ae7` — primary buttons, active states, links, focus rings; sparing elsewhere.
- White `#ffffff` — primary text on dark, button labels, light panel faces.

Type character: display headlines in a geometric-humanist sans with slightly condensed proportions, medium weight, tight letter-spacing around -0.03em, and line-height near 1.02–1.12 — engineered, not editorial. Body and interface text in a neutral grotesque sans, regular for prose and medium for labels and buttons. Eyebrows, statistics captions, and metadata in an uppercase mono-flavoured sans at 11–14px with letter-spacing about 0.08em. Measured sizes: hero headline roughly 74px on small screens rising through 90px and 107px to about 127px on very wide screens; section headlines 32–41px; card headlines 24–26px; body 15–18px on a 22–25px line; small body 14px; eyebrow and caption text 11–14px. Corner radii are small and technical: 4px on chips and small controls, 6px on buttons and cards. Content is organised on a visible cell grid: full-bleed hairline rules, cells roughly 130px tall in the statistic band, side padding 24px, and a content measure that widens in steps rather than one fixed column.

## Header

A slim fixed header on the canvas colour with a hairline bottom rule in grid ink. Left: the wordmark "Meridian" in medium sans with a small square mark. Centre navigation (desktop only): plain links "Blog" and "Research", then a "Company" dropdown button with a tiny chevron opening a dark panel listing "About Us — Who We Are", "Careers — Work with Us", "Brand Kit — Company Assets", and "Contact Us", each row carrying a small placeholder thumbnail box. Right: a signal-blue button "Contact Us" with a doubled-label hover roll (the label slides up and an identical copy slides in). On mobile the centre navigation disappears; the right side keeps the contact button and a hamburger button opening a full-width dark menu panel with the same links stacked at large touch size. A "Skip to content" link is the first focusable element. Keep the header silent: no shadow at rest, no coloured top strip, no announcement bar.

## Hero

Full-viewport opening on the navy-black canvas, ruled by vertical hairlines into columns. Left-aligned, low in the viewport: the display headline "Clarity / Through / Complexity" across two lines at the largest measured size, each word initially offset downward, rotated slightly on the X axis, and transparent, then settling into place word by word (timings in §8A). Beneath it, a mist-grey paragraph at 17–18px, maximum width about 670px: "Meridian is an applied AI research organisation advancing the frontier of autonomous intelligence. We unite cybersecurity, alignment, and inference to build AI that can reason, act, and autonomously learn at scale." Below the paragraph, a signal-blue button "Research" with the same doubled-label hover roll. The lower hero is a ruled statistic band: a row of tall cells, each holding one rolling digit column of an odometer that counts up to a large fictional figure, resolving into "4.2T" with the caption "in simulated transaction volume defended by Meridian." Digits roll vertically inside clipped 130px cells with staggered delays; commas and the unit symbol rise in sequence; the whole odometer cycle loops on the measured five-second period. Nothing else moves in the hero.

## Research areas — "The Science of Autonomy"

Section headline in white display sans, "The Science of Autonomy", above a ruled grid of five cells (three across then two on wide desktop, stacked on mobile). Each cell: a placeholder diagram box captioned for its area, a white card headline at 24–26px, and two lines of mist-grey copy. The five fictional areas: "Cybersecurity — Autonomous attack and defence to find vulnerabilities and secure models, agents, and critical infrastructure."; "Alignment — Keeping AI aligned with human intent as it reasons, acts, and learns with greater autonomy."; "Inference — Optimising inference along the frontier of task success, cost, and security."; "Learning & Memory — Autonomous learning and persistent memory that turn experience into greater, grounded capability."; "Simulation & Evaluation — Adversarial environments that test how AI reasons, acts, and learns, and reveal where it breaks." Cells share hairline borders with no gaps, so the grid reads as one ruled table; hovering a cell lightens its fill slightly.

## Credibility — "Proven in the world's most adversarial markets."

Two-column section: left, the display headline "Proven in the world's most adversarial markets."; right, three paragraphs of mist-grey prose telling the fictional history — founded in 2019, built a real-time risk and security platform for onchain finance, defended critical infrastructure against extreme volatility, exploits, manipulation, and state-level attacks, secured a fictional tens-of-billions in assets and trillions in volume with zero attributable losses — closing with the turn toward accessible autonomous defence and the line "Sovereign security. For everyone." Below, a ruled wordmark grid of fifteen placeholder boxes captioned `[Wordmark: partner]`, five across on desktop and three across on mobile, each cell in a 244/142 aspect ratio with pale-steel tinted marks at reduced opacity. No real logos, no press quotes, no star ratings.

## Research articles — "Research from the Lab"

Section headline "Research from the Lab" with the same word-by-word reveal as the hero, and a text link "Research" aligned right on desktop. Three article cards in a row (stacked on mobile): a placeholder cover box, an uppercase mono category label "AI", a white card headline clamped to three lines, and a mono date. The three fictional articles: "AI Sabotage: The Art of Deception — Dec 23, 2026"; "Demystifying Long-Horizon Agents: 100 billion tokens later — Nov 29, 2026"; "When Models Learn to Bluff — Nov 10, 2026". Cards sit on hairline-ruled cells; on hover the cover box scales very slightly and the headline shifts toward signal blue.

## FAQ

Eyebrow-style headline "FAQ" above three accordion rows separated by hairlines. Each row is a button with the question in white medium sans and a plus icon that rotates into a close mark when open; the answer expands beneath in mist-grey prose. Questions: "What is Meridian?" (answer: a fictional applied AI research organisation founded in 2019, working across cybersecurity, alignment, inference, learning and memory, and simulation, publishing research and building products from its discoveries); "What future is Meridian building toward?"; "Why is simulation central to your research?" Only one row needs to be open at a time; the first starts closed.

## Closing call to action

Centred closing block on the canvas: the display headline "Build / What / Comes / Next." with the word-by-word reveal, a mist-grey line "Join the researchers, engineers, and partners building the next era of intelligent systems.", and a signal-blue "Contact Us" button with the doubled-label hover roll. Generous vertical padding; no background image, no gradient panel.

## Footer

Ruled footer in three bands. Top band: the wordmark left, then link columns "Resources" (Research, Financial Research, News, Brand Kit) and "Company" (About Us, Careers, Terms of Use, Privacy Policy, Contact Us), all mist-grey 14px links brightening to white on hover. Middle band: "Follow us" with three placeholder social icon boxes. Bottom band: an oversized wordmark treatment "Meridian RESEARCH" in pale steel at low opacity spanning the width, above a hairline and the legal line "© Copyright 2026. All Rights Reserved" in mono caption type. No newsletter form, no language picker, no back-to-top button.

## §8A Motion Table

Live CDP animation capture completed at 1440×900 and 390×844 (desktop 104 genuine started events, mobile 60; canceled events excluded). Timings and easings below are only those actually observed in capture; anything not observed is marked not recorded and no duration is invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / scroll into view | Headline words (hero, section, closing) | Word-by-word rise-and-settle reveal, staggered by delay | 900ms, delays 500ms / 550ms / 600ms / 650ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP WebAnimation, 15 word spans in each viewport |
| Page load, looping (desktop) | Odometer digit columns and containers | Digits roll vertically inside clipped cells, staggered 10ms apart (delays 0–160ms), resolving to the final figure | 5000ms per cycle, infinite | ease-out per keyframe (value/comma); cubic-bezier(0.45, 1.45, 0.8, 1) per keyframe (container/symbols) | CDP CSSAnimation, 44 odometer animations on desktop |
| Page load (mobile) | Odometer | Not observed in the mobile capture | not recorded | not recorded | No odometer animation events at 390×844 |
| Page load / scroll into view | Section blocks and supporting copy | Fade-up entrances | 500ms, delays 850ms / 1200ms / 1500ms | ease-out | CDP WebAnimation, both viewports |
| Page load / scroll into view | Intro and layout blocks | Fade/translate entrances | 500ms, delays 250ms / 750ms / 1000ms | ease-in-out | CDP WebAnimation, both viewports |
| Scroll into view | Smaller content blocks | Fade-up entrances, staggered | 400ms, delays 250ms / 350ms / 450ms | ease-out | CDP WebAnimation, both viewports |
| Scroll into view | Ruled content rows | Opacity and translate reveal together | 500ms, delays 550ms / 620ms / 690ms / 760ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP CSSTransition (opacity + translate pairs), both viewports |
| Hover | Nav links and dropdown trigger | Colour fade | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP CSSTransition, both viewports |
| Hover / interaction | Primary button label | Label translate (doubled-label roll) | 1000ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP CSSTransition (translate), both viewports |
| Scroll | Sticky header | Background, border and text colour transition | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP CSSTransition, both viewports |
| Click (desktop) | Company dropdown panel | Scale/fade in, then out on close; accompanying opacity/filter fade | 200ms in and 200ms out; 300ms opacity/filter | ease per keyframe (scale); cubic-bezier(0, 0, 0.2, 1) (opacity/filter) | CDP CSSAnimation + CSSTransition on desktop |
| Click (mobile) | Hamburger menu panel | Panel fade/translate in | 300ms | ease-in-out; cubic-bezier(0.4, 0, 0.2, 1) for opacity/translate/background transitions | CDP WebAnimation + CSSTransition on mobile |
| Hover | Article cover boxes | Slight scale-up | not recorded | not recorded | Not observed in capture |
| Click | FAQ rows | Answer expands, plus icon rotates | not recorded | not recorded | Not observed in capture |
| Any | Reduced-motion preference | Transitions and reveals disabled, final states shown | immediate | none | Specification requirement; not capture-measured |

## Responsive

Desktop at 1440×900: full ruled grid, five-across wordmarks, three article cards in a row, centre navigation visible, hero headline at its largest step. Mobile at 390×844: single column throughout, centre navigation replaced by the hamburger panel, hero headline at its smallest step with the statistic band compressing to fit the width, research cells and article cards stacked, wordmarks three across, footer columns stacked above the oversized wordmark. Breakpoints step at roughly 410px, 640px, 768px, 860px, 1024px, 1224px, 1280px, and 1512px; between steps the cell grid stretches rather than reflowing. Touch targets stay at least 44px tall on mobile, and the odometer remains legible without horizontal scrolling.

## What does not exist

No cookie or consent banner. No chat widget, support bubble, or promotional pop-up. No pricing table, checkout, sign-up form, or account area. No search field. No blog index, article body, or author pages — article cards are inert. No team directory, careers listing, or application form. No newsletter capture. No video, audio, canvas scene, or WebGL. No light theme or theme toggle. No breadcrumbs, pagination, or back-to-top control. Nothing on the page collects personal data.

## Build

Build one static page with semantic landmarks: header, main with hero, research areas, credibility, articles, FAQ, and closing sections, then footer. Use CSS custom properties for the seven palette colours, the cell-grid hairlines, and the odometer cell height. Implement the odometer with clipped digit columns and staggered animation delays on the measured five-second loop; headline reveals with per-word spans starting offset and transparent, settling once when in view; the dropdown and FAQ as buttons toggling panels with `aria-expanded`. All links point to `#` or `https://meridian.example/...`; all imagery is captioned placeholder boxes. Keep the whole page dependency-light: no framework runtime is required to reproduce it, and no external fonts, images, or scripts may be hotlinked — describe type by character and let the builder choose local equivalents.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, hero headline reveals word by word and ends fully opaque, the odometer resolves to the final figure and loops without layout shift, research and wordmark grids keep shared hairlines with no double borders, article cards clamp headlines to three lines, only one FAQ row opens at a time, every link is inert or points to the example domain, no banner or pop-up appears, keyboard focus is visible on every interactive element, and with reduced motion enabled all content is present immediately with no animation. Confirm the palette uses only the seven measured colours and that no real organisation, person, logo, or statistic appears anywhere on the page.

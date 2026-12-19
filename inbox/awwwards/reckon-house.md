---
title: Bramford House
sourceUrl: https://reckon.house
siteType: Portfolio
author: agot
tags: portfolio, board-layout, index, typewriter, one-person-studio
---

# Bramford House — One-Person Design and Build Index

## Role

You are a senior front-end engineer and motion designer. Build a complete, polished portfolio site matching the layout, rhythm, typography, and motion behaviour described below as closely as possible, while using only the fictional brand, fictional clients, fictional people, fictional projects, and fictional copy supplied in this prompt.

## Goal

Recreate a single-viewport "board" homepage for a one-person design-and-build practice: an index rail on the left, a large statement panel on the right that doubles as a viewer for project studies and discipline shelves, a rotating work column, and a mosaic of live tiles for figures, contact, capability counts, tools, client names, and an about summary. Columns scroll independently, panels open as overlays with a black curtain transition, tiles auto-cycle their content, and supporting pages provide a daybook ledger, a booking page, and an AI-news digest. The board itself uses no H1; headings appear only inside opened panels and sub-pages.

## Rules

- Use only the fictional name Bramford House, the fictional practitioner Silas Bramford, and the fictional clients, projects, and copy in this prompt. Never use a real person, client, product, or company name.
- Every image, logo, portrait, and screenshot is a labelled placeholder box with a caption such as "Placeholder: kitchen interior, oak and stone". Do not hotlink photography and do not reproduce any real logo artwork; client names are plain fictional wordmarks in text.
- Contact details use a reserved example domain placed mid-sentence, for example write to hello@bramfordhouse.example to start a project, and keep that pattern whenever an address appears.
- No service prices appear anywhere. Project outcome figures are statistics, written out in words, never with currency symbols.
- Motion values in the motion table are measured values with a stated source. Where a row says "not recorded", implement a sensible equivalent and label it in code comments as an estimate; never present an estimate as measured.
- Preserve the deliberate heading structure: no H1 on the board, one H1 inside each opened study and on each sub-page, visible focus states, and full keyboard operation for every overlay.
- The site language is English only. There is no language switcher and no theme switcher.

# Replica Specification

## §1 Palette and type

- Paper white `#ffffff` and ink black `#000000` carry the board: light tiles, dark tiles, and the black curtain that covers panel changes.
- Pale grey `#ececec` is the board ground and hairline field behind the tiles.
- Soft black `#0b0b0b` and charcoal `#111111` separate dark tiles and overlay panels from pure black.
- Translucent white and black at roughly forty-six percent opacity (`#ffffff75`, `#00000075`) form scrims over imagery and muted labels on dark tiles.
- One saturated red tile carries the contact block; its exact hex was not measured, so use a brick red near `#c93a2e` and label it an estimate in code comments.
- A blinking orange caret marks the typewriter line in the About panel; use a warm orange near `#e8722a`, labelled an estimate.
- Project studies may carry their own three-swatch palette row; the sample study below uses sage `#b1bc94`, brass `#c4a265`, and ground black `#000000`.
- Type system: a humanist sans in the Avenir Next family across regular, medium, demi-bold, bold, and heavy weights for interface text, tile labels, and figures; a high-contrast display serif for the wordmark, statement panel, and study headlines.
- The wordmark is set as "Bramford*House" with a literal asterisk between the two words. Tile labels are small uppercase sans; figure numerals are oversized and tight-tracked; the statement panel is large serif prose.

## §2 The board

- The homepage is one viewport tall with no page scroll and no conventional footer. Scrolling advances the board sideways through discipline shelves and updates the hash route; each column also scrolls independently with a springy settle that lands on the next column.
- Left index rail: the Bramford*House wordmark plus collapsible sections labelled What I Make, Figures, Work, Range, Tools, Worked With, and About. Each section button toggles its panel and reports its expanded state.
- Right statement panel: large serif text reading "Bramford House. Silas Bramford makes things across brand, product, and place: apps and commerce, campaigns, interiors, and one-off experiments. Thirty-plus projects, two brands, one obsessive standard." Under it, "Work by Silas Bramford", an email link written mid-sentence as write to hello@bramfordhouse.example to start a project, and a professional-network link as plain text.
- The statement panel doubles as the viewer: opening a study or a shelf replaces its contents behind a black curtain transition, with a Close control and a "Next" link to the following study or shelf.
- On first load the right panel starts as a black curtain and fills with the current study image within a few seconds; if nothing else happens the curtain lifts on its own after about six seconds. That six-second figure is a script timer reported by the site journal, not a measured CSS duration.
- A hidden complementary index lists every study with its discipline, plus footer-style links: The daybook, Signal, Book thirty minutes, and the email address placed mid-sentence in its line of copy.

## §3 Tiles

- Work column, centre: rotating project cover placeholders with a large "Work" wordmark. Covers cycle through the home-inventory app, a hill-country house interior, a fashion commerce launch, and a retail personalisation tool. Hovering a work entry opens a large preview image panel.
- Figures tile, black: project statistics auto-cycle, for example "Eight years, the digital redesign — design system, direction, a team of twenty-seven" and "Campaigns — fifteen projects".
- Say hi tile, red: "Say hi" with the address written mid-sentence as write to hello@bramfordhouse.example any time, a "Write an email" link, and a professional-network button.
- Range tile: capability counts — AI Strategy three, AI Integration three, Product Design seven, Creative Direction sixteen, Interior Design eight.
- Tools tile, black: a plain list of fictional tool categories — code assistant, chat model, image model, vector database, deployment platform. Name categories, not real products.
- Worked With tile: fictional client wordmarks orbit and cycle — Halloway Department Stores, Merrick and Vale, Copperline Home, Fieldstone Living, Solenne Beauty, Brask Athletics.
- About tile, black, lower left: "A little about me and how I like to work." with rows About, Design, Process and Workflow, AI and Technology, Signal. Opening About shows a heading with a blinking orange caret, a typewriter effect.
- Tiles lift, settle, and crossfade as content cycles; hover changes tile state, including plus and minus indicators on the Work tile.

## §4 Panels and shelves

- What I Make overlay: six service rows — Digital ("Sites, stores and platforms, designed and shipped"), Apps ("Native tools and AI products, built end to end"), Systems ("Design systems, internal tools and new ways of working"), Campaigns ("Creative direction and execution for international brands"), Branding ("Marks, type and patterns, on packaging, print and apparel"), Interiors ("Rooms designed like products, down to the hardware"). The toggle button switches between "Open What I Make" and "Close What I Make".
- Work panel: a numbered list of thirty-one projects, the first six highlighted. Selecting one opens its study in the right panel.
- Figures panel: the full statistics set — two thousand-plus stores, three minutes saved, about eight hours, and per-project outcome rows with amounts written in words.
- About panel: "I have been doing experience design and creative direction for twenty years, across digital products, stores and homes." plus the typewriter heading with blinking caret.
- Line shelves: Digital, Apps, Systems, Campaigns, Branding, Interiors. Each opens as a panel of project figures with a "Next" link to the following shelf; the Digital shelf shows sixteen figures and "Next Apps". Shelf headings are H2, for example "Digital. Sites, stores and platforms, designed and shipped."
- Every panel closes cleanly back to the board state, and hash routes reflect the open shelf or study, for example a line route for the Digital shelf and a study route per project.

## §5 Study overlay

- Opening a study replaces the statement panel behind the curtain. Each study has exactly one H1, the project name, plus year, discipline line, problem and decision narrative, numbered points, statistics, palette swatches, stack list, and a "Next" full-study link.
- Sample study to build in full: "Hearthlog — AI Home Inventory", 2025, app and brand development. Narrative: a phone app that catalogues household contents from photos and video for insurance records, because about sixty percent of homeowners are underinsured. Six numbered points covering photo recognition, thirteen insurance-matched categories, coverage-gap reporting in words, a solo ten-week build, value-first screens, and a sample home of one thousand one hundred sixty-eight items documented in under eight hours.
- Sample statistics, amounts in words: seventy-three items documented, total value forty-nine thousand six hundred thirty US dollars, average item value six hundred eighty US dollars, thirteen categories; per-category values for furniture, electronics, artwork, appliances, fixtures, textiles, collectibles, and vehicles, each written in words.
- Study sections: The Problem, The Scan, Categories, Coverage, How It Was Built, The App, Speed, Where It Started, Palette, Field, Published, Stack. Ends with "Next: Marigold Marketing OS — Full study".
- A second product study, "Marigold Marketing OS", covers a campaign-operations tool for a fictional beauty retailer, with outcome figures such as two hundred thousand to two hundred eighty thousand US dollars per campaign and fifty-two hours saved per campaign, written in words.

## §6 Sub-pages

- Daybook: H1 "The day's work, entered as it happens. Ships, fixes, and notes across the practice and its two products, with a picture when one earns it. Newest first, numbered from the first entry." A ledger of one hundred entries with filter chips per project and per month, newest first, each entry numbered.
- Book: H1 "Let's talk about what you have in mind. Pick a time that works, it is a thirty minute call. If you want to send anything over first, I will read it before we talk." A calendar of upcoming days with open-slot counts and times in the visitor timezone, the line "Times are yours. Mine are Central.", name, email, and note fields, and a "Book thirty minutes" button. A fallback line offers the address mid-sentence: if none of them work, write to hello@bramfordhouse.example and we will find one that does.
- Signal: reached from an on-page link that redirects to a hash route. H1 "Signal". A digest of AI news with author notes, newest first, six entries, each with "What it does", "How I use it", "What I think", and a source link. Use fictional product names throughout.
- 404: H1 "404", text "This page does not exist.", a "Back to the work" link, category links for Digital, Apps, Campaigns, Branding, Interiors, and a line explaining that the board is the homepage. Category links animate through a fullscreen transition and land on the board with that shelf open. One rail link on the observed site pointed at a missing page and landed here; in the build, route every rail link to a working panel and keep the 404 for genuinely unknown paths.
- An "Ask the house" link runs a fullscreen repeating-word transition and returns to the board; no question input was verified, so build the transition and a simple labelled input panel, noting the assumption in code comments.

## §7 Figures and outcomes

- Outcome statistics appear across the Figures tile, Figures panel, and studies. Always write amounts in words: three minutes saved for every style sold and three million US dollars saved in content work a year for the department-store redesign; four hundred thousand US dollars in incremental sales with ninety-five percent sold out for the fashion launch; fifty thousand US dollars in furniture avoided and one to three million US dollars in resale value for the interiors project.
- These are project outcomes, never prices. There is no fee schedule, shop, cart, or checkout anywhere, and the booking call carries no stated price.

## §8A Motion Table

Source labels: CDP rendered means captured live from the running page with the Chrome DevTools Protocol Animation domain; CSS measured means read from the served stylesheet text; live means operated and seen in a browser without a numeric capture; not recorded means the movement exists but no timing was measured. The served CSS carries two hundred thirty transition declarations, twenty-eight animation declarations, and seventeen keyframe sets across ten stylesheets. The dominant easings are plain ease, cubic-bezier(0.2, 0.7, 0.2, 1), cubic-bezier(0.45, 0, 0.2, 1), cubic-bezier(0.16, 1, 0.3, 1), and linear. A grep of the served HTML found no duration, easing, stagger, or spring literals outside the stylesheets, so no JS-literal values are claimed; the rendered capture below is the authority where it disagrees with stylesheet text. The capture recorded two thousand nine hundred sixty-six animation events during load and scroll, dominated by the typewriter and tile-cycling systems.

| # | Element and trigger | Property, from to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Typewriter characters in statement and About heading, continuous | per-character reveal, values not captured | 900ms | 0ms, retriggered per character | cubic-bezier(0.55, 0, 0.25, 1) | CDP rendered, most frequent event |
| 2 | Typewriter sweep layer behind characters | transform sweep | 3300ms | negative delays in 310ms steps, 0ms to minus 3100ms | linear | CDP rendered |
| 3 | Blinking caret in About heading and Say hi tile | opacity blink | 1100ms | 0ms, repeating | linear | CDP rendered |
| 4 | Tile content cycling, work covers and figures | opacity and transform crossfade | 520ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) and cubic-bezier(0.7, 0, 0.2, 1) variants | CDP rendered |
| 5 | Shelf and stack item entrance | opacity and transform rise | 420ms | 300ms delay | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 6 | Stack item highlight state | opacity and transform | 300ms | 120ms delay | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 7 | Stack item quick toggle | opacity and transform | 160ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 8 | Card element entrance | transform | 380ms | 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 9 | Ripple layer behind headline | transform and opacity ripple | 2400ms | 450ms delay | cubic-bezier(0.2, 0.6, 0.3, 1) | CDP rendered |
| 10 | Ambient ripple rings | transform scale, repeating | 10000ms | negative delays in 2000ms steps | linear | CDP rendered |
| 11 | Index rail row hover and state change | transform with spring overshoot | 350ms | 0ms | cubic-bezier(0.3, 1.5, 0.5, 1) | CDP rendered |
| 12 | Index rail row background change | background-color | 300ms | 0ms | ease | CDP rendered |
| 13 | Button and tile press feedback | filter and opacity | 500ms | 0ms | ease | CDP rendered |
| 14 | Button spring movement | transform with spring overshoot | 300ms | 0ms | cubic-bezier(0.3, 1.6, 0.5, 1) | CDP rendered |
| 15 | Tile hover elevation | box-shadow | 500ms | 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 16 | Panel layer arrival | opacity and transform | 200ms | 0ms | linear as rendered; stylesheet declares ease | CDP rendered, CSS measured |
| 17 | Statement text lift on layer arrival | transform translateY and opacity | 500ms | 0ms; caption variant 140ms delay, folio variant 600ms with 250ms delay | linear as rendered; stylesheet declares cubic-bezier(0.2, 0.7, 0.2, 1) | CDP rendered, CSS measured |
| 18 | Full-bleed image unveil on layer arrival | clip-path or opacity reveal | 600ms; mosaic tile variant 550ms | 0ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| 19 | Image settle after unveil | transform scale down to rest | 1200ms; mosaic variant 1100ms | 0ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| 20 | Study panel head and opening block entrance | transform rise and opacity | 700ms | 50ms and 160ms delays | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| 21 | Study image settle | transform scale | 1800ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 22 | Curtain wipe reveal, wipe mode | band transform across panel | 700ms | 0ms | linear | CSS measured |
| 23 | Curtain cut reveal, cut mode | opacity snap | 90ms and 120ms variants | 0ms | linear | CSS measured |
| 24 | Field clip reveal on board | clip-path | 550ms | 0ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured, CDP rendered |
| 25 | Focus ring fade | opacity | 280ms | 0ms | ease | CSS measured |
| 26 | Wireframe group fade | opacity | 120ms | 0ms | ease | CSS measured |
| 27 | Press ticker strip | transform translateX loop | 36000ms | 0ms, infinite | linear | CSS measured |
| 28 | Ambient drift layer | transform drift loop | 6000ms | 0ms, infinite | linear | CSS measured |
| 29 | Curtain auto-lift if nothing else happens | curtain opacity and transform | about 6000ms timer, not a CSS duration | script timer | not recorded | live |
| 30 | Board column scroll with spring settle | column transform, lands on next column | scroll-linked, spring constants not recorded | none | spring | live |
| 31 | Hover work entry opens large preview panel | preview opacity and transform | not recorded | not recorded | not recorded | live |
| 32 | Ask-the-house fullscreen word transition | repeating word field, then return to board | not recorded | not recorded | not recorded | live |

Implementation guidance per row: rows 1 to 15 are script-driven Web Animations and CSS transitions; reproduce with element.animate, CSS transitions, or a free motion library such as the Motion library for JavaScript or GSAP, keeping exact durations, delays, and cubic-bezier values, including the overshoot easings in rows 11 and 14 which act as springs. Rows 16 to 28 are stylesheet keyframes and transitions; implement them as CSS with the same names mapped to your own class names. Row 30 needs a scroll container per column with scroll-snap or a spring solver; GSAP ScrollTrigger or a small custom spring are free alternatives. Rows 4, 27, and 28 run continuously; pause them when the tab is hidden. Reduced-motion fallback: the served CSS already contains twenty-eight reduced-motion declarations that switch animations and transitions off, plus one measured 10ms transition-duration inside a reduced-motion block for the tab strip; honour that pattern — under prefers-reduced-motion, stop the typewriter, caret blink, tile cycling, ticker, and drift, show final states instantly, keep the curtain as an instant swap, and keep column scrolling user-driven without spring overshoot.

## Responsive

- The served CSS has one width breakpoint at 760px and below, plus a hover-none media query for touch devices; a phone-tab stylesheet restyles the board as a tabbed layout on small screens.
- In the 390px-wide mobile pass there is no horizontal overflow and the board exposes no H1, matching desktop.
- Below 760px: present the rail sections as a tab strip, stack tiles in one column under the statement panel, keep study overlays full-screen with a reachable Close control, and disable hover-only previews in favour of tap-to-open.
- Keep tap targets at least 44px, keep figure numerals from overflowing their tiles, and let the wordmark shrink rather than wrap.

## What does not exist

- No H1 on the homepage board; headings exist only inside panels, studies, and sub-pages.
- No conventional footer under the board; footer links live in two columns on the board itself.
- No service prices, fee schedule, shop, cart, or checkout; outcome figures are statistics written in words.
- No phone number and no street address anywhere.
- No social links beyond one professional-network text link.
- No page-length scroll on the homepage; columns scroll independently inside one viewport.
- No working standalone page for the What I Make label; it is a panel on the board, and unknown paths land on the designed 404.
- No language switcher, theme switcher, or account system.

## Build

- Build as a single-page app with hash routes for shelves and studies, plus routes for the daybook, booking, signal digest, and 404.
- Model the board as independent scrolling columns inside a fixed viewport shell, with the statement panel as a swappable viewer behind a curtain layer.
- Implement the typewriter, caret blink, tile cycling, spring rail rows, curtain wipe and cut modes, and study entrances from the motion table values, commenting every estimate.
- Use labelled placeholder boxes for every image, fictional wordmarks for clients, and amounts written in words throughout.
- No external photography, no real logos, no analytics, and no third-party embeds beyond font loading.

## Verify

- Load the board: curtain lifts, statement panel fills, tiles begin cycling, and no H1 exists in the board DOM.
- Open and close What I Make, Work, Figures, and About from the rail; each toggle reports its expanded state and the About heading shows the blinking caret.
- Open a study from the Work list: curtain transition plays, study H1 appears, Next link advances to the following study.
- Scroll the board: columns move independently with a spring settle and the hash route updates to the open shelf.
- Hover a work entry: the large preview panel appears; hover tiles and rail rows for the spring overshoot states.
- Visit the daybook, booking, and signal routes; filter chips work, booking slots show visitor times, and no form submits anywhere.
- Visit an unknown path: the designed 404 appears and its category links land on the board with the right shelf open.
- Resize to 390px wide: tabbed layout, no horizontal overflow, overlays full-screen with reachable Close controls.
- Enable reduced motion: typewriter, blink, cycling, ticker, and drift stop; panels swap instantly.
- Confirm no prices with currency symbols, no real brand or person names, and no phone number or street address appear anywhere in the build.

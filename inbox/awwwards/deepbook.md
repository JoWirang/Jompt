---
title: TideLedger — Shared Liquidity Markets
sourceUrl: https://deepbook.tech
siteType: Finance
author: tole
tags: trading, liquidity, prediction-markets, api, fintech
---

# TideLedger — Shared Liquidity Markets

## Role

You are a front-end developer building a single-page marketing site for TideLedger, a fictional shared-liquidity trading venue. The page sells one idea with unusual confidence: many trading apps can route through one common order ledger, so depth compounds instead of fragmenting across isolated venues. It offers two products side by side — a conventional spot exchange and a range-based prediction market where any price level can be quoted — plus programmatic access for desks and automated strategies, a self-custody story, frequently asked questions, a news teaser, and a closing call to action.

The visual character is bold editorial finance: near-black and white grounds, a saturated trading blue, one electric lime accent used sparingly, oversized tight headlines, black-and-white photographic collage placeholders set against flat blue, hairline borders, numbered rows, and tabular numerals. It should feel like a printed annual report collided with a trading terminal — restrained in layout, theatrical in imagery and motion. Every name, number, organisation, and claim in this specification is fictional and invented for the build.

## Goal

Build one responsive page, in this order: a slim announcement bar; a header with wordmark, three anchor links, and a launch button; a full-height hero over a darkened moving-image placeholder with a two-line headline and a short supporting line; a four-figure metrics band with animated counters and small line-art figures; two large product panels (Exchange and Range Markets) with image frames, descriptions, and bordered feature rows; a programmatic-access section with three numbered folder-like rows; a custody section with a fact table and a wide image; a five-question accordion beside a portrait placeholder; a news teaser row; a centred closing call to action with a large ledger illustration placeholder and a chunky physical-looking trading button; and a footer whose lower half is a layered crowd photograph placeholder under legal text and four link columns.

The page must read as a finished product surface, not a wireframe. Placeholder boxes stand in for all photography, video, and illustration, each labelled with a short description of the intended image, its aspect ratio, and its colour treatment, so a later asset pass can drop real media in without changing layout.

## Rules

- Fictional content only. Use the invented brand, figures, and copy directions in this specification; do not introduce real companies, real networks, real tokens, real people, or real jurisdictions presented as fact.
- All links are inert placeholders pointing at example destinations such as https://app.example or https://docs.example, and any email shown uses an .example address, for example press@tideledger.example. Anchor links to page sections (Exchange, Range Markets, API) must actually scroll to those sections.
- No cookie banner, consent bar, newsletter popup, chat widget, age gate, or modal of any kind is built. Nothing interrupts the first viewport except the announcement bar and header.
- No live prices, no working order form, no wallet connection, no sign-up form, and no data fetching. Counters animate to fixed fictional values and then rest.
- Motion must respect reduced-motion preferences: when reduced motion is requested, content appears in its final state immediately, counters show final values, parallax and scrub effects are disabled, and the hero shows a still poster placeholder instead of movement.
- Every interactive element is keyboard reachable with a visible focus outline in the brand blue, offset from the element. The accordion works with keyboard alone and exposes its open state to assistive technology.
- Do not invent animation timings beyond the motion table. Where the table says "not recorded", use a plain, immediate state change or the nearest listed pattern without claiming a measured duration.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Trading blue `#1e6ef3` — primary buttons, links on light ground, open accordion state, focus outlines, selected labels.
- Darker blue `#145dd9` — primary button hover and pressed states, link hover on light ground.
- Ink black `#000` — body text on light ground, dark section grounds, footer ground.
- Canvas white `#fff` — light section grounds and text on dark or blue grounds.
- Pale steel `#dae0e5` — hairline borders, feature-row outlines, quiet surface fills, dividers.
- Slate grey `#6a7681` — secondary text, captions, metric labels, disabled states.
- Electric lime `#c6fa42` — a single sharp accent: the announcement-bar highlight, small status dots, and one underline flourish in the hero. Never use it for body text or large fills.

Dark sections are true black rather than charcoal; light sections are true white. The blue appears in large flat fields behind the product collage placeholders and in the closing area, so the page alternates black, white, and blue in broad bands. Borders are always one-pixel hairlines in pale steel on light ground and in low-opacity white on dark ground. Corners are mostly square; only buttons, the accordion toggle, and fact-table containers take a small radius of about eight pixels. Shadows are rare and hard-edged — the button hover uses a flat offset shadow with no blur, like a printed card lifting off the page.

Type is a clean grotesque sans throughout, with a system monospace reserved for eyebrow labels, section numbers, and small terminal-style annotations. Headlines are bold, tight in line-height (about 1.05 to 1.15), and slightly compressed in feel, set in sentence case with full stops doing the rhetorical work. Display sizes are fluid: the hero headline scales roughly from 40 to 80 pixels, section headlines from about 32 to 56 pixels, and product titles sit in the same range in full capitals. Body copy is fluid between 16 and 18 pixels with a generous 1.6 line-height; lead paragraphs reach about 22 pixels. Captions and metric labels are 14 pixels. Metric values use tabular lining numerals at roughly 32 to 56 pixels so counting digits do not jitter horizontally. Eyebrows are uppercase, letter-spaced, and small. Text columns never exceed about 65 characters for answers and 75 characters for the custody introduction.

Layout uses a wide content container of about 80rem with page gutters that grow from 20 pixels on phones to 32 pixels on tablets and 64 pixels on desktop. Section padding is generous and fluid, roughly 80 to 128 pixels vertically. Grids collapse cleanly: two product panels become one column, four metrics become two then one, and footer link columns go from four to two.

## §2 Announcement bar and header

The announcement bar is a slim full-width strip, dark or lime-accented, centred text at small size: a bold lead-in such as "Leaderboard contest is live:" followed by "US$5,000 prize pool" and a "Details" link with a small arrow. It is one line on desktop and wraps to at most two centred lines on a phone. It does not dismiss, does not stick, and scrolls away.

Below it, the header sits over the hero's dark ground with a one-pixel bottom border in faint white. Left: the TideLedger wordmark in bold white, paired with a simple geometric mark — an open ledger drawn as two facing page shapes in a square. Centre on desktop: three quiet anchor links, "Exchange", "Range Markets", and "API", in white at reduced opacity, brightening to full white on hover. Right: a solid blue pill-or-slightly-rounded "Launch App" button with white text. On mobile the centre links disappear and only wordmark and launch button remain, the button shrinking but keeping a comfortable tap height of at least 44 pixels. Header height is roughly 72 to 88 pixels. The header is not sticky in this build; it scrolls away with the hero. A skip-to-content link appears on keyboard focus.

Buttons everywhere share one behaviour: on hover they lift three pixels, scale very slightly, gain a hard flat shadow beneath, and darken in colour; on press they drop two pixels, scale down a touch, and lose the shadow, giving a physical key-press feel. Secondary buttons are pale steel fills with ink text. Focus outlines are two-pixel brand blue with a clear offset.

## §3 Hero

The hero fills the first viewport below the header, minimum height close to the full screen height, with a full-bleed media placeholder behind everything: a dark, blue-toned moving scene of trading screens arranged inside a giant open ledger, a lone figure standing before it. The placeholder box is labelled accordingly, covers the whole hero, and carries a translucent black overlay of roughly forty percent so white text stays legible. A still poster version of the same scene is the fallback and the reduced-motion state.

Content is left-aligned in the wide container, vertically centred with generous top and bottom padding. The headline is two balanced lines at display size, white and bold: "The home of shared liquidity." then "Where serious capital trades." A short lead paragraph below, maximum width about 36rem, explains in one or two sentences that one shared order ledger sits behind many apps, so depth compounds instead of fragmenting. One primary blue button, "Start Trading", sits under the paragraph, optionally beside a quieter text link "Explore the API" with an arrow. A small lime status dot with monospace text such as "MARKETS OPEN — 24/7" may sit above the headline as an eyebrow.

Hero text enters as a choreographed sequence on load: headline lines rise and fade in with a stagger, then supporting details fade up in turn, overlapping the tail of the headline movement. The exact measured pattern is in the motion table. Nothing in the hero loops except the background media placeholder's implied movement and, if used, a blinking terminal cursor after the eyebrow text.

## §4 Metrics band

Directly under the hero, on white ground, a four-column band of figures with hairline separation. Each metric has a small line-art figure placeholder above or beside it (simple outlined shapes: stacked coins, a rising stepped line, a flame, a queue of dots), a large tabular value, and a two-line slate label. The fictional values are: "24h volume — $38.4M"; "Cumulative volume — 18B+"; "Tokens retired from trading fees — 112.4M"; "On the app waitlist — 98K+".

When the band scrolls into view, the line art draws itself in with a staggered stroke animation, then the numbers count up digit by digit in an odometer style — each digit column rolling upward and settling in sequence — while labels fade up line by line. Counting happens once; scrolling away and back does not replay it. On mobile the band becomes two columns, then a single stacked column on narrow phones, with values slightly smaller and figures shorter.

## §5 Product panels — Exchange and Range Markets

Two large panels sit side by side on desktop in a two-column grid with a wide gutter, each panel structured identically so they read as siblings: a capitalised product title, an image frame, a description paragraph, and a stack of bordered feature rows. The panels align on a shared subgrid so titles, images, and descriptions line up across the pair even when copy lengths differ.

The Exchange panel title is "EXCHANGE". Its image placeholder, aspect ratio about 876 by 490, shows a black-and-white collage of a suited figure holding an oversized ledger above their head against flat trading blue. Copy direction: one ledger, every venue; orders route through the same shared depth that powers the whole fictional ecosystem, giving tighter spreads without jumping between fragmented venues. Feature rows: "Trade on the greatest shared liquidity" and "The same ledger behind 15+ fictional apps".

The Range Markets panel title is "RANGE MARKETS". Its image placeholder, same aspect ratio, shows black-and-white hands cracking open a fortune cookie whose slip carries a price range, against the same flat blue. Copy direction: a prediction market where every price is tradable; quote any level, in any direction, across timeframes from one minute to two weeks. Feature rows: "Any price level, priced continuously across the whole range"; "Range positions — inside a band, or on either side of it"; "One shared pool takes the other side, so a quote is always there". A "Learn More" link with an arrow sits under this panel.

Feature rows are bordered rectangles with hairline pale-steel outlines, minimum height about 80 pixels, text vertically centred with comfortable padding. Images reveal on scroll with a clip wipe from top to bottom while the image inside settles from a very slight scale; titles and descriptions then rise and fade in lines, the second panel offset by a small delay behind the first. A centred call-to-action button may close the section. On mobile the panels stack, Exchange first, images full width, feature rows full width.

## §6 Programmatic access

A white section headed "Programmatic access" as an eyebrow, then a two-line section headline: "API and SDK access," / "from day one." A lead paragraph explains indexer endpoints and direct onboarding with no allowlist required to start reading the ledger, built for a desk running size or an automated agent trading on written rules. Two actions follow: a primary "Explore Docs" button and a quiet "Code repository" link, both pointing at example destinations.

Below, three numbered rows styled like folder tabs or ledger entries, each with a large monospace number, a title, and one sentence: "01 — API & SDK: place, cancel, and settle orders directly against the ledger." "02 — Indexer: historical fills, depth snapshots, and market data endpoints." "03 — Desks & automated strategies: direct onboarding for market makers, bots, and agent-driven trading." Rows are separated by hairlines, with the number in blue or slate and the title bold. As the section scrolls in, rows stagger upward: borders draw in, words fade in with a small stagger, and any small icons draw or fade last. A subtle parallax drift applies to the row stack while scrolling through, a few pixels at most. On mobile the number sits above the title and the actions stack full width.

## §7 Custody

A pale-tinted section — white washed with a little pale steel — headed by a two-line headline: "Your keys." / "Your capital." The introduction explains that funds settle on-chain and stay in the visitor's wallet until an order fills, with no house account holding deposits and no withdrawal queue, and that contracts are audited and bounty-protected. Keep all of this clearly fictional in wording.

Under the copy, a fact table in a narrow container of about 64rem: six rows, label left and value right, hairline borders, generous row height. Rows: "Custody model — Self-custodial"; "Settlement — On-chain, atomic"; "Live since — 2023"; "Audits — Audited"; "Bug bounty — Active"; "Network — Fictional test network". Below the table, a wide image placeholder at aspect ratio about 1584 by 672 shows black-and-white ledger-shaped keys hanging in numbered compartments, revealed with the same clip-wipe as the product images. A "Read the Audit" secondary button closes the section. On mobile, fact rows keep label and value on one line where possible, shrinking padding rather than stacking, and the image crops to a taller ratio while keeping the keys legible.

## §8 FAQ, news teaser, and closing call to action

The FAQ section is a two-column layout on desktop: a narrow left column with the headline "FAQs" and a tall portrait placeholder (a black-and-white figure holding an oversized question mark, about 479 by 587), and a wide right column with the accordion. Five questions, each a full-width row with a bold question, a square bordered toggle button containing a plus sign, and a hidden answer. Questions cover why shared liquidity matters; how range markets differ from fixed yes-or-no prediction markets; which regions cannot access the fictional platform (answer in generic terms, naming no real jurisdiction as fact); whether more exchange markets will be added; and which assets range positions currently support (answer with a fictional asset name). Opening a row turns its question and toggle blue, fills the toggle, collapses the plus into a minus by scaling its vertical stroke to zero, and animates the answer height open; closing reverses this slightly faster. Only the clicked row changes state; a "View all FAQs" link with an arrow sits below the list. Answer text is capped at about 65 characters per line with links in darker blue and underlined.

The news teaser is a compact band: headline "News and updates from TideLedger." on the left and a "View blog" link on the right, separated from neighbours by hairlines. No article cards are built; the band is a signpost only.

The closing call to action is centred on white or blue ground: a balanced two-line headline, "Start trading on the shared ledger."; below it a large illustration placeholder, aspect ratio about 826 by 803 and at most about 34rem wide, showing an open ledger displaying trading screens with a figure stepping toward its pages; below that, a chunky physical trading button, roughly 12 to 15rem wide, drawn as a raised key that visibly depresses while pressed — two stacked placeholder states, up and down, swapping instantly on press — labelled "Start Trading". The button is a real link to an example destination, focusable, with a white or blue focus outline depending on ground.

## §9 Footer

The footer is black. Its top area has the wordmark and a short attribution line on the left, and four link columns on the right: "Trade" (Launch App, API Access), "Build" (Docs, Code Repository), "Community" (Chat Server, Social), and "Resources" (Blog, FAQs, Audit, Bug Bounty, Media Kit). Column titles are quiet white; links are white at reduced opacity, brightening on hover, each at least 44 pixels tall. All destinations are example links.

The lower footer is a tall scene, minimum height roughly 24rem and scaling with viewport width: a layered crowd photograph placeholder — three cut-out layers of a black-and-white crowd, back, middle, and front — filling the width, darkened by a gradient that rises from transparent to near-black at the bottom. Legal text sits at the bottom over the gradient: a short risk disclaimer stating the fictional app is not available everywhere, trading involves risk including loss of capital, and nothing here is financial advice; beside it, small links "Privacy", "Terms", and "Contest Rules". As the footer scrolls into view, the crowd layers drift upward at slightly different rates for a shallow parallax, the front layer moving most. On mobile, link columns become two, the crowd scene stays tall enough for the legal text, and legal links wrap under the disclaimer.

## §8A Motion Table

Evidence order applied: observed browser animation events first, then stylesheet transitions and keyframes, then script literals, then live observation. Anything not measured is marked "not recorded" and must not be given an invented duration. Durations below are milliseconds converted from measured second values. A later CDP re-capture at 1440x900 and 390x844 confirmed genuine animation events in both viewports; the rows marked CDP-measured carry those exact durations and easings, and no other timing was changed on that evidence.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Hero headline lines | Rise and fade in, staggered by line | 900ms, 220ms stagger | Ease-out curve; supporting details overlap the tail |
| Page load | Hero supporting details | Fade up into place, staggered | 900ms, 180ms stagger, starting 300ms before headline ends | Ease-out curve |
| Page load | Header | Fade and settle from slight offset | 600ms | Strong ease-out |
| Scroll into view (top at 92% of viewport) | Body copy blocks | Lines rise 12px and fade, staggered | 900ms, stagger capped so total stays near 480ms | Ease-out; runs once |
| Scroll into view (top at 88%) | Metric line art | Stroke draw-in, staggered per figure | 950ms, 80ms stagger | Ease-in-out |
| Scroll into view | Metric artwork fallback | Rise 28px and fade | 650ms | Strong ease-out |
| After metric art | Metric counters | Odometer digit roll and settle, digit by digit | 1650ms base, 70ms digit delay, 130ms settle increment | Strong ease-out; tabular numerals |
| With counters | Metric labels | Lines fade up | 900ms, capped stagger | Ease-out |
| Scroll into view (top at 82%) | Product image frames | Clip wipe from top, image scale settles from 1.035 | 850ms wipe; 1000ms scale | Ease-in-out wipe, ease-out scale |
| After product image | Product title | Rise 12px and fade | 500ms | Ease-out; starts 350ms before image sequence ends |
| After product image | Product description lines | Rise 12px and fade, staggered | 900ms, 120ms stagger | Ease-out; starts 250ms before sequence ends |
| Between product panels | Second panel sequence | Delayed start behind first | 140ms offset on desktop | Not recorded on mobile |
| Scroll into view (top at 94%) | Product call to action | Rise 8px and fade | 450ms | Default ease; runs once |
| Scroll into view (top at 90%) | Numbered and FAQ rows | Whole row rises 18px and fades, staggered | 400ms, 70–130ms stagger | Ease-out |
| Scroll into view | Row borders | Clip reveal upward with fade | 260ms | Strong ease-out |
| Scroll into view | Row copy words | Word-by-word fade | 180ms, stagger amount 280ms | Gentle ease-out |
| Scroll into view | Row icons | Stroke draw or fade | 220–400ms depending on icon type | Ease-out |
| Scrolling through | Folder row stack | Parallax drift, scrubbed to scroll | Scrub smoothing 0.35; travel not recorded as time | Linear against scroll position |
| Scrolling through | Wide custody image | Parallax drift of about 14px desktop, 8px mobile | Scrub smoothing 0.3 | Linear against scroll position |
| Scrolling through | Section artwork accents | Parallax drift of about 8px desktop, 6px mobile | Scrub smoothing 0.3 | Linear against scroll position |
| Click / tap | FAQ answer open | Height expands, content fades in | 500ms | Ease-in-out |
| Click / tap | FAQ answer close | Height collapses, content fades out | 380ms | Ease-in-out |
| State change | FAQ plus icon | Vertical stroke scales to zero, forming a minus | 180ms | Ease-out, from stylesheet |
| State change | FAQ toggle colours | Background, border, and icon colour crossfade | 180ms | Ease-out, from stylesheet |
| Hover | Buttons | Lift 3px, scale 1.035, hard shadow appears, colour darkens | 200–220ms | Snappy cubic-bezier(.23,1,.32,1) for movement |
| Press | Buttons | Drop 2px, scale 0.97, shadow removed | 100ms | Same curve, shortened |
| Press | Closing trading key | Up-state image swaps to down-state | Not recorded — treat as instant | No transition measured |
| Hover | Header and footer links | Opacity / colour brightening | Not recorded | No duration measured; keep subtle |
| Idle | Terminal cursor in eyebrow | Blink on and off | 700ms cycle, infinite | CDP-measured: linear timing with steps(1) keyframe offsets; recorded on desktop and mobile |
| Hover | Link underline pseudo-element | Transform transition | 240ms | CDP-measured on desktop: cubic-bezier(0.23, 1, 0.32, 1) |
| Interaction / scroll pass | Product feature rows | Scale transition | 240ms | CDP-measured on desktop: ease-out |
| State change | Small inline icons | Transform transition | 160ms | CDP-measured on desktop: ease-out |
| Scroll into view | Footer crowd layers | Layers rise at different rates, scrubbed | Scrub smoothing 0.4; offsets about 1.5%, 4%, 7% | Linear against scroll position |
| Scroll into view | Closing illustration | Reveal treatment | Not recorded | Use the product image wipe pattern without claiming measurement |
| Resize | Split-line copy | Lines re-split and settle | Not recorded | Final state must remain readable at all widths |

General motion character: confident ease-out entrances, once-only scroll reveals, short physical button feedback, and slow scrubbed parallax measured in single-digit pixels. Nothing bounces, spins, or loops except the terminal cursor and the hero media. Reduced-motion requests disable all of it.

## Responsive

Three broad bands govern the layout. Below about 768 pixels everything is single column: header links hidden, hero headline near 34–60 pixels with a narrower description, metrics in two then one column, product panels stacked, FAQ portrait shrinking beside the headline before stacking, footer columns in two. Between about 768 and 1024 pixels, metrics sit four across at reduced size, product panels may remain stacked or pair up depending on width, the FAQ becomes two columns, and footer columns reach four. At 1024 pixels and above the full composition applies: centred header links, paired product panels on a shared subgrid, wide gutters, and the tallest footer scene. Breakpoints near 640, 768, 1024, 1280, and 1536 pixels fine-tune type and spacing; fluid clamp sizing does most of the work between them. Tap targets never drop below 44 pixels, body text never drops below 14 pixels, and no horizontal scrolling occurs at any width — wide images crop inside their frames rather than overflowing.

## What does not exist

There is no trading interface, order book widget, price chart, ticker tape, wallet button, login, sign-up, or account area. There are no article pages, blog index, FAQ index, documentation, or legal pages — those exist only as example links. There is no newsletter form, contact form, search, language switcher, theme toggle, cookie banner, consent dialog, popup, modal, toast, or chat widget. There are no testimonials, partner logos, team profiles, pricing tables, or roadmap. The announcement bar cannot be dismissed, the header does not stick, counters do not update after settling, and the accordion contains exactly five questions. If it is not described in this specification, do not build it.

## Build

Build as a single static page with semantic landmarks: announcement region, header, main with labelled sections, and footer. Use one stylesheet with custom properties for the seven palette values, fluid type scale, container widths, and section spacing. Use vanilla script only for: once-only scroll reveals with the timings in the motion table, the odometer counters, line-splitting for staggered copy (with a no-script fallback that shows final text), the accordion height animation, scrubbed parallax on the named elements, and reduced-motion checks that short-circuit all of it. Media are labelled placeholder boxes with fixed aspect ratios and object-fit behaviour described, so swapping in real assets changes nothing structural. All copy is the fictional copy directed above; write it in the same confident, full-stop-driven voice. Links point to example destinations; the only working navigation is in-page anchors and the accordion.

## Verify

Check the page at a desktop width near 1440 by 900 and a phone width near 390 by 844. Confirm: the announcement bar, header, and hero fit the first viewport with legible white text over the dark placeholder; counters animate once to their fictional values and rest without digit jitter; both product panels align on desktop and stack on mobile; feature rows, fact rows, and FAQ rows keep hairline borders at every width; the accordion opens and closes smoothly by mouse, touch, and keyboard, with the plus becoming a minus and the open state announced; buttons lift on hover, depress on press, and show a clear focus outline; the closing trading key visibly depresses; footer crowd layers drift at different rates and legal text stays readable over the gradient; no horizontal scrollbar appears; reduced-motion mode shows final states immediately with a still hero; and no banner, popup, form, or extra section exists anywhere on the page. Finally, confirm every link is an example destination and every number, name, and claim on the page is fictional.

---
title: Kova Field Studio
sourceUrl: https://zujistudio.com/
siteType: Agency & Studio
author: tole
tags: studio, black, portfolio, minimal, bracket
---

# Kova Field Studio

## Role

You are a front-end developer building a single-page site for Kova Field Studio, a fictional independent design studio: a black, minimal portfolio homepage with a fixed bottom bar and live clock, a hero dominated by a huge pale bracket-like symbol built from plus, underscore and cross marks, a short statement about design, a select-works list of large project rows with a floating preview box, a visual-feed section under a very large heading, a short studio statement, and a split pale-lavender-and-black footer with a barcode. Below the homepage footer, build one project page as a static second view. Add nothing that is not specified.

## Goal

One self-contained page that feels like a technical drawing left in a dark room: almost everything is black, the type is pale lavender-white, the labels are small and monospaced, and the only large gesture in the hero is an oversized bracket glyph assembled from typographic marks. The visitor reads the clock in the bottom bar, scans the project rows, sees two large feed images, and ends at a split footer that is half pale lavender and half black. All photography is labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional studio, projects, places, and copy written in this prompt.
- Keep the ground black from the hero through the second view; pale lavender is reserved for text, the hero symbol, one half of the footer, and placeholder panels.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero, project rows, preview box, and footer in their settled state with no cursor follower and no fade or slide.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@kova-field.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: project photograph" or "Placeholder: pale building with project name".
- The clock in the bottom bar is a live local-time clock; if scripting is unavailable it shows a fixed time and the page remains fully readable.
- No account area, checkout, signup form, or search field exists anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured values form the core palette; use exactly these for the ground, text, symbol, and footer split:

- Near-black `#050508`: the main page ground and the fixed bottom bar.
- Soft black `#080809`: raised black panels and the dark half of the split footer.
- Pale lavender-white `#e6e0f0`: main text, project names, and the hero bracket symbol.
- Cool pale lilac-grey `#e8e8f2`: secondary text and the pale building placeholder panel.
- Light violet `#d3c1f9`: the pale lavender half of the split footer.
- Bright pale violet `#d8bbff`: small accents, the barcode panel edge, and hover emphasis where specified.

Around those values, describe the rest in words: muted pink-grey inside the feed placeholder panels, mid grey for the small technical corner labels, plain white for the floating preview box, and black text wherever copy sits on a pale panel. There is no saturated brand colour anywhere; the contrast is black against lavender-white, with violet used sparingly.

Typography by character only: small labels, the clock, corner annotations, and footer microcopy use a plain monospaced style at small sizes with modest letter spacing. Headings and the visual-feed title use a large, light, clean sans-serif with tight leading, scaled fluidly from the viewport width so the feed heading can reach many times the base size. Project names use a medium-weight clean sans-serif, large enough that each row reads as a headline. Body statements use a regular clean sans-serif at a comfortable reading size with generous line height. Corners are mostly square; the preview box and placeholder panels keep sharp rectangular edges.

## Fixed bottom bar

A fixed black bar sits at the bottom of the viewport for the whole page, above all scrolling content, with a hairline top edge in dark grey. On the left, the wordmark "kova field studio" in small lowercase pale type. Near the centre, a live clock in monospaced figures showing hours and minutes, updating as time passes. On the right, three small links in a row: "Studio", "Visual Feed", and "contact;" — note the trailing semicolon on the last link, which is part of the label. The Studio link scrolls to the studio statement, Visual Feed scrolls to the feed section, and the contact link points to hello@kova-field.example. Hovering these links produced no obvious colour change in observation, so keep them visually steady on hover apart from a visible keyboard focus outline; do not invent a colour transition for them. The bar never hides on scroll and never moves to the top.

## Hero bracket symbol

The hero fills the first viewport and is mostly empty black. At its centre sits a huge pale bracket-like symbol assembled from typographic marks — plus signs, underscores, and cross marks arranged so the whole construction reads as an oversized bracket or clasp, many times taller than the body text, in pale lavender-white on black. Build it from real text characters in a monospaced arrangement, or from simple vector strokes that keep the same plus, underscore, and cross vocabulary; it is a symbol, not a logo image, and it carries no wordmark inside it. Small technical labels sit in the corners of the hero in tiny monospaced grey type, for example "KF—01 / IDENTITY SYSTEMS", "EST. 2019 — NORTH DISTRICT", and "SCROLL TO INDEX ↓", each fictional and purely annotative. A live clock reading also appears in the hero area in the same monospaced style. On first load the page may hold plain black briefly before the hero settles in; the exact load-in duration is not recorded, so either show the hero immediately or use a plain appearance with no invented timing. No photograph, gradient, or decorative shape competes with the symbol.

## Design statement

Below the hero, a short statement about design in large pale type on black, left aligned with wide margins, two or three lines at most: "Design is the quiet part of engineering. We make complex things feel obvious, and obvious things feel inevitable." A small monospaced eyebrow above it reads "POSITION — 01". Nothing else sits in this section: no button, no image, no list. The statement fades or slides into view on scroll in observation, fast and under about a second, but the exact duration is not recorded, so a plain appearance or a still block is acceptable; do not invent a timing for it.

## Select works

A section headed "SELECT WORKS" in small monospaced capitals, followed by a list of large project rows separated by hairline rules. Each row carries a project name in large medium sans-serif, a one-line description in smaller capitals beneath or beside it, and a small monospaced index number. The fictional rows are:

- "Helio Core" — "REIMAGINING A COMPACT FUSION STARTUP" and "TO FEEL CALM AND INEVITABLE."
- "Vanta Motors" — "AN ELECTRIC COUPÉ WITH NOTHING TO PROVE."
- "North Reactor" — "WAYFINDING FOR A PLACE THAT MUST NEVER CONFUSE."
- "Paper Signal" — "A PUBLISHING SYSTEM THAT PRINTS ITSELF."
- "Low Orbit" — "GROUND-STATION SOFTWARE FOR SMALL SATELLITES."

While the pointer moves around the works area, a large white rectangular preview box floats over the page near the pointer, showing the hovered project's moving preview; build that preview as a labelled placeholder panel reading "Placeholder: project preview film" that fades in and out at the measured timing in the motion table, never as real film. In earlier observation its image once failed to load and showed a broken-image mark in its corner, so the box must still look deliberate when its placeholder is empty: a plain white panel with the same label. A small crosshair mark appears over the hovered project and blinks in with stepped keyframes at the measured timing in the motion table. The floating box's own following timing is not recorded, so the box may simply appear beside the active row with no invented transition beyond the measured preview fade and crosshair blink. Selecting a row leads to that project's page; in observation the change took several seconds with the old list lingering, but that duration is not recorded and must not be recreated as a deliberate delay — navigate plainly, and for this build the Helio Core row scrolls to the second view below the footer. Rows are keyboard reachable, and the active row is announced clearly.

## Visual feed

A section introduced by a very large heading, "VISUAL FEED", set at poster scale in the light clean sans-serif so it spans nearly the full width of the page in pale lavender-white on black. Beneath it, two large project images sit side by side or stacked with a narrow gutter, each a muted pink-grey placeholder panel labelled "Placeholder: feed image — studio process" and "Placeholder: feed image — finished identity in place". Small monospaced captions under each panel give a fictional place and year, for example "NORTH DISTRICT, 2025" and "HARBOUR WORKS, 2024". The images fade or slide into view on scroll in observation; the exact duration is not recorded, so keep them still or use a plain appearance. No carousel, filter, or load-more control exists here.

## Studio statement

A short statement about the studio in large pale type, matching the design statement's measure: "Kova Field is a small studio for identity, interface, and the spaces between them. We work slowly, in the open, and finish what we start." A monospaced eyebrow reads "STUDIO — 02", and a small line beneath lists fictional capabilities in capitals separated by slashes: "IDENTITY / INTERFACE / WAYFINDING / PRINT". This is the target of the bottom bar's Studio link. No team photographs, client logos, or statistics appear in this section.

## Split footer

The homepage ends with a footer split into two halves. The left half is a pale lavender panel with black text: a barcode built from vertical black stripes of varying widths, labelled in tiny monospaced type "KF—INDEX—2026", a copyright line "© 2026 Kova Field Studio", and the contact address hello@kova-field.example. The right half is black with pale text: three social links in small monospaced capitals pointing to .example addresses, a short line "North District — by appointment", and a repeat of the clock. The split is a hard vertical edge with no gradient. Footer text links respond on hover at the measured timings in the motion table: background colour, text colour, outline width, and left and right padding transition together, so the link visibly swells sideways and inverts, and a transform and visibility change accompany the state change; keep the movement small and horizontal. The fixed bottom bar remains visible over the footer, so give the footer enough bottom padding that nothing is hidden behind it.

## Project page second view

Below the homepage footer, build the Helio Core project page as a static second view on the same black ground, introduced by a small monospaced label "PROJECT — 01 / SECOND VIEW". A large title "Helio Core" in the light clean sans-serif, a short statement beneath it: "A compact fusion startup needed to look less like a warning and more like a promise. We gave it a calm identity, a plain-spoken interface, and signage a visitor can read at a glance." Two label pairs follow in monospaced capitals: "ROLE — IDENTITY, INTERFACE" and "COMPLETED — 2025". Then one very large placeholder panel in cool pale lilac-grey labelled "Placeholder: pale building with the project name across its facade", wide enough to dominate the view. The same split footer closes the second view, with the same barcode, copyright line, and social links. No gallery, next-project link, or case-study body copy beyond the statement above exists here.

## Custom cursor follower

A small custom cursor element follows the pointer over the page: a compact pale mark whose opacity eases in and out at the measured timing in the motion table as it appears, moves between regions, and settles. In rendered observation its opacity travelled from fully transparent to nearly opaque while its position tracked the pointer across the bottom bar area. It never replaces the system pointer for keyboard users, it disappears entirely under reduced-motion preferences, and it must never block clicks on links or project rows. Its size, shape, and exact following lag beyond the measured opacity timing are not recorded, so keep it a simple small square or ring with no invented easing curve.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The custom cursor opacity, the project preview fade, the crosshair blink, and the footer link movement below were all observed in rendered form at desktop and mobile sizes; everything else from observation carries no measured duration and stays not recorded. The crosshair blink uses stepped keyframes at 0, 15, 25, 40, 50, 65, and 100 percent.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Custom cursor follower | Opacity eases in as the cursor mark appears and tracks the pointer | 475 ms | cubic-bezier(0.854, 0.018, 0.351, 0.837) |
| Hover | Project preview placeholder | Preview panel opacity fades in and out over the works area | 400 ms | cubic-bezier(0.055, 0.72, 0.165, 1) |
| Hover | Project crosshair mark | Crosshair blinks in with stepped keyframes | 370 ms | linear, steps(1) per keyframe |
| Hover | Footer text link | Background colour, text colour, outline width, and side padding transition together | 400 ms | cubic-bezier(0.055, 0.72, 0.165, 1) |
| Hover | Footer text link | Same properties settle back on the slower return | 800 ms | cubic-bezier(0.055, 0.72, 0.165, 1) |
| Hover | Footer text link | Transform shifts and visibility toggles with the state change | 800 ms | cubic-bezier(0.055, 0.72, 0.165, 1) |
| Load | Hero (whole page) | Page holds plain black for several seconds before the hero appears | not recorded | not recorded |
| Auto | Bottom-bar clock | Clock ticks as minutes pass | not recorded | not recorded |
| Scroll | Sections and project images | Sections and images fade or slide into view, fast, under about a second | not recorded | not recorded |
| Hover | Floating preview box position | Large white preview box follows the pointer over the works area | not recorded | not recorded |
| Click | Project row | Page change takes several seconds with the old list lingering | not recorded | not recorded |
| Hover | Bottom-bar links | No obvious colour change on hover | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the custom cursor opacity, the project preview fade, the crosshair blink, and the footer link transitions were all observed in rendered form across a page roughly 5692 px tall, so those behaviours must exist on small screens too; exact mobile spacing beyond that was not verified. Measured stylesheet breakpoints sit at 479 px, 767 px, and 991 px maximum widths, with a 768 px minimum-width variant. Below 767 px, keep the fixed bottom bar but shrink its type, let the wordmark and the three links share one line with the clock, scale the bracket symbol down so it never overflows horizontally, stack the two feed panels in one column, let project rows wrap their descriptions beneath the names, and stack the split footer halves vertically with the lavender half first. The visual-feed heading may wrap to two lines at small widths while staying at poster scale. Do not claim pixel-level mobile fidelity beyond these conservative choices, and ensure no horizontal scrolling at 390 px wide.

## What does not exist

- No light theme and no theme switch; the ground stays black outside the lavender footer half.
- No top navigation bar; navigation lives only in the fixed bottom bar.
- No shop, checkout, account area, signup form, or search.
- No real photography, film, logos, or external media; placeholders only.
- No team grid, client logo wall, statistics band, or testimonial section.
- No invented timings for the load-in, clock, scroll reveals, preview box, or page change.
- No additional projects, social links, or footer columns beyond the fictional sets above.

## Build

One self-contained page with semantic landmarks and sections in the stated order: hero, design statement, select works, visual feed, studio statement, split footer, then the project second view with its own split footer, all under the fixed bottom bar. Custom properties for the six measured palette values, fluid viewport-scaled display type, and transform and opacity for the measured cursor and footer-link motion. The bracket symbol is text or simple vector strokes, the barcode is a row of striped blocks, and the clock is a small script that degrades to a fixed time. Project rows and links are real anchors with visible focus states; the preview box is decorative and hidden from assistive technology, while each row's name and description remain readable without it.

## Verify

Check the finished page against this prompt: black ground throughout with the six measured palette values; fixed bottom bar with wordmark, live clock, and the three links including "contact;"; huge bracket symbol of plus, underscore, and cross marks with corner labels; five fictional project rows with a floating white preview placeholder; poster-scale visual-feed heading over two labelled panels; split lavender-and-black footer with barcode; Helio Core second view with role and completion labels and the pale building placeholder; custom cursor opacity easing in 475 ms, project preview fading in 400 ms, crosshair blinking in 370 ms, and footer link transitions at 400 ms and 800 ms, with every other duration left uninvented; no external media, no real brand names, and no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.

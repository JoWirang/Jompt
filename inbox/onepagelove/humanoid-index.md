---
title: Biped Atlas — A Visual Catalogue of Walking Machines
sourceUrl: https://humanoid-index.com
siteType: Tech & SaaS
author: tole
tags: catalogue, walking-machines, data-grid, filters, comparison
---

# Biped Atlas — A Visual Catalogue of Walking Machines

## Role

You are a front-end developer building a single-page visual catalogue of bipedal walking machines for a fictional project called Biped Atlas. The page is a working instrument, not a marketing landing page: a dense, quiet, white laboratory wall on which upright machines can be searched, filtered by form and status, rearranged into several layouts, opened one at a time for their measurements, saved, shuffled to at random, shared as a view, and set side by side for comparison. There is no hero photograph, no pricing band, no testimonial row, and no checkout. The drama comes from accumulation and arrangement — many small labelled figures, tabular numbers, pill-shaped controls, a slim left rail, and a stage that keeps reorganising itself around the visitor's choices.

Every machine, maker, place, price, date, and line of copy in this prompt is invented for the build. Use exactly the fictional names and figures given here and do not substitute real companies, real products, or real contact details. All photography, scene imagery, and three-dimensional views are labelled placeholder boxes; embed no external media and load nothing from a network. Links point only to in-page anchors or to addresses ending in .example.

In live order the page contains: a brief intro overlay in which a small circular mark and ring settle before the interface expands into place; a slim fixed left rail carrying the catalogue mark, layout actions, a credit line, and a Feedback control; category lane rows across the top of the stage showing form groups with their counts; a search field and filter controls; a main stage that can present the same collection as a grid of cards, as one large card at a time, as an arc of markers, and as a timeline of lanes; a detail panel that slides in for the selected machine with photo, scene, and model placeholders plus expandable statistics; a comparison tray and veil for setting two or more machines against each other; a small welcome card with a short guided tour on first arrival; and a slim credit rail at the foot of the left column. On a narrow screen the stage becomes a swipeable deck, one machine at a time, with a tabular position counter. Nothing else exists: no blog, no account system, no newsletter form, no shop, and no second page.

## Goal

One self-contained page that feels like a precision instrument catalogue printed on white paper and then made responsive to touch. The ground is white to very pale neutral grey, the ink runs from mid grey to near-black, hairline borders separate every control, and colour is almost entirely withheld so that the placeholder figure panels and the tiny status dots carry what little hue there is. Type is small and exact: a clean grotesque for interface labels, a tabular monospace character for every measurement so columns of figures align, and occasional technical display lettering — squared, pixel-built, or wide-tracked — used sparingly on card names and numerals to give each machine a slightly different mechanical accent. Controls are pills and small rounded rectangles with frosted, translucent white fills when they float over the stage. Motion is short, springy, and mechanical: cards scale and rise into the grid with staggered delays, panels slide and settle, a dice-like shuffle icon tumbles, year numerals flip, and markers pulse. Anything whose timing is not recorded in the motion table must rest settled; do not invent parallax, marquees, or page transitions.

## Rules

- Use only the fictional machines, makers, figures, and copy written in this prompt. The catalogue inventory below is exact in count: twenty-four machines.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, status dots, and selection colour; where a tint is needed, use opacity over one of the seven.
- Type is described by character only. Do not name or load any proprietary typeface; use generic grotesque, monospace, and squared display stacks to suggest the three voices.
- Motion must follow §8A. Timings there are taken first from rendered capture, then from measured stylesheet values, then from script literals. Anything not listed is not recorded and must rest settled.
- Respect reduced-motion preferences: show the catalogue settled at once, with no intro sequence, no flipping numerals, no pulsing markers, and no tumbling shuffle icon.
- All links point to in-page anchors or to .example addresses. The contact address is catalogue@biped-atlas.example.
- Do not build a cookie or consent banner of any kind, and do not add a marketing popup. The welcome card is a dismissible orientation card only.
- Every figure, photograph, scene, and model is a labelled placeholder box with a caption naming what would appear there. Never hotlink imagery.

## Replica Specification

## §1 Palette and type

Measured palette, seven values only: paper white #fff for the page ground and card faces; mist #fafafa for recessed panels and the stage wash; fog #f5f5f5 for hover fills and slider tracks; hairline #e5e5e5 for borders and dividers; muted grey #a3a3a3 for secondary labels, units, and disabled controls; graphite #525252 for body text and secondary figures; near-black #171717 for primary ink, active pills, and the catalogue mark. Status is shown by a small dot and a word, never by introducing new hues: use near-black for in production, graphite for prototype, muted grey for concept, research, anticipated, and discontinued, with the word always spelled out beside the dot so colour is never the only signal.

Type scale is compact. Interface labels sit around 11 to 13 px, body and card text around 13 to 14 px, card names around 16 to 20 px, and the selected machine's name in the detail panel around 24 px, with tight tracking on headings and wide tracking on small uppercase eyebrow labels. Line height is close: roughly 1.25 for headings and 1.5 for explanatory text. Every measurement — height, weight, speed, joint count, runtime, price, year — is set in the tabular monospace voice so digits line up in columns and never jitter when values change. Card names may rotate through three display characters across the collection: a squared technical grotesque, a pixel-built mono, and a wide-tracked geometric sans, always in near-black and never larger than the name requires. Eyebrow labels such as STATUS, USE CASE, and MEASUREMENTS are uppercase, letter-spaced, muted grey, and small.

Spacing follows a strict 4 px rhythm: 4, 8, 12, 16, 20, 24, 32, 40, 48, and 64 px steps. Cards and panels use small corner radii, controls are fully rounded pills or lightly rounded rectangles, and floating bars use a frosted translucent white fill with a hairline border and a soft, low shadow made from near-black at low opacity.

## §2 Intro overlay and welcome card

On arrival a plain white overlay holds only the catalogue mark — a small ring with a dot at its centre — near the middle of the viewport. The mark fades and scales in, a thin ring draws itself around it at low opacity, then the mark shrinks away as the whole interface expands from a slightly reduced, blurred state into its final position, the heads-up frame settling down from above and the bottom controls rising from below. The sequence is brief and must never block the catalogue: any click, tap, or key press dismisses it immediately, and with reduced motion it does not play at all. After the intro, a small welcome card may appear once, centred, over a dimmed backdrop, with the heading "A field guide to walking machines", two short sentences explaining that the stage can be rearranged and any machine opened for its measurements, a row of three tour dots, a Next control, and a Skip control. Stepping through the tour highlights, in turn, the layout controls, the filter rail, and the comparison tray, each with one sentence of guidance. Closing or skipping removes the card and it does not return during the session.

## §3 Left rail, category lanes, and search

A slim fixed rail runs down the left edge of the viewport on wide screens, frosted white with a hairline border. Near its vertical middle sits the ring-and-dot mark as a button; beneath it a stack of layout actions labelled Grid, Card, Arc, and Timeline, the active one filled near-black with white text; lower still a credit line in muted grey and a Feedback control that opens a small suggestion field with a Send control, confirming with a brief pill flash. A keyboard-shortcuts control opens a small panel listing the shortcuts: arrow keys move between machines, Enter opens the selected machine, Escape closes panels, and the letter keys for grid, card, arc, and timeline switch layouts.

Across the top of the stage sit the category lane rows: three wide, shallow buttons labelled Full Figure, Semi Figure, and Other Forms, each followed by its count in tabular figures, derived from the catalogue data. Selecting a lane filters the stage to that form group; selecting it again, or an All Forms control, restores the whole set. Beside or beneath the lanes sit a search field with the placeholder "Search machines" and a clear control that appears once text is entered, a Shuffle control marked with a two-dice glyph and the accessible label "Shuffle to a random machine", a Saved control showing a count of saved machines, and a Share control opening a small menu offering "Copy view link" and "Copy catalogue link", each confirming with a brief "Link copied" pill flash. Typing in search filters the stage immediately by machine name, maker, and use case, and an empty result shows a quiet centred message, "No machines match that search", with a Reset control. The top frame hides by sliding up when the visitor scrolls down through a long grid and returns on scroll up.

## §4 Filter rail

Below the lanes, or in a column beside the stage depending on width, sits the filter area: grouped controls on mist panels with hairline borders. The first group, STATUS, offers toggle pills labelled All, In Production, Prototype, Research, Concept, Anticipated, and Discontinued. The second group, USE CASE, offers All, Home, Industrial, Service, and Research. The third group, MEASUREMENTS, holds four range sliders labelled Height, Weight, Price, and Year, each with its current bounds shown in tabular figures at either end and a Reset control that restores the full range. A final group offers availability pills: Buy, Reserve, Apply for Beta, Enterprise Only, Not Yet for Sale, and Not for Sale. Selecting pills and moving sliders narrows the stage immediately; a small count line above the stage reads, for example, "24 machines" and updates as filters change, and a Clear All control appears whenever any filter is active. Active pills are filled near-black with white text; inactive pills are white with graphite text and a hairline border, warming to fog on hover.

## §5 The stage: grid and card layouts

The stage fills the remaining viewport on a white to mist wash, a full-height surface with no page scroll in the default view. In Grid layout the machines appear as cards in a responsive multi-column grid with even gutters. Each card holds a tall placeholder figure panel labelled with the machine's name and the words "figure placeholder", a status dot with its status word, the machine name in its display character, the maker in muted grey, and a compact row of tabular figures for height, weight, and year. Hovering a card lifts it very slightly and deepens its shadow; a small save toggle and a compare toggle appear at the card's corners on hover or focus. Clicking a card selects it and opens the detail panel. Cards arriving on load or after a filter or layout change scale up from well under full size while rising and fading in, each card delayed a little more than its neighbours so the grid assembles in a wave rather than all at once; the exact per-card delay pattern is recorded in §8A as a range, not a single step.

In Card layout one machine occupies the stage at a time: a large centred placeholder figure panel, the name set large, maker and status beneath, a row of headline measurements, and Previous and Next controls at the sides, with arrow-key support. Swapping to the neighbouring machine fades and shifts the panel a few pixels, and the name label cross-fades through a brief blur. A row of small dots or a tabular counter such as "07 / 24" shows position in the current filtered set.

## §6 The stage: arc and timeline layouts

In Arc layout the filtered machines are arranged as markers along a shallow arc across the stage, like instruments on a curved bench. Each marker is a small disc with the machine's initials or a tiny figure glyph; the centred marker is enlarged and its name, maker, and headline figures are shown in a label beneath the arc, while neighbours shrink and fade with distance from the centre. Dragging, scrolling, or using arrow keys rotates the arc so a new machine takes the centre, markers sliding along the curve and labels cross-fading. A soft ring behind the centred marker pulses gently to show focus. Selecting the centred marker opens the detail panel.

In Timeline layout the machines become horizontal lanes grouped by year of first appearance, earliest at the top. Each lane is a row with the year set in tabular figures at the left, a hairline rule running across, and the machines of that year placed along it as small labelled chips with status dots. Hovering a chip raises it slightly and shows its maker; clicking opens the detail panel. When the timeline is entered or the year filter changes, the year numerals flip in around their horizontal axis, one lane after another. Lanes with no machines in the filtered set are omitted entirely rather than shown empty.

## §7 Detail panel, statistics, and comparison

Selecting any machine opens a detail panel that slides in from the left on wide screens and rises as a drawer from the bottom on narrow ones, over a lightly dimmed stage. The panel head shows the status dot and word, the machine name large, the maker, place, and year in muted grey, and controls to save the machine, add it to comparison, share this view, and close the panel. Below is a media area with three switchable placeholders labelled Photo, Scene, and Model: Photo is a tall figure placeholder; Scene is a wider placeholder showing the machine in a labelled room setting; Model is a placeholder with a slowly rotating ring glyph, an Auto-rotate toggle, and a Pause Rotation control, standing in for a three-dimensional view. Switching media cross-fades the placeholder and its caption, with the incoming panel revealed by a growing clip where the layout allows.

Beneath the media, a statistics block lists Height, Weight, Walking Speed, Joint Count, Payload, Runtime, and Price, each as a label in muted grey and a tabular figure in near-black, with a hairline rule between rows and a small bar showing where the value sits within the catalogue's range for that measurement. An Expand Stats control reveals further rows — Actuation, Sensing, Availability, and Notes — and becomes Collapse Stats; expanding animates the block open smoothly rather than snapping. An info toggle shows or hides a short paragraph about the machine. Previous and Next controls at the panel foot move through the filtered set without closing the panel.

Comparison begins from any card or panel: adding a machine places it in a comparison tray fixed at the bottom of the stage, showing small labelled thumbnails with remove controls and a Compare control once at least two machines are present. Opening comparison raises a veil over the stage with the chosen machines in columns, their placeholder figures aligned at a common ground line so heights can be judged, and the same measurement rows aligned across columns with the strongest value in each row set in near-black and the rest in graphite. A Copy Comparison control confirms with the same brief pill flash as sharing. Closing the veil returns to the stage with the tray intact; clearing the tray empties it with a small rising-and-fading motion of its close glyph.

## §8 Catalogue inventory

Twenty-four fictional machines, in catalogue order. Heights in centimetres, weights in kilograms, speeds in kilometres per hour, joint counts as whole numbers, payloads in kilograms, runtimes in hours, prices in fictional catalogue dollars or the availability wording shown. Each entry also carries the one-sentence note used in its detail panel.

1. Alder One, by Northfield Robotics, Reykjavik Works — Full Figure, In Production, Industrial, 2021, 172 cm, 68 kg, 5.2 km/h, 38 joints, 20 kg payload, 4 h runtime, $148,000. "A warehouse walker built around a single cast pelvis and swappable shin modules."
2. Bracken, by Holloway Dynamics, Leeds — Full Figure, Prototype, Research, 2023, 158 cm, 54 kg, 3.8 km/h, 34 joints, 8 kg payload, 2.5 h runtime, Not Yet for Sale. "A tendon-driven research frame that trades speed for unusually quiet footsteps."
3. Cinder Step, by Vardaman Labs, Austin — Full Figure, In Production, Service, 2022, 165 cm, 61 kg, 4.6 km/h, 36 joints, 12 kg payload, 5 h runtime, $96,500. "A lobby and ward assistant with a soft shell and a tray-rated forearm."
4. Dunlin, by Marsh & Vale, Rotterdam — Semi Figure, Concept, Home, 2025, 141 cm, 39 kg, 2.9 km/h, 29 joints, 5 kg payload, 6 h runtime, Reserve. "A small domestic helper drawn around rounded, furniture-friendly forms."
5. Emberline, by Kestrel Automation, Osaka — Full Figure, In Production, Industrial, 2020, 181 cm, 84 kg, 6.1 km/h, 42 joints, 30 kg payload, 3.5 h runtime, $212,000. "A heavy plant-room walker with heat-shielded legs and a tool rail at the hip."
6. Fenwick, by Alder & Crowe, Bristol — Semi Figure, Research, Research, 2019, 149 cm, 47 kg, 3.1 km/h, 31 joints, 6 kg payload, 2 h runtime, Not for Sale. "A university balance platform famous in the catalogue for its recovery hops."
7. Gullwing, by Sora Mechanics, Busan — Full Figure, Prototype, Service, 2024, 169 cm, 59 kg, 5.8 km/h, 40 joints, 10 kg payload, 4.5 h runtime, Apply for Beta. "A delivery walker whose shoulder panels fold flat against its back."
8. Harrow, by Tiller Works, Winnipeg — Full Figure, In Production, Industrial, 2018, 188 cm, 97 kg, 4.4 km/h, 36 joints, 45 kg payload, 3 h runtime, Enterprise Only. "The tallest machine in the catalogue, built for yards, depots, and winter work."
9. Iona, by Bellweather Studio, Glasgow — Semi Figure, Concept, Home, 2026, 152 cm, 44 kg, 3.4 km/h, 33 joints, 7 kg payload, 7 h runtime, Reserve. "A calm household concept with a fabric-covered torso and silent heel strike."
10. Juniper, by Cascade Robotics, Bend — Full Figure, Prototype, Home, 2024, 160 cm, 52 kg, 4.1 km/h, 35 joints, 9 kg payload, 5.5 h runtime, Apply for Beta. "A home prototype that carries laundry baskets and opens lever handles."
11. Kite Runner Nine, by Aral Systems, Almaty — Other Forms, Research, Research, 2022, 175 cm, 63 kg, 7.3 km/h, 30 joints, 4 kg payload, 1.5 h runtime, Not for Sale. "A stripped sprint frame; the fastest walker in the catalogue and the least practical."
12. Lowther, by Pennine Dynamics, Sheffield — Full Figure, Discontinued, Industrial, 2016, 170 cm, 78 kg, 3.9 km/h, 28 joints, 25 kg payload, 2 h runtime, Not for Sale. "An early factory walker retired after its gearbox supplier closed."
13. Marigold, by Solace Health Machines, Lyon — Full Figure, In Production, Service, 2023, 157 cm, 50 kg, 3.6 km/h, 37 joints, 8 kg payload, 8 h runtime, $88,000. "A care-setting assistant tuned for slow, predictable movement around people."
14. Nettle, by Bramble Labs, Portland — Semi Figure, Prototype, Research, 2025, 146 cm, 41 kg, 4.9 km/h, 39 joints, 5 kg payload, 3 h runtime, Not Yet for Sale. "A small, springy frame used to test ankle compliance on rough ground."
15. Osprey, by Halden Marine Systems, Bergen — Full Figure, In Production, Industrial, 2021, 179 cm, 88 kg, 5.0 km/h, 41 joints, 35 kg payload, 4 h runtime, $196,000. "A dockside inspector with sealed joints and a mast of cameras at the shoulder."
16. Pell, by Tern & Co, Hobart — Semi Figure, Concept, Service, 2026, 155 cm, 46 kg, 4.0 km/h, 32 joints, 11 kg payload, 6.5 h runtime, Reserve. "A retail concept that restocks low shelves and greets at the door."
17. Quill, by Vantage Microsystems, Taipei — Other Forms, Research, Research, 2020, 138 cm, 33 kg, 3.3 km/h, 44 joints, 3 kg payload, 2.5 h runtime, Not for Sale. "The smallest machine here, built to study finger and wrist dexterity."
18. Rowan, by Northfield Robotics, Reykjavik Works — Full Figure, In Production, Home, 2024, 163 cm, 57 kg, 4.3 km/h, 36 joints, 10 kg payload, 6 h runtime, $119,000. "A domestic sibling of Alder One with softer hands and a quieter gait."
19. Sorrel, by Greenmantle Automation, Cork — Semi Figure, Anticipated, Home, 2027, 159 cm, 49 kg, 4.2 km/h, 35 joints, 9 kg payload, 7.5 h runtime, Reserve. "An announced home walker promising a full evening on one charge."
20. Tammany, by Empire Foundry, Pittsburgh — Full Figure, Discontinued, Service, 2015, 174 cm, 92 kg, 3.2 km/h, 26 joints, 15 kg payload, 1.8 h runtime, Not for Sale. "A grand, heavy greeter from the catalogue's first decade, kept for the record."
21. Umber, by Kalahari Systems, Windhoek — Full Figure, Prototype, Industrial, 2024, 177 cm, 81 kg, 5.6 km/h, 38 joints, 28 kg payload, 5 h runtime, Enterprise Only. "A desert-site walker with dust-sealed hips and a sunshade sensor brow."
22. Vesper, by Nocturne Robotics, Tallinn — Full Figure, In Production, Service, 2022, 166 cm, 60 kg, 4.8 km/h, 39 joints, 13 kg payload, 9 h runtime, $132,500. "A night-shift patrol and inventory walker with the longest runtime listed."
23. Wren, by Bellweather Studio, Glasgow — Semi Figure, Prototype, Home, 2025, 144 cm, 38 kg, 3.7 km/h, 34 joints, 6 kg payload, 5 h runtime, Apply for Beta. "A light household prototype that folds at the waist to charge under a shelf."
24. Yarrow, by Steppe Dynamics, Ulaanbaatar — Other Forms, Anticipated, Industrial, 2027, 183 cm, 90 kg, 6.4 km/h, 43 joints, 40 kg payload, 4.5 h runtime, Not Yet for Sale. "An announced heavy walker aimed at rail yards and open-pit sites."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Rendered capture at desktop width recorded the intro sequence, the staggered card assembly, and the hover and press transitions below; at phone width it recorded the deck swap. Durations are the measured values; where a behaviour was seen but no timing could be measured, the timing is stated as not recorded and the build should keep it brief and settled rather than inventing a number.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Intro mark | Fades in while scaling from about seven-tenths to full size, settling at low opacity | 600 ms, after a 350 ms delay | cubic-bezier(.16,1,.3,1) |
| Page load | Intro ring | Thin ring draws itself around the mark at low opacity | 700 ms, after a 350 ms delay | cubic-bezier(.33,1,.68,1) |
| Intro end | Intro mark | Fades out while scaling up slightly | 350 ms | cubic-bezier(.55,0,1,.45) |
| Intro end | Intro ring | Fades away | 300 ms | not recorded |
| Intro end | Whole interface | Expands from a reduced, blurred state to full size and sharpness | 700 ms | cubic-bezier(.16,1,.3,1) |
| Intro end | Heads-up frame | Settles down from above, slightly reduced, with blur clearing | 850 ms, after a 150 ms delay | cubic-bezier(.16,1,.3,1) |
| Intro end | Bottom controls | Rise from below with blur clearing | 850 ms, after a 150 ms delay | cubic-bezier(.16,1,.3,1) |
| Page load | Card labels and meta rows | Fade in after the cards begin assembling | 550 ms, after a 500 ms delay | not recorded |
| Page load, filter, or layout change | Grid cards, transform | Scale and rise into place, staggered card by card with delays roughly between 200 and 560 ms | 600 ms | not recorded |
| Page load, filter, or layout change | Grid cards, opacity | Fade in on the same stagger as the transform | 330 ms | not recorded |
| Media or panel reveal | Clipped panel | Reveals through a growing clip | 520 ms | not recorded |
| Layout change | Resizing columns and frames | Width, height, and edge positions ease to their new geometry | 260 ms | not recorded |
| First arrival | Welcome backdrop | Fades in | 420 ms | cubic-bezier(.16,1,.3,1) |
| First arrival | Welcome card | Rises 8 px, scales from just under full size, blur clears | 600 ms, after a 60 ms delay | cubic-bezier(.16,1,.3,1) |
| Card swap | Single-card panel | Fades in while shifting down 4 px into place | not recorded | not recorded |
| Card swap | Machine name label | Cross-fades through a brief 2 px blur at mid-swap | not recorded | not recorded |
| Deck swipe, narrow screen | Deck card | Fades in rising 5 px as the next machine takes the stage | 240 ms | not recorded |
| Layout change | Arc label | Slides in from 8 px to the side while fading | 280 ms, after a 40 ms delay | cubic-bezier(.16,1,.3,1) |
| Idle, arc layout | Centred marker ring | Pulses between full and reduced opacity while scaling up about a third | not recorded | not recorded |
| Timeline entry | Year numerals | Flip in around the horizontal axis from edge-on | not recorded | not recorded |
| Shuffle pressed | Dice glyph, first die | Tumbles: rises 4 px rotating one way, settles rotating back | 520 ms | cubic-bezier(.22,1,.36,1) |
| Shuffle pressed | Dice glyph, second die | Mirrored tumble, starting slightly later | 520 ms, after a 40 ms delay | cubic-bezier(.22,1,.36,1) |
| Share or copy confirmed | Confirmation pill | Flashes in then fades away | 240 ms | cubic-bezier(.2,.8,.2,1) |
| Info toggled | Info paragraph | Fades in rising 2 px | 180 ms | cubic-bezier(.2,.8,.2,1) |
| Mark menu opened | Mark menu | Scales from just under full size, dropping 4 px into place | 180 ms | cubic-bezier(.4,0,.2,1) |
| Detail opened | Detail panel | Slides in from the side | 340 ms | cubic-bezier(.22,1,.36,1) |
| Detail opened | Panel content | Fades in after the panel | 220 ms | not recorded |
| Detail opened, narrow screen | Bottom drawer | Rises 48 px into place | 320 ms | cubic-bezier(.22,1,.36,1) |
| Stats expanded | Statistics block | Opens smoothly from its collapsed height | 500 ms | cubic-bezier(.16,1,.3,1) |
| Stats expanded | Revealed rows | Rise 12 px while fading in | 500 ms | cubic-bezier(.16,1,.3,1) |
| Sub-navigation shown | Layout sub-bar | Fades in | 280 ms | not recorded |
| Hover | Cards, pills, chips, rail actions | Background, colour, border, and shadow shifts | 150 to 220 ms | cubic-bezier(.33,1,.68,1) |
| Hover | Small round controls | Scale up by about a tenth | 200 ms | not recorded |
| Press | Pill controls | Slight scale settle with a soft overshoot | 320 ms | cubic-bezier(.34,1.56,.64,1) |
| Scroll down | Top frame | Slides up out of view; returns on scroll up | 1100 ms | cubic-bezier(.22,1,.36,1) |
| Idle | Status dot halo | Expanding ping ring fading to nothing, repeating | 1000 ms, repeating | cubic-bezier(0,0,.2,1) |
| Comparison opened | Comparison close glyph | Rises 42 px scaling from under half size, settling at reduced opacity | 360 ms | cubic-bezier(.34,1.56,.64,1) |
| Scene media shown | Scene placeholder | Reveals through a growing circular mask | not recorded | not recorded |
| Loading or busy | Small spinner glyph | Continuous rotation | not recorded | not recorded |

## Responsive

At desktop width the left rail is fixed and slim, the category lanes run across the top of the stage, the filter groups sit in a column or wrapped band, the grid runs to several columns within a full-height stage, the detail panel slides from the left without covering the whole stage, and the arc layout has room for a wide curve with many markers. Breakpoints measured in the stylesheet fall at 640, 768, 960, 1024, 1280, 1536, 1600, 2000, and 2400 px, with a distinct narrow treatment below 768 px; use these as the points where columns, rail position, and panel behaviour change, and let very wide screens simply gain more grid columns and a wider arc rather than larger type.

On a narrow phone-width screen the left rail collapses into a compact top row with the mark and layout control; the category lanes compress to a single scrollable row; the filter groups become a horizontally scrollable strip of pills with the sliders stacked beneath; and the stage becomes a deck — one large machine card at a time, swiped or stepped through with Previous and Next controls, a tabular counter such as "01 / 24" at the foot, and the deck swap motion from §8A. The card layout keeps its large placeholder with controls at the lower corners; the arc narrows so fewer markers are visible at once with the centred label beneath; timeline lanes keep the year at the left and let chips wrap; and the detail panel becomes a bottom drawer rising over the stage with its own close control always reachable. Touch targets stay at least 40 px tall, tabular figures never shrink below 11 px, and no horizontal scrolling is needed outside the filter and lane strips. Reduced-motion preferences remove the intro, flips, pulses, and tumbles at every width.

## What does not exist

There is no marketing hero, no pricing table, no testimonial or logo row, no blog or news section, no account or sign-in, no checkout or payment flow, no newsletter signup, no comment system, no cookie or consent banner, no marketing popup, and no second page. Machines cannot actually be bought, reserved, or applied for inside the page; those words appear only as availability labels. The model view is a labelled placeholder with a rotating ring glyph, not a real three-dimensional scene, and no real photography, video, map, or external asset is loaded. Search and filters work only over the twenty-four fictional machines listed here. Anything not described in this specification should not be added.

## Build

Build one self-contained page with inline styles and script and no external requests. Structure it as: intro overlay; fixed left rail with mark, layout actions, credit line, and Feedback control; category lane rows with derived counts; search, shuffle, saved, share, and shortcuts controls; filter area with status, use-case, measurement sliders, and availability groups; stage section containing the four layout presentations — grid, single card, arc, and timeline — of which one is visible at a time, plus the narrow-screen deck; detail panel with media switcher and expandable statistics; comparison tray and veil; welcome card with tour; and the slim credit line reading "Biped Atlas — a fictional catalogue. Corrections to catalogue@biped-atlas.example." Keep a single data array of the twenty-four machines with every field named in §8, and derive the lane counts, count line, filter bounds, statistic range bars, timeline lanes, and comparison columns from that array so the page stays internally consistent. Search, lanes, pills, and sliders all filter the same derived set, and every layout renders from that set. Selection, saved items, and comparison membership are plain in-page state. Keyboard support covers arrow-key movement, Enter to open, Escape to close, and layout letter keys, with visible focus rings in near-black. Placeholder figure panels are mist-filled boxes with a hairline border, a simple upright figure glyph drawn with borders or inline shapes, and a caption naming the machine and the placeholder kind. Honour the seven-colour palette, the three type voices, the 4 px spacing rhythm, and the motion table exactly; where the table says not recorded, keep the change instant or near-instant and settled.

## Verify

Check that the page loads with no external requests and no console errors; that the intro dismisses on any input and is absent under reduced motion; that search, each category lane, each pill group, and each slider narrow the stage and update the count line, and that Clear All and Reset restore all twenty-four machines; that all four layouts render the same filtered set and the active layout action is filled near-black; that opening any machine shows its correct fictional figures, that Photo, Scene, and Model placeholders switch cleanly, and that Expand Stats reveals and hides the extra rows; that saving updates the saved count, that shuffle selects a machine from the filtered set with the tumbling dice, and that share, copy, and feedback actions flash their confirmation pill; that comparison requires at least two machines, aligns their figures at a common ground line, and emphasises the strongest value per row; that the welcome tour steps through its three highlights and Skip dismisses it for the session; that at phone width the stage becomes a one-card deck with a correct position counter, the detail panel becomes a bottom drawer, the filter strip scrolls sideways, and nothing else scrolls horizontally; that keyboard navigation and visible focus work throughout; that only the seven palette hex values appear anywhere in the build; and that no real company, product, person, or contact detail appears anywhere on the page.

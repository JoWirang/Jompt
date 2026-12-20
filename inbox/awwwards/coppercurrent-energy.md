---
title: Coppercurrent Energy
sourceUrl: https://axiom-power-template.webflow.io/
siteType: Business & Services
author: tole
tags: energy-platform, dark-theme, orange-accent, statistics, project-cards
---

# Coppercurrent Energy

## Role

You are a front-end developer building the website of Coppercurrent Energy, a fictional energy platform company that designs, builds, and operates solar generation, battery storage, and grid intelligence systems. The site has two views. The homepage is the primary build: a narrow centred top navigation bar, a full-width dark hero with a large headline on the left and a large equipment panel on the right, a slide counter with a small pause button in the hero's top-right corner, a thin horizontal ticker strip, a platform statement, three capability cards, a large statistics row, a delivery statement, three horizontal project cards, a principle statement with a closing line, and a bright orange footer carrying an oversized black wordmark. The second view is a systems page, reached from the navigation: a large heading, a short statement, a metering note, the same four statistics, a list of four system items, and the same orange footer. No real photography or video is loaded anywhere: every image area is a labelled placeholder box in a flat muted tone, and no video or audio element exists.

## Goal

The site should feel like an instrument panel that learned to sell. Near-black grounds, white and pale grey text, and one hot orange doing all the signalling: the contact button, a chip on one capability card, and the entire footer. Type is a clean geometric sans throughout, with a large bold headline, small wide-spaced uppercase labels, and statistics set big enough to read across a room. The footer flips the scheme completely — bright orange ground, black text, and the company name set so large it becomes architecture. Motion is minimal and mechanical: the header wordmark dims slightly under the pointer, an in-page navigation link slides and brightens as it becomes current, card borders warm in colour on narrow screens, and slider arrows fade in and out. Everything else rests settled and fully readable; nothing counts up, drifts, or chases the scroll.

## Rules

- Use only the fictional company name, project names, statistics, and copy in this prompt. Invent no further clients, prices, dates, awards, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The hero shows its first slide with the counter reading "1/5" and a small pause button. No auto-advance interval or crossfade timing was recorded, so the hero rests on that first slide and the pause button is inert.
- The ticker strip is static text, repeated across the strip. It does not scroll, drift, or loop.
- Statistics render as final static values. No count-up animation exists.
- Sections and cards render in their final visible state. No scroll-triggered fade or slide is built.
- The only working movements are opening the systems view from the navigation and returning to the homepage view. "Projects", "About", "Talk to us", "Explore the platform", and "Why it matters" are inert and navigate nowhere.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Seven measured colours carry the identity, and they are all oranges, creams, and peaches — the dark grounds and pale text around them are colour words only:

- `#ff4d00` — the primary bright orange: the contact button, the capability card chip, and the full footer ground.
- `#ff6b1f` — a lighter, hotter orange for hover and highlight moments against the dark ground.
- `#e04300` — a deeper orange for pressed or secondary accent states.
- `#7f2600` — dark orange-brown, used for text and detail on the orange footer where pure black would be too harsh, and for shadowed accent areas.
- `#ad3400` — a mid burnt orange bridging the bright accents and the dark brown.
- `#efe4cc` — warm cream, used for pale label text and light placeholder tones.
- `#ffd9c4` — pale peach, used for soft highlights and the lightest placeholder panels.

Everything else is a colour word, never a further hex value. The page ground is near-black, text is white and pale grey, and placeholder panels use muted grey-green and beige tones described in words. The footer ground is the primary orange with black text and an oversized black wordmark. Placeholder labels sit centred on their panels in white or black at partial opacity, whichever reads against the tone.

Type is one clean geometric sans in two registers. Headlines are large, bold, and tight, set in white against the near-black ground, with the hero headline the largest text on the homepage and the footer wordmark larger still. Labels, the ticker text, card categories, and statistic captions are small, uppercase, and wide-spaced. Body copy and card text are regular weight and pale grey. A monospace voice appears only in small technical details such as the slide counter and statistic units, giving the numbers an instrument-readout feel. Corners are mostly square and technical; buttons are simple rectangles or lightly rounded pills, and cards are flat panels separated by hairline borders rather than shadows.

## Header

A narrow centred navigation bar sits at the top of both views. On the left is the wordmark "Coppercurrent Energy" in small plain lettering, with a small mark beside the name. In the centre or right are four text links in a row: "Overview", "Systems", "Projects", and "About". At the right end is a bright orange button reading "Talk to us". The bar's ground is near-black, matching the page, with white link text.

"Systems" opens the systems view and "Overview" returns to the homepage view; those are the only two working header elements. "Projects" and "About" are inert: clicking them does nothing and navigates nowhere. "Talk to us" is likewise inert, and hovering it produces no clearly visible change, so it renders static in its orange resting state. Hovering the wordmark dims it from full opacity to 0.7 and back, over 240 ms with the easing cubic-bezier(0.77, 0, 0.175, 1) — a quick, soft dim rather than a colour change. The header does not shrink, stick, or change shape on scroll; it scrolls away with the page like ordinary content, and there is no search field anywhere in it.

## Hero

The homepage opens with a full-width dark hero. On the left, a large bold white headline reads: "Energy is not a single asset. It is the whole network — metered, proven, and built for decades." Beneath it sit two buttons side by side: "Explore the platform" and "Why it matters", both inert, navigating nowhere. On the right is a large placeholder panel representing a dark metal equipment cabinet, labelled in plain words, for example "Hero panel: dark equipment cabinet". The panel is a flat muted tone with its label centred at partial opacity; it carries no photograph and no video.

In the hero's top-right corner sit a small slide counter reading "1/5" in the monospace voice and a small pause button beside it. The counter implies a five-slide carousel, but no auto-advance interval or crossfade duration was recorded, so the hero rests permanently on its first slide: the headline, buttons, and panel described above are the whole hero, the counter never changes, and the pause button is inert. Do not invent further slide copy, further panels, or a timed rotation. Hovering any part of the hero changes nothing except, on narrow screens, the border colour of a promotional card edge, which warms over 300 ms with the easing cubic-bezier(0.77, 0, 0.175, 1).

## Ticker strip

Directly below the hero runs a thin horizontal strip carrying one repeated phrase in small wide-spaced uppercase lettering: "TESTED OUTDOORS, NOT JUST INDOORS", repeated enough times to fill the strip's width. The strip is a hairline-bordered band on the near-black ground with pale text. It is completely static: the phrase does not scroll, drift, marquee, or loop in either direction, and hovering it changes nothing. Its job is rhythm, not motion — a ruled line of type separating the hero from the platform statement below.

## Platform statement

Below the ticker, a large statement heading reads: "One platform, three ways to build — a single contract, a single accountable partner, and one energy system answerable from end to end." It is set in the bold geometric sans, white on near-black, spanning most of the content width in a few large lines. There is no body copy beneath it and no button; the three capability cards that follow are its explanation. The heading renders in its final visible state and does not animate on scroll.

## Capability cards

Three cards sit in a row beneath the platform statement, each a flat dark panel with a hairline border, a placeholder image area at the top, a title, and a short line beneath:

- "Utility-scale solar" with the line "Proven at utility scale", its image area carrying a small bright orange chip in one corner.
- "Energy storage" with the line "Grid-connected battery systems".
- "Energy intelligence" with the line "Data, control, and forecasting".

Each image area is a labelled placeholder box in a muted grey-green or beige tone, for example "Card panel: solar field", "Card panel: battery containers", and "Card panel: control dashboard". Titles are bold white; the lines beneath are pale grey. The cards are not links: clicking them does nothing, and no hover lift, zoom, or reveal is built. On narrow screens their borders warm in colour over 300 ms with the easing cubic-bezier(0.77, 0, 0.175, 1) when touched or hovered, matching the recorded card-border transition; on wide screens they rest still.

## Statistics

A section heading reads "Built for the numbers that matter", followed by a row of four large statistics, each a big bold figure with a small uppercase caption beneath:

- "99.1%" — "Fleetwide uptime"
- "21,800 MWh" — "Battery capacity installed"
- "4.2 GWh" — "Annual generation delivered"
- "98.6%" — "Systems availability"

The figures are the largest text in the body of the page, white on near-black, with the units set smaller beside them in the monospace voice. They render as these final values immediately and permanently: no count-up, no odometer roll, and no scroll trigger exists. Hairline dividers separate the four statistics, and the row reads like a row of instrument readouts.

## Delivery statement

Below the statistics, a single large heading reads: "From first survey to grid connection — and everything after." It stands alone on the dark ground with generous space around it, bold and white, acting as a hinge between the numbers above and the projects below. No body copy, button, or image accompanies it, and it does not animate.

## Projects

A heading reads "Real outcomes. Real projects.", followed by three horizontal project cards stacked vertically. Each card pairs a wide placeholder panel with a project name and a capacity figure:

- "Aldermoor Battery Farm" — "230 MWh capacity"
- "Kestrel Vale Solar Park" — "175 MW capacity"
- "Northfield Grid Hub" — "115 MWh capacity"

Each panel is a labelled placeholder box in a muted tone, for example "Project panel: battery farm at dusk", "Project panel: solar park rows", and "Project panel: grid substation". Project names are bold white, capacities are pale grey with the unit in the monospace voice. The cards are not links and open nothing; no hover zoom or caption reveal is built. On narrow screens, as with the capability cards, a card's border warms in colour over 300 ms with the easing cubic-bezier(0.77, 0, 0.175, 1) under touch or hover.

## Principle statement

The homepage body closes with a large statement: "Built on one principle — if it is not metered, it cannot be managed, so we meter everything." Beneath it, set apart as a closing line, is the shorter echo: "Energy is not a single asset. It is the whole network." Both are bold white on near-black, the closing line slightly smaller, and neither is accompanied by a button or image. The section renders in its final visible state with no scroll animation.

## Footer

The footer flips the colour scheme: a bright orange ground in the primary measured orange, with black text throughout. It opens with a large heading: "Let us build the energy system you can depend on." Beneath it is a link reading "Speak to an engineer", which is a plain mail link to engineer@coppercurrent.example and nothing more — no form opens and no chat starts.

Below that, the wordmark "Coppercurrent Energy" is set giant and black, spanning nearly the full width of the footer, by far the largest text on the site. A bottom row carries the copyright line "© 2026 Coppercurrent Energy" and three small links in a row: "Privacy", "Terms", and "Cookies". All three are inert and navigate nowhere. There is no newsletter field, no link columns, no address block, and no map. The same footer closes both views unchanged.

## Systems view

Choosing "Systems" in the header replaces the homepage with the systems view, keeping the same header and the same orange footer. The view opens with a large bold white heading: "Metered at the connection point. Not modelled." Beneath it, a statement paragraph reads: "No simulations. No benchmarks. Only what actually happened, measured where it happened, in the conditions it happened in." The heading renders in its final visible state immediately; no letter-by-letter entrance is built.

Next comes a subheading, "Connection-point metering", with a note beneath: "Every figure here is a measured figure, recorded at the point of connection and checked by an independent engineer." The same four statistics from the homepage follow in the same large readout row — "99.1%" fleetwide uptime, "21,800 MWh" battery capacity installed, "4.2 GWh" annual generation delivered, and "98.6%" systems availability — again as final static values with no count-up.

The view closes with a list of four system items, each a plain line of bold white text separated by hairlines:

- "Grid resilience"
- "Capacity firming"
- "Revenue optimisation"
- "Energy market integration"

The items are not links, expand nothing, and carry no body copy. Choosing "Overview" in the header returns to the homepage view. Nothing else on the systems view moves, opens, or submits.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Wordmark hover dim | Hover | Header wordmark link | Opacity dims from 1 to 0.7 under the pointer and returns to 1 on leave | 240 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| In-page navigation link state | Scroll or hover | In-page navigation link | Link brightens from opacity 0.6 to 0.9 while sliding from 17.5 px left of rest into place; the outgoing link reverses | 240 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Slider arrow fade | Hover or scroll | Slider previous and next arrows | Arrows fade between opacity 0 and 1, with a matching transform transition; recorded for completeness, no separate slider section is built | 240 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Card border warming | Hover or touch, narrow screens | Project and capability cards | All four border colours transition to a warmer tone under the pointer and back on leave | 300 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Hero promo border warming | Hover or touch, narrow screens | Hero promotional card edge | Border colours transition to a warmer tone and back | 300 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Hero carousel auto-advance | Load, ambient | Hero slides and slide counter | A five-slide carousel with counter and pause button exists, but no interval or crossfade timing was recorded; the hero rests on its first slide with counter "1/5" and an inert pause button | not recorded | not recorded | not recorded | not recorded |
| Systems heading letter entrance | Load | Systems view heading | A letter-by-letter fade was observed in earlier observation but not recorded with a timing; the heading renders in its final visible state | not recorded | not recorded | not recorded | not recorded |
| Scroll fade and slide of sections | Scroll | Sections and cards | A gentle fade and slide into view was observed in earlier observation but no timing was recorded; sections render in their final visible state | not recorded | not recorded | not recorded | not recorded |
| Ticker drift | Load, ambient | Ticker strip | Motion was not confirmed; the strip is static | not recorded | not recorded | not recorded | not recorded |
| Statistic count-up | Scroll | Four statistics | Count-up was not verified; figures render as final static values | not recorded | not recorded | not recorded | not recorded |
| "Talk to us" hover | Hover | Header contact button | No clearly visible change; the button renders static | not recorded | not recorded | not recorded | not recorded |
| Spinning indicator | Load | Unidentified element | A spin keyframe exists in the measured stylesheet but its element was not identified; it is not built | not recorded | not recorded | not recorded | spin |

Under reduced motion, the wordmark dim, navigation slide, arrow fade, and card border warming all become instant state changes, and every other element already rests in its final state.

## Responsive

Responsive behaviour was checked at a wide desktop size and a narrow phone size, but no breakpoint values were recorded, so none are claimed. The build keeps the same reading order at narrow widths: the header compresses to the wordmark, a menu button, and the orange "Talk to us" button, with the four text links no longer shown in a row; what the menu button opens was not verified, so it renders but stays inert. The hero stacks headline above panel, with the counter and pause button still in the top-right corner. The ticker strip keeps its repeated phrase, cropped by the edges. The three capability cards stack in a single column, the four statistics wrap into two rows of two, the project cards stack with panel above name, and the principle statement and closing line wrap to the narrower measure. The footer's giant wordmark shrinks to fit the width while staying oversized, and its bottom row wraps. The systems view stacks the same way, with its four items remaining a hairline list. Card border warming on hover or touch, observed at narrow width, applies there as described in the motion table. Nothing else is hidden on narrow screens.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all media are still labelled placeholder panels, including the hero equipment panel.
- No hero auto-advance, crossfade, or further slide copy; the hero rests on its first slide with counter "1/5" and an inert pause button.
- No ticker motion; the strip is static repeated text.
- No statistic count-up; all figures are final static values.
- No scroll-triggered fade, slide, parallax, pinning, or scrubbing; sections render in their final visible state.
- No letter-by-letter entrance on the systems heading.
- No hover change on "Talk to us", and no navigation behind "Projects", "About", "Explore the platform", "Why it matters", "Privacy", "Terms", or "Cookies".
- No contact form, newsletter field, search field, address block, map, prices, testimonials, client logos, or awards anywhere.
- No third-party award badge or side tab of any kind.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the systems view, switching between them when "Systems" or "Overview" in the header is activated. Use the seven measured hex values exactly as given and colour words for everything else: near-black grounds, white and pale grey text, muted grey-green and beige placeholder panels, and the primary orange footer with black text and a giant black wordmark. Set headlines in a large bold geometric sans, labels and captions in small wide-spaced uppercase, body copy in regular pale grey, and the slide counter and statistic units in a monospace voice. Render every image area as a labelled placeholder box in a flat tone with its label centred at partial opacity, including the orange chip on the solar capability card. Implement only the recorded motion: the 240 ms cubic-bezier(0.77, 0, 0.175, 1) wordmark dim to opacity 0.7, the 240 ms in-page navigation link slide and brighten between opacity 0.6 and 0.9, and the 300 ms card and hero-promo border warming on narrow screens. Keep the hero on its first slide, the ticker static, the statistics final, and every section settled, and honour reduced motion with instant state changes.

## Verify

Check that the header shows the wordmark, "Overview", "Systems", "Projects", "About", and the orange "Talk to us" button, and that hovering the wordmark dims it to 0.7 opacity over 240 ms while "Talk to us" never changes. Check that the hero headline, the two inert buttons, the labelled equipment panel, the "1/5" counter, and the inert pause button all rest still, and that the ticker phrase repeats without moving. Check the platform statement, the three capability cards with the orange chip on the solar card, the four statistics at their final values with no count-up, the delivery statement, the three project cards with their capacities, and the principle statement with its closing line, in that order. Check that the orange footer carries its heading, the "Speak to an engineer" mail link, the giant black wordmark, the copyright line, and the three inert legal links. On the systems view, check the heading in its final state, the statement, the metering subheading and note, the same four statistics, and the four hairline list items, with "Overview" returning home. Confirm no banner, video, audio, extra hex colour, invented copy, carousel rotation, ticker drift, or scroll animation appears anywhere, and that the only timed motion is the recorded 240 ms and 300 ms transitions.

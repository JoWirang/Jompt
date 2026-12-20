---
title: Secondkin Studio
sourceUrl: https://www.otherkind.design/
siteType: Agency & Studio
author: tole
tags: design-studio, giant-wordmark, project-grid, pixel-portraits, live-clocks
---

# Secondkin Studio

## Role

You are a front-end developer building the website of Secondkin, a small craft-led design studio that makes first versions of brands and products for other people. The build has two views: a homepage as the primary view, and one project detail view reached from the matching project cards. The homepage is a single centred column on a pale grey-blue ground: a giant rounded wordmark with an intro paragraph beside it, a second manifesto paragraph, a long plain-text list of past engagements, a three-column grid of nine large project cards, a two-column grid of six small pixel-art team portraits, and a large circular join button. A fixed bar along the bottom of the viewport carries two live clocks and four small labels. On desktop widths only, a small orange crosshair follows the pointer and reports its coordinates in tiny type. There is no shop, search, form, or account area anywhere in the build.

## Goal

The page should feel like a quiet studio wall that happens to be alive: pale grey-blue everywhere, black type, one saturated orange used sparingly for outlines and the pointer crosshair, and colour arriving only inside the project imagery and the pixel-art portraits. The wordmark is enormous and soft-edged, while everything else is small, plain, and matter-of-fact, so the contrast between the one huge gesture and the modest supporting text is the whole personality. Motion is restrained: the opening block fades in while rising a few pixels, cards and portraits fade and settle as they enter the viewport, the crosshair eases between pointer positions, project cards answer the pointer with a black pill label and an orange outline, and the two clocks in the fixed bar tick once a second. Every image is a labelled placeholder box; no real media is loaded.

## Rules

- Use only the fictional studio name, project names, client names, people, places, and copy written in this prompt. Invent no further projects, clients, team members, offices, or contact details.
- Keep the palette to the single measured colour in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone is described in words only and set as a named colour word or mixed from black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change state instantly where the effect itself was observed, with no invented timing.
- Only the three cards for the first project switch views, opening the project detail view. The remaining six cards, and the four labels in the fixed bottom bar, are static, inert labels, because their destinations were not recorded.
- The clocks are live and tick once a second, showing the current time in the two fictional studio cities named in this prompt. They are the only continuously updating element.
- The orange crosshair exists at desktop widths only. It never appears on narrow screens, and it never intercepts clicks.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: project imagery — coloured abstract composition".
- Respect reduced-motion preferences: under reduced motion every entrance, scroll reveal, and crosshair easing is skipped, every element rests settled and fully opaque, and the clocks still tick because they carry information rather than decoration.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colour, and only this one hex value. It was recorded for the orange outline around a hovered project card and for the lines of the pointer crosshair, and the same value was confirmed again in the rendered capture:

- Signal orange #FF9500: the outline that appears around a project card under the pointer, the two hairlines of the desktop crosshair, and the small laptop placeholder in the team area and the large one in the project detail view.

Colour beyond that single value is described in words only: pale grey-blue for the page ground throughout both views, black for all text, the wordmark, the hover pill, and the circular join button's lettering, white for the lettering inside the black hover pill, and a spread of saturated abstract colours inside the nine project-card placeholders and the six multicoloured pixel-art portrait placeholders. No other colour was confidently recorded, so no further tone is specified: hairlines, dimmed labels, and placeholder shading are mixed from black at partial opacity over the pale ground. The overall impression is a cool, quiet, almost blank field, with black type doing the talking and orange appearing only where the visitor's own pointer has been.

Typography by character only, never by name. The wordmark is set in thick, rounded, bold letters at a huge scale, with soft corners and tight spacing, so it reads as one soft solid shape rather than a line of text. Section headings, the circular join button, and the project detail headline use the same heavy rounded character at smaller scales. Everything else — the intro and manifesto paragraphs, the engagements list, card titles and year ranges, team names and roles, the fixed bottom bar, and the crosshair coordinates — is a small plain sans-serif, with the coordinates and clocks in a tabular, evenly spaced treatment so their digits do not jitter as they change. The wordmark is far heavier and larger than any other type on the page; nothing is set in a serif face.

## Homepage — wordmark and intro

The homepage opens at the top of the centred column with the giant wordmark "Secondkin" in huge rounded black letters. To its right sits the intro paragraph, in small plain type, exactly: "Secondkin is a craft-led design studio that specialises in first-version brand and product design. You pull us in when you need to make a product, service, or experience that needs more soul, originality, and care in craft — because you want it to land." The opening block arrives with the measured load motion in the motion table, fading in while rising a few pixels into place; there is no loading screen, splash, or blank pause built before it. There is no top header, menu button, or navigation row above the wordmark; the wordmark and its paragraph are the first thing on the page.

## Homepage — manifesto paragraph

Beneath the wordmark block stands a second paragraph, in the same small plain type and measure, exactly: "Led by m. vale, along with a talented group of designers and engineers based in Harbor City and Northport, we believe design is a craft — one that requires care, taste, time, and effort. We believe products are better when they have personality — and that design should be done by humans, with the help of AI, not the other way around." The paragraph is plain text with no links, highlights, or emphasis inside it, and it rests settled once the opening block has arrived.

## Homepage — past engagements

Next stands the heading "Past Engagements" in the heavy rounded character, followed by a long plain-text list of names in small plain type, in this exact order: "MARLOWE", "HARBOR DAILY", "ORBITAL", "PLAYFIELD", "FERNLINE", "ECHO FIELD", "THREADBARE", "NORTHSTAR", "PICO", "ATELIER NINE", "TIDEPOOL", "CLOUDNINE", "LANTERN", "SIGNAL", "RIVERBANK", "CEDAR FOODS", "PIXELWORKS", "EMBER", "SOFTLY", "HALCYON", "KITE", "MEADOW", "FLEXFORM", "AVATAR LABS", "SNAPSHOT", "SHORTFORM", "ORCHARD", "NESTING". The list is one continuous run of names, not a logo wall: no logos, marks, links, or descriptions accompany any name, and no name is a working link. The original list ran past the viewport and only part of it could be captured, so this run of twenty-seven names is the whole built list and no further names are invented.

## Homepage — select projects

Beneath the engagements stands the heading "Select Projects", then a three-column grid of nine large project cards. Each card is a coloured abstract placeholder image with its title and year range in small plain type below it, in this exact order:

1. "Northlight — 2023-2025" — placeholder face: "Placeholder: project imagery — coloured abstract composition in orange and black".
2. "[untitled] — 2023-2025" — placeholder face: "Placeholder: project imagery — coloured abstract composition in blue and white".
3. "Echo Field — 2023-2025" — placeholder face: "Placeholder: project imagery — coloured abstract composition in green and cream".
4. "Northlight — 2022-2023" — placeholder face: "Placeholder: project imagery — coloured abstract composition in red and grey".
5. "[untitled] — 2022-2023" — placeholder face: "Placeholder: project imagery — coloured abstract composition in violet and black".
6. "Echo Field — 2022-2023" — placeholder face: "Placeholder: project imagery — coloured abstract composition in yellow and brown".
7. "Northlight — 2020-2022" — placeholder face: "Placeholder: project imagery — coloured abstract composition in teal and white".
8. "[untitled] — 2020-2022" — placeholder face: "Placeholder: project imagery — coloured abstract composition in pink and navy".
9. "Echo Field — 2020-2022" — placeholder face: "Placeholder: project imagery — coloured abstract composition in grey and orange".

The same three projects repeat across three year ranges, so the grid reads as a small archive rather than nine separate commissions. Cards fade and settle as they enter the viewport with the measured scroll-reveal timing in the motion table. Hovering a card shows a black pill button centred over the image reading "View Northlight", "View [untitled]", or "View Echo Field" to match the card, with white lettering, and an orange outline in the measured colour appears around the card; leaving removes both. The pill and outline were observed appearing quickly, well under half a second, but no duration was recorded for them, so they change state instantly with no invented timing. Only the three Northlight cards act, opening the project detail view; the six other cards are inert, because their destinations were not recorded.

## Homepage — team

Beneath the projects stands the heading "Team", then a two-column grid of six small pixel-art portrait placeholders, each with a name and role in small plain type below it, in this exact order:

1. "J. MARLOWE — Design Engineer" — placeholder face: "Placeholder: pixel-art portrait — multicoloured blocky head and shoulders".
2. "N. FERN — Product Designer" — placeholder face: "Placeholder: pixel-art portrait — multicoloured blocky head and shoulders".
3. "R. VALE — Graphic Designer" — placeholder face: "Placeholder: pixel-art portrait — multicoloured blocky head and shoulders".
4. "D. ORR — Motion Designer" — placeholder face: "Placeholder: pixel-art portrait — multicoloured blocky head and shoulders".
5. "K. LIND — Motion Designer" — placeholder face: "Placeholder: pixel-art portrait — multicoloured blocky head and shoulders".
6. "J. PARK — Design Engineer" — placeholder face: "Placeholder: pixel-art portrait — multicoloured blocky head and shoulders".

With the portraits stands the line, exactly: "We exist to create a sanctuary for artists, designers, and engineers to explore, experiment, and make things they believe in." The portraits arrive with the same measured scroll reveal as the project cards. At the bottom right of this manifesto area sits a small orange placeholder labelled "Placeholder: small orange laptop illustration". In an earlier observation that little laptop rose into view slowly as the page scrolled, over about a second, but no duration was recorded for it, so it is built settled in place with no rise timing invented.

## Homepage — join button

Beneath the team stands the heading "Join the Secondkin", followed by one large circular button. Around or across the circle it reads "JOIN THE SECONDKIN" in heavy rounded capitals, with "Apply →" inside the circle in smaller plain type. The circle is an outline form on the pale ground, not a filled disc, and it is the last content element of the homepage column. Its destination was not recorded, so it is an inert label: choosing it does nothing, and no application form, email link, or careers list is built behind it.

## Fixed bottom bar and clocks

Fixed to the bottom of the viewport, clear of the scrolling column, sits a slim bar in small plain type on the pale ground. At the left it reads "HARBOR CITY" followed by a live clock; at the right it reads "NORTHPORT" followed by a live clock; between them stand four labels in this exact order: "Past Engagements", "CONTACT", "SOCIAL", "PHOTOBOOK". Both clocks show hours, minutes, and seconds and tick once a second, so the seconds digit visibly changes; the two cities keep their own times, several hours apart. The four centre labels are inert text, because their destinations were not recorded, and no contact address is shown anywhere. The bar stays fixed while the column scrolls beneath it, on both views' homepage only; the project detail view carries its own back control instead.

## Desktop crosshair cursor

At desktop widths only, a small orange crosshair follows the pointer: two hairlines in the measured orange, one horizontal and one vertical, crossing at the pointer position, with the live coordinates in tiny tabular type beside the crossing, in the form "X:0828 Y:0509". The crosshair lines ease between pointer positions with the measured transitions in the motion table — size, colour, corner, and opacity changes over the longer value, movement over the shorter — and the coordinate readout updates as the pointer moves. The crosshair never intercepts clicks, never appears on narrow screens, and the ordinary system pointer remains usable alongside it. Under reduced motion the crosshair still tracks the pointer but without easing.

## Project detail view

Choosing any of the three Northlight cards replaces the homepage with the project detail view, on the same pale grey-blue ground. A "BACK" button sits at the top left and returns to the homepage. The view is arranged for horizontal travel: a text column on the left and a large orange placeholder on the right labelled "Placeholder: large orange laptop illustration". The text column reads, exactly: "Northlight — A bold new brand for the world's connectivity cloud." followed by "Northlight protects over 25% of the internet…" with the ellipsis as written. Only this first screen of the detail view was recorded, so it is the whole built view: no further panels, captions, credits, or next-project links are invented, and the view change itself has no recorded transition timing, so the views simply replace each other.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage and hovering at each scroll step. On desktop, 105 animations were recorded as started and 77 as cancelled; on mobile, 1 was recorded as started and 1 as cancelled. The page measured 3072 px tall on desktop and 4768 px tall on mobile. No animations were running in the snapshots taken after load, after scrolling, or at the end of either capture, so everything recorded was short-lived. The headline findings against the earlier stylesheet-and-observation table are fourfold. First, the load fade-in that the old table could only describe as roughly a second is now measured rendered on both viewports: a single 250 ms ease-in-out animation, filling both ways, and sampling caught the opening block travelling from fully transparent and about 8 px low to fully opaque and settled, so that value is built and the older impression is retired. Second, the desktop crosshair, previously observed with no timing at all, is the busiest motion on the page: its two orange hairlines and coordinate label recorded dozens of transitions — opacity, width, height, background colour, and all four corner radii over 200 ms with ease, and movement over 100 ms with ease — while on mobile it recorded nothing at all, confirming it is a desktop-only system. Two stray opacity transitions at partial durations were interrupted repeats of the same system and are not built as separate timings. Third, the scroll reveal that the old table carried at a measured stylesheet value of 600 ms was not recorded running in this capture at either size, even while scrolling; it is kept from the earlier observation and its selector-verified stylesheet value, honestly marked, because the cards were seen fading in as they entered the viewport. Fourth, the project-card hover pill and orange outline, the little laptop rise, and the clock tick produced no recorded animation durations: the pill and outline change state instantly, the laptop rests settled, and the clocks tick on their observed one-second interval. A 150 ms utility value and an unmapped fade keyframe from the earlier stylesheet pass remain unassigned to any element and are not built. Counts include repeats from hovering and scrolling, and partial interrupted durations are not built; the full durations below are.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Load fade and rise | Load | The opening wordmark and intro block | Fades from transparent to opaque while rising about 8 px into place, once, filling both ways; sampling caught opacity travelling from 0 to full and the rise settling to rest on both viewports | 250 ms | 0 ms | ease-in-out | Opacity and vertical travel only; one iteration, filling both | Measured in rendered capture on both viewports; built |
| Scroll reveal | Scroll into view | Project cards and team portraits | Each card and portrait fades in and settles as it enters the viewport; observed earlier and selector-verified in the stylesheet, but not recorded running in this capture at either size | 600 ms | Not recorded | cubic-bezier(.16,1,.3,1) | Opacity and transform only; one iteration | Measured stylesheet value and earlier observation, not recorded live; built |
| Crosshair line easing | Pointer move | The two orange crosshair hairlines and coordinate label | Opacity, width, height, background colour, and corner radii ease as the crosshair follows the pointer; recorded dozens of times on desktop, never on mobile | 200 ms | 0 ms | ease | Opacity, size, colour, and radius only; one iteration | Measured in rendered capture on desktop; built at desktop widths only |
| Crosshair movement | Pointer move | The crosshair assembly | The crosshair shifts to the new pointer position and the coordinate readout updates; recorded repeatedly on desktop, never on mobile | 100 ms | 0 ms | ease | Transform only; one iteration | Measured in rendered capture on desktop; built at desktop widths only |
| Project card hover pill and outline | Hover a project card | The black pill label and the orange card outline | A black pill reading "View Northlight", "View [untitled]", or "View Echo Field" appears over the card with an orange outline around it, reversing on leave; observed fast, well under half a second, with no duration recorded and none captured | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; built as an instant state change |
| Small laptop rise | Scroll | The small orange laptop placeholder at the bottom right of the team area | Rose into view slowly as the page scrolled in an earlier observation, over about a second; no duration recorded and none captured | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, placeholder rests settled |
| Clock tick | Continuous | The two clocks in the fixed bottom bar | Both clocks advance once a second, seconds digit changing; an interval, not an animation duration | Not recorded | 1000 ms interval | Not recorded | Not recorded | Observed earlier; built as a one-second tick |
| Unmapped utility timing | Not recorded | No element assigned | A short utility duration found in the earlier stylesheet pass with no element it could be tied to | 150 ms | Not recorded | Not recorded | Not recorded | Measured stylesheet value, unmapped; not built |
| Page transition | View change | Homepage to project detail view and back | No transition timing was recorded in either observation or capture | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded; views simply replace each other |

No other motion exists in the build: no parallax, carousel, counter, marquee, ticker, or scroll-driven scaling. The kinetic character is a quiet column that fades in once, reveals its cards as they arrive, answers the pointer with a pill, an outline, and an orange crosshair, and keeps two clocks ticking along the bottom edge.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the project detail view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 3072 px tall on desktop and 4768 px tall on mobile, so the mobile page is the same column stretched considerably taller, not a different site; the 250 ms load fade and rise ran at both sizes with the same duration and easing; and the orange crosshair recorded transitions on desktop only and nothing at all on mobile, so it does not exist at narrow widths. Build decisions for narrow screens: keep the single centred column in the same order; set the wordmark at a reduced heavy scale so it fits the width, with the intro paragraph beneath it instead of beside it; run the engagements list as the same continuous run of names; stack the nine project cards in a single column in the same order, each still showing its title and year range below the placeholder, resting without pill or outline since there is no hover; keep the six team portraits in two columns at a smaller size, with the sanctuary line and the small orange laptop placeholder below them; keep the circular join button centred at a reduced size; and keep the fixed bottom bar with both clocks ticking, wrapping the four centre labels onto a second line if needed so nothing overlaps. Nothing scrolls horizontally at any width, and the load timing is identical at both sizes.

## What does not exist

- No loading screen, splash, or blank pause; the page opens with the measured 250 ms fade and rise and then rests settled.
- No destinations behind the six non-Northlight project cards, the join button, or the four fixed-bar labels; all stay inert.
- No further past-engagement names beyond the twenty-seven listed, and no logos or links in that list.
- No further panels in the project detail view beyond the first screen, and no credits, captions, or next-project links.
- No timed rise for the small orange laptop placeholder; it rests settled in the team area.
- No crosshair at narrow widths, and no crosshair behaviour that intercepts clicks at any width.
- No contact address, application form, careers list, newsletter field, search, or account area anywhere.
- No real photography, portrait artwork, logo artwork, or laptop illustration; every image is a labelled placeholder box.
- No working external links anywhere in the build.
- No banner, popup, badge, chat widget, or consent prompt.
- No serif type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic heavy rounded sans stack for the wordmark, headings, join button, and detail headline, a small plain sans for everything else with tabular digits for the clocks and coordinates, and the single measured orange #FF9500 only, with the remaining tones described in words. Lay out the homepage in exact order: the giant "Secondkin" wordmark with the intro paragraph beside it, the whole opening block fading in and rising about 8 px over 250 ms with ease-in-out, filling both ways; the manifesto paragraph exactly as written; "Past Engagements" with the twenty-seven names in order as one plain run; "Select Projects" as a three-column grid of the nine cards in order, each a labelled abstract placeholder with title and year range below, revealing over 600 ms with cubic-bezier(.16,1,.3,1) as it enters the viewport, showing its black "View …" pill and orange outline instantly on hover, with only the three Northlight cards opening the detail view; "Team" as two columns of six pixel-art portrait placeholders with names and roles, the sanctuary line, and the small orange laptop placeholder settled at the bottom right; and "Join the Secondkin" with the large circular inert button reading "JOIN THE SECONDKIN" and "Apply →". The fixed bottom bar carries "HARBOR CITY" and "NORTHPORT" live clocks ticking every second with the inert labels "Past Engagements", "CONTACT", "SOCIAL", and "PHOTOBOOK" between them. At desktop widths the orange crosshair follows the pointer with 200 ms ease on its lines' opacity, size, colour, and radii and 100 ms ease on its movement, coordinates in tiny tabular type, never intercepting clicks. The detail view shows "BACK" at the top left, the Northlight text column exactly as written on the left, and the large orange laptop placeholder on the right, with no transition between views. Under reduced motion, show everything settled and fully opaque: no load rise, no scroll reveal, and no crosshair easing, while the clocks keep ticking.

## Verify

- The homepage opens on the pale grey-blue ground with the giant "Secondkin" wordmark and intro paragraph, then the manifesto, the twenty-seven engagement names, the nine project cards, the six team portraits with the sanctuary line, and the circular join button, in that order; no loading screen or banner appears.
- On load the opening block fades in and rises about 8 px over 250 ms with ease-in-out; project cards and portraits reveal over 600 ms with cubic-bezier(.16,1,.3,1) as they enter the viewport.
- Hovering any project card instantly shows its black "View …" pill and the orange outline, and leaving removes both; choosing a Northlight card opens the detail view, and the other six cards do nothing.
- The detail view shows "BACK", the Northlight text exactly as written, and the large orange laptop placeholder; "BACK" returns to the homepage with no transition.
- The fixed bottom bar shows both city clocks ticking once a second with the four inert labels between them, and stays fixed while the column scrolls.
- At desktop widths the orange crosshair follows the pointer, its lines easing over 200 ms and its movement over 100 ms, with live coordinates beside it and clicks passing through; at 390 px wide no crosshair appears, the column stacks in the same order with project cards in one column, the clocks keep ticking, and nothing scrolls horizontally.
- Only the one measured hex value appears in the build, no real media is loaded, and under reduced motion everything rests settled and fully visible while the clocks still tick.

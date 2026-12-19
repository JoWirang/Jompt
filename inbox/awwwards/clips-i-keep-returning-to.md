---
title: Clips I Keep Returning To
sourceUrl: https://music-videos.lsvs.cloud/
siteType: Music, Film & Entertainment
author: tole
tags: music-videos, personal-list, index, grid-view, typography
---

# Clips I Keep Returning To

## Role

You are a front-end developer building a single-page personal index called Clips I Keep Returning To: one person's long, plain-spoken list of favourite short music films, kept as a single scrolling page. Build it in this order: a giant dotted display title split into three blocks across the width, with a small rotating word at its centre; a row of three view pills; a row of five filter buttons; a sticky column-header row; a very long list of about 169 entries, one per thin ruled row, each row carrying an artist, a composition title, a year, a director, a country, and a small plus sign at the right; and a quiet one-line footer. A second view, reached from the pills, shows the same entries as a grid of small 16:9 thumbnail placeholders, ten across, under the same title, pills, and headers. There is no login, no signup, no checkout, no form, no search box, and no audio or video playback anywhere.

## Goal

The page should feel like a printed index card blown up to poster scale: a pale off-white ground, black text, one enormous stippled headline, and then row after row of small, even, tabular text separated by hairlines. Nothing decorates the list and nothing interrupts it. The character comes from scale contrast — the title is huge and dotted, everything else is small and plain — from the small centre word of the title turning slowly and continuously like a disc, and from the way a hovered row inverts to solid black with pale text while its contents shift slightly sideways. The grid view is the same collection seen as pictures instead of words: many small colour thumbnails in a tight, even matrix. Every thumbnail is a labelled placeholder box; no real still, photograph, or film frame is loaded.

## Rules

- Use only the fictional curator, artists, compositions, directors, countries, and copy written in this prompt, plus further clearly fictional entries generated in exactly the same pattern to reach the full list length described below. Invent no real artist, song, director, or place, and add no biography, commentary, rating, or review text; the list is titles and credits only.
- Keep the palette to the three measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone, including the colours inside thumbnail placeholders, is described in words and mixed from those colours at partial opacity or named in plain colour words.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state or change state plainly with no invented timing.
- The rotating centre word of the title turns continuously; it is decoration only and must never carry information the reader needs, and it must stop under reduced-motion preferences.
- Respect reduced-motion preferences: when reduced motion is requested, hold the centre word still at a readable angle, show thumbnails settled at once, and make row inversion and pill changes instant state changes with no travel.
- All links point to in-page anchors, to the second view of this same page, or to addresses ending in .example. The recommendation address is recommendations@returning-reel.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: thumbnail for Paper Lanterns, 2019".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values were recorded:

- Pale off-white #f3efef: the page ground everywhere, in both views, behind the title, the list, and the grid.
- Black #000: all text, the hairline rules between rows, the filled active view pill, and the solid ground of a hovered row.
- White #fff: the text on the black active pill and the pale text of a hovered row.

A fully transparent value was also recorded and is used wherever a layer must show the ground through it. Colour beyond these values exists only inside the grid thumbnails, which are small colour images in the original; in the build they are placeholder boxes whose fills are described in plain colour words — mustard, steel blue, slate grey, burnt orange, sea green, brick red, royal blue, deep violet, and similar muted tones — mixed or named in words, never as further hex values. Muted text, such as the secondary cells of an inverted row and the resting state of the sort headers, is black or white at partial opacity. The overall impression is a warm off-white sheet, black tabular text, and, in the grid view only, a dense mosaic of small muted colour rectangles.

Typography by character only, never by name. The giant title uses a very heavy display sans-serif with a dotted, stippled outline fill, so each letter reads as a dense field of dots rather than a solid shape; it is set at about 16vw, large enough that the three title blocks together span the full width of the page. Everything else — the view pills, the filter buttons, the column headers, every list row, and the footer — uses a plain, neutral sans-serif at small, even sizes, with no display character. Column headers and filter labels are the same plain sans as the rows they head. There is no serif and no monospace anywhere in the visible design. Corners are square throughout except for the view pills, which are fully rounded capsules, and the thumbnail placeholders, which are plain rectangles.

## Giant title

The page opens with the title as three blocks across the width of the pale ground. On the left, in the huge dotted display letters, stand the words "Clips I Keep Returning To", wrapping within its block. At the centre stands the single small word "by", set in the same display character but far smaller than the flanking blocks, and turning continuously in place like a slowly spinning disc, as described in the motion table. On the right, again in the huge dotted letters, stands the curator's name, "Ines Halvard". The three blocks sit on one shared baseline zone near the top of the page with generous pale space around them; there is no subtitle, no introduction paragraph, no date line, and no image in or behind the title. If the dotted stipple fill cannot be reproduced exactly, heavy letters filled with a fine dot pattern at partial opacity are the build device; solid black letters are not an acceptable substitute, because the stipple is the title's defining texture. The same title, unchanged, heads the grid view.

## View pills

Directly below the title stands a row of three fully rounded capsule pills: "List", "Grid", and "About". Each pill's label is repeated three times in its text — "List List List", "Grid Grid Grid", "About About About" — stacked so that one instance shows at rest and the repeats are there to roll through on hover, following the pill motion in the motion table. In the list view, "List" is the active pill: solid black with white text. "Grid" and "About" rest as pale capsules with black text and a thin black outline. In the grid view the states swap: "Grid" is the solid black pill and "List" rests pale. "List" leads to the list view and "Grid" leads to the grid view of this same page; switching views keeps the title, pills, filter buttons, and headers in place and changes only what stands below the headers. "About" renders static and inert: its destination was not recorded, so it navigates nowhere and opens nothing, though it still takes the same hover treatment as the other pills.

## Filter buttons

Below the pills stands a row of five plain text buttons, each a column name followed by a small downward triangle: "Artist ▾", "Composition ▾", "Year ▾", "Directed by ▾", and "Country ▾". They are set in the same small plain sans as the rows, evenly spaced across the width in step with the columns they name. Their dropdown behaviour was not recorded, so in the build they render static and inert: they open no menu, offer no options, and filter nothing. They are part of the page's furniture, present because the index is organised by those five fields, and they must not be replaced by working filter controls, search fields, or dropdown panels of any invented design.

## Sticky column header

Below the filter buttons stands the column-header row: the five labels "Artist", "Composition", "Year", "Directed by", and "Country", laid out in five columns across the width, with the year column narrow and the artist and composition columns widest. A hairline rule runs beneath the header. This header is sticky: as the reader scrolls down the long list, it pins to the top of the viewport and stays there while the rows scroll beneath it, so the column meanings are never lost. The header labels double as sort controls. At rest they sit at reduced opacity; the active sort label returns to full opacity and its small indicator mark shifts and fades in, following the sort motion in the motion table. Which ordering each control produces was not recorded, so in the build activating a header toggles only its indicator and opacity state and leaves the order of the entries unchanged; invent no reordering, and show no arrows beyond the small indicator already described.

## The list

The body of the page is the list itself: about 169 entries, one per row, in a single column spanning the width. Each row is thin — a single line of small plain text — separated from the next by a hairline rule, with the five fields aligned under their column headers: artist, composition, year, director, country. At the far right of every row stands a small "+" sign. What the plus sign does was not recorded, and what opening a row reveals was not recorded either, so in the build the plus is a static mark with no function and rows do not expand, navigate, or play anything when activated. Some rows have no director recorded; those director cells are simply left blank, with the other fields unmoved.

Eight anchor entries are specified exactly, in this order, and they must appear as written: the first seven open the list and the eighth closes it.

1. "Maren Solace — Paper Lanterns — 2019 — Directed by Maren Solace — Valdoria"
2. "The Winter Cartographers — Low Orchard — 2023 — Directed by The Winter Cartographers — Kestrel Isles"
3. "Alder & June — Holding Pattern — 2011 — Directed by T. S. Beaumont — Northmere"
4. "Sable Rivers — A Quiet International — 2024 — (director cell blank) — Solmar"
5. "fern — Goodbye / Sayonara Weather — 2015 — (director cell blank) — Hinata Islands"
6. "Rory Ashcombe — Never Let the Chorus Go — 1987 — Directed by Simon Wexford — Albion Isles"
7. "Mikael Jansson — Billie in Blue — 1983 — (director cell blank) — Northmere"
8. "The Jazzual Gardeners — Funkin' the Allotment — 2008 — Directed by Ines Halvard — Kestrel Isles"

Between the seventh anchor entry and the closing entry, fill the list out to about 169 rows in total with further entries in exactly the same pattern: an invented artist name, an invented composition title, a year between 1983 and 2024, a director credit in the same "Directed by" form or a blank director cell on roughly the same share of rows as the anchors, and one of the invented countries named above or a few more in the same register. Keep every invented name clearly fictional, keep the tone flat and factual, and add no descriptions, durations, ratings, or links. The list is deliberately long and even; its length and uniformity are the design, so do not shorten it, group it under subheadings, break it with images, or paginate it.

Hovering a row inverts it: the row's ground becomes solid black, its text turns white and pale grey, and the row's contents shift slightly sideways as the inversion settles, following the composite row motion in the motion table. The inversion is per row — neighbours stay pale — and it reverses when the pointer leaves. On touch screens there is no hover state and rows simply rest pale.

## Grid view

The grid view keeps the giant title, the three pills with "Grid" now the solid black active pill, the five filter buttons, and the sticky column headers exactly as in the list view. Below the headers, the entries appear as a grid of small 16:9 thumbnail placeholders, ten across, in tight even rows with narrow gutters, in the same order as the list. The first eight thumbnails correspond to the eight anchor entries and carry labels in the form "Placeholder: thumbnail for Paper Lanterns, 2019", with fills in the muted colour words of the palette section, one tone per thumbnail. The remaining thumbnails, filling the grid out to the same count as the list, carry the same style of label naming their invented composition and year. Thumbnails arrive with the fade-and-scale settling described in the motion table, as if loading in; once settled they are still. No thumbnail plays, enlarges, or navigates when activated, and no caption text stands beneath them — the label inside each placeholder is a build device, not visible caption copy. The same footer closes the grid view.

## Footer

After the last row, or after the last row of thumbnails in the grid view, stands a single quiet footer line in the small plain sans: "( 2026 ) ( send a recommendation ) ( credits )", spaced across the width. The recommendation and credits items render static and inert; their destinations were not recorded, so they open no form, panel, or page. The recommendation address recommendations@returning-reel.example may stand as inert text beside the line. There are no social icons, no newsletter field, no legal small print, and no second footer row.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 312 animations were recorded as started; on mobile, 25. No intro gate was found on either viewport. The desktop page measured 7706 px tall and the mobile page 17965 px tall, so the same list stands far taller on a narrow screen. After load, the only running animation on either viewport was the rotating centre word of the title. The counts below include repeated recordings of the same systems as the capture scrolled and hovered; they are evidence of the systems, not a list of distinct elements to build. The grid view was not part of the rendered capture, so its thumbnail timing rests on measured stylesheet values alone.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Rotating centre word | Load, then continuous | The word "by" at the centre of the giant title | Rotates in place through a full turn, 0 degrees to 360 degrees, and repeats without pause; sampled transforms confirm steady rotation at both viewports | 7000 ms | 0 ms | linear | Offsets at 0% and 100%; iterations infinite; fill none | Measured in rendered capture on desktop and mobile, the only animation running after load on either |
| Row hover inversion, leading layer | Hover | A list row's leading pseudo-layer | A transform sweep that brings the black ground across the row ahead of the other layers, recorded 63 times on desktop | 100 ms | 0 ms | cubic-bezier(0.2, 0.6, 0.4, 1) | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile, where there is no hover |
| Row hover inversion, trailing layer | Hover | A list row's trailing pseudo-layer | A transform sweep that completes the black ground behind the row text, recorded 86 times on desktop | 300 ms | 0 ms | ease | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile |
| Row hover content shift | Hover | The inner content of a hovered row | The row's text shifts sideways by a small amount and settles back to no offset; sampling caught offsets up to about 8.6 px mid-transition settling to 0, and the exact starting offset was not recorded | 300 ms | 0 ms | ease | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop; build a small sideways shift of a few pixels and invent no larger travel |
| Row hover colour change | Hover | A hovered list row | The row's text colour eases from black to white and pale grey as the ground inverts; interrupted recordings show shorter partial durations, consistent with the transition reversing as the pointer leaves | 300 ms | 0 ms | ease | Colour only; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile |
| Row open state | Activation of a row | A list row taking an open state | A colour transition as the row enters an open state, recorded once on desktop; what the open state reveals was not recorded | 300 ms | 0 ms | ease | Colour only; one iteration; fill backwards | Measured in rendered capture on desktop; build no expansion, panel, or playback for it, since its content is not recorded |
| Pill hover fill | Hover | A view pill | The pill's background colour eases toward the black filled state | 300 ms | 0 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Background colour only; one iteration; fill backwards | Measured in rendered capture on desktop, recorded 4 times; not recorded on mobile |
| Pill label roll | Hover | A view pill's pseudo-layers carrying the repeated label | The repeated label rolls vertically through its three instances as the pill fills, recorded 4 times per pseudo-layer on desktop; the exact roll distance was not recorded | 450 ms | 0 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop; build one label-height of vertical roll and invent no further travel |
| Sort header opacity | Hover and activation of a column header | A column-header label | The label eases between reduced opacity, sampled down to 0.25, and full opacity | 300 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile, 10 times on each |
| Sort indicator | Hover and activation of a column header | The small indicator mark after a column-header label | The indicator fades and shifts into place together, opacity and transform running as a pair | 450 ms | 0 ms | ease | Opacity and transform; one iteration; fill backwards | Measured in rendered capture on desktop and mobile |
| Grid thumbnail arrival | Load of the grid view | Each thumbnail placeholder | The thumbnail fades in while its scale settles, transform and opacity running together over the same duration | 1000 ms | not recorded | cubic-bezier(0.2, 0.6, 0.4, 1) | Transform and opacity; one iteration | Measured stylesheet value; the grid view was not in the rendered capture, so no rendered timing exists |
| Row meta colour | not recorded | Secondary text within a row | A plain colour ease with no movement | 300 ms | not recorded | not recorded | Colour only | Measured stylesheet value; not separately recorded in the rendered capture, so apply it only as part of the row inversion above |
| Load fade-in | Load | The title and list | No fade, rise, or staggered reveal was recorded; after load the rotating centre word was the only running animation on either viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — show the title and list settled and readable at once |
| Sticky column header | Scroll | The column-header row | The header pins to the top of the viewport while rows scroll beneath it, following scroll position with no clock of its own | not recorded | not recorded | not recorded | not recorded | Measured behaviour — layout, not a timed animation |
| Filter dropdowns | Activation of a filter button | The five filter buttons | No opening menu, panel, or filtering was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the buttons static and inert |
| Marquee, carousel, or counter | — | Whole page | None was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build none of these |

No other motion exists in the build. There is no page-transition effect between the two views, no cursor follower, no parallax, no scroll-triggered reveal of rows, and no auto-playing media. The page's signature is the contrast between the one slow, endless rotation in the title and the quick, layered inversion of a hovered row: a fast leading sweep, then the ground, the text colour, and the small sideways shift settling together over the same 300 ms.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 7706 px tall and the mobile page 17965 px tall, so the narrow layout is well over twice as tall: the same roughly 169 entries take far more vertical room when the five columns no longer fit side by side. The capture shows the sort controls stacked vertically in a single column on mobile, the three view pills still in one row beneath the title, and the footer items stacked one above another instead of spaced across the width. The rotating centre word ran identically at both sizes, and the sort header opacity and indicator transitions were recorded on mobile as well as desktop. No row hover inversion and no pill hover fill were recorded on mobile, consistent with touch input. No breakpoint values were recorded, and the exact small-screen arrangement of each row's five fields was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the giant title in its three blocks but let the flanking blocks wrap to more lines at the same viewport-relative scale, keep the pills in one row, stack the five filter buttons and column headers in a single column in their original order, and set each list row's fields stacked in reading order — artist, composition, year, director, country — with the plus sign still at the right and the hairline rule still beneath each entry. In the grid view on narrow screens, reduce the thumbnails from ten across to a smaller count that keeps each placeholder legible, keeping the 16:9 shape and the entry order. Nothing scrolls horizontally at either width.

## What does not exist

- No About page or panel; the "About" pill is inert and its destination was not recorded.
- No working filter dropdowns, search field, or filtering of any kind.
- No row expansion, detail view, or playback; what opening a row reveals was not recorded, and the plus sign at the end of each row has no function in the build.
- No reordering of the list from the sort headers; only their indicator and opacity states change.
- No descriptions, reviews, ratings, durations, or commentary on any entry; credits only.
- No load fade-in, staggered reveal, marquee, carousel, counter, cursor effect, parallax, or page transition.
- No banner, popup, badge, chat widget, or consent prompt.
- No real thumbnail stills, photography, video, or audio; every visual in the grid is a labelled placeholder box.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video. Use a generic heavy display sans-serif stack with a fine dot-pattern fill for the giant title at about 16vw, and a generic plain sans-serif for everything else, with the three measured colours only and thumbnail tones named in colour words. Lay the page out as a single full-width column on the pale ground: the three-block dotted title with its rotating centre word; the three view pills with their tripled labels, "List" filled black in the list view and "Grid" filled black in the grid view; the five inert filter buttons; the sticky column-header row; then either the long ruled list or the ten-across thumbnail grid; then the one-line footer. Write the eight anchor entries exactly as specified, the first seven opening the list and the eighth closing it, and fill between them with invented entries in the same pattern to about 169 rows in total, leaving some director cells blank. Implement the motion exactly as measured: the centre word rotating 0 to 360 degrees over 7000 ms, linear, infinite; row hover inversion as a 100 ms leading sweep with cubic-bezier(0.2, 0.6, 0.4, 1), then the trailing ground, the text colour, and a small sideways content shift settling together over 300 ms with ease, reversing on pointer leave; pill hover fill over 300 ms and label roll over 450 ms, both with cubic-bezier(0.165, 0.84, 0.44, 1); sort header opacity over 300 ms and its indicator fading and shifting over 450 ms, both ease; grid thumbnails fading and settling in scale over 1000 ms with cubic-bezier(0.2, 0.6, 0.4, 1). Keep the filter buttons, the About pill, the plus signs, and the footer items inert, and keep the column header sticky while rows scroll beneath it. Under reduced-motion preferences, hold the centre word still, settle thumbnails at once, and make inversion and pill changes instant.

## Verify

- The page opens on the pale off-white ground with the giant dotted title in three blocks — "Clips I Keep Returning To" left, the small word "by" turning continuously at the centre, "Ines Halvard" right — and no subtitle or introduction.
- Below the title stand the three pills "List", "Grid", and "About" with tripled labels, "List" solid black in the list view; switching to the grid view fills "Grid" black instead and changes only what stands below the headers.
- The five filter buttons "Artist ▾", "Composition ▾", "Year ▾", "Directed by ▾", and "Country ▾" stand below the pills and do nothing when activated.
- The column-header row pins to the top of the viewport while the list scrolls beneath it, and activating a header changes only its opacity and indicator state, never the entry order.
- The list runs to about 169 thin ruled rows with the eight anchor entries exactly as specified, the first seven opening the list and the eighth closing it, blank director cells where specified, and a static "+" at the right of every row.
- Hovering a row inverts it to solid black with pale text — fast leading sweep, then ground, colour, and a small sideways shift settling together — and leaving the row reverses it; neighbouring rows stay pale.
- The grid view shows the same entries as 16:9 labelled thumbnail placeholders, ten across on a wide screen, arriving with a one-second fade-and-settle, with no captions and no playback.
- The footer reads "( 2026 ) ( send a recommendation ) ( credits )" with the recommendation address as inert text, and nothing else.
- The centre word completes one turn in 7000 ms and repeats; no other continuous motion, reveal, marquee, or transition appears anywhere.
- Only the three measured hex values appear in the build, type is heavy dotted display for the title and plain sans-serif elsewhere, and no real still, photograph, or film is loaded.
- No banner, popup, form, video, audio, or external request appears anywhere.
- At 390 px wide the pills stay in one row, the sort controls and footer items stack, each row's fields stack in reading order, the page stands far taller than on desktop, and nothing scrolls horizontally; under reduced motion the centre word holds still and every state change is instant.

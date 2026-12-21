---
title: Juno Park Bento
sourceUrl: https://kmk0.com/
siteType: Portfolio
author: tole
tags: bento-grid, portfolio, creator, overlays, single-screen
---

# Juno Park Bento

## Role

You are a front-end developer building the personal portfolio of Juno Park, a fictional independent creator who makes playful tools for the three-dimensional web, music toys, and small social experiments. Build one page only: a single-screen bento grid on a pale grey ground. The grid holds an intro card with the creator's name, handle, a Follow label, and four inert social labels; four project cards, each opening a detail overlay; a Captures card containing a scrolling grid of still images; and a Videos card containing a scrolling list of four video entries. Card areas scroll internally where their content overflows, so at wide width the whole composition fits one viewport without the page itself scrolling. Every photograph, screenshot, portrait, and video thumbnail is a labelled placeholder box in flat tones; no real image, logo artwork, video, or audio is loaded. There is no login, no signup, no pricing, no checkout, and no form anywhere in the build.

## Goal

The page should feel like a tidy desk of small inventions — light, friendly, and dense without being busy. White rounded cards sit on a pale grey ground with dark text, one warm orange accent, and small blue highlights, so each project reads as a tile in a personal dashboard rather than a case-study page. Nothing is monumental: type is compact, labels are small, and the pleasure comes from hovering a project tile and watching its description trade places with its call to action in a quick blurred slide, then opening it into a soft overlay that fades and unblurs over a quarter of a second. Motion everywhere is short and functional — fifty to two hundred and fifty milliseconds — the tempo of a well-made utility, never a cinematic reveal.

## Rules

- Use only the fictional name, handle, project names, video titles, and copy in this prompt. Invent no further people, metrics, clients, awards, prices, or contact details beyond the single example email in the intro card.
- Keep the palette to the seven measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing.
- The four social labels, the Follow label, and every external-link label are inert text. Nothing in the build navigates away, submits, plays media, or opens a real profile.
- Project detail overlays contain only the title, description, and placeholder panel given here. Do not invent feature lists, testimonials, download buttons, or store links inside them.
- The Captures grid and Videos list scroll inside their own cards at wide width; do not turn them into separate pages, carousels, or lightboxes.
- No banner, consent prompt, popup advertisement, chat widget, login, signup, newsletter field, or checkout exists in this build.
- Placeholder boxes carry centred labels at partial opacity describing what would sit there, for example "Project screenshot: orbit controls around a low-poly room". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole page:

- `#ececf0` — pale cool grey, the ground behind the bento grid.
- `#fff` — white, the card surfaces and overlay panels.
- `#111` — near-black, the principal text colour and the darkest placeholder tone.
- `#666` — mid grey, secondary text, handles, and quiet labels.
- `#e5e7eb` — very pale grey, hairline borders and dividers between list rows.
- `#ff6400` — warm orange, the single saturated accent: the Follow label, hover fills, and small markers.
- `#006dff` — clear blue, small link-like labels and secondary tags.

Everything else is a colour word, never a further hex value. Placeholder boxes use flat tones described in words — soft peach, powder blue, mint, lilac, warm sand, slate — with centred labels at partial opacity. Cards are white on the pale grey ground with soft, diffuse shadows described in words; text is near-black on white and mid grey for secondary lines; the orange accent appears sparingly so a hovered tile or the Follow label is the warmest thing on screen.

Type works in two voices, both plain system sans-serif in character. The name and project titles use a bold, tight, grotesque sans-serif at modest sizes — confident but never display-scale, because each tile is a dashboard card, not a hero. Body copy, descriptions, handles, and list rows use a regular-weight plain sans-serif at small reading size, with small uppercase letter-spaced labels for card headings such as "CAPTURES" and "VIDEOS". Geometry is rounded and friendly throughout: generously rounded card corners, pill-shaped labels and buttons, circular avatar and icon placeholders, and hairline dividers inside the list cards.

## Overall layout

The page is one bento composition centred in the viewport with a narrow margin of pale grey ground visible on every side. Tiles of differing widths and heights interlock in a grid: the intro card anchors one corner, the four project cards occupy the largest tiles, and the Captures and Videos cards fill the remaining columns as taller, internally scrolling tiles. Gaps between tiles are even and modest, so the grid reads as one object. At the wide captured size the composition fits exactly one screen height and the page does not scroll; only the Captures grid, the Videos list, and any overflowing card body scroll within their own bounds. There is no header bar, no navigation menu, no hero section, and no footer band — the intro card does the identifying, and the grid is the whole site.

## Intro card

The intro card introduces the creator. At its top sits a circular portrait placeholder in flat warm tones, labelled "Portrait placeholder: creator smiling at a desk". Beside or beneath it stands the name "Juno Park" in bold type, with the handle "@junoparklab" in mid grey beneath. A short line of plain copy follows: "I build small tools for the 3D web, music toys, and places for friends to hang out online." Below that, a pill-shaped Follow label in warm orange sits beside a compact row of four inert social labels in small type: "Microblog", "Video channel", "Short clips", and "Photo feed". The social row can expand and collapse as a small menu whose height animates over 150 ms, as timed in §8A; the labels themselves lead nowhere. The example contact "hello@junopark.example" appears once in small grey text at the foot of the card. No biography paragraph, location, employer, or follower count accompanies the card.

## Project cards

Four project cards form the heart of the grid. Each card has the same anatomy: a header row with the project title in bold type and a small external-link marker, a one-line description, a call-to-action label, and a large screenshot placeholder panel filling the rest of the tile in flat tones with a centred descriptive label. At rest the description line is visible; on hover, the description and the call to action trade places with a 150 ms blurred slide — the incoming line arriving from a slight offset and a three-pixel blur while the outgoing line leaves the same way — and a warm colour fill wipes across the title over 170 ms, as timed in §8A. Clicking a card opens its detail overlay, described below. The four projects, in order, are:

- "Lobby Tunes" — description: "A virtual hangout where friends listen to music together in a tiny 3D room." — call to action: "Open Lobby Tunes" — placeholder label: "Project screenshot: avatars gathered around a shared jukebox".
- "SceneScope" — description: "An editor that lets you peek inside live 3D web scenes and adjust them in place." — call to action: "Open SceneScope" — placeholder label: "Project screenshot: scene tree beside an orbitable model".
- "Pocket Steps" — description: "A playful step sequencer for tapping out loops on a grid of glowing pads." — call to action: "Open Pocket Steps" — placeholder label: "Project screenshot: sixteen-step grid with lit pads".
- "Springy Bones" — description: "A small physics library that makes tails, ears, and ribbons bounce with life." — call to action: "Open Springy Bones" — placeholder label: "Project screenshot: character rig with springy ears".

No dates, client names, technology badges, awards, or metrics appear on any card. The external-link marker is decorative; the whole card is the control that opens the overlay, and nothing leaves the page.

## Captures card

The Captures card is a taller tile headed by the small uppercase label "CAPTURES" with a quiet "More" label at the opposite corner. Inside, a grid of still-image placeholder boxes in varied flat tones — peach, powder blue, mint, lilac, sand, and slate — packs tightly with narrow gaps, each box labelled at partial opacity with a short scene description such as "Capture: low-poly harbour at dusk", "Capture: shader test, rippling grid", or "Capture: character turntable, three poses". The grid holds more captures than fit, and the card body scrolls internally while its heading stays fixed. Hovering a capture produces no recorded change beyond the general card behaviour, and clicking one opens nothing in this build; there is no lightbox, caption view, or enlarged state. The "More" label is inert text.

## Videos card

The Videos card mirrors the Captures card: a taller tile headed by the small uppercase label "VIDEOS" with a quiet "More" label opposite, and an internally scrolling list beneath a fixed heading. Each of the four rows carries a small rectangular thumbnail placeholder in a flat tone with a centred label, the video title in plain type, and a hairline divider beneath. The four fictional titles, in order, are:

- "Why most 3D websites feel so heavy"
- "Trying to build a friendlier social room"
- "Motion graphics in a weekend, start to finish"
- "Building a tiny social network on my own"

No durations, view counts, dates, channel names, or play buttons accompany the rows, and clicking a row plays nothing and navigates nowhere. The list scrolls inside the card; the heading does not move.

## Project detail overlay

Clicking any project card opens a detail overlay above the grid. The underlying page content dims and softens — its opacity and blur filter transition together over 250 ms — while the overlay panel itself fades in quickly, its backdrop opacity settling over 50 ms after a 30 ms delay. The panel is a white rounded card holding the project title in bold type, the same one-line description as its tile, a large screenshot placeholder panel with the same centred label, and two controls: a pill-shaped "Open external link" label, which is inert, and a "Close" button. The overlay's controls arrive slightly after the panel: the external-link label fades in over 200 ms after a 100 ms delay, and the Close button and the panel's text block unblur and fade in over 250 ms after the same 100 ms delay, the text block also widening into place over 200 ms. Closing reverses the sequence without the entry delays: text and Close button fade and blur out over 250 ms, the text block narrows over 200 ms, and the page content underneath returns to full opacity and sharpness over 250 ms, as timed in §8A. Only one overlay is open at a time, and opening a second project replaces the first. No further copy, gallery, feature list, or download step exists inside the overlay.

## Socials menu

Within the intro card, the four social labels can be shown or hidden as a compact menu. Expanding and collapsing animate the menu's height over 150 ms with a plain ease, as timed in §8A; the labels themselves are inert text in small type, and no profile opens. Whether the menu starts open or closed was not separately recorded, so it starts closed behind the Follow row and expands on demand, holding its final height without bouncing or overshoot.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 67 animations started; on mobile, 88 started. The signature motion is the project-card header swap: description and call to action trade places over 150 ms with an ease-out keyframe curve, passing through a three-pixel blur, zero opacity, and a ten-pixel offset. Overlay choreography runs on a 250 ms ease for page dimming, text, and the Close button, with a fast 50 ms linear backdrop fade delayed by 30 ms and control fades delayed by 100 ms on entry only. One row below — the title colour fill at 170 ms — comes from measured stylesheet values rather than a rendered start, and is marked as such. Fractional durations in the raw capture are interrupted reversals of the 70 ms row and are not separate timings.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Card header swap in | Hover in | Project card description or call to action | Incoming line arrives from a ten-pixel offset and three-pixel blur to sharp, full opacity | 150 ms | 0 ms | ease-out | Blur 3px, opacity 0, offset 10px to clear |
| Card header swap out | Hover in or out | Project card description or call to action | Outgoing line leaves to a ten-pixel offset, three-pixel blur, and zero opacity | 150 ms | 0 ms | ease-out | Clear to blur 3px, opacity 0, offset 10px |
| Title colour fill | Hover | Project card title | Warm fill wipes horizontally across the title (measured stylesheet value; no rendered start recorded) | 170 ms | 0 ms | ease-out | Horizontal scale 0 to 1 |
| Page dim and soften | Overlay open or close | Main grid and open-content layer | Opacity and blur filter transition together as the overlay opens and closes | 250 ms | 0 ms | ease | not recorded |
| Overlay backdrop fade | Overlay open or close | Overlay backdrop | Backdrop opacity settles quickly after a short delay | 50 ms | 30 ms | linear | not recorded |
| External-link label fade | Overlay open | "Open external link" label | Label fades in after the panel | 200 ms | 100 ms | ease-out | not recorded |
| Overlay text and Close arrive | Overlay open | Overlay text block and Close button | Text and button unblur and fade in; text block widens into place | 250 ms fade and filter; 200 ms width | 100 ms | ease | not recorded |
| Overlay text and Close leave | Overlay close | Overlay text block and Close button | Text and button blur and fade out; text block narrows, with no entry delay | 250 ms fade and filter; 200 ms width | 0 ms | ease | not recorded |
| Socials menu expand | Click or tap in intro card | Social labels menu | Menu height animates open or closed | 150 ms | 0 ms | ease | not recorded |
| Small modal button fade | Tap, narrow width | Small modal button | Button opacity fades quickly | 70 ms | 0 ms | linear | not recorded |
| Capture hover | Hover | Captures grid boxes | No change recorded | not recorded | not recorded | not recorded | not recorded |
| Video row hover | Hover | Videos list rows | No change recorded | not recorded | not recorded | not recorded | not recorded |
| Internal card scroll | Scroll inside card | Captures grid, Videos list | Content scrolls within the fixed card frame | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, cards show description and call to action without the blurred swap, titles take their fill instantly, overlays appear and disappear settled with no dimming blur or delayed controls, and the socials menu opens at full height at once.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The difference between the two is structural: at the wide size the bento composition fits exactly one screen height and the page itself does not scroll, while at the narrow size the page is roughly two and two-thirds screens tall and scrolls as a whole, the tiles stacking in reading order — intro card first, then the project cards, then Captures and Videos. The same animation families run at both sizes with identical durations and easings: the 150 ms card header swap, the 250 ms page dimming and overlay text transitions, the 50 ms backdrop fade after 30 ms, the 200 ms external-link fade after 100 ms, and the 150 ms socials menu height all started at the narrow size. Two differences are recorded. At narrow width a small modal button fades over 70 ms, a control with no wide-width counterpart in the capture; and hover-driven header swaps still occur at the narrow size through touch targets, running the same 150 ms in and out. The narrow layout beyond this evidence is a build adaptation, not a claimed replica: project cards run full-width one per row keeping their header, description, call to action, and placeholder panel; the Captures grid keeps multiple columns inside its card; the Videos list keeps its rows full-width; and overlays cover most of the narrow viewport with the Close button reachable at the top. Nothing exists at one size that is absent at the other, apart from the small modal button noted above.

## What does not exist

- No banner, consent prompt, popup advertisement, or chat widget anywhere.
- No header bar, navigation menu, hero section, footer band, or separate pages; the bento grid is the entire site.
- No video or audio element; every screenshot, capture, portrait, and thumbnail is a labelled placeholder box in flat tones.
- No login, signup, newsletter field, checkout, pricing, or download step; the Follow label, social labels, "More" labels, and "Open external link" labels are inert text.
- No dates, metrics, follower counts, view counts, clients, awards, testimonials, or technology badges on any card.
- No lightbox for captures, no playback for video rows, and no gallery or feature list inside the project overlays.
- No recorded hover effect on capture boxes or video rows, and no auto-advance, carousel, or ambient loop anywhere on the page.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build one page: the bento grid on the pale grey ground, fitting one viewport height at wide width with even gaps and a narrow margin of ground on every side. Place the intro card with its circular portrait placeholder, the name "Juno Park", the handle "@junoparklab", the one-line introduction, the orange Follow pill, the four inert social labels in their expanding menu, and the single example email. Add the four project cards — "Lobby Tunes", "SceneScope", "Pocket Steps", and "Springy Bones" — each with bold title, external-link marker, one-line description, call to action, and labelled screenshot placeholder; hovering swaps description and call to action over 150 ms through blur and offset, with the 170 ms title fill. Add the Captures card with its fixed heading, inert "More" label, and internally scrolling placeholder grid, and the Videos card with its fixed heading and internally scrolling list of the four given titles. Clicking a project card opens its overlay: page content dims and softens over 250 ms, the backdrop fades over 50 ms after 30 ms, the external-link label fades in over 200 ms after 100 ms, and the text block and Close button unblur over 250 ms after 100 ms with the text widening over 200 ms; closing reverses without entry delays. The socials menu animates its height over 150 ms, and at narrow width the small modal button fades over 70 ms. Use the seven measured hex values exactly as given and colour words for everything else, bold tight grotesque sans-serif for names and titles, plain regular sans-serif for body copy, and small uppercase letter-spaced labels for card headings. Honour reduced motion by rendering every swap, overlay, and menu settled and instant.

## Verify

Check that the page is a single bento grid on the pale grey ground with no header, hero, or footer, fitting one screen height at wide width while the Captures and Videos cards scroll internally. Confirm the intro card carries the portrait placeholder, "Juno Park", "@junoparklab", the introduction line, the orange Follow pill, the four social labels expanding over 150 ms, and the example email. Hover each project card and confirm the description and call to action trade places over 150 ms through blur and offset while the title fill wipes over 170 ms. Click each project card and confirm the overlay opens with the page dimming and softening over 250 ms, the backdrop fading over 50 ms after 30 ms, the external-link label arriving over 200 ms after 100 ms, and the text and Close button unblurring over 250 ms after 100 ms; close it and confirm the reversal runs without entry delays. Confirm the Captures grid and Videos list show exactly their given placeholder labels and four titles, with no lightbox, playback, counts, or dates. At a narrow width, confirm the page scrolls as a whole with tiles stacked in reading order, the same 150 ms and 250 ms timings run, and the small modal button fades over 70 ms. Confirm no banner, form, price, invented copy, working external link, or extra hex colour appears anywhere.

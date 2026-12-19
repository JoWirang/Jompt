---
title: Afterlight Works
sourceUrl: https://seeyoulater.la
siteType: Art, Culture & Media
author: tole
tags: lighting-studio, full-screen-reel, stage-design, project-index, dark-overlay
---

# Afterlight Works

## Role

You are a front-end developer building a one-page site for Afterlight Works, a fictional creative design studio in the invented city of Port Meridian that designs and programmes lighting for live music. The page is a single fixed full-screen stage, exactly one viewport tall, with no page scroll: a slim header, a full-bleed reel of five recorded project slides that crossfade in place, a vertical rail of small outlined markers at the right edge, a caption at the bottom left, a small outlined pill near the bottom centre, and a horizontally snapping strip along the bottom edge. Two further views sit over or below that stage: an information panel that slides up over a darkened backdrop, and a projects index — a black view with a narrow two-column client and project list on the left quarter and a large dim preview field across the right three quarters. Add nothing beyond this specification: no about section, no services grid, no team page, no contact form, no footer columns, and no news block.

## Goal

One self-contained page that feels like standing in a dark arena while the house lights are down: a black ground, small thin white type, and nothing on screen except the work itself. Each slide is a labelled placeholder panel describing a stage photograph in words — red smoke and laser light, deep blue stage light, an orange sunset wash, and two purple-blue arena fields — because no real photography or video is embedded. Motion is exact where it was measured in rendered capture: a black veil lifts on load, media layers crossfade over a full second, captions fade and rise, the right rail slides in from off-canvas, the bottom strip rises into place, and the information panel travels the full height of the viewport. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, artist names, project titles, places, and copy written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Stage-light colours inside the placeholder panels are described in words only and mixed from the measured colours at partial opacity, or carried by the label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the projects preview fade, for any automatic slide advance, or for a hover change on the pill button.
- Respect reduced-motion preferences: when reduced motion is requested, show the first slide, caption, rail, and strip settled and sharp at once, with no veil, no crossfade, and the information panel appearing and disappearing instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@afterlight-works.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: arena stage in red smoke, laser beams cutting through haze".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: the page ground, the opening veil, the projects index ground, and the information panel field.
- White #fff: primary text, the rail marker outlines and fill, the pill outline, and hairline rules at full strength.
- Mid grey #4e4e4e: dividing lines between project rows and quiet secondary text on black.
- Pale grey #b1b1b1: resting project-row text before it brightens, and secondary caption text.
- Black at eighty percent #000c: the darkened backdrop behind the information panel.
- White at twenty percent #fff3: translucent fills inside the pill, the rail markers, and the bottom strip cells.

The colour inside each slide — red smoke and laser light, deep blue stage light, orange sunset, purple-blue arena light — is photographic and is described in words on the placeholder label; do not introduce red, blue, orange, or purple hex values to paint it. If a panel needs a tonal field behind its label, mix black, white, and the two greys at partial opacity so the five panels read as five distinct darknesses, and let the label carry the colour story.

Typography by character only, never by name. Everything is set in a small, thin, plain sans-serif; there is no serif and no display face anywhere. The studio mark in the header is two widely letter-spaced initials. Labels — the slide credit line, the pill text, the column headings in the projects index — are small, in a small-caps manner, with calm tracking. Slide titles sit at a modest reading size, only slightly larger than the credit line above them; nothing on the page is set large. Project rows are small text in two columns. Corners are barely rounded: the pill is fully rounded, the rail markers are small outlined pills with a slight radius, and panels and the information sheet are square.

## Header

A slim header is fixed across the top of the stage and lets pointer events pass through except on its own controls. At the top left sits the studio mark "A W", the two initials widely spaced, as a link back to the first slide. At the top right sit two small text controls in a row: "Projects", which leads to the projects index below the stage, and "Info", which opens the information panel. Header links rest dimmed — rendered sampling caught them at forty percent opacity — and come up to full white on hover at the measured 250 ms linear timing. Nothing else stands in the header: no tagline, no social icons, no search.

## The reel

The stage holds five recorded slides, one project per viewport, stacked as full-bleed layers in the same fixed frame; the page itself never scrolls, and the document height equals the viewport height at both captured sizes. Further slides exist on the reference page beyond the five recorded here — the rail carries roughly eighteen markers — but their titles were not recorded, so build only the five slides below and let the remaining markers rest as quiet indicators with no invented titles. Changing slides crossfades the centred full-size media layers at the measured 1000 ms linear timing; there is no scroll-snap travel between slides and no automatic advance was recorded, so a slide stays until the visitor chooses another. On load, a black veil covering the whole stage fades away at the measured 750 ms linear timing, revealing the first slide beneath it; build that veil once, on first load only.

Each slide carries the same furniture: bottom-left, a two-line caption — the credit line "Lighting Design & Programming by Afterlight Works" above the project title — and near the bottom centre a small outlined pill reading "View project". The pill rests transparent with a white outline and translucent white fill; no hover change was recorded for it, so it keeps its resting appearance under the pointer, and it carries no destination beyond an in-page anchor. The caption block fades in at the measured 1000 ms timing and settles a few pixels above its resting line; the bottom caption bar as a whole was also caught rising about 55 px while fading, so the swap of caption and pill together reads as one gentle rise-and-fade.

### Slide one

Placeholder panel labelled "Placeholder: arena stage in red smoke, laser beams cutting through haze, crowd silhouettes below". Caption: "Lighting Design & Programming by Afterlight Works" over "Harbourlight Listening Experience, Part One, 2025", credited to the fictional artist Maren Vale.

### Slide two

Placeholder panel labelled "Placeholder: stadium stage in deep blue light, a single performer small against a wall of haze". Caption: the same credit line over "Cinder Parade — Glass Meridian Live, 2023", credited to the fictional act Cinder Parade.

### Slide three

Placeholder panel labelled "Placeholder: outdoor festival stage at orange sunset, warm wash over the rig". Caption: the credit line over "Odette Lark — Beyond the Weather Experience, 2024", credited to the fictional singer Odette Lark.

### Slide four

Placeholder panel labelled "Placeholder: arena in purple and blue light, beams fanning from a central truss". Caption: the credit line over "KESLER — Requiem Circuit, 2024", credited to the fictional act Kesler.

### Slide five

Placeholder panel labelled "Placeholder: arena in indigo and violet light, haze glowing above the floor". Caption: the credit line over two title lines, "VELVET STATIC" and "Autumn Circuit", credited to the fictional band Velvet Static.

## Right rail

At the right edge, vertically centred, stands a column of roughly eighteen small outlined markers, one per slide on the reference page. Each marker is a slim outlined pill, about fifteen pixels tall with a slight corner radius and an inset hairline border. On load the whole rail slides in from beyond the right edge — rendered sampling caught it travelling from a large horizontal offset to rest — while fading in, at the measured 575 ms linear timing. The active marker carries a white fill set in difference blending that fades at the measured 250 ms linear timing; markers themselves fade to hidden at 250 ms linear and back to visible at 500 ms linear by stylesheet measure. Hovering or focusing a marker reveals that slide's project name in a small outlined label box beside it; the small nowrap label spans were caught fading at 333 ms on desktop, so use that timing for the label reveal. Markers for the five built slides select those slides; the remaining markers are present as indicators and select nothing, because their slides were not recorded.

## Bottom strip

Along the very bottom edge runs a full-width horizontal strip of small cells that scrolls sideways with mandatory snap alignment, set in very small text with generous padding. On load it rises about 58 px into place while fading in at the measured 750 ms linear timing. The strip is the slide index in miniature: one cell per marker, the five built slides named in their cells and the rest left as quiet numbered cells with no invented titles. It scrolls horizontally within itself; it never widens the page, and a thin scrollbar track is acceptable as part of the strip rather than as a separate page element. The bottom-centre bar that carries the pill sits just above this strip, its text stepping from a smaller size on narrow screens to a slightly larger size on wider ones, and it fades in at the measured 1000 ms timing.

## Info panel

Activating "Info" in the header opens a full-screen overlay: a backdrop of black at eighty percent fades in while a sheet carrying the panel content slides up the full height of the viewport, both at the measured 500 ms linear timing, and the sheet scrolls vertically inside itself if its content is tall. On narrow screens the sheet begins with tall top padding; on wider screens it gains side padding and deeper vertical padding. The panel's exact copy was not recorded beyond the studio line, so build it spare: the line "Creative design studio in Port Meridian", the credit line "Lighting Design & Programming by Afterlight Works", and the contact address hello@afterlight-works.example, with a plain close control that returns the visitor to the reel at the same 500 ms timing. Invent no biography, no client logos, and no address block.

## Projects index

Below the stage, or reached from the header's "Projects" control, stands the projects index: a black view one viewport tall that scrolls vertically inside itself. On the left quarter sits a narrow two-column list headed "Clients" and "Projects", twenty rows divided by thin mid-grey hairlines, row text resting in pale grey. Hovering or focusing a row brightens that row to white while its sibling rows dim, both at the measured 250 ms linear timing, and a large dim preview field fades in across the right three quarters of the view; the preview fade itself was not timed, so present the preview plainly on hover with no invented duration, as a labelled placeholder describing a stage photograph for that row. The twenty rows, in order, all fictional:

1. "Maren Vale" / "Harbourlight Listening Experience, Part One"
2. "Velvet Static" / "Autumn Circuit"
3. "The Low Lanterns" / "All Static Tour"
4. "Odette Lark" / "Beyond the Weather Experience, Mainstage at the Solstice Fair"
5. "June Calloway" / "Sugar Weather Tour, Long Summer Tour, Letters I Never Sent Tour"
6. "Cinder Parade" / "Glass Meridian Tour, Glass Meridian Live, Riverbend Festival, North Pier Festival"
7. "Maren Vale" / "Harbourlight, Part Two"
8. "Kesler" / "Requiem Circuit"
9. "North Vale" / "Solstice Fair, Dune Tent"
10. "Petra Lindqvist" / "The Great Hall Sessions"
11. "Tomas Rey" / "Dune Tent at the Solstice Fair, Desert Bloom Festival"
12. "Elias Ford" / "Love in Port Meridian, Residency"
13. "Rook & Ember" / "Play Circuit"
14. "Harlan Grey" / "Grand Prix Weekend Show"
15. "Sable June" / "Solstice Fair, Dune Tent"
16. "Paloma Reyes" / "Saturday Finale, Lantern Music Awards"
17. "Mateo Vidal" / "Back to the River Tour"
18. "The Larkspur Sisters" / "Coiled Circuit"
19. "Don Mercer & Yara Quinn" / "Citrus Summer Smash"
20. "Harborline" / "Harbor World Tour"

Rows are plain list entries; no row opens a case-study page in this build.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 73 started animations and the mobile capture at 390 by 844 recorded 50, both on a page exactly one viewport tall, with no errors and no infinitely looping animation in either capture. The headline findings overturn the older static reading of this page: the media layers genuinely crossfade at 1000 ms, the black opening veil lifts at 750 ms, the right rail slides in at 575 ms, the bottom strip rises at 750 ms, and the Info control opens a real overlay whose sheet travels the full viewport height at 500 ms. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Black veil over the stage | Veil fades from opaque to gone, revealing the first slide | 750 ms | linear |
| Slide change | Centred full-size media layers | Layers crossfade, outgoing to incoming; sixteen layers caught on desktop, ten on mobile | 1000 ms | linear |
| Slide change | Same media layers | A short opacity step recorded alongside each crossfade; its exact phase was not pinned down, so build no separate effect for it | 100 ms | linear |
| Load | Right rail | Rail slides in from beyond the right edge while fading in | 575 ms | linear |
| Load | Bottom strip | Strip rises about 58 px into place while fading in | 750 ms | linear |
| Load | Bottom-centre bar | Bar fades in; a shorter fade of about 167 ms was also recorded on the same bar during the load sequence, phase not pinned down | 1000 ms | linear |
| Slide change | Bottom-left caption block | Caption fades in, settling a few pixels above its resting line | 1000 ms | linear |
| Slide change | Bottom caption bar | Bar rises about 55 px while fading; shorter 125 ms and longer 1500 ms fades were recorded on the same bar during capture, phases not pinned down, so build only the measured rise-and-fade | 1000 ms | linear |
| Click | Info backdrop | Black-at-eighty-percent backdrop fades in and out | 500 ms | linear |
| Click | Info sheet | Sheet slides up the full viewport height, and back down on close | 500 ms | linear |
| Hover / focus | Rail marker label | Small nowrap label beside the marker fades in; desktop capture only | 333 ms | linear |
| Hover | Header links | Link opacity rises from dimmed rest to full white; stylesheet value, dimmed rest confirmed in sampling | 250 ms | linear |
| Slide change | Active rail marker fill | White difference-blended fill fades inside the marker | 250 ms | linear |
| State change | Rail markers | Marker fades to hidden at 250 ms and back to visible at 500 ms; stylesheet values | 250 ms / 500 ms | linear |
| Hover / focus | Projects rows | Hovered row brightens from pale grey to white while sibling rows dim; stylesheet value | 250 ms | linear |
| Hover / focus | Projects preview field | Large dim preview appears across the right three quarters; no timed rule recorded | not recorded | not recorded |
| Auto | Slide advance | No automatic advance and no looping animation recorded in either capture; slides change only when chosen | not recorded | not recorded |
| Hover | "View project" pill | No hover change recorded; keep the resting appearance | not recorded | not recorded |
| Scroll | Page itself | The document is one viewport tall at both captured sizes; there is no page scroll and no scroll-snap travel between slides | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the stage is exactly one viewport tall at each. The header keeps the mark at the left and the two controls at the right at both sizes, with the controls comfortably tappable. The caption block stacks its credit line above the title on narrow screens and may sit on one row on wider screens. The bottom-centre bar's text steps up slightly at wider widths. The right rail stays vertically centred at the right edge at both sizes, sliding in from a smaller offset on mobile, and its labels must not push the stage sideways. The bottom strip keeps its horizontal snap scrolling within itself at both sizes. The info sheet uses tall top padding on narrow screens and gains side and deeper vertical padding on wider screens, scrolling internally when needed. The projects index keeps its list on the left quarter on wide screens; on narrow screens let the list take the full width and the preview field sit behind or below it without horizontal scrolling. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal the row preview or the rail labels.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No automatic slide advance and no looping animation of any kind.
- No page scroll and no scroll-snap travel between slides; the stage is one fixed viewport.
- No titles, captions, or invented content for the roughly thirteen unrecorded slides beyond the five built here; their markers and strip cells stay quiet.
- No biography, client logos, or address block inside the info panel beyond the studio line, credit line, and contact address specified.
- No case-study pages behind the projects rows, and no further rows beyond the twenty listed.
- No hover effect on the "View project" pill beyond its resting appearance.
- No timed fade invented for the projects preview field.
- No about section, services grid, team page, contact form, footer columns, or news block.

## Build

One self-contained page with semantic landmarks: a header holding the mark and the two controls, a main stage region holding the five slide layers, the caption, the pill, the right rail, and the bottom strip, the info overlay as a dialog, and the projects index as its own section. Custom properties for the six measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly. Slide changes crossfade the media layers at 1000 ms while the caption swaps with its rise-and-fade; the rail markers and strip cells act as the slide controls, with the active marker's difference-blended fill marking the current slide. The info dialog traps focus while open, closes on Escape and on its close control and backdrop, and returns focus to the Info control. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, the projects preview and rail labels respond to focus as well as hover, and the page remains fully readable with scripting disabled because the first slide, its caption, the rail, the strip, and the full projects list are present in their final state.

## Verify

Check the finished page against this prompt: a fixed stage exactly one viewport tall with no page scroll at 1440 by 900 and at 390 by 844; header with the spaced "A W" mark at the left and "Projects" and "Info" at the right, links dimmed at rest and rising to full white on hover at 250 ms; a black veil lifting once on load at 750 ms; five slides in the recorded order with their placeholder labels, credit lines, and titles, crossfading at 1000 ms linear with no automatic advance; the outlined "View project" pill near the bottom centre with no hover change; a right rail of roughly eighteen outlined markers sliding in at 575 ms, the active marker's white difference fill fading at 250 ms, marker labels fading at 333 ms, and unrecorded markers selecting nothing; a bottom strip rising about 58 px at 750 ms and snap-scrolling sideways within itself; an info overlay whose backdrop fades and whose sheet travels the full viewport height at 500 ms, holding only the studio line, credit line, and contact address; a projects index with the twenty fictional rows in order on the left quarter, rows brightening and siblings dimming at 250 ms, and a dim preview field across the right three quarters with no invented fade timing; only the six measured hex values anywhere, with stage colours carried by words on the placeholder labels; no external media, no real artist, studio, or place names, no addresses other than .example; and reduced-motion mode showing everything settled with no veil, crossfade, or slide travel.

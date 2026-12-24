---
title: Suds and Cutout Laundry Background Remover
sourceUrl: https://tools.dverso.io/bgremove/
siteType: SaaS & Dashboard
author: tole
tags: background-remover, playful-tool, canvas, monospace, drag-and-drop
---

# Suds and Cutout Laundry Background Remover

## Role

You are a front-end developer building a single-screen, playful image tool. The fiction is a tiny laundry service run by a cheerful washing-machine character: the visitor hands over a picture, the machine "washes" the background out of it locally in the browser, and hands back a transparent cut-out. Everything happens on one fixed, full-viewport stage — there is no scrolling page, no marketing sections, no pricing, and no account system. Your job is to reproduce the stage, the chrome around it, the bilingual speech overlay, the drag-and-drop behaviour, and the measured motion, using fictional copy throughout.

## Goal

Build a working-feeling replica of a one-screen background-removal toy:

- A black, full-viewport stage with a full-bleed animated canvas scene behind everything (placeholder box, see §2).
- A fixed header row: studio wordmark and local clock on the left, a wide outlined logo mark in the centre, and a small round audio toggle button on the right.
- A fixed footer row: a drag-and-drop hint with a small icon on the left, and a centred music credit line.
- A bilingual speech overlay near the bottom centre: one line in Japanese, one line in English, on a solid black plate. This is the character talking to the visitor.
- A loading state: a bouncing pixel-art face placeholder in the centre and a thin progress bar pinned near the bottom.
- Drag-and-drop anywhere on the stage, with a dashed white inset frame while a file is dragged over the window; on touch layouts, an explicit "Upload picture" pill button instead.
- A processed-images overlay: a blurred full-screen layer where finished cut-outs appear as draggable cards on a transparency checkerboard, with a Close pill.
- A subtle CRT scanline overlay across the whole viewport, pointer-events none.
- All copy fictional, all media labelled placeholder boxes, no external assets.

## Rules

- Fictional brand only: the studio is "Suds & Cutout Studio", the character is "Washy", the tool is the "Suds and Cutout Laundry". Never use any real studio name, real character name, real song title, or real city/clock label from the reference.
- One screen only. The stage is `position: fixed`, full width and height, overflow hidden in spirit; the document does not scroll (measured page height equals viewport height at both 1440×900 and 390×844).
- No cookie or consent banner of any kind.
- No real font names. Describe and implement type by character: a clean monospace for everything, with an italic pixel-flavoured accent face used sparingly inside the speech overlay.
- Only the seven measured hex colours in §1 may appear as hex values. Everything else is opacity, blur, or gradients built from those.
- Media are labelled placeholder boxes: `[Placeholder: canvas scene]`, `[Placeholder: pixel face, idle]`, `[Placeholder: drag icon]`, `[Placeholder: music note icon]`, `[Placeholder: processed cut-out]`. Do not hotlink or invent image URLs. Any link or email you need must use a `.example` address, e.g. `hello@sudsandcutout.example`.
- Motion numbers come only from the Motion Table (§8A). Anything not listed there is "not recorded" — do not invent durations or easings.
- Audio is optional flavour: a toggle button that flips an on/off state and remembers it. Do not autoplay sound in the replica; the toggle's visual state change is what matters.
- The background-removal itself may be faked with a timed progress state and a checkerboard result card; do not wire up a real ML model. Keep the interaction loop (drop → waiting speech → result card → download/close) intact.
- Keep the speech overlay text fictional and bilingual in spirit: a Japanese line plus its English counterpart, both written by you.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values allowed, seven distinct):

- Stage black: `#000000` — the full-viewport background, the speech plate, button fills.
- Paper white: `#ffffff` — header/footer text, dashed drag frame, checkerboard light squares, button text.
- Signal orange: `#ff4c00` — the single accent: menu-hover colour, small scroll/accent block, focus ring colour.
- Near-white wash: `#fafafa` — light surface tone from the theme tokens; use for any light panel you add.
- Ink: `#171717` — foreground text tone on light surfaces.
- Progress grey: `#d3d3d3` — the loading bar fill and its oversized percentage label.
- Warm taupe: `#7b6e65` — muted secondary text tone.

Everything else is derived: translucent black plates, white at partial opacity for the transparency checkerboard, backdrop blur and grayscale/contrast/brightness filters for the menu and processed overlays, and a faint red/green/blue channel fringe in the CRT overlay built from gradients at very low opacity (describe it, do not add new hex values).

Type character:

- One monospace family does almost everything: header, footer, buttons, speech overlay, credits. It is a modern, even, slightly technical monospace, used at small sizes with generous line-height. Weights range from very light (100, for oversized menu words and the progress percentage) through regular to semibold/bold for emphasis.
- A pixel-flavoured italic accent face appears only for flagged spans inside the animated speech text — a retro arcade italic used as seasoning, never for body copy.
- Sizing is viewport-relative on desktop: header/footer text about `0.94vw`, credits about `0.63vw`, header padding `3.125vw`, centre logo mark about `10.94vw` wide. Buttons are pill-shaped with radius about `2.34vw` on desktop.
- The clock colon blinks (see §8A), reinforcing the terminal feel. Keep letterforms plain; the personality comes from layout, the character, and the speech lines, not from display type.

## §2 The stage and canvas scene

The root stage fills the viewport exactly: fixed position, full width and height, black background, flex row, content centred both axes, monospace throughout. Behind the chrome sits a full-bleed canvas layer, absolutely positioned to cover the stage, with its opacity transitioning over 500 ms when it fades in or out (measured, §8A). In the replica this is `[Placeholder: canvas scene — a cheerful washing-machine character in a minimal room, gently idling]`, rendered as a labelled box or a simple CSS/SVG scene of your own invention. The exact interior of the reference scene was not recorded; do not claim specific furniture, camera moves, or character rigging. What is specified is the behaviour around it:

- The canvas never intercepts the drop target: drag events are handled on the stage container itself.
- While a file is dragged over the window, the stage gains a dashed white frame inset by 10 px on every side, with 20 px corner radius, pointer-events none, drawn above the scene but below the speech plate. It appears on drag-enter/over and disappears on drag-leave/drop. Its fade timing is not recorded; keep it instant or use the generic 300 ms ease from §8A only if you must animate it — instant is safer and honest.
- The character has at least three face states in the fiction — idle, working (two alternating frames), and pleased — swapped as the tool state changes (idle → waiting → done). In the replica, swap the placeholder label or a simple drawn face; the swap timing is not recorded.
- A CRT overlay sits above everything (very high z-index), pointer-events none: fine horizontal scanlines plus a faint vertical RGB fringe, background-size about `100% 2px` and `3px 100%`, with a 400 ms transition on its pseudo-element (measured). Keep it subtle enough that text stays readable. A second, even fainter dark wash pseudo-element exists at opacity 0 by default.

## §3 Header

Fixed to the top, full width, a three-column grid with `3.125vw` padding (bottom padding forced to 0), white monospace text, vertically centred, overflow hidden:

- Left cell (margin-right auto): a two-line link block. Line one: the fictional studio name in spaced capitals, e.g. `SUDS & CUTOUT STUDIO`. Line two: a live local clock `HH:MM` followed by a fictional place label, e.g. `, CET - PORTOFINO` — invent your own city and zone label. The colon inside the clock is wrapped in its own inline-block span that blinks on a 1000 ms infinite loop (opacity 0 → 1 → 0, measured). The clock updates on an interval; the reference refresh cadence is a JS literal of 5000 ms. Hovering this block swaps the speech overlay to a cheeky line about local time (fictional copy); leaving restores it. This left block can be hidden (opacity 0) in a "repositioned" header state — the transition for header links is 300 ms ease (measured).
- Centre cell: a wide, outlined, hand-drawn-feeling logo mark, about `10.94vw` wide on desktop (40vw in the small-screen rules), stroke width held at 1 px regardless of scaling, cursor pointer. In the replica use `[Placeholder: outlined wordmark]` as an inline SVG of your own drawing. Clicking it would leave to the studio home page; in the replica, link it to `https://sudsandcutout.example/` or make it inert.
- Right cell (margin-left auto): a row of header buttons with a large gap (about `7.97vw`), of which the visible one is a small round black pill button with an audio icon (speaker / muted speaker), empty text label, `aria-label` describing the toggle. This is the button measured in both viewports: on hover and click its background colour and transform transition over 200 ms with `ease` (measured in the rendered capture, §8A), and buttons generally lift by `translateY(-1px)` on hover. Toggling flips the icon state, updates the speech overlay to an enable/disable-audio line (fictional, kaomoji welcome), and persists the choice in local storage under a fictional key.

A full-screen menu layer also exists in the design system: fixed, full height, translucent black with a heavy backdrop filter (grayscale, low contrast, high brightness), column layout, 500 ms ease transitions, oversized very-light menu words at about `10.94vw` that turn signal orange and shift right by 4% on hover over 300 ms ease. Whether and how the menu opens on this particular screen was not recorded; if you include it, keep it behind the same measured transitions and fictional labels, and do not invent an opening gesture beyond a plain button toggle.

## §4 Speech overlay (the character talking)

Near the bottom centre sits the character's voice: a solid black plate, centred with `left: 50%` and `translateX(-50%)`, bottom offset about `3.91vw` on desktop, padding 10 px, max-width `calc(100% - 40px)`, column flex, centred text, white monospace, z-index above the processed layer. Two lines:

- Upper line: Japanese, margin-bottom 10 px, centred.
- Lower line: English, centred.

Both lines are fictional. Example pair for the idle state: 「写真をちょうだい、背景を洗い流すよ！」 / "Hand me a picture and I will wash the background away!" Write a small set of state lines in the same spirit: greeting, friendly-machine introduction, please-wait (two variants), thank-you, give-me-a-picture (two variants), refusal for a non-image file, release/done, drag instruction, and short onomatopoeia lines for the working state (squeak, knock, swish). The overlay cycles lines on its own while idle and switches lines with tool state; the exact rotation interval was not recorded, so pick a calm cadence and label it as your choice in code comments, not as measured fact.

Text reveal: each line is split into per-character spans grouped by word. Characters start at opacity 0 and pop in one by one: each character runs a 100 ms forwards animation whose keyframes hold opacity 0 until 99% and snap to opacity 1 at 100% — effectively a hard typewriter pop, not a fade. Delays step by 70 ms per character index (0 ms, 70 ms, 140 ms, …), measured in the rendered capture in both viewports with delays running to 1190 ms for the captured lines, and defined in CSS for indices far beyond that. The character spans also carry a 1000 ms transform transition (measured in CSS). Flagged accent spans use the pixel italic face from §1. When a new line replaces the old, the whole split-and-pop sequence replays.

The plate is normally pointer-events none. When processed images are showing, it becomes clickable ("links" state): hovering lifts it by `translateY(-2px)` and scales it to 1.01, both lines gain a 1 px white underline and pointer cursor, and clicking it downloads the processed image(s). The plate's own transition is 400 ms (measured, `transition: all .4s`).

## §5 Footer and credits

Fixed to the bottom, full width, `3.125vw` padding, flex row, space-between, white monospace at about `0.94vw`, pointer-events none as a container, z-index below the speech plate:

- Left: the drag hint — a small icon (`[Placeholder: drag icon]`, about `3.91vw` wide) beside two lines of text, "Drag & Drop" / "Images", gap 10 px, 300 ms ease transition. This hint is hidden on small screens, where the upload button takes over (§7).
- Centre: the music credit, absolutely centred (`left: 50%`, `translateX(-50%)`), bottom about `2.34vw`, smaller text (about `0.63vw`), a tiny music-note icon (`[Placeholder: music note icon]`, about `0.78vw`) plus a fictional credit such as `“theme of a laundromat at closing time” by The Spin Cycle Trio`. It is a link; point it at a `.example` address. On small screens the icon is hidden and the credit stretches full width, centred, at about `2.57vw`.
- The footer and credits start at opacity 0 and fade to opacity 1 once the stage reports "loaded", over a 400 ms transition (measured). Before that moment the stage shows only the loader (§6) and the speech plate.

## §6 Loading state

Until the scene and model report ready, the centre of the stage shows the loader: a 150×150 px pixel-art face (`[Placeholder: pixel face, working]`), image-rendering pixelated, margin-bottom 10 px, bouncing on a 1000 ms infinite loop — translateY 0 → −10 px → 0 — with an overshoot easing `cubic-bezier(0, 1.19, 0.64, 1.39)` (measured; note this is a loader artifact and is excluded from the genuine-motion count, but it is still part of the design to reproduce). The loader wrapper is pointer-events none and its opacity is tied to the loaded flag.

Pinned near the bottom, 20 px from each side, a 4 px-high progress bar: a hard-stop linear gradient in progress grey filling to a `--completion` percentage, transparent beyond it. An oversized, very light (weight 100) percentage label at 40 px in the same grey with difference blend mode may accompany it. The completion value climbs in small steps on a 10 ms JS interval toward 99% while loading (JS literal: +0.4 per 10 ms tick); it is a perceived-progress trick, not real model progress. Once loaded, the loader unmounts, the footer/credits fade in (§5), and the speech overlay greets the visitor.

## §7 Upload, processing, and processed overlay

Input paths:

- Desktop: drag and drop one or more image files anywhere on the stage (§2 dashed frame). A hidden file input (`accept="image/*"`, multiple) backs the upload button.
- Small screens (max-width 768 px): an explicit pill button appears — black fill, white text, drag icon at 30 px height plus the label "Upload picture", flex row, gap 10 px, padding `12px 20px`, centred. It is shown only while no images are loaded and the stage is ready; on desktop this button is `display: none`. All pill buttons share the measured style: black background, white monospace text at about `0.94vw` (about `3.43vw` on small screens), pill radius about `2.34vw` (about `8.57vw` small), padding about `0.39vw 0.63vw` (about `1.43vw 2.29vw` small), minimum size about `1.95vw` (about `7.14vw` small), no border, no outline, nowrap, cursor pointer, 200 ms transition on all properties, hover lift `translateY(-1px)` and a slightly translucent black hover fill. Outline/transparent variants exist (transparent fill, ink text, 1 px ink border for outline, translucent white hover).

Processing flow (fictionalised but structurally faithful):

1. On drop/select, non-image files are refused with the character's "no" line and a refusal sound state. Accepted types in the reference logic are PNG, JPG/JPEG, WebP, and AVIF.
2. The character switches to a please-wait line; working face frames alternate; onomatopoeia lines may interleave. Sound-effect timing literals exist (open/close cues at 1150 ms and 3450 ms after the first file) — treat these as optional flavour, not visual motion.
3. Each finished image becomes a card in the processed overlay: a fixed, full-viewport layer (`100dvh`), backdrop blur 10 px, user-select none, z-index below the speech plate. Cards are 500×500 px on desktop, 250×250 px on small screens, absolutely positioned, draggable with inertia; while dragging, the card skews and rotates proportionally to horizontal velocity (skew and rotateZ both at velocity/10 degrees — a JS literal relationship, not a timed animation). The card image sits on the transparency checkerboard: 20 px squares built from four 45-degree white-at-partial-opacity gradients, 2 px white border, 20 px radius, object-fit contain, pointer-events none on the image itself.
4. The overlay enters/leaves with a 500 ms ease transition: from/to opacity 0 and `translateX(100%)` (measured). A generic fade transition (opacity, 500 ms ease) is used for other conditional blocks.
5. A Close pill sits fixed at the top right of the overlay, offset about `1.95vw` from each edge. Closing returns to the idle stage.
6. Download: with the processed overlay open, the speech plate becomes the download trigger (§4). One image downloads as a single PNG; several download as a zip of processed files. Filenames are fictional, e.g. `washed_cutout.png`. After download, the overlay closes and the character says thank-you.

What was not recorded: the exact processing duration (it depends on the visitor's device and image), the card entrance stagger if any, and the inertia physics constants beyond the velocity skew/rotate relationship above. Do not invent numbers for these.

## §8A Motion Table

Evidence priority: rendered capture first, then measured CSS, then JS literals. "Rendered" means the animation was observed running in a real browser at 1440×900 and/or 390×844. Loader/spinner artifacts are marked and excluded from the genuine count.

| # | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---------|---------|--------|----------|-----------------|--------|----------|
| 1 | Speech line appears / changes | Each character span in the Japanese and English lines | Opacity holds 0 until 99%, snaps to 1 at 100% (hard pop), fill forwards | 100 ms | 70 ms per character index (0, 70, 140, … 1190 ms observed) | linear effect; per-keyframe `ease` | Rendered, both viewports (40 events) + CSS |
| 2 | Hover / click on audio toggle button | Small round header button | Background colour and transform transition; hover lift `translateY(-1px)` | 200 ms | 0 ms | ease | Rendered, both viewports (6 events) + CSS `transition: all .2s` |
| 3 | Loading | Pixel face loader image | Bounce translateY 0 → −10 px → 0, infinite | 1000 ms | 0 ms | cubic-bezier(0, 1.19, 0.64, 1.39) | Rendered both viewports + CSS — loader artifact, excluded from genuine count |
| 4 | Always (header clock) | Colon span inside the clock | Blink opacity 0 → 1 → 0, infinite | 1000 ms | 0 ms | not recorded (default) | CSS keyframes |
| 5 | Stage becomes loaded | Footer row and music credits | Opacity 0 → 1 | 400 ms | 0 ms | not recorded (default) | CSS |
| 6 | Speech plate state/hover change | Speech overlay plate | All properties; in clickable state hover adds translateY(-2px) scale(1.01) | 400 ms | 0 ms | not recorded (default) | CSS |
| 7 | Processed overlay opens/closes | Processed-images layer | Opacity 0 ↔ 1 and translateX(100%) ↔ 0 | 500 ms | 0 ms | ease | CSS |
| 8 | Generic conditional block toggles | Fading blocks | Opacity 0 ↔ 1 | 500 ms | 0 ms | ease | CSS |
| 9 | Menu opens/closes | Full-screen menu layer | All properties; from/to opacity 0 | 500 ms | 0 ms | ease | CSS |
| 10 | Hover on menu word | Oversized menu heading | Colour to signal orange, translateX(0) → translateX(4%) | 300 ms | 0 ms | ease | CSS |
| 11 | Hover/state on header link, drag hint, credits | Header link block, footer drag hint, credit line | All properties | 300 ms | 0 ms | ease | CSS |
| 12 | Canvas scene fades | Full-bleed canvas layer | Opacity | 500 ms | 0 ms | not recorded (default) | CSS |
| 13 | CRT overlay change | CRT pseudo-element | All properties (scanline/fringe layer) | 400 ms | 0 ms | not recorded (default) | CSS |
| 14 | Speech character transform change | Character spans | Transform transition | 1000 ms | 0 ms | not recorded (default) | CSS |
| 15 | Nav title swap | Nav title element | Enter: opacity + transform; leave: opacity + transform | 100 ms enter / 70 ms leave | 0 ms | not recorded (default) | CSS |
| 16 | Loading progress | Progress bar fill | Completion percentage climbs toward 99% | +0.4% per 10 ms tick | — | linear steps | JS literal |
| 17 | Clock refresh | Header clock text | Time text updates | every 5000 ms | — | — | JS literal |
| 18 | Dragging a processed card | Cut-out card | Skew and rotateZ proportional to horizontal velocity (velocity/10 deg), inertia on release | not recorded | — | not recorded | JS literal relationship |
| 19 | Scroll hint accent (design system) | Small orange accent block icon | translateY 0 → −5 px → 0, infinite | 1000 ms | 0 ms | not recorded (default) | CSS keyframes |
| 20 | Utility transitions (design system) | Elements with transition utilities | Colour/opacity/all properties | 100 / 150 / 200 ms variants | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) default; ease-in cubic-bezier(0.4, 0, 1, 1); ease-out cubic-bezier(0, 0, 0.2, 1); ease-in-out cubic-bezier(0.4, 0, 0.2, 1) | CSS tokens |

Not recorded: canvas scene internal animation (camera, character rig, idle loop timing), speech-line rotation interval, face-state swap timing, drag-frame fade, processing duration, card entrance stagger, menu opening gesture on this screen, and any scroll-driven motion (the stage does not scroll).

## Responsive

Verified at two viewports: desktop 1440×900 and mobile 390×844. Both rendered the same single fixed stage with no scrolling (page height equal to viewport height in both), the same speech-overlay character pop (100 ms, 70 ms stagger), the same audio-button 200 ms transitions, and the same loader bounce. No viewport timed out.

The breakpoint that matters is max-width 768 px:

- Header/footer/credits text jumps from about `0.94vw`/`0.63vw` to about `3.43vw`/`2.57vw`; the centre logo mark widens to 40vw; the credit icon hides and the credit line goes full width.
- The footer drag hint hides; the "Upload picture" pill button appears instead (it is `display: none` above the breakpoint).
- Pill buttons grow: radius about `8.57vw`, text about `3.43vw`, padding about `1.43vw 2.29vw`.
- The speech plate moves to a bottom offset of about `7.81vw`, text about `3.43vw`, full width within the 40 px gutter, overflow hidden.
- Processed cards shrink from 500×500 px to 250×250 px.
- The header audio button remains present and tappable in the mobile capture despite a "hide on mobile" flavour in its naming — keep it visible.

Intermediate widths between 390 px and 1440 px were not separately verified; the viewport-relative sizing carries the layout, and the 768 px rules are the only hard switch specified.

## What does not exist

- No scrolling page, hero section, feature list, pricing, testimonials, FAQ, or footer sitemap. One fixed stage only.
- No account, login, upload history, or cloud storage. Processing is presented as local to the browser.
- No cookie/consent banner, newsletter popup, or chat widget.
- No settings panel, quality selector, or background-colour picker in the visible stage (an edit-modal state exists in code but no visible entry point was recorded; do not invent one).
- No visible menu button was recorded on this screen, even though menu layer styles exist in the design system.
- No real brand, character, song, city, or font names anywhere. No external image, audio, or model URLs.
- No recorded canvas-scene interior: no specified room, furniture, camera path, or character model beyond a placeholder.

## Build

Build as a single page with a component structure mirroring the stage: `Stage` (drop handling, loaded flag, tool state), `Header` (clock, logo placeholder, audio toggle), `SpeechOverlay` (bilingual lines, character splitter), `Footer` (drag hint, credits), `Loader` (bouncing face placeholder, progress bar), `ProcessedOverlay` (draggable checkerboard cards, close pill), and `CrtOverlay`. Plain HTML/CSS/JS or any framework is fine; keep the measured values literal:

- Stage fixed, black `#000000`, flex centred; canvas placeholder absolute full-bleed with 500 ms opacity transition.
- Header grid three columns, `3.125vw` padding; clock colon blink 1000 ms infinite; header links 300 ms ease.
- Speech plate black, centred, bottom `3.91vw` (7.81vw under 768 px), 400 ms transition; character spans opacity 0, pop animation 100 ms forwards with 70 ms index stagger, keyframes 0%/99% opacity 0, 100% opacity 1.
- Buttons pill, black on white text, 200 ms all-property transition, hover `translateY(-1px)`.
- Loader face 150×150 px pixelated, bounce 1000 ms infinite cubic-bezier(0, 1.19, 0.64, 1.39); progress bar 4 px, grey `#d3d3d3` hard-stop gradient driven by a `--completion` variable ticking +0.4% every 10 ms to 99%.
- Footer/credits opacity 0 → 1 over 400 ms on loaded.
- Processed overlay backdrop blur 10 px, enter/leave 500 ms ease from opacity 0 + translateX(100%); cards 500 px (250 px small) with 20 px checkerboard, 2 px white border, 20 px radius; drag with velocity skew/rotate at velocity/10 degrees.
- CRT overlay pointer-events none, scanlines `100% 2px` plus RGB fringe `3px 100%`, 400 ms pseudo-element transition.
- Drag-over dashed white frame inset 10 px, radius 20 px.
- Fictional copy everywhere; `.example` for any link/email; placeholder boxes labelled for every media slot.

Fake the removal: on drop, show waiting lines for a short, clearly simulated interval, then present the dropped image (or a placeholder) on the checkerboard card. Never claim a real model ran.

## Verify

- At 1440×900 and 390×844 the stage fills the viewport with no scrollbars and no page scroll.
- Speech lines pop in character by character: 100 ms snap, 70 ms stagger, replaying on every line change, in both viewports.
- Audio toggle button transitions background and transform over 200 ms ease on hover/click, lifts 1 px on hover, flips icon, updates speech line, persists choice.
- Loader face bounces 1000 ms with the overshoot easing; progress bar climbs in 10 ms ticks; footer and credits fade in over 400 ms once loaded.
- Dragging a file over the window shows the dashed inset frame; dropping an image runs the waiting state and opens the processed overlay with a 500 ms ease slide/fade; non-images get the refusal line.
- Processed cards drag with velocity skew/rotate, sit on the 20 px checkerboard, close via the Close pill; speech plate becomes the underlined, lifting download trigger while the overlay is open.
- Under 768 px: drag hint hidden, upload pill visible, cards 250 px, speech plate and type scaled per the Responsive section.
- Only the seven §1 hex values appear; no real names, fonts, URLs, or consent banner anywhere; every media slot is a labelled placeholder.

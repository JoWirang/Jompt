---
title: Curious Parcel — An Interactive Newsletter Archive
sourceUrl: https://300.yourmajesty.co/
siteType: Editorial & Blog
author: tole
tags: interactive-archive, newsletter, webgl-grid, editorial, dark
---

# Curious Parcel — An Interactive Newsletter Archive

## Role

Build a single-screen, immersive editorial archive for a fictional weekly newsletter called Curious Parcel, published by a fictional independent design studio named Northlight Field Office. The page celebrates issue 240 of a newsletter that collects links about design, technology, science, and culture. Instead of a conventional scrolling article list, the archive is a vast dark field of cover tiles that a visitor enters, drags through, and opens one issue at a time. Treat the whole viewport as the product: there is no ordinary page scroll, no marketing sections below the fold, and no footer in the usual sense. Every state — arrival, introduction, exploration, issue detail, and signup — happens as a layer over the same black canvas.

The visual character is restrained and gallery-like. Black and white do almost all of the work, photography and illustration inside the tiles supply the colour, and typography alternates between a light, elegant serif for display moments, a clean grotesque sans for reading text, and an uppercase monospace for labels and controls. Motion is slow, weighted, and expo-eased; nothing bounces, spins for decoration, or snaps abruptly. The result should feel like handling printed cards on a dark table under a single lamp.

## Goal

A visitor should understand three things within seconds: this is a milestone archive of a long-running newsletter, the field of images can be explored by dragging, and any tile can be opened to reveal the links curated in that issue. The secondary goal is conversion to the newsletter itself, handled by a single pill-shaped email signup that rests at the bottom centre of the screen once the introduction has passed. The page must work as a complete front-end replica with fictional data: one hundred issue tiles, a working introduction gate, a draggable grid with inertia and subtle image distortion, a detail overlay with link cards, and a signup form with a success state. No real articles, real publication names, real people, or real outbound destinations may appear; every link target is a fictional placeholder.

## Rules

- One viewport, no document scroll. The body is exactly the height of the dynamic viewport, overflow is hidden, and horizontal overscroll is suppressed. Exploration happens by dragging the tile field, never by scrolling the page.
- All names, issue subjects, dates, link titles, and copy are fictional. Invent plausible editorial subjects such as "Maps drawn from memory" or "The quiet return of the public library" and fictional link titles to match.
- Email addresses and links use the `.example` suffix only, for example `hello@curiousparcel.example` and `https://curiousparcel.example/issues/240`. Never use a real domain.
- Media is represented by labelled placeholder boxes in the build brief, but in the rendered replica each tile should show a generated abstract cover composition — gradients, geometric shapes, halftone dots, or typographic posters — so the field reads as a wall of distinct covers. Label each placeholder with its issue number in the data model, not necessarily on screen.
- Do not replicate any cookie banner, consent dialog, or privacy prompt. None belongs in this design.
- Keep the palette to the measured colours listed in §1. Colour arrives through tile artwork only; chrome, text, and controls stay monochrome.
- Type is described by character, not by proprietary name: a light high-contrast serif for display, a neutral grotesque sans for body and dates, and an uppercase monospace for buttons, labels, and subjects.
- Motion values in §8A are measured or taken from script literals. Where a value is marked "not recorded", choose a tasteful equivalent and do not present an invented number as measured fact.
- The introduction is a gate, not a splash screen that dismisses itself. The visitor reads a short statement and presses one button to enter; the archive then reveals itself.
- Keyboard and touch equivalents are required: arrow keys pan the field, Enter opens a focused tile, Escape closes the detail overlay, and touch drag pans with the same inertia as mouse drag.

# Replica Specification

## §1 Palette and type

Measured colours, four distinct values in total:

- `#000` — page background, button hover fill, and text on white surfaces. The entire stage sits on pure black.
- `#fff` — primary text on black, the resting fill of pill buttons, the signup input background, and the hover fill of link cards.
- `#353535` — the signup submit segment and the success panel that wipes over the signup form. A soft charcoal, clearly lighter than the stage.
- `#333` — the one-pixel border of link cards in the detail overlay.

One further surface is a translucent near-black grey at roughly ninety percent opacity, used as the resting background of link cards so the tile field ghosts through behind them. Describe it in words in code comments; do not add a fifth hex value to the palette. Tile artwork may use any colours, because the artwork is content, not chrome.

Typography has three voices. The display voice is a light-weight, high-contrast serif with fine hairlines and generous apertures, used for the wordmark, the introduction statement, section numerals, and the giant issue number in the detail overlay. It is set tight, often with line-height near 0.63 for the giant numeral and around 1.27 for the introduction paragraph. The reading voice is a clean grotesque sans with even stroke weight, used for the small wordmark companion line, dates in the detail overlay, and link-card copy at about 1rem with 1.3 line-height. The label voice is an uppercase monospace with slight letter-spacing, used for button copy at about 1.0625rem, issue subjects at 1.25rem with 1.35 line-height, card numbers at 0.8125rem underlined with a 2px offset, and the floating issue indicator at 1.125rem.

Sizes are fluid. The introduction statement is 3rem on large screens, scales with viewport width through the middle range, and settles at 1.5rem on small screens. The wordmark is about 4.5rem, scaling to roughly five percent of viewport width, then 3.25rem on phones. The detail numeral is 12.5rem at full size. Button copy, card copy, and signup text all have viewport-relative sizes in the wide range and fixed rem sizes at the extremes, so text breathes with the window instead of jumping at breakpoints.

## Stage and tile field

The stage is fixed to the viewport, full width and full small-viewport height, overflow hidden, with touch action disabled so dragging never fights the browser. Behind everything sits a full-screen canvas that renders the tile field with a subtle ripple distortion; in front of it, a grid layer holds one hundred tiles in ten columns. The grid is deliberately larger than the screen — at least twice the viewport in both dimensions — centred with an offset of about 140px plus 3.5vw horizontally and minus ten percent of viewport height vertically, so the field feels like a crop of something much bigger. Gutters between tiles are about seven percent of viewport width on desktop and collapse to 32px on small screens. Each tile is about fifteen percent of viewport width with a minimum width of 280px, dropping to a 200px minimum on narrow screens.

Tiles are cover images with no visible captions, borders, or shadows. Their variety is the decoration: some are photographic, some typographic, some flat illustration. In the replica, generate one hundred distinct abstract covers from a seeded palette of shapes and gradients, each labelled in data as "Issue cover placeholder" plus its number. The field rests slightly dimmed while the introduction is visible, brightens when the visitor enters, and dims again behind the detail overlay. Dragging pans the field with inertia; releasing lets it glide and settle. A gentle ripple distortion follows drag velocity and relaxes when the field is still, stronger while an issue detail is open, absent while simply browsing. The exact drag friction and velocity mapping are not recorded; tune them so a firm drag crosses roughly one screen and the settle feels like expo easing rather than a spring.

## Header wordmark

Centred at the top, about 47px from the edge on desktop and 31px on phones, sits the wordmark lockup: the newsletter name "Curious Parcel" in the display serif at about 4.5rem, baseline-aligned with a two-line companion in the grotesque sans at about 1.1875rem reading "Curated by" over "Northlight Field Office". The gap between name and companion is about 25px, tightening to 16px on small screens. The lockup is hidden during the introduction, fades in once the archive opens, and fades out again when an issue detail takes over, so the detail numeral never competes with the masthead. It is not a navigation bar: there are no menu items, no search, and no account controls anywhere on the page.

## Introduction overlay

The first thing a visitor sees, above the dimmed tile field, is a centred column about 1064px wide at most, padded 16px vertically and 32px horizontally, positioned slightly above true centre. It contains one paragraph in the light display serif, centred, and one pill button beneath it, with about 45px of space between them. Fictional copy in the same spirit: "To mark issue 240 of a newsletter we still write by hand, we built a room where every past edition can be wandered through. Thank you for staying curious with us — come and look around." The button reads "Enter the archive".

The paragraph arrives line by line: each line rises from below its mask, from about 108 percent offset, slightly scaled down and transparent, over 1700ms with expo in-out easing and a 100ms stagger between lines. The button follows from 50px below, scaled to 0.9 and transparent, after a 500ms delay, over 1500ms with the same easing. Pressing the button fades the whole introduction out over 500ms linearly, disables its pointer events, brightens the tile field, and brings in the wordmark, the signup pill, and the floating issue indicator. Before entry, a short ripple introduction plays across the canvas over about 4000ms, with the text sequence beginning about 800ms before that ripple completes; the precise shader choreography is not recorded and may be approximated with a radial distortion wave.

## Pill button

Every primary control uses the same pill button. It is a fully rounded capsule, radius 999px, with a white resting fill and black uppercase monospace copy, padded about 13px vertically and 40px horizontally on desktop, scaling fluidly in the middle range, and tightening to 7px by 35px on small screens. The hover state is a second copy of the button stacked in the same grid cell, filled black with white copy, revealed by an expanding clip-path: at rest it is clipped to the centre point, on hover it opens to a 1px inset capsule over 600ms with expo in-out easing, while the white copy scales up to 1.15. The effect is a black lozenge blooming from the middle of the white pill. The same component serves as "Enter the archive" and as the "Close" control in the detail overlay, so its behaviour must be identical in both places. Focus-visible styling should mirror the hover bloom so keyboard visitors get the same feedback.

## Floating issue indicator

While browsing the field on a device with a pointer, a small uppercase monospace label follows the cursor, naming the issue currently under it, for example "Issue 187". It is fixed-positioned, pointer-events none, never selectable, and fades in and out over 250ms with a 50ms delay as the cursor enters and leaves tiles. It disappears entirely on small screens and touch devices, where there is no hover to annotate. Its exact offset from the cursor is not recorded; place it slightly below and right of the pointer so it never covers the tile being read. When the detail overlay opens, the indicator hides immediately.

## Email signup

Resting at the bottom centre of the screen, 30px from the edge, is the signup bar: a rounded rectangle, radius 20px, about 531px wide on desktop, scaling to roughly thirty-seven percent of viewport width in the middle range, then 420px, then 327px on the smallest screens, never exceeding ninety-five percent of the viewport. It is a horizontal flex row with hidden overflow: a white email input that grows to fill the space, padded 11px by 8px by 11px by 23px, in the grotesque sans at 1rem, placeholder text "Email address"; and a charcoal submit segment on the right, rounded only on its right corners at 20px, padded 11px by 27px by 11px by 21px, carrying uppercase monospace copy "Join the parcel". The bar fades in over 500ms linearly with a 1000ms delay after entry, and hides with no delay when the detail overlay opens.

On submit with a valid address, the form scales down to 0.8 and fades out over 400ms ease-in-out, while a charcoal success panel wipes upward over the whole bar — clip-path opening from the bottom edge to full coverage over 800ms with expo in-out easing — revealing centred uppercase monospace text: "Welcome aboard". The submitted state waits about 2400ms before its transition delay elapses, giving the visitor time to read the confirmation; after that the bar may rest quietly or fade away, but it must not reappear as an empty form. Invalid addresses use native browser validation with a simple email pattern; no custom error banner is part of the design.

## Issue detail overlay

Clicking or tapping a tile opens the detail overlay: a fixed full-screen layer above the field, fading in over 1000ms linearly, with its own vertical scrolling and hidden scrollbars. The selected tile appears to flip and travel toward the viewer over 1800ms with expo in-out easing — rotating around its vertical axis, moving to centre, and darkening the surrounding field — while a gentle ripple strengthens across the background over the same 1800ms. Closing reverses the journey over 1500ms with the same easing, the tile settling back into its slot in the field and the ripple relaxing to zero over 1800ms. A "Close" pill button sits fixed at the top left, 30px from each edge on desktop, centred at the bottom of the column on small screens.

Inside, the content column has generous vertical rhythm: about 100px gaps between blocks on desktop, 40px on small screens, top padding near twenty percent of viewport height, and 80px of bottom padding. The header row pairs a giant issue numeral in the display serif — 12.5rem, line-height 0.63, never wrapping — with a data column at most 400px wide containing the issue date in uppercase grotesque sans at 1.5rem with a half-pixel white text stroke, and the issue subject in uppercase monospace at 1.25rem, for example "ISSUE 187 — CARTOGRAPHY OF SMALL HOURS". Fictional dates run weekly; invent a consistent calendar ending at issue 240.

Below the header, the issue's curated links appear as a wrapping row of cards, gap 25px, maximum width about 1250px. Each card wrapper is 220px wide, 170px in the middle range. Cards fade and rise into place with the one keyframed animation in the stylesheet: from 80px below and transparent to resting position and full opacity, over 1000ms with expo-out easing, delayed by 800ms plus 50ms per card index, filling forwards. This stagger is the signature entrance of the detail view and must be preserved exactly.

## Link cards

Each link card is a block with a 1px `#333` border, 3px radius, translucent near-black background, minimum height 174px, and padding of 20px by 17px. Inside, a column with 16px gaps holds an underlined monospace number such as "01" at 0.8125rem, then the fictional link title in grotesque sans at 1rem with 1.3 line-height, clamped to five lines with overflow hidden. A small arrow glyph rests at the bottom right, 10px from each edge, invisible and offset by half its size diagonally. On hover, over 400ms ease-in-out, the card inverts to a white background with black text and white border, scales to 1.05, and the arrow slides to its resting corner while fading in. Cards are links to fictional `.example` destinations and open in a new tab in the replica, since the archive itself must never be navigated away from. Between eight and twelve cards per issue is a believable count; generate titles that match each fictional subject.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Introduction paragraph lines | Rise from 108% below mask, scale 0.9 to 1, fade in, 100ms stagger | 1700ms | expo in-out | script literal |
| Page load | Introduction button | Rise 50px, scale 0.9 to 1, fade in after 500ms delay | 1500ms | expo in-out | script literal |
| Page load | Introduction wrapper | Fade to full opacity | 500ms | linear | script literal |
| Page load | Canvas ripple introduction | Distortion wave across tile field, text begins 800ms before completion | 4000ms | not recorded | script literal |
| Enter pressed | Introduction overlay | Fade out, pointer events off | 500ms | linear | script literal |
| Enter pressed | Tile field entrance | Tiles travel from scattered offsets into grid positions, brightening | 2000ms | expo in-out | script literal |
| Enter pressed | Wordmark | Fade in after 300ms delay; fade out with 100ms delay when hidden | 1000ms | linear | stylesheet |
| Enter pressed | Signup bar | Fade in after 1000ms delay; hide with no delay | 500ms | linear | stylesheet |
| Hover | Pill button black layer | Clip-path blooms from centre point to 1px inset capsule | 600ms | expo in-out | stylesheet |
| Hover | Pill button white copy | Scale to 1.15 | 600ms | expo in-out | stylesheet |
| Hover tile | Issue indicator | Fade in or out, 50ms delay | 250ms | not recorded | stylesheet |
| Drag | Tile field | Pan with inertia and velocity ripple | not recorded | not recorded | observed behaviour |
| Idle drift | Canvas ripple | Slow ambient distortion cycle | 8000ms | power1 in-out | script literal |
| Tile opened | Selected tile | Flip around vertical axis, travel to centre, field darkens | 1800ms | expo in-out | script literal |
| Tile opened | Background ripple | Strength rises to a gentle level | 1800ms | expo in-out | script literal |
| Tile opened | Detail overlay | Fade in | 1000ms | linear | stylesheet |
| Tile opened | Link cards and close button | Rise 80px and fade in, delay 800ms plus 50ms per index, fill forwards | 1000ms | expo out, cubic-bezier(0.16, 1, 0.3, 1) | rendered |
| Detail closed | Selected tile | Return flip and travel back to grid slot | 1500ms | expo in-out | script literal |
| Detail closed | Background ripple | Strength relaxes to zero | 1800ms | expo in-out | script literal |
| Hover | Link card | Invert to white, scale to 1.05 | 400ms | ease-in-out | stylesheet |
| Hover | Link card arrow | Slide from diagonal offset to corner, fade in | 400ms | ease-in-out, opacity linear | stylesheet |
| Submit | Signup form | Scale to 0.8 and fade out | 400ms | ease-in-out, opacity linear | stylesheet |
| Submit | Success panel | Clip-path wipe from bottom edge to full cover | 800ms | expo in-out | stylesheet |
| Introduction text state change | Introduction paragraph | Opacity transition | 400ms | linear | stylesheet |

The rendered close-button entrance confirms the card stagger values in a real browser at both desktop and mobile sizes: 1000ms duration, 800ms base delay, expo-out keyframe easing. Everything else in the table is stylesheet or script evidence and should be implemented as written; rows marked "not recorded" are the only places where the builder's judgement replaces measurement.

## Responsive

The design is fluid first and breakpoint second. A wide tier above roughly 1440px uses fixed rem sizes; through the middle range, type and padding scale with viewport width so the composition keeps its proportions; below about 1080px and again below 768px, fixed sizes return and layout shifts begin. The introduction statement drops to 1.5rem on small screens, the wordmark to 3.25rem with a 0.75rem companion, and the signup bar steps down through 420px to 327px wide. Tile minimum width falls from 280px to 200px and gutters from seven percent of viewport width to 32px, so a phone still sees a field of covers rather than a single column.

In the detail overlay on small screens, the column reverses so the close button rests at the bottom, the header stacks with the data column above the numeral, the numeral shrinks to 4rem, gaps tighten to 20px, and the link cards become a single horizontally scrolling row of 220px cards with 16px gaps and hidden scrollbars instead of a wrapping grid. The floating issue indicator is removed entirely on small screens. Honest limits: the drag-and-ripple field was verified at desktop 1440 by 900 and mobile 390 by 844 only; intermediate widths follow the fluid rules above but were not individually rendered, and very short landscape viewports may crowd the introduction column, in which case the statement should shrink before the button moves.

## What does not exist

There is no navigation menu, no search, no filtering by topic or year, no pagination, and no conventional article page; the detail overlay is the deepest level. There is no footer, no social icon row, no share buttons, no comments, no author bios, and no related-issues rail. There is no light mode and no theme toggle. There are no prices, plans, or checkout, because the newsletter is free and the only conversion is the email signup. There is no cookie banner or consent prompt to reproduce. There is no loading percentage or progress bar; the introduction ripple is the loading experience. Sound does not exist. If a builder feels tempted to add any of these, the correct move is to leave the black stage emptier.

## Build

Build as a single-page front-end application with a canvas layer for the tile field, a DOM layer for overlays, and a small state machine with four states: introduction, browsing, detail, and submitted. Generate one hundred fictional issues in data, each with a number, a weekly date, an uppercase subject, a cover placeholder seed, and eight to twelve fictional link cards pointing at `.example` destinations. Render covers as generated abstract compositions on the canvas so the ripple distortion can bend them; keep the DOM grid as the accessible fallback with real buttons for each tile, labelled by issue number and subject. Implement drag with pointer events, inertia on release, and arrow-key panning; implement the pill button once and reuse it for entry and closing; implement the signup with native validation and the clip-path success wipe. Respect reduced-motion preferences by shortening the ripple and entrance sequences to simple fades while keeping every state reachable. Keep all copy fictional, all links on `.example`, and the palette limited to the four measured hex values plus tile artwork.

## Verify

Check that the page never scrolls and the body exactly fills the viewport at desktop and mobile sizes. Confirm the introduction paragraph lines rise with a 100ms stagger over 1700ms, the button follows after 500ms, and pressing it fades the introduction over 500ms while the wordmark, signup, and indicator arrive. Drag the field in every direction and confirm inertia, ripple, and a clean settle with no exposed edge. Hover tiles and confirm the indicator names the right issue and fades over 250ms. Open an issue and confirm the tile flip takes 1800ms, the overlay fades over 1000ms, and cards rise 80px over 1000ms with delays of 800ms plus 50ms per index. Close it and confirm the 1500ms return. Hover every pill and card to check the 600ms clip bloom and 400ms inversion. Submit the signup with a valid fictional address and confirm the scale-down, the 800ms success wipe, and the welcome message. Finally, search the build for real brand names, real domains, and any hex value outside the four measured ones; all three searches must come back empty.

---
title: The Last Romantics — A Guest's Film Roll
sourceUrl: https://cristinagottardi.com/paparazza/
siteType: Portfolio
author: tole
tags: wedding photography, film roll, archive index, draggable wall, editorial
---

# The Last Romantics — A Guest's Film Roll

## Role

You are a front-end developer building a single-page, experimental wedding-photography portfolio for a fictional photographer who shoots friends' weddings from the edge of the room, as a guest rather than as hired crew. The whole experience lives in one viewport: there is no conventional scrolling page, no hero-plus-sections marketing layout, and no booking funnel. Instead the visitor moves between three lettered views — a miscellany wall, an archive index, and an about file — the way one flips through a photographer's dossier.

## Goal

Recreate the feeling of a printed contact sheet come alive: a warm off-white paper ground, near-black ink, tiny uppercase mono labels, an oversized variable serif wordmark, and photographs treated as physical prints that can be dragged, framed, developed, and browsed roll by roll. Every wedding is presented as one film roll shot from the border of the hall; couples are never named, only roll numbers, places, dates, camera, and frame counts appear.

## Rules

- Fictionalise all copy. Invent the photographer's name, city, rolls, places, and dates; do not reuse any real person's name, couple names, or exact wedding data.
- One viewport, three views. Navigation switches views in place; the document itself does not scroll like a normal page.
- Photographs are labelled placeholder boxes with orientation (landscape or portrait) noted; never hotlink real images.
- Contact details use `.example` addresses only, for example `hello@lastromantics.example`.
- No cookie or consent banner of any kind.
- No gradients as decoration, no drop shadows on cards, no rounded marketing cards; corners are essentially square, with circles reserved for small dials and markers.
- Respect `prefers-reduced-motion`: entrances collapse to instant state changes.
- Keyboard support is required: arrow keys move through a roll and between views where the specification says so.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as flat fills only:

- Paper ground: `#f2f1ee`
- Ink: `#111`
- Pure white (print borders, inverted ground text): `#fff`
- Pure black (inverted ground): `#000`
- Hairline grey: `#d3d1cc`
- Mid grey for muted labels: `#8a8a8a`
- Frame grey: `#c9c7c2`

The site alternates between the light paper scheme (paper ground, ink text, grey muted labels) and an inverted scheme (black ground, white text) depending on view and on a visitor-chosen presentation mode; the same seven values cover both. Type is two families described by character only: a variable display serif with weight and width axes, used huge for the wordmark and headlines — fluid sizes in the range of roughly 56–170px via viewport-relative clamps — and animated along its variation axes; and a monospace for all labels, navigation, metadata, and table text at 9–12px, uppercase, letterspaced. Body copy, where it exists at all, sits around 15–20px. Radius is 2px at most, otherwise 50% circles for dials, rings, and markers.

## §2 Fixed chrome: wordmark, lettered nav, clock

A fixed top bar carries, left to right: the wordmark (display serif, with a small superscript ©-like mark and a mono subtitle such as "friend of friends" revealed beside it), then three lettered links in mono — `( A ) Miscellany`, `( B ) Archive`, `( C ) About me` — the active one marked, and at the far right the city name plus a live digital clock ticking once per second in `HH:MM:SS`. The bar is transparent over the paper; text colour flips with the active scheme. On narrow screens the subtitle drops away and the lettered links compress, but all three letters remain tappable.

## §3 Intro: focus-pull loader

On first load a short cinematic intro plays before the wall settles: a viewfinder-style focus ring and corner ticks draw in, a headline's letters ink in one by one with staggered delays, a thin progress bar grows, and the whole overlay fades out in a hard step rather than a soft dissolve. A small blinking "REC"-style mono chip with a dot may appear in a corner. The intro is decorative and must never block interaction for more than its measured sequence; skipping on first pointer or key input is acceptable. Under reduced motion, show the settled state immediately.

## §4 View A — the miscellany wall

The default view is a full-viewport plane of scattered photographic prints — mixed landscape and portrait placeholder boxes at varied sizes, slightly rotated, overlapping like prints pinned to a board. The visitor drags the plane to pan across it (pointer drag on desktop, touch drag and pinch on mobile), with a mono hint chip reading the equivalent of "Drag · tap a photo" that changes to "Drag · pinch" on touch devices. Tapping a print opens it large in a zoom overlay (§6). Prints enter with a clip-path wipe and rise, staggered. A presentation-mode switcher in mono offers frame treatments — bars, paper, glass, frame, white, none, arrows — which restyle the chrome around the prints (letterbox bars, paper texture ground, glassy overlay, drawn frame lines, plain white, no frame, or arrow markers) without changing the prints themselves. A sea/mountain-style pair of small toggle buttons may sit in a corner as a playful either/or switch; keep it fictional and harmless.

## §5 View B — the archive index

The archive is a dossier table headed by a huge display-serif word ("Archive") and a one-line premise in mono: five weddings, one roll each, shot from the edge of the hall; everything else lives in the miscellany. A year strip (for example 2018–2026) filters or highlights rolls. Each row is a roll: roll number, place with coordinates in muted mono, date, camera model, frame count, and a small fan of thumbnail prints that tilt at slight angles and straighten on hover. Rows are separated by hairlines in the hairline grey. A roll with no set yet shows a muted "portrait coming" note and empty thumbnail slots. Clicking a row opens that roll in the book viewer (§6). Column labels appear in tiny mono above the table on desktop and collapse into per-row labels on mobile.

## §6 Roll viewer and zoom overlay

Opening a roll replaces the view with a book-like reader: one large print at a time (placeholder box, orientation preserved), mono metadata (roll, place, date, frame x of y), and previous/next controls labelled with arrow glyphs and the neighbouring roll's name. Left and right arrow keys step through frames; up/down or escape returns to the index. Frame changes use a clip-path wipe in the direction of travel. A separate zoom overlay for single prints from the wall shows the print large with a caption line, a close control, previous/next arrows, and a thin progress track showing position in the set. Hints in mono ("Use the arrow keys to move", "Browse the roll") appear contextually and fade once used.

## §7 View C — about file

The about view is a dossier page: the wordmark again at display size, a two-line manifesto headline in the variable serif (the equivalent of "The last romantics"), a file number and year line ("File ©2026"), and short labelled blocks in mono-headed columns — Agent (designer by day, wedding guest with a camera at weekends), Method (one film camera; only those who feel like it pose), Visibility (low — it is your day), Contact (`.example` email), Engagements (coffee, or a glass of wine), Elsewhere (two external-profile links with ↗ glyphs, pointing at `.example` addresses). A closing line carries the copyright and fictional name. The headline letters animate their width and weight axes on entry.

## §8 Footer strip and hints

A fixed bottom strip holds contextual mono hints on the left (drag/tap, arrow keys, browse) and, where relevant, the mode switcher or previous/next controls on the right. Text is 9–12px mono, uppercase. Nothing in the strip is a marketing call to action; there is no newsletter form, no pricing, and no booking calendar anywhere on the page.

## §8A Motion Table

Measured values only. The master easing is `cubic-bezier(.77,0,.18,1)`; the exit/entrance ease-out is `cubic-bezier(.16,1,.3,1)`; a softer focus ease is `cubic-bezier(.3,.1,.2,1)`.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Load | Intro focus ring and ticks | Draw/scale into focus | 1500ms | cubic-bezier(.3,.1,.2,1), delay ~780–870ms |
| Load | Headline letters | Ink in, staggered | 1300–1500ms | cubic-bezier(.3,.1,.2,1), per-letter stagger |
| Load | Nav letters `( A ) ( B ) ( C )` | Rise in | 350ms | delays 200ms / 350ms / 500ms |
| Load | Nav labels | Masked rise | 600–800ms | cubic-bezier(.16,1,.3,1), delays 850–1150ms |
| Load | Wall prints | Clip-path wipe in | 450ms | cubic-bezier(.77,0,.18,1) |
| Load | Wall prints | Rise and settle | 600–800ms | cubic-bezier(.16,1,.3,1) |
| View switch | Outgoing view | Clip-path wipe out | 450ms | cubic-bezier(.77,0,.18,1) |
| View switch | Incoming view | Clip-path wipe in | 450ms | cubic-bezier(.77,0,.18,1) |
| Hover | Archive thumbnails | Straighten and lift | 450ms | cubic-bezier(.77,0,.18,1) |
| Hover | Links and labels | Opacity / colour shift | 200–400ms | ease; colour sometimes delayed 120ms |
| Frame step | Roll viewer print | Directional clip wipe | 900ms | cubic-bezier(.77,0,.18,1) |
| Frame step | Roll viewer print | Scale settle | 1100ms | cubic-bezier(.77,0,.18,1) |
| Mode switch | Frame treatment chrome | Transform / clip morph | 700–1200ms | cubic-bezier(.77,0,.18,1) |
| About entry | Manifesto headline | Variable width/weight sweep | 800–900ms | cubic-bezier(.16,1,.3,1) |
| Idle | REC chip dot | Hard blink | 1000ms | steps(2), infinite |
| Capture moment | Flash overlay | White flash decay | 550ms | ease-out |
| Hint chip | Hint text | Rise in / out | 600ms | cubic-bezier(.77,0,.18,1) |

Anything not listed — exact drag physics, pinch scaling curves, per-print rotation values — is not recorded; implement drag panning with direct pointer tracking and no invented easing numbers.

## Responsive

The measured breakpoint is 760px: below it (max-width 759px) the layout switches to a phone composition — compressed nav, stacked archive rows with per-row labels, larger tap targets for previous/next, and drag-plus-pinch on the wall instead of drag-plus-hover. Fluid type and spacing scale with viewport width on desktop and with the smaller of viewport width/height on mobile. Hover-only thumbnail straightening has a touch equivalent (tap to open). Exact intermediate breakpoints between phone and desktop are not recorded; use the single 760px switch and fluid scaling rather than inventing more.

## What does not exist

- No scrolling marketing page, hero call to action, pricing, packages, or booking form.
- No couple names, testimonials, or client logos; rolls are anonymous by design.
- No blog, no newsletter signup, no social feed embeds.
- No cookie or consent banner.
- No gradients, glassmorphism cards, or rounded-corner card grids.
- No autoplay video; motion is type, clip-path, and print movement only.

## Build

Build one self-contained page with three in-place views (wall, archive, about), a roll viewer, and a zoom overlay, switched by the lettered nav and by hash so each view is linkable. Use CSS custom properties for the seven palette values and the two easings, a variable serif for display type and a mono for labels, clip-path wipes for view and frame transitions, and pointer events for wall dragging with touch pinch support. All photographs are labelled placeholder boxes carrying orientation and frame number. Keep the clock ticking, the arrow keys working, and reduced-motion respected.

## Verify

- All three lettered views switch in place without page scroll; the clock ticks every second.
- The wall drags (and pinches on touch), prints open in the zoom overlay, and each frame treatment visibly restyles the chrome.
- Archive rows show roll, place, date, camera, and frame count; opening a roll steps frames with buttons and arrow keys and returns cleanly.
- Palette uses only the seven measured values; labels are 9–12px uppercase mono; display type is a variable serif.
- Motion matches the table's durations and easings; reduced motion removes entrances.
- At 390px wide the nav, archive, and viewer remain fully usable; no horizontal scroll, no consent banner, and every contact link is a `.example` address.

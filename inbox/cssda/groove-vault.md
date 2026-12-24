---
title: "Jewelbox — Interactive 3D CD Collection"
sourceUrl: https://discarchive.art/
siteType: Art, Culture & Media
author: agot
tags: webgl, 3d-collection, editorial, dark-ui, timeline
---

# Jewelbox — Interactive 3D CD Collection

## Role

You are a senior creative developer building a single-viewport interactive collection page for a fictional CD museum named Jewelbox. You work with semantic HTML, modern CSS, and JavaScript, using a WebGL renderer (Three.js or an equivalent) for the jewel-case model and plain DOM for every label, control, and note. Every band, album, catalogue code, year note, and credit in the finished page is invented for this build; nothing refers to a real recording, label, designer, or place.

## Goal

Build one full-viewport stage, dark by default, that presents sixteen invented CD pressings as a real-time 3D jewel case the visitor can turn, open, and inspect. A slim top bar carries the wordmark on the left and three quiet text actions on the right. A year ruler runs along the lower edge, a counter and album notes sit in the corners, and two layout modes — a wave arrangement and a shelf arrangement — reorganise the collection without leaving the page. The feeling is a Swiss editorial poster wrapped around a physical object: black ground, white type, hairline rules, mono-spaced catalogue data, and motion that is short, precise, and mechanical rather than bouncy.

## Rules

- One page, one viewport. No routing, no scrolling document on desktop, no checkout, no account, no newsletter form, no cookie banner, and no chat widget.
- All sixteen pressings are fictional. Invent band names, album titles, catalogue codes, track counts, runtimes, and liner-note paragraphs. Cover faces are generated colour fields with typographic layouts, never copied sleeve artwork and never a real photograph of a person.
- No prices, no currency symbols, and no currency codes anywhere.
- The 3D case is an enhancement: if WebGL is unavailable, show a flat typographic cover panel in the same position and keep every control working.
- Motion values in the motion table are exact. Do not round durations, do not substitute a generic ease, and do not add entrance animation to elements the table leaves still.
- Respect prefers-reduced-motion following the fallback column of the motion table; the collection must remain fully browsable with animation removed.
- Keyboard support is required: previous and next controls are real buttons, arrow keys move through the collection, and Escape closes any open panel.

# Replica Specification

## §1 Palette and type

The dark theme is the default. Page background is pure black #000000. Raised surfaces are #0c0c0c, hovering to #141414. Primary ink is white #ffffff; soft ink is white at fifty-eight percent, secondary ink is #858585, and muted ink is #5a5a5a. Hairline rules are #222222, strengthening to #3a3a3a. Glass panels use a white border at twenty-two percent opacity over a blurred dark fill. The segmented control track is #161618 with a #2c2c30 thumb. One functional accent exists: a signal green, foreground #6ee747 on a green wash at sixteen percent opacity, reserved for a small status dot and its label; it never colours headings or buttons. Grid guide rails, when shown, are white at four and a half percent with rail lines at nine percent.

The light theme inverts the same tokens rather than introducing new hues. Background becomes white #ffffff, surfaces #f7f7f7 hovering to #f4f4f4, ink black #000000, soft ink black at fifty-six percent, secondary ink stays #858585, muted ink lightens to #a2a2a2, rules become #e7e7e7 and #d5d5d5, the segmented track is #ebebeb with a white thumb, and the green pair becomes foreground #4dbd26 on a pale wash #d7fbc1. Theme switching is a token swap, not a redesign: layout, type sizes, and motion are identical in both themes.

Typography uses four voices with strict jobs. A neutral grotesque sans carries the interface and headings. A serif italic carries pull-quotes and large figures. A mono face carries catalogue codes, years, counters, and specification rows. A handwriting face appears exactly once, as a small marginal annotation, and nowhere else. Display type is fluid, clamp(2.8rem, 5.2vw, 4.85rem); the main heading is clamp(1.95rem, 3.2vw, 2.95rem); secondary headings are clamp(1.35rem, 2vw, 1.85rem); body copy is 0.9375rem; small text is 0.8125rem; mono text is 0.75rem. Serif figures reach clamp(2.5rem, 4.2vw, 3.75rem) and serif quotes clamp(1.45rem, 2.2vw, 2rem). The layout grid is twelve columns with a 16px gap and a 20px page margin. Controls are 36px tall with a 4px radius; panels and rules are square-cornered.

## §2 Opening loader

On first load, before the stage appears, a fixed black overlay covers the viewport. A wireframe outline of the jewel case stands centred, sized to the smaller of forty-two percent of viewport width and forty-two percent of viewport height, with a minimum width of 40px, running the full height of the screen. Along the bottom, one status line at a time reports progress in plain words — modelling the frame, drafting the optical mesh, calibrating the bevel, preparing the stage — with the active line at full opacity and the others dimmed. A three-reel counter ticks beside the status line. When the model and textures are ready, the overlay fades and the stage is revealed already composed; the loader never shows a percentage bar, a logo animation, or a spinner ring. If assets stall, the status lines keep cycling and the stage must still appear after a generous cap rather than trapping the visitor. With reduced motion, the status lines swap instantly and the overlay is removed without fading.

## §3 Top bar and mode controls

A fixed top bar spans the width inside the 20px page margin. On the left sits the wordmark, set in the sans at heading weight with a small trademark-style superscript, acting as a button that returns to the first pressing. On the right, three text actions sit in a row: an index action that opens the full list of sixteen pressings, a disclaimer action that opens a short colophon panel, and a theme toggle whose label names the mode it switches to. Below or beside these, a segmented control switches the stage between its two layouts, labelled with two short nouns. Segmented buttons are 36px tall, the selected thumb slides rather than jumps, and hover states change colour and border over 140ms ease-out. Focus is always visible: a 2px solid outline in the ink colour, offset by 2px. Nothing in the top bar wraps on desktop; on narrow screens the actions shrink to icons or short labels before anything overlaps the wordmark.

## §4 The stage and the jewel case

The centre of the viewport belongs to the jewel case, rendered in WebGL with a transparent background so the page ground shows through. The case is a standard square jewel box: a clear front lid with refractive edges, a printed cover card behind the lid, a spine strip on the left edge, and the silver platter visible when the lid opens. Lighting is a soft studio setup — one key light, one rim light — so the plastic edges catch a bright line while the cover stays readable. The case idles at a slight three-quarter angle. Dragging horizontally rotates it through a full turn; dragging vertically tilts it within a modest range; releasing lets it settle back toward the resting angle with damped easing rather than snapping. Scrolling or swiping sideways advances to the neighbouring pressing, and the case exchanges with a short slide-and-fade rather than a hard cut. In shelf layout the sixteen cases stand in a row like spines on a shelf, the selected case pulled forward and turned to face the visitor; in wave layout they fan along a shallow arc. The DOM never depends on the canvas: titles, notes, and controls are HTML above it, and pointer events pass through empty stage areas to the canvas only where dragging is intended.

## §5 Album notes and counter

One corner carries the editorial block for the selected pressing: a counter in mono type showing the position within the sixteen, the band name as the main heading, the catalogue code in mono, a line giving track count and total runtime, the album title in serif italic, and a short liner-note paragraph of two or three sentences in body size. When the selection changes, the block cross-fades as a unit; the counter digits roll on three small reels, each reel translating vertically with a 155ms transition, the middle reel delayed by 35ms and the last by 70ms, so the number settles left to right. A specification column lists invented technical rows — format, pressing year, sleeve finish, tray colour — in mono at 0.75rem with hairline separators. Small callout markers may point at details of the case: a ring that pops in, a leader line that draws itself, and a label that wipes in, sequenced over roughly a quarter of a second. Callouts never cover the cover face and disappear when the visitor starts dragging.

## §6 Year ruler and timeline

Along the bottom edge runs a ruler of years spanning the collection's invented range, one tick per year, with the sixteen pressing years as selectable nodes. On entrance the ruler performs a composed sequence: a centre dot locks in with a small overshoot, a horizon line draws outward from the centre, comb teeth grow upward one by one with a 42ms stagger based on distance from the active year, and the year labels rise in the same staggered order, the active year rising slightly larger at a scale of 1.18. Selecting a year moves the stage to that pressing and re-centres the ruler so the active node sits under a fixed marker. In shelf layout the ruler instead enters from the right with a clip-path reveal, sliding 12px as it opens. Year labels are mono, muted at rest, full ink when active, and every node is a real button with an accessible name giving the year. On narrow screens the ruler compresses, labels rotate or thin out to every second year, and touch targets stay at least 36px.

## §7 Panels: index, disclaimer, drawer

The index action opens a full-stage overlay panel listing all sixteen pressings as rows: position number, band, album, year, and catalogue code, separated by hairlines. The overlay backdrop fades in over 220ms ease-out; rows rise 14px and settle from a scale of 0.985 over 320ms. Choosing a row closes the panel and moves the stage to that pressing. The disclaimer action opens a bottom drawer with a short colophon: a paragraph explaining that the pressings are imagined, a specification table, and credits lines, entering with an 18px rise. A slowly rotating circular badge — a ring of text turning once every eighteen seconds, linear, infinite — may sit in the drawer corner as the single decorative loop on the page. Both panels close on Escape, on backdrop click, and on their close buttons, and focus returns to the control that opened them.

## §8A Motion Table

Evidence order: CDP rendered values first, then CSS-measured declarations, then JS literals. Rows marked CDP were recorded from the running page; rows marked CSS come from the served stylesheet; the JS bundle exposed no duration or easing literals for these behaviours, so no row rests on JS alone.

| # | Element / trigger | From → To | Duration / delay / stagger | Easing | Evidence | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Counter reel, selection change | translateY digit roll | 155ms, delay 0ms | ease-out | CDP | Instant digit swap |
| 2 | Counter track, first reel | translateY digit roll | 155ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP | Instant digit swap |
| 3 | Counter track, second reel | translateY digit roll | 155ms, delay 35ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP | Instant digit swap |
| 4 | Counter track, third reel | translateY digit roll | 155ms, delay 70ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP | Instant digit swap |
| 5 | Loader status line, active change | opacity 0 → 1 | 160ms, delay 55ms | ease-out | CDP | Instant swap |
| 6 | Loader status line, inactive | opacity 1 → dimmed | 160ms, delay 0ms | ease-out | CDP | Instant swap |
| 7 | Overlay backdrop, open | opacity 0 → 1 | 220ms | ease-out | CSS | No fade |
| 8 | Index rows, panel open | opacity 0, translateY(14px) scale(0.985) → rest | 320ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Rows appear in place |
| 9 | Rotating badge, drawer | rotate 0 → 360deg, infinite | 18000ms | linear | CSS | Badge static |
| 10 | Ruler centre dot, entrance | scale 0 → 1.45 → 1, opacity 0 → 1 | 340ms, delay 920ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Dot present at rest |
| 11 | Ruler horizon line, entrance | clip-path inset(0 50%) → inset(0 0%) | 780ms, delay 980ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS | Line fully drawn |
| 12 | Ruler comb teeth, entrance | scaleY 0 → 1 | 380ms, delay 1100ms + 42ms per step from active year | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Teeth at full height |
| 13 | Ruler year labels, entrance | opacity 0, translateY(9px) → rest | 440ms, delay 1160ms + 42ms per step | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Labels at rest |
| 14 | Ruler active year, entrance | opacity 0, translateY(9px) scale(1.18) → rest | 440ms, delay 1140ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Label at rest |
| 15 | Shelf ruler, layout switch | clip-path inset(48% 0) translateX(12px) → open | 620ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Ruler present |
| 16 | Callout ring, appear | scale 0 → 1, opacity 0 → 1 | 240ms, delay 40ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Ring present |
| 17 | Callout leader line, appear | stroke-dashoffset 1 → 0 | 240ms, delay 70ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Line drawn |
| 18 | Callout label, appear | clip-path inset(0 100% 0 0) translateX(-4px) → open | 180ms, delay 240ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Label present |
| 19 | Drawer, open | opacity 0, translateY(18px) → rest | duration not stated in captured rules | not stated | CSS | Drawer present |
| 20 | Buttons and links, hover | colour and border-colour change | 140ms | ease-out | CSS | Colour change instant |
| 21 | Segmented thumb, layout switch | transform slide | 640ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS | Thumb jumps |
| 22 | Stage side elements, selection change | transform and colour settle | 240ms transform, 220ms colour | cubic-bezier(0.22, 1, 0.36, 1) and ease-out | CSS | Instant settle |
| 23 | Masked headline lines, entrance | translateY(88%) → 0, opacity 0 → 1 | duration not stated in captured rules | not stated | CSS | Lines at rest |
| 24 | Theme snapshot hold, theme switch | opacity held during token swap | 10000ms | linear | CSS | Instant swap |

Filled rows: 22 of 24 carry a measured duration; rows 19 and 23 are named keyframe behaviours whose duration was not stated in the captured rules and must be given a short, quiet timing by the builder without inventing a claim about the original. The jewel case rotation, tilt, and settle are pointer-driven WebGL motion with damping, not timed CSS animation, and are specified behaviourally in section four rather than as table rows.

## §8 Scroll and gesture behaviour summary

The stage does not scroll as a document on desktop; gestures are interpreted by the stage itself. A horizontal drag rotates the case, a vertical drag tilts it, a sideways swipe or wheel notch moves to the neighbouring pressing, and arrow keys do the same for keyboard visitors. Wheel input is debounced so one notch moves exactly one pressing, never two. Dragging suppresses callouts and dims the notes block slightly until release, then both return. In shelf layout the same gestures move the selection along the row and the pulled-forward case exchanges with its neighbour. On touch devices the canvas captures horizontal gestures only, leaving vertical page movement outside the canvas untouched. With reduced motion, drag still rotates the case under the visitor's finger — direct manipulation is not animation — but the damped settle on release becomes an immediate stop, and selection changes cut instead of sliding.

## Responsive

At widths of 1023px and below, the editorial block moves beneath the case, the specification column collapses to two columns, and the top bar actions compress. At 649px and below, the stage becomes a single column: wordmark and theme toggle on the first line, the case centred at roughly seventy percent of viewport width, album notes below it, previous and next buttons flanking the counter, and the year ruler pinned to the bottom with thinned labels. The page must not scroll horizontally at 390px wide, the main heading renders near 38px at that width, and drag rotation works with touch without trapping vertical page gestures outside the canvas. In near-square aspect ratios the ruler and notes trade places so the case keeps the larger share of the screen. Hover-only affordances are gated behind a hover-capable media query so touch devices never see stuck hover states.

## What does not exist

There is no shopping basket, no price, no stock indicator, and no purchase flow. There is no audio playback, no track streaming, and no play button. There is no search field, no filter menu beyond the year ruler and the two layouts, and no account or sign-in. There is no footer link farm, no social icon row, and no newsletter capture. The handwriting face never appears outside its single annotation, the green accent never becomes a brand colour, and no element bounces, pulses, or loops except the one rotating badge in the drawer.

## Build

Build with semantic HTML for the stage chrome, CSS custom properties for the two themes, and a WebGL scene for the jewel case with a generated cover texture per pressing. Keep the sixteen pressings in one data array; selection state drives the counter reels, the notes block, the ruler, and the model texture together. Use the exact durations and easings from the motion table for DOM animation, whether implemented as CSS transitions, keyframes, or a small animation helper; a free alternative to any commercial animation library is the Web Animations API, which covers every row in the table. Pointer drag, wheel, swipe, and arrow keys all funnel into the same previous/next and rotate functions. Preload the case model and the first cover before revealing the stage, and lazy-load remaining covers as the selection approaches them.

## Verify

Check that the loader reveals a composed stage and never traps the visitor; that the counter reels roll with the 0ms, 35ms, and 70ms delays; that both layouts, the year ruler, the index panel, the drawer, and the theme toggle all work by mouse, touch, and keyboard; that the page holds one viewport without horizontal scrolling at desktop and at 390px wide; that reduced motion removes the ruler sequence, the badge rotation, and every fade while keeping the collection browsable; and that no real band, album, label, price, or currency appears anywhere in the finished page.

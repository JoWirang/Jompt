---
title: Lumen Field Orbital Atlas
sourceUrl: https://audreychoustudios.com/
siteType: Agency & Studio
author: tole
tags: immersive-studio, portfolio-atlas, intro-ring, editorial-grid, live-clock
---

# Lumen Field Orbital Atlas

## Role
You are a front-end builder recreating, as a fictionalised study, the homepage of an immersive design studio. Invent all names, people, project titles, honours and copy. The studio is Lumen Field, founded by the fictional Mara Venn in the fictional coastal city of Port Solace. Contact links use hello@lumenfield.example and https://lumenfield.example/ only.

## Goal
Build a single dense-but-airy homepage that feels like a working atlas rather than a marketing splash: a live local clock and place, a small radio player, a numbered index of works on the left, a statement with pill actions and a works grid in the centre-right, and a narrow side column with the next event and recent builds. An opening sequence first shows work cards arranged in a slowly turning three-dimensional ring, then a short reel, then settles into the atlas. Every picture is a labelled placeholder box (for example "Placeholder: glass pavilion at dusk, 3:2"); never hotlink or invent real photography.

## Rules
- Fictional brand, people, projects and copy throughout; the only real address is the sourceUrl in the header.
- No cookie or consent banner, no pop-up gate that blocks reading, and no autoplay sound. The intro is skippable and replayable, never a lock.
- Media are labelled placeholder boxes with the stated aspect ratios; a dotted globe, ring cards and reel are drawn with CSS, SVG or canvas placeholders.
- Keep the page usable with JavaScript partially failing: the statement, index headings and honours list must still read in plain HTML.
- Respect prefers-reduced-motion by disabling the ring spin, marquee, pulse and reveal transforms.
- Do not add sections listed under "What does not exist".

# Replica Specification

## §1 Palette and type
Measured palette, five values only: warm paper #f3f3f1 as the page ground, near-black ink #111111 for text, muted stone #8a8a86 as the quiet accent, pale bone #f2f2ee for intro and inverted surfaces, and a single electric blue #2f6bff reserved for the dotted-globe pin and rare highlights. Hairlines and muted text are ink at low opacity rather than extra colours. Type is one geometric-humanist sans family used for both headings and body at medium weight (500) for headings and regular (400) for body, with tight negative tracking on large lines (-0.02em to -0.03em) and balanced wrapping. Base size is about 16-17px with 1.45 line height. The statement display line is clamp(1.15rem, 1.65vw, 1.5rem) at 1.28 line height; the clock-and-place line is clamp(1.25rem, 1.9vw, 1.7rem); small labels cluster at 0.62-0.8rem, often uppercase with slight tracking; card titles reach about 1.5rem. Corners are generously rounded on tiles (about 18px), pills are fully rounded (99px or 999px), and small controls sit near 12-14px. The background may carry a faint 32px graph-paper grid in ink at roughly 7% opacity.

## §2 Sticky navigation
A sticky top bar, translucent paper with about 14px backdrop blur, baseline-aligned: fictional wordmark on the left, a small circular light/dark mode toggle beside it, four plain text links (Work, About, Events, Contact) toward the right, and a "Socials" pill that opens a small dropdown menu. Text is about 0.92rem at medium weight, padding roughly 1.1rem by a fluid gutter of clamp(1rem, 2.5vw, 2.5rem). Hovering links shifts colour only; there is no underline animation to invent.

## §3 Intro ring and reel
On first load a full-viewport intro plays once: placeholder work cards fly into a three-dimensional ring that turns slowly and responds slightly to pointer position, a counter and the current fictional project title update as cards land, a thin progress bar fills, then the view passes through the ring into a short muted reel placeholder before fading to the homepage. A pill "Skip" control sits bottom-right and a large tight-tracked title sits bottom-left at clamp(2rem, 6vw, 5.4rem). The homepage offers "Watch Reel" and "Replay Intro" pill buttons so the sequence can be re-run on demand. Intro surfaces use the pale bone tone on near-black.

## §4 Atlas layout and left column
Below the nav, a right-aligned small "Hide intro" toggle (switching to "Show intro") collapses the clock, radio, statement, actions, next-event and recent-builds blocks, remembering the choice locally. The main atlas is a three-column grid, roughly 1fr / 2.2fr / minmax(19.5rem, 0.95fr) with 2rem gaps and top padding clamp(1.5rem, 4vw, 3.5rem). Behind the menu area, the top half of a faint dotted globe (about 40% opacity) carries one blue pin. The sticky left column shows a live HH:MM:SS clock in muted ink above the fictional place name in ink, a date label, a compact radio player placeholder with a pulsing on-air dot, then a "Selected works" label and a numbered index of fictional projects; pointing at an index name highlights its tile and vice versa.

## §5 Statement, actions and newsletter
The centre-right column opens with a muted small studio name line, a display sentence ("Lumen Field is an immersive design studio in Port Solace."), and a muted sub-paragraph at 0.95rem / 1.45, max-width about 34em, describing spatially responsive installations, performances and live audiovisual environments. A wrapping row of pill buttons follows: one filled "Watch Reel", then ghost pills "Explore the Map", "Replay Intro" and "Start a Project", each at least 3rem tall. Below, a disclosure labelled with an envelope glyph, "Subscribe to newsletter", expands to name and email fields and a Subscribe pill; validation messages appear in a status line and no real submission endpoint is wired (use the .example address in helper text).

## §6 Selected works grid and layout switch
A "Selected Works" heading carries a pill layout switch with a small line-icon (vertical, horizontal and ring glyphs) and the current layout name, cycling grid, vertical, horizontal and ring arrangements of the same tiles. The default grid is four columns on wide screens (five at the widest breakpoint) with about 14px gaps; tiles keep a 3:2 ratio and 18px corners. Each tile is a labelled placeholder box with a number row and fictional title beneath or overlaid. A centred ghost pill "Show all works" reveals the full fictional set (about twenty-one projects). In ring layout the tiles sit on a draggable circle with a grab cursor; in horizontal layout one wide tile (min(26rem, 70vw)) leads and the row slides.

## §7 Side column, honours, marquee and footer
The right side column, sticky on wide screens, pairs a "Next event" calendar-page card (fictional date, title, "View info" on hover) with "Recent builds", a short list whose bottom fades out. Further down, a "Selected Honors and Awards" section lists five fictional honours, each prefixed with a four-point star glyph, in a plain list. A bordered marquee strip of client or category words scrolls continuously, and the footer is a three-column block (1fr / 1fr / 1.5fr) with contact, hours and social placeholder links above a top hairline, about 0.92rem text.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything else is not recorded. Durations below are measured, never estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Nav, main, footer, marquee strip | Fade in from transparent | 900ms | ease |
| Always | On-air dot and live marker | Opacity pulse to 0.3 at midpoint, infinite | 2000ms | ease-in-out |
| Intro | Title lines | Rise 0.6em and fade in, staggered | 350ms | ease |
| Intro | Ring canvas | Opacity fade as sequence resolves | 1300ms | not recorded |
| Intro | Reel layer | Opacity fade in/out | 1500ms | not recorded |
| Intro | Counter | Opacity change per landed card | 600ms | not recorded |
| Scroll into view | Statement and generic reveal blocks | Opacity plus transform settle | 900ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Scroll into view | Work tiles | Opacity 350ms, transform settle 500ms | 350ms / 500ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll into view | Index items | Opacity fade | 250ms | not recorded |
| Scroll into view | Card picture | Clip-path wipe open from bottom, image scale 1.2 to 1 | 1000ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Links, brand, ghost pills | Colour and border-colour shift | 200ms | not recorded |
| Hover | Card picture | Slight scale to 1.045 | 400ms | not recorded |
| Click | Mode toggle | Background 200ms, thumb transform 500ms | 200ms / 500ms | not recorded |
| Click | Socials menu | Opacity and visibility 200ms, transform 300ms | 200ms / 300ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Always | Client/category marquee | TranslateX to -50%, infinite linear | 60000ms | linear |
| Always | Category marquee variant | TranslateX to -50%, infinite linear | 45000ms | linear |
| Layout switch | Ring glyph | Continuous rotate 360deg while ring layout active | 6000ms | linear |
| Theme change | Body | Filter 150ms, background and colour 300ms | 150ms / 300ms | not recorded |

Ring card flight timing, globe rotation speed, radio progress behaviour and drag physics in ring layout were script-driven and are not recorded as fixed millisecond values; implement them smoothly without claiming exact timings.

## Responsive
Breakpoints measured at 1100px, 800px and 760px, plus hover-capable and reduced-motion queries. Above 1100px the works grid widens to five columns and the side column sits in the third track; at or below 1100px the atlas becomes 1fr / 3fr with the side column under the main column. At or below 800px everything stacks to one column: left column and side column become static, the index becomes two columns, and the works grid drops to two columns (one column for the narrowest card settings, base size about 15px, gutter about 16px). At or below 760px vertical-layout tiles use two columns and ring tiles shrink. Touch devices lose hover highlighting; index-to-tile highlighting must also work by tap or focus.

## What does not exist
No cookie banner, no pricing table, no shop or checkout on this homepage, no testimonial carousel, no blog feed, no search box, no hero video with sound, no chat widget, and no real photography or real project names. Do not invent a services accordion or a team grid; honours are a plain list, not logo cards.

## Build
Semantic HTML with one stylesheet and small vanilla scripts: clock updater, intro ring/reel sequence with skip and replay, hide-intro toggle with local persistence, index/tile cross-highlighting, layout switch cycling four arrangements, show-all expansion, newsletter disclosure with client-side validation only, and reveal-on-scroll via IntersectionObserver. Placeholder boxes carry visible labels and aspect ratios. Keep all fictional copy in the markup so the page reads without scripts.

## Verify
Check at 1440x900 and 390x844: intro plays once, skips and replays; hide-intro collapses and restores the stated blocks; clock ticks every second; index hover highlights the matching tile; layout switch cycles grid, vertical, horizontal and ring with the label updating; show-all reveals the full set; newsletter disclosure validates empty fields without submitting anywhere real; marquee loops seamlessly; reduced-motion disables pulse, marquee and reveals; no horizontal scroll on mobile; only the five measured hex values appear; and no real brand, person, project or domain wording appears outside the header sourceUrl.

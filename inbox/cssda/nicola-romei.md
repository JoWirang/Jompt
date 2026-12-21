---
title: Caspar Ahrens
sourceUrl: https://www.nicolaromei.com/
siteType: Portfolio
author: agot
tags: portfolio, print sheet, dither, gsap, single screen
---

# Caspar Ahrens

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-screen designer portfolio that treats the viewport as a printed
proof sheet. You work from measured values only: durations, easing
curves, colours, grid tokens and breakpoints below were captured from
the reference implementation's served code (its stylesheet, its inline
style blocks and its readable custom script), then re-skinned with an
invented designer, invented clients and invented copy. Rendered
animation capture in a headless browser confirmed exactly one CSS
animation on the home screen (the blinking status dot, 2400ms); the
rest of the choreography is script-driven, so each row of the motion
table is labelled with the evidence it actually has — CDP rendered,
CSS measured or JS literal — and states that were never operated live
are named as unobserved rather than guessed.

## Goal

Build one fixed, non-scrolling desktop screen for "Caspar Ahrens", a
fictional digital experience designer. The page is a sheet of paper
under a photocopier: an off-white ground, a seven-line uppercase
statement filling the full height on the left, a mirrored
show-through ghost of that statement bleeding through the sheet, a
narrow right column with capabilities and a folder that opens a
"method" window, a portrait window bottom-right, a job ticket
bottom-centre, print registration marks in the corners, a vellum
grain veil over everything, and a red dithered band that sweeps the
screen on every page change. Nothing scrolls on desktop; on tablet
and phone the sheet becomes a scrolling grid. One easing curve,
cubic-bezier(0.625, 0.05, 0, 1), is the motion signature of every
hover; scripted entrances print text in as halftone dots.

## Rules

- Fictionalise everything: designer name, clients, awards, studio
  names, city, email and copy are invented; never substitute a real
  person, a real client list or a real award body.
- No photographs of real people. The portrait is a labelled
  placeholder panel with the same aspect ratio and window chrome.
- Amounts and measurements may use plain numbers with metric units,
  but never currency symbols or currency codes; there is no price
  anywhere on the page.
- Any email shown in the interface uses a reserved example domain
  placed mid-sentence, for example "write to hello@casparahrens.example
  for new commissions" followed by more words, never as the final
  token of a sentence.
- Sound is optional and off by default: short click sounds on
  interactive elements only after a user gesture, with a mute toggle;
  never autoplay audio.
- Honour reduced-motion preferences: the reference ships four
  reduced-motion blocks that kill folder, ticket-dot, print-mark and
  veil transitions; this rebuild keeps those and also disables the
  dither sweep and the text-print entrance.
- The desktop sheet must fit exactly one viewport height with no
  scrollbars and no horizontal overflow at 390px width either.

# Replica Specification

## §1 Palette and type

- Paper ground: #efeeec to #f3f3f3 (soft grey token), veil tint
  rgba(236, 236, 232, 0.025) layered above content.
- Ink: #1c1c1a (statement, body), muted ink rgba(28, 28, 26, 0.42)
  (capability lists), faint ink rgba(28, 28, 26, 0.11) (muted
  statement words), heading grey #4c4c4a.
- Matte black token: #202020 (dither glyphs, grid lines, accent
  tiles). Signal red: #e4492a (status dot, bubble, registration
  twin) and the brighter transition red #ff564a (dither tiles).
- Hairlines: #e7e7e7 and #cfcfcb (portrait window border); print-mark
  ink rgba(28, 28, 26, 0.36), soft rgba(28, 28, 26, 0.24), dot
  rgba(28, 28, 26, 0.4), chip rgba(28, 28, 26, 0.07), twin
  rgba(228, 73, 42, 0.36).
- Method veil: rgba(248, 248, 246, 0.7) with a 16px backdrop blur.
- Type: a condensed geometric display face (weight 700, uppercase,
  letter-spacing -0.055em) for the seven-line statement, with Impact
  as the metric fallback; a grotesk sans (weights 300 to 700) for
  body and lists; a mono face (weights 400, 600, 800) for tickets,
  print marks, clocks and dither glyphs. Substitute free equivalents
  with the same roles; do not hotlink the reference fonts.
- Statement size is container-driven, not breakpoint-driven:
  font-size is the smaller of 100cqh / 6.713 and the width that lets
  the widest line (about 9.86em) clear the right column; line-height
  is (100cqh - 0.713em) / 6 so seven rows span the sheet height from
  cap top to last baseline. The hero is a size container
  (container-type: size) with padding 2.05vw top, 1.35vw right,
  1.9vw bottom, 2.6vw left.
- Spacing tokens are fluid clamps: extra-small
  clamp(1em, 0.5em + 2.1vw, 3em), small clamp(2em, 1.25em + 3.1vw,
  5em), medium clamp(4em, 2.5em + 6.2vw, 10em), large clamp(6em,
  3.5em + 10.4vw, 16em).

## §2 Sheet, veil and print marks

The whole viewport is one sheet. Above the content sits a fixed
vellum layer: a translucent veil, a faint white cloud at 0.015
alpha, an optional stain layer (205, 184, 105) at zero alpha, haze
0.03 and grain 0.05, giving a scanned-through-translucent-paper
feel. A CRT-style overlay adds backdrop-filter transitions of 500ms
on its two pseudo-elements. In the corners, print registration
marks: crop marks at all four corners (16px module, 1px hairline),
a centre cross with coordinates, a punched hole, a tone strip, a
slug line reading like a proof label with sheet number, plate and
trim size, and a date. The slug, coordinates and cross are
decorative mono text at print-mark ink alpha; they never intercept
pointer events. Under reduced motion the coordinates and cross are
hidden and the index transition is removed.

## §3 Header strip and index

A slim top strip carries, left to right: an index label "(index)",
three discipline links (invented labels such as "AI exploration",
"Websites", "Brand identities", "Products and apps"), the email
link with a copy affordance, a location line ("Based in a northern
capital, available worldwide" — invented city wording, no real
place), social links (professional network, photo network, CV) and
a live clock showing hours, minutes, seconds and a time-zone
abbreviation, updated every second by script. A second line states
the client sectors ("For tech, fashion and lifestyle clients") and
an awards count. Links use the underline system of §7. The clock
digits scramble briefly on change (script literal, unobserved live).

## §4 Statement title and show-through ghost

The statement is seven nowrap lines, mixed weight of meaning: two
lines in full ink, the connective words in faint ink at 0.11 alpha,
for example "SHAPING / THE / CREATIVE DIRECTION / BEHIND / WEBSITES
/ IMMERSIVE / EXPERIENCES" with "THE", "BEHIND" and similar
connectives muted. Behind it, absolutely positioned over the whole
sheet, a mirrored copy (transform: scaleX(-1), blur 0.6px, ink at
0.05 alpha) imitates ink showing through from the back of the
sheet; it is aria-hidden, pointer-events none, and hidden entirely
at or below 991px. On load the lines reveal as masked lines: the
script splits the heading into lines, wraps each in a mask, and
slides the inner wrapper up over 850ms divided by a global text
speed factor of 1.2 (about 708ms rendered intent) with a 50ms
stagger (about 42ms after the same division), starting when the
heading top crosses 95 percent of the viewport — on this fixed
sheet, immediately. Free alternative: hand-rolled line masks with
the Web Animations API; no split-text plugin is required.

## §5 Right column: capabilities and folders

The right column is absolutely positioned 2.3vw from the top and
1.35vw from the right, width max(7.25vw, 8.75rem), a vertical flex
stack with 1.6vw row gap. It holds two capability blocks —
"(Capabilities)" listing art direction, branding, interface design,
motion design and WebGL, and "(Output)" listing live sites,
prototypes, visual systems and brand guidelines — headings in
#4c4c4a, items in 0.42-alpha ink, weight 500, 0.42em row gap. Below
them sit folder objects: a back panel, a sheet that slides up on
hover, a front panel, four corner ticks and a label. The method
folder is 5.7vw wide (minimum 6.25rem), its icon 3.1rem, label
clamp(0.75rem, 0.7vw, 0.875rem). On hover the front, sheet and
corner ticks translate over 500ms with
cubic-bezier(0.625, 0.05, 0, 1); corner border colour follows over
300ms. A second folder leads to the lab page and carries a cork
tab and two speech bubbles; on hover the bubbles run a 600ms
steps(1) infinite keyframe cycle (fill #e4492a to #7a2416 to
#e4492a to #3a3a38, translateY 0 to -3px), the late bubble offset
by a -300ms delay so the pair chase each other. Under reduced
motion all folder transitions and the bubble animation are removed
and the bubble rests at #e4492a. Folder destinations (works, lab,
method) are separate routes or overlays; only the method window is
specified here, the others may be stub pages that still play the
dither transition of §9.

## §6 Portrait window and job ticket

Bottom-right, a portrait window: width is the smaller of 13.25vw
(minimum 11rem) and a height-derived cap, aspect-ratio 265 / 414,
border #cfcfcb, a title bar 1.1rem tall at 0.4375rem mono type with
three 0.3125rem window keys, and a labelled placeholder image area
(object-fit cover, position 50 percent / 30 percent) captioned as a
portrait placeholder. Bottom-centre, left of the portrait, a job
ticket about 232px wide: seven mono rows of key/value pairs (sheet
01/02, plate, trim size in pixels, awards count, clients line,
availability, status), a separator rule, an "on air" line with a
timecode readout (00:00:00:00) counting up by script, and a status
dot. The dot runs the one CDP-confirmed animation: keyframes
hd-led, 2400ms, steps(1) in CSS (the capture reported linear
timing), infinite, opacity 1 from 0 to 70 percent then 0.25 from
71 to 100 percent — a hard blink, not a fade. A lead line (SVG
stroke) draws with stroke-dashoffset over 450ms
cubic-bezier(0.16, 1, 0.3, 1); note and tag elements fade opacity
over 200ms. Under reduced motion the dot animation and those
transitions are removed.

## §7 Links, underline system and copy email

Text links carry a two-layer underline: two pseudo-elements scale
in from opposite sides over 735ms with
cubic-bezier(0.625, 0.05, 0, 1); in the alternate variant the first
layer delays 300ms on entry and 0ms on hover-out while the second
layer does the reverse, so the line appears to pass through the
word. The email link copies the address on click: an icon wrap
changes background over 200ms and two stacked text elements roll
vertically over 450ms cubic-bezier(0.65, 0, 0, 1), swapping the
address for a "copied" label. Character-roll buttons split their
label into spans that translate up over 600ms
cubic-bezier(0.625, 0.05, 0, 1) while a background inset expands
over the same 600ms. All of these are CSS measured; hover states
were not operated live in this capture and are labelled as such.

## §8 Method window

Clicking the method folder opens a fixed overlay (z-index 9000):
a veil of rgba(248, 248, 246, 0.7) with 16px backdrop blur fading
in over the blurred sheet, and a centred box width min(34.9vw,
44rem), minimum min(30rem, 100 percent), column gap 1.75rem. The
box holds a window bar with keys, a heading, three paragraphs of
invented method copy (intersection of branding, storytelling and
interaction; thinking behind the experience; invented client and
recognition lines), and actions: a close button and a hint line
("or click on screen"). The overlay is visibility-hidden and
pointer-events none until open; it scrolls internally with
overscroll contained. Its texts print in with the halftone
text-print effect of §9 when it opens rather than on page load.
Open and close were not operated live; timings come from the
script literals and CSS measured values in the table.

## §8A Motion Table

| # | Movement | Trigger | From to | Duration / delay / stagger | Easing | Source |
|---|----------|---------|---------|---------------------------|--------|--------|
| 1 | Status dot blink (.hd__tk-dot) | always | opacity 1 (0–70%) to 0.25 (71–100%) | 2400ms infinite, delay 0 | steps(1) in CSS; capture reported linear | CDP rendered + CSS measured |
| 2 | Page intro compose | hard load | each element opacity 0 to 1, random start inside a 900ms spread (150ms for big boxes), nested items at least 80ms after their box | fade 450ms each | power1.out (script ease name) | JS literal |
| 3 | Halftone text print | load / scroll into view at 50 percent visibility / method open | text appears as dot cloud resolving to clean type; cloud feature 120px, ramp 0.32, boil 0.12 | 500ms divided by text speed 1.2 (about 417ms), band jitter up to 150ms | script-driven, no CSS easing | JS literal |
| 4 | Statement line reveal | load | masked lines translateY 100 percent to 0 | 850ms / 1.2 (about 708ms), stagger 50ms / 1.2 (about 42ms) | script default, not stated | JS literal |
| 5 | Dither page transition band | internal navigation | red/black tile band sweeps top to bottom (reverse on back), band height 0.4 viewport, edge raggedness 0.12, ghost fringe 0.035 | 1500ms full sweep | power2.inOut | JS literal |
| 6 | Dither glyph scramble | during transition | glyphs swap in 20px tiles (14px under 768px), 1px ink gap, 12 percent blank tiles | 60ms scramble interval | n/a | JS literal |
| 7 | Folder front/sheet/corner slide | hover | translateY closed to open | 500ms; corner border-colour 300ms | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| 8 | Lab bubble chase | folder hover | fill and translateY keyframes 0 to -3px | 600ms infinite, late bubble delay -300ms | steps(1) | CSS measured |
| 9 | Underline pass-through | link hover | two layers scaleX 0 to 1 from opposite sides | 735ms, alternate delays 0 / 300ms swapped on hover | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| 10 | Copy-email roll | click | stacked labels translateY swap; icon background change | 450ms roll, 200ms background | cubic-bezier(0.65, 0, 0, 1) | CSS measured |
| 11 | Character-roll button | hover | letter spans translateY up; background inset expands | 600ms both | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| 12 | Ticket lead line draw | load / hover | stroke-dashoffset full to 0 | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 13 | Ticket note/tag fade | state change | opacity 0 to 1 | 200ms | default ease (not stated) | CSS measured |
| 14 | Method button background | hover | background-colour change | 300ms | default ease (not stated) | CSS measured |
| 15 | Veil backdrop transition | overlay state | backdrop-filter blur change on CRT pseudo-elements | 500ms | default ease (not stated) | CSS measured |
| 16 | Print-mark index | hover/state | colour and background-colour change | 300ms | default ease (not stated) | CSS measured |
| 17 | View-transition root crossfade | browser view transition | old/new root crossfade | 400ms | ease-in-out | CSS measured |
| 18 | Dither image fallback | no script effect | image opacity to 1 if the dither never initialises | 0ms after 3000ms delay, forwards | n/a | CSS measured |
| 19 | Smooth scroll (inner scrollers only) | wheel on method/lab scrollers | lerped scroll, lerp 0.1 | continuous | lerp | JS literal |
| 20 | Clock and timecode | every second / frame | digits update, brief scramble on change | 1000ms tick | n/a | JS literal, unobserved live |

Rows for other routes that share the stylesheet (image slider
thumbs 600ms cubic-bezier(0.785, 0.135, 0.15, 0.86), gallery fade
450ms cubic-bezier(0.596, 0.002, 0, 1.002), client list margin
825ms, controls width 710ms) are absent from the home HTML and are
not part of this replica; they are recorded here only so nobody
invents home behaviour from them.

## §9 Script systems

Libraries verified from the served chunks: GSAP core with
ScrollTrigger, CustomEase, Observer, Draggable, Inertia, Text,
SplitText and ScrambleText plugins; a smooth-scroll library (lerp
0.1, also used for inner scrollers with overscroll off); a WebGL
library for lab and dither-hover canvases; a sound library for
clicks; and a page-transition router that swaps containers without
reload. Free alternatives: GSAP's free core plus ScrollTrigger
covers rows 2 to 6 with hand-rolled line splitting and a canvas
dither; the router can be replaced by intercepting internal clicks
and swapping the main container manually. The dither band decodes
the next page's name in its tiles: letters lock in 0.04 to 0.16
viewport heights behind the front, rows shifted by five characters,
separator " / ", and red/black tiles form a one-bit dither preview
of the next screen (contrast 1.6, at most twelve images, accent
tiles 8 percent of the screen). Preloader: a counter and split
load text, hidden before first paint if already seen this session;
exact preloader timing was not captured and must stay simple — a
counter to one hundred then reveal, labelled as an approximation.
Reduced motion: skip the band (instant swap), skip text print
(texts simply present), keep the four CSS reduced-motion blocks.

## Responsive

Breakpoints measured in the stylesheet: 1440px (large), 991px,
767px, 479px, 389px and 359px, plus hover-capable and
coarse-pointer variants. At or below 991px the sheet becomes a
scrolling three-column grid (1.5rem column gap, 2.5rem row gap,
padding 2.75rem 1.25rem 3rem): statement full width at
100cqw / 10.1, line-height 1, ghost hidden, side column dissolved
into the grid, capabilities in row two, method folder row two
column three at 6.5rem wide, portrait row three column three,
ticket row three columns one to two. At or below 767px: two
columns, 1rem column gap, 2rem row gap, padding 2.25rem 1rem
2.5rem, method folder row three column one, portrait row three
column two, ticket row four full width. A landscape phone rule
(max-width 991px and max-height 500px, coarse pointer) and a
"switch your device for a better experience" landscape notice
exist in the markup. Rendered capture at 390 by 844: statement
font-size 35px, no horizontal overflow, body scroll height 1009px.
Dither tiles shrink to 14px under 768px.

## What does not exist

No video anywhere in the served HTML (checked: zero video tags,
zero mp4 or webm references). No hero photograph, no project grid
on the home screen, no testimonials, no pricing, no contact form,
no footer in the usual sense — the ticket and slug lines do that
job. No dark mode. No scroll on desktop. The works and lab routes
exist on the reference but are outside this replica except as
transition destinations; do not invent their grids here. Hover,
method-open, copy-email and navigation states were not operated
live in this capture; their values are CSS measured or JS literal
as labelled, not observed impressions.

## Build

Single-page app or static page with a client router stub: one
fixed sheet component, header strip, statement with ghost, right
column, folders, portrait window, job ticket, print marks, veil,
method overlay, preloader and dither canvas. Canvas 2D is enough
for the dither band and text print; WebGL is optional garnish for
folder hover dither. Keep the statement sizing in container query
units exactly as specified; test at 1920 by 1080, 1440 by 900,
1024 by 768, 768 by 1024 and 390 by 844. Fonts: free condensed
geometric display, grotesk sans and mono with the weights listed.
All copy invented; the only real-world words allowed are generic
discipline names.

## Verify

- Desktop sheet fits one viewport, no scrollbars; statement seven
  lines span the height; ghost mirrored and faint; hidden under
  992px.
- Status dot hard-blinks at 2400ms; reduced motion stops it and
  the folder, bubble, veil and print-mark transitions.
- Folder hover slides at 500ms cubic-bezier(0.625, 0.05, 0, 1);
  lab bubbles chase with the -300ms offset.
- Underline pass-through 735ms with swapped 0/300ms delays;
  copy-email rolls at 450ms and actually copies.
- Internal navigation plays the 1500ms red dither sweep spelling
  the destination name; back navigation sweeps upward; reduced
  motion swaps instantly.
- Method window opens over a 16px-blurred veil, closes on veil
  click, button and Escape, traps focus, scrolls internally.
- 390px wide: no horizontal overflow, statement about 35px,
  ticket full width in row four.
- No real names, clients, places, emails or photographs anywhere;
  email uses the example domain mid-sentence; no currency symbols
  or codes.

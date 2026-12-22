---
title: Dorian Veldt
sourceUrl: https://sebastianfritze.com/
siteType: Portfolio
author: tole
tags: composer, portfolio, video, minimal, editorial
---

# Dorian Veldt

## Role

You are a front-end developer rebuilding a single-page portfolio for a fictional
music composer who writes, sound-designs and mixes music for film, television
and brands. The page is quiet, typographic and cream-coloured; almost all of
its character comes from oversized letterforms, hairline rules, numbered rows
and short, precise wipe and rise animations. There is no marketing copy to
speak of: a name, two role labels, eight selected commercial works, a way to
play each one with sound, and a full-screen menu. Build exactly that restraint.

## Goal

Produce one self-contained page that, on first load, plays a short intro in
which the composer's name rises letter by letter in the middle of the screen
and then hands off to a compact sticky header, after which the visitor can
browse eight numbered commercial works as large video cards (desktop), as a
hoverable index table, or as a stacked phone list, open any work in a
full-screen viewer with sound controls, flip between a light cream theme and a
dark charcoal theme, and open a full-screen menu listing five destinations.
Everything must feel like a printed programme that happens to move.

## Rules

- Fictional content only: the composer, every project title, client, email
  address and social handle in this specification are invented. Use them as
  written; do not substitute real names.
- Media are labelled placeholder boxes. Each work gets a 16:9 placeholder
  labelled with its fictional title; do not fetch or embed real video, audio
  or photography. A muted, looping preview may be simulated with a slowly
  panning gradient inside the placeholder, but no external media files.
- No cookie banner, consent bar, newsletter popup, chat widget or analytics
  notice of any kind.
- No rounded pill buttons, no drop shadows except the one soft stacked-card
  shadow specified, no gradients as decoration, no icons beyond simple
  geometric glyphs (play triangle, pause bars, arrows, a small bolt/ring for
  the theme toggle).
- Hairlines are 1px. Corner radius is 2px everywhere it appears. Tap targets
  are at least 44px tall.
- Respect `prefers-reduced-motion: reduce`: skip the intro entirely, show all
  rows immediately, and remove rise/wipe animation.
- The intro plays once per session; a returning view in the same session goes
  straight to the settled header state.
- Email links use a `.example` address only, as specified in the footer.

# Replica Specification

## §1 Palette and type

Light theme (default), measured values only:

- Background cream: `#f4efe6`
- Surface (slightly deeper cream): `#eae3d6`
- Ink (near-black warm brown): `#1f1c18`
- Muted warm grey-brown for secondary text: `#6b6358`
- Hairline colour: `#d8cfbf`
- Accent burnt orange, used sparingly (small marks, active states): `#a44a24`
- Dark theme background, warm charcoal: `#1b1917`

The dark theme inverts the same system: charcoal background, warm off-white
ink, a mid warm-grey for muted text, darker hairlines, and a lighter, softer
orange accent. Describe dark-theme secondary colours in words from the light
values above; do not invent additional hex values.

Type is a two-voice system. The name and the largest headings use a light,
high-contrast display serif with tight letter-spacing (about -0.01em to
-0.035em), set very large — the hero name scales with viewport width, roughly
11vw, and card/menu headings use a clamp between 24px and about 104px. All
other text uses a neutral grotesque sans: body 17px with 1.55 line-height,
list rows 15px, dense table rows 13px, card titles 20px, navigation name
26px, and uppercase micro-labels at 11px (10px in dense contexts) with wide
letter-spacing of 0.1em to 0.12em. Numbers are tabular and always present:
works are numbered 01–08, menu destinations 01–05. Page side padding is
5.5vw; the sticky header is 84px tall in its settled page form.

## Header and intro lockup

On first load the page is locked against scrolling for about 2.8 seconds
while the intro runs. Centred in the viewport is the lockup: the name
"Dorian Veldt" in the display serif at roughly 11vw, each letter rising from
behind a mask (starting translated 108% down) over 650ms with a strong
ease-in-out curve, cubic-bezier(0.8, 0, 0.2, 1), staggered 32ms per letter
after a 100ms initial delay. Beneath the name, two uppercase micro-labels —
"Music composer" and "Sound design & mix" — rise line by line from 105%
below their masks over 750ms with cubic-bezier(0.16, 1, 0.3, 1), staggered
45ms. At about 1.6s the whole lockup hands off: over 1100ms with
cubic-bezier(0.7, 0, 0.2, 1) the name scales and travels up into the header
position while the two labels settle to the left and right ends of the header
row. The settled header is sticky, cream, with a transparent bottom hairline
that fades in (border-colour, 200ms) once the page scrolls. Left: the name at
26px. Centre-left and centre-right: the two role labels in 11px uppercase.
Right: a "Menu" button whose letters are individually masked spans, plus a
small circular theme toggle (a ring with a bolt glyph) that fades/draws in
late in the intro, around 2.3s, over 1000ms.

## Selected works — video cards

The main body opens with eight commercial works as large cards, each a
labelled 16:9 placeholder box inside a 2px-radius frame with a 1px hairline
border and a soft stacked shadow (a single diffuse shadow offset upward, as
if cards were layered paper). Above or below each frame, a meta row: a small
uppercase label "01 · Commercial", the fictional title at 20px, and the
credits line in muted 13px (for example "Music, Sound Design, Mix"). The
eight fictional works, in order:

1. 01 · Commercial — "Last Take" — Music, Sound Design, Mix, Music Director
2. 02 · Commercial — "Harbourlight Resort" — Music
3. 03 · Commercial — "Northloop – Skip the Counter" — Music, Sound Design, Mix
4. 04 · Commercial — "Meadow & Mineral" — Music, Sound Design, Mix
5. 05 · Commercial — "Fernway – Scent Your Rooms" — Music, Sound Design, Mix
6. 06 · Commercial — "Pocketbank – The Alder Family" — Music
7. 07 · Commercial — "Velocity Knit 270" — Music
8. 08 · Commercial — "Maison Verre – Winter Portrait" — Music

On hover-capable devices, hovering a card starts its muted preview (simulated
inside the placeholder), lifts the card inner frame with a 350ms
cubic-bezier(0.2, 0.8, 0.2, 1) transform transition, and shows a small ink
tag following the cursor reading "Play with sound" (18px tall, cream text on
ink, 8px side padding, no transition — it tracks the pointer directly). A
64×64px square play button with hairline border sits on the frame; on hover
or focus it inverts instantly (ink background, cream glyph). On touch
devices the cursor tag is replaced by a static "Play with sound" chip.
Clicking a card opens the viewer.

## Selected works — index table

Below (or beside, at wide widths) the cards is a "Select Works" index: eight
hairline-separated rows, each with the two-digit number, the title, and the
category "Commercial" in muted uppercase. Rows reveal with a block effect: a
solid ink block wipes across each cell in 95ms steps (step-end timing),
briefly showing a monospace glyph inside the block before the text settles —
a typewriter/block-print feel. Hovering a row flips it: an ink panel wipes in
from the right via clip-path over 900ms with cubic-bezier(0.7, 0, 0.2, 1)
while the text turns cream; leaving reverses it. A companion "column" view
groups the same eight titles under a "Select Works" label with a small square
marker and a hover tip bar (18px ink bar, cream text) naming the hovered
work. Under the index, a full-width row link "All Commercial Work" with its
letters masked for a rise on reveal, flipping to ink on hover over 220ms
(background and colour, plain ease).

## Phone list

At narrow widths the cards and table give way to a phone list: the eight
works stacked as full-width rows, each with number, title, category and a
16:9 placeholder. Rows start hidden and wipe in with clip-path as they enter
the viewport (only when motion is allowed and intersection observation is
available; otherwise they are simply present). Row text fades/slides over
200ms linear for opacity with the wipe easing cubic-bezier(0.7, 0, 0.2, 1)
for transform. Tapping a row opens the viewer.

## More bar

A fixed bottom bar, inset by the 5.5vw page padding on both sides, cream with
a top hairline, carries one row: a label such as "All Commercial Work" and an
arrow. It slides up into view (transform, 750ms, cubic-bezier(0.16, 1, 0.3, 1))
when the visitor has scrolled past the works, and slides back down over 750ms
with cubic-bezier(0.7, 0, 0.84, 0) plus a delayed visibility toggle when
returning to the top. Hovering the row inverts it to ink with cream text.

## Full-screen menu

The Menu button opens a full-screen dialog in the page background colour. It
wipes in from the top: clip-path inset from 100% bottom to 0 over 385ms with
cubic-bezier(0.76, 0, 0.24, 1); closing reverses with the same duration and
curve. Inside, the name appears large at the top, its letters rising over
350ms with cubic-bezier(0.16, 1, 0.3, 1), staggered 38ms per letter after a
155ms base delay. Five destination rows follow, each hairline-separated, with
a two-digit number at the right and a small square marker: "Commercials" 01,
"TV / Film / Streaming" 02, "Music Library" 03, "Field Notes" 04, "About" 05.
Each row label is duplicated for a flip effect; hovering a row wipes an ink
panel across it (clip-path) and turns the text cream, with background/colour
flipping over 220ms. The menu foot carries the email address
`hello@dorianveldt.example` (click copies it and briefly swaps the label to a
confirmation for about 1600ms) and the handle `@dorianveldt` as a plain text
link to `https://social.example/dorianveldt`. A "Close" button sits at the
top right. Escape closes the menu.

## Viewer

Clicking any work opens a full-screen viewer dialog that wipes in from the
top with clip-path over 1100ms, cubic-bezier(0.7, 0, 0.2, 1), and wipes out
the same way on close. The placeholder fills most of the screen; a bottom bar
64px tall holds: the work number and title, a progress track with a fill, a
time readout "0:00 / 0:00", play/pause toggle, "Mute" toggle and "Full
screen" button, all in 11px uppercase micro-labels with hairline separators.
A "Close" button sits top right. Since media are placeholders, the progress
fill may advance on a simple timer while "playing"; no real audio or video is
loaded. Controls fade with 250ms opacity transitions; the viewer container
fades visibility with a 250ms delay on close.

## Footer

A minimal footer repeats the name, the email `hello@dorianveldt.example`
with the same copy-to-clipboard behaviour (confirmation label held about
1600ms), and the `@dorianveldt` handle. Hairline top border, 5.5vw side
padding, muted micro-labels. Nothing else: no columns, no newsletter, no
legal boilerplate beyond, at most, a single muted line.

## Theme toggle

The header toggle switches between the light cream theme and the dark
charcoal theme. The switch animates background and colour over 400ms. The
toggle glyph is a small ring with a bolt; on first load it draws/fades in
over 1000ms starting at about 2.3s (after the intro handoff). The choice may
persist for the session; it must not flash the wrong theme on load.

## §8A Motion Table

Durations below are measured from the reference page's own stylesheet and
scripts; rendered-capture values, where they differ, are noted in the build
notes. Anything not measured is marked not recorded — do not invent values.

| Element / trigger | Effect | Duration | Easing | Delay / stagger |
|---|---|---|---|---|
| Hero name letters, first load | Rise from 108% below mask | 650ms | cubic-bezier(0.8, 0, 0.2, 1) | 100ms + 32ms per letter |
| Role labels, first load | Rise from 105% below mask | 750ms | cubic-bezier(0.16, 1, 0.3, 1) | 100ms + 45ms per line |
| Lockup handoff to header | Name scales/travels up, labels settle | 1100ms | cubic-bezier(0.7, 0, 0.2, 1) | starts ~1600ms |
| Theme toggle ring/bolt, first load | Draw + fade in | 1000ms | cubic-bezier(0.7, 0, 0.2, 1) | starts ~2300ms |
| Intro scroll lock release | Lock class removed | — | — | at 2800ms |
| Header bottom hairline on scroll | Border-colour fade | 200ms | default ease | none |
| Card inner frame, hover | Lift transform | 350ms | cubic-bezier(0.2, 0.8, 0.2, 1) | none |
| Card cursor tag "Play with sound" | Follows pointer | 0ms (no transition) | — | — |
| Index row block reveal | Ink block + glyph per cell | 95ms steps | step-end | per cell |
| Index row hover flip panel | Clip-path wipe from right | 900ms | cubic-bezier(0.7, 0, 0.2, 1) | per-row variable delay |
| Row/link colour flip, hover | Background + colour | 220ms | ease | none |
| Phone list row reveal | Clip-path wipe + fade | 200ms opacity | linear / cubic-bezier(0.7, 0, 0.2, 1) | on intersection |
| More bar enter | Slide up | 750ms | cubic-bezier(0.16, 1, 0.3, 1) | none |
| More bar exit | Slide down + visibility | 750ms | cubic-bezier(0.7, 0, 0.84, 0) | visibility delayed 750ms |
| Menu open/close | Clip-path wipe from top | 385ms | cubic-bezier(0.76, 0, 0.24, 1) | none |
| Menu destination row bars | Bar wipe across row | 460ms | not recorded | per row |
| Menu name letters | Rise 0.35em + fade | 350ms | cubic-bezier(0.16, 1, 0.3, 1) | 155ms + 38ms per letter |
| Viewer open/close | Clip-path wipe from top | 1100ms | cubic-bezier(0.7, 0, 0.2, 1) | none |
| Viewer controls fade | Opacity | 250ms | default ease | visibility delayed 250ms on close |
| Theme switch | Background + colour | 400ms | default ease | none |
| Copy-email confirmation label | Label swap, then restore | held 1600ms | — | — |
| Generic fade elements | Opacity | 250–300ms | linear / default | none |
| Scroll-triggered reveals beyond rows | — | not recorded | not recorded | not recorded |
| Card preview playback timing | Muted loop from a per-work start offset | not recorded | — | — |

Consent, loader, spinner and skeleton animations: none exist on the
reference page and none may be added; they are excluded from this table.
Zero-duration pointer-tracking (the cursor tag) is listed for completeness
but is not a timed animation.

## Responsive

Measured breakpoints: 480px, 600px and 760px max-width, with the desktop
layout applying from 761px up; hover-specific behaviour is gated behind a
hover-capable media query, and reduced-motion variants exist for both
preference values. At phone widths the index table and hover cursor tag
disappear, the phone list takes over, the header labels compress, and the
hero name remains viewport-scaled. The exact card-grid column counts at
intermediate widths were not verified beyond the breakpoints above; choose a
sensible progression (one column on phones, two on small tablets, and a
generous editorial grid on desktop) while keeping the 5.5vw side padding and
hairline system intact. Do not claim pixel-identical intermediate layouts.

## What does not exist

- No cookie or consent banner, and no privacy popup.
- No newsletter form, contact form, booking calendar or pricing table.
- No testimonials, client logo wall, awards list or statistics band.
- No blog, news section or social feed embed.
- No search, filtering or sorting of the works list.
- No audio player for standalone tracks on the home page; sound exists only
  inside the viewer.
- No footer sitemap columns, and no back-to-top button.
- No loading spinner or skeleton screens; the intro lockup is the only
  opening sequence.

## Build

Build a single page with semantic landmarks: sticky header, main containing
the works cards, the index table/column, the phone list and the more bar,
footer, plus two full-screen dialogs (menu and viewer). Implement the intro
with masked letter spans and CSS keyframes using the exact durations,
easings, delays and staggers in §8A; lock scroll during the intro and
release it at 2800ms; skip the intro on repeat views within the session and
under reduced motion. Use CSS custom properties for the palette and motion
tokens so the dark theme is a variable swap animated over 400ms. Rows reveal
via intersection observation with the 95ms block-step effect on desktop and
the clip-path wipe on phones. Hover flips use clip-path panels, not opacity
cross-fades. All media are labelled placeholder boxes with the fictional
titles; the viewer progress may run on a timer. Keep JavaScript small and
dependency-free; no frameworks, no external fonts or assets beyond system
font stacks approximating a light display serif and a neutral grotesque sans.

## Verify

- First load: letters rise at 650ms/32ms stagger, labels at 750ms, handoff
  at ~1.6s over 1100ms, toggle appears ~2.3s, scroll unlocks at 2.8s;
  reload in the same session skips the intro.
- Reduced motion: no intro, no rises or wipes, all content visible at once.
- Hover each card: frame lifts in 350ms, cursor tag tracks with no lag
  transition, play button inverts instantly.
- Hover each index row: ink panel wipes in 900ms, text turns cream, reverse
  on leave; block reveal steps at 95ms per cell on first view.
- Open and close the menu (385ms wipe, letters 350ms/38ms stagger) and the
  viewer (1100ms wipe, controls fade 250ms); Escape closes both.
- Toggle the theme: colours cross-fade over 400ms with no flash on reload.
- Copy the email: confirmation label shows for about 1600ms, then restores.
- At 390px wide: phone list only, rows wipe in on scroll, tap targets at
  least 44px, no horizontal scrolling; at 1440px: cards, index and more bar
  all present with 5.5vw padding.
- Confirm no cookie banner, no real brand or person names, no external media
  requests, and no hex colours beyond the seven specified.

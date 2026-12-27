---
title: Vela and Form — Interior Architecture Carousel
sourceUrl: https://auguri.studio
siteType: Agency & Studio
author: tole
tags: carousel, fullscreen, minimal, interior, portfolio
---

# Vela and Form — Interior Architecture Carousel

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-screen portfolio homepage for a fictional interior-architecture
practice. You care about restraint: almost no visible interface, one large
photograph at a time, tiny uppercase navigation, and motion that feels slow,
weighted, and deliberate rather than snappy.

## Goal

Build one self-contained page that fills exactly one viewport height and
never scrolls. The page presents fourteen interior projects as a looping,
centred carousel. Each project is a single large image placeholder with a
two-line caption beneath it and a small numeric counter. Fixed navigation
sits at the four edges of the screen. The visitor moves through the work by
clicking the left or right half of the screen on desktop, by tapping arrow
buttons or swiping on mobile, and the whole composition — image size,
caption, counter, navigation colour — reacts smoothly to each change,
including slides whose image grows to fill the entire viewport.

## Rules

- Fictional content only: the practice name, project names, photographer
  names, handles, and links in this specification are invented. Keep them
  invented; do not substitute any real studio, hotel, person, or account.
- Every external link must point to a `.example` address, and any email
  address shown must end in `.example`.
- No cookie banner, consent bar, newsletter modal, popup, chat widget, or
  promotional overlay of any kind.
- No scrolling page body, no scrollbar, no sections below the fold. The
  carousel is the whole page.
- Media are labelled placeholder boxes with the aspect ratios given below;
  do not hotlink photographs. Each placeholder states its fictional project
  name and ratio inside the box in small muted type.
- Colours come only from the measured palette in §1. Do not introduce extra
  hues for hover states, focus rings beyond a plain outline, or accents.
- Type is described by character, not by proprietary family name: use a
  neutral grotesque sans for interface text and an old-style serif italic
  only for the emphasised word inside captions.
- Motion timings come only from the measured table in §8A. Where the table
  says "not recorded", choose a calm default and do not present it as
  measured.
- Keep the interface almost invisible: no cards, no drop shadows, no
  rounded panels, no gradients over the imagery, no badges.

# Replica Specification

## §1 Palette and type

Measured palette — use at most these seven values, and no others:

- Warm paper background: `#f8f7f4` — the page ground and the loading veil.
- Soft black text: `#222` — default navigation and caption colour on paper.
- Pure white: `#fff` — navigation, caption, and counter colour when a
  fullscreen image sits behind them.
- Pure black: `#000` — reserved for the deepest text state and the small
  centred wordmark.
- Deep green-black ink: `#171d1a` — an alternate ink token; use sparingly,
  for example the wordmark on paper if soft black feels too neutral.
- Pale stone: `#ebe7df` — placeholder-box fill so empty media still read as
  warm architectural surfaces rather than grey voids.
- Mid grey: `#747474` — muted secondary text, such as the ratio label
  inside placeholder boxes.

Everything else is expressed in words: hairlines, if needed at all, are a
pale warm grey; image placeholders may carry very subtle tonal variation
between slides (plaster, limestone, oak, travertine tones described in
words) but the interface itself stays monochrome on warm paper.

Typography by character:

- Interface sans: a neutral, slightly tight grotesque. Navigation and the
  counter are uppercase, 11px on small screens rising to 13px on large
  screens, line-height about 12px, letter-spacing slightly negative
  (about -0.013em to -0.016em). The effect is a whisper, not a menu bar.
- Caption sans: the same grotesque at sentence case, 14px rising to 15px
  or 16px on large screens, line-height 20px, letter-spacing slightly
  positive (about 0.015em), centred.
- Caption serif italic: an old-style serif, italic, used only for the
  emphasised credit word inside each caption (for example the word
  "Photographed" rendered as a quiet italic aside), at caption size with a
  slightly tighter line-height of about 16px.
- Wordmark: a small centred logotype, roughly 60px wide on desktop and
  34px wide on mobile, drawn as simple letterforms or an abstract mark.
  It is the only branding on the page and it never grows into a hero
  headline. There is no H1-sized display text anywhere on this homepage;
  the photographs carry the scale.

Layout constants measured from the reference: outer margin 40px on desktop
and 20px on mobile; header padding follows the same rhythm (about 24px on
mobile, 40px on desktop). The main breakpoint is 1024px, with minor
adjustments at 640px and 768px and very large screens simply gaining air.

## §2 Loading veil and entrance

The page opens behind a full-viewport veil in the warm paper colour, with
the wordmark resting low on the screen — bottom-left inset on desktop,
centred along the bottom edge and spanning about two-thirds of the width
on mobile. The veil is a calm holding state while the first images settle,
not a spinner showcase: no progress bar, no percentage counter, no animated
dots.

As the entrance begins, the carousel slides scale up from nothing to their
resting size while the images inside them settle from an overscaled crop
down to their natural framing, so each photograph appears to exhale into
place. Slides arrive with a stagger that grows with their distance from the
active slide, giving a wave that travels outward from the centre. The
caption block fades in late, after the imagery has mostly settled, and the
fixed navigation drops in from above while the secondary corner links rise
from below, both delayed until roughly three seconds into the sequence so
the work is seen before the interface. If the visitor returns to the page
within the same session, skip the long entrance entirely and present the
settled composition immediately.

## §3 Fixed header navigation

A fixed header spans the top of the viewport with no background, no border,
and no shadow. Its items are spread edge to edge with generous gaps
(about 24px minimum) and aligned to the top:

- Top-left: "Works" — a small uppercase rolling link (see §7).
- Top-centre: the small wordmark, absolutely centred, linking home.
- Top-right: "Info" — a small uppercase rolling link. In an alternate
  state this slot crossfades to a "Back" link that slides up into place
  while "Info" slides away; on this homepage "Info" is the resting label.

A second fixed row hugs the bottom corners on desktop:

- Bottom-left: the practice handle, written as `@velaandform`, linking to
  `https://social.example/velaandform`.
- Bottom-right: "Journal", linking to `https://journal.example/velaandform`,
  paired in the same corner cluster with a "Collections" link credited to
  the fictional curator handle `@marenliis`, linking to
  `https://social.example/marenliis`.

On mobile the corner clusters collapse into a single top row of small
uppercase links — "Works", "Collections", "Journal", "Info" — with the
wordmark centred below them, and the bottom corners are given over to the
carousel arrows instead. Navigation text starts in soft black on paper and
crossfades to white whenever the active slide is a fullscreen image, so the
interface always remains legible without ever gaining a background panel.
The header itself never moves, shrinks, or hides on scroll, because there
is no scroll.

## §4 The carousel stage

The stage occupies the full viewport height (100svh) and clips its
overflow. Fourteen slides sit in a horizontal track, centred so the active
slide is always in the middle of the screen with its neighbours peeking in
from both edges. The track loops seamlessly: advancing past the last
project wraps to the first with no visible rewind, and going backwards
from the first wraps to the last.

Slide media come in three measured aspect ratios, mixed through the
sequence so the rhythm keeps changing: portrait at about 0.668 (roughly
2:3), landscape at about 1.356 (roughly 4:3), and wide at about 1.778
(16:9). A non-fullscreen slide is sized to about half the viewport height
(50svh), constrained so it never exceeds the viewport width minus twice
the outer margin. Three of the fourteen slides are fullscreen slides:
they begin at a larger resting size, about 61.5svh tall within the same
margin constraint, and then expand to cover the entire viewport, edge to
edge, with the image cropped to fill. When a fullscreen slide is active,
the caption, counter, and navigation all turn white; when the visitor
moves on, they return to soft black.

Use these fourteen fictional projects, in this order, with these ratios
and fullscreen flags. Each caption is two lines: "Project" plus the project
name on the first line, and the credit line on the second, with the word
"Photographed" set in serif italic:

1. Casa Loma Verde — portrait 0.668 — photographed by Ines Halvorsen.
2. Hotel Brume — wide 1.778, fullscreen — photographed by Tomas Reiner.
3. Atelier Nordhaus — landscape 2.042 treated as a wide panoramic crop —
   photographed by Ines Halvorsen.
4. Casa Loma Verde, stair hall — portrait 0.668 — photographed by
   Pavel Ostrov.
5. Villa Serrana — landscape 1.356 — photographed by Ines Halvorsen.
6. Hotel Brume, reading room — landscape 1.356 — photographed by
   June Castellan.
7. Casa Loma Verde, bath court — portrait 0.668 — photographed by
   June Castellan.
8. Hotel Verdana — wide 1.778, fullscreen — photographed by June Castellan.
9. Hotel Verdana, terrace — landscape 1.356 — photographed by Maren Liis.
10. Hotel Miral — wide 1.778, fullscreen — photographed by Petra Lindqvist.
11. Maison Lavoie — landscape 1.356 — photographed by Tomas Reiner.
12. Maison Lavoie, salon — wide 1.778 — photographed by Tomas Reiner.
13. Residence Hartwell Lane — landscape 1.356 — photographed by June Castellan.
14. Residence Hartwell Lane, loggia — wide 1.778 — photographed by
    Ludovic Marek.

Each placeholder box is filled with the pale stone tone, labelled in small
mid-grey type with the project name and its ratio, and cropped with
object-fit cover behaviour so the box itself is the picture frame. There
are no thumbnails, no filmstrip, no dots, and no progress bar; the counter
in §6 is the only positional indicator.

## §5 Captions

Captions live in a fixed stack centred horizontally, sitting one outer
margin above the bottom edge of the viewport, above the imagery. All
fourteen captions occupy the same stacked position; only the active
project's caption is visible. Each caption is two centred lines — project
line, then credit line — and the lines animate independently: on a slide
change the outgoing lines rise and fade while the incoming lines rise into
place from below with a slight stagger between the first and second line,
so the text appears to roll upward like a quiet slot mechanism. The caption
colour crossfades between soft black and white in step with fullscreen
slides, with the colour change trailing the slide movement slightly so it
never flashes ahead of the image. Captions are not links and carry no
buttons, tags, locations, dates, or descriptions beyond the two lines.

## §6 Counter and cursor

A tiny uppercase counter, in the same 11px navigation style, shows the
position as "01 / 14", zero-padded, updating on every slide change. It is
offset slightly from its anchor point (about 16px in from the corner
reference) and fades in only once the entrance has finished; it fades out
again during any page transition. Its colour follows the same black-to-
white crossfade as the navigation. It is not clickable.

On desktop, the left and right halves of the stage are invisible previous
and next buttons. Hovering either half hides the system cursor and reveals
a small custom cursor label — a left or right arrow glyph that follows the
pointer, centred on it, fading in and out as the pointer enters and leaves
each half. The custom cursor never appears over the header links, where
the normal pointer and the rolling-link hover take over. On touch devices
there is no custom cursor at all.

## §7 Link and hover behaviour

Every text link uses a rolling-label hover on devices with a real hover
capability: the label is duplicated in a clipped stack, and on hover the
visible copy rolls up and out while the duplicate rolls up into its place,
a neat vertical ticker effect with no underline, no colour change, and no
background. The roll is quick and mechanical compared with the slow
carousel motion. On touch devices links simply navigate on tap with no
hover state. Focus states for keyboard users should be a plain visible
outline offset from the text, since the design otherwise offers no chrome.

## §8 Slide-change behaviour

Advancing or retreating moves the track by exactly one slide with a long,
eased glide; the incoming slide's image and the outgoing slide's image
both remain fully opaque throughout — there is no crossfade between
photographs, only travel. If the incoming slide is a fullscreen slide, its
frame grows from its resting size to the full viewport as it arrives, and
shrinks back as it leaves; the growth is synchronised with the track
movement so the image seems to swell into the screen rather than jump.
Clicking repeatedly queues or retargets the movement smoothly rather than
snapping. There is no autoplay: the carousel waits indefinitely on the
current project until the visitor acts. Keyboard arrow keys should move
one slide in the corresponding direction as an accessibility equivalent of
the click halves, and the counter and caption must update for keyboard,
click, swipe, and arrow-button input alike.

## §8A Motion Table

Measured evidence only. Durations are milliseconds. "Not recorded" means
the behaviour exists but no trustworthy timing was measured; do not invent
one.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load, entrance | Slide media frames | Scale from 0 to resting size | 1000ms | cubic-bezier(0.645, 0.045, 0.355, 1); staggered by distance from active slide |
| Page load, entrance | Images inside frames | Settle from overscaled crop to natural framing | 1200ms | cubic-bezier(0.455, 0.03, 0.515, 0.955); same stagger as frames |
| Page load, entrance | Fullscreen slide frame | Grow width and height toward full viewport | 1000ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Page load, entrance | Header main items and wordmark | Fade in while dropping from above into place | 1000ms | cubic-bezier(0.215, 0.61, 0.355, 1); delay about 3000ms |
| Page load, entrance | Secondary corner links | Fade in while rising into place | 1000ms | cubic-bezier(0.215, 0.61, 0.355, 1); delay about 3000ms |
| Entrance end | Caption stack | Fade in | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1); delay about 1200ms after entrance completes |
| Slide change (desktop click) | Carousel track | Glide one slide, looping | 800ms | cubic-bezier(0.645, 0.045, 0.355, 1) for click navigation |
| Slide change (mobile tap or swipe) | Carousel track | Glide one slide, looping | 600ms | easing not recorded |
| Slide change | Caption line 1 | Rise into place and fade in | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1); delay 400ms |
| Slide change | Caption line 2 | Rise into place and fade in | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1); delay 450ms |
| Fullscreen slide active | Header, caption, counter colour | Crossfade soft black to white (and back on leaving) | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1); colour delay up to 600ms |
| Hover, desktop | Custom cursor arrow | Fade in / out following pointer half | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover, desktop | Rolling link label | Label rolls up, duplicate rolls in | 300ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Info / Back slot swap | Header right slot | Crossfade with vertical slide | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1); delay 300ms |
| Counter appearance | Counter | Fade in after entrance | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Loading veil dismissal | Veil and wordmark | Fade / lift away | not recorded | not recorded |
| Swipe drag, mobile | Track follows finger | Direct manipulation, then settle | not recorded | not recorded |

## Responsive

Both viewports were verified: desktop at 1440×900 and mobile at 390×844,
and the composition holds at both sizes with the same fourteen slides,
captions, and counter.

- At and above 1024px: outer margin 40px; navigation 13px; wordmark about
  60px wide centred near the top (about 40px from the top edge); corner
  link clusters at the bottom; invisible click halves with the custom
  cursor; slide glide 800ms; touch dragging disabled in favour of clicks.
- Below 1024px: outer margin 20px; navigation 11px; wordmark about 34px
  wide, centred about 60px from the top; a single top link row; visible
  previous/next arrow buttons at the bottom corners with generous tap
  padding (about 12px around a small arrow glyph, pulled slightly outward
  by negative margin); swipe dragging enabled; slide glide 600ms; caption
  text 15px; fullscreen slides use their mobile ratio where one is defined.
- The stage always uses the small-viewport height unit so mobile browser
  chrome collapsing does not crop the caption or arrows.
- Very wide screens (1400px and beyond) keep the same proportions; the
  slide height cap in viewport-height units prevents images from becoming
  absurdly large, and the extra width simply shows more of the neighbouring
  slides.

## What does not exist

- No hero headline, subheading, paragraph of body copy, or call-to-action
  button anywhere on the page.
- No services list, about text, team section, testimonials, client logos,
  pricing, or contact form on this homepage.
- No footer; the bottom corners hold only the small corner links on
  desktop and the arrows on mobile.
- No thumbnails, filmstrip, dot indicators, progress bar, or autoplay.
- No search, filter, category menu, or project index grid.
- No cookie banner, consent dialog, popup, newsletter modal, or chat
  widget.
- No scrollable content, back-to-top control, or sticky shrink-on-scroll
  header.
- No social icons; social presence is plain text handles only.
- No dark-mode toggle; the black-to-white interface shift is driven solely
  by fullscreen slides.

## Build

Build a single page with a fixed header, a fixed bottom corner row
(desktop) or arrow row (mobile), a full-viewport carousel stage, a stacked
caption block, a counter, and a loading veil. Implement the carousel as a
looping track of fourteen slides with centred active slide, neighbour
peek, click-half navigation on desktop, arrow buttons and swipe on mobile,
and keyboard arrows everywhere. Drive the entrance with the staggered
scale-and-settle sequence from §8A, delaying interface chrome until the
imagery has settled, and skip the entrance on repeat views within the
session. Tie the interface colour state to whether the active slide is
fullscreen. Use labelled placeholder boxes at the specified ratios in place
of photographs, fictional copy exactly as specified, and `.example` links
only. Keep the whole thing in one file if practical; no build step, no
external fonts, no external images.

## Verify

- The page fills one viewport with no scrollbar at 1440×900 and 390×844.
- Fourteen slides loop in both directions; the counter reads "01 / 14"
  through "14 / 14" and wraps correctly.
- Portrait, landscape, wide, and panoramic placeholders keep their ratios;
  the three fullscreen slides expand to cover the viewport and turn the
  navigation, caption, and counter white, then revert on leaving.
- Captions roll line by line with the measured stagger; only one caption
  is visible at a time.
- Desktop click halves show the custom cursor arrow and hide the system
  cursor; mobile shows arrow buttons and supports swipe; keyboard arrows
  work at both sizes.
- Rolling link hovers run at the measured speed with no underline or
  colour change; there is no autoplay, no banner, no popup, and no
  content below the fold.
- Every name, handle, and link on the page is fictional, and every external
  address ends in `.example`.

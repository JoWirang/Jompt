---
title: Atelier Undici
sourceUrl: https://elevence.co.jp
siteType: Portfolio
author: agot
tags: product design, portfolio, webgl, typography, minimal
---

# Atelier Undici

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page product-design portfolio as a self-contained website. You care
about exact motion values, fluid viewport-relative typography, and the
difference between a measured value and an invented one. Where this
specification gives a number, use that number. Where it says a value was not
recorded, choose a restrained equivalent and keep it consistent.

## Goal

Build the complete one-page site for Atelier Undici, a fictional independent
product-design studio founded by one designer. The page is an immersive,
scroll-driven portfolio: a loading veil with an enter gate, a full-screen
canvas hero carrying one large English motto, an about section explaining the
studio name, a designer profile with a career timeline, a selected-works index
of seventeen projects set in enormous type, a footer with contact details, and
a full-screen detail panel for every project that opens over the page with its
own image gallery, pager, and next-project teaser. All copy, names, clients,
places, and project titles in this specification are fictional; write them
exactly as given and invent nothing that resembles a real company.

## Rules

- One page, no routing library required; project detail panels are overlays
  toggled in place, and the address bar need not change.
- Every dimension in the layout system is expressed in viewport-width units
  derived from a 1680-pixel design canvas, so 1vw equals 16.8 design pixels.
  Convert the pixel values given here with that ratio and keep at least four
  decimal places where the value is fractional.
- Motion values are stated in milliseconds with named easings. CSS transitions
  on this site carry a duration and no explicit timing function, so they run
  with the browser default ease; do not substitute a custom curve for them.
  Scripted tweens use the named GSAP-style easings listed in the motion table.
- Person photographs and product photographs are labelled placeholder boxes
  with a caption naming what belongs there, for example "Placeholder: portrait
  of the designer, three-quarter view, plain backdrop". Never use stock faces.
- No currency symbols and no prices anywhere; this portfolio shows no commerce.
- The only contact link is hello@undici-studio.example and it must sit
  mid-sentence or inside a labelled row, never as the final token of a
  sentence. Do not invent a telephone number; show the word "Telephone" with
  the placeholder text "number available on request".
- Honour prefers-reduced-motion: disable the canvas drift, the loading pulse,
  hover image following, and all scripted entrance tweens, and show final
  states immediately. The original stylesheet records no reduced-motion
  block, so this fallback is an accessibility requirement of the rebuild, not
  a measured behaviour.
- Keep the page usable with the canvas disabled: the motto, navigation, and
  every section must remain legible on the plain background colour.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet census:

- Ink plum-black `#2e2638` — primary text, borders, and dark surfaces; the
  single most-used colour on the site.
- Warm paper `#faf7f7` — page background and the pale header rail inside
  project detail panels.
- White `#ffffff` — loading veil, header text before blend mode, icon discs.
- Muted lilac grey `#85818a` — secondary text, dates, and captions.
- True black `#000000` — canvas stage and deepest image scrims only.

There are no accent hues. Colour comes from project photography; the chrome
stays plum, paper, and grey. Selection colour, focus rings, and scrollbar
styling were not recorded; use ink on paper for selection and a 2-pixel ink
outline offset by 3 pixels for keyboard focus.

Type system:

- Display Latin: a geometric humanist sans in the Jost family, weights 300 to
  500, used for the motto, navigation, work titles, and labels. Fallback stack
  is the same family name followed by generic sans-serif.
- Serif accents: a high-contrast Didone-style serif in the Cinzel family for
  small ceremonial labels, and a Garamond-style serif for long English
  translations. Use them sparingly; the sans carries the page.
- Body text for the studio's home-language paragraphs is a Mincho-style serif;
  in this rebuild those paragraphs are written in English, so set them in the
  Garamond-style serif at a comfortable reading size.
- Work titles in the index are set at 11.9048vw, roughly 200 pixels on the
  design canvas, letter-spacing minus 0.02em, line-height 1.0, never wrapping.
- Detail-panel next-project titles are 9.5238vw, roughly 160 pixels.
- Section headings and the motto scale between 9.5833vw and 10.6667vw.
- Navigation and pager text is 1.1905vw, roughly 20 pixels, letter-spacing
  minus 0.03em.
- Small labels and dates are 0.7143vw to 0.8929vw, roughly 12 to 15 pixels,
  uppercase with letter-spacing 0.08em where they act as eyebrows.
- Body copy is 1.4286vw at most, roughly 24 pixels, line-height 1.7 for the
  serif paragraphs and 1.5 for sans paragraphs.

Layout constants: page padding 1.7857vw (30 pixels) at the top corners;
header logo fixed at top 1.7857vw, left 1.7857vw; designer name fixed at top
1.7857vw, left 28.5714vw; social links fixed at top 1.7857vw, right 1.6667vw;
scroll indicator fixed at bottom left; detail pager at left 92vw, bottom
1.6667vw. Corner radius is effectively zero everywhere except circular icon
discs at 50 percent. Borders are 1-pixel hairlines in ink at full or reduced
opacity. Shadows were not recorded; use none.

## Loading veil and enter gate

The first paint is a fixed white veil covering the viewport at the highest
z-index on the page, 99999. Body cursor is progress while loading and returns
to auto once loaded. In the lower area of the veil, offset right of centre at
bottom 2.9762vw and right 26.1905vw, sits a small vertical mark 2.2619vw wide
and 3.75vw tall — the studio's eleven motif drawn as two strokes — pulsing
with the site's only CSS keyframe animation: opacity alternating over 250
milliseconds, linear, infinite, alternate direction. This pulse is confirmed
by rendered capture as a 250-millisecond linear animation on the loading item.

Behind the veil the hero canvas and motto are already composed. When assets
finish, the veil offers an ENTER control and two small corner labels reading
VIEW and CAREER. The exact entrance choreography after ENTER is scripted with
tweens on canvas objects and DOM text and was not captured as rendered CSS or
Web Animations events, so its durations are not recorded; implement a calm
equivalent: veil opacity to zero over 600 milliseconds with power2.out, motto
lines rising 40 pixels and fading in over 900 milliseconds with expo.out,
staggered 120 milliseconds per line, header elements fading in last over 500
milliseconds. Remove the veil from the layout once hidden so it never blocks
scrolling or clicks.

## Fixed header

The header is four fixed clusters, all starting at opacity 0 and fading to
full opacity over 500 milliseconds with the default ease once the enter gate
opens: the wordmark at top left, the designer name "Sora Aoyama" set as
"PRODUCT DESIGNER" beside it at left 28.5714vw, the navigation, and the
social links at top right reading FB and IN as text, not icons. Wordmark,
name, and social clusters use mix-blend-mode difference so they invert over
photography and over the dark canvas; their base colour is white. Navigation
items are ABOUT, PROFILE, WORKS, and CONTACT, each padded 0.5952vw, white,
20-pixel equivalent, letter-spacing minus 0.03em, with a colour transition of
500 milliseconds on hover and on the active section. Clicking an item smooth
scrolls to that section; the scroll mechanism and its duration were not
recorded, so use a 900-millisecond power3.inOut scroll tween and update the
active item when the section crosses the viewport middle.

A fixed scroll indicator sits at bottom left, pointer-events none, fading in
over 500 milliseconds after entry and fading out when the footer arrives. It
shows the word SCROLL with a thin vertical line beneath it. Its line animation
is scripted and not recorded; a slow 1600-millisecond scaleY loop with
sine.inOut is an acceptable restrained equivalent, disabled under
reduced-motion.

## Hero

The hero is a full-viewport stage: a WebGL canvas (five canvas elements exist
in the document across hero and detail panels) rendering a slow, abstract
three-dimensional composition behind the motto. The original uses a
three.js-class renderer with GSAP-era tweening; the exact geometry, materials,
and camera path were not recorded and must not be guessed as fact. Build an
equivalent impression: a dark plum-black field with a slowly rotating cluster
of soft-edged geometric solids in paper white and muted lilac, gentle pointer
parallax of at most 12 pixels of camera offset, and no text inside the canvas.
Frame rate must degrade gracefully: pause rendering when the hero is off
screen or the tab is hidden, and cap pixel ratio at 2.

Over the canvas, the motto is set in three stacked lines of display sans at
about 10.6667vw: "CHERISH", "EVERY", "ENCOUNTER." with the period included.
Beneath it, a smaller line reads "PRODUCT DESIGNER" and the studio wordmark
"ATELIER UNDICI" appears as the hero eyebrow. Text colour is paper white over
the dark stage. The motto lines are split for staggered entrance as described
in the loading section; after entry they stay static except for a subtle
scroll-linked upward drift of 60 pixels across the first viewport of scroll,
scrubbed, which is an equivalent behaviour rather than a recorded value.

## About

The about section sits on the paper background. An eyebrow reads "ABOUT
UNDICI". The motto repeats as a heading, "CHERISH EVERY ENCOUNTER.", followed
by three English paragraphs explaining the name, written for this rebuild:
the studio takes the number eleven from a tea-ceremony proverb about a
once-in-a-lifetime meeting; the name is a reminder to meet every person and
every commission with full sincerity, and to answer with one's own judgement
and taste; the two strokes of the eleven are folded into the letterforms of
the wordmark, and the founder, who loves team sport, wanted the studio to
feel like a team of eleven. Set the first paragraph in the Mincho-style serif
replacement at 1.4286vw with line-height 1.9, and follow with the same text
in smaller uppercase sans as a translation block, mirroring the bilingual
rhythm of the original without using any non-English copy. A wide placeholder
image of the studio interior spans the section width below the text.

Reveal behaviour: paragraphs and the image fade and rise 32 pixels over 800
milliseconds with power2.out when they enter the viewport, staggered 100
milliseconds. These reveal values are scripted in the original and were not
captured as rendered events; they are stated here as the rebuild standard,
consistent with the easing census of the bundle, in which power2.out is the
most frequent scripted easing, followed by power2.inOut and power4.inOut,
with expo.out and expo.inOut used for hero-scale moves.

## Profile

An eyebrow reads "PROFILE". The designer's name is set huge in two lines,
"SORA" and "AOYAMA", with "PRODUCT DESIGNER" beneath. A portrait placeholder
box sits beside the name. The biography paragraph reads, in fictional form:
born in 1976 in a coastal prefecture of the fictional country of Valdoria;
trained as a craftsman building concept vehicles for an automotive parts
maker; moved into design in 2006 at a regional design office; became a
director there in 2017; founded Atelier Undici in 2019. Keep the two-block
bilingual rhythm: serif paragraph first, uppercase sans translation second.

Below the biography is a career timeline, newest first. Each row has a year
in muted lilac, a project or milestone title in ink, and a small circular
icon disc 1.25vw across with a 1-pixel ink border and white background whose
inner image fades over 500 milliseconds on hover. Rows, all fictional: 2022
— Halo Grill tabletop cooker, Pebble car-care coating, Cirro waterless pot,
and the Cirro remote-control series; 2021 — Sylva flower vase; 2020 — White Cube House private residence and the Northhaven play structures; 2019 — private
jet seat named Ronin and the founding of the studio; 2015 to 2016 — part-time
lecturer at a design university; 2012 — recycled tableware project; 2010 —
Together Glass; 2009 — selected for an international design exhibition; 2008
— Floating Flower Vase and Measure Salt; 2007 — Shell tableware series and a
special award at a regional product competition; 2002 and 2000 — silver
medals at an international design competition. Award rows may carry small
badge placeholders; label each badge box with the award it represents rather
than drawing a real logo.

## Selected works index

An eyebrow reads "SELECTED WORKS". Seventeen projects are listed, each row a
full-width link containing a small year at the left and the project title in
display sans at 11.9048vw, ink coloured, resting at opacity 0.15. On hover or
keyboard focus the title transitions to full opacity over 500 milliseconds
with the default ease; this 500-millisecond opacity transition is measured
from the stylesheet. Titles never wrap; long titles are clipped by the
viewport edge exactly as a poster would be, with overflow hidden on the page.

The seventeen fictional projects, newest first: 2024 Float Seat, a tatami
inspired chair; 2022 Halo Grill S and Halo Grill, electric tabletop grills;
2022 Pebble, car-care branding; 2022 Cirro, waterless pot; 2022 Cirro Remote
Series; 2021 Sylva, flower vase; 2020 White Cube House, private residence; 2020
Northhaven Play Structures; 2019 Ronin, private jet seat; 2012 Half-Glaze,
recycled tableware; 2011 Corner Bottle Shop, branding; 2010 Together Glass;
2008 Measure Salt; 2008 Floating Flower Vase; 2007 Shell, tableware. That is
sixteen named rows plus the second grill variant counted separately, making
seventeen entries in total; keep both grill rows.

Each row carries a hover image. On pointer move over the index, a floating
preview image follows the cursor with eased lag and swaps to the hovered
project's image; the custom cursor label reads VIEW. The follow mechanics are
scripted and their exact lag values were not recorded; implement lerp factor
0.12 per frame for position, scale from 0.92 to 1.0 over 400 milliseconds with
power3.out on row enter, and fade out over 250 milliseconds on leaving the
index. On touch devices there is no hover image; rows show a small static
thumbnail at the right instead. Clicking a row opens that project's detail
panel.

## Project detail panels

Every project has a full-screen fixed panel layered above the page. The left
rail is 14.2857vw wide with the paper background, transitioning its
background colour over 250 milliseconds when the panel theme changes between
projects. Inside the rail: a BACK control at top 1.6667vw, left 1.6667vw; a
vertical info column 5.9524vw wide centred in the rail; and a data block at
bottom left showing year, client, and category. BACK, info, and data each
fade over 250 milliseconds during panel changes. The pager sits at left 92vw,
bottom 1.6667vw, in difference blend mode, showing the current image index
and total in the form "01 / 12", with PREV and NEXT controls; pager items
rest at opacity 0.3 and transition opacity over 250 milliseconds, rising to
full opacity on hover.

The panel body shows the project title at display size, then labelled rows:
CLIENT, CATEGORY, and DESCRIPTION. Client and category values are fictional,
for example client "Realform Living" and category "FURNITURE" for Float Seat;
client "Halo Kitchen" and category "ELECTRIC GRILL" for the grills; client
"Northhaven City" and category "PLAY EQUIPMENT" for the play structures;
category values across the set include FURNITURE, ELECTRIC GRILL, CAR
COATING, WATERLESS POT, REMOTE CONTROL, FLOWER VASE, ARCHITECTURE, PLAY
EQUIPMENT, SEAT, TABLEWARE, BRANDING, GLASS, and WOOD. Descriptions are two
blocks, serif first and uppercase sans second, each two to four sentences
describing the design idea in plain English: for Float Seat, a wide seat
surface that appears to float, woven paper tatami-style matting, craftsman
sewing, cast metal and ironwork from two regional workshops; for the grills,
a thin plate on two detachable stands that stores compactly yet feels like
one object in use; and similarly concrete, material-led copy for every
project. Write all seventeen descriptions; none may reuse a real product
name, client, or place.

The gallery is a horizontal strip of large images with edge fades at top and
bottom of the image column. Images transition filter over 750 milliseconds,
measured from the stylesheet, used when the active image changes saturation
or brightness. PREV and NEXT step through images; a SCROLL hint appears on
the first image. At the end of the gallery, a next-project teaser shows the
word NEXT above the following project's title at 9.5238vw resting at opacity
0.15, transitioning to full opacity over 500 milliseconds on hover, and
clicking it swaps the panel content to that project, cycling from the last
project back to Float Seat. Panel open and close choreography is scripted
and was not captured as rendered events; implement the rail sliding in from
the left over 700 milliseconds with power4.inOut, images crossfading over 500
milliseconds, and title lines rising with expo.out over 800 milliseconds
staggered 90 milliseconds. Escape key and BACK both close the panel and
restore scroll position in the index.

## Footer and contact

The footer repeats the motto small, then three labelled rows: MAIL with the
address hello@undici-studio.example inside the row, PHONE with the text
"number available on request", and ADDRESS with the fictional studio address
written as "Atelier Undici, Design Lab 4, seventh floor, Northhaven Design
Centre, 3-18-1 Lantern District, Northhaven, Valdoria" — a fictional place
string with no real postcode. A GOOGLE MAP style link is replaced by a link
labelled "VIEW MAP" pointing to https://maps.undici-studio.example/studio
placed mid-row. Social links FB and IN repeat at the right. The copyright
line reads "©2020 Atelier Undici Co., Ltd." Footer entrance uses the same
800-millisecond power2.out rise as other sections.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger ms | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Page load | Loading mark, opacity | 0.25 → 1, alternating | 250 / 0 / none, infinite alternate | linear | CDP rendered and CSS measured |
| Enter gate | Loading veil, opacity | 1 → 0, then removed | 600 / 0 / none | power2.out | Not recorded; rebuild standard |
| Enter gate | Motto lines, translateY and opacity | 40px, 0 → 0, 1 | 900 / 0 / 120 per line | expo.out | Not recorded; rebuild standard |
| Enter gate | Header clusters, opacity | 0 → 1 | 500 / 0 / none | default ease | CSS measured |
| Hover / active | Navigation item, colour | white → ink tint | 500 / 0 / none | default ease | CSS measured |
| Scroll | Scroll indicator, opacity | 0 → 1, out at footer | 500 / 0 / none | default ease | CSS measured |
| Section enter | Paragraphs and images, translateY and opacity | 32px, 0 → 0, 1 | 800 / 0 / 100 | power2.out | JS easing census; duration not recorded |
| Hover | Timeline icon image, opacity | 0 → 1 | 500 / 0 / none | default ease | CSS measured |
| Hover / focus | Work title, opacity | 0.15 → 1 | 500 / 0 / none | default ease | CSS measured |
| Pointer move | Hover preview image, position | lagged follow, lerp 0.12 per frame | continuous | power3.out on enter | Not recorded; rebuild standard |
| Row click | Detail rail, translateX | -100% → 0 | 700 / 0 / none | power4.inOut | JS easing census; duration not recorded |
| Panel change | Detail rail, background-color | previous paper tone → next | 250 / 0 / none | default ease | CSS measured |
| Panel change | BACK, info, data blocks, opacity | 0 → 1 | 250 / 0 / none | default ease | CSS measured |
| Hover | Pager items, opacity | 0.3 → 1 | 250 / 0 / none | default ease | CSS measured |
| Gallery step | Gallery image, filter | desaturated → full colour | 750 / 0 / none | default ease | CSS measured |
| Hover | Next-project title, opacity | 0.15 → 1 | 500 / 0 / none | default ease | CSS measured |
| Panel open | Detail title lines, translateY and opacity | 48px, 0 → 0, 1 | 800 / 0 / 90 | expo.out | JS easing census; duration not recorded |

Scripted easing census from the bundle, for any additional tween you need:
power2.out is most frequent, then power2.inOut and power4.inOut, then
expo.out, expo.inOut, power3.inOut, power1.inOut, quad.inOut, and
linear.in once. Recorded scripted delays in the bundle include 50, 100, 150,
and 1000 milliseconds in isolated tweens; stagger helpers exist for grouped
elements. No spring or stiffness parameters exist anywhere in the code; do
not add spring physics.

## Responsive

One breakpoint governs the stylesheet: max-width 750 pixels, with several
hundred rules inside it. Below it, the vw system rescales against the smaller
viewport and type grows relative to the screen: work titles approach the full
width and may clip, navigation compresses to the essential items, the loading
mark moves to bottom 6.6667vw and right 6.5476vw at 7.4667vw by 12.1333vw,
the detail rail becomes a top bar with BACK and pager still reachable, and
gallery images stack vertically with native scroll. Rendered capture at 390
by 844 pixels showed no horizontal overflow and a body scroll height of zero
behind the enter gate, because the gate locks scroll until entry; preserve
that lock on mobile too. Hover-only behaviours (preview image, custom cursor)
are disabled on touch; every row and control must work by tap, with tap
targets at least 44 pixels tall even where the vw system would make them
smaller.

## What does not exist

No video anywhere on the page; the served code contains no video element or
media file reference. No prices, shop, cart, or checkout. No blog, news list,
or article pages. No contact form; contact is mail and address rows only. No
language switcher in the interface, despite the bilingual copy rhythm. No
search, no filters or category tabs on the works index, no pagination. No
testimonials, client logo wall, statistics counters, or awards marquee;
awards live inside timeline rows and project panels only. No cookie banner
was recorded. No reduced-motion stylesheet block exists in the original; the
fallback in the Rules is a rebuild requirement. One additional project
exists in the source only as commented-out markup and is not part of the
seventeen; do not add an eighteenth row.

## Build

Build with semantic HTML, one stylesheet using the vw system and the single
750-pixel breakpoint, and vanilla JavaScript plus GSAP for scripted tweens; a
free alternative is the Web Animations API with equivalent cubic-bezier
approximations of the named easings, and three.js or a plain 2D canvas with
layered gradients for the hero stage. Structure the document as loading veil,
fixed header, hero, about, profile, works index, footer, then seventeen
detail panels generated from one data array so titles, years, clients,
categories, descriptions, and gallery counts stay consistent between index,
timeline, and panels. Keep total script weight modest; the original bundle is
about 1.1 megabytes including the 3D library, and the rebuild should stay
well under that by lazy-loading the canvas code after first paint. All images
are placeholder boxes with descriptive captions and fixed aspect ratios so
layout never shifts. The page must work with JavaScript disabled up to the
enter gate: show the motto and a plain list of sections, and never trap the
reader behind the veil.

## Verify

Check that the loading mark pulses at 250 milliseconds linear and that ENTER
removes the veil and unlocks scroll. Confirm header clusters fade over 500
milliseconds and invert over both dark and light sections. Hover every work
title and confirm opacity moves from 0.15 to 1 over 500 milliseconds, the
preview image follows with lag, and keyboard focus produces the same state.
Open each of the seventeen panels, step the gallery with PREV and NEXT,
confirm the pager count, the 750-millisecond filter transition, the
250-millisecond rail and pager fades, and that NEXT cycles from the last
project back to the first. Resize to 390 by 844 and confirm no horizontal
overflow, tap targets of at least 44 pixels, and a reachable BACK control.
Enable reduced-motion and confirm the pulse, canvas drift, and entrance
tweens stop while all content remains visible. Finally, search the built
files for any real brand, person, client, or place name from the source site
and confirm zero matches outside the source URL in this prompt header.

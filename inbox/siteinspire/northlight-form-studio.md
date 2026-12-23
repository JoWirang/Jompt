---
title: Northlight & Form — Human-Centred Design Studio
sourceUrl: https://www.designit.com/
siteType: Agency & Studio
author: tole
tags: agency, studio, portfolio, editorial, case-studies
---

# Northlight & Form — Human-Centred Design Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding, from
this specification alone, the homepage of a large international design studio.
Work in a single self-contained page (semantic HTML, one stylesheet, one
script; a small animation library is allowed but not required). Everything
named here is fictional: the studio, its clients, its people, its cities list
is generic, and every paragraph of copy below is invented for the rebuild.
Media are labelled placeholder boxes, never real photography or video files.

## Goal

Recreate the feeling of a confident, editorial, black-on-white studio homepage:
a slim fixed-feeling header with a wordmark and a row of plain text links; an
oversized character-revealed headline interleaved with a mosaic of case-study
tiles; a long manifesto paragraph whose words light up as you scroll; a
services banner; two large principle statements; a twelve-column work grid
with mixed landscape and portrait tiles; a stories list; a three-way contact
call-to-action; and a heavy black footer listing studio cities. Motion is
quiet and precise: character rises, gentle 150px content reveals, image zoom
on hover, and animated link underlines. Nothing bounces, nothing spins,
nothing pulses.

## Rules

- Fictional brand only: "Northlight & Form". No real company, client, product,
  or person names anywhere. Emails and links use `.example` domains only
  (for example `hello@northlightform.example`).
- Measured colours only, at most the seven hex values in §1. Do not invent
  accent colours; the page is essentially monochrome with grey placeholders.
- Type is described by character, not by proprietary font name: a neutral
  grotesque sans with tight, confident headlines.
- Every image or video is a labelled placeholder box (grey fill, centred
  caption such as "Placeholder — airport terminal case film, 16:9").
- No cookie banner, consent bar, newsletter pop-up, chat widget, or loader
  screen is built, even as decoration.
- Honour `prefers-reduced-motion`: reveals become instant, zooms are removed.
- All interactive elements are keyboard reachable with a visible focus ring;
  hover effects have focus equivalents.
- Durations and easings in §8A are measured values; use them as written and
  do not substitute rounder numbers. Anything marked "not recorded" must be
  built in the simplest static way rather than given invented timing.

# Replica Specification

## §1 Palette and type

Palette (measured, homepage stylesheet only):

- Ink black `#000000` — headlines, body text, footer background, hover fills.
- Paper white `#ffffff` — page background, footer text, text on black.
- Placeholder grey `#e3e4e5` — media placeholder fill behind every tile.
- Mid grey `#999999` — secondary labels, hover state of quiet footer links.
- Light grey `#bbbbbb` — placeholder text, hairlines, disabled-looking meta.
- Soft black `#333333` — long-form paragraph text where pure black is harsh.
- Deep blue `#003399` — a rare measured link accent; use at most once or
  twice (for example a single inline text link), never as a theme colour.

That is the whole palette. Case tiles get their colour from their placeholder
labels and from black/white overlays, not from invented brand tints. If a tile
needs visual variety, vary the grey value between the measured greys above
and vary the label, not the hue.

Type character: a humanist-leaning grotesque sans-serif, regular and bold
weights only, no italics in headlines, tight line-height on display sizes,
generous size contrast between display and body. Measured scale (px, stepping
up at the breakpoints in the Responsive section):

- Display / H1: 56 → 72 → 80 → 140 → 200, line-height 1.0. The hero uses the
  largest steps; a smaller display variant runs 56 → 72 → 80 → 120 → 140.
- H2: 32 → 40 → 56, line-height about 1.1.
- H3: 28 → 32 → 36, line-height 1.25.
- Body: 18 → 20, line-height 1.3.
- Call-to-action link text: 22, bold.
- Footer and meta text: 18 → 20.
- Full-screen menu items (small screens): `max(56px, 12vw)`, effectively a
  poster-sized list.

Letter-spacing stays at normal; the confidence comes from size and weight,
not tracking. Headlines are sentence case, left aligned, ragged right, and
frequently broken across lines by hand so each line is a short phrase.

Layout skeleton: a twelve-column grid with 16px gutters on each side of every
column (32px total between tile edges), page padding 16px on small screens
rising to 32px, content blocks with 60px top padding rising to 80px then
100px at wider breakpoints. Corners are square everywhere except genuinely
circular elements (a round "back to top" badge and small filter dots), which
use a 100% radius. No drop shadows on cards; separation comes from whitespace
and the grey placeholder fill.

## §2 Header

A slim bar, 90px tall, white background, sitting at the top with a high
stacking order. Left: the wordmark "Northlight & Form" set bold as plain
text, roughly 70px wide on small screens, 88px then 106px as width grows
(24px, 30px, then 36px tall). Right on wide screens: a single row of plain
text links — Work, Services, Principles, Sustainability, Industries, About,
Stories, Careers, Contact — at body size, black, no pills, no buttons, no
dividers. Each link carries the animated underline described in §8A: a 1px
black line that sweeps in from the left on hover/focus and sweeps out to the
right on leave, 350ms.

On narrow screens the link row is replaced by a two-line burger at the right:
two black bars, each 2px tall, inside a 24px-wide, 8px-tall box. Tapping it
opens a full-screen white menu whose items are poster-sized
(`max(56px, 12vw)`), stacked, left aligned, scrollable, with 16px side
padding (32px on wider small screens). The burger bars rotate into an X:
first bar `rotate(135deg) translate(2px,-1px)`, last bar
`rotate(45deg) translate(-3px,-2px)`, each over 300ms. The menu open/close
panel animation itself is not recorded; make it appear without invented
timing beyond the bar rotation, and trap focus while it is open. A "Skip to
content" link is the first focusable element, visually hidden until focused.

## §3 Hero — character headline and case mosaic

The hero is not a banner image. It is a huge headline whose individual
characters rise into place, woven around the first case-study tiles so type
and work share the first screen. Headline copy (fictional): "We design the
change we want to see in the world." Set at the top display steps, black on
white, broken into short lines. Each character starts translated down by
half its own height (`yPercent: 50`) and transparent, then rises to rest
over 750ms with a cubic ease-out, staggered 10ms per character, transform
origin at the centre bottom; opacity completes faster, over 500ms with the
same 10ms stagger and cubic ease-out. Words must not break across lines
mid-word; wrap characters in inline-block spans inside word wrappers.

Immediately around and below the headline sits a mosaic of five case tiles
in the twelve-column grid (see §6 for the grid patterns). Each tile is a
link containing a grey placeholder media box (labelled, for example
"Placeholder — harbour ferry network, brand film"), a bold client-style
title (fictional: "Harbourlink Ferries", "Meridian Payments", "Northbeam
Health", "Civic Airports Group", "Alto Devices"), and a one-line description
in body text ("Creating a calmer crossing for two million passengers a
year."). Tiles have no border, no radius, no shadow; the media box sits on
the `#e3e4e5` placeholder fill. On hover the media scales to 1.025 (see §8A)
and the tile raises its stacking order so the zoomed edge overlaps its
neighbours cleanly. Some tiles are landscape, some portrait; the portrait
variant of a tile is swapped in by breakpoint, not by cropping one box.

A small bold slide-counter button ("1 / 6" style, showing current over total)
sits at the edge of the hero media and advances the featured case when
activated; its slide-change timing is not recorded, so swap cases without
invented animation beyond the measured media settle in §8A. Above the
mosaic, a single announcement line links to a services story:
"Northlight & Form expands its marketing and experience practice →" set as a
quiet underlined link. Keep it one line on desktop, wrapping on mobile.

## §4 Manifesto — scroll-lit paragraph

Below the hero, a long paragraph at H3-to-H2 size whose words begin in light
grey and turn black one by one as the paragraph scrolls through the
viewport, like a reading progress effect. Fictional copy: "Together with our
partners, we blend a humanity-centred approach with the latest technology to
answer the challenges of a fast-changing world, and to foster connections:
within organisations, between brands and people, and between humanity and
technology." Each word is its own span. The exact per-word timing of the
scroll-linked colour change is not recorded; implement it as scroll-position
driven (progress through the section maps to the fraction of words lit), with
no time-based duration, and with reduced-motion users seeing the paragraph
fully black immediately. Follow it with two short supporting blocks: a bold
statement ("Rethink what marketing can achieve. One partner, connected
expertise across strategy, creativity, AI, technology and operations.") with
an arrow link "Explore our marketing and experience services →", and a
paragraph about solving complex problems across innovation, experiences, and
brand and marketing, ending with an inline link "Check out our services
here" — this inline link is the one place the measured deep blue `#003399`
may appear.

## §5 Principles — two oversized statements

Two stacked principle blocks, each led by a character-revealed oversized
heading in the same style as the hero (750ms rise, 10ms stagger): "Careful
by design" and "Different by design". Under the first, a body paragraph
(fictional): "Care is our guiding principle. It names our responsibility not
to expose people or the planet to additional risk through our actions. At
every stage of a project — from definition to launch — we use a framework to
evaluate, reassess, and mitigate potential negative effects." plus the arrow
link "Explore how careful design can help you →". Under the second, a
paragraph about embedding diversity, equity and inclusion practices inside
client organisations, equipping employees, managers and leaders, with the
link "Here's our approach to inclusion →". Headings here may be letter-spaced
display text with wide gaps between characters at large sizes; keep the
words readable and the accessible name the plain phrase. Each block enters
with the standard 150px upward reveal (§8A) if it is not already using the
character reveal; do not stack both on the same element.

## §6 Work highlights — twelve-column case grid

A section headed "Work highlights" (character reveal), followed by a grid of
six case tiles and a "Show more work →" arrow link. The grid is twelve
columns; tiles span 6 or 3 columns in a repeating editorial rhythm: two
half-width tiles, then a half plus two quarters, then quarters and halves
offset so portrait tiles (3 columns, taller) punctuate landscape ones
(6 columns, wider). One tile in each group spans two rows and shows its
portrait media variant. Tile anatomy matches §3: grey placeholder media,
bold fictional client name, one-line outcome. Fictional set: "Harbourlink
Ferries — From saving to sailing, with confidence", "Meridian Payments —
Reimagining how people move money", "Northbeam Health — Diagnostics people
actually finish", "Civic Airports Group — A calmer terminal, end to end",
"Alto Devices — Reach for a fast-scrolling generation", "Fernway Logistics —
Empowering freight at scale". Hover zoom and stacking behaviour match §3.
Tiles reveal on scroll with the 150px upward reveal, staggered by group
where they enter together; the stagger interval for grouped reveals is not
recorded, so use a small fixed offset and document it in code, or reveal
them simultaneously — do not claim a measured value.

## §7 Stories and calls to action

"Stories" section (character-reveal heading): a list of six article rows,
each with a small grey placeholder thumbnail, a bold H3 headline (fictional:
"The four laws of emotional clarity in multichannel journeys", "Five things
experience leaders must remember about personalisation", "I let an AI plan
my week. Here's what it taught me about trust", "Why trust must be built
into every AI system", "What a city taught us about wayfinding", "The power
of lifestyle choices in shaping a sustainable future"), and a quiet meta line
(category and reading time) in `#999999`. Rows are separated by whitespace,
not rules. Thumbnail media zooms on row hover like the case tiles. A "Show
more stories →" arrow link closes the section. Feature-style story buttons,
where present, invert on hover: black background, white text, over 300ms.

Then a three-column call-to-action band on white: "Got a project?" with
"Let's talk →", "Got talent?" with "Join us →", "Got time?" with
"Subscribe →". Headings at H3, links bold with the animated underline.
Contact details, if shown, use `.example` addresses only.

## §8 Footer — black studio index

The footer is a solid black block, white text, 50px top padding (80px on
wide screens), 32px bottom padding, overflow hidden. Top row: the wordmark
again in white, and a circular "Up ↑" back-to-top control whose label rolls
upward on hover: the text column translates up by 100% over 750ms with a
strong ease-out `cubic-bezier(.23,1,.32,1)`, revealing a duplicate label
beneath; inner spans settle over 300ms. Below, a "Studios" index: fictional
city names in a multi-column list (Bergen, Copenhagen is a real city name and
fine as a generic place, but keep the list generic: Oslo, Madrid, London,
Munich, Seattle, Sydney, Melbourne, Tel Aviv, Bengaluru, New York) — plain
text links, white, with the same rolling-text hover on social links: label
slides in from `translate(-100%)` to rest over 750ms with the same
`cubic-bezier(.23,1,.32,1)` easing. Bottom row: small legal links (Cookie
Policy, Privacy Notice, CSR, Report an Incident — as text links to
`.example` destinations, with no banner built), and a quiet line "a
northlightform.example company". Footer links that are quiet by default turn
`#999999` on hover. Nothing in the footer has a border or radius except the
circular up badge (100% radius).

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. "Not recorded" means no honest measurement exists; do
not invent a duration for those rows.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Hero and section headings, on load / scroll into view | Each character rises from `yPercent: 50`, origin centre bottom, to rest | 750ms, stagger 10ms per character | cubic ease-out | script literal |
| 2 | Same characters, opacity | Fades from transparent to opaque | 500ms, stagger 10ms | cubic ease-out | script literal |
| 3 | Content blocks marked for reveal, on scroll into view | Rise from 150px below rest to rest | 1000ms (vertical reveal default) | quint ease-out | script literal |
| 4 | Same blocks, opacity | Fades in over the first half of the rise | 500ms | sine ease-out | script literal |
| 5 | Plain fade reveals | Opacity only | 350ms (default) | quad ease-in | script literal |
| 6 | Case/story media, hover | Media scales to 1.025; tile stacking rises | 400ms in, 600ms back | `cubic-bezier(.25,.46,.45,.94)` | measured CSS |
| 7 | Lazy-loaded media settling in | From slightly scaled/offset to rest, origin centre bottom; opacity fades | transform 1000ms; opacity 500ms | `cubic-bezier(.25,.46,.45,.94)`; `cubic-bezier(.55,.085,.68,.53)` | measured CSS |
| 8 | Lazy media without zoom | Opacity fade only | 300ms | `cubic-bezier(.25,.46,.45,.94)` | measured CSS |
| 9 | Text links, hover/focus | 1px underline sweeps in from left, out to right on leave | 350ms | power2 ease-in-out | script literal |
| 10 | Large arrow links, hover/focus | 0.07em underline sweeps in/out the same way | 350ms | power2 ease-in-out | script literal |
| 11 | Burger bars, menu toggle | Bars rotate into an X (135deg / 45deg with small translations) | 300ms | default (not recorded) | measured CSS |
| 12 | Footer "Up" label, hover | Label column rolls up 100%, duplicate revealed | 750ms; inner spans 300ms | `cubic-bezier(.23,1,.32,1)` | measured CSS |
| 13 | Footer social labels, hover | Label slides from `translate(-100%)` to rest | 750ms; inner spans 300ms | `cubic-bezier(.23,1,.32,1)` | measured CSS |
| 14 | Call-to-action and feature buttons, hover | Colour/background/border/fill transition; feature button inverts to black bg, white text | 300ms | default (not recorded) | measured CSS |
| 15 | Video-style play button, hover | Button scales to 0.9 while its glyph scales to 1.1 | 300ms | default (not recorded) | measured CSS |
| 16 | Form inputs (if built), focus | Border colour transition; floating label transform | 300ms; label 150ms | default (not recorded) | measured CSS |
| 17 | Checkbox tick, hover/checked | Tick opacity to 0.15 on hover, full when checked | 150ms | linear | measured CSS |
| 18 | Manifesto words, scroll | Words turn from light grey to black in reading order, scroll-position driven | not recorded (scroll-linked, no time duration) | n/a | observed structure |
| 19 | Full-screen menu panel open/close | Panel appears; only burger rotation is measured | not recorded | not recorded | — |
| 20 | Page-load intro / loader | None built | not recorded | not recorded | — |

Rendered-evidence note: a headless capture at 1440×900 and 390×844, scrolling
the full page and hovering interactive elements, corroborated rows 6–8 and 14
directly — lazy media settling with 1000ms transform and 500ms opacity,
plain lazy fades at 300ms, and 300ms colour/background transitions on tiles
and buttons, all with the easings in the table. The script-driven character
and block reveals (rows 1–5, 9–10) did not surface as CSS transitions in that
capture, so those rows rest on measured script literals, as labelled. No
keyframe animation was observed in either viewport.

There are no CSS keyframe animations in the measured stylesheet at all: every
motion above is a transition or a script-driven tween. Do not add looping,
pulsing, marquee, or parallax effects; none were measured. Scroll behaviour
is native; no smooth-scroll hijacking is specified.

## Responsive

Measured breakpoints (min-width): 440px, 600px, 750px, 980px, 1200px,
1420px, 1800px, and 1984px, with hover-only rules gated behind
`(hover: hover)`. Behaviour by range:

- Below 750px: single-column flow; case tiles stack full width; page padding
  16px; display type at its smallest steps (56px hero); burger menu instead
  of the link row; footer city list in two columns; CTA band stacks.
- 750px–1199px: tiles take half and quarter spans in the twelve-column grid;
  portrait media variants appear on quarter tiles; body text steps up;
  content-block top padding 80px; menu items still poster-sized if the burger
  is present.
- 1200px and up: full link row in the header (burger hidden), page padding
  32px, content-block top padding 100px, display type at 140px and beyond,
  footer top padding 80px.
- 1420px / 1800px / 1984px: only type and spacing step up further (hero
  toward 200px); the grid rhythm does not change. Cap line lengths for body
  copy so paragraphs stay readable on very wide screens.
- Hover zoom, underline sweeps, and footer label rolls apply only where
  `(hover: hover)` matches; touch devices get the same links without the
  hover choreography, and tiles must not depend on hover to reveal text.

Verify at 390×844 and 1440×900 at minimum: no horizontal scroll, hero
characters never overlap tile captions, portrait/landscape media swap does
not leave empty grey boxes, and the footer city list does not collide with
the up badge.

## What does not exist

- No cookie or consent banner, bar, modal, or preferences panel.
- No loader, preloader percentage, or intro gate that must be clicked.
- No marquee, ticker, or auto-playing hero video wall; media placeholders
  are static boxes with labels. The only slideshow affordance is the hero
  slide counter described in §3.
- No pricing tables, product cards, cart, checkout, or account/login UI.
- No search overlay, filter bar, or tag cloud on the homepage (filter-dot
  styles exist in the measured stylesheet but no homepage filter UI is
  specified; do not invent one).
- No chat widget, back-to-top floating button (the footer up badge is the
  only one), toast, or newsletter pop-up.
- No gradients, glassmorphism, drop shadows, rounded cards, or coloured
  section backgrounds: white sections, one black footer, grey placeholders.
- No real client logos, photography, or brand names; every tile is fictional
  and labelled as a placeholder.

## Build

Build one page: header, hero with character-split headline and five-tile
mosaic, manifesto, services/principles blocks, work grid, stories, CTA band,
black footer. Implement reveals with an intersection observer (threshold
high for character headings so the full line is visible before it plays;
standard threshold for 150px block reveals), character splitting that
preserves accessible names via `aria-label` on the heading and
`aria-hidden` on the split spans, and the underline sweep with background
size animation (1px line for text links, 0.07em for large arrow links,
background position flipping between enter and leave so the line sweeps
through rather than reversing). Media placeholders are aspect-ratio boxes
with the `#e3e4e5` fill and a centred label; zoom applies to an inner
element so the box itself never changes layout. Respect
`prefers-reduced-motion` globally. Keep all copy fictional and all links on
`.example` domains.

## Verify

- Palette audit: only the seven hex values in §1 appear in the stylesheet.
- Type audit: display, H2, H3, and body sizes match the measured steps at
  390px, 800px, 1280px, and 1600px widths.
- Motion audit: character rise 750ms/10ms stagger, block reveal 1000ms from
  150px, media zoom 1.025 at 400ms in / 600ms out, underline sweep 350ms,
  footer rolls 750ms — each checked against §8A; nothing marked "not
  recorded" has been given an invented duration.
- Interaction audit: every link reachable by keyboard with visible focus;
  burger menu opens, traps focus, closes on Escape, bars form an X; hover
  effects absent on touch widths without breaking layout.
- Content audit: no real brand, client, or person names; emails and links
  use `.example`; every media box is labelled as a placeholder; no cookie
  banner or pop-up exists in the DOM.
- Responsive audit: 390×844 and 1440×900 render without horizontal scroll,
  overlap, or empty media boxes; portrait variants show on quarter tiles at
  wide widths.
</content>

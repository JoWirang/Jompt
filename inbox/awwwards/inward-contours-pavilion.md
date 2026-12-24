---
title: Inward Contours — A Pavilion of Territorial Balance
sourceUrl: https://internalities.eu/
siteType: Landing Page
author: tole
tags: exhibition, architecture, contour-map, chapter-index, monospace
---

# Inward Contours — A Pavilion of Territorial Balance

## Role

You are a front-end developer building a single-page exhibition site for a
fictional architecture pavilion. The page is an immersive landing surface:
a pale grey field, a huge pink contour-line drawing that behaves like a
terrain map, a small monospace navigation system, and a numbered chapter
index that leads into six thematic rooms. Everything is quiet, precise and
cartographic — closer to a survey document than to a marketing page.

## Goal

Recreate the homepage only: fixed header with wordmark and tagline, the
full-viewport contour artwork with drag interaction, the six-chapter index
(00–05), a full-screen menu overlay, and a dense institutional footer with
contact, legal, language and resource columns plus a live clock. The result
must feel like a printed ledger that happens to move: monospace type, hairline
pink rules, generous empty grey, and motion that is slow, eased and
deliberate rather than bouncy.

## Rules

- Homepage only. Chapter pages, the map page and the about page are links,
  not screens to build.
- All brand names, people, institutions, places, dates and copy are
  fictional. Use the invented names given in this specification.
- Media are labelled placeholder boxes (for example
  `[Placeholder: contour artwork, pink line drawing on pale grey]`,
  `[Placeholder: sponsor logo]`). Never hotlink or invent real imagery.
- No cookie or consent banner of any kind.
- No e-commerce, no pricing, no forms, no search, no account UI.
- Colour comes only from the measured palette in §1. Do not add accent
  colours.
- Type is described by character only: a neutral grotesque sans for the
  wordmark and large headings, and a monospace for navigation, labels,
  chapter rows and footer text.
- Motion values come from the §8A Motion Table. Where the table says
  "not recorded", choose a tasteful equivalent and do not present it as
  measured fact.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Page background, pale warm grey: `#ebebeb`
- Primary ink, soft near-black: `#393939`
- Highlight, dusty contour pink: `#f2c1c1`
- Pure white, used sparingly for raised surfaces: `#ffffff`
- Muted grey for hover states: `#959595`
- Deeper grey for pressed states: `#757575`
- Hairline divider grey: `#e3e3e3`

The pink is the identity colour: the contour artwork is drawn almost
entirely in `#f2c1c1` line work, and hairline rules use the same pink at
roughly half opacity. Text sits in `#393939` on `#ebebeb` throughout; there
is no dark section on the homepage. Links rest in ink and shift toward the
muted greys on hover and press.

Typography by character:

- Wordmark and large display words: a plain, even-weight grotesque sans,
  tight letter-spacing, sentence case, no decorative terminals.
- Everything else — navigation, chapter index, labels, footer, clock — is a
  monospace face at small sizes: body text around 16px with a 140% line
  height, labels at 12–14px, and micro-labels down to 10px on narrow
  screens. Letter-spacing stays at 0; the monospace rhythm does the work.
- Numerals are tabular by nature of the monospace, which matters for the
  chapter numbers (00–05) and the running clock.

Layout system: a 12-column grid on desktop with 16px gutters and 16px side
padding; a 6-column version of the same grid below the breakpoint. The
single layout breakpoint sits at 880px. Content is left-aligned to the grid
with large empty columns — asymmetry and whitespace are part of the design,
not leftover space.

## §2 Header

A fixed header spans the top of the viewport on the pale grey background,
with no shadow and no visible bottom border at rest.

- Left: the fictional wordmark "Inward Contours" set large in the grotesque
  sans, occupying roughly half the grid width on desktop and the full width
  on mobile. It is a link back to the homepage.
- Beneath or beside it, a small monospace tagline in two short lines, for
  example: "Architectures for a Balanced Territory" and "National Pavilion —
  International Architecture Exhibition 2027". Keep the tagline at 14px on
  desktop, 10px on mobile, spanning about five to six columns.
- Right: a horizontal monospace menu with three items — "Project",
  "About", "Map" — at 16px, evenly spaced across the remaining columns.
- The header hides when the visitor scrolls down quickly and returns on
  scroll up (see §8A: 300ms transform, and the velocity threshold noted
  there). On the homepage itself the header stays largely present because
  the page is short.
- A custom cursor treatment exists: a small default-cursor element whose
  colour transitions over 500ms (see §8A). Keep it subtle — a small dot or
  ring in ink/pink — and never hide the native cursor without a visible
  replacement.

## §3 Hero — the contour field

The hero is the artwork itself. Below the header, a full-width, full-height
(100vh on desktop) canvas-like field carries a dense drawing of pink contour
lines: hundreds of thin, closed, topographic rings in `#f2c1c1` on the
`#ebebeb` ground, denser in some regions, opening into empty grey in others,
like a relief map of an unnamed territory. In the build this is
`[Placeholder: contour artwork, pink topographic line drawing on pale grey]`
rendered as inline SVG paths or a canvas drawing; the important qualities
are the thin single-weight line, the single pink colour, and the sense of a
surveyed landscape rather than a decorative pattern.

Behaviour and copy:

- A short instruction label in monospace, bracketed, sits over or under the
  field: "[Drag to begin]". The field is draggable: pressing and dragging
  pans the contour drawing slowly, with inertia, as if sliding a paper map
  across a table. Exact drag physics are not recorded; keep the movement
  heavy and damped, never snappy.
- The hero carries no headline over the artwork. The wordmark and tagline in
  the header do all the naming; the field stays wordless apart from the
  drag hint and the chapter index below.
- On load, an intro sequence plays: the artwork container expands from a
  partial width to full viewport width while the tagline words fade in with
  a stagger (see §8A intro rows). The page should feel like it is unfolding
  a map, not popping in.
- A blinking caret-like element may accompany the drag hint: a hard blink,
  opacity 0 for the first half of the cycle and 1 for the second, 500ms per
  half-cycle, alternating indefinitely (measured keyframes, §8A).

## §4 Chapter index (00–05)

Directly associated with the hero — visually a ledger table pinned to the
lower part of the first screen or immediately below it — is the chapter
index: six rows, each a link into a thematic room of the pavilion. The
fictional chapter titles are:

- 00 Balance
- 01 Materials
- 02 Energy
- 03 Labour
- 04 Residues
- 05 Emissions

Each row is monospace, 16px, with the two-digit number first, a small dot
separator, then the title. Rows are separated by hairline rules in pink at
half opacity or the divider grey. The whole row is the link target. On hover
the row's text colour transitions over 150ms (measured, §8A) toward the
muted grey, and the row may gain a faint pink wash; keep any wash extremely
light so the ledger feeling survives. The index block as a whole sits at
slightly reduced opacity at rest (around 0.8) and comes to full opacity when
engaged — a quiet focus effect. On mobile the six rows remain a single
column list and double as the primary navigation.

## §5 Gallery strip and media controls

Within or beneath the contour field there is a horizontal gallery of
exhibition views, presented as a draggable/swipeable strip rather than a
grid. Media are placeholders:
`[Placeholder: exhibition view, model room]`,
`[Placeholder: exhibition view, material samples]`, and so on, five items
in total. Controls are textual, bracketed and monospace, matching the drag
hint's voice:

- "[Play]" — starts an ambient video placeholder.
- "[Expand]" — opens the current view larger, as an overlay clone of the
  slide.
- "[Swipe]" — hint label on touch devices.
- "[Previous 1/5]" and "[Next 2/5]" — position-aware steppers; the counter
  updates with the active slide.

Slide changes are slow crossfades or slides at 1200ms (measured carousel
speed, §8A) with no arrows and no pagination dots — the bracketed text
controls replace conventional chrome. A thumbnail/navigation variant of the
strip may show several small views at once (up to seven) with tight 2–8px
gaps; selecting one moves the main view. Keep gaps at 16px for the main
strip. No autoplay with sound; "[Play]" is always a deliberate press.

## §6 Menu overlay

On mobile (and available on desktop via the same control), a burger control
labelled in monospace opens a full-screen menu. The overlay covers the
viewport in the pale grey (or ink, inverted, if you keep the measured
background/ink pair swapped), with generous 24px side padding and its own
scroll if content overflows. Contents, top to bottom:

- A small monospace title row, for example "Menu", with a close control
  whose label swaps between open/close wording.
- The three primary items: Project, About, Map.
- The six chapter rows (00 Balance … 05 Emissions) repeated in full, each
  with its dot separator.
- The overlay's background and text colours transition over 150ms when it
  opens (measured, §8A); the panel itself should fade/slide with the same
  calm easing family as the rest of the site. Exact panel travel distance
  is not recorded.

Menu items are large enough to tap comfortably (16px monospace with 20px
line height minimum, padded rows). The burger is a text-and-lines control,
not an icon font glyph.

## §7 Footer

The footer is a dense institutional block on the same pale grey, separated
from the hero by whitespace rather than a heavy rule. It uses the 12-column
grid and monospace text throughout, in four menu columns plus a meta row:

- Main column: Project, About, Map, and the six chapter links again in
  miniature.
- "Contact" column: an "Email" link (use a fictional address such as
  `hello@inward-contours.example`) and an "Instagram" link pointing to a
  `.example` placeholder URL.
- "Legal" column: Privacy Policy, Cookie Policy, Legal Notice — plain text
  links, no banner attached.
- "Languages" column: "Español" and "English" as text links with small
  flag placeholders (`[Placeholder: flag]`, 18×12px), the active language
  marked.
- "Resources" column: "Press dossier" link.
- A live clock block showing the current time as `00:00:00h` counting in
  real time, with a place label under it (fictional, for example
  "Territory — Pavilion Hall"), right-aligned around columns 11–12 on
  desktop.
- Two rows of institutional logos as placeholders:
  `[Placeholder: organiser logo]` repeated for the organising bodies, then
  `[Placeholder: sponsor logo]` for sponsors, greyscale and modest in size.
- A closing line: "All rights reserved. © Inward Contours 2027".

Footer links share the 150ms colour transition. The footer is the longest
text block on the page; keep it orderly, left-aligned, and quiet.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. "Not recorded" means the value was not observed; do
not invent a number for it.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Any link, hover/focus | Text colour shift toward muted grey | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, both viewports (the dominant transition) |
| 2 | Header, fast scroll down / scroll up | Slides up out of view / returns | 300ms | cubic-bezier(0.4, 0, 0.2, 1) rendered; script literal pairs the same 300ms with a power2-out ease and a scroll-velocity threshold around 300 | Rendered capture (header transform) + script literal |
| 3 | Custom cursor element | Colour transition | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, both viewports |
| 4 | Menu overlay container, open | Background-colour and colour transition | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile |
| 5 | Chapter index rows, hover | Colour shift (dot, number, title together) | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile |
| 6 | Intro: artwork container on load | Expands from partial width to 100vw while content settles | 2000ms | Custom curve, slow start, long settle (control points roughly 0.16/0.18, 0.33/0.65, 0.65/1.03 — a gentle overshoot at the end) | Script literal |
| 7 | Intro: tagline words | Words fade in one after another | 10ms each, stagger spread over 1000ms total | Linear stagger | Script literal |
| 8 | Intro: supporting elements | Fade/slide to rest position | 2000ms slide, then 300–600ms fades | Power2-out | Script literal |
| 9 | Wordmark colour change (theme swap) | Fill/colour crossfade | 200ms | Same custom curve as row 6 | Script literal |
| 10 | Gallery strip, slide change | Crossfade or slide between views | 1200ms | Not recorded | Script literal (carousel speed) |
| 11 | Page scrolling | Smoothed, damped scroll | 1800ms smoothing duration, lerp 0.1 | Exponential damping | Script literal |
| 12 | Blink element by the drag hint | Hard blink: opacity 0 for 0–49%, opacity 1 for 50–100% | 500ms per half-cycle, infinite alternate | Step (no interpolation) | Measured stylesheet keyframes |
| 13 | Generic fades (overlays, captions) | Opacity transition | 800ms | Ease | Measured stylesheet |
| 14 | Generic transforms (panels, cards) | Transform transition | 400ms | Ease-in-out | Measured stylesheet |
| 15 | Small UI state changes | All-property transition | 200–300ms | Ease | Measured stylesheet |
| 16 | Dragging the contour field | Pan with inertia | Not recorded | Not recorded | Observed affordance ("[Drag to begin]") only |
| 17 | Menu overlay panel travel | Fade/slide in | Not recorded (colour part is row 4) | Not recorded | — |
| 18 | Page-to-page transition | Container morph between routes | 1000–2000ms family, same custom curve | Custom curve as row 6 | Script literal; homepage build may omit routing |

General motion character: long durations (1–2s) for spatial moves, short
150ms colour responses for links, one shared custom easing curve with a
slow start and a whisper of overshoot, and staggered word reveals. Nothing
bounces, spins or scales aggressively.

## Responsive

- Breakpoint: 880px. At and above it, the 12-column grid; below it, the
  6-column grid, both with 16px gutters and side padding.
- Desktop (1440×900 reference): wordmark spans about half the grid, tagline
  five to six columns at 14px, three-item menu on the right, contour field
  at 100vh, chapter index as a ledger block, footer in four columns with
  the clock at the far right. Page height is short — roughly one and two
  thirds viewports — because the hero is the page.
- Mobile (390×844 reference): wordmark full width, tagline six columns at
  10px, primary menu collapses behind the burger overlay, contour field
  becomes a tall block (around 900px) pushed down by a large top margin
  (about 16vw), chapter rows stack full-width, footer columns stack with
  the clock below. The captured mobile page height equalled the viewport
  height, suggesting the first screen is a fixed, app-like composition;
  treat exact mobile scroll behaviour as not fully verified and ensure the
  footer remains reachable by scrolling in the build.
- Touch: the gallery strip is swipeable with a "[Swipe]" hint; the contour
  field drags by touch as well as mouse. Tap targets for chapter rows and
  menu items stay at least 40px tall.
- Type never scales fluidly with viewport width in the measured system; it
  steps between the fixed sizes in §1 at the breakpoint. Follow that.

## What does not exist

- No cookie/consent banner, no newsletter form, no search, no login.
- No pricing, tickets, shop or checkout of any kind.
- No hero headline over the artwork, no call-to-action button, no cards
  with shadows, no rounded-corner UI kit look.
- No dark section, no gradient backgrounds, no accent colour beyond the
  contour pink and the greys.
- No pagination dots or arrow buttons on the gallery; controls are
  bracketed monospace text.
- No social feed embeds; the single social link lives in the footer.
- No chapter, map or about page content — those are outbound links only.

## Build

Build a single static page (HTML/CSS/JS, no framework requirement) with:

1. The grid system from §1 (12/6 columns, 16px gutters, 880px breakpoint).
2. Fixed header with wordmark, two-line tagline, three-item menu, burger
   control, and hide-on-fast-scroll behaviour (300ms, §8A row 2).
3. Hero contour field as inline SVG or canvas line work in `#f2c1c1` on
   `#ebebeb`, draggable with damped inertia, "[Drag to begin]" hint with
   the 500ms hard-blink element, and the 2000ms intro expansion with
   staggered tagline words (§8A rows 6–8).
4. Chapter index, six rows (00–05) with dot separators, hairline rules,
   150ms hover colour, resting opacity around 0.8 rising to 1 on engage.
5. Gallery strip of five placeholder views with bracketed text controls
   ([Play], [Expand], [Swipe], [Previous n/5], [Next n/5]) and 1200ms
   slide changes.
6. Full-screen menu overlay repeating primary items and chapters, 150ms
   colour transitions on open.
7. Footer with main/contact/legal/languages/resources columns, live
   `HH:MM:SS h` clock, organiser and sponsor logo placeholders, and the
   fictional copyright line. Email and social links use `.example`
   addresses only.
8. Smoothed scrolling (lerp 0.1 family, §8A row 11) that respects
   `prefers-reduced-motion` by disabling smoothing, the intro expansion and
   the blink.

Keep all copy fictional and in English, in the ledger voice described
above. Placeholder boxes must be visibly labelled and sized to their final
aspect ratios so layout does not shift when real media arrives.

## Verify

- Palette audit: only the seven §1 hex values appear; pink is the sole
  chromatic colour.
- Header hides on fast scroll down and returns on scroll up within about
  300ms; wordmark, tagline and menu match the grid spans at 1440px and
  390px widths.
- Intro plays once on load: field expands over about 2s, tagline words
  stagger in; with reduced motion, the page is simply present.
- Every link changes colour over about 150ms on hover; chapter rows move
  together (number, dot, title).
- Contour field drags with inertia and never reveals an edge abruptly;
  "[Drag to begin]" hint and blink are present until first interaction.
- Gallery steps through five views at about 1200ms per change, counter in
  the bracketed controls stays correct, [Expand] overlays the current view,
  [Play] requires a deliberate press.
- Menu overlay opens on mobile, lists Project/About/Map plus all six
  chapters, and closes cleanly; footer clock ticks every second.
- No consent banner, no form, no pricing, no real brand names, no
  non-`.example` email or social URLs anywhere in the build.

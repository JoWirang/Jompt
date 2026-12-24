---
title: Pilcrow Press — Print and Integrated Communication
sourceUrl: https://graficheturato.it
siteType: Agency & Studio
author: tole
tags: print-studio, editorial-grid, typography, packaging, table-layout
---

# Pilcrow Press — Print and Integrated Communication

## Role

You are a front-end developer building a single-page homepage for a fictional
print and communication studio. Build it as a precise, typographic,
table-driven page — closer to a printed proof sheet, a job ticket, and a
typesetter's specimen than to a conventional marketing landing page. Every
decision should feel like it came off a press: ruled lines, proof marks,
registration colours, and copy set in tight columns.

## Goal

Recreate the experience of a long-established print house that now also does
graphic design, packaging, and web design, all under one roof and one point
of contact. The visitor should understand, within one screen and without
scrolling on desktop, that this studio turns physical material into
communication, has done so for roughly five decades, and can be reached by
phone, email, or by walking into the workshop during stated opening hours.
Secondary goals: surface three service families, tease a glossary of print
terms, and show a grid of recent project slots.

## Rules

- Fictional brand and fictional copy throughout. The studio is called
  Pilcrow Press. Do not use any real company name, real address, real phone
  number, real email domain, or real project title anywhere in the build.
- Contact details use placeholders only: `studio@pilcrow-press.example`,
  `+00 000 000000`, and a fictional street address such as
  "14 Proof Lane, Northfield". Links that leave the page point to
  `https://pilcrow-press.example/...` paths or to `#` anchors.
- No cookie banner, consent bar, newsletter popup, chat widget, or
  marketing overlay of any kind.
- No stock photography and no generated imagery. Where the layout needs a
  picture, use a clearly labelled placeholder box (for example
  `[ project cover placeholder ]`) with a flat registration-colour fill.
- The desktop homepage fits one viewport height. It is a ruled table, not a
  stack of hero sections. Do not add a giant hero headline, gradient mesh,
  glass cards, rounded pill buttons, or drop shadows.
- Type is the decoration. Proof marks — the pilcrow `¶` and the return mark
  `↵` — are structural elements, not ornaments sprinkled at random.
- Colour is used like process ink: sparingly, flat, and at full strength.
  No gradients, no tints mixed on screen, no blurred glows.
- Respect `prefers-reduced-motion`: when it is set, the sweep and drop
  transitions described later are removed and state changes are instant.
- Respect `prefers-color-scheme: dark` by inverting paper and ink (see
  §1). The process colours stay the same in both schemes.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven values for colour in the build:

| Role | Value | Use |
| --- | --- | --- |
| Paper | `#ffffff` | Page background in light scheme; text in dark scheme |
| Ink | `#000000` | Text, rules, borders in light scheme; background in dark scheme |
| Process cyan | `#00B4FF` | Registration accent, one glossary/service highlight state, info flash |
| Process magenta | `#FF00FF` | Registration accent, warning flash, hover fill on selected rows |
| Process yellow | `#FFED00` | Registration accent, contact-form panel fill, success flash |
| Signal orange-red | `#ff4328` | Rare fourth accent for a single call-out or active marker |
| Soft charcoal | `#2d2d2d` | Secondary dark surface only, never body text on paper |

Rules for colour:

- The default page is paper with ink text and 1px ink rules. Most of the
  screen is exactly that: white, black, hairlines.
- Cyan, magenta, and yellow appear as flat fills behind individual cells,
  rows, or project slots, and as hover fills. When a cell is filled with
  one of them, its text stays ink-black.
- Never place cyan, magenta, or yellow text on paper for body copy; they
  are fills and markers, not text colours.
- In dark scheme the page background becomes ink, text and rules become
  paper, and the three process colours are unchanged. A filled yellow cell
  still carries black text in dark scheme.
- Project slots each carry their own flat background colour (chosen from
  the palette above, or a labelled placeholder fill). The project name
  inside a slot is set in black when the slot colour is light and white
  when it is dark, decided by relative luminance with a threshold around
  0.15 — implement that check rather than hard-coding per slot.

Typography, described by character only:

- Primary face: a neo-grotesque sans in the Swiss tradition — even stroke,
  closed apertures, neutral, slightly condensed at display sizes. Use a
  system grotesque stack; do not load a named proprietary face.
- Secondary face: an ultralight monospace for small labels, coordinates,
  hours, and proof annotations. It should look like typewritten marginalia,
  never like code.
- Display moments, where they occur on inner states, are very large
  grotesque capitals or lowercase set tight, in viewport-width units
  (roughly 5vw to 15vw). The homepage itself stays small: navigation and
  table text sit around 16px, cell padding is tight (about 4px vertical,
  25px horizontal on desktop), and secondary labels drop to 10–14px.
- Everything is left-aligned. Ragged right edges are expected and welcome;
  the return marks `↵` make the rag visible on purpose.
- Links are not underlined and do not change colour by default. Their
  affordance comes from position inside the ruled grid and from hover
  fills, not from blue text.

## §2 Top navigation bar

A full-width table row, six cells, sitting directly on the paper with no
background fill and no shadow. Cell padding is generous vertically
(about 20px top and bottom, 25px sides) so the bar reads as a masthead.

Cells, left to right:

1. Wordmark cell: `pilcrow press ¶` in lowercase grotesque. The pilcrow is
   part of the wordmark and is set in the same size as the letters.
2. `story`
3. `contacts`
4. `services`
5. `glossary`
6. `projects`

At the far right of the bar sits a small button containing only `¶`. This
is the proof-marks toggle (see §4). It has no border, no background, and
inherits the 16px grotesque. Its active state is shown by a colour change
on the glyph itself, animated as measured in §8A.

Behaviour:

- Each nav word is a link to its section or page (`#story`, `#contacts`,
  and so on, or fictional `.example` paths).
- On hover, a nav link fades rather than underlines; the measured
  treatment is an opacity/colour transition (see §8A). Keep the shift
  subtle — this is a proof sheet, not a arcade cabinet.
- The bar is present in both schemes; in dark scheme its text inverts to
  paper colour.
- On mobile the six-cell bar collapses: the wordmark and a small
  registration-mark graphic remain visible, and the section words move
  into a collapsible panel whose height animates open and closed
  (measured height transition in §8A).

## §3 The ruled homepage table

Below the masthead, the entire desktop homepage is one ruled table that
fills the remaining viewport height. Rows are separated by 1px ink rules;
the first row also has a top rule. Cells are top-aligned, tightly padded,
and roughly one sixth of the width each, echoing a six-column press sheet.
There is no hero image. The manifesto, the contact block, the service
list, and the glossary teaser are interleaved across the columns so that
reading across a row mixes statement, fact, and invitation — like marginal
notes around a proof.

Compose the table with this content, distributed across rows and columns
so no single column reads as a conventional sidebar:

- Manifesto lines, broken deliberately across cells and rows, for example:
  "Since 1979 we turn material into communication. ↵"
  "We design, advise, and simplify, standing beside ↵"
  "clients and institutions, from first idea to delivery. ↵"
  "One point of contact, for the whole process. ¶"
  "From offset to digital, from packaging to graphics: ↵"
  "fifty years of technical evolution and consultative vision, ↵"
  "settled into a single workshop. A craftsman's approach joined ↵"
  "to the flexibility of a larger company. ¶"
- Contact facts, each on its own line with a return mark:
  phone `+00 000 000000 ↵`, mobile `+00 000 0000000 ¶`,
  `14 Proof Lane ↵`, `Northfield ¶`,
  `studio@pilcrow-press.example ¶`,
  social labels `instagram ↵` and `linkedin ¶` as plain text links,
  hours `Mon – Fri 8:00 / 19:30 ↵` and `Sat – 8:00 / 13:00 ¶`.
- Service entries, each a link with a return or pilcrow mark:
  `Essential services ↵`, `Graphics and print ¶`, `Web design ¶`.
- Glossary teaser terms, one per line, mixing the poetic and the
  technical: `Bleed ↵`, `Art director ↵`, `Press start ↵`,
  `Black and white ↵`, `Flush right ↵`, `Flush left ¶`, `Blank page ↵`,
  `Two-colour ↵`, `Bitmap ↵`, and a final `… ¶` indicating more terms
  inside.
- Empty cells are allowed and expected. White space inside the grid is
  part of the composition; do not fill every cell.

Interaction inside the table:

- Service and glossary entries are links. Hovering a glossary-style row
  may fill it flat with cyan, magenta, or yellow (rotating by row) while
  the text stays black; the fill change uses the measured background
  transition in §8A.
- Nothing in the table scales, lifts, or casts a shadow on hover. Fills
  and fades only.

## §4 Proof-marks toggle

The `¶` button in the masthead toggles "proof mode" for the page's prose.

- When proof mode is on, every paragraph of body copy is annotated the way
  a typesetter would mark it: a `↵` appears at the end of each visual line
  (where the text actually wraps, measured in the browser, not guessed),
  and a `¶` closes the paragraph.
- When proof mode is off, the marks are removed and the original paragraph
  markup is restored exactly.
- The toggle button itself shows an active state. Its colour change is the
  one animation directly observed in rendered capture: a 500ms `ease`
  colour transition on the button (see §8A). Reproduce that timing.
- Implementation note: wrap each word in a span only while measuring line
  breaks, compare each word's vertical offset with the previous word's,
  insert a return mark after the last word of each line, then append the
  paragraph mark. Guard against applying the marks twice to the same
  paragraph, and never annotate navigation or admin-style bars.
- The marks inherit the text colour and size; they are not badges, chips,
  or coloured highlights.

## §5 Services

Three service families, presented as plain linked rows rather than cards:

1. **Essential services** — the everyday print counter: copies, binding,
   finishing, small runs turned around quickly.
2. **Graphics and print** — identity, editorial design, packaging, offset
   and digital production under one roof.
3. **Web design** — sites designed with the same typographic discipline as
   the printed work.

On the homepage these are three lines inside the ruled table (§3). If a
services index state is built, keep the same language: full-width ruled
rows, one service per row, name left, short description in the middle
columns, and a flat process-colour fill on hover. Expanding a row reveals
its description with a measured max-height/opacity treatment (§8A); rows
never become cards, and there are no icons, checkmark lists, or pricing
tables.

## §6 Glossary teaser

A print glossary is a signature element: short terms, each opening a brief
definition. On the homepage only the teaser column of terms appears (§3),
ending with an ellipsis line. In a fuller glossary state:

- Terms are ruled rows. Hovering or centring a row fills it with cyan,
  magenta, or yellow in rotation; text on the fill is black.
- Opening a term drops its definition open beneath the row using the
  measured grid-rows drop treatment: the row expands with a
  `cubic-bezier(.65, 0, .35, 1)` ease, the definition text fades in after
  the drop, and closing reverses the sequence with its own, slower
  timings (all values in §8A — these come from measured custom properties,
  so use them as written rather than inventing new ones).
- Definitions are one or two sentences of plain language, written for
  clients, not for printers: what the term means, why it matters, what to
  ask for.
- A horizontal colour sweep may precede the drop: a bar whose width grows
  column by column (each step offset by the column index) with an ease-out
  sweep, then retracts on close. Timings in §8A.

## §7 Projects grid

Beneath or beside the ruled table, a grid of project slots.

- Each slot is a flat colour field or a labelled placeholder box
  (`[ project cover placeholder ]`) with the project name set small in one
  corner. Fictional project names only, for example "Harbour Festival
  Posters", "Northfield Bakery Boxes", "Civic Library Annual".
- Slot label colour is chosen by the luminance rule in §1 (black on light
  fills, white on dark fills, threshold about 0.15).
- A tiny registration dot may sit at the centre of an empty slot: a 5px
  paper-coloured circle, exactly centred.
- Slots do not zoom their imagery on hover. At most, a slot's label fades
  or its fill shifts to a process colour with the measured background
  transition.
- The grid keeps the six-column rhythm of the table above it; slots align
  to the same column edges so the whole page reads as one sheet.

## §8 Footer and contact strip

The homepage table already carries the contact facts, so the footer is
minimal: a final ruled row repeating the wordmark with its pilcrow, the
hours, and the email placeholder, plus plain-text social labels. No
multi-column sitemap, no badge row, no "back to top" button. If a contact
form state is built, its panel is a flat process-yellow column one sixth
of the page width, black text, unboxed inputs with hairline underlines,
and a plain submit control; form feedback uses the flash treatments in
§8A (yellow for success, black for error, magenta for warning, cyan for
information).

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured
stylesheet values, then script literals. Anything not observed is marked
"not recorded" and must not be given an invented duration. Only the rows
below are measured; do not add extra animated behaviours with made-up
timings.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Proof-marks toggle button (`¶`), state change | Colour transition on the glyph | 500ms | `ease` | Rendered capture, desktop |
| Navigation links, hover / page change | Opacity and colour fade | 400ms | `ease` | Script literal |
| Flash message, entrance | Fade/slide in, forwards fill, 50ms delay | 200ms | `ease` | Measured stylesheet keyframes |
| Flash message, auto-dismiss | Opacity fade out, then removal after the fade | 350ms | `ease` | Script literal |
| Generic link/row hover | Opacity fade | 200ms | `ease` | Measured stylesheet |
| Small control hover | Opacity fade | 150ms | `ease-out` | Measured stylesheet |
| Slow reveal element | Opacity fade | 1000ms | `ease` | Measured stylesheet |
| Expanding row (services) | Max-height and padding open together | 400ms | `ease` | Measured stylesheet |
| Long expanding panel | Max-height open | 4000ms | `ease` | Measured stylesheet |
| Glossary colour sweep, opening | Width grows by column steps of 100ms per column offset | 100ms per step | `cubic-bezier(0,0,.58,1)` | Measured custom properties |
| Glossary definition drop, opening | Grid-rows expansion after the sweep steps | 180ms | `cubic-bezier(.65, 0, .35, 1)` | Measured custom properties |
| Glossary definition text, opening | Opacity and transform settle after sweep + drop | 220ms | `ease` / `ease-out` | Measured stylesheet |
| Glossary text, closing | Opacity fade before the panel retracts | 400ms | `ease` | Measured custom properties |
| Glossary panel, closing | Grid-rows retract after the text fade | 1000ms | `cubic-bezier(.65, 0, .35, 1)` | Measured custom properties |
| Glossary sweep, closing | Width retracts in 50ms column steps | 50ms per step | `cubic-bezier(.65, 0, .35, 1)` | Measured custom properties |
| Project slot / row fill, hover | Background-colour change | 200ms | `ease` | Measured stylesheet |
| Image or media treatment, hover | Filter change | 300ms | `ease` | Measured stylesheet |
| Flexible column, hover | Flex-grow and min-width shift together | 300ms | `ease` | Measured stylesheet |
| Mobile navigation panel | Height open/close | 400ms | `ease` | Measured stylesheet |
| Transform micro-interaction | Transform settle | 400ms | `ease` | Measured stylesheet |
| Accordion-style row | Max-height, opacity, and margin together | 300ms / 250ms / 300ms | `ease` | Measured stylesheet |
| Scroll-triggered reveals | — | not recorded | not recorded | Not observed in capture |
| Page-transition choreography | — | not recorded | not recorded | Not observed in capture |
| Mobile viewport animation | — | not recorded | not recorded | No events captured on mobile |

Notes:

- The desktop rendered capture recorded exactly one genuine animation
  event: the 500ms colour transition on the proof-marks toggle. The mobile
  capture recorded no animation events. Build the measured stylesheet
  transitions above, but do not claim scroll reveals, parallax, or
  entrance choreography — they were not observed.
- Under `prefers-reduced-motion: reduce`, remove the sweep/drop
  transitions so glossary rows open and close instantly.

## Responsive

- Desktop (above 768px): the six-column ruled table fills the viewport;
  the page is designed to be read in one screen with little or no scroll.
  Cell padding about 4px vertical / 25px horizontal; masthead padding
  about 20px / 25px.
- Mobile (768px and below): the table gives way to stacked, labelled
  sections in this order — story (the manifesto as flowing paragraphs),
  contacts (phone, mobile, address, email, social labels, hours),
  services (the three linked rows), glossary (the teaser terms), and the
  projects grid. Each section is headed by its lowercase name and separated
  by hairline rules. The masthead collapses to wordmark plus a small
  registration-mark graphic, with the section words in a height-animated
  panel (400ms, §8A).
- Type sizes stay small on mobile; do not inflate the manifesto into a
  display headline to fill the phone screen. The proof marks and hairlines
  carry the identity at every width.
- Honest limits: the mobile rendered capture produced no animation events,
  so mobile motion beyond the measured stylesheet transitions is not
  recorded. Do not invent a mobile-specific animation system. Tablet
  behaviour between the two states was not separately verified; the single
  768px breakpoint is the measured one.
- Dark scheme applies at all widths via `prefers-color-scheme`, inverting
  paper and ink while keeping process colours flat and unchanged.

## What does not exist

- No hero image, hero video, or full-bleed photography anywhere.
- No gradient, glassmorphism, neumorphism, or soft-shadow card system.
- No rounded pill buttons, floating action buttons, or chat widgets.
- No cookie/consent banner, newsletter modal, or discount popup.
- No pricing table, testimonial carousel, logo wall, or statistics counter.
- No icon font illustrations; the only marks are `¶`, `↵`, hairlines, and
  the small registration graphic.
- No parallax, scroll-jacking, pinned sequences, or cursor follower —
  none were observed, and the page's stillness is the point.
- No real brand, address, phone, email, project, or social handle from any
  existing studio; everything is fictional or a `.example` placeholder.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, a small
script) with this structure:

1. Masthead table: six cells (wordmark with pilcrow, story, contacts,
   services, glossary, projects) plus the `¶` proof-marks toggle button.
2. Desktop ruled table interleaving manifesto lines, contact facts,
   service links, and glossary terms across six columns, with deliberate
   empty cells and 1px rules between rows.
3. Projects grid aligned to the same columns, flat colour or labelled
   placeholder slots, luminance-chosen label colour, optional centred 5px
   registration dot on empty slots.
4. Mobile stacked sections (story, contacts, services, glossary,
   projects) shown at 768px and below, replacing the desktop table.
5. Script for: proof-marks toggle (measure real line breaks, insert `↵`
   per line and `¶` per paragraph, restore original markup when off,
   500ms colour transition on the button), mobile nav height toggle,
   glossary row open/close using the measured sweep/drop custom
   properties, and project-slot label luminance.
6. Stylesheet custom properties for the palette (§1) and for the motion
   steps: a 100ms column step, 180ms drop, 400ms text fade, 1000ms
   closing drop, 50ms closing step, and the two measured easing curves.
7. `prefers-color-scheme: dark` inversion and
   `prefers-reduced-motion: reduce` transition removal.

Keep the code as plain as the design: no framework is required, and no
external fonts, images, or trackers should be loaded.

## Verify

- Desktop at 1440×900: masthead plus ruled table fill the viewport; six
  columns align between masthead, table, and projects grid; hairlines are
  exactly 1px; no hero, no cards, no shadows.
- Proof mode: clicking `¶` adds a `↵` at each real line end and a `¶` at
  each paragraph end; clicking again restores the original text exactly;
  the button's colour change takes 500ms with `ease`.
- Palette audit: only the seven §1 hex values appear in the stylesheet;
  process colours are flat fills with black text, never body text colour.
- Glossary row: opening sweeps colour by 100ms column steps, drops in
  180ms, text settles in 220ms; closing fades text over 400ms and
  retracts over 1000ms; reduced-motion makes both instant.
- Mobile at 390×844: stacked story/contacts/services/glossary/projects
  sections, collapsed masthead, no horizontal scroll, small type retained.
- Dark scheme: paper and ink invert, process fills unchanged, filled
  yellow cell still carries black text.
- Leakage check: search the build for any real studio name, address,
  phone number, or non-`.example` email — there must be none. No cookie
  banner or popup appears on load.
- Motion honesty: every duration in the build appears in the §8A table;
  nothing animates on scroll, because that was not recorded.

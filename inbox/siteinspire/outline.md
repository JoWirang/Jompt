---
title: Quietframe Studio — Brand Identity, Naming and Print
sourceUrl: https://weareoutline.com/
siteType: Agency & Studio
author: agot
tags: branding studio, editorial portfolio, slideshow hero, filterable work index, serif typography
---

# Quietframe Studio — Brand Identity, Naming and Print

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page branding-studio homepage as a self-contained, production-quality
web page. You work from the measurements in this specification only. Every
brand, project, person, place, and address named here is fictional; invent
nothing that resembles a real client, and use labelled placeholder media
wherever imagery is described. Precision matters more than decoration: the
page is almost entirely black type on white, so spacing, type size, and
timing carry the whole design.

## Goal

Build the homepage of Quietframe Studio, a small identity practice working
across naming, brand identity, packaging, print, signage, and websites. The
page has exactly three movements: a full-viewport slideshow of seven
featured projects introduced by one enormous word, a filterable index of
seventeen projects presented as a quiet typographic list beside a thumbnail
grid, and a closing statement with contact links. A visitor should be able
to step through the slideshow by clicking either half of the screen, narrow
the index by discipline, hover a project row to preview it at display size,
and reach the studio by email without ever leaving the page. The mood is
editorial and restrained: hairline rules, small uppercase labels, a light
serif for reading, and motion that is quick, soft, and never showy.

## Rules

- One page, one scroll. No routing, no modal, no cookie banner, no loader,
  no newsletter form, no pricing, no testimonials.
- All copy is the fictional copy written in this specification. Do not add
  real-world names, cities, awards, or client logos.
- Media are labelled placeholders: flat colour fields with a small caption
  naming the intended photograph, for example "Placeholder: coffee bags on
  a linen table". Never hotlink stock photography.
- Every animation must honour the durations, delays, staggers, and easings
  in section 8A. Where a row is labelled CSS-measured or JS-measured, the
  value comes from the source stylesheet or script rather than from a
  rendered capture, and it must still be implemented exactly as written.
- Respect `prefers-reduced-motion: reduce` as described in the Responsive
  section even though the reference stylesheet ships no such block; the
  fallback is an accessibility requirement of this build, not a claim about
  the reference.
- Interactive elements are real buttons and links with visible focus rings,
  aria labels on the slideshow halves, and a live region announcing the
  current slide.
- Contact links use example addresses only, written mid-sentence or inside
  link text so no address ends a sentence, for example
  [hello@quietframe.example](mailto:hello@quietframe.example) is the studio
  inbox.

# Replica Specification

Measurement note, stated plainly: this specification was assembled from the
served HTML, CSS, and JavaScript plus a headless rendered-motion capture at
1920 by 1000 pixels. There was no live human browsing session. States that
the capture triggered are labelled CDP in section 8A; states it did not
trigger are labelled CSS-measured or JS-measured and must be treated as
declared values, not observed ones. The mobile pass of the capture timed
out twice, so every mobile value below is derived from the stylesheet media
queries and is labelled as such. Rendered easing names in the capture
sometimes read as a plain keyword where the script declared a named curve;
section 8A records both where they differ.

## §1 Palette and type

Palette, with usage:

- Paper white `#ffffff` — page background, slideshow caption field, pill
  background on dark imagery.
- Ink black `#1a1a1a` — primary text, borders, filled pill background. Pure
  black `#000000` appears in body copy at small sizes; treat `#1a1a1a` as
  the working ink and reserve `#000000` for the smallest text.
- Warm cream `#f7f5f0` — the only tinted field, used behind selected
  project thumbnails and the closing statement block.
- Mid grey `#9ca3af` — hairlines on imagery, disabled filter labels, and
  the dimmed state of non-hovered index rows is achieved with opacity, not
  this grey; keep the grey for rules and meta text only.
- Transparent black at 30 percent opacity — the single soft shadow under
  floating preview cards; there are no other shadows on the page.

Type system, two families only:

- Reading serif: a light-weight serif with a matching true italic, in the
  spirit of a contemporary book face. Body copy is 17px on a 27.6px line
  height (a 1.625 ratio) with 0.17px letter spacing, weight 400. Headlines
  in this serif are 40px, rising to 42px on a 1.145 line height for the
  largest statement; on narrow screens they step down to 20px and 24px.
- Label grotesque: a neutral grotesque sans used only in uppercase at 11px
  with 0.02em letter spacing for pills, counters, years, and discipline
  lists, and at display size for the enormous hero word.
- Display word: `clamp(60px, 8vw, 102px)`, line height 1, letter spacing
  0.02em, uppercase, grotesque. At a 1920px viewport it renders at 102px
  and spans the full width of the page with 25px side padding.
- Small sizes in use: 13px for captions, 14px for footer meta, 18px and
  20px for index row titles on wide screens, 21px, 24px, 32px, and 36px
  for intermediate headlines. Do not introduce other sizes.
- Italic is a state, not decoration: hovering a nav item, a filter label,
  or an index row switches that text to the serif italic. Selected filter
  labels stay italic until cleared.

Layout constants: side padding 25px on desktop, 11px on mobile. The work
grid is nine columns with a 22px gap on desktop and collapses to two
columns with a 66px row gap under 768px. Breakpoints in the stylesheet are
767px, 991px, 1199px, and 1440px, with hover-only rules gated behind a
hover-capable media query so touch devices never see hover states.

## §2 Header

A fixed, transparent header 49px tall spans the full width. Left, at 25px
from the edge and 16px from the top, the wordmark "Quietframe" in the 17px
serif. Right, a nav cluster ending 25px from the edge: Work, Case Studies,
Archive, Studio, and Type, separated by generous gaps, same 17px serif.
Case Studies and Archive sit inside a disclosure: hovering or focusing
Work reveals the two sub-items beneath it in a small stacked list with
12px vertical spacing and 12px top padding. The header has no background
and no border; it floats over the slideshow imagery and over white alike,
so its text is ink black at all times and slideshow images must keep their
top 60px quiet enough for black text. On mobile the header collapses to
the wordmark plus a single menu toggle; the opened menu is a full-screen
white field listing Work, Case Studies, Archive, Studio, and Type at
headline size. The toggle behaviour itself was not triggered in capture
and is specified from the stylesheet only.

## §3 Hero slideshow

The hero section is at least the viewport height plus 420px tall (1420px
measured at a 1000px viewport), content centred, bottom padding large
enough that the index begins below the fold. Seven featured projects cycle
as full-bleed placeholder fields, each a different flat colour drawn from
the palette family: cream, ink, warm grey, sage-tinted cream, blush-tinted
cream, deep green-black, and paper white. Centred over the field, one
enormous uppercase word names the studio, set at the display size above,
pointer-events disabled, fading in and out as slides change. Beneath it, a
caption block in the serif: the project name at 40px, a one-line
description at 17px, and a counter reading "1 of 7" in the 11px uppercase
grotesque. The seven fictional slides, in order:

1. Fernwood Coffee — "Refined packaging for a small-batch roastery"
2. Mabel and Sons — "Printed collateral for a family jeweller"
3. The Copper Fern — "A layered menu system for a neighbourhood bistro"
4. Sable and Salt — "Spice blends for a new generation of cooks"
5. Hotel Lumen — "Banking heritage reimagined as a quiet hotel"
6. Paper Crane Tea — "A sparkling identity for a calm-energy drink"
7. Atelier Noon — "A small, perfect treat, boxed like jewellery"

Two invisible buttons cover the left and right halves of the viewport,
each 960px wide and 1000px tall at desktop size, labelled "Previous
slide" and "Next slide" for assistive technology, with no visible chrome
and a default cursor. Clicking advances or retreats with wrap-around. The
incoming field cross-fades over the outgoing one; the enormous word and
the caption fade and swap in the same beat. There is no autoplay, no
progress bar, no thumbnail strip, and no swipe handler specified beyond
native click; keyboard users tab to the two half-screen buttons, which
show a focus ring inset by 8px. The slide counter updates immediately
on click, before the fade completes.

## §4 Filter bar

Directly above the index, a single row: the word "Filter" in 17px serif,
then a plus sign that becomes a minus sign when the panel is open. The
panel expands downward to a maximum height of 400px and contains two
columns of discipline labels in 17px serif: All Scopes, Art Direction,
Brand Identity, Brand Strategy, Copywriting, Naming, Packaging,
Photography, Print, Print Collateral, Print Design, Signage, Type Design,
Website, and Website Design. Labels are toggle buttons. Selecting one or
more disciplines filters the index to projects carrying at least one of
them; "All Scopes" clears the selection. Selected labels render in serif
italic; hovered labels preview the italic. On mobile the panel becomes a
two-column grid with a 20px first column for the toggle glyph, 25px gaps,
and a minimum width of 320px. Filtering never reloads the page, never
changes the URL, and never animates rows out with a collapse; non-matching
rows simply leave the list and matching rows fade in per section 8A.

## §5 Project index

The index is a nine-column grid. The left two columns hold the typographic
list; the remaining columns hold a thumbnail field. Seventeen fictional
projects, newest first, each row showing the name in 20px serif, the year
in 11px uppercase grotesque, and the discipline list in 13px:

1. Brasserie Lumiere (coming soon) — no year — Brand Identity, Copywriting, Print
2. Atelier Noon — 2025 — Brand Identity, Brand Strategy, Copywriting, Packaging, Website
3. Hotel Lumen — 2026 — Naming, Brand Identity, Brand Strategy, Print, Website
4. The Residences at Fern Court — 2025 — Brand Identity, Print Collateral
5. Steadfast Chophouse (coming soon) — 2025 — Naming, Brand Identity, Copywriting, Print Design
6. Sable and Meadow — 2024 — Brand Identity, Print, Signage
7. Paper Crane Tea — 2025 — Brand Identity, Brand Strategy, Copywriting, Packaging
8. Fernwood Coffee — 2023 — Art Direction, Brand Identity, Brand Strategy, Copywriting, Naming, Packaging, Photography, Print
9. The Copper Fern — 2022 — Brand Identity, Print, Signage, Website Design
10. Soprano Records — 2024 — Naming, Brand Identity, Brand Strategy, Copywriting, Print, Signage, Website Design
11. Subset Supply — 2024 — Brand Identity, Brand Strategy, Copywriting, Packaging, Website Design
12. Mabel and Sons — 2023 — Brand Identity, Brand Strategy, Copywriting, Packaging, Website Design
13. Buru Botanics — 2023 — Brand Identity, Brand Strategy, Copywriting, Packaging, Website Design
14. The Corner Suite — 2024 — Brand Identity, Brand Strategy, Copywriting, Print, Signage
15. Heyday Preserves — 2022 — Art Direction, Brand Identity, Brand Strategy, Copywriting, Packaging, Print, Type Design, Website Design
16. Gatsby and Grey — 2021 — Brand Identity, Brand Strategy, Packaging, Print
17. The Darling Rooms — 2017 — Brand Identity, Naming, Print, Signage, Website Design

Each row is a link to a case-study placeholder address such as
[the Fernwood Coffee case study](https://quietframe.example/work/fernwood)
in the same tab. Rows enter on scroll with the staggered rise in section
8A. Hovering a row does three things at once: the row name switches to
serif italic, every other row dims to 30 percent opacity while the hovered
row stays at full opacity, and a large preview appears in the thumbnail
field — a placeholder image block with the project name set over it at the
102px display size, centred, pointer-events disabled. Moving the pointer
away restores all rows and fades the preview out. The thumbnail field
otherwise shows a scattered grid of small placeholder tiles, each tile
fading in once when it enters the viewport with a randomised delay, giving
the field a gentle, unmechanical shimmer on first scroll. Tiles are
decorative and carry empty alt text; the row links carry the meaning.

## §6 Closing statement and footer

After the index, a statement block with 120px top margin on desktop and
40px on mobile. Two lines in the 42px serif headline: "Leave open the
possibility of making something you cannot quite picture yet." followed by
"Identity, strategy, and experience design for imaginative brands." Below,
a footer row: left, the email link
[hello@quietframe.example](mailto:hello@quietframe.example) written as
link text; right, four social links in 17px serif — Instagram, Pinterest,
Are.na, and Twitter — each pointing at an example address such as
[the studio on Instagram](https://quietframe.example/instagram) and
opening in the same tab. The footer has 16px vertical padding, no border,
no copyright line, no address, and no back-to-top control. The page ends
there; total measured document height at desktop size is about 3750px.

## §7 Pills and small components

One pill component exists: 11px uppercase grotesque, letter spacing
0.02em, inline-flex, fully rounded, 1px border. The filled variant is ink
background with white text and ink border; the light variant is white
background with ink text and white border, used over dark slideshow
fields. Pills label slide categories and coming-soon rows. There are no
cards with shadows, no badges, no avatars, no star ratings, and no form
fields anywhere on the page. Focus rings are 2px ink strokes offset by
2px, visible on keyboard focus only.

## §8A Motion Table

Source labels: CDP means the rendered capture recorded the event at
1920 by 1000; CSS means the value is declared in the stylesheet but the
state was not triggered in capture; JS means the value is a literal in the
page script. Trust order is CDP over CSS over JS where they disagree.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Hero field cross-fade on slide click | opacity 0 to 1 over previous field | 300ms, delay 0ms | ease | CDP |
| 2 | Enormous hero word swap on slide change | opacity 1 to 0 to 1, visibility toggles | 300ms, delay 0ms | ease | CDP |
| 3 | Index thumbnail tiles entering viewport | opacity 0 to 1 | 450ms, randomised delay in 83ms steps from 0ms to 583ms desktop, 0ms to 250ms mobile | ease-out rendered; script declares a named ease-out curve | CDP |
| 4 | Index rows entering viewport | opacity 0 and translateY 15px to opacity 1 and translateY 0 | 450ms, stagger 67ms per row (index divided by 15) | ease-out; the translateY sub-track runs 150ms linear | JS, corroborated by CDP row events |
| 5 | Filter panel opening | opacity 0 and max-height 1px to opacity 1 and max-height 400px | 500ms, delay 100ms | default ease; capture rendered the closing track as 250ms linear | JS plus CDP |
| 6 | Filter panel closing | opacity 1 and max-height 400px to opacity 0 and max-height 1px | 250ms, delay 0ms | default ease | JS |
| 7 | Filter labels entering when panel opens | opacity 0 to 1 | 350ms, stagger 56ms per label (index divided by 18), second column offset by the first column count | default ease; capture rendered linear | JS plus CDP |
| 8 | Hover preview word over thumbnail field | opacity 0 and visibility hidden to opacity 1 and visible | 300ms, delay 0ms | ease | CDP |
| 9 | Non-hovered index rows while one row is hovered | opacity 1 to 0.30, hovered row stays 1 | 300ms, delay 0ms | ease | CDP |
| 10 | Nav sub-list reveal on hover or focus of Work | opacity 0 to 1 | 150ms, delay 150ms in, 0ms out | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 11 | Header background and link colour transitions | colour and background-colour cross-fade | 300ms, delay 0ms | ease | CDP |
| 12 | Project media blocks entering viewport | opacity 0 to 1 | 200ms, delay 150ms, right column delay 350ms | default ease | JS |
| 13 | Filter toggle glyph and italic hover states | font-style swap, glyph plus to minus | 300ms, delay 0ms | ease | CSS |
| 14 | Pill hover inversion | background and text colour swap | 300ms, delay 0ms | ease | CSS |
| 15 | Statement and footer rows entering viewport | opacity 0 and translateY 15px to rest | 450ms, delay 250ms plus 67ms per row | ease-out, translateY sub-track 150ms linear | JS |

Notes on honesty: the capture recorded 234 genuine animation events in
the interaction pass and 87 in the scroll pass; consent, loader, and
spinner artefacts were absent and nothing was excluded. Rows 12 and 15
were not reached as distinct rendered events and remain JS-measured.
Row 3 randomness is real: each tile delay is a whole number of
twelfths of a second chosen at mount, so no two visits shimmer alike.
There is no keyframe animation anywhere in the stylesheet; all motion is
transitions and scripted tweens. No video element exists on the homepage;
project media are still placeholders, although the script contains a
muted looping video branch for case-study pages that this homepage does
not use.

## Responsive

- At or below 767px (CSS-derived; the mobile capture pass timed out, so
  treat these as declared values): side padding 11px, work grid two
  columns with 66px gaps, headline serif 20px, large headline 24px,
  display word at its 60px floor, filter panel as the two-column grid
  described in section 4, statement top margin 40px, header reduced to
  wordmark and menu toggle, slideshow halves remain full-height tap
  targets, index rows stack above the thumbnail field, and the hover
  preview is disabled because hover rules are gated to hover-capable
  devices.
- Between 768px and 991px the grid keeps nine columns but index rows
  widen and thumbnail tiles shrink; tile entrance delays use the mobile
  random range at or below 991px.
- At or below 1199px the nav cluster tightens; at or below 1440px the
  display word leaves its 102px ceiling and follows the 8vw term.
- No horizontal scrolling at any width; the enormous word is clipped by
  the page edge rather than wrapping.
- Reduced motion: under `prefers-reduced-motion: reduce`, disable the
  tile shimmer, row rises, and preview fades; slide changes become
  instant swaps with the counter still updating; filter panel opens and
  closes without height animation. Content must never depend on an
  animation completing to become visible.

## What does not exist

No autoplay slideshow, no progress indicator, no thumbnail strip, no
search box, no sort control, no pagination, no load-more button, no
newsletter signup, no contact form, no map, no team grid, no client logo
wall, no awards list, no pricing, no blog feed, no cookie banner, no
chat widget, no dark-mode toggle, no language switcher, no breadcrumb,
and no footer sitemap. The only outbound paths are the seventeen project
links, the four nav destinations, the email link, and the four social
links. If a component is not described in this specification, do not
invent it.

## Build

Build a single self-contained page with semantic landmarks: header, main,
two sections, footer. Implement the slideshow as a small state machine
with an index, wrap-around arithmetic, and a polite live region. Implement
the filter as a set of selected disciplines with derived visible rows.
Implement entrance motion with an intersection observer that fires once
per element, matching the viewport margins in section 8A: rows trigger
when fully inside a root expanded by the section bounds, tiles when they
cross the fold. Use CSS transitions for rows 1, 2, 8, 9, 10, 11, 13, and
14 of the motion table and a tiny tween helper or WAAPI for the staggered
rows; do not pull in a heavy animation library for fifteen rows. Fonts:
load a light serif with true italic and a neutral grotesque from a font
CDN with `font-display: swap`, falling back to Georgia and system sans.
Placeholder media are divs with flat palette backgrounds and caption text,
aspect ratios 3 by 4 for tiles and 16 by 10 for the hero field. Keep the
whole build framework-agnostic and dependency-light.

## Verify

- At 1920 by 1000: header 49px, hero at least 1420px, display word 102px,
  document height near 3750px, no horizontal scrollbar.
- Click each slideshow half seven times: counter cycles 1 of 7 through
  7 of 7 and wraps; cross-fade and word swap each take 300ms.
- Open the filter: panel reaches 400px max-height in 500ms after a 100ms
  delay; labels stagger at 56ms; selecting Packaging leaves exactly the
  projects listing Packaging; All Scopes restores seventeen rows.
- Hover an index row: other rows sit at 30 percent opacity, the preview
  word appears at display size within 300ms, and leaving restores all.
- Scroll the index into view fresh: tiles fade at 450ms with randomised
  83ms-step delays; rows rise 15px over 450ms at 67ms stagger, once only.
- Keyboard only: tab order reaches wordmark, nav, both slideshow halves,
  filter toggle, labels, rows, email, and socials, with visible focus.
- At 390 by 844: 11px padding, two-column grid, 60px display word, no
  hover preview, no horizontal scroll. This width is CSS-derived, so
  verify against the media queries rather than a captured screenshot.
- With reduced motion emulated: no shimmer, no rises, instant slides,
  all content visible without scrolling animations.
- Search the built page for real-world names, currency symbols, and
  non-example addresses; all three searches must return nothing.

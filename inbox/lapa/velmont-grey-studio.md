---
title: Velmont & Grey — Brands for Beauty and Place
sourceUrl: https://dothingsnyc.com/
siteType: Agency & Studio
author: tole
tags: agency, branding, portfolio, beauty, hospitality
---

# Velmont & Grey — Brands for Beauty and Place

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page creative-agency homepage as a faithful, self-contained replica.
Work from this specification only. Every brand, person, client, place, date,
and line of copy below is fictional and must be used as written; do not
substitute real-world names. Media are labelled placeholder boxes, never
external images or video files.

## Goal

Produce one long, quiet, editorial homepage for a fictional branding studio
based in the invented coastal city of Port Sable. The studio shapes brands in
two worlds — beauty and lifestyle on one side, real estate and hospitality on
the other. The page must feel like a printed lookbook that happens to move:
full-bleed film stills, enormous serif headlines, tiny uppercase labels,
hairline rules, and slow, expensive-feeling motion. The visitor should leave
understanding three things: what the studio makes, proof in the form of six
case studies and three studio notes, and how to start a conversation.

## Rules

- One page only. Navigation items are visual anchors; they do not need real
  destinations beyond in-page sections.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or
  age gate anywhere in the build.
- No external fonts, images, video, or libraries are required to match the
  look; use system serif and sans stacks chosen by character (see §1) and
  labelled placeholder boxes for every visual.
- Colour is restricted to the measured palette in §1. Do not introduce accent
  hues, gradients, or shadows.
- Motion timings come only from the §8A table. Anything marked "not recorded"
  must be implemented without an invented duration — use an instant state
  change or leave it static.
- Copy is fictional and final. Keep the counts honest: the work index claims
  32 projects, six of which are shown.
- Email and social links use the `.example` domain only.

# Replica Specification

## §1 Palette and type

### Palette (measured values only)

- Paper white `#fff` — page background, text on dark media, footer ground.
- Ink black `#000` — body text, dark panels, footer type, media scrims.
- Black at 10% `#0000001a` — soft placeholder fill behind loading media.
- Black at 50% `#00000080` — hover scrim over the two sector panels.
- White at 30% `#ffffff4d` — muted footer text and hairlines on dark ground.
- Placeholder grey `#9ca3af` — caption and placeholder-label text only.
- Hairline dividers are a very light neutral grey described in words only;
  no further colour values are permitted. The page is strictly monochrome:
  all colour in the experience comes from the placeholder media labels, not
  from the interface.

### Type character

- Display face: an elegant, high-contrast serif with tight spacing, used for
  every headline, the giant footer wordmark, and case-study titles.
  Letter-spacing is −0.03em throughout the display sizes.
- Text face: a clean, neutral grotesque sans for body copy, navigation, and
  labels. Labels are always uppercase with generous tracking implied by size
  contrast rather than letterspacing values.
- Display scale: primary headlines render at 3.8rem on small screens and
  7rem at and above the 650px breakpoint, line-height 1. Split-line headline
  variants use line-height 1.275 so descenders never collide.
- Secondary display size: 4.8rem small, 5rem large, same −0.03em tracking.
- Body copy sits near 1rem–1.15rem with line-height around 1.275–1.5;
  labels are the smallest text on the page, roughly 0.7em relative to their
  context, always uppercase.
- One oversized footer wordmark uses a viewport-relative size near 31.5vw so
  the studio name spans the full width edge to edge.

### Layout system

- Content column: full width with side padding 1.4rem on small screens and
  2rem at 650px and above, centred with automatic margins.
- Grid: 4 columns on small screens, 12 columns at 650px and above, column
  gap 2rem on the large grid.
- Media corners: border-radius 0.4rem with overflow hidden on every image
  and film placeholder; nothing else on the page is rounded.
- Breakpoint: a single structural breakpoint at 650px. Hover styles apply
  only where the device reports hover capability and a fine pointer.
- Vertical rhythm is spacious: sections separated by large blocks of white,
  roughly 125–200 units of the spacing scale between major movements.

## §2 Header

A fixed-feeling absolute header overlays the top of the hero, full width,
transparent, with white text while it sits over dark film. Left: the studio
wordmark "Velmont & Grey" as a small stacked lockup and a plain button with
no visible label (the logo button). Right: a short vertical-or-horizontal
list of text links — "Work 32", "Studio", "Contact" — each preceded by a
small superscript-style count or marker where relevant. On small screens the
link list collapses behind a single "Menu" text button at the top right.
Header text colour transitions over 300ms when the background beneath it
changes from dark media to white page (see §8A). The header never gains a
background fill, border, or shadow; only its text colour flips between white
and black. Navigation links dim their siblings on hover: the hovered item
stays at full opacity while the others fall to 30% opacity over 300ms.

## §3 Hero — rotating film triptych

The hero fills the first viewport height. Three full-bleed film placeholders
stack in the same frame and crossfade as a slow slideshow; only one is
visible at a time. Each slide is labelled in the placeholder box, for
example "[Film still: amber fragrance bottle on wet stone]", "[Film still:
hotel facade at dusk, windows lit]", "[Film still: chef's counter, steam
and brass]". Overlaid at the lower left, a numbered index reads "01 02 03"
with the active number at full opacity and the inactive numbers dimmed; a
thin progress rule beneath the active number fills across 1000ms with a hard
ease (see §8A). Beside the index, the active project's name and disciplines
appear in white: for example
"Ambre Solenne — Fragrance Branding, Packaging, Creative Campaign",
"Hotel Marisol Beach — Strategy, Branding, Digital Design", and
"Maison Verre — Branding, Strategy". A small "Scroll" label sits at the
bottom edge. Slide changes crossfade image opacity over 500–1000ms; the exact
autoplay interval between slides is not recorded, so advance slides on click
of the index numbers and on a conservative timer you do not need to match.
Text over the film is white; no scrim gradient is added beyond the imagery
itself.

## §4 Studio introduction

Below the hero, on white, a small uppercase label "Studio" sits above an
enormous serif statement, indented on its first line so the text block
starts partway across the grid: "We are a Port Sable–based creative agency
shaping brands in beauty and real estate. From products to places, we build
brands that influence culture and create desire." The words "beauty" and
"real estate" may be set in italic serif for emphasis. To the right of the
statement, or beneath it on small screens, a stack of studio photographs
crossfades slowly — nine placeholder boxes labelled "[Studio photo: pinboard
of packaging proofs]", "[Studio photo: material library]", and so on —
with only one visible at a time, fading over 500ms. A text link "See our
services" with the double-underline hover treatment (§8A) sits under the
statement. The section is mostly empty white space; resist adding cards,
icons, or statistics.

## §5 Sector panels — double call to action

Two tall portrait panels stand side by side on large screens and stack on
small screens, each a full-bleed placeholder image with a centred white
serif invitation: "Explore Real Estate & Hospitality" and "Explore Beauty &
Lifestyle". Each panel's media slowly scales to 1.025 on hover over 1000ms
while a black-at-50% scrim fades in over 500ms, revealing the invitation
text; at rest on hover-capable devices the text is hidden and the image is
clean. On touch devices the text is simply visible. Above the panels, a
centred serif line reads: "Our work spans beauty, real estate, and
hospitality. Distinct worlds connected by design and storytelling." Panels
keep the 0.4rem media radius. The whole panel is one link; there are no
buttons inside it.

## §6 Selected work grid

A section header row: small label "Studio" on the left, and on the right a
link "See all works (32)". Below, six case studies in an asymmetric editorial
grid — alternating portrait and landscape placeholders across the 12-column
grid so the rhythm feels art-directed rather than tiled. Each case shows: a
placeholder image (labelled, e.g. "[Case image: botanical body-care jars on
linen]"), the client name in serif, a discipline line in small sans
("Strategy, Creative Campaign"), and a "See Case" link with the
double-underline hover. The six fictional cases are:

1. Ambre Solenne — Strategy, Creative Campaign (portrait)
2. The Marisol Residences — Branding, Strategy, Digital Design (portrait)
3. Nine Hartwell Lane — Strategy, Branding, Digital Design (portrait)
4. Casa Loma Interiors — Strategy, Branding, Digital Design (landscape)
5. Hart & Field Outfitters — Strategy, Branding, Digital Design (portrait)
6. Everline Skin — Strategy, Branding, Packaging, Digital Design (landscape)

On hover, each case image's container scales gently (transform, 1000ms,
strong ease-out) inside its rounded mask while the image itself fades in
from transparent over 1000ms when it first enters view. Titles never move.
There are no category filters, no pagination, and no load-more control.

## §7 Insights from the studio

A header row pairs the serif heading "Insights from the studio" with a
"See all insights" link; a small label "Insights" and a secondary "See all"
link repeat the affordance. Three numbered rows follow, each separated by a
hairline rule. Each row: index number ("01", "02", "03"), a category label
("Collaboration", "Project launch", "Collaboration"), a date in parentheses,
and a two-to-three sentence serif-or-sans summary. A small thumbnail
placeholder at the row's edge fades in over 1000ms on scroll into view.
Fictional entries:

- 01 Collaboration (07.27.2026) — "Ambre Solenne has partnered with Velmont &
  Grey to develop the campaign platform for its upcoming body-care launch,
  building a new creative system around the brand's philosophy of quiet
  restoration."
- 02 Project launch (06.01.2026) — "Lumière Cosmetics unveiled its complete
  packaging redesign, bringing a fresh expression to one of the beauty
  industry's most recognised names."
- 03 Collaboration (03.18.2026) — "Hart & Field is rethinking its heritage
  line, exploring a new generation of packaging that brings greater
  dimensionality, emotional resonance, and modern relevance to a classic
  label."

Rows dim their siblings on hover in the same list treatment as the header
(300ms opacity), the hovered row staying at full strength.

## §8 Footer

The footer occupies most of a viewport height, white ground, black type,
arranged as a column with space between its top and bottom groups. Top group:
a navigation column ("Home", "Work 32", "Studio", "Contact"), a social
column ("Instagram", "LinkedIn"), and a contact block — fictional address
"14 Lantern Quay, Port Sable", phone "555.014.2288", and email
"hello@velmontgrey.example". Small prefix letters mark address, email, and
phone lines. Bottom group: the studio name set in the giant serif at roughly
31.5vw, cropped by the viewport edges, with a small "©2026" beside it.
Footer links use the same sibling-dimming hover and double-underline
treatments. Nothing in the footer is centred; everything aligns to the grid.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Durations below are the only ones permitted.

| Element / trigger | Property | Duration | Easing | Evidence |
|---|---|---|---|---|
| Header over hero → page scroll | color | 300ms | cubic-bezier(0.23, 1, 0.32, 1) | rendered, both viewports |
| Hero slide crossfade | opacity | 500ms and 1000ms variants | cubic-bezier(0.23, 1, 0.32, 1) | rendered, both viewports |
| Hero index progress rule | transform scaleX | 1000ms | cubic-bezier(1, 0, 0, 1) | rendered desktop; stylesheet |
| Nav / list sibling dimming | opacity to 0.3 | 300ms | ease-out | rendered desktop; stylesheet |
| Double-underline link, first line out | transform scaleX, origin right | 750ms, delay 500ms on rest state | cubic-bezier(0.19, 1, 0.22, 1) | rendered desktop; stylesheet |
| Double-underline link, second line in | transform scaleX, origin left | 750ms, delay 200ms on hover | cubic-bezier(0.19, 1, 0.22, 1) | rendered desktop; stylesheet |
| Sector panel media zoom | transform scale to 1.025 | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered desktop |
| Sector panel scrim + label | opacity | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | rendered desktop |
| Case-study media container | transform scale | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered desktop; stylesheet |
| Case / insight image reveal | opacity 0 → 1 | 1000ms | cubic-bezier(0.23, 1, 0.32, 1) | rendered, both viewports |
| Studio photo stack crossfade | opacity | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | rendered, both viewports |
| Page / route fade | opacity | 300ms | ease-out | stylesheet |
| Headline line-mask reveal | transform/opacity | 750ms–1250ms range, stagger 50–100ms | strong ease-out curve cubic-bezier(0.16, 1, 0.3, 1) | script literals |
| Scroll-linked reveals | transform/opacity | 1000ms–1750ms range | power/expo style ease-outs | script literals |
| Smooth scrolling | scroll position | not recorded | not recorded | script presence only |
| Hero autoplay interval | slide advance | not recorded | — | not observed |
| Mobile menu open/close | panel transform/opacity | not recorded | — | not observed |
| Custom cursor behaviour | position/scale | not recorded | — | not observed |

Notes: interrupted hovers produce shortened rendered durations (for example
transforms ending near 335–970ms when the pointer leaves early); always
implement the full nominal duration and let interruption shorten it
naturally. Two rendered transform events reported 0ms and are treated as
instant state resets, not animations. No keyframe animations exist in the
stylesheet; all motion is transitions plus scripted tween reveals. The
scripted reveal family uses three named ease curves — a mask curve, a snappy
curve, and the strong ease-out above — with stagger steps of 50ms, 75ms,
100ms, and 200ms in different components; apply the smallest stagger that
reads clearly.

## Responsive

- At 650px and above: 12-column grid, 2rem side padding, 7rem display type,
  sector panels side by side, full header link list visible, footer columns
  in a row.
- Below 650px: 4-column grid, 1.4rem side padding, 3.8rem display type,
  sector panels stacked, header links replaced by a "Menu" button, work grid
  collapses to a single column with portrait placeholders keeping their
  aspect, footer columns stack with explicit ordering (navigation after
  contact details), and the giant footer wordmark still spans the width.
- Hover treatments (panel scrim reveal, media zoom, sibling dimming,
  double underline) apply only on hover-capable fine-pointer devices; touch
  layouts show labels statically.
- Page height is long on both form factors (roughly 7,700px desktop and
  9,600px mobile at capture viewports); preserve generous section spacing
  rather than compressing to fit.

## What does not exist

- No cookie or consent banner, and no button that dismisses one.
- No search, filter, sort, or pagination on the work grid.
- No pricing, packages, testimonials, client-logo wall, awards strip, team
  grid, or statistics counters.
- No newsletter form, contact form, map embed, or chat widget; contact is
  plain text links in the footer.
- No dark-mode toggle, language switcher, or accessibility toolbar.
- No breadcrumbs, sidebar, sticky call-to-action bar, or back-to-top button.
- No real photography or film; every visual is a labelled placeholder box.

## Build

Build a single static page with semantic landmarks: header, main with hero,
studio, sector, work, and insights sections, and footer. Implement the grid
and breakpoint exactly as §1, the monochrome palette with no additions, and
serif/sans stacks chosen by character. Placeholder boxes carry their labels
in small uppercase grey text on the 10% black fill, inside 0.4rem-radius
masks. Wire the hero index numbers to switch slides with the §8A crossfade
and progress rule; wire list sibling-dimming and double underlines in pure
CSS hover; reveal images by fading opacity from 0 to 1 over 1000ms when they
enter the viewport. Keep all fictional copy verbatim, including the count
"32" and the three insight dates. Use `hello@velmontgrey.example` and
`.example` social destinations.

## Verify

- Header flips text colour over 300ms between hero and white sections and
  never gains a background.
- Hero shows three numbered slides; switching crossfades within 500–1000ms
  and the progress rule animates over 1000ms with the hard ease.
- Sector panels zoom to 1.025 over 1000ms with a 500ms scrim on hover
  devices, and show labels statically on touch.
- Double-underline links run the two-line 750ms sequence with 200ms/500ms
  delays in the correct directions.
- Only the six measured colours appear; no accent hue, gradient, or shadow
  is present anywhere.
- Display type is 3.8rem below 650px and 7rem above it, tracking −0.03em.
- No consent banner, form, filter, or pop-up exists; every visual is a
  labelled placeholder; all copy is the fictional text from this spec.

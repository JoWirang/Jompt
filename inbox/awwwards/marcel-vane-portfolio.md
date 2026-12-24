---
title: Marcel Vane — Digital Design Portfolio
sourceUrl: https://www.etienne.studio/
siteType: Portfolio
author: tole
tags: portfolio, 3d-carousel, minimal, single-screen, digital-design
---

# Marcel Vane — Digital Design Portfolio

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-screen designer portfolio homepage as a faithful, self-contained web
page. You care about restraint: almost no copy, one dominant moving object in
the middle of the viewport, hairline typography at the edges, and a long,
carefully staggered entrance choreography that makes a nearly empty page feel
expensive. Every value in this specification that carries a number was
measured from the reference; where a value is described in words instead, keep
it qualitative and do not invent a more precise number.

## Goal

Recreate the homepage of a fictional independent digital designer, Marcel
Vane. The entire experience fits in exactly one viewport height with no page
scroll: a tiny top navigation row (designer name on the left, three text links
and a live clock on the right), a large three-dimensional carousel of project
cards occupying the centre of the screen, and a tiny footer contact row pinned
to the bottom edge. The visitor's only real actions are browsing the carousel
cards, following a card into a case page, or using the three navigation links
(Work, Archive, Info). The page must feel like a gallery plinth: white room,
black 12px labels, and the work itself as the only colour and motion.

## Rules

- One screen only. The document height equals the viewport height on desktop
  and on mobile; there is no vertical scrolling, no scrollbar, and no content
  below the fold.
- All copy is fictional and minimal. Do not add hero headlines, paragraphs,
  section titles, badges, statistics, testimonials, or calls to action that
  are not listed in this specification. The emptiness is the design.
- Media are labelled placeholder boxes. Each project card is a rectangle with
  a centred label such as "Project still — Aurora Bank" or "Project film —
  Nimbus Sound". Do not hotlink real images or videos, and do not use stock
  photography.
- Colours come only from the measured palette in §1. Do not introduce extra
  hues for hover states, focus rings, or decoration beyond that palette.
- Typography is described by character, not by proprietary family name: use a
  neutral grotesque sans in the Helvetica/Inter lineage, tight and quiet.
- No cookie banner, consent dialog, newsletter popup, chat widget, or
  announcement bar of any kind.
- Entrance motion follows the measured stagger in §8A exactly: nothing is
  visible at first paint except the white room; labels rise and fade in on a
  100ms-stepped schedule; the carousel scales up from nothing.
- Links use fictional destinations: internal routes such as `/work`,
  `/archive`, `/info`, `/cases/aurora-bank`, and contact links such as
  `hello@marcelvane.example`. Never use a real person's address or handle.
- Keep the clock live: it shows the visitor's current local time and updates
  every second, in the same 12px label style as the navigation.

# Replica Specification

## §1 Palette and type

Measured palette (the complete colour vocabulary of the page):

- Room white `#ffffff` — page background, the dominant surface.
- Ink black `#000000` — primary label text, the designer name, footer text.
- Half black `rgba(0, 0, 0, 0.5)` — muted label text: navigation links at
  rest, the clock, and secondary footer items.
- Pale grey `#b0b0b0` — faint structural marks and placeholder card borders,
  often used at low opacity as a barely-there hairline.
- Mid grey `#999999` — reserved for the quietest annotations, such as the
  copyright line and inactive carousel indicators.
- Signal blue `#0008ff` — the single saturated accent token of the design
  system; use it sparingly, for example for the active carousel indicator or
  a text-selection background, never as a large fill.
- Link blue `#0099ff` — the conventional hyperlink blue carried in the text
  styles; if a link needs an explicit hover colour, this is the only blue
  allowed besides the signal blue above.

There are no gradients, no shadows with colour, no dark sections, and no
coloured buttons. Depth comes from the carousel's 3D transforms and from the
media placeholders themselves, not from surface decoration.

Type character: a neutral grotesque sans-serif with closed apertures and even
stroke weight, in the Helvetica/Inter lineage. Two weights only — a medium
weight (around 500–600) for every label on the page, and an optional black
weight with its italic companion reserved for large display moments inside
case pages, which this homepage does not use. All homepage text is one size:
12px labels with normal letter-spacing and a comfortable line-height, set in
sentence case for the name and links. There is no display headline on this
page at all; the designer's name in the top-left corner, at the same 12px as
everything else, is the largest typographic statement. Numerals in the clock
should be tabular so the time does not jitter as seconds change.

## §2 Overall layout and stage

The page is a full-viewport stage, `100dvh` tall and `100vw` wide, with
overflow hidden. Three horizontal bands share the stage:

1. A top bar, roughly 30px tall, holding the name on the left and the
   navigation cluster on the right, both vertically centred on a baseline
   about 15px from the top edge.
2. A central stage that fills all remaining height and centres the 3D
   carousel both horizontally and vertically; on a 1440×900 desktop the
   carousel's visual centre sits a little above the geometric middle, around
   47–48% of the viewport height.
3. A bottom bar mirroring the top bar, holding copyright and social links on
   the left/centre and email plus phone on the right, about 15px from the
   bottom edge.

Horizontal padding is generous and fluid: labels sit close to the screen
edges (the name begins roughly 40–60px from the left edge on desktop, about
40px on a phone), while the carousel cards are allowed to bleed toward and
past the left and right edges, so the ring of work feels larger than the
screen. Nothing is wrapped in a card, panel, or bordered container; text sits
directly on the white room.

## §3 Top navigation bar

Left: the designer's name as a single home link, "Marcel Vane", in ink black
medium 12px. It is a plain text link with no logo mark, monogram, or icon.

Right: a horizontal cluster of three text links — "Work", "Archive", "Info"
— followed by the live clock. On desktop the cluster occupies the right
portion of the bar with wide, airy gaps between items (the three links and
clock spread across roughly the rightmost third of a 1440px viewport). Links
rest in half black and darken to ink black on hover; the current page's link
(the name/home on this page) reads as ink black. The clock shows local time
in 12-hour format with seconds, for example "7:57:58 PM", in half black, and
ticks once per second without any flip or roll animation.

There is no hamburger menu at any width: on a 390px phone the same four items
(name, Work, Archive, Info, clock) compress into one row with tighter gaps,
the name shortening visually by proximity rather than by truncation. Keep all
items on one line; allow the gaps, not the text, to shrink.

## §4 The 3D carousel stage

The centrepiece is a three-dimensional ring carousel of project cards,
viewed slightly from the front so the active card faces the visitor flat
while its neighbours rotate away around the vertical axis and recede. Seven
cards populate the ring: six case-study cards and one archive card. In the
reference order the fictional equivalents are:

1. "Aurora Bank" — project film placeholder (motion identity case).
2. "Pomelo Studio" — project still placeholder (brand identity case).
3. "Brett & Co" — project still placeholder (e-commerce case).
4. "Nimbus Sound" — project film placeholder (audio product case).
5. "Archive" — a plain card linking to the archive index, visually quieter
   than the case cards.
6. "Soapworks" — project film placeholder (packaging case).
7. "Club Strozza" — project still placeholder (hospitality case).

Card geometry: the active card is a wide landscape rectangle, about 563px
wide on desktop (roughly 39% of a 1440px viewport), with aspect ratios in
the family of 2048×1257, 2048×1074, and 1979×1350 — call it approximately
16:10, varying slightly per card as real project stills would. Corners are
square or nearly square; there is no visible border, shadow, or caption under
the active card. Film cards carry a centred label noting they are films;
still cards carry a centred label naming the project. No title, year, or
category text is printed on or under any card — the media is the label.

Ring behaviour: cards are arranged on a cylinder with perspective, each card
rotated around the Y axis by its slot angle and pushed back in Z. The active
card sits dead centre, unrotated, at full scale and full opacity. Neighbours
to the left and right are rotated inward, slightly smaller in apparent size,
and progressively more foreshortened; cards at the back of the ring are
hidden behind the active card or clipped by the stage. Dragging horizontally
(or swiping on touch) rotates the ring; releasing lets it settle with a
spring so a card always lands flat in the centre. Clicking the active card
follows its case link; clicking a side card first rotates it to the centre.
Arrow-key left/right should rotate the ring for keyboard users, and the
active card must be reachable and activatable by keyboard alone.

The carousel is the only element allowed to use colour and imagery, and even
here the placeholders stay neutral: pale grey fills with mid-grey centred
labels, so the composition reads correctly before any real media exists.

## §5 Footer contact bar

The bottom bar mirrors the top bar's typography exactly: 12px medium labels,
ink black for primary items, half black for secondary ones. Left to right it
contains:

- "© 2025 Marcel Vane" as the copyright line.
- Three social text links: "Instagram", "LinkedIn", "Behance", pointing to
  fictional profile URLs under a `.example` domain.
- The email address `hello@marcelvane.example` as a mail link.
- A phone number in international format, for example "+31 6 1234 5678", as
  a telephone link.

On desktop these items spread across the full width with the socials grouped
left-of-centre and email/phone pushed to the right edge. On a phone the bar
wraps or compresses into two quiet rows if needed, keeping the copyright and
email visible; nothing may overlap the carousel. There is no footer
background, top border, or divider line — the white room simply continues.

## §6 Entrance choreography (first paint)

The page loads as an empty white room and assembles itself over roughly four
seconds. The sequence, all measured, is:

- For about the first second, nothing is visible. This deliberate pause is
  part of the design; do not shorten it.
- Starting at 1000ms, the small text labels (navigation items, footer items,
  clock) fade in while rising 20px into place, staggered in 100ms steps
  across the set — delays of 1000, 1100, 1100, 1200, 1200, 1200, 1300, 1300,
  1300, 1400, 1500, 1600, and 1700ms were recorded for the thirteen label
  spans, each animation lasting 2400ms on a soft spring-like easing, so the
  labels overlap into one continuous, slow settle rather than popping in one
  by one.
- The top navigation container itself slides down from 30px above its resting
  position over 900ms, starting at 1200ms.
- The carousel stage scales up from 0 to full size over 1000ms, starting at
  1200ms, growing from the centre of the stage — the ring of cards blooms
  into the room rather than fading.
- A second, shorter label wave runs at 800ms per item with delays of 1500,
  1600, 1700, and 1800ms (one item offset at 1535ms on desktop), covering
  the remaining footer/contact labels.
- The footer containers fade in while rising 16px over 900ms, starting at
  1900ms, completing the assembly at about 2800ms, with the long label
  springs fully settling near 4100ms.

Initial states must be set before first paint (labels at opacity ~0 and
translated, stage at scale 0) so there is no flash of unstyled final layout.
If the visitor prefers reduced motion, show the final state immediately with
no stagger.

## §7 Page transition and hover behaviour

Navigation between pages uses a full-screen wipe: the incoming page is
revealed by a mask wiping at a 270-degree angle while its content translates
from 200px below its resting position, over 1200ms with a
cubic-bezier(0.6, 0, 0.35, 1) ease; the outgoing page exits toward −200px
with the same duration and easing. Implement this as a view-transition or a
simple overlay wipe; the essential feel is a slow, confident vertical slide
under a straight wipe edge, never a fade or a zoom.

Hover states are restrained. Navigation and footer links darken from half
black to ink black. Carousel cards respond to hover with a spring transition
of 400ms with a slight bounce (bounce factor 0.2) — a subtle scale or lift
of the hovered card, not a colour change, shadow bloom, or caption reveal.
The cursor over the carousel stage indicates dragging (grab, then grabbing
while dragging); over the active card it is a pointer.

## §8A Motion Table

Only measured values are listed. "CDP" rows were recorded from the rendered
page in both desktop (1440×900) and mobile (390×844) viewports unless noted;
"JS literal" rows come from the page's own script constants.

| # | Element / trigger | Effect | Duration | Delay | Easing | Evidence |
|---|-------------------|--------|----------|-------|--------|----------|
| 1 | Label spans ×13, page load | Fade from opacity ~0 and rise 20px to rest | 2400ms | 1000–1700ms, 100ms stagger steps | Spring sampled as a `linear()` curve | CDP rendered |
| 2 | Top navigation container, page load | Slide down from translateY(−30px) to 0, opacity 1 throughout | 900ms | 1200ms | Linear (spring approximated) | CDP rendered |
| 3 | Carousel stage container, page load | Scale from 0 to 1 about stage centre | 1000ms | 1200ms | Linear (spring, bounce 0) | CDP rendered + JS literal |
| 4 | Footer/contact labels ×4–5, page load | Fade and rise into place | 800ms | 1500/1600/1700/1800ms (one at 1535ms desktop) | Spring sampled as a `linear()` curve | CDP rendered |
| 5 | Footer containers ×2, page load | Fade from opacity ~0 and rise 16px | 900ms | 1900ms | Linear (spring approximated) | CDP rendered |
| 6 | Carousel card hover / variant change | Subtle scale/lift of hovered card | 400ms | 0ms | Spring, bounce 0.2 | JS literal |
| 7 | Page enter transition | 270° mask wipe, content from translateY(200px) | 1200ms | 0ms | cubic-bezier(0.6, 0, 0.35, 1) | JS literal |
| 8 | Page exit transition | Content to translateY(−200px), opacity to 0 | 1200ms | 0ms | cubic-bezier(0.6, 0, 0.35, 1) | JS literal |
| 9 | Clock | Text updates once per second, no transform | — | — | — | Observed in markup |
| 10 | Carousel drag / swipe rotation and settle | Ring rotates with pointer, springs to nearest card | not recorded | not recorded | not recorded | Not captured; do not invent values |
| 11 | Link hover colour change | Half black to ink black | not recorded | not recorded | not recorded | Not captured; keep instant or near-instant |
| 12 | Scroll-triggered motion | None exists; page does not scroll | — | — | — | Page height equals viewport in both captures |

Loader/spinner artifacts seen during capture are excluded from this table and
must not be recreated as part of the design.

## Responsive

Three layout bands were present in the reference styles: desktop at
1440px and above, tablet from 810px to 1439.98px, and phone at 809.98px and
below. The composition is identical in all three — top bar, centred carousel,
footer bar, one viewport tall, no scroll — with only spacing and card size
adapting:

- Desktop (≥1440px): active card about 563px wide; navigation cluster spread
  across the right third; footer items across the full width.
- Tablet (810–1439.98px): same structure, card width holds near 563px until
  the stage forces it smaller; gaps in both bars narrow.
- Phone (≤809.98px, verified at 390×844): name, three links, and clock share
  one compressed row (name at about 40px from the left, clock ending near
  232px in the reference capture, leaving the right side airy); the carousel
  centre sits near 400px from the top of an 844px viewport; side cards bleed
  off both edges more aggressively; footer compresses or wraps to two rows.
  The entrance choreography is identical on mobile — same delays, same
  durations — verified in the mobile capture.

Do not introduce a hamburger menu, a stacked card list, or a scrollable
mobile layout; the single-screen stage is the design at every width. Use
`100dvh` so mobile browser chrome does not crop the footer bar.

## What does not exist

- No hero headline, subheading, biography paragraph, or any body copy.
- No "selected work" heading, project titles, years, categories, or captions
  on the homepage.
- No buttons, pills, badges, tags, or calls to action.
- No logo image, monogram, avatar, or portrait photograph.
- No dark mode, theme toggle, or language switcher.
- No cookie/consent banner, newsletter form, chat widget, or popup.
- No scrollbar, scroll indicator, progress bar, or back-to-top control.
- No grid of thumbnails below the carousel; the ring is the whole index.
- No footer columns, sitemap, legal links, or credits line beyond the single
  contact row.
- No background texture, gradient, illustration, or decorative shapes; the
  room is plain white.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one
script; a small component framework is acceptable but not required).

1. Stage: a `100dvh` flex column with the top bar, a flexible centre stage,
   and the footer bar; `overflow: hidden` on the root; white background.
2. Bars: flex rows with the name left and the link cluster right (top), and
   copyright/socials left with email/phone right (bottom). All text 12px
   medium grotesque; muted items at half black.
3. Clock: a small script formatting local time as `h:mm:ss AM/PM`, updated
   with a one-second interval aligned to the second boundary.
4. Carousel: a perspective stage (perspective in the 1200–1600px range is a
   reasonable qualitative choice; the exact value was not recorded) with a
   preserve-3d ring; seven cards positioned by rotateY slot angle and
   translateZ radius; pointer drag rotates the ring with inertia-free
   tracking and a spring settle to the nearest slot on release; touch swipe
   and arrow keys rotate by one slot; the centred card is a link to its case
   route, side cards rotate to centre on click. Cards are placeholder boxes
   with centred labels and the aspect ratios listed in §4.
5. Entrance: set initial states inline or via a `loading` class before first
   paint, then run the §8A schedule with the Web Animations API or CSS
   animations using the exact durations and delays; remove the loading state
   when finished. Honour `prefers-reduced-motion` by skipping to the final
   state.
6. Transitions: implement the 1200ms wipe/slide for internal navigation if
   the build has multiple routes; for a single-page build, at minimum do not
   add any conflicting fade.
7. Accessibility: real links with discernible text, visible focus indication
   using the signal blue, aria-labels on carousel cards naming each project,
   and a live-region-free clock (do not announce seconds to screen readers).

## Verify

- Load the page at 1440×900 and 390×844: no scrollbar appears, document
  height equals viewport height, and the footer bar is fully visible.
- First paint is an empty white room; labels begin rising at about one
  second, staggered in 100ms steps; the carousel blooms from scale 0 at
  about 1.2 seconds; everything is settled by about 4.1 seconds.
- The clock shows the current local time with seconds and ticks every second
  without layout jitter.
- Dragging the carousel rotates the ring and it settles with a card flat in
  the centre; clicking a side card centres it; clicking the centred card
  navigates to its fictional case route; arrow keys rotate the ring.
- Hovering a card produces only the subtle 400ms spring lift; hovering links
  only darkens them from half black to black.
- Only the seven palette colours appear anywhere, including focus states and
  placeholder fills; all text is 12px medium grotesque.
- No banner, popup, headline, caption, button, or extra copy exists anywhere
  in the DOM.
- With reduced motion enabled, the final layout appears immediately.

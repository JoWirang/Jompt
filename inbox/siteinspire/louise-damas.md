---
title: Maison Corvella — Jewellery and Objects Made by Hand
sourceUrl: https://louisedamas.fr/fr-int
siteType: Fashion & Beauty
author: agot
tags: jewellery, e-commerce, editorial, handmade, product-grid
---

# Maison Corvella — Jewellery and Objects Made by Hand

## Role

You are a senior front-end engineer and interaction designer rebuilding a
small, editorial jewellery shop as a single self-contained page. You care
about restraint: white space, one pale blue, black condensed type, product
photography doing the talking, and motion that is quick, quiet and exact.
You do not invent a louder brand than the one specified here. Every value
below — colour, size, duration, easing — is a requirement, not a suggestion,
and where a value is labelled as measured you reproduce it to the
millisecond and to the pixel.

## Goal

Build the complete homepage of Maison Corvella, a fictional house that makes
jewellery and small objects by hand in its own workshop. The page must feel
like a printed lookbook that happens to be a shop: a rotating announcement
bar, an oversized wordmark header that turns solid on scroll, a full-bleed
hero image, a three-column collection grid of eight pieces with hover image
swaps, a row of material promises, a newsletter block, and a pale-blue
footer. A slide-in basket drawer, a mega-menu, a search overlay and a
cookie notice complete the chrome. The result is one page, fully responsive,
with the motion system in section 8A implemented exactly as tabled.

## Rules

- Fictional brand only. The house is Maison Corvella; every product name,
  price and sentence in this specification is invented for the build. Do not
  copy copy, names or prices from any real shop.
- Prices are written as amounts in words in this document (for example "two
  hundred and twenty-five"). In the built page you may render them as plain
  numerals with no currency symbol, because the fictional shop shows bare
  numbers beside each piece. Never add a currency symbol or code.
- All photography is labelled placeholder media: use neutral studio-style
  placeholder images of jewellery on plain backgrounds, each with honest alt
  text naming the fictional piece. Never reproduce a real photograph of a
  person, a real product shot, or a real logo.
- No webfont licence is assumed. Use the free alternatives named in section
  1 and match the metrics (condensed, uppercase, wide letter-spacing) rather
  than hunting for the original typefaces.
- Motion is implemented with CSS transitions and the Web Animations API
  only; no animation library is required, and a free equivalent for every
  effect is plain CSS. Honour prefers-reduced-motion as specified in
  section 8A and the Responsive section.
- Interactive states that cannot be triggered in the capture environment
  (mega-menu open, search overlay, basket drawer with items, quick-add) are
  specified from measured stylesheet and script values and labelled as such
  in the motion table. Build them anyway; do not drop a state because it was
  not filmed.
- Accessibility is part of the design: visible focus outlines, aria labels
  on icon buttons, a skip-to-content link as the first focusable element,
  and announcement rotation that pauses for reduced-motion users.

# Replica Specification

## §1 Palette and type

Palette (measured custom properties, reproduced exactly):

- Ink black #1D1D1B — primary text, buttons, footer text on blue.
- Pure white #FFFFFF — page background, header text over the hero, button
  text on black.
- Signal red #E61120 — sparing accent only: sale or pre-order flags and the
  small basket dot. Never a background field.
- Pale powder blue #BACBDD — the signature field colour: mega-menu
  background, mobile menu background, footer background, newsletter band
  tint. This one colour carries the whole identity; do not substitute a
  grey-blue of your own.
- Pale lemon #FEF5BE — occasional highlight behind a badge or announcement
  variant; use at most once above the fold.
- Warm beige #CCC1A5 — secondary tint for object-category tiles and image
  placeholder backgrounds.
- Mid grey #828282 — secondary text, finish lines under product names,
  disabled states.
- Light grey #F0F0F0 — hairlines, image wells while placeholders load,
  input borders at rest.

Type system. Two families only. The text family is a neutral grotesque
(free alternative: Archivo or Inter, weights 400 and 500) used at 14px and
16px with 125 percent line-height. The display family is a condensed
grotesque (free alternative: Oswald or Archivo Narrow, weights 500 and 700)
used uppercase with letter-spacing between 0.08em and 0.15em for navigation,
buttons, prices and headings. Buttons are 40px tall, 20px condensed bold,
0 20px padding, letter-spacing 0.15em, border-radius 0 — square corners
everywhere; nothing on this page is rounded except the basket count dot.
Spacing scale: 5px, 10px, 20px, 25px, 30px, 40px, 60px. Section padding is
40px top and bottom on desktop. Header height 76px desktop, 61px mobile;
header padding 40px horizontal, gap 30px between groups (20px mobile); the
wordmark is 22vw wide capped at 330px, 20px tall on mobile. The basket
drawer is 450px wide with a soft shadow of -2px 0 10px at ten percent
black. Product grid: three pieces per row on desktop.

## §2 Announcement bar

A slim bar pinned above the header, black text on white (one variant may
use the pale lemon #FEF5BE). Three messages rotate: "Customs duties and
taxes covered on every order", "Free collection-point delivery on orders
over a modest threshold", and "Pay in three interest-free instalments".
Only one message is visible at a time, centred, 14px regular text. Rotation
is the page's signature motion and was captured live: the outgoing message
animates for 250ms with cubic-bezier(0.55, 0.055, 0.675, 0.19) and the
incoming message for 400ms with cubic-bezier(0.215, 0.61, 0.355, 1), both
via the Web Animations API with no delay — a fast, slightly accelerating
exit and a longer, decelerating entrance. Cycle every four to five seconds;
pause on hover and entirely under reduced motion, where the first message
simply stays.

## §3 Header and mega-menu

The header overlays the hero transparently with white text, then becomes a
solid white bar with ink-black text once the page scrolls, and hides on
scroll down / reappears on scroll up. Left: primary navigation — Jewellery,
The House, Engraving, Gift Guide. Centre or left-of-centre: the oversized
condensed wordmark "MAISON CORVELLA". Right: language and region selectors
(English; International, Europe, United Kingdom as text options, no codes),
Search, and Basket with a count dot. Hovering "Jewellery" opens a mega-menu
on the pale blue #BACBDD field with four columns: Categories (Earrings,
Necklaces, Rings, Bracelets, Objects, Gold, Silver, View All), Highlights
(Gift Card, Best Sellers, The Personalisable Pieces), Editorial, and The
House (The House, Manifesto, Wear What Makes Sense, The Jewellery, Caring
for Jewellery, Revaluing a Piece). Column headings are small condensed
uppercase; links are 16px regular with the underline-grow hover in section
8A. The dropdown panel carries a 250ms ease-in-out transform with a 50ms
delay on its backdrop layer, so the field settles a beat after the panel.
On mobile the header collapses to burger, wordmark and basket; the mobile
menu is a full-height pale-blue panel with the same link groups stacked,
plus Language and Country rows at the foot.

## §4 Hero

Full-viewport-width editorial image placeholder: hands wearing stacked
rings against a pale background, labelled as placeholder media, with no
text over it except the transparent header. There is no hero headline, no
call-to-action button and no video — the served page contains no video
element, and the only moving-image references in code belong to the shop
platform's own assets, so do not add a hero film. The image well is light
grey #F0F0F0 while loading and the image fades in over 200ms ease-in-out.
Below the fold the page goes straight to the collection; resist adding a
marketing band the original does not have.

## §5 The Collections grid

Section heading "THE COLLECTIONS" in condensed uppercase, modest size
(22px on mobile, captured live), left-aligned with 40px page padding. Eight
product cards in three columns (the eighth begins a third row; the grid
does not force symmetry). Each card: a tall portrait image well with two
stacked placeholder images — primary on top, secondary beneath — then the
piece name in 16px, a finish line in mid grey #828282, and the bare-number
price. On hover the primary image fades to opacity 0 revealing the
secondary, both layers transitioning opacity over 300ms ease (captured
live on the grid images). The eight fictional pieces, finishes and amounts
in words:

1. Two-Tone Hoops — silver-plated and twenty-four-carat gold finish — two
   hundred and twenty-five.
2. The Domed Pendant — twenty-four-carat gold finish — one hundred and
   ninety-one.
3. The Pearl Drop Earrings — twenty-four-carat gold finish — one hundred
   and seventy-eight.
4. The Twisted Hoops, twenty millimetres — twenty-four-carat gold finish —
   one hundred and fifty-seven.
5. The Kernel Necklace — silver-plated finish — two hundred and forty-six.
6. The Hammered Bracelet — twenty-four-carat gold finish — two hundred and
   thirty-two.
7. The Irregular Ring — silver-plated finish — one hundred and
   seventy-eight.
8. The Stitched Necklace — twenty-four-carat gold finish — two hundred and
   sixty-six.

A quick-add button may appear on card hover, rising with opacity and
transform over 200ms ease-in-out, its icon nudging on its own 200ms
transform. Pre-order pieces carry a small red #E61120 flag in condensed
uppercase. Cards are links; the whole card is clickable, with a visible
focus outline in ink black offset by 2px.

## §6 Material promises and newsletter

Under the grid, a quiet three-item row in condensed uppercase: "Recycled
materials", "Certified gold", "Re-gilding service" — text only, separated
by hairlines, no icons larger than 20px. Then the newsletter block:
heading "Newsletter", one sentence inviting the reader to receive early
access to collections, inspirations and exclusive news, with ten percent
off a first order, an email input (placeholder address written with a
reserved example domain, for instance atelier@maison-corvella.example, and
never placed at the end of a sentence) and a square black subscribe button
labelled "SIGN UP". Input border transitions border-color over 100ms
ease-in-out on focus; the floating label moves with opacity and transform
over 200ms ease-in-out. Submitting shows an inline confirmation; there is
no modal.

## §7 Basket drawer, search, cookie notice, footer

Basket drawer: slides from the right, 450px wide, white, shadow -2px 0
10px at ten percent black, transform transition 300ms
cubic-bezier(0.4, 0, 0.2, 1) from translateX(100%) to 0. Empty state:
"Your basket is empty" and a link "Explore our pieces". A gift-wrap toggle
row offers "ADD A GIFT BAG" at two units. A "YOU WILL ALSO LIKE" rail shows
five recommendation cards (a bookmark, a bag charm, a ring, earrings, the
two-tone hoops) at two-and-a-half visible, each with a 128px by 160px
image, 12px rail heading, 16px title and 13px price; amounts in words:
eighty-nine, one hundred and three, one hundred and ninety-one, two
hundred and sixty-six, two hundred and twenty-five. Search opens a
full-width overlay under the header with a large input and popular terms;
its close button transitions all properties over 200ms ease-in. A cookie
notice sits bottom-left with "Accept" and "Refuse" buttons of equal weight;
it fades in over 250ms ease. Footer on pale blue #BACBDD with ink text,
four columns: Help (FAQ, Contact, Returns, Account), The House (Manifesto,
Philosophy), Follow Us (one social link, text only), Information (Terms,
Legal Notices, Cookies). Footer links use the faded-link colour transition,
200ms ease-in-out.

## §8A Motion Table

Sources are labelled CDP (captured rendered animation events), CSS
(measured in the stylesheet) or JS (measured script literals). CDP outranks
CSS, which outranks JS. Capture honesty: the standard load-wait capture
timed out on this heavy shop page; the successful capture used a
domcontentloaded navigation with mouse-move, hover and scroll interaction,
and recorded forty-nine animation events. Of those, the announcement
rotation (forty events), product-image opacity (four), header transform
(one), cookie/dialog fade (two) are genuine page motion; two events were a
third-party newsletter popup fade and are excluded from this specification.
No live browser observation was available to the author; states not
triggered during capture are CSS- or JS-measured and labelled so.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------------------------|--------|--------|
| 1 | Timer, every 4–5s | Announcement message exit, opacity/transform | visible → hidden, slight rise | 250ms / 0ms / — | cubic-bezier(0.55, 0.055, 0.675, 0.19) | CDP |
| 2 | Timer, same cycle | Announcement message enter, opacity/transform | hidden, slight offset → visible | 400ms / 0ms / — | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP |
| 3 | Card hover | Product primary image, opacity | 1 → 0 (secondary revealed) | 300ms / 0ms / — | ease | CDP |
| 4 | Card hover end | Product primary image, opacity | 0 → 1 | 300ms / 0ms / — | ease | CDP |
| 5 | Scroll down past header | Header bar, transform | translateY(0) → translateY(-100%) hidden state | 300ms / 0ms / — | ease | CDP |
| 6 | Page load | Cookie notice, opacity | 0 → 1 | 250ms / 0ms / — | ease | CDP |
| 7 | Dialog open | Dialog panel, transform | offset → resting | 250ms / 0ms / — | ease | CDP |
| 8 | Scroll | Announcement + header sections, transform | shown → tucked | 250ms / 0ms / — | ease-in-out | CSS |
| 9 | Scroll state change | Header background, colour, border, shadow | transparent/white text → white/ink text | 200ms / 0ms / — | not stated (default ease) | CSS |
| 10 | Scroll state change | Header transform (compact) | resting → compact | 150ms / 0ms / — | ease-in-out | CSS |
| 11 | Nav hover | Primary nav item underline, transform scaleX | 0 → 1 | 200ms / 0ms / — | ease-in-out | CSS |
| 12 | Mega-menu open | Dropdown backdrop, transform | offset → resting | 250ms / 50ms / — | ease-in-out | CSS |
| 13 | Link hover | Text link underline, background-size | 0% → 100% width | 300ms / 0ms / — | ease-in-out | CSS |
| 14 | Link hover | Faded link, colour | mid grey → ink | 200ms / 0ms / — | ease-in-out | CSS |
| 15 | Button hover | All buttons, all properties | resting → hover fill | 200ms / 0ms / — | ease | CSS |
| 16 | Card hover | Quick-add button, opacity + transform | hidden, lowered → visible, resting | 200ms / 0ms / — | ease-in-out | CSS |
| 17 | Card image load | Product card image, opacity | 0 → 1 | 100ms / 0ms / — | ease-in-out | CSS |
| 18 | Basket open/close | Basket drawer, transform | translateX(100%) → 0 | 300ms / 0ms / — | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 19 | Overlay close hover | Close buttons (modal, drawer, popover, search), all | resting → hover | 200ms / 0ms / — | ease-in | CSS |
| 20 | Accordion toggle | Accordion icon, transform rotate | 0deg → 180deg | 200ms / 0ms / — | not stated | CSS |
| 21 | Plus toggle | Animated plus bars, transform + opacity | plus → minus | 250ms / 0ms / — | ease-in-out | CSS |
| 22 | Input focus | Text input border-color | light grey → ink | 100ms / 0ms / — | ease-in-out | CSS |
| 23 | Input focus/filled | Floating label, opacity + transform | placeholder position → raised | 200ms / 0ms / — | ease-in-out | CSS |
| 24 | Checkbox toggle | Checkbox background + border colour | white → ink | 200ms / 0ms / — | ease-in-out | CSS |
| 25 | Switch toggle | Switch track background; knob transform | off → on | 200ms / 0ms / — | ease-in-out | CSS |
| 26 | Tooltip hover | Tooltip bubble, opacity + visibility + scale | hidden → shown | 100ms / 0ms / — | ease-in-out | CSS |
| 27 | Gallery nav hover | Previous/next buttons, opacity + transform + visibility | dimmed → full | 150ms / 0ms / — | ease-in-out | CSS |
| 28 | Slideshow change | Page dots, opacity + background | inactive → active | 250ms / 0ms / — | not stated | CSS |
| 29 | Progress update | Progress bar fill, transform scaleX | previous → new fraction | 450ms / 0ms / — | ease-in-out | CSS |
| 30 | Lightbox open/close | Lightbox chrome, opacity + transform | hidden → shown | 300ms / 0ms / — | cubic-bezier(0.4, 0, 0.22, 1) | CSS |
| 31 | Circle button hover | Button icon slide, animation | resting → nudged → resting | 350ms / 0ms / — | ease-in-out, forwards | CSS |
| 32 | Hotspot idle | Shop-the-look hotspot ring, scale + opacity ping | small, opaque → large, transparent, alternate | 2000ms / 0ms / — | ease-in-out, infinite alternate | CSS |
| 33 | Quantity change | Quantity input opacity (delayed settle) | dimmed → full | 200ms / 200ms / — | ease-in-out | CSS |
| 34 | Basket add | Basket count dot, transform scale | 1 → pulse → 1 | 200ms / 0ms / — | ease-in-out | CSS |
| 35 | Locale open | Localisation chevron, transform rotate | 0deg → 180deg | 200ms / 0ms / — | not stated | CSS |
| 36 | Scripted reveals | Theme script duration literals | various entrances | 150ms, 200ms, 250ms, 300ms, 400ms, 500ms, 600ms, 800ms / — / — | theme default | JS |

Census behind the table: one hundred and six transition declarations and
nine animation declarations were measured in the served stylesheets;
durations cluster at 200ms (seventy-six mentions), 300ms (twenty-four),
250ms (seventeen), 150ms (fourteen) and 100ms (eight), with ease-in-out the
dominant easing (sixty-two mentions) ahead of plain ease (twenty-nine) and
cubic-bezier(0.25, 0.46, 0.45, 0.94) (thirteen). Spinner, skeleton and
checkout-loading keyframes exist in the platform CSS and are deliberately
excluded: they are loading artefacts, not page motion. Four
prefers-reduced-motion blocks exist in the source; in the build, reduced
motion disables announcement rotation, image crossfades become instant
swaps, the drawer appears without sliding, and the hotspot ping stops.

## Responsive

Breakpoints measured in the stylesheet: 700px (the dominant switch,
sixty-eight queries), 1000px (thirty-two), 1150px, 1400px, plus minor
480px, 749px, 768px and 1120px rules. Behaviour: above 1000px, three
product columns, full nav, 76px header, 40px page padding. Between 700px
and 1000px, two product columns, nav condenses, wordmark stays 22vw.
Below 700px, one-to-two product columns (two for the collection grid, one
for editorial), 61px header with burger and 20px wordmark, mobile menu on
the pale-blue field, basket drawer full-width up to 450px, footer columns
stack. Captured mobile evidence: at a 390 by 844 viewport the collection
heading renders at 22px and there is no horizontal overflow. Touch targets
stay at least 40px tall (the button height), hover-only reveals (secondary
image, quick-add) must also trigger on focus-within so keyboard and touch
users reach the same states.

## What does not exist

No hero video, no autoplay media, no parallax, no scroll-jacking, no
carousel on the homepage, no rounded cards, no drop shadows except the
basket drawer's, no gradient fields, no dark mode, no price currency
symbols, no customer reviews, no pop-up discount modal (the cookie notice
and the excluded third-party newsletter popup are the only overlays at
load), and no animation library — every effect above is CSS or Web
Animations. Do not add a "shop the look" section to the homepage even
though its hotspot keyframes exist in the theme CSS; that component was
not present in the served homepage markup.

## Build

Single-page build, semantic landmarks (header, nav, main, footer), skip
link first. Structure: announcement bar; header with mega-menu; hero figure
with labelled placeholder; collections section with eight cards; promises
row; newsletter section; footer; basket drawer, search overlay and cookie
notice as fixed layers with focus trapping when open. Implement rotation
with the Web Animations API using the exact 250ms and 400ms easings in rows
1 and 2; everything else with CSS transitions from the table. Images are
labelled placeholders with width and height attributes to prevent layout
shift, lazy-loaded below the fold. No external requests beyond the two
free font families; no analytics, no third-party embeds. Keep total custom
CSS under roughly forty kilobytes; the design's discipline is the point.

## Verify

Check, in order: announcement rotation timing and easings match rows 1–2
and pause under reduced motion; header turns solid and hides/reappears on
scroll with the 300ms ease transform; mega-menu opens on the #BACBDD field
with the 50ms-delayed backdrop; all eight cards crossfade on hover and on
focus-within at 300ms ease; prices render as bare numerals with no currency
symbol anywhere; basket drawer slides 300ms cubic-bezier(0.4, 0, 0.2, 1)
and traps focus; newsletter input focus border is 100ms ease-in-out;
footer is pale blue with four columns; at 390px wide there is no horizontal
overflow and the collection heading is 22px; keyboard-only traversal reaches
every link, button and card with a visible outline; and a text search of
the built page finds no real brand name, no real product name and no
currency symbol.

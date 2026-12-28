---
title: Pinkledger — A Menswear Index in Bracketed Rows
sourceUrl: https://visualsociety.ch/
siteType: Fashion & Beauty
author: agot
tags: menswear, entry index, filter tabs, brutalist, pink accent
---

# Pinkledger — A Menswear Index in Bracketed Rows

## Role

You are a senior front-end engineer recreating a deliberately anti-polished
fashion index: a single long page that behaves like a spreadsheet crossed
with a gallery wall. Work in plain HTML, CSS and vanilla JavaScript unless
the host project already has a framework, in which case keep the same
structure, class names and timings inside that framework. Every photograph
is a labelled placeholder box naming the intended shot; never hotlink a
real image, never name a real person, label, school, city or collaborator,
and never reproduce real product codes.

## Goal

Build a menswear label homepage that is really one enormous filterable
index. A black intro poster covers the screen on arrival, then slides away
upward to reveal a white page whose entire body is a stack of hairline rows:
each row is one entry — a statement, a product, a catwalk show, a campaign,
a press clipping, an event or a research note — with its metadata set in
small bracketed text on the left and a strip of images on the right. A fixed
tab bar across the top switches the organising principle of the index:
content type, shop, location, collaborator, search, about. The aesthetic is
raw system text, black on white, with one violent pink accent used for
checks, prices, buttons and the loading veil behind the intro.

## Rules

- Fictional content only: the label is Pinkledger, and every entry title,
  collaborator, place, category and price in this specification is invented
  and must stay invented in the build.
- Write every price in words, for example sixty-five credits, never with a
  currency symbol or a currency code.
- Contact links use the reserved example domain and are never the final
  token of a sentence; write to studio at pinkledger dot example for
  enquiries, in words, or link the words Send a digital love letter
  instead.
- No telephone numbers anywhere.
- Placeholder media only: each image cell is a flat box with a centred label
  naming the shot, for example Placeholder — hooded coat, front, on white.
- Bracketed labels are the house style: interactive text is wrapped in
  square brackets, selected filters carry a check mark inside the brackets,
  and links that leave the index keep their brackets too.
- Do not add a cookie banner, newsletter pop-up, chat widget, hero carousel
  or marketing headline; the index itself is the homepage.
- Respect prefers-reduced-motion in every animation described below; the
  reference ships no reduced-motion stylesheet of its own, so the fallback
  behaviour specified here is a requirement, not an option.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and inline variables:

- Page background: #FFFFFF. Body text: #000000. The design is black on
  white almost everywhere.
- Accent pink, the single brand colour, defined once as a custom property:
  #FF149C. Used for the check marks in selected tabs, prices, the add-to-cart
  pill, size-guide close button, map tooltips, the veil behind the intro
  poster and hover states on product links.
- Intro poster background: #000000, with white text.
- Greys for secondary interface chrome only: #333333, #424242, #585858,
  #757575, #AAAAAA for disabled option pills, #CCCCCC for disabled outlines,
  #F4F4F4 for the faintest panel wash.
- Shadows are soft black at low alpha: rgba(0, 0, 0, 0.08),
  rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.18) and rgba(0, 0, 0, 0.25); the
  size-guide modal backdrop is rgba(0, 0, 0, 0.6).
- Hairlines between index rows are 1px black at full strength; the rawness
  is intentional, do not soften them to grey.

Typography:

- One typeface for everything: a compact grotesque served as an embedded
  font in the reference; substitute a neutral grotesque stack — Helvetica
  Neue, Arial, Helvetica, sans-serif — at a single weight, and let size and
  brackets do all the hierarchy work. No serif, no display face, no italics
  except where a title itself is quoted.
- The dominant size token is 0.753rem, about 12px, used for row metadata,
  tabs, filters and buttons; line-height about 1.35.
- Entry titles sit at the same small size as their metadata; nothing on the
  index page is large. The only big type is inside the intro poster and in
  a hidden page heading (the semantic h1 is visually hidden, display none,
  roughly 10.5px when measured rendered at mobile width).
- Fluid sizes appear in a few places: 0.7vw, 0.9vw and 1.1vw for dock and
  poster text; two display tokens of 3.01205rem and 6.0241rem exist for
  oversized numerals in detail views.
- Text is left-aligned, never justified, never letterspaced beyond the
  natural grotesque fit; uppercase is used sparingly, mainly in file-type
  filter labels kept lowercase as .jpg, .png, .jpeg and .mp4.

Layout constants: the tab bar is fixed to the top, about 40px tall, split
into equal columns; index rows are full width with 1rem horizontal padding;
each row is roughly 74px tall on desktop before its image strip expands the
rhythm; the page is very long — about 12069px at 1920 by 1000 and about
41631px at 390 by 844 in the reference capture — because the index holds
well over a hundred entries. The build should seed at least sixty fictional
entries so the scroll feels endless, generated from a data array.

## §2 Intro poster

On first load a fixed full-screen poster covers everything: black
background, z-index above the page, with a full-bleed placeholder image of
a campaign photograph, a centred text block and a foot line. Behind it,
while it loads, the page veil is solid accent pink #FF149C, so the reveal
sequence reads pink, then black poster, then the poster slides up and away
to expose the white index. The poster content: a welcome line naming the
fictional label, two half-width choices side by side — Browse the index and
Go shopping — each revealing a pink pill button on hover, three small
down-arrow glyphs, and a foot note explaining that the project is made
independently without outside funding and that every click, share and
purchase means a lot, ending with an invitation to send a digital love
letter or follow the label. A round white close button with a pink cross
sits at the top right. The poster dismisses itself after a short dwell or
immediately on either choice or the close button; the centre and foot text
fade and rise first, then the whole sheet translates up off screen. It
shows once per session; a reload in the same session goes straight to the
index. Under reduced motion the poster is simply absent and the index is
shown directly.

## §3 Tab bar

Fixed to the top of the viewport, white background, hairline bottom border,
seven equal columns on desktop: a logo cell with the wordmark Pinkledger in
small black text, then tabs labelled [check] Content Type, [check] Shop,
[check] Location, [check] Collaborator, [check] Search, [check] About, and
a cart cell reading 0 Cart. The active tab keeps its check mark in accent
pink; inactive tabs show the bracket and check in black at reduced
emphasis. Clicking a tab re-organises the index below and swaps the filter
row; the cart cell opens a cart drawer. On mobile the bar collapses to a
single [check] Menu tab plus the cart cell, and the menu opens as a
full-screen overlay that inverts the page behind it — the reference applies
a negative filter with a black veil while the menu is open, so implement
the overlay with a black background and white bracketed links to match the
inverted feel.

## §4 Filter row

Directly under the tab bar, a filter strip for the active organising
principle. For Content Type the options are [check] Statement, [check]
Product, [check] Catwalk, [check] Campaign, [check] Press, [check] Event,
[check] Research, then the file-type group [check] .jpg, [check] .png,
[check] .jpeg, [check] .mp4. Every option starts checked; unchecking one
hides matching rows instantly and the check mark disappears from its
brackets, leaving empty brackets. Location filters list fictional cities,
collaborator filters list fictional partner names, Shop filters list
categories, Search reveals a text input that filters rows by title as the
visitor types, and About replaces the index with a statement panel. Filters
combine with AND logic across groups. The strip wraps to two or three lines
on mobile and stays sticky under the tab bar while scrolling.

## §5 Index rows

The body of the page is one long list of entry rows. Each row is a link-like
block with a hairline top border, laid out as metadata left, images right:

- Metadata column, about forty percent width, small text in label-value
  pairs: Content type then its value; Location then a fictional city and
  country code; Collaborators then a fictional name or blank; Year then a
  four-digit year between 2018 and 2026. Product rows instead show Content
  type Product, Category, Price in words in accent pink, and Buy with an
  Add to cart pill button.
- Title line under the pairs, for example Research “Embroidery Lab” —
  Software, Campaign “Shared Statement with a fictional mill”, Catwalk
  “Adapt” — Looks, Press “Album cover”, Event “Workshop number one”, or a
  product name such as Product Atelier T-shirt — Black.
- Image strip on the right: a horizontal row of small placeholder cells,
  each labelled with its shot, lazy-loaded as the row approaches the
  viewport; rows carry between one and eight cells, and the strip can
  overflow horizontally within the row without widening the page.
- Hovering a row tints its title pink and slightly lifts the image strip
  shadow; clicking a row opens its detail view.

Seed the data array with at least sixty entries mixing all seven content
types, years 2018 to 2026, a dozen fictional locations and a dozen fictional
collaborators, so every filter has something to hide and show. Product
entries need a category from T-shirts, Shirts and Tops, Hoodies and
Sweatshirts, Jackets and Coats, and a price in words between sixty-five and
two thousand three hundred credits.

## §6 Detail view and buy block

Opening an entry replaces the index with a detail layout: a sticky left
column with the metadata pairs, title, a paragraph of fictional description
and, for products, a buy block; a right column of large placeholder images
stacked vertically. The buy block has option groups (size, colour) rendered
as pill buttons: white with a pink inset ring and pink text when available,
solid pink with white text when selected, grey struck-through text when
sold out. Below them a full-width pink pill Add to cart button, maximum
width 22rem, white text, padding 0.7em by 1.4em, border radius 2rem; hover
drops opacity to 0.85. When the selected variant is sold out the buy button
is replaced by a Notify me pill that expands an email row with a pink-ringed
input and a solid pink submit pill. A size-guide link opens a centred modal:
white box, radius 1rem, max width 42rem, placeholder chart image, pink pill
close button at top right, over a rgba(0, 0, 0, 0.6) backdrop. Under the buy
block, a You may also like rail of small product cards, 5.2rem wide each,
image aspect ratio 4 to 5, two-line clamped name, pink price, horizontal
scroll with the scrollbar hidden. A back link in brackets returns to the
index with filters and scroll position restored.

## §7 Location view, cart and footer

The Location tab can switch the index to a map panel: full width, height
calc(100vh minus 9rem), minimum 420px, white background, with fictional
country shapes as flat placeholder polygons and pink pill tooltips naming
each city; zoom controls are square with pink glyphs. If a real map library
is unavailable, draw a simple labelled placeholder panel with the city list
— the layout contract matters more than cartography. The cart drawer slides
from the right with line items whose thumbnails sit in white rounded cells
(radius 0.6rem) so transparent and photographic placeholders render alike,
quantity steppers, a subtotal in words and a pink checkout pill. The page
footer is minimal: one hairline, the label name, bracketed links to About,
Statement and Contact, and a small print line. There is no newsletter form
in the footer.


## §8A Motion Table

Capture disclosure: the reference page was measured with rendered animation
capture in a real browser engine plus stylesheet and script dissection. A
plain load-and-scroll capture recorded zero animation events, because the
only choreographed motion is the intro poster leaving; a second variant
with scripted hover over tabs and rows and clicks on the tab bar recorded
five genuine events, all from the intro sequence, and those five anchor the
table. No consent, loader, spinner, skeleton or player artefacts were
counted. Sources are labelled per row: CDP rendered means observed running
in the browser, CSS measured means read from the stylesheet, JS literal
means a value found in script. Trust order: CDP rendered first, then CSS
measured, then JS literal. Where rendered and declared values differ, both
are recorded.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Intro poster dwell ends, or visitor picks Browse, Shop or close | Whole poster sheet, transform translateY | translateY 0 to translateY minus 100 percent | 850ms, delay 0, no stagger | cubic-bezier(0.7, 0, 0.2, 1), rendered and declared identical | page scroll locked until the sheet leaves, then released | plain CSS transition with will-change transform; free alternative Web Animations API, no library needed | poster never appears; index shown directly | CDP rendered, 1 event |
| 2 | Poster begins leaving | Poster centre text block, opacity and transform | opacity 1 to 0, translateY 0 to minus 2rem | 500ms, delay 0 | ease, rendered and declared identical | none | CSS transition on poster children | no poster, no fade | CDP rendered, 2 events |
| 3 | Poster begins leaving | Poster foot line, opacity and transform | opacity 1 to 0, translateY 0 to minus 2rem | 500ms, delay 0 | ease | none | CSS transition | no poster, no fade | CDP rendered, 2 events |
| 4 | Poster leaving phase, first stage | Poster children, opacity and transform | opacity 1 to 0, translateY 0 to minus 1.5rem | 350ms, delay 0 | ease | none | CSS transition; the 500ms row above is the second stage when the sheet itself moves | instant | CSS measured |
| 5 | Poster media starts playing | Black cover over poster media, opacity | 1 to 0 | 800ms, delay 0 | ease (declared as a bare duration, so the default ease applies) | none | CSS transition | cover removed instantly | CSS measured |
| 6 | Hover either half of the poster | Pink pill button inside that half, opacity | 0 to 1 | 250ms, delay 0 | ease (bare duration) | none | CSS transition | button always visible | CSS measured |
| 7 | Hover an index row or product card | Row and card shadow, box-shadow | flat to soft black shadow at 15 to 18 percent alpha | 300ms, delay 0 | ease | none; rows do not reveal on scroll | CSS transition; alternative none needed | shadow swaps instantly | CSS measured, 9 declarations plus prefixed twins |
| 8 | Filter toggle, tab switch, generic state change | Affected element, all properties | previous state to new state | 200ms, delay 0 | ease | index reflows in place, scroll position kept | CSS transition | instant reflow | CSS measured, 6 declarations |
| 9 | Expanding row image strip or dock | Width of the expanding element | collapsed width to expanded width | 200ms, delay 0 | ease | horizontal only | CSS transition | instant | CSS measured, 6 declarations |
| 10 | Menu overlay or panel state change | Panel, all properties | closed to open | 300ms, delay 0 | ease | page behind inverts and scroll locks | CSS transition | instant | CSS measured, 4 declarations |
| 11 | Image cell hover | Placeholder cell, filter | none to slight contrast lift | 150ms, delay 0 | ease | none | CSS transition | instant | CSS measured |
| 12 | Detail image or tooltip appears | Element, opacity | 0 to 1 | 200ms, delay 0, transform held at 0ms so only opacity moves | ease-in-out for opacity | none | CSS transition | instant | CSS measured |
| 13 | Video or media popup inside a detail view | Popup, opacity and transform translateY | opacity 0.5 to 1, translateY 10px to 0 | 200ms, delay 0 | ease | none | CSS keyframes from the embedded player skin; free alternative plain CSS keyframes with the same values | instant | CSS measured |
| 14 | Media fade-in inside a detail view | Media element, opacity | 0 to 1 | 300ms, delay 0 | ease | none | CSS keyframes | instant | CSS measured |
| 15 | Player progress shimmer, only if a video entry is built | Progress bar background position | offset to 0, looping | 1000ms, delay 0, infinite | linear | none | CSS keyframes | static bar | CSS measured |
| 16 | Dock or gallery item resize | Height and width together | old box to new box | 350ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | none | CSS transition | instant | CSS measured |
| 17 | Map country shape hover or menu-open inversion | Shape fill colour | white to black when the menu opens | 200ms, delay 0 | ease (bare duration) | none | CSS transition on SVG fill | instant | CSS measured, inline style |
| 18 | Scripted list or image choreography in detail views | Display images, transform and opacity via staggered tween | offset and transparent to settled | duration values in script are minified variables, not literals; a stagger helper is present but its step was not recoverable | easing passed as a variable, not recoverable | triggered on view open, not on scroll | a GSAP-style tween engine is bundled (staggerTo calls found); free alternative is the same stagger with the Web Animations API at 40ms steps | all items settled instantly | JS literal, partial: stagger helper confirmed, exact step not stated |

Notes for the builder: the index itself has no scroll-triggered reveal, no
parallax and no entrance stagger — rows are simply there, which is the
point of the design. The five rendered events are the whole choreography:
children fade and rise over 500ms ease while the black sheet exits upward
over 850ms cubic-bezier(0.7, 0, 0.2, 1). Everything else is small interface
feedback at 150ms, 200ms or 300ms ease. Lazy image cells load as rows near
the viewport; keep that behaviour with an intersection observer and a
200px root margin, but do not animate the cells in.

## Responsive

- Breakpoints measured in the stylesheet: 480px, 767px, 768px, 1023px and
  1024px, with wide-screen adjustments at 1600px, 1900px and 1901px. The
  main switch is 1024px: at and above it the seven-column tab bar and
  two-column detail layout apply; below it the menu tab, stacked detail
  layout and wrapped filter strip apply.
- At 390 by 844 the measured page was about 41631px tall with no horizontal
  overflow and the hidden h1 computed at about 10.542px; rows stack metadata
  above the image strip, the strip scrolls horizontally inside the row, and
  the filter strip wraps under the sticky tab bar.
- Product detail on mobile: description and guide move after the photos;
  the buy block stays with the metadata column; option pills wrap with
  0.4em gaps; the add-to-cart pill stays full width up to 22rem.
- The intro poster halves stack vertically on narrow screens with the
  choices as full-width rows and their pink pills always visible, since
  hover does not exist on touch.
- Tap targets: tabs and filter options keep at least 40px height even
  though their text is about 12px.

## What does not exist

- No hero headline, marketing banner, carousel, lookbook slideshow or
  campaign film on the homepage; the intro poster is the only full-screen
  moment.
- No newsletter signup, discount pop-up, chat widget or cookie banner in
  the recreated design; consent artefacts are never replicated.
- No breadcrumbs, pagination or load-more button; the index is one
  continuous scroll with filters doing all the narrowing.
- No star ratings, reviews, wishlist hearts or recently-viewed rail.
- No serif type, no rounded cards, no drop shadows on rows at rest, no
  gradient backgrounds; black, white and one pink carry the whole page.
- No scroll-triggered reveals, parallax, cursor follower or page-transition
  effect beyond the intro sheet.
- No real photography, real labels, real cities, real collaborators or real
  product codes; every visual and name is fictional or a labelled
  placeholder.

## Build

Build one self-contained page: a data array of fictional entries rendered
into index rows; tab state that re-organises and re-filters the list;
filter state with bracketed check toggles combining across groups; a search
input filtering by title; an about panel; a detail view with buy block,
variant pills, sold-out notify form, size-guide modal and suggestion rail;
a cart drawer with in-memory line items; a location panel with placeholder
shapes and pink tooltips; and the intro poster shown once per session with
the pink veil, child fade at 350ms then 500ms, and sheet exit at 850ms
cubic-bezier(0.7, 0, 0.2, 1). Keep the accent as one custom property,
#FF149C, referenced everywhere pink appears. Rows are real links or buttons
for keyboard use, filters are toggle buttons with aria-pressed, the poster
choices and close are buttons, Escape closes modal, drawer and menu, and
focus returns to the invoking control. Lazy-load placeholder cells with an
intersection observer; never animate them in.

## Verify

- Intro sequence: pink veil, black poster, children fade and rise, sheet
  exits upward over 850ms cubic-bezier(0.7, 0, 0.2, 1); second load in the
  session skips the poster.
- Tab bar has seven cells on desktop and collapses to menu plus cart under
  1024px; active tab check is #FF149C.
- Unchecking any filter hides matching rows instantly and empties its
  brackets; search narrows by title as text is typed.
- Rows show metadata pairs, a quoted title and a horizontal placeholder
  strip; product rows show a pink price in words and an add-to-cart pill.
- Buy block pills cover available, selected and sold-out states; sold-out
  swaps in the notify form; size-guide modal opens over a dark backdrop and
  closes on Escape.
- Prices appear only in words; no currency symbol or code anywhere; no
  telephone number; contact addresses never end a sentence.
- At 390 by 844 there is no horizontal overflow and the page is one long
  index; with prefers-reduced-motion emulated there is no poster and no
  element translates, fades or shimmers.
- Every image area is a labelled placeholder; no external image or logo is
  requested.

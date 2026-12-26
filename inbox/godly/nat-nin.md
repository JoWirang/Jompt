---
title: Maison Verrelle — The Art of Giving in Leather
sourceUrl: https://www.nat-nin.com/
siteType: Fashion & Beauty
author: agot
tags: leather goods, ecommerce, megamenu, product carousel, editorial video
---

# Maison Verrelle — The Art of Giving in Leather

## Role

You are a senior front-end engineer and art director building a single-page
storefront homepage for Maison Verrelle, a fictional leather-goods house.
Work only from this specification. Every name, product, price, place and
sentence in the build is invented for this exercise; do not import real
brand names, real product names, real photography or real copy from
anywhere else. Media are labelled placeholder boxes with the aspect ratio,
crop intent and colour note written inside the box, so a reviewer can see
exactly where photography or film would sit without any external asset.

## Goal

Reproduce the measured feel of a quiet, confident leather storefront: a
full-viewport film hero, a transparent fixed header that condenses on
scroll, an announcement line above it, a short centred title strip, one
featured-collection row of product cards whose image area is itself a small
carousel, one tall editorial image panel, a slim social strip, and a wide
white footer with a newsletter block. The page is deliberately sparse. Its
luxury comes from restraint, generous white space, hairline rules, small
uppercase labels and motion that is mostly underline, fade and slide work
in the two-hundred to five-hundred millisecond range. Total rendered height
at a 1920 by 1000 viewport is roughly three thousand three hundred and
eighty pixels, so the whole story is hero, title, products, editorial,
social strip, footer — nothing else competes for attention.

## Rules

- One self-contained page. No external fonts, images, video files, icon
  fonts or libraries are required to open it; use system fallbacks named in
  section 1 and placeholder boxes for every visual.
- Fictional everything: brand Maison Verrelle, products, people, prices,
  cities and copy are invented. Prices are written in words, for example
  two hundred and eighty-five credits, never with a currency symbol or
  currency code.
- Links and email addresses use the reserved example domain and are never
  the final token of a sentence, so no address is followed directly by a
  full stop.
- Motion values in section 8A are measured, not decorative guesses. Keep
  durations, delays and easings exactly as tabled, and label each row with
  its source exactly as written there.
- Honour reduced motion: every animation and transition in section 8A has
  a stated fallback. With reduced motion requested, the page must be fully
  usable, fully legible and free of looping movement.
- Keyboard and touch parity: megamenu, product-card arrows, wishlist
  hearts, quick-add buttons and footer links must all be reachable and
  operable without a mouse, with a visible focus ring of two pixels.
- Do not add sections that are listed under What does not exist. Restraint
  is part of the specification, not a gap to fill.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet and rendered page:

- Ink black #000000 — body text, headings, hairlines at full strength.
- Soft black #222222 — product progress fill and secondary emphasis.
- Charcoal #333333 and mid grey #555555 — muted labels and meta text.
- Silver grey #666666, border grey #CCCCCC, pale border #DDDDDD and
  hairline wash #EEEEEE — dividers, swatch rings and card edges.
- Pure white #FFFFFF — page ground, footer ground, header ground once
  condensed or hovered.
- Warm ivory #F8F2EE and blush ivory #F8F3F3 — alternate colour-scheme
  grounds for editorial and gift panels.
- Deep taupe contrast #D3AD94 and rose taupe #C9A2A2 — contrast grounds
  behind selected editorial blocks; text on them stays ink black.
- Translucent black overlays at fifty, thirty and ten percent opacity for
  image scrims, drawer shade and hairlines over photography.
- One functional accent only, a deep teal #108474, reserved for success
  or availability states; it never decorates headings or buttons.
- A warning yellow #FBCD0A appears only inside small system badges and is
  not part of the brand palette; do not use it decoratively.

Type: one geometric humanist sans for both headings and body, in the
spirit of Jost, falling back to a plain sans-serif stack. Weight is four
hundred almost everywhere; bold in this system is still four hundred, so
hierarchy comes from size, case and spacing rather than weight. A script
accent face in the spirit of Holland exists for a single handwritten-style
wordmark flourish and nowhere else. Measured sizes: large title sixty-five
pixels desktop and thirty pixels mobile; medium title thirty-six desktop
and twenty-four mobile; small title twenty-four desktop and eighteen
mobile; body large sixteen desktop and fourteen mobile; body medium
fourteen; body small twelve. The hero headline renders at forty pixels on
a fifty-six pixel line height in the captured desktop pass, uppercase,
letter spacing normal. Navigation labels are small uppercase; product
titles are fourteen to sixteen pixels, sentence case; prices are fourteen
pixels. Line height for body copy is one point four to one point six.
Never letterspace body copy; letterspacing is reserved for tiny uppercase
eyebrow labels at roughly point one two em.

Spacing and shape: header padding twelve pixels vertical and sixteen
horizontal, condensing to six pixels vertical. Announcement link padding
fourteen pixels vertical. Product overlay padding twelve pixels. Card
corners are square or near-square; this house does not use pill shapes
except for small badges. Shadows are minimal: a soft, low, wide shadow
under the open megamenu and cart drawer only, never under product cards
at rest.

## §2 Announcement bar

A slim bar sits above the header, separated by a hairline at eight percent
black. It carries one short fictional message about a last-minute gift
card, centred, fourteen-pixel text, fourteen pixels of vertical padding,
with a small arrow glyph after the words. On narrow screens the message
becomes a slow marquee: the text is duplicated, starts pushed fully to the
right with one hundred percent left padding, and translates to minus one
hundred percent over twenty seconds, linear, infinite, with a five-second
animation delay before the first pass. On desktop the message is static
and centred. The whole bar is one link to a fictional gift-card page at
gifts.example with a path, written so the address is never sentence-final.
Reduced motion stops the marquee and shows the static centred message.

## §3 Header and megamenu

The header is fixed, full width, layered above content, and begins
transparent over the hero film with white text and white icons. Its inner
row is a flex line: navigation groups on the left and centre, the wordmark
centred or left-of-centre at one hundred and ten pixels wide by thirty-
three tall, and utility actions on the right — search, account, wishlist
and basket, each an icon button with an accessible label. A language
switcher offers three fictional locale codes as small text links. Five
top-level entries structure the shop: New Arrivals, Bags, Small Leather
Goods, Gift Ideas and About. Each entry label carries a one-pixel
underline pseudo-element anchored to the right; at rest it plays the
shrink-to-right keyframes, and on hover or when selected it plays
grow-from-left, both five hundred milliseconds with fill forwards, so the
line sweeps in from the left and leaves toward the right. That underline
behaviour is the signature micro-interaction of the whole page and must be
exact.

Hovering or focusing a top-level entry opens a full-width megamenu panel
under the header: white ground, columns of links with small uppercase
column titles, a featured product or editorial placeholder at one side,
and a footer row inside the panel with a short reassurance line. Column
content is fictional: under Bags, for example, All Bags, Bestsellers,
Handbags, Shoulder Bags, Document Bags, Mini Bags and Pouches, Travel
Bags; under Small Leather Goods, Wallets, Coin Purses, Card Holders, Bag
Charms, Belts and Winter Accessories; under Gift Ideas, Gift Guide, Gift
Boxes, Gift Cards and Small Accessories; under About, Our Story, The
House, Our Commitments, Our Workshops, Care Guide and Loyalty Programme.
Opening the panel also flips the header from transparent to solid white
with ink text; the header background colour, padding and top offset all
transition over three hundred milliseconds ease-in-out. On scroll the
header condenses: vertical padding drops from twelve to six pixels,
navigation link font size eases to twelve pixels, and the wordmark shrinks
to eighty-eight by twenty-six pixels, all over three hundred milliseconds
ease-in-out. A glass variant exists in the stylesheet — eighty-five
percent white with a twenty-pixel backdrop blur at one hundred and twenty
percent saturation — use it for the condensed state over imagery.

Mobile header: wordmark centred, burger button left, search and basket
right. The burger opens a full-height drawer whose submenu panels animate
open with the menu-open keyframes: opacity zero and translateY minus one
point five rem to opacity one and translateY zero, two hundred
milliseconds ease, fill forwards. Under reduced motion the submenu simply
appears at full opacity with no travel. The drawer lists the same five
entries as accordions, then account, language switcher and a help link.

## §4 Search overlay and basket drawer

Two overlays exist and must be built even though they are closed at rest.
Predictive search: a full-width panel under the header with a translucent
white form ground at fifty percent, a large text input, suggested terms as
small links, and a row of suggested product placeholders with names and
prices in words. Results fade and rise slightly when they change, using
the default two-hundred-millisecond ease. Basket drawer: slides from the
right over a translucent black shade, lists fictional items or an empty
message, a subtotal written in words, a note about instalments and secure
payment, and a checkout button. The drawer transition is transform three
hundred milliseconds ease-in-out with the shade fading over the same
duration. Both overlays trap focus while open, close on Escape, and return
focus to the button that opened them. Neither overlay auto-opens.

## §5 Hero film panel

The first section is a full-viewport panel, one hundred viewport-height
units, measured at one thousand pixels tall in the captured desktop pass.
It is a moving-image placeholder box labelled as a muted looping film of
hands wrapping a leather bag in warm window light, with a poster-frame
note and a dark scrim so white text stays legible. The film is decorative:
muted, looping, plays inline, no controls, and it must pause entirely
under reduced motion, showing the poster placeholder instead. No headline
sits inside the film panel itself in the captured layout; the message
arrives in the strip immediately below, which is an unusual and deliberate
choice — the film is pure atmosphere, the words get their own quiet band.
Keep that separation. A subtle scroll cue is not present; do not add one.

## §6 Title strip

Directly under the film, a centred band about one hundred and sixteen
pixels tall on white. Inside: a small uppercase eyebrow, the headline The
Art of Giving at forty pixels on fifty-six line height, uppercase, ink
black, and a single text link labelled Discover with the same five-
hundred-millisecond underline sweep as the navigation. Vertical rhythm is
tight: eyebrow, headline, link, generous white space around. On mobile the
headline drops to thirty pixels and the band compresses, keeping centre
alignment. This strip is the only headline moment on the page; resist
adding sub-copy paragraphs here.

## §7 Featured collection and product cards

One featured-collection section, roughly seven hundred pixels tall on
desktop, white ground, no visible section title in the captured pass —
the cards speak first. Five fictional products are shown: a soft ebony
shoulder bag, a large blue gift box, an ebony crossbody, an aubergine
photo holder and a gift card. Each card is a self-contained unit: an image
area that is itself a small horizontal carousel of up to six slides, a
wishlist heart at the top corner, previous and next chevron arrows centred
vertically at twelve pixels from each edge, a progress track under the
image with a fifty-six-pixel fill in soft black #222222, then title row
with product name left and price right, then a row of colour swatches with
a count label such as plus two or plus five when more colours exist, and
on some cards a quick-add button that appears on hover.

Card behaviour, measured: the arrows start at opacity zero and fade to one
on card hover or focus-within over three hundred milliseconds ease-out;
on touch devices they are hidden and swiping is the gesture. Changing the
image slide moves the progress fill with a transform transition of three
hundred milliseconds ease-out — this exact transition was captured live
five times during scripted scrolling and hovering, so it is a rendered
fact, not a stylesheet guess. The carousel engine is a lightweight
drag-and-snap slider in the spirit of Embla with a duration parameter of
twenty-five in its own units, drag threshold ten pixels, no looping;
slides snap, and the progress fill tracks the selected index. Quick-add
reveals with opacity and a small rise over two hundred milliseconds.
Swatches are small circles with a hairline ring; the selected swatch ring
darkens to ink. Prices are written in words, for example two hundred and
eighty-five credits, and a gift card reads from fifty credits. Card
images are placeholder boxes labelled with product, colourway and crop.
Grid: five across on wide desktop inside a page-width container, wrapping
to two columns on tablet and a horizontal snap-scroll row or two-column
grid on mobile; keep card image aspect ratio near four by five.

## §8 Editorial panel and social strip

After the products, one tall editorial panel eight hundred pixels high on
desktop: a full-bleed placeholder image of a workshop bench with hides,
tools and a half-stitched bag, warm ivory ground #F8F2EE at the edges, and
optionally one short line of fictional copy about craft, set small in a
corner rather than centred. No button is required; if a link is used it
takes the underline sweep treatment. Below it, a slim social strip about
eighty pixels tall listing four fictional social channels as text links in
a row — photo journal, pin board, community page and short-video channel —
small uppercase, hairline above and below. These are plain links to
reserved example addresses, never sentence-final.

## §8A Motion Table

Every row states trigger, element and property, from-to values, duration,
delay and stagger in milliseconds, easing, scroll behaviour, library with
a free alternative, reduced-motion fallback, and a source label. Source
labels mean: CDP is a rendered Animation-domain event captured from the
live page; CSS is measured in the served stylesheet; JS is a literal in
the served script bundle. Rendered easing is recorded where it differs
from the declared easing.

| # | Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|---------|-------------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Page load and hover leave | Navigation label underline width and anchor | width one hundred percent anchored right to width zero anchored right | 500 / 0 / 0 | linear as rendered; declared without timing keyword so default ease in stylesheet, rendered linear wins | none, fixed header | plain CSS keyframes; no library needed | underline appears instantly at final state | CDP, seventeen events |
| 2 | Hover or selected state | Navigation label underline width and anchor | width zero anchored left to width one hundred percent anchored left | 500 / 0 / 0 | declared default ease | none | plain CSS keyframes; no library needed | full underline shown instantly | CSS |
| 3 | Product image slide change | Progress fill transform | previous index offset to new index offset | 300 / 0 / 0 | ease-out | none, inside card | Embla-style slider; free alternative is a hand-rolled scroll-snap track with index listener | fill jumps instantly | CDP, five events |
| 4 | Scroll, hover or panel open | Header background colour | transparent to white | 300 / 0 / 0 | ease-in-out | fixed header condenses on scroll | plain CSS transition; no library needed | instant colour swap | CDP, one event, plus CSS for padding and top |
| 5 | Scroll past hero | Header padding, link size, wordmark size | padding twelve to six pixels, link size to twelve pixels, wordmark one hundred and ten by thirty-three to eighty-eight by twenty-six | 300 / 0 / 0 | ease-in-out | triggered by scroll position, reversible | plain CSS class toggle; free alternative is an IntersectionObserver sentinel | instant resize | CSS |
| 6 | Card hover or focus | Carousel arrows opacity | zero to one | 300 / 0 / 0 | ease-out | none | plain CSS transition | arrows always visible | CSS |
| 7 | Mobile submenu open | Submenu opacity and translateY | opacity zero, translateY minus one point five rem, to opacity one, translateY zero | 200 / 0 / 0 | ease | drawer internal | plain CSS keyframes | appears at full opacity, no travel, as the stylesheet itself specifies | CSS |
| 8 | Narrow viewport, page load | Announcement message translateX | zero to minus one hundred percent, duplicated copy following | 20000 loop / 5000 first delay / 0 | linear | none | plain CSS keyframes | static centred message | CSS |
| 9 | Basket or search open and close | Drawer transform and shade opacity | off-canvas right to zero; shade zero to fifty percent black | 300 / 0 / 0 | ease-in-out for transform, ease for opacity | overlays fixed, body scroll locked | plain CSS transitions; free alternative is the native dialog element | instant show and hide | CSS |
| 10 | Button and link hover | Background, shadow and underline thickness | rest state to hover state | 100 to 300 / 0 / 0 | ease and ease-out variants as tabled in section 1 tokens | none | plain CSS transitions using duration tokens short one hundred, default two hundred, long five hundred | instant state change | CSS |
| 11 | Image lazy load | Placeholder fade | blurred or blank placeholder to final image | 400 / 0 / 0 | cubic-bezier point two five, point four six, point four five, point nine four for one fade variant; ease-out for others | as images enter viewport | native lazy loading; free alternative is IntersectionObserver | final image shown immediately | CSS |
| 12 | Quick-add reveal | Button opacity and translateY | opacity zero, slight rise offset, to opacity one at rest | 200 / 0 / 0 | ease | none | plain CSS transition | button always visible on touch and reduced motion | CSS |

Duration tokens measured in the stylesheet: short one hundred
milliseconds, default two hundred, long five hundred. Transitions counted
in the served CSS cluster at two hundred, three hundred, four hundred and
five hundred milliseconds, with ease-out the most common named easing for
interactive elements and ease-in-out reserved for header state changes.
No scroll-triggered reveal library is present; content below the hero is
simply there when scrolled to. Do not invent fade-up-on-scroll behaviour.
The only looping motions are the announcement marquee on narrow screens
and the hero film itself. Loading spinners, chat-launcher arrival
animations and lazy-image fallback timers exist in the captured page as
third-party artefacts; they are excluded from this specification and must
not be rebuilt.

## §9 Footer and newsletter

The footer is white, about six hundred and thirty-six pixels tall on
desktop, organised as link columns over a newsletter block over a legal
row. Columns, all fictional: Orders — Track My Order, Delivery, Returns,
Right of Withdrawal; The House — Our Story, Loyalty Programme, Second
Life, Journal; Help — Questions, Find a Boutique, Contact Us, with a
fictional care address at care.example and a fictional phone written in
words or omitted entirely. Above or beside the columns, a newsletter
block: a short heading offering a welcome gift on a first order, an email
input and a subscribe button labelled in uppercase. The welcome amount is
written in words, for example ten credits offered on a first order, never
with a currency symbol. Legal row: Legal Notice, Privacy Policy, Terms of
Sale, Loyalty Programme, a copyright line with the fictional house name
and year, and a row of payment-method placeholder chips drawn as small
labelled boxes, not real logos. Footer links take the underline sweep or a
simple colour transition of two hundred milliseconds. On mobile the
columns stack into accordions or a single column, newsletter first.

## Responsive

Breakpoints measured in the stylesheet: seven hundred and fifty pixels
and nine hundred and eighty-nine or nine hundred and ninety pixels are the
structural pair, with seven hundred and sixty-eight, one thousand and
eighty, eight hundred, one thousand and twenty-four and one thousand four
hundred and forty appearing for components. Design to these: below seven
hundred and fifty, single-column flow, burger drawer, announcement
marquee, hero film still full viewport height with a portrait crop note,
title thirty pixels, product cards two across or snap-scroll, editorial
panel height auto with a four-by-five crop, footer stacked. Between seven
hundred and fifty and nine hundred and eighty-nine, tablet: navigation may
collapse to burger while product grid holds two to three columns. At nine
hundred and ninety and above, full megamenu, five product columns, header
condense behaviour active. At one thousand and eighty and above, page
width container centres with wider gutters. The captured mobile pass did
not return a headline size, so mobile sizes here come from the stylesheet
type tokens, which are explicit: large title thirty, medium twenty-four,
small eighteen, body fourteen and twelve. Touch targets are at least
forty-four pixels; card arrows hide on coarse pointers in favour of swipe,
and quick-add is always visible where hover does not exist.

## What does not exist

No blog grid, no testimonial carousel, no logo wall, no countdown timer,
no pop-up discount modal on load, no cookie banner in the build, no chat
widget, no size guide, no recently-viewed rail, no mega footer sitemap
beyond the three columns named, no scroll-triggered reveal animations, no
parallax, no cursor follower, no preloader, and no second product row.
The homepage is hero film, title strip, one product row, one editorial
panel, social strip and footer. If a component is not named in this
specification, leave it out.

## Build

Build one page with semantic landmarks: announcement region, header with
navigation, main with hero, title, collection, editorial and social
sections, footer with newsletter form. Use CSS custom properties for the
palette and duration tokens from section 1 and section 8A so timings are
auditable in one place. Implement the underline sweep with two keyframe
sets exactly as tabled, anchored right for leaving and left for entering,
fill forwards. Implement the product carousel as a scroll-snap track with
previous and next buttons, keyboard arrows when the card is focused, swipe
on touch, and a progress fill whose transform updates per index over three
hundred milliseconds ease-out. Implement header states with two classes,
transparent and condensed, toggled by scroll position and megamenu state.
Placeholder boxes carry a dashed hairline border, a pale ivory or grey
ground, and centred small text naming the intended visual, its aspect
ratio and crop. The hero film placeholder is a full-viewport box with a
play-state note; if a real muted looping clip is ever supplied it must
respect reduced motion by pausing. Forms are front-end only with inline
validation messages; no network calls, no analytics, no third-party
scripts.

## Verify

Check, in order: header is transparent over the hero with white text and
turns white with ink text on hover, focus and scroll; underline sweeps in
from the left and out to the right over five hundred milliseconds;
condensed header padding, link size and wordmark size match section 3;
announcement marquee runs only on narrow screens at twenty seconds linear
with a five-second first delay and stops under reduced motion; product
arrows fade over three hundred milliseconds ease-out and the progress fill
moves over three hundred milliseconds ease-out on every slide change;
quick-add, wishlist and swatches work by keyboard, mouse and touch;
search and basket overlays trap focus and close on Escape; no currency
symbol or code appears anywhere and every price is in words; no example
address is sentence-final; every visual is a labelled placeholder; the
page contains exactly the sections named and none from the exclusion
list; reduced-motion mode shows a static, complete page; and at three
hundred and ninety pixels wide there is no horizontal scrolling.

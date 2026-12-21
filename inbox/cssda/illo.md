---
title: Tinsel Geometry
sourceUrl: https://www.illo.tv/xmas/
siteType: Shopping & Retail
author: agot
tags: christmas shop, illustration studio, geometric shapes, colour swap, lottie
---

# Tinsel Geometry

## Role

You are a front-end engineer and interaction designer rebuilding a
small, playful seasonal web shop for a fictional illustration studio.
You work from measured values only: colours, sizes, breakpoints,
animation durations, and interaction logic below were read from the
reference site's served HTML fragments, stylesheet, inline scripts,
and animation files, and one rendered-animation capture confirmed the
single CSS animation on the page. Where the reference does something
unusual — instant colour swaps with no transition, a page swap hidden
inside a vector animation, background music that starts on load — you
reproduce the mechanism faithfully and note the modern-browser caveat,
rather than smoothing it into conventional e-commerce behaviour.

## Goal

Build a temporary Christmas mini-market for "Tinsel Geometry", a
fictional animation and illustration studio. The shop sells exactly
four own-designed versions of classic Christmas objects: wish cards,
decorations, scented candles, and illustrated recipes. The whole
experience is one page shell that swaps content fragments in place:
a home view with a two-by-two grid of product tiles, and four product
views reached through a full-screen shape animation. The defining
interaction is a total colour-theme swap: hovering (or, on mobile,
scrolling) a product tile recolours the entire page — background,
text, buttons, logos, footer, even the animated banner — into that
product's two-colour palette, and replaces the tile artwork with
animated geometric shape patterns. All copy below is fictional English
copy for this replica; use it verbatim. Product photography and
animation artwork are labelled placeholders; never use a photograph
of an identifiable real person.

## Rules

- One shell, five fragments: home, wish cards, decorations, candles,
  recipes. Navigation never reloads the page; fragments are loaded
  into a single content container, and a query parameter naming the
  product can deep-link straight to a product fragment on first load.
- Colour swaps are instant. The stylesheet contains zero CSS
  transitions; every theme change is a hard cut applied by script.
  Do not add fades or easing to the swap — the abruptness is the
  measured behaviour and the joke of the design.
- Exactly four products, each with a fixed two-colour palette (see
  §1). No cart page, no account, no search: buying is a single
  external checkout button per product plus a "pick up in our studio"
  alternative.
- Amounts are spelled out in words (for example "five units of
  currency"), never written with a currency symbol or code. The four
  measured price points are five, twenty, fifteen, and seven.
- Contact and social addresses use the reserved example domain,
  written mid-sentence, for example: the studio posts its holiday
  experiments at studio@tinselgeometry.example throughout December,
  and answers messages within a few days.
- Motion comes from three measured sources only: a looping vector
  banner animation, per-product click-transition vector animations,
  animated GIF artwork in the tiles, and one rotating stamp. There is
  no scroll-reveal system and no hover lift on cards.
- Background music autoplays on the reference (an audio element with
  an autoplay attribute, plus a hidden silent-audio iframe trick).
  Modern browsers block audible autoplay; reproduce the element and
  the intent, start playback on the first user interaction if the
  browser refuses, and provide a visible mute control as your one
  deliberate addition.

# Replica Specification

## §1 Palette and type

Four product palettes, measured exactly as RGB triples in the swap
script and as hex in the stylesheet. Each palette is a background
colour plus a foreground colour; the footer always inverts the pair.

- Wish cards: pink background `rgb(248,202,205)` (stylesheet hex
  `#FFC8CC` for the resting state) with deep green foreground
  `rgb(38,85,67)` (stylesheet hex `#0B5742`). This is also the resting
  theme on load: main area pink with green text, footer green with
  pink text.
- Decorations: signal red background `rgb(255,53,0)` with fuchsia
  foreground `rgb(255,150,251)`.
- Candles: burnt orange background `rgb(219,84,31)` with purple
  foreground `rgb(98,31,86)`.
- Recipes: olive background `rgb(116,102,36)` with peach foreground
  `rgb(253,186,177)`.

The loader screen is solid `rgb(38,85,67)` green. The animated banner
has a solid shape layer whose colour is rewritten per theme to
`#285644` (wish cards), `#FF97FF` (decorations), `#632056` (candles),
or `#44390D` (recipes). Checkout buttons invert on hover by swapping
their two palette colours, again with no transition.

Type: a rounded geometric grotesque in two weights, regular and bold
(the reference self-hosts both; use a close free grotesque with the
same friendly proportions if the exact face is unavailable, and say
so in a code comment). Sizes are viewport-relative, measured: footer
story text 2vw with 160% line height; product title 2.2vw, underlined;
product description 1.5vw at 140% line height; small print 1.1vw;
price 2.2vw; checkout button 1.5vw bold; the closing footer phrase
1.95vw bold; the hashtag line 40px, underlined, centred. The studio
logo on the home view is 320px wide with 35px bottom padding; the
content column is 75% of the viewport, centred, with overflow hidden.

Geometry artwork: each product owns three animated shape patterns —
semicircles, circles, and triangles — plus one product photograph.
These four images rotate through the four tiles depending on which
product is active (see §3). Treat each pattern as a looping animated
placeholder in the product palette.

## §2 Shell, loader, music, banner

The shell page contains: a hidden silent-audio iframe, an autoplaying
audio element with two source formats, a full-screen loader, an empty
full-screen click-animation container layered behind the page
(z-index -1 at rest), and the content container.

Loader: a 100vh solid green `rgb(38,85,67)` overlay at z-index 2 with
a centred animated loader image at full width. When the first
fragment finishes loading, the loader fades out with the script
library's "slow" fade, which is 600ms. It never returns on later
fragment swaps.

Music: background audio starts on load in the reference. Build the
audio element with looping holiday music as a placeholder track,
attempt autoplay, fall back to starting on first pointer interaction,
and add a small mute toggle fixed in a corner. The silent-iframe
autoplay trick is documented here for fidelity; do not rely on it.

Banner: above the home content sits a looping vector (Lottie-style)
banner animation, measured from its animation file: 25 frames per
second, frames 0 to 520, a 20800ms loop, stage 1000 by 62 units,
rendered as SVG with slice scaling, autoplaying and looping. It is a
wide, short strip of animated lettering and shapes in the current
theme colours; when the theme swaps, the banner animation is
destroyed and reloaded with its solid layer recoloured to the new
theme's banner hex (see §1). Reproduce with a vector animation of the
same duration and proportions, or a hand-built SVG/CSS strip that
loops at 20800ms; the reload-on-swap behaviour matters more than the
exact artwork.

Deep links: on load, a `product` query parameter with one of the four
product names loads that product fragment directly instead of home;
anything else loads home. The loader fade follows whichever fragment
loads.

## §3 Home view and the colour-swap grid

Home structure, top to bottom: the banner strip; the studio logo
(wordmark image, recoloured per theme); a two-by-two grid of product
tiles; a centred underlined hashtag line, "#tinselgeometrymarket",
linking to a gallery view; a centred pill button "instagram feed"
with a small arrow glyph, in the inverted palette; then the footer
(§5).

Tiles: each tile is 49.5% wide, inline-block, with 0.5% bottom
padding, forming two rows of two with a hairline gutter. Order:
wish cards top-left, decorations top-right, candles bottom-left,
recipes bottom-right. Each tile is a link wrapping one full-width
image. At rest (wish-cards theme) the wish-cards tile shows its
product photograph, and the other three tiles show wish-cards shape
patterns: semicircles top-right, circles bottom-left, triangles
bottom-right.

Hover swap, desktop only (viewport wider than 640px): hovering a
tile activates that product's theme instantly and completely:

- All four tile images are replaced: the hovered product's tile shows
  its product photograph, and the other three tiles show that
  product's semicircle, circle, and triangle patterns in the same
  relative positions as the resting state. The pattern assignment
  rotates per product exactly as measured: for candles, semicircles
  go top-left, circles top-right, photograph bottom-left, triangles
  bottom-right; for recipes, triangles top-left, semicircles
  top-right, circles bottom-left, photograph bottom-right; for
  decorations, semicircles top-left, photograph top-right, circles
  bottom-left, triangles bottom-right.
- The main area background and text colour become the palette pair.
- The "instagram feed" button inverts to foreground-on-background,
  its arrow glyph swaps to the matching colour variant, and its own
  hover state swaps the pair back.
- The footer background and text invert to the opposite pairing; the
  closing phrase strip takes the background colour with foreground
  text; the page body background becomes the foreground colour.
- The top logo, the three footer social icons, and the rotating
  stamp image each swap to colour variants matching the theme.
- The banner animation is destroyed and reloaded with its solid
  layer set to the theme's banner hex.

There is no mouse-leave reset: the last hovered theme persists until
another tile is hovered. That persistence is measured behaviour; keep
it.

Mobile swap (viewport 640px or narrower): hover is disabled. Instead,
on scroll, the script samples the element at the horizontal centre
of the viewport, 100px above vertical centre, and if that element is
one of the four tile images, it applies that product's theme with the
same instant swap (minus the banner reload, which only the desktop
hover path performs). Tiles stack full-width with 7% bottom padding,
so scrolling the stack re-themes the page as each tile crosses the
sampling point.

Click transition: clicking a tile does not navigate directly. It
raises the click-animation container to z-index 2 and plays that
product's full-screen vector transition animation, measured from the
animation files: 25 frames per second, starting at frame 31;
wish-cards and recipes run to frame 76 (1800ms, stage 1920 by 1080),
decorations and candles run to frame 78 (1880ms, stage 1920 by
1920). The animation loops zero times and scales to slice. When the
playhead passes frame 16 — that is, 640ms after the animation starts
counting from frame 0, or about 440ms into the visible segment — the
content container is emptied and the product fragment loads beneath
the still-playing shapes. When the animation completes, it is
destroyed and the container drops back to z-index -1. Reproduce this
choreography with vector animations of the same durations: shapes
sweep in, the page swaps mid-animation, shapes sweep out. A plain
fade or a route change is not equivalent.

## §4 Product views

All four product views share one split layout. Left half: a fixed
50%-width column holding a product video at full width above a stack
of four full-width product photographs (each pulled tight with -4px
vertical margins). The video element is present in every product
fragment — four product videos in total, one per product — as a
muted looping placeholder clip of the product being handled; exact
playback attributes were not isolated, so use muted, looping,
plays-inline autoplay and label the choice. Right half: a fixed
50%-width column, independently scrollable, with the content inset by
15% margins on all sides: the studio logo at top (clicking it returns
home), an underlined product title at 2.2vw, the description at
1.5vw, small print at 1.1vw, then a checkout row: a bold pill button
"Add to cart" in the product palette with hover inversion, a second
button "Pick up in our studio", and the price at 2.2vw floated right.
Each product view is pre-themed in its own palette via inline styles
on its columns, independent of the home theme state.

The four products, with fictionalised copy:

1. Wish Cards — pink and green. Price: five units of currency.
   Description: "Create your unique wish card thanks to our set of
   colourful stickers, cards with some slightly vintage patterns, and
   envelopes. We played with contrasted colours and very simple
   geometric shapes to let you express your creativity at its best.
   Share your creations with us through the hashtag
   #tinselgeometrymarket." Small print: "The wish cards are printed
   on high-quality coloured paper with adhesive vinyl stickers."
2. Decorations — red and fuchsia. Price: twenty units of currency.
   Description: "Liven up your Christmas tree, or any other special
   place in your home, with these decorations in three different
   materials: painted ceramic, golden metal, and painted wood. We
   loved mixing different textures and shapes, keeping a very
   Tinsel Geometry colour palette. A perfect gift for geometry and
   minimalism lovers." Small print: "We hand-painted all the shapes
   in our lab and wrapped everything in a custom gift box."
3. Scented Candles — orange and purple. Price: fifteen units of
   currency. Description: "Perfume your entire house with three
   handmade scented candles: Citrus, which combines the crisp zesty
   aromas of grapefruit and orange; Rosemary, with a fresh herbal
   fragrance; and Spiced Orange, which captures the sweet scent of
   candied oranges, creating a warm and cosy atmosphere that no home
   should be without this Christmas." Small print: "All the candles
   are made with one hundred percent soy wax and organic essential
   oils, with a burning time of around thirty-five hours."
4. Recipes — olive and peach. Price: seven units of currency.
   Description: "In this set of eight illustrated recipes you will
   find a special collection of both the best traditional and
   unconventional recipes our team enjoys most during the holiday
   season. We played with the synthesis between visuals and
   storytelling to make things clear and fun, with contrast colours
   to make it an outstanding gift." Small print: "Printed as single
   plastic-coated cards on heavy cardboard, in a set of eight."

"Add to cart" opens an external checkout overlay in the reference;
here it may open a simple dialog confirming the product and price in
words. "Pick up in our studio" opens a short form (name, email,
chosen day) in the reference via an external form service; reproduce
as an in-page dialog with the same fields and no real submission.

Returning home: the logo in each product view links back to the home
fragment. There is no click-transition animation on the way back in
the measured code; the fragment simply swaps. Keep that asymmetry.

## §5 Footer and closing strip

The footer inverts the active palette (green ground with pink text at
rest). Inside the 75% column: a story paragraph at 2vw/160%: "The
Tinsel Geometry Christmas mini market is a fun studio project. It is a
temporary online store where we have been free to play with our most
iconic colours and shapes, to create our own version of some classic
objects of every Christmas: wish cards, decorations, candles, and
recipes. The result? Something that you could totally find in one of
our videos or illustrations. Starting in August, we tried to put to
the test our skills in graphic, web, and set design, but also
developed some new ones in carpentry, painting, and packaging
assembly."

Below the story, a wide animated image of the physical market stall
(a looping GIF in the reference; a commented-out video version exists
in the code but is not rendered — build the animated image, not a
video). Overlapping its upper area sits the rotating stamp: a 400px
circular stamp image positioned absolute at left 20%, top 250px
within the stall block, rotating with the page's only CSS animation,
`rotating 15000ms linear infinite`, from `rotate(360deg)` to
`rotate(0deg)` — counter-clockwise, one revolution per fifteen
seconds. A rendered capture of the reference confirms exactly this
one animation event: name "rotating", duration 15000ms, delay 0,
easing linear, on the stamp image. The stamp artwork swaps colour
variant with the theme like the logos.

Bottom row of the footer: three social icons (studio site, photo
feed, video channel) in a right-floated inline-flex group at 25%
width, each icon padded left 9%, recoloured per theme. Below the
footer, the closing phrase strip in the main palette pairing, bold
at 1.95vw with 1% padding: "Happy holidays / The mini market will be
open from late November to mid-December / Yes, we use cookies / Merry
Christmas!"

## §8A Motion Table

| # | Trigger | Element/property | From → to | Duration/delay/stagger ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Load, continuous | Rotating stamp image, transform | rotate(360deg) → rotate(0deg), infinite | 15000 / 0 | linear | CSS measured and CDP rendered (1 event, confirmed) |
| 2 | Load, continuous | Banner vector animation | frame 0 → frame 520 at 25fps, loop | 20800 / 0 | authored in animation file | Animation file measured |
| 3 | Theme swap | Banner animation | destroyed → reloaded with new solid-layer colour | instant reload, loop restarts | none | JS literal |
| 4 | Hover tile (width over 640px) | Whole page palette: backgrounds, text, buttons, logos, stamp, tile images | previous palette → hovered product palette | 0 / 0, hard cut | none; zero CSS transitions in stylesheet | JS literal and CSS census |
| 5 | Scroll (width 640px or under) | Whole page palette via centre-point sampling 100px above centre | previous palette → sampled tile palette | 0 / 0, hard cut | none | JS literal |
| 6 | Click wish-cards or recipes tile | Full-screen click vector animation; fragment swaps after frame 16 | shapes in → page swap → shapes out | 1800 total (frames 31–76 at 25fps); swap at frame 16 | authored in animation file | Animation file and JS literal |
| 7 | Click decorations or candles tile | Full-screen click vector animation; fragment swaps after frame 16 | shapes in → page swap → shapes out | 1880 total (frames 31–78 at 25fps); swap at frame 16 | authored in animation file | Animation file and JS literal |
| 8 | First fragment load | Loader overlay, opacity | visible → hidden | 600 ("slow" fade) / 0 | script library default swing | JS literal |
| 9 | Hover | Checkout and feed buttons, background + text colour | palette pair → inverted pair | 0 / 0, hard cut | none | CSS measured (no transition declared) |
| 10 | Load | Background music | silent → playing (autoplay attempt, interaction fallback) | not recorded | n/a | HTML measured |
| 11 | Product view load | Product video, playback | still → muted loop (attributes assumed) | clip length not recorded | n/a | HTML measured, attributes not isolated |
| 12 | Any | Scroll reveals, card hovers, page fades | do not exist | — | — | CSS census: 0 transitions, 1 keyframe animation |

Reduced motion: the stylesheet contains zero
`prefers-reduced-motion` blocks. Your build must still add a fallback:
stop the stamp rotation, pause the banner loop on a static frame,
replace the click-transition animation with an instant fragment swap,
and do not autoplay music or product videos, all inside a
`prefers-reduced-motion: reduce` query. The instant colour swaps may
remain, as they involve no movement. Label the fallback as your
addition.

## Responsive

Measured breakpoints: 40em (640px), 40.06em–64em (tablet), 64.06em–90em
(desktop), with two larger empty bands. Key values:

- At or below 640px: logo 150px; main area top padding 70px, bottom
  20px; tiles full-width with 7% bottom padding and 7% grid top
  padding; footer story 4vw/150%; hashtag 25px; banner top padding 0
  and full width; social group 50% wide; stamp 300px at left -50%,
  top 150px; closing phrase 3vw. Product views restack: the text
  column becomes full-width at the top (height 205vw), the media
  column drops below it (top 200vw, absolute), the product video is
  hidden on mobile, title 5.7vw, description 4.5vw, small print
  3.6vw, price and buttons 5vw, content margins 10% with an 80px top
  margin.
- Tablet 641–1024px: footer story 2.6vw; product title 3.4vw,
  description 2.7vw/150%, small print 2vw, price 2.5vw, button
  2.1vw; banner top padding 115px; logo 23% wide (15% in product
  views); hashtag 30px; social group 35%; stamp parent left -20%.
- Desktop 1025–1440px: footer story returns to 2vw; product title
  3.2vw, description 1.9vw/140%, small print 1.4vw, price 2vw;
  banner top padding 125px (112px in the home variant); logo 23%
  (15% in product views); hashtag 35px; social group 28%; stamp
  parent left 10%.
- A rendered mobile capture at 390px wide showed no horizontal
  overflow and a body height of 2315px; match the no-overflow
  behaviour. The hover swap is disabled at or below 640px and the
  scroll-sampling swap takes over, as specified in §3.

## What does not exist

- No CSS transitions anywhere; no fade, slide, or lift on hover, and
  no scroll-reveal animation.
- No cart page, account system, search, filtering, or product
  variants; four products, one price each, spelled out in words.
- No rendered stall video on the home view: the video markup exists
  only inside an HTML comment; the visible stall is an animated
  image. Product views do contain one real video each.
- No mouse-leave theme reset, no click animation on the return home,
  and no loader after the first fragment.
- No real studio name, product brand names, supplier names, hashtag,
  or external shop links; checkout and pickup are in-page dialogs.
- No reduced-motion rules in the reference; the fallback in §8A is an
  added requirement.

## Build

Build one shell page plus five content fragments (or one file with
five template blocks swapped into a single container, which is
equivalent). Include: the loader overlay, the click-animation
container, the audio element with mute toggle, and the deep-link
parameter handling. Home fragment: banner strip, logo, two-by-two
tile grid with the measured pattern rotation, hashtag line, feed
button, footer with story, stall image, rotating stamp, social icons,
and closing strip. Product fragments: fixed split columns, video plus
four photographs on the left, logo, title, description, small print,
checkout row on the right, pre-themed per product. Implement the
theme swap as a single function taking the palette pair, pattern
assignment, logo and stamp variants, and banner colour, called from
tile hover above 640px and from the scroll sampler at or below it,
applying every change instantly. Implement the click transition with
vector animations of 1800ms and 1880ms, swapping the fragment when
the playhead passes the measured frame, then destroying the animation
and dropping the container behind the page. A vector-animation player
library is the straightforward route; a free alternative is
hand-authored SVG shape sweeps driven by the Web Animations API at
the same durations and swap point. Keep all copy verbatim, prices in
words, and the example-domain address mid-sentence.

## Verify

- On load: green loader with animated image, fading out over 600ms
  once the home fragment arrives; resting theme pink and green;
  banner looping at 20800ms; stamp rotating counter-clockwise at
  15000ms linear, the only CSS animation on the page.
- Hover each tile on desktop: the entire page recolours instantly
  with no transition, tile artwork rotates to that product's
  photograph plus its three patterns, logos, stamp, buttons, and
  banner colour follow, and the theme persists after mouse-leave.
- Click each tile: the shape animation covers the screen, the
  product view swaps in mid-animation at the measured frame point,
  total 1800ms for wish cards and recipes and 1880ms for decorations
  and candles; the logo returns home with a plain swap.
- Each product view: split fixed columns, video plus four photographs
  left, underlined title, description, small print, "Add to cart",
  "Pick up in our studio", and the price in words floated right, all
  in the product palette with instant hover inversion.
- At 390px wide: tiles stack, scrolling re-themes the page via the
  centre sampler, product video hidden, media below text, no
  horizontal overflow.
- No currency symbols or codes, no real names or links, the only
  contact address ends in the example domain mid-sentence, and the
  stylesheet you ship contains zero transitions for the theme swap.

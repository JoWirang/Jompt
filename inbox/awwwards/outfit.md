---
title: Offregister — Graphic Apparel With a Grid Problem
sourceUrl: https://outfit.hellohello.is/
siteType: Fashion & Beauty
author: agot
tags: apparel, editorial-grid, red-on-cream, image-reveal, studio-store
---

# Offregister — Graphic Apparel With a Grid Problem

## Role

You are a senior front-end engineer with a graphic designer's eye, rebuilding
a small studio apparel storefront as a single self-contained page. The page
is a poster that happens to sell shirts: cream ground, signal-red ink, one
grotesque typeface, an asymmetric editorial grid where product images arrive
at different sizes and crops, and motion that is slow, confident, and
measured. Implement every pixel size, hex colour, millisecond timing, and
easing curve in this brief exactly. Where a value is labelled rendered,
CSS-measured, or JS-measured, preserve that distinction in your delivery
note and never present an inference as a measurement.

## Goal

Build the homepage for Offregister, a fictional design-studio clothing label
that prints typographic jokes only designers laugh at. The visitor should
feel the studio's personality before reading a single product name: an
oversized wordmark zone, a two-column manifesto strip, then twelve products
in a deliberately uneven grid, then a footer that reads like the back page
of a magazine. Commerce is present but deadpan — a shop link, a bag link
with an empty count in parentheses, prices written plainly, and one category
word under every product.

Restraint is the whole aesthetic. Two colours do almost all the work. There
are no cards with shadows, no rounded promo tiles, no star ratings, no sale
badges, no countdown, and no newsletter modal. If an element does not align
to the grid or deliberately break it in a measured way, it does not belong
on the page.

## Rules

- Fictional identity only. The brand is Offregister. Product names, prices,
  studio details, and copy in this brief are invented; do not substitute any
  real brand, person, city, address, project, or price anywhere in the page,
  class names, file names, alt text, or comments. In particular, never use
  the source store's name, its parent studio's name, its product titles, or
  its street address.
- Prices are written as words in this brief, for example thirty dollars.
  Render them in that word form, or as plain numerals with the word dollars
  after them, but never with a currency symbol and never copied from a real
  listing.
- All product photography is labelled placeholders: flat cream or pale grey
  panels with a centred caption such as "Placeholder: folded cream tee with
  red grid print" and, where the design calls for a second hover image, a
  second caption describing the alternate view. Never depict identifiable
  people, and never hot-link real product shots.
- Contact details use the reserved example domain only, for example
  studio@offregister.example and https://offregister.example/shipping —
  write them as link text or href values, never as a sentence-final token
  followed by a full stop.
- Self-contained output: one page, one grotesque font stack with named
  fallbacks, no external asset paths, no dependence on a particular
  framework beyond standard component and utility-CSS tooling.
- Motion honesty: capture was rendered headlessly without a live human
  browser session. The bag drawer, product detail view, checkout, and any
  menu state were not triggered; anything specified for them is labelled
  CSS-measured or JS-measured in section 8A.
- Accessibility: visible focus indication in red, aria labels on the bag
  and shop links, alt text from the placeholder captions, pause-free design
  (nothing auto-rotates), and a complete reduced-motion fallback.

# Replica Specification

## §1 Palette and type

Palette, deliberately tiny:

- Ground: #ede4dd, a warm cream-grey that covers the whole page including
  the footer. There is no white section and no dark section.
- Ink: #ff0001, a pure signal red. Body text, headings, prices, links,
  hairlines, and the footer all render in this red on the cream ground.
  This is the single most important visual fact of the page; do not soften
  it to a brick or burgundy.
- Placeholder panel fill: #d2cac3 for image areas before the caption, with
  #e5e7eb and #d1d5dc as cooler greys for alternate-view panels.
- Neutral text greys exist only inside form and system states: #101828 for
  input text, #364153 and #4a5565 for secondary labels, #6a7282 and #99a1af
  for disabled and placeholder text. They never appear in the editorial
  layout itself.
- White #ffffff appears only as the initial navigation colour before the
  entrance completes and inside any opened overlay; the resting page is red
  on cream.
- Focus and selection use the same #ff0001; selection background is red with
  cream text.

Type, one family:

- A single grotesque sans stack such as "Archivo, Helvetica Neue, Helvetica,
  Arial, sans-serif" for everything. No serif, no mono except possibly
  inside a size selector, and no display face: the wordmark is the same
  grotesque, scaled and tracked.
- Base size 18px, line-height 1.35. Navigation links 27px. Manifesto labels
  13.5px, weight 700, uppercase, letter-spacing 0.02em. Manifesto paragraph
  18px. Product names 18px, prices 18px, category word 13.5px uppercase
  weight 700. Footer text 15.75px, footer statement larger at 27px.
- Headings are small and uppercase; hierarchy comes from position and
  whitespace, not from giant type, except in the wordmark zone where the
  brand name is set as oversized artwork.
- Links have no underline at rest. The underline is an animated
  pseudo-element described in section 8A row 5; do not substitute a static
  text-decoration.

Layout constants:

- Desktop reference viewport 1920 by 1000. Page margin 27px left and right
  on desktop (24px at smaller widths), giving a 1866px content width.
- Grid gap 24px on large screens, 16px below. The product area is a
  four-column grid at large widths and two columns below, but individual
  products span and crop differently inside it, as detailed in section 4.
- Navigation is fixed, full width, about 113px tall including its padding,
  with the wordmark at the left margin and shop and bag links toward the
  right.
- The manifesto strip sits with its labels near y=573px on the reference
  page; the first product row starts at y=690px. Total page height is about
  4944px on desktop and about 4353px on a 390px phone.

## §2 Fixed navigation and wordmark zone

Navigation: fixed to the top, transparent over the cream ground, z-index
above the grid. Left: the wordmark "Offregister" with a small registered
style mark, 27px grotesque, at x=27px. Right: two links, "Shop" and "Bag
with an empty count in parentheses", 27px, separated by wide spacing, the
bag link ending at the right margin. Resting colour is red #ff0001; during
the entrance the bar starts translated above the viewport and transparent,
then settles over the long timing in section 8A row 1. A matching fixed
element at the top right (a small utility cluster) shares the same entrance
timing and delay, so the whole chrome arrives as one gesture.

Wordmark zone: between the navigation and the manifesto strip, roughly
y=117px to y=560px, is a large brand artwork area. Honest caveat: this zone
is artwork rather than extractable text, and a small counter-like numeral
was present during load, consistent with a brief intro counter. Rebuild it
as an oversized Offregister wordmark set in the grotesque at roughly 18vw,
red on cream, tightly tracked, left-aligned to the 27px margin, with the
registered mark superscript. If you implement the intro counter, it counts
quickly in 13.5px bold red at the top-left and disappears before the
manifesto labels settle; it must never block scrolling or delay content for
reduced-motion visitors. Do not invent a logo symbol, mascot, or illustration
for this zone; type is the artwork.

On mobile the navigation keeps the wordmark left and shop and bag right at
20px, the wordmark zone scales with viewport width, and nothing overlaps the
manifesto labels.

## §3 Manifesto strip

A three-part strip on the cream ground, labels at y=573px, height about
117px before the grid begins:

- Left column, x=27px, width 446px: the brand name as an h1, 13.5px bold
  uppercase red, reading simply "Offregister".
- Centre column, x=500px, width about 920px: an h2 "Why" in the same 13.5px
  bold uppercase, then one paragraph at 18px red explaining, in invented
  words, that the studio made this small store and signature collection to
  celebrate its collective creativity and love of apparel, carefully
  designed and printed in short runs. Keep it to three lines at desktop
  width. Do not copy any real studio statement.
- Right column, x=1447px, width about 446px: two stacked uppercase links at
  13.5px bold, "Visit the studio site" and "Shipping and returns", each
  with the animated underline, and a small copyright line under them.

The strip has no border, no background change, and no icon. Its power is
alignment: the left label aligns with the first product column, the centre
paragraph aligns with the second column, and the right links align with the
fourth column. Preserve those alignments at every breakpoint where the grid
has four columns; below that, stack label, paragraph, and links in reading
order with 24px gaps.

## §4 Editorial product grid

Twelve products, each a single link containing an image area, a name, a
price in words, and the category word "Apparel" in 13.5px bold uppercase.
No badges, no ratings, no quick-add button on the card itself. The grid is
asymmetric by design; reproduce these groupings at 1920px:

- Row one, y=690px: four large portrait products, each 446px wide with a
  595px tall image (roughly 3:4), at x=27, 500, 974, and 1447px. Card total
  height about 654px including name, price, and category.
- Row two, y=1497px: a tall product 328px wide with a 488px image at x=27px,
  a small product 328px wide with a 325px square image at x=382px, and one
  dominant square product 920px wide with a 920px image at x=974px. The
  empty space under the small product is intentional; do not fill it.
- Row three, y=2628px: three products at x=27, 619, and 974px mixing small
  square images (328 by 325px) with a taller 328 by 490px image in the
  middle position.
- Row four, y=3329px: a wide product 565px wide with a 690px image at
  x=27px, a small square at x=1210px, and a tall product at x=1565px.

Each product has two stacked placeholder panels: a resting view and an
alternate view that is larger than its frame (about 120 percent, offset up
and left) and clipped by the frame. On hover or focus, the alternate view
reveals through the combined clip-path, filter, and scale transition in
section 8A row 3, while the resting view fades. The reveal must work with
keyboard focus exactly as with hover, and on touch devices the first tap
reveals and the second tap follows the link, or the link simply follows on
first tap if that is simpler; never trap the visitor.

Fictional catalogue, twelve items, names invented for this rebuild:
"Misaligned By Choice", "Kerned And Confident", "Specimen Number Seven",
"Grid System Failure", "Neutral Grotesque Fan Club", "Red Dot Energy",
"Locked To The Baseline", "Studio Week One", "Studio Week Two", "Monochrome
Manifesto", "Positive Space Club", and "Whitespace Matters Most". Prices in
words between fifteen and thirty-seven dollars, for example thirty-six
dollars fifty cents for the first item and fifteen dollars for the last.
Category word under every item: Apparel. Alt captions describe folded or
flat-lay garments with red typographic prints on cream cloth; no people, no
faces, no hands with jewellery, no recognisable location.

Below the grid, generous cream whitespace (about 136px) separates the last
row from the footer. Do not add a load-more button, pagination, filters, or
a sort control; twelve products is the whole store.

## §5 Footer

Footer on the same cream ground, red text, side padding matching the page
margin, bottom margin about 40px, total height about 850px on desktop
because it is a designed closing spread, not a link dump:

- Opening statement at 27px, three short lines in invented words along the
  lines of "Made to be worn. Or judged. Or both." followed by a short year
  mark. Keep the deadpan tone, write your own lines.
- A repeat of the manifesto paragraph at 15.75px, then the studio name
  Offregister Studio, an all-rights-reserved line with the year, and a
  fictional address block using invented street names and no real city; if
  you need a city, invent one that cannot be confused with a real place, or
  omit the city and give only a studio name and the email
  studio@offregister.example as a mailto link.
- Link columns at 15.75px: Privacy Policy; social labels as text (two or
  three generic network names are fine as labels, but link them to the
  example domain, for example https://offregister.example/social); and
  studio links Work, Services, About, Careers, plus a "Start a project"
  link at the far right.
- The footer link rows sit near y=4950px on the reference page, which is a
  useful height check for the whole composition.

No newsletter form, no payment icons, no trust badges, and no back-to-top
button. The page ends the way it began: red type on cream.

## §8A Motion Table

Source labels: CDP means rendered and recorded during headless capture;
CSS means measured in the stylesheet but not triggered on screen; JS means
measured as a literal in script. Rendered easing wins over declared easing
where they differ, and row 3 is the important case.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Fixed navigation and top-right utility cluster, page load entrance | transform translateY(-100 percent) to 0 and opacity 0 to 1 | 2000ms, delay 500ms, both elements together, no stagger | cubic-bezier(0.19, 1, 0.22, 1) rendered | CDP |
| 2 | Round pill buttons, hover and press | scale 1 to 1.05 on hover, back on leave | 200ms, delay 0ms | cubic-bezier(0, 0, 0.2, 1) rendered (ease-out family) | CDP |
| 3 | Product alternate-view image, hover or focus reveal | clip-path inset closes to open, filter from blurred or desaturated to clean, scale from about 1.2 toward 1, visibility toggles | nominal 500ms, delay 0ms; interrupted hovers rendered fractional durations between about 388ms and 483ms, which is reversal behaviour, not separate timings | cubic-bezier(0.4, 0, 0.2, 1) rendered, even though the alternate image declares an arbitrary easing of cubic-bezier(0.87, 0, 0.13, 1) in its class; implement the rendered curve and note the discrepancy | CDP |
| 4 | Link underline pseudo-element, hover | transform scaleX(0) to scaleX(1), transform-origin left, height max(2px, 0.1em), background current colour | 500ms, delay 0ms; a partial reversal rendered at about 414ms | cubic-bezier(0.83, 0, 0.17, 1), from a custom property measured in CSS and confirmed rendered | CDP and CSS |
| 5 | Underline fade companion, hover | opacity 0 to 1 on the same pseudo-element layer | 400ms, delay 0ms | linear rendered, although the keyframes declare an ease-in-out animation; implement linear to match the render and note it | CDP |
| 6 | Cursor or focus dot, pointer movement and state change | width, height, and margins morph between small and expanded dot | 200ms, delay 0ms, four properties together | cubic-bezier(0.4, 0, 0.2, 1) rendered | CDP |
| 7 | Full-screen overlay veil, menu or bag activation | opacity 0 to 1, pointer-events toggled | 200ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) rendered | CDP |
| 8 | Text colour transitions on links and labels | colour crossfade within the red and grey system | 400ms, delay 0ms | ease-in-out | CSS |
| 9 | Script-driven entrances and scroll reveals | opacity and transform set by script, including smooth-scroll behaviour | duration literals of 200ms, 300ms, 400ms, 500ms, 600ms, 800ms, 1000ms, 1200ms, 1400ms, 1600ms, and 1800ms found across chunks; stagger literals of 100ms and 150ms | no easing array literal found; the measured CSS curves in rows 1 and 4 are the house easings, reuse them | JS |
| 10 | Loading spinner and pulse utilities | rotation and opacity pulse | spin 1000ms linear infinite, pulse 2000ms cubic-bezier(0.4, 0, 0.6, 1) infinite | as listed | CSS |

Genuine rendered events: 98 of 98 recorded; no consent, loader, skeleton, or
embed artefacts were counted, and the intro counter, if rebuilt, is a
design element rather than an artefact. Note the stylesheet ships inline
and as a file with identical content, so raw declaration counts double;
the values above are deduplicated. Custom properties measured: a house
ease cubic-bezier(0.83, 0, 0.17, 1), standard ease cubic-bezier(0.4, 0, 0.2,
1), decelerate ease cubic-bezier(0, 0, 0.2, 1), and a default transition of
150ms with the standard curve for anything unspecified.

Library note: script markers are consistent with a GSAP-style tween engine
with scroll triggers plus a smooth-scroll layer. Free alternatives with the
same numbers: CSS transitions for rows 1 to 8, an IntersectionObserver for
scroll reveals using the row 9 durations and 100ms to 150ms stagger, and
native scrolling with scroll-behavior smooth only where it does not fight
the fixed navigation. There is no video anywhere on the page; do not add
one. Reduced motion: navigation appears in place with no translation, image
reveals become instant swaps, underlines appear without scaling, the dot
and veil stop morphing, smooth scrolling is disabled, and the intro counter
is skipped entirely. No reduced-motion block was measured in the stylesheet,
so this fallback is a requirement of the rebuild, not a claim about the
original.

## Responsive

Measured breakpoints: 475px, 640px, 768px, 1024px, 1280px, about 1472px,
and 1536px, plus hover-capable media queries that gate the image reveal and
underline animations to devices that can actually hover.

- At 1536px and below, the dominant square product and the wide row-four
  product shrink proportionally; keep the four-column structure and the
  intentional empty space under small products.
- At 1280px and below, manifesto centre column narrows, product image
  heights scale with column width, navigation links step down toward 22px.
- At 1024px and below, the grid drops to two columns with 16px gaps;
  row groupings reflow but the mix of large, small, square, and tall crops
  must survive — do not normalise every image to one aspect ratio.
- At 768px and below, manifesto stacks label, paragraph, links; footer
  columns stack; the wordmark zone scales by viewport width.
- At 390px wide, verified by a mobile capture pass: no horizontal overflow
  (scroll width equals 390px), page height about 4353px, the h1 label
  renders at 12px, grid is two columns, and every product link remains a
  comfortable touch target. Hover-only reveals must not hide information on
  touch; name, price, and category are always visible without hovering.
- The fixed navigation must never cover the manifesto labels after an
  anchor jump; add scroll margin equal to the navigation height.

## What does not exist

- No video, no carousel, no slideshow, no marquee, and no auto-rotating
  anything. The only large motion is the two-second chrome entrance and the
  half-second image reveals.
- No sale badges, discount percentages, star ratings, review counts,
  quick-add buttons, wishlist hearts, size selectors on cards, filters,
  sorting, search field, or pagination.
- No newsletter form, pop-up, consent banner as designed content, chat
  widget, or social feed embed.
- No dark mode and no second colour theme; red on cream is the identity.
- No real product names, prices, studio name, address, or photography.
  Placeholder panels with captions replace every image, and the catalogue
  above is invented.
- The wordmark artwork zone and intro counter are reconstructed from
  rendered dimensions and load behaviour, not from extractable artwork;
  the bag drawer, product detail, and checkout states were not triggered
  and are specified only through the measured veil, dot, and button
  timings.

## Build

Build one page with semantic landmarks: fixed header navigation, main with
the wordmark zone, manifesto section, and product grid as a list of links,
then footer. Use a component framework or plain templates; utility CSS is
welcome, but the hex values, sizes, and timings are the contract. Each
product frame needs overflow hidden, a resting placeholder panel, and an
alternate panel positioned at about 120 percent size with the clip-path,
filter, and scale transition from row 3 applied to the alternate panel.
Reserve every image area with aspect-ratio so the asymmetric grid never
shifts while placeholders render.

Entrance choreography: navigation and utility cluster start translated up
and transparent, then run the 2000ms cubic-bezier(0.19, 1, 0.22, 1)
transition after a 500ms delay; content below must be readable before the
chrome arrives, and the entrance must not replay on scroll. Link underlines
are pseudo-elements with transform-origin left, height max(2px, 0.1em),
background current colour, 500ms cubic-bezier(0.83, 0, 0.17, 1). The veil
for menu or bag states is a fixed full-screen layer fading at 200ms with
pointer-events managed explicitly. Focus-visible styles mirror hover for
both the image reveal and the underline, with an additional 2px red outline
offset by 4px so focus is never ambiguous.

Performance: one font family, subset if self-hosted, font-display swap;
placeholder panels are CSS, so the page should paint fully with no image
requests at all. Script is limited to the entrance trigger, veil toggling,
dot behaviour if implemented, and scroll reveals.

## Verify

- At 1920 by 1000: ground #ede4dd everywhere, ink #ff0001 for editorial
  text, navigation fixed and transparent, manifesto labels at y=573px with
  the left label at x=27px and centre column at x=500px, first product row
  at y=690px with four 446px cards, dominant square product 920px wide in
  row two, footer link rows near y=4950px.
- Entrance measures 2000ms with 500ms delay and cubic-bezier(0.19, 1, 0.22,
  1); image reveal measures 500ms with the rendered cubic-bezier(0.4, 0,
  0.2, 1), not the declared sharper curve; underline measures 500ms with
  cubic-bezier(0.83, 0, 0.17, 1); underline fade measures 400ms linear;
  pill buttons, dot, and veil measure 200ms.
- Hovering a product and then leaving mid-reveal reverses smoothly from the
  current state, producing a shorter effective duration, matching the
  fractional rendered values rather than restarting.
- At 390 by 844: no horizontal overflow, two-column grid with mixed crops
  preserved, h1 label 12px, name, price, and category visible without
  hover, navigation links still reachable.
- Keyboard only: shop, bag, manifesto links, all twelve products, and
  footer links are reachable in order; focus triggers the same image reveal
  and underline as hover, plus a visible outline.
- Reduced motion: no entrance translation, no counter, instant image swaps,
  static underlines, no smooth scrolling, and no content hidden behind an
  animation.
- Text sweep: the fictional brand is Offregister everywhere, prices are
  written in words, contact links use the example domain without a trailing
  full stop after the address, and no real brand, studio, person, city,
  address, product, or price appears anywhere including comments and alt
  text.

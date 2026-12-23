---
title: Mothlight Trinkets
sourceUrl: https://beepybella.world/
siteType: Shopping & Retail
author: tole
tags: jewellery, e-commerce, surreal, marquee, product-grid
---

# Mothlight Trinkets

## Role

You are a front-end builder recreating a single-page storefront for a small
independent jewellery label. Build one self-contained page with semantic HTML,
modern CSS, and a small amount of vanilla JavaScript. Every name, product,
price, sentence, and image on the page is invented for this build. Media are
labelled placeholder boxes, never external photographs, never stock imagery,
and never hot-linked assets. The result should feel like a hand-made,
slightly unhinged boutique: stark black hairline rules on white, electric
blue links, soft lilac highlights, tiny uppercase labels, enormous product
tiles, and decorative symbol strings used as ornament rather than icons.

## Goal

Produce a homepage that sells fantastical hand-made jewellery and a few
adjacent objects. A visitor should understand within one screen that this is
a shop, see a rotating affirmation slideshow, browse a tight grid of product
tiles with front and back views, read a short maker manifesto beside a
circular-text badge, watch a placeholder film panel, and reach a dense
footer with shop, help, legal, and mailing-list columns. The page is a
storefront front door only: no cart logic, no checkout, no account system,
no search backend, and no real transactions. Buttons and links may be inert
anchors pointing at in-page sections or at reserved example addresses.

## Rules

- Invent the brand, people, products, prices, and copy. Do not reuse any real
  label name, designer name, product name, slogan, or biography.
- Use only the measured palette in section 1. Do not introduce extra hex
  colours anywhere, including shadows, states, and placeholder fills.
- Describe type by character only. Use a clean grotesque sans stack with a
  heavier weight for product titles and a regular weight for body copy.
- Media are labelled placeholder boxes with a visible caption naming what
  the photograph would show, for example "Placeholder: pearl necklace on
  moss". Give each box a fixed aspect ratio so layout never shifts.
- Links and email addresses use reserved example domains only, such as
  hello@mothlight.example and https://mothlight.example/shop.
- Do not build a cookie banner, consent bar, age gate, or tracking notice.
- Do not add a generic hero marketing block, feature cards with icons,
  testimonials, ratings stars, or a pricing table. None of those belong here.
- Keep the black 1px hairline grid visible. Borders are the main decoration;
  do not replace them with soft shadows or rounded cards.
- Honour reduced-motion preferences: pause the marquee, stop the logo flip,
  and show product images at full opacity immediately.
- Every interactive element needs a visible focus style and a real text
  label. Decorative symbol strings are aria-hidden.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values allowed in the build:

- Ink black `#000` — hairlines, body text, product titles, footer rules.
- Paper white `#fff` — page background, header, marquee strip, tile ground.
- Lilac `#b9a5ff` — the signature highlight: active and hovered footer
  navigation, add-to-basket style buttons, selected states.
- Electric blue `#0012ff` — marquee links and small emphatic links only;
  never body text, never large fills.
- Pale grey `#eee` — placeholder grounds and quiet panel fills.
- Deep red `#b62b2b` — rare sale or sold-out emphasis, used sparingly.
- Soft violet `#cec1fb` — secondary tint behind the manifesto badge and
  gentle hover washes where lilac would be too strong.

That is seven colours total. Tints for disabled or muted text come from
opacity on black, not from new greys.

Type character: a neutral grotesque sans, tight and plain, in three weights
— regular for body and navigation, semibold for product titles and buttons,
bold for the wordmark and section shouts. Base size sits around 13px for
labels and navigation, which is deliberately small against the huge tiles.
Product titles jump to display size, roughly clamp(28px, 4vw, 56px), set
tight with line-height near 1. Uppercase micro-labels use letter-spacing
around 0.04em. The manifesto circular text scales with viewport width,
about 2vw on desktop and about 7vw on small screens. Body copy stays near
15–16px with generous line-height. No serif, no script, no monospace
anywhere; the whimsy comes from symbols and colour, not from novelty type.

## §2 Announcement marquee and header

The very top is a white strip, 30px tall on desktop, bordered above and
below by 1px black rules. Inside it, uppercase 13px items drift steadily
sideways in an endless loop: category words such as "Necklaces", "Rings",
"Apparel", and "Art & Books", separated by wide gaps. The items are links
in electric blue `#0012ff`, padding-free, and the strip clips its overflow
so items enter and exit at the edges. On mobile the same strip is 50px
tall with 50px line-height and sits in normal flow under the header.

Below the strip, the header is a white flex row with a 1px black bottom
border, space-between alignment, and no outer padding. Left: the wordmark,
an inline SVG-style text logo reading "Mothlight" at about 50px tall on
desktop and 80px on mobile, with 20px left padding. Centre and right: a
drawer navigation listing Shop, Jewellery, Accessories, Apparel, and Art,
each item a plain uppercase link; sublists exist in the markup (New
Arrivals, Collaborations, Gift Card; Necklaces, Earrings, Rings, Bracelets;
Hats, Glass Purses, Belts; Shirts, Shorts, Jackets; Originals, Prints,
Custom Poem) and expand in place rather than as floating mega-menus.
Far right: "Log in", "Create account", a search link, and "Basket ( 0 )"
in uppercase. A currency selector labelled "Currency [ $ ]" appears in the
mobile drawer. Keep every header label tiny; the contrast between 13px
chrome and giant content is the point.

## §3 Affirmation slideshow

Directly under the header, a full-width slideshow region carries short
affirmation lines framed by repeated decorative symbol strings, for
example a row of star glyphs, then "how does it feel to be you ?", then
another row of stars. Four invented slides rotate: a question about being
yourself, a line about being ethereal, a line about being worthy of love,
and a line about being strange and unusual, each with its own symbol
pattern (stars, brackets, hearts, music notes). Text is centred, large,
and plain black on white or on a pale placeholder ground. Small dot
controls sit under the text; the active dot is solid black and inactive
dots are hollow. Left and right arrow keys and swipe gestures move between
slides, and the region announces that affordance to assistive technology.
Slide changes cross-fade; the exact fade timing for slide change was not
recorded, so use a calm opacity fade and do not claim a measured value.
Above the slideshow, a slim action bar repeats two calls to action:
"new arrivals" flanked by star ornaments with a "Shop now" link, and an
"About the label" link. Both are uppercase, small, and underlined only on
hover.

## §4 Manifesto feature row

The first feature row is a split panel, height calc(100vh - 50px) on
desktop, divided by black hairlines. One half is a placeholder image box
with a circular crop variant: border-radius 999px, overflow hidden,
captioned "Placeholder: maker hands stringing glass beads". Overlaid near
it, an SVG text-on-a-path badge carries a rotating affirmation around a
circle; the path itself is unfilled and the text scales with viewport
width as noted in section 1. A small round refresh button sits at the
bottom-right of the panel, 20px from each edge, labelled "Manifest
refresh" with a circular-arrow glyph. Pressing it swaps the affirmation
text and spins the badge one full turn. The other half holds a short
manifesto paragraph and a heading. Adjacent feature rows below repeat the
split pattern: image half, text half, alternating sides, each separated by
a 1px black rule, with square-cropped placeholder imagery on mobile.

## §5 Featured collection grid

The product grid is the visual centre of the page. On desktop each tile is
20% wide and 25vw tall with zero margin, so five tiles sit shoulder to
shoulder with hairline dividers and no gutters. On mobile each tile is 50%
wide and 62.5vw tall, two per row. Tiles are position-relative; the product
image fills the tile, and a meta block is pinned to the bottom edge with
the product title in display-size semibold and the price beneath it in
small type. Sold-out items show a "Sold out" label and may use the deep
red `#b62b2b` for that word only. Invent four to eight products, for
example "Rose Beetle Charm" at $75 sold out, "Lime Beetle Charm" at $75
sold out, "Sailor Ring" at $125, and "Moon Moth Pendant" at $80 sold out,
plus a few more in the same spirit. Each tile carries two stacked
placeholder views, front and back, captioned accordingly. The front view
fades in on load; the back view is the secondary layer described in the
motion table. Hovering a tile may reveal the back view, but that hover
swap timing was not recorded, so keep it a simple opacity change and label
it as such in code comments. The whole tile is one link to a reserved
example product address.

## §6 Film panel

One feature row contains a video panel with custom player chrome: a play
button at the lower left, a progress track, and a current-time readout,
all small, white on a dark placeholder ground, with the placeholder
captioned "Placeholder: studio film, beads being flame-worked". The player
is decorative in this build: pressing play may toggle the button glyph and
advance a fake progress bar, but no real media file is loaded. Control
hover states shift a background position rather than changing colour; the
measured timing for that shift is in the motion table. Keep the panel the
same height rhythm as the neighbouring feature rows so the hairline grid
stays unbroken.

## §7 About and mailing list

Below the grid, an about block carries two or three sentences of invented
biography: a small label founded in a stated year by an invented maker,
hand-making glass beads in a named fictional neighbourhood, describing the
work as a marriage of fine art, fashion, and design made with positive
energy. Set it in regular body type, left-aligned, max-width around 60ch,
with no portrait photograph — a labelled placeholder box instead. Near it,
a mailing-list module invites sign-up with one sentence about exclusive
collaborations and sales, an email input with the placeholder "Type your
email", a line noting agreement to terms and privacy policy with example
links, and a "Sign up" button in lilac `#b9a5ff` with black text and black
top and bottom borders, 50px tall. The form does not submit anywhere; on
submit, show a short inline thank-you message. A gift-card message box
("Write your message below", "Add your message") may appear as a small
static module beside the sign-up, purely as layout furniture.

## §8 Footer

The footer is dense and hairline-divided. Columns: Shop (Shop, Jewellery,
Accessories, Apparel, Art), Info (Customer Service, Contact, Affiliate
Link, FAQ, Stockists, Size Guide, Product Care, Shipping & Returns), Legal
(Privacy Policy, Terms & Conditions), and a mailing-list column repeating
the email input and sign-up button. Social links are plain text labels —
TikTok, Twitter, Instagram — pointing at reserved example addresses. A
bottom row carries the copyright line with the invented brand and year and
a "Site by" credit to an invented studio. Footer navigation items highlight
with lilac `#b9a5ff` on hover and when active. On mobile, footer info
collapses behind an expandable "Info" button, and the sign-up module stacks
its input above its button at full width. A small back-to-top arrow may
appear in the footer nav on narrow screens.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Anything not observed is marked not recorded; do not
invent timings for those rows.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load / lazy load | Product front image | Opacity fade-in to full | 250ms | ease-out | Rendered, both viewports |
| Page load / lazy load | Product back image | Opacity fade-in, delayed start | 250ms after 1000ms delay | ease-out | Rendered, mobile |
| Hover / focus | Film player control button | Background-position shift | 300ms | ease | Rendered, mobile |
| Scroll | Custom scrollbar thumb | Opacity and transform settle | 300ms | ease | Rendered, desktop |
| Continuous | Marquee items, desktop and mobile | Steady sideways drift, looping forever | 130000ms per cycle | linear (none) | Script literal |
| Click | Manifesto refresh badge | Rotate one full turn, 360 degrees | 1000ms | not recorded | Script literal |
| Hover / load | Header wordmark | Flip around vertical axis, 360 degrees | 2000ms | not recorded | Script literal |
| Click | Navigation sublist wrapper | Expand / collapse height | 1000ms open, 0ms close | power-style in-out family | Script literal |
| Click | Mailing-list popup panel | Slide up off the top edge | 500ms | not recorded | Script literal |
| Open / close | Side drawer | Slide with all-properties transition | 350ms | cubic-bezier(.29,.63,.44,1) | Measured stylesheet |
| Load | Hero content | Rise-and-fade entrance | 1200ms | cubic-bezier(.29,.63,.44,1) | Measured stylesheet |
| Load | Hero slide | Fade-in | 1000ms | cubic-bezier(.44,.13,.48,.87) | Measured stylesheet |
| State change | Small controls and dots | All-properties nudge | 200ms | cubic-bezier(.57,.06,.05,.95) | Measured stylesheet |
| Hover | Product tile front/back swap | Opacity cross-fade | not recorded | not recorded | Not observed |
| Auto / swipe | Affirmation slide change | Cross-fade between lines | not recorded | not recorded | Not observed |
| Scroll | Feature rows entering view | Reveal effect | not recorded | not recorded | Not observed |

Loading placeholder shimmer and spinner rotations existed in the source
styles but are loading artifacts, not page motion; do not reproduce them
as design features. Placeholder boxes in this build are static pale grey
`#eee` panels with captions.

## Responsive

Two rendered viewports anchor this specification: desktop at 1440x900 and
mobile at 390x844. Measured stylesheet breakpoints cluster at 749/750px,
989/990px, with minor rules at 400px, 580px, and 1400px. Above 990px:
five product tiles per row at 20% width and 25vw height, 30px marquee,
50px header logo, feature rows at calc(100vh - 50px). At or below 989px:
the manifesto circular text grows to about 7vw and its badge to about
92vw wide, the header logo grows to 80px tall, and feature rows switch to
automatic height. At or below 749px: two product tiles per row at 50%
width and 62.5vw height, the 50px mobile marquee, stacked footer sign-up,
and collapsible footer info. Desktop rendering used a smooth-scroll
container whose reported page height equalled the viewport, so exact
desktop scroll length is not recorded; mobile page height measured about
3227px at 390px wide. Behaviour between 750px and 989px, and above
1440px, follows the breakpoint rules above but was not directly rendered;
state that limit honestly rather than claiming verification. The marquee,
grid, and hairlines must never cause horizontal page scroll at any width.

## What does not exist

- No cookie or consent banner, and no tracking notice of any kind.
- No cart drawer logic, checkout, payment fields, or account dashboard;
  "Basket ( 0 )" and account links are inert labels.
- No search results page, filters, sorting, or size selector on this page.
- No testimonials, reviews, star ratings, press logos, or social proof.
- No blog, journal, lookbook index, or article cards.
- No pricing tiers, comparison tables, or subscription plans.
- No chat widget, pop-up discount wheel, or exit-intent overlay. The
  mailing-list module is inline and static.
- No dark mode. The page is white, black, lilac, and electric blue at all
  times.
- No rounded card system; corners are square except the circular manifesto
  crop, round refresh button, and pill-shaped badges at 999px radius.

## Build

Build a single page with this order: marquee strip, header with drawer
navigation, action bar, affirmation slideshow, manifesto feature row,
featured collection grid, film feature row, about block, mailing-list
module, footer. Use CSS grid for the product tiles with zero gap and 1px
black dividers drawn as borders. Implement the marquee by duplicating the
item list and translating the track linearly over 130000ms, looping, with
overflow hidden on the strip. Implement product front and back layers as
absolutely stacked placeholder boxes; front fades in over 250ms ease-out,
back fades in over 250ms ease-out after a 1000ms delay. The manifesto
badge is inline SVG with text on a circular path; its refresh button swaps
the text and rotates the badge 360 degrees over 1000ms. The wordmark flip
is a 2000ms rotateY transition triggered on hover. Navigation sublists
expand over 1000ms and collapse instantly. The drawer, if opened on
mobile, transitions over 350ms with cubic-bezier(.29,.63,.44,1). All
colours come from the seven measured values in section 1; all links use
reserved example domains; all media are captioned placeholder boxes.
Respect prefers-reduced-motion by disabling the marquee drift, wordmark
flip, and badge rotation, and by showing images at full opacity at once.

## Verify

Check the finished page against this list before calling it done. Header:
marquee items drift without gaps or page-level horizontal scroll, links
are electric blue, labels are 13px uppercase. Grid: five tiles per row on
desktop, two on mobile, hairlines unbroken, titles in display size, sold
-out labels present, front images fade in at 250ms ease-out and back
images follow after the 1000ms delay. Manifesto: circular text scales with
viewport, refresh button rotates the badge one full turn in 1000ms and
swaps the affirmation. Film panel: controls are labelled, hover shift runs
300ms ease, no real media loads. Footer: four columns on desktop, lilac
hover on nav items, stacked sign-up and collapsible info on mobile.
Palette audit: search the stylesheet and confirm the only hex values are
the seven from section 1. Copy audit: brand, people, products, and prices
are invented, every link uses a reserved example domain, and no consent
banner exists. Motion audit: every timing in the code matches the motion
table, and rows marked not recorded use a plain fade without claiming a
measured value. Accessibility: keyboard focus is visible on every link and
button, decorative symbols are hidden from assistive technology, and
reduced-motion settings still the marquee and flips.

---
title: Rowen Vale — Winter Atelier
sourceUrl: https://adamlippes.com/
siteType: Fashion & Beauty
author: tole
tags: luxury-fashion, editorial-commerce, product-grid, mega-menu, ivory-minimal
---

# Rowen Vale — Winter Atelier

## Role

You are a front-end developer building the one-page homepage for Rowen Vale, a fictional luxury womenswear house selling ready-to-wear, handbags, belts, and seasonal edits. The page is a quiet, image-led storefront: almost everything is photography, ivory ground, black type, and hairline restraint. In live order it contains: a slim rotating announcement bar with a dismiss control; a header that sits transparently over the hero and then sticks, carrying six navigation entries (New Arrivals, Ready-to-Wear, Featured, Winter Edit, Accessories, Sale), a centred wordmark, and search, account, and bag icons; a full-viewport hero banner whose photograph stays fixed while the next content scrolls over it, headed "The Winter Edit" with a single "Discover Now" button; three tall category tiles side by side ("Heirlooms, Reworked — Shop Handbags", "Outerwear with Presence — Shop Outerwear", "The Finishing Touch — Shop Belts"); a centred "Just Arrived" introduction followed by a dense product rail of twenty-five garments with names, prices, and colour swatches; a full-width boutiques banner ("Our Boutiques — Book an Appointment"); a dark end-of-season sale band ("End of Season Sale — New pieces added, up to half off — Shop the Sale"); and a black footer with service links, social links, a newsletter field, and a country-and-currency selector. That is the whole page.

Commerce chrome exists but stays in the background: each navigation entry opens a tall slide-in panel from the left with grouped sub-links and a promotional tile; the bag icon opens an empty-bag drawer; search opens an overlay panel. None of these is a separate page in this build, and no checkout, account, product-detail, or collection page is built. Links are inert and point to in-page anchors or .example addresses.

Add nothing beyond this specification: no blog, no testimonials, no size-guide page, no wishlist page, no chat widget, no award badge, and no pop-up. The only form is the footer newsletter field, and it is inert.

## Goal

One self-contained page that feels like a printed lookbook that happens to sell clothes. The ground is warm ivory, the type is black, and colour arrives only inside the photography. Type is small and calm — most interface text is 12 px, headings sit around 24–25 px, and nothing shouts. Whitespace does the luxury signalling: generous vertical rhythm between bands, a centred narrow introduction above the product rail, and product cards with no borders, no shadows, and no badges competing with the garment photograph. Motion is slow where it is editorial (the one-second menu panel, the fixed hero photograph revealed and covered by scrolling, one-second fade-ins as cards enter) and quick where it is functional (200–500 ms hovers, menus, and drawers). Where a duration is not recorded in §8A, do not invent one. All photography is represented by labelled placeholder panels; load nothing external and play no audio.

## Rules

- Use only the fictional brand, garment names, prices, and copy written in this prompt. Do not substitute real names, real products, or real contact details anywhere. The inventory below is exact: three category tiles and twenty-five products, in the order given.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, swatches, and placeholder fills. Colour swatches are therefore shown as ivory, grey, black, and muted-rose discs only.
- Type is described by character only. Do not name or load any proprietary font; use a generic humanist sans-serif stack with softly flared stems and open apertures for everything, headings and interface alike.
- Motion must follow §8A, whose timings are confirmed by rendered capture and by measured stylesheet and script values. Anything not listed is not recorded and must rest settled — no invented parallax, marquee, cursor follower, or reveal.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once — announcement static, hero photograph simply in place, cards fully opaque, panels opening without travel.
- All links point to in-page anchors or to addresses ending in .example. The contact address is atelier@rowen-vale.example and the newsletter form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: full-length studio photograph of a long ivory coat on a plain ground".
- No banner, popup, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The announcement bar, menu panel, search overlay, and bag drawer are the only overlays, each opened by its labelled control.
- Prices are fictional and shown once per product, in dollars with two decimals, beneath the garment name. Do not add compare-at prices, discount percentages on cards, ratings, or stock counts, except the single muted-rose low-stock note described in the card anatomy.
- Keep garment names and prices consistent everywhere they repeat, including swatch labels and the bag drawer's empty state.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000000: primary text on ivory, the footer and sale-band grounds, button grounds on light sections, badge text, and the wordmark once the header leaves the hero.
- Warm ivory #fefcf6: the main page ground, menu-panel ground, and text on black sections.
- Paler ivory #fefcf8: alternate section ground, button text on black, and the announcement-bar text where it sits on black.
- White #ffffff: text over the hero and boutiques photographs, and the header wordmark and icons while they overlay the hero.
- Pale warm grey #e8e8e6: hairline dividers, swatch rings, placeholder-panel fills, and quiet borders.
- Soft charcoal #2f2f2f: secondary product-badge text and muted interface copy.
- Muted rose #8d5656: the low-stock note only. It appears nowhere else.

No other colours appear: no link blue, no success green, no sale red. Hover states are expressed by underlines thickening, opacity easing, and photographs cross-fading, never by a new hue. Translucent black or ivory may be derived from the values above for overlays and shadows, but no eighth hex value may be introduced.

Typography by character: one elegant humanist sans-serif throughout — softly flared stem endings, open apertures, even stroke, a slightly classical, inscriptional calm rather than a geometric or grotesque voice. Headings are regular weight, never bold, around 24 px on desktop and 22 px on small screens, with tight line height. The hero heading is about 25 px with unusually open line spacing; its supporting line is about 15 px and its button 12 px. Body copy is 16 px on desktop and 14 px on small screens; small copy is 14 px; interface text — navigation, prices, footer links, announcement — is 12 px. Navigation and announcement text carry slight letter spacing; product names are lowercase and unspaced, which is a deliberate house habit. Hierarchy comes from size, case, and whitespace, not weight.

Layout character: full-bleed photographic bands alternate with ivory content bands. The product rail is edge-to-edge with a small gutter and a peek of the next card at the right edge on narrower screens. Content bands that carry text alone centre it in a narrow measure. Corners are square throughout; nothing is rounded except colour-swatch discs and icon strokes.

## Announcement bar

A slim black bar, about 34 px tall, sits above the header. It rotates between two centred messages in 12 px uppercase ivory type with slight letter spacing: "Expedited winter delivery — order by 22 December — Details" and "End of season sale — now up to 50% off — Shop now". A small "×" dismiss control sits at the right edge; pressing it removes the bar for the session and the header moves up. The change between messages is a short horizontal slide-and-fade (timing in §8A); the dwell time on each message is not recorded, so choose a calm interval and keep it constant. Under reduced motion, show the first message statically with the dismiss control still working.

## Header and slide-in menu panel

The header begins transparent over the hero photograph, with white wordmark, navigation, and icons, and becomes a solid ivory bar with black type once the page scrolls past the hero; the background change eases over half a second (§8A). It sticks to the top of the viewport thereafter. Layout is three zones: navigation entries on the left, the wordmark "ROWEN VALE" centred in spaced capitals, and search, account, and bag icons on the right, the bag showing a count of 0. Navigation labels, in order: New Arrivals, Ready-to-Wear, Featured, Winter Edit, Accessories, Sale. Each label is 12 px uppercase; hovering underlines it with a line that grows from the left (timing in §8A).

Hovering or pressing a navigation entry opens its panel: a tall ivory sheet, about 40% of the viewport wide up to roughly 485 px, full height, sliding in from the left over one second (§8A) and overlaying the page edge, with its own scroll if the links overflow. Inside, grouped sub-links stack in a single column at 12–14 px, with a small chevron on entries that expand a further level; hovering a parent entry expands its children beneath it while collapsing its siblings. One promotional tile with a placeholder photograph and a short caption sits within the panel. The panel contents are:

- New Arrivals: a single column — New Arrivals, Coats, Dresses, Jackets, Knitwear, Pants, Skirts, Suiting, Tops, View All — beside a promotional tile captioned "The Winter Collection — Shop Now".
- Ready-to-Wear: the same category column (Coats, Dresses, Jackets, Knitwear, Pants, Skirts, Suiting, Tops, View All).
- Featured: The Winter Collection, Resort Preview, Autumn Collection, The Evening Edit, Florals After Dark, Matching Sets, Home Edit, Collaborations, The Winter Edit, each with a "Shop Now" line beneath the first and last.
- Winter Edit: Winter Edit, Handbags, Shoes, Belts, View All.
- Accessories: Handbags, Shoes, Belts, View All.
- Sale: View All Sale, Sale Matching Sets, Sale Dresses, Sale Knitwear, Sale Tops, Sale Pants & Skirts.

Moving the pointer away from both the entry and its panel, or pressing elsewhere on the page, closes the panel with the same one-second travel in reverse. Only one panel is open at a time. On small screens the navigation collapses behind a menu button that opens the same sheet as a drawer, with the first group already expanded; the wordmark stays centred and the bag icon remains visible.

Search and bag: pressing the search icon opens a full-width ivory overlay beneath the header with a single underlined search field and a submit control; pressing the bag icon opens a right-side drawer headed "Bag (0)" with the empty state "Your bag is empty", a "Continue shopping" link, a subtotal line reading "$0.00", and an inert checkout button. Both overlays fade-and-settle in quickly (§8A). The account icon is an inert link. No account page, search results page, or checkout is built.

## Hero — The Winter Edit

A full-viewport photographic banner. The placeholder panel reads "Placeholder: editorial photograph of two models in long winter coats against a pale studio backdrop, generous negative space on the right". The heading "The Winter Edit" sits in the middle-right of the frame on desktop, centred on mobile, in white regular-weight type at about 25 px, with a single outlined white button beneath it reading "Discover Now" at 12 px uppercase. The whole banner is also clickable through to the same inert destination as the button.

The defining behaviour is the fixed photograph: the banner section is clipped to its own box while its photograph is fixed to the viewport at full height, so as the visitor scrolls, the following ivory content slides up and covers the still photograph like a curtain, and scrolling back up uncovers it. There is no scaling, panning, or fading of the photograph itself — it simply stays while the page moves over it. The header overlays the top of this banner in its transparent state. On mobile the heading and button sit lower in the frame, still over the photograph.

## Three category tiles

Directly after the hero, three tall photographic tiles stand side by side with no gap, each a link with a heading and a shop line overlaid near its base in white type:

1. "Heirlooms, Reworked" — "Shop Handbags". Placeholder: structured handbag held against a tailored coat, warm neutral backdrop.
2. "Outerwear with Presence" — "Shop Outerwear". Placeholder: model in a sweeping double-breasted coat, three-quarter view.
3. "The Finishing Touch" — "Shop Belts". Placeholder: close crop of a belted waist over knitwear.

Headings are about 24 px regular weight; shop lines are 12 px uppercase and underlined on hover. Tiles are portrait in proportion, roughly twice as tall as wide on desktop. On small screens they stack or become a swipeable row — the exact small-screen arrangement is not verified, so stack them full-width in the same order and keep the overlay text legible. No prices or product counts appear on the tiles.

## Just Arrived — introduction and product rail

A centred ivory band introduces the rail: heading "Just Arrived" at about 24 px, and one sentence beneath at 14–16 px: "Our newest pieces have arrived, in time for the season. Selected sizes, while they last." The whole block fades in as it enters the viewport (§8A).

Below it, the product rail: twenty-five garment cards in a horizontally scrollable row on desktop showing six at a time with the next card peeking at the edge, and two at a time on tablet and phone widths. Arrow controls at the rail's ends move it by a page; their exact styling is quiet — small chevrons in black on ivory. Cards have no border, shadow, or background panel. Each card is: a portrait photograph placeholder at roughly a 5:7 ratio (height about 140% of width); beneath it, the garment name in lowercase 12–14 px; the price in 12 px on the next line; and, where the garment comes in more than one colour, a "Select colour:" line with small swatch discs in ivory, grey, black, or muted rose. Hovering a card cross-fades the photograph to a second view of the same garment while it scales very slightly, to 1.03 (§8A); the name underlines. Card information fades in once as each card first enters the viewport (§8A). One card carries a low-stock note in muted rose; all other badges are absent.

The twenty-five products, in exact order, with fictional prices:

1. celia gown — $2,480.00 — swatches: black, ivory.
2. mara top — $980.00 — swatches: ivory, grey.
3. odette skirt — $1,420.00 — swatches: grey, black.
4. ines top — $1,610.00 — swatches: ivory.
5. blanche dress — $1,840.00 — swatches: ivory, black.
6. seraphine skirt — $2,190.00 — swatches: black.
7. corin pant — $1,690.00 — swatches: grey, ivory.
8. vivienne jacket — $2,990.00 — swatches: ivory, black.
9. camille skirt — $1,790.00 — swatches: black, grey.
10. eloise blouse — $1,390.00 — swatches: ivory.
11. odile coat — $4,850.00 — swatches: grey. Low-stock note: "Only a few remaining".
12. agnes cardigan — $1,090.00 — swatches: ivory, grey, black.
13. ruth shell — $640.00 — swatches: black, ivory.
14. june pant — $990.00 — swatches: ivory, grey.
15. opaline dress — $2,480.00 — swatches: ivory.
16. fern knit — $1,090.00 — swatches: grey, black.
17. casimir coat — $4,990.00 — swatches: black.
18. theo pant — $1,190.00 — swatches: grey.
19. sylva dress — $1,840.00 — swatches: ivory, black.
20. nellie top — $1,190.00 — swatches: ivory, grey.
21. alba dress — $1,840.00 — swatches: ivory.
22. marlow dress — $2,040.00 — swatches: black, ivory.
23. ines blouse — $1,340.00 — swatches: ivory, grey.
24. odette skirt — $1,420.00 — swatches: grey, black. (A repeat listing, as rails often carry a returning favourite; keep it.)
25. june pant — $990.00 — swatches: ivory, grey. (Also repeated; keep it.)

Placeholder labels name the garment and view, for example "Placeholder: studio photograph of the celia gown, front view" and on hover "Placeholder: studio photograph of the celia gown, back view". No quick-add button, wishlist heart, rating, or size selector appears on any card in this build.

## Boutiques banner

A second full-width photographic banner, shorter than the hero, with the same fixed-photograph curtain behaviour as it is covered by the sale band below. Heading "Our Boutiques" in white at about 24 px, centred, with an outlined white button beneath reading "Book an Appointment" at 12 px uppercase. Placeholder: sunlit boutique interior with rails of ivory and black garments and a marble table. The whole banner is clickable to the same inert destination as the button.

## End of Season Sale band

A black band with centred ivory text: heading "End of Season Sale" at about 24 px, one line beneath — "New additions, up to 50% off." — and an underlined ivory link "Shop the Sale" at 12 px uppercase. The block fades in as it enters the viewport (§8A). No countdown, no product thumbnails, and no percentage badges appear in this band.

## Footer

A black footer in ivory 12 px type. The top row carries the country-and-currency selector at the left — a button reading "United States | USD $" that opens a long scrollable list of countries with their currencies — and a search link. Below, link columns in a single quiet row that wraps on small screens: About, Boutiques, Lookbook, Contact, Size Guide, Leather Care, Shipping & Returns, FAQ, Digital Certificate Activation, Terms of Use, Privacy Policy, Terms of Service, Careers. Social links follow as text: Instagram, Facebook, LinkedIn. The newsletter block is headed "Shop each season first" with an email field labelled "Email address" and a "Submit" button; it is inert and posts to a .example address, with no confirmation state specified. The final line reads "All Rights Reserved © 2026 Rowen Vale". Footer links underline on hover; the selector list opens with the same quick fade-and-settle as the header overlays (§8A).

## §8A Motion Table

Timings are measured values only, in priority order: rendered capture first, then stylesheet, then script, then live observation. Anything not listed is not recorded and must rest settled.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load / rotation | Announcement message | Slides in horizontally from 15 px offset while fading from transparent to opaque, after a matching delay; outgoing message slides out the opposite way | 250 ms, delay 250 ms | ease-in-out |
| Scroll past hero | Header background | Transparent over hero to solid ivory (and reverse at top) | 500 ms | ease |
| Hover / press nav entry | Menu panel sheet | Slides in from fully off-canvas left to rest; reverse on close | 1000 ms | ease-in-out |
| Hover nav entry | Nav label underline | Underline grows from left to full label width | 500 ms | ease |
| Hover parent sub-link | Child link group | Expands beneath parent while siblings collapse | not recorded | not recorded |
| Open search / selector list | Overlay panel | Fades in while settling down from 15 px above | 200 ms | ease |
| Open bag drawer | Drawer | Slides in from the right edge | not recorded | not recorded |
| Scroll | Hero and boutiques photographs | Photograph fixed to viewport inside its clipped section; following content covers and uncovers it; no transform on the photograph | scroll-linked | scroll-linked |
| Enter viewport, once | Section introductions and card information | Fades in from transparent to opaque, beginning about 80 px before fully in view | 1000 ms | ease |
| Hover product card | Card photograph | Cross-fades to second view while scaling to 1.03; first view fades out | 500 ms | ease |
| Hover product card | Garment name | Underline appears | 100 ms | ease |
| Hover tile shop line / footer link | Link underline | Underline thickens | 100 ms | ease |
| Press button | Button | No recorded press effect; keep instant | not recorded | not recorded |
| Rail arrows / swipe | Product rail | Scrolls horizontally by a page | not recorded | not recorded |

Notes: the fade-in-on-enter applies to the "Just Arrived" block, each card's information block, and the sale band, fires once per element, and does not repeat on scroll back. The menu panel's one-second travel is the slowest interface motion on the page and should feel deliberate, not laggy — it is a heavy sheet, not a dropdown. The announcement rotation dwell is not recorded. No loader, splash screen, marquee, parallax drift, or cursor effect is specified; if it is not in the table, it does not move.

## Responsive

Measured breakpoints cluster at 750 px and 990 px, with a minor step at 1400 px. At 990 px and above: six product cards across the rail, full navigation row, menu panel about 40% wide, hero heading middle-right. Between 750 px and 989 px: two cards across with a peek of the next, navigation still present but tighter. Below 750 px: heading size steps from 24 px to 22 px and body copy from 16 px to 14 px; navigation collapses behind a menu button opening the drawer sheet with its first group expanded; the header remains sticky; the announcement bar stays at about 34 px with centred text; hero heading and button centre and sit lower; product rail shows two cards across with a peek; footer columns wrap and the newsletter field goes full width. The three category tiles' exact small-screen arrangement is not verified — stack them full-width in order. The fixed-photograph curtain behaviour applies at all widths. Touch targets for icons, swatches, and rail arrows must remain comfortably tappable even though the type stays at 12 px.

## What does not exist

No consent or cookie banner. No pop-up, exit modal, chat widget, award badge, or app-install prompt. No blog, journal, testimonials, press logos, or social feed. No product-detail, collection, account, search-results, wishlist, or checkout page. No quick-add, size selector, rating stars, review count, or compare-at price on any card. No countdown timer in the sale band. No video, audio, marquee, loader, or splash screen. No second hero slide — the hero is a single fixed photograph. Nothing beyond the announcement bar, header and its panels, hero, three tiles, introduction and twenty-five-card rail, boutiques banner, sale band, and footer described above.

## Build

Build one self-contained page with no external requests: no webfonts, no icon fonts, no image files, no libraries. Icons (search, account, bag, menu, chevrons, close) are inline SVG strokes in currentColor. Photographs are labelled placeholder panels in pale warm grey with a short caption naming the intended image and view; card placeholders need a second labelled panel for the hover view. Implement the fixed-photograph banners with a clipped section and a viewport-fixed inner panel, falling back to a simply positioned panel under reduced motion. Implement fade-in-on-enter with an intersection observer, once per element, 1000 ms ease, starting slightly before the element is fully visible. The menu panel, search overlay, bag drawer, announcement rotation and dismissal, rail scrolling, and country selector are the only interactive state. All links are inert anchors or .example addresses; the newsletter form posts to a .example address and does nothing else.

## Verify

Check, in order: the announcement bar rotates two messages with a working dismiss control and no other banner exists; the header is transparent over the hero, solid ivory after it, and sticky throughout; each of the six navigation entries opens its correct panel sliding from the left over one second, one at a time, closing on pointer-leave; the hero photograph stays fixed while the tiles cover it on scroll and uncovers on scroll back; the three tiles appear in order with correct headings and shop lines; the rail holds exactly twenty-five cards in the listed order with correct lowercase names, prices, and swatches, six across on desktop and two with a peek on phone widths; hovering a card cross-fades to its second view at 1.03 scale over 500 ms; card information and section introductions fade in once over 1000 ms; the boutiques banner and black sale band follow in order; the footer carries the selector, all thirteen service links, three social links, the inert newsletter field, and the copyright line; only the seven palette hex values appear anywhere; no real brand, product, or contact detail appears outside the source reference; and with reduced motion requested, everything rests settled with all controls still working.

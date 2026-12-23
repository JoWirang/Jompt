---
title: Stillroom
sourceUrl: https://tadaimacph.com/
siteType: Shopping & Retail
author: tole
tags: design-store, apartment-store, product-carousel, editorial-retail, minimal-commerce
---

# Stillroom

## Role

You are a front-end developer building a one-page homepage for Stillroom, a fictional design store selling furniture, lighting, tableware, objects and works from independent designers, online and from a small apartment store. It is a storefront homepage, not a working shop: no product pages, cart drawer, checkout, search results, account, or second page. In order, the page contains: a slim black announcement bar with a delivery message; a white header with the wordmark, four navigation links (Shop, Brands, About, Journal) and three utility links (Favorites, Search, Bag (0)), collapsing to a Menu button on small screens; a full-width photographic hero placeholder with a small eyebrow line, a large headline, two calls to action, and an "In the photograph" credit list of three pictured products; a row of eight shop-category links; a "New In" section with a "Shop all new arrivals" link and a horizontally scrolling product carousel of twenty cards, each a square image placeholder, an optional "Sold Out" or "New" badge, a product name and a maker name, with previous/next arrow buttons; a four-column service row (free pickup, free delivery over a threshold, free regional shipping over a threshold, returns window); a "Kitchen & Table" editorial section headed "Set for the Table" with a short paragraph, four product cards and an "Explore Kitchen & Table" link; two side-by-side promotional tiles (a lamp back in stock, and a cutlery collection introduction); a "Designer in Focus" section about a jewellery maker with a portrait placeholder, a short paragraph, a pictured-product caption, four product cards with "New" badges and a "View" link; a "Featured in Journal" section with one large article card and two smaller article titles; a "Visit" section for the apartment store with address, opening hours, an interior photograph placeholder and a Directions link; a "Follow us" line with a social handle; a newsletter block offering a first-order discount, with an email input, a Sign up button and a small-print disclaimer; and a footer with three link columns (Shop, About, Client services), a copyright line and legal links. All names, products, figures and addresses here are fictional. Links are inert anchors or .example addresses. Add nothing beyond this specification.

## Goal

One page that feels like a quiet gallery that happens to sell things: white ground, black type, hairline grey dividers, square corners everywhere, generous white space, and product photography doing all the visual work. Type is a neutral grotesque sans, medium weight, tight-tracked, mostly small (11px and 14px) with calm 24px to 46px headings. Motion is restrained: product images cross-fade on hover, the carousel fades as it moves, and nothing bounces, parallaxes or autoplays. Where a duration is not recorded in §8A, do not invent one. Imagery is represented by labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Build exactly one page with the sections listed in the Role, in that order. Do not add product pages, a cart, checkout, search, filtering, or a journal article view.
- Use only the five measured hex colours in §1. Every other colour need is described in words and mixed from the palette.
- Type is described by character only: a neutral grotesque sans, medium weight, tight letter-spacing. Do not name or load any proprietary typeface.
- All imagery is a labelled placeholder box with a hairline border and a short caption naming what belongs there, for example "Placeholder: stoneware bowl product photograph". Never embed photographs, icon fonts, or external assets.
- Links point to in-page anchors or addresses ending in .example, for example hello@stillroom.example. Never use a real domain.
- Product cards show name and maker only; do not add prices, ratings, or add-to-bag buttons, because none are part of this homepage specification.
- Motion timings come only from §8A. Anything marked "not recorded" must be implemented without a claimed duration, or left static.
- Respect prefers-reduced-motion: carousel movement and hover cross-fades become instant.
- Header, carousel arrows, category links and the newsletter form must be fully keyboard reachable, with visible focus rings in black.
- No consent banner, no pop-up, no chat widget, no autoplaying media, and no tracking scripts.

# Replica Specification

## §1 Palette and type

Measured palette, five colours only:

- Page ground and inverse text, white: #fff
- Primary text, announcement bar and badges, black: #000
- Secondary text, maker names and small print, mid grey: #696969
- Hairline dividers and placeholder borders, pale grey: #ededed
- Soft dark surface for the footer text block if needed, dark grey: #2e2e2e

The announcement bar and "Sold Out" badges invert the scheme: black ground, white text. "New" badges are white ground, black text, hairline border. Dividers are 1px pale-grey lines. Corners are square (0 radius) on cards, placeholders, inputs and buttons; there are no shadows.

Type character: one neutral grotesque sans family for everything, medium weight throughout, letter-spacing tight (about -0.5px at small sizes, tighter at display sizes). Measured size scale: 11px for badges, credits and small print; 14px for navigation, product names, maker names and body copy; 16px and 20px for lead-ins; 22px, 24px and 25px for section headings; 30px for larger headings; 38px and 46px for the hero headline steps. Line heights are tight for headings (about 1.1) and comfortable for body copy (about 1.5). Eyebrow lines above headings are 11px or 14px, medium, black or mid grey.

Spacing follows a measured rhythm of 4, 6, 8, 10, 12, 14, 16, 20, 24 and 40px gaps, with 20px side padding on the page shell. Content is full-bleed for the hero and otherwise inset by the 20px shell padding; product grids use 10px to 20px gaps.

## Announcement bar and header

A slim black bar across the very top carries one centred line of white 11px text: "FREE DELIVERY OVER 800 TO A PICKUP POINT · FREE REGIONAL SHIPPING OVER 250". It is static; no marquee timing was measured.

Below it, the header is a white bar with a 1px pale-grey bottom border: wordmark "Stillroom" left; Shop, Brands, About and Journal links next; Favorites, Search and "Bag (0)" right, all 14px medium black. On small screens the navigation collapses behind a "Menu" button (with a "Close" state) while Bag (0) stays visible; the overlay menu lists the same links stacked. Menu open/close timing is not recorded; use an instant toggle without claiming a measured duration.

## Hero

The hero is a full-width photographic placeholder, roughly landscape, captioned "Placeholder: steel cafetières, a stoneware pitcher, a dark bowl, a paper table lamp and stoneware cups on a black lacquered table in the apartment store". Overlaid or directly beneath it, in order: the eyebrow "The Stillroom Selection" at 14px; the headline "Design for Intentional Living" at the 46px display step on desktop and the 38px step on small screens; two text-link calls to action with underlines, "Explore the selection" and "Visit our Apartment Store"; and a small credit block headed "In the photograph" at 11px listing three pictured products, each "Product · Maker": "Paper Table Lamp · Northlight Studio", "Steel Cafetière, 8 Cup · Hartwell & Co." and "Cup With Handle, Stoneware · Lise Brandt". Any hero entrance animation is not recorded; keep the hero static on load.

## Category row

Directly under the hero, eight category links in one row separated by hairlines, 14px medium, wrapping to two rows on small screens: Gift Shop, Living, Lighting, Kitchen & Table, Bath & Beauty, Clothing & Jewellery, Art & Objects, Publishing. Hover fades the link opacity (see §8A).

## New In carousel

A section header row: "New In" at 24px left, "Shop all new arrivals" as a 14px underlined link right. Below, a horizontally scrolling row of twenty product cards with previous/next arrow buttons at the row's edge. Each card is a square image placeholder with a hairline border, an optional badge pinned to a corner ("Sold Out" black on white text, or "New" white with hairline border), then the product name at 14px black and the maker name at 14px mid grey. No prices. On hover, the card image cross-fades to a second placeholder view (caption suffix "— alternate view") over 200ms ease-in-out. Moving the carousel fades the incoming cards' opacity over 450ms ease on small screens; the desktop carousel timing beyond the 300ms opacity fade in §8A is not recorded separately.

The twenty cards, in order (badge in brackets where present):

1. "Ember Scented Candle" — Maren Holt [Sold Out]
2. "Sculptural Bowl – Brown" — Kaja Amsel Studio [Sold Out]
3. "Cloud Sculpture – Dark Metallic" — Kaja Amsel Studio [Sold Out]
4. "Cloud Sculpture – White" — Kaja Amsel Studio [Sold Out]
5. "Pavilion Six-Piece Place Setting, Black" — Hartwell & Co. [Sold Out]
6. "Sculptural Ceramic Pitcher 27" — Lotte Hald Ceramics [Sold Out]
7. "Sculptural Vase – Round Ash" — Lotte Hald Ceramics [Sold Out]
8. "Sculptural Vase – Black Folded" — Nina Grane Studio [Sold Out]
9. "Taper Candles, Set of 6 – Off-White" — Nagel & Holm [Sold Out]
10. "Handwoven Coasters 31" — Sunde Weavers [Sold Out]
11. "Chawan Bowl No. 1 – Dark Grey" — Fabien Marchand [Sold Out]
12. "Chawan Bowl No. 3 – Charcoal" — Fabien Marchand [Sold Out]
13. "Conical Kettle" — Alvera [Sold Out]
14. "Zeug 4-Piece Cutlery Set" — Form & Field [Sold Out]
15. "V Table Knife" — Form & Field [Sold Out]
16. "V Salad Servers" — Form & Field [Sold Out]
17. "Key Clochette" — Sonari [Sold Out]
18. "Candle Holder – Chrome" — Nagel & Holm [Sold Out]
19. "Candle Holder, Set of 3 – Brushed Chrome" — Nagel & Holm [Sold Out]
20. "Vase – Chrome" — Nagel & Holm [Sold Out]

Placeholder captions name each product photograph, for example "Placeholder: Ember Scented Candle product photograph".

## Service row

Four equal columns separated by hairlines, 14px black text, stacking on small screens: "Free pickup at the apartment store", "Free delivery to a pickup point over 800", "Free regional shipping over 250", "14-day returns".

## Kitchen & Table

An eyebrow "Kitchen & Table", a 30px heading "Set for the Table", and a 14px paragraph: "Handcrafted ceramics, glassware and metal objects with an emphasis on materiality, form and everyday use." Four product cards in a row (same card pattern as New In, no badges): "Small Rectangle Grip Tray" — Kaymer Works; "Sculptural Stoneware Bowl – Mineral Grey" — Bertel Brun; "Sculptural Ceramic Pitcher 21" — Lotte Hald Ceramics; "Stoneware Cup – Charcoal" — Bertel Brun Under the row, an underlined link "Explore Kitchen & Table".

## Promotional tiles

Two side-by-side tiles, each a wide photographic placeholder with a caption line beneath at 14px: "Placeholder: paper table lamp in a calm interior" with "Paper Lamp · Back in stock" and maker "Balna Studio"; and "Placeholder: brushed steel cutlery laid on linen" with "Introducing the Zeug cutlery collection". Tiles stack vertically on small screens. Tile hover timing beyond the shared opacity fade is not recorded.

## Designer in Focus

An eyebrow "Designer in Focus", a 30px heading "Aya Lindqvist", and a paragraph: "Aya Lindqvist's city studio is built around a hand-drawn pear. Pictured: The Pear Necklace in recycled sterling silver." A portrait placeholder captioned "Placeholder: jewellery maker at work in her studio" sits beside the text. Four product cards follow, each with a "New" badge: "The Pear Necklace" — Aya Lindqvist; "The Pear Earring" — Aya Lindqvist (shown in three finishes, three separate cards). An underlined link "View Aya Lindqvist" closes the section.

## Featured in Journal

An eyebrow "Featured in", a 24px heading "Journal". One large article card: a wide photographic placeholder captioned "Placeholder: white modernist villa above the sea", the title "A Modernist Villa: Visiting a 1926 House on the Coast" at 24px, and the excerpt "A first house designed in 1926 on a hillside above the sea. Notes and photographs from our visit." Two smaller article titles follow as 20px links: "A Modern Chateau in Brick and Glass" and "Woven Narratives: Inside a Textile Studio".

## Visit

An eyebrow "Visit", a 30px heading "Apartment Store, 11 Silk Lane", and a 14px line: "2nd floor, 1113 Old Town · Tuesday–Friday 10–17 · Saturday 11–15 · Monday by appointment". A wide interior placeholder captioned "Placeholder: inside the apartment store — shelves of ceramics, glass and lighting", a caption "Inside the Apartment Store", and an underlined "Directions" link.

## Follow and newsletter

A "Follow us" eyebrow and the handle "@stillroom.example" at 20px. Then the newsletter block: a 24px heading "10% off your first order", the line "10% off your first order*, new arrivals, Journal stories and invitations to events at the apartment store.", an email input with placeholder "Email address" and a black "Sign up" button, and 11px mid-grey small print: "By signing up, you agree to receive emails from Stillroom. Unsubscribe at any time. *Excludes furniture, art and selected brands." No real submission happens in this build: prevent the default and show a short confirmation line "Thank you — please check your inbox." The confirmation timing is not recorded.

## Footer

A white footer with a 1px pale-grey top border and three link columns at 14px: "Shop" (All Products, New Arrivals, Gift Card), "About" (Stillroom, Apartment Store, Stillroom Journal), and "Client services" (FAQ, Contact, Shipping Info, Return Policy). Bottom row in 11px mid grey: "©2026", "Terms of Service", "Privacy Policy", "Cookie settings" — the last is an inert link only; no consent banner is built. Columns stack on small screens.

## §8A Motion Table

Timings below were measured from a rendered capture of the reference page at 1440 by 900 and 390 by 844, reconciled with its own inline styles. "Not recorded" means the motion was not measured; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Hover | Product card image | Opacity cross-fade to alternate view (183 measured inline transitions) | 200ms | ease-in-out |
| Hover | Hero and tile imagery | Opacity fade (3 measured inline transitions) | 300ms | ease-in-out |
| Rendered, desktop and mobile | Page element opacity transition | Opacity fade, single iteration, fill backwards | 300ms | ease-in-out |
| Click carousel arrows, mobile | Incoming product cards | Opacity fade, repeated per move (5 measured) | 450ms | ease |
| Scroll | Section reveals | Not recorded — no scroll-triggered timing was measured; keep static or reveal instantly | not recorded | not recorded |
| Click | Mobile Menu open and close | Not recorded | not recorded | not recorded |
| Hover | Navigation, category and footer links beyond opacity fade | Not recorded | not recorded | not recorded |
| Submit | Newsletter confirmation | Not recorded | not recorded | not recorded |

Rendered capture confirmed the page loading at both viewports (desktop page height about 6478px, mobile about 6364px) with the opacity transitions above actually running; no consent or loader animation is included in these figures, and no consent control was clicked.

## Responsive

Measured breakpoints: a small-screen layout at max-width 809px, a tablet layout from 810px to 1199px, and a desktop layout at min-width 1200px. At 809px and below: the header collapses to wordmark, Bag (0) and a Menu button; the hero headline drops from the 46px step to the 38px step; the category row wraps; the New In carousel shows fewer, larger cards with arrow buttons; the service row, Kitchen & Table grid, promotional tiles, Designer in Focus layout and footer columns stack; the newsletter input and button go full width. Between 810px and 1199px the grids use intermediate column counts; the exact intermediate counts were only partly measured, so choose sensible two- or three-column layouts there. Rendered capture evidence covers one desktop viewport (1440 by 900) and one mobile viewport (390 by 844); widths between and beyond those were not rendered, so treat intermediate behaviour as specified by the breakpoints above rather than visually verified.

## What does not exist

- No second page: no shop listing, product detail, brand page, journal article, or about page is built; those words appear only as inert links.
- No working cart, bag drawer, checkout, payment, or order flow; "Bag (0)" is static text.
- No search interface, filtering, sorting, or pagination.
- No prices, ratings, reviews, or add-to-bag buttons on product cards.
- No account, login, favorites list, or wishlist behaviour.
- No embedded photographs, icon fonts, or brand logos; all imagery is labelled placeholder boxes.
- No consent banner, pop-up, chat widget, autoplaying media, or tracking.
- No testimonials, press logos, or statistics band beyond what is specified above.

## Build

Build one self-contained HTML page, inline styles and script, no external fonts, images, libraries, or analytics. Semantic landmarks throughout. Carousel: native scroll container with scroll-snap, arrow buttons scroll by one card group, keyboard focusable, opacity fade per §8A, instant under prefers-reduced-motion. Mobile menu traps focus, closes on Escape, restores focus. Placeholders use role="img" with matching aria-labels. Outbound links point to anchors or .example addresses only.

## Verify

- Open the page at 1440 by 900 and 390 by 844: announcement bar, header, hero, and every section appear in the specified order with no horizontal scroll except inside the New In carousel.
- Hover a product card: the image placeholder cross-fades to its alternate view over about 200ms; move the carousel with the arrow buttons and confirm the incoming cards fade.
- On a narrow viewport, confirm the Menu button opens and closes the navigation, closes on Escape, and Bag (0) stays visible.
- Tab through the page: every link, carousel arrow and the email input is reachable with a visible black focus ring.
- Submit the newsletter form with a sample address: the confirmation line appears with no network request.
- Search the finished file: exactly the five hex colours from §1 appear, no external URLs except .example addresses and in-page anchors, no proprietary typeface names, and no consent banner markup.
- Enable prefers-reduced-motion and reload: carousel movement and hover cross-fades are instant.

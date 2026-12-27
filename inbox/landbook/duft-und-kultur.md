---
title: Scent & Story — Niche Perfume and Candle Shop
sourceUrl: https://duftundkultur.com
siteType: Fashion & Beauty
author: tole
tags: niche-perfume, editorial-commerce, product-rail, mega-menu, ivory-minimal
---

# Scent & Story — Niche Perfume and Candle Shop

## Role

You are a front-end developer recreating the homepage of a fictional niche fragrance retailer, "Scent & Story", as a single self-contained page. The shop sells niche perfumes, scented candles, room fragrances, body care and home textiles from many small international labels, online and in a handful of physical stores. The tone is editorial and calm rather than salesy: seasonal storytelling first, product rails second, prices always visible.

## Goal

Build one long scrolling homepage that feels like a quiet, paper-white boutique magazine with a working shop attached: a slim header with a mega menu, a seasonal hero, alternating product rails and editorial blocks, staff-pick quotes, a gift-finder entry with a slow marquee, and a store-list footer. Every product card shows a scent-family line, a fictional label name, a product name with size, and a price in euros.

## Rules

- Fictionalise everything: invented label names, product names, store streets and copy. Links point to `https://example.example/...` paths only.
- Use plain placeholder boxes (labelled, with the intended aspect ratio) for all photography; do not hotlink or invent image URLs.
- No cookie banner, consent dialog, newsletter popup or announcement-bar replica of any kind.
- Motion timings come only from the §8A table; anything marked "not recorded" must stay unanimated or use a plain instant state change — never invent a duration.
- Respect `prefers-reduced-motion`: disable the marquee, zooms and menu slide.
- Prices, scent notes and "bestseller" / "sold out" badges are part of the card layout, not decoration to drop.

# Replica Specification

## §1 Palette and type

Measured palette (homepage HTML plus its own linked stylesheets only): near-black ink `#030305`, paper white `#ffffff`, warm ivory page tint `#f3f1ec`, pale stone `#e8e5de`, soft cream `#f5efe1`, and muted greige `#e6e0d6`. The page is overwhelmingly white and ivory with black text; colour arrives through product photography placeholders and small badge chips, not through UI chrome. Borders are hairline stone-grey; buttons are square-cornered (zero radius) black or white.

Type character: display headings in a wide, light, high-contrast serif, set uppercase with tight letter-spacing and a line-height around 0.9, scaling fluidly up to very large sizes. Body and UI text in a clean humanist sans at small sizes (roughly 13–16px) with generous 1.7 line-height and slight letter-spacing. Eyebrows and subheadings are the same sans, semibold, uppercase, letterspaced. Italic serif accents may appear inside display headings. Do not use a geometric or rounded sans; the contrast between the elegant wide serif and the plain small sans is the identity.

## §2 Header and mega menu

A slim sticky header on white: wordmark left ("Scent & Story" in the display serif), primary nav in the centre (Perfumes, Room Fragrance, Care, Home, Labels, Gifts, Seasonal), and icon actions right (search, wishlist with a count, account, bag). Hovering a nav item opens a full-width mega menu panel with columns: shop-by-scent-family links (citrus, aquatic, green, aromatic, fruity, floral, powdery, gourmand, spicy, amber, woody, leathery, smoky), category links, and a featured-series column with a placeholder image and product count. A gift-finder teaser and a store-visit line with opening hours sit at the panel's edge. On mobile the nav collapses behind a burger button that slides in a full-height menu panel (see §8A).

## §3 Seasonal hero

A full-width hero with a large placeholder photograph (candlelight, fir branches, wrapped gifts — described in the placeholder label), an oversized serif headline such as "We have made a little scene." and one supporting sentence about candlelight and gifts you would keep yourself, ending with an underlined text link "Please come in." Text sits over or beside the image with lots of white space; there is no button pill and no carousel chrome in the hero itself.

## §4 Product rail — seasonal series

Directly under the hero, a horizontal product rail introduced by a serif series title (for example "Forests"), a one-line description and a "To the series" link. Cards in a row, horizontally scrollable/paged with small dot or arrow controls: placeholder product image, optional "Bestseller" badge, scent-family line in small uppercase ("Woody · Green"), fictional label name, product name with format and size ("Scented Candle · 190 g"), and price ("€52"). A quick-add bag button appears on card hover on desktop. Include about six cards mixing candle, diffuser, room spray, fragrance oil, liquid soap and a refill.

## §5 Staff picks with quotes

An editorial section pairing short first-person quotes from three fictional team members with the candle each one picked. Each entry: a large serif pull-quote about what the scent reminds them of, attribution ("Name · Team Pick · Product"), then the product card beside or below it, including a "Sold out" state on one card. Alternate quote/card order per row on desktop; stack on mobile.

## §6 Gift wrapping editorial

A quiet two-column block: serif heading "Wrapped with love", two sentences explaining that every order is wrapped by hand in the flagship store, and a large placeholder image (scissors, dark red satin ribbon, pale paper, a black flacon). No call-to-action button; the image carries the section.

## §7 Home textiles rail and editorial duos

A second product rail for home comforts (hot-water bottles, blankets) with the same card anatomy and prices, followed by two editorial-plus-products blocks in the hero style: "Coming Home — candles for evenings that start early" and "After Dark — scents for evenings that end late", each with a "To the editorial" link and three to four product cards (candles in the first, perfumes in the second) showing scent families and prices from roughly €48 to €195.

## §8 Gift-finder entry

A full-width entry block asking "Who are you looking for a gift for?" with the subline "A gift in a few questions" and a slow, infinite two-row marquee of recipient words or small placeholder tiles drifting in opposite directions behind/around the question (timings in §8A). The whole block is one link to `https://example.example/gift-finder`.

## §8A Motion Table

Evidence priority: rendered capture first, then measured CSS, then script literals. Captured at 1440×900 and 390×844 with scrolling, hovering and a reload; no consent or popup control was clicked or hovered.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Staff-picks section wrapper | Opacity fade-in | 500 ms | ease (per-keyframe) | Rendered capture, both viewports |
| Page load, infinite | Gift-finder marquee row 1 | Translate X to −50% loop | 90000 ms | linear | Rendered capture |
| Page load, infinite | Gift-finder marquee row 2 | Translate X loop, reverse direction | 100000 ms | linear | Rendered capture |
| Hover | Nav and text links | Underline grows via background-size | 200 ms | ease-in-out | Rendered capture (most frequent transition) |
| Hover | Product card image | Slow zoom (transform scale) | 1200 ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered capture, both viewports |
| Hover | Quick-add button, card overlays | Opacity and transform reveal, some with 50 ms stagger delay | 400 ms | ease / cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered capture |
| Hover | Links and icon buttons | Colour / background-colour change | 200 ms | ease | Rendered capture |
| Scroll | Header | Transform shift (condense/hide behaviour) | 800 ms | cubic-bezier(0.45, 0, 0.25, 1) | Rendered capture |
| Tap burger (mobile) | Menu panel | Slides in from the left (translate −100% to 0) | 1100 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture + measured CSS |
| Tap burger (mobile) | Menu panel contents | Fade with 16px rise, staggered | 900 ms, delays 300 ms and 450 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Tap wishlist heart | Heart icon | Pop/pulse | 350 ms | ease | Measured CSS only |
| Scroll into view | Section reveal animations | — | not recorded | not recorded | Not observed in capture |
| Rail paging | Product rail page change | — | not recorded | not recorded | Not observed in capture |
| Open cart/search drawer | Drawer slide | — | not recorded | not recorded | Drawers exist in markup; opening not captured |

Shared timing tokens measured in CSS: fast 200 ms, base 400 ms, image zoom 1200 ms, standard easing cubic-bezier(0.2, 0.7, 0.2, 1).

## §9 Footer

A pale ivory footer with three link columns — Service (About, Contact, Shipping, Returns, Withdrawal, Vouchers, Newsletter), Currently popular (seasonal collection, niche scents, scented candles, labels A–Z) and Stores (four fictional street addresses in four towns) — plus a social handle line and a short paragraph about scent. Column headings are small uppercase sans; links are plain text with the 200 ms underline hover. Duplicate the columns once only; no payment-icon row is required.

## Responsive

Verified by capture at 1440×900 (desktop) and 390×844 (mobile) only; intermediate widths were not rendered, so treat the following as measured breakpoints from the homepage CSS rather than observed layouts: layout shifts at 700px, 900px, 1000px and 1400px. On mobile the header shows burger, wordmark and icons; rails become swipeable single rows with cards around 45% width; editorial duos stack; the mega menu becomes the sliding panel described in §8A. On desktop the content column is full-bleed with roughly 20px gutters growing at wider breakpoints, rails show four to five cards, and hover-only affordances (quick-add, image zoom) are gated behind fine-pointer/hover media queries. Exact tablet behaviour is not verified — keep it a simple interpolation between the two captured states.

## What does not exist

- No cookie or consent banner, and no newsletter popup, in the replica — even though commerce sites often have them.
- No hero carousel, autoplay video, parallax background or scroll-jacking.
- No rounded pill buttons, drop shadows on cards, gradient backgrounds or coloured section bands beyond ivory/stone tints.
- No star ratings, review counts, discount strikethrough prices or countdown timers on the homepage cards.
- No real brand names, real store addresses or real product photography.

## Build

One HTML file with embedded CSS and minimal vanilla JS (burger menu toggle, rail paging buttons, wishlist heart toggle). Semantic landmarks: header, nav, main, section per block above, footer. Placeholder boxes are divs with the stone tint, a dashed hairline border and a centred label naming the intended photo and its aspect ratio. Product data lives in a small JS array rendered into rails, or hard-coded HTML if simpler — either is fine, but card anatomy must stay identical across rails. All links use `https://example.example/` paths.

## Verify

- Header, hero, both rails, staff picks, wrapping block, both editorial duos, gift-finder marquee and footer all present in that order.
- Every card shows badge (where applicable), scent family, label, name with size, and price; one card shows "Sold out".
- Hover a card on desktop: image zooms over 1200 ms, quick-add fades in over 400 ms; link underlines grow over 200 ms.
- Marquee rows drift in opposite directions at the §8A speeds and stop under `prefers-reduced-motion`.
- At 390px wide: burger opens the sliding menu (1100 ms), rails swipe, nothing overflows horizontally.
- No real brand or domain words anywhere in the page; all links are example.example; no consent banner exists.

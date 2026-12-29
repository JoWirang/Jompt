---
title: Northpeak Trail Co. — Winter Footwear Storefront
sourceUrl: https://www.merrell.com/US/en/home
siteType: E-commerce
author: tole
tags: ecommerce, outdoor-footwear, winter-sale, product-carousel, mega-menu
---

# Northpeak Trail Co. — Winter Footwear Storefront

## Role

You are a front-end developer rebuilding a large outdoor-footwear e-commerce homepage as a single self-contained page. The reference is a seasonal (winter / end-of-season sale) storefront for a fictional brand, Northpeak Trail Co. All brand names, product names, prices, and copy in your build must be the fictional ones given here; do not reproduce any real brand, product line, or marketing copy.

## Goal

Recreate the structure, layout rhythm, and interaction feel of a dense retail homepage: a rotating promo bar, a utility header with mega-menu navigation, a sale hero, shop-by-style tiles, gift-price bands, featured collection carousels with storytelling cards, a numbered gift-guide chapter list, a most-loved product rail, an email signup band, and a full multi-column footer. The page should feel like a working storefront, not a landing-page poster.

## Rules

- Fictional content only: Northpeak Trail Co., and invented product families such as Ridgeback 3, Ridgeback Sprint 2, Frosthaven Thermo, Cabinloaf, Hearthside Ice 5, and Bareground. Never use real trademarks, real product names, or copied copy.
- Media are labelled placeholder boxes (for example `[Photo: hiker crossing a snowy ridge at dawn]`) with aspect ratios preserved; no external images, no hotlinked assets.
- Links and emails use the `.example` suffix only (for example `hello@northpeak.example`, `https://shop.northpeak.example/men`). Never use a real domain.
- No cookie-consent banner, no privacy popup, and no consent controls of any kind.
- Motion values come only from the §8A table; anything marked "not recorded" must stay unanimated or use a plain instant state change rather than an invented duration.
- Respect `prefers-reduced-motion: reduce` by disabling non-essential animation.

# Replica Specification

## §1 Palette and type

Measured palette (use only these values; everything else is a tint described in words):

- Ink near-black `#191919` — body text, dark buttons, footer text.
- White `#ffffff` — page background, card surfaces, text on dark.
- Burnt orange `#dc4405` — primary accent: sale prices, active states, key calls to action.
- Deep slate-navy `#101820` — dark bands and header accents.
- Warm charcoal `#373836` — secondary text and borders.
- Bright tangerine `#ff803b` — hover accents, promo highlights, badges, and gradient ends (with a softer apricot tint described in words where needed).
- Warm off-white `#f8f6f2` — alternating section background.

Type character: a sturdy humanist sans for almost everything — headings are bold, tight, often uppercase with slight letter-spacing on eyebrow labels; body copy is a neutral grotesque at comfortable retail sizes. Occasional serif italic accents may appear in storytelling cards. Do not name or load any proprietary typeface; use a system sans stack with strong weights for headings.

## Promo bar and utility header

A slim top bar rotates three short offers (season sale up to half price, free shipping over a threshold, extended returns). Messages cross-fade or slide; the exact rotation timing is not recorded. Below it, a utility row holds a country selector, help links (order status, chat, customer service, returns, shipping), an account sign-in link, and an "Ask AI" pill button with a small sparkle icon whose border and background colours continuously cycle. The main header row carries the Northpeak wordmark on the left, primary navigation (Men, Women, Kids, Collections, Explore) in the centre, and search, wishlist, and cart icons on the right. Hovering a primary nav item opens a full-width mega menu with columns (Featured, Shoes, Boots, Clothing, Bestsellers, Gift Guide, Sale) plus a "Shop by Activity" column (Winter, Hiking, Everyday, Trail Running, Work) and a shoe-finder link. Mega-menu open/close timing is not recorded.

## Hero — end-of-season sale

A wide photographic hero (placeholder box, roughly 21:9 on desktop, taller crop on mobile) shows winter hikers in snow. Overlaid copy: an eyebrow reading "End-of-Season Sale", a large headline "Up to 50% off", a supporting line about cold-weather essentials, a small "No code necessary" note, and two buttons, "Men" and "Women". A secondary promo strip under the hero offers a percentage discount for verified community members (nurses, responders, military, teachers, students) with a "Shop Now" link, plus a first-order email offer card.

## Shop by style

A section titled "Shop by Style" presents a grid of category tiles, each a photo placeholder with a label and arrow: Up to 50% Off, Winter Boots, Hiking, Training + Workout, Waterproof, Wide Widths, Cozy Slip-Ons. Tiles lift or zoom slightly on hover (see §8A for the measured transform timing).

## Gift price bands and featured collections

"Shop Holiday Gifts" offers three audience buttons (Men, Women, Kids) and four price-band links (Under $50, $50–$100, $100–$150, $150+). "Featured Collections" is a horizontally scrollable rail of collection cards (Ridgeback 3, Ridgeback Sprint 2, Winter Boots, Cabinloaf, Winter Slip-Ons, Bareground) with previous/next arrow buttons and a thin progress bar under the rail. Each card is a product photo placeholder, a name, and a short line.

## Storytelling collection blocks

A repeating two-part block pairs a large lifestyle photo placeholder with copy and a product carousel: a heading (for example "Hike — Ridgeback 3"), a paragraph about decades of trail innovation and out-of-the-box comfort, then a rail of product cards (Mid, Low, Waterproof, Mid Insulated) with prev/next arrows and progress bar. Repeat this pattern for: a speed-hiking hybrid line, winter boots, a casual cabin collection, everyday winter slip-ons, and a minimalist zero-drop barefoot line. Product cards show a photo placeholder, name, price, colour dots, and a hover state that swaps or lifts the image.

## Cozy season gift rail

A "Cozy Season Gifts" section with audience tabs (For Hikers, For Winter Adventurers, For Around Town, For Everyday) switching a rail of four gift cards, each with photo placeholder, name, one-line pitch, and Men/Women links. Tab switching animation is not recorded beyond the generic opacity/transform timings in §8A.

## Editorial split banners

Two side-by-side editorial banners: "Cozy Season — made to keep comfort close and winter wide open" with a "Shop Cozy Comfort" button, and "Reliable Warmth & Protection" with an "Explore Winter Boots" button. Below, a full-width banner announces fresh colours for a trail runner ("Fresh Colors, Fresh Miles") with a shop button. Two smaller product spotlights follow, each a photo placeholder, product name, a one-line dedication ("For the one who doesn't wait for better weather"), and a shop link.

## Numbered gift guide

A "Gift the What If" chapter list with three numbered rows — 01 Cozy Gifts, 02 Outdoor Gifts, 03 Bestselling Gifts. Hovering or focusing a row expands it to reveal a photo placeholder and a "Shop … Gifts" button; the active row's label grows and letter-spacing animates (measured in §8A). Only one row is expanded at a time.

## Most loved rail and email signup

A "Northpeak's Most Loved" product carousel with prev/next arrows and progress bar, cards identical in style to earlier rails. Then a dark email band: "Join the trail — 15% off your first full-price order", an email input, a submit button, and small print about marketing emails. Submitting shows a confirmation state; validation behaviour beyond that is not recorded.

## Footer

A light footer with four link columns — My Account (Order Status, Shopping Cart, Sign In), Customer Service (Begin Chat, phone placeholder, Contact Us, Shipping, Returns & Exchanges, Limited Warranty, FAQ), Popular Links (Men's Hiking, Women's Hiking, Trail Running, Casual Clothing, Kids, Bareground Shoes), Resources (Shoe Finder, Technologies, Find a Store, Blog, Newsroom, Gift Cards, Careers, Site Map) — plus social icons (Instagram, Facebook, TikTok, YouTube as labelled placeholders), a country selector, and a legal row (Accessibility, Privacy, Terms, Do Not Sell or Share) with a copyright line for Northpeak Trail Co.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Continuous | "Ask AI" pill button | Border, background, and text colours cycle through accent states | 600 ms per transition, repeating | ease-in-out and ease variants both rendered |
| Hover | Primary buttons (light and dark variants) | Background colour fills in | 150 ms | ease |
| Hover | Storytelling card call-to-action | Transform shift with a short delay | 200 ms, 30 ms delay | ease-out |
| Hover | Carousel prev/next buttons | Opacity and transform change | 300 ms | ease |
| Hover / focus | Gift-guide numbered rows | Label font-size and letter-spacing grow; opacity settles | 300 ms | ease |
| Hover | Text links with underline | Underline colour fades in | 300 ms | ease |
| Click | AI assistant drawer | Panel slides in from the right (transform) while content fades | 300 ms | ease; sampled slide from a 400 px offset to rest |
| Click | Chat suggestion chips | Background/opacity state change | 150–300 ms | ease |
| Scroll | Sticky header | Header compacts / changes background on scroll | 250 ms | ease-in-out |
| Stylesheet | Card and tile hovers generally | Transform lift | 300 ms | ease-in-out (measured stylesheet value) |
| Stylesheet | Fade-in helpers | Opacity | 300 ms | ease (measured stylesheet value) |
| Stylesheet | Small icon pulse (hotspot-style markers) | Scale/opacity pulse, alternating, infinite | 2000 ms | ease-in-out, alternate |
| Promo bar | Rotating offer messages | Cross-fade/slide between offers | not recorded | — |
| Hover | Mega menu open/close | Panel reveal | not recorded | — |
| Click | Collection/gift tabs | Rail content swap | not recorded | — |
| Load | Hero entrance | Any intro animation | not recorded | — |

Placeholder skeleton shimmer and loading spinners observed during capture are loading artifacts and must not be replicated as design motion.

## Responsive

Breakpoints cluster around 640 px, 768 px, 1024 px, and 1440 px. At desktop width (1440×900) the mega menu, multi-column tiles, and wide carousels show several cards at once; the page is long and dense. At mobile width (390×844) the header collapses to a hamburger with slide-in navigation (Men/Women/Kids/Collections expandable rows), hero copy stacks above full-width buttons, tiles become a two-column grid, carousels show roughly one-and-a-half cards with swipe scrolling, storytelling blocks stack photo over copy, and footer columns collapse into accordions. Touch targets stay large; hover effects become tap states with the same measured timings.

## What does not exist

- No cookie-consent banner or privacy popup anywhere in the build.
- No real brand names, product names, prices from the source, or copied marketing copy.
- No external images, fonts, or scripts; placeholders and system fonts only.
- No working checkout, account system, search results, or chat backend — the AI drawer is a visual shell with suggestion chips.
- No video hero; the hero is a still photo placeholder.

## Build

Build one self-contained HTML page with embedded CSS and minimal vanilla JavaScript for: promo-bar rotation, mega-menu hover/focus, mobile drawer navigation, carousel prev/next with progress bars, gift-guide row expansion, tab switching, the AI drawer shell, and the email form confirmation state. Use semantic landmarks (header, nav, main, section, footer), labelled placeholder boxes with fixed aspect ratios, and the exact palette from §1. Keep the fictional copy from this specification.

## Verify

Check at 1440×900 and 390×844: promo bar rotates; mega menu opens on hover and keyboard focus; mobile drawer expands each category; every carousel arrows and progress bar move together; gift-guide rows expand one at a time with the 300 ms label animation; the AI pill colour cycle runs at 600 ms; buttons fill in 150 ms on hover; no consent banner appears; no real brand or product names appear anywhere; all links use `.example`; reduced-motion disables the pill cycle and pulses.

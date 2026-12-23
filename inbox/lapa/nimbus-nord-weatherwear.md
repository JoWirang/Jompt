---
title: Nimbus Nord — Weatherproof Outerwear and Carry Goods
sourceUrl: https://rains.com/
siteType: E-commerce
author: tole
tags: e-commerce, outerwear, bags, minimal, fashion
---

# Nimbus Nord — Weatherproof Outerwear and Carry Goods

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a minimalist Scandinavian-style weatherproof fashion storefront homepage. The fictional brand is **Nimbus Nord**, a label selling waterproof jackets, insulated outerwear, rubber footwear, bags, travel accessories, and a small homeware line. Every brand name, product name, price, person, and sentence of copy in your build must be invented in the spirit described here; do not reuse any real-world branding, product names, photography, or text.

## Goal

Reproduce the structure, rhythm, and interaction feel of the homepage as a single-page storefront: a slim announcement-free header with a centred wordmark, a large seasonal campaign hero, a sequence of full-bleed category chapters (bags, outerwear, winter layers, footwear, homeware, physical stores), a trust/service strip, a newsletter sign-up block, and a dense multi-column footer. The page should feel quiet, architectural, and product-led: huge photographic panels, very little copy, small precise labels, pill-shaped buttons, and a strict black / white / warm-grey palette. Commerce chrome (mega-menus, cart drawer, search) should be present as working front-end states with fictional data, but no real checkout, accounts, or network calls.

## Rules

- One self-contained page; no external fonts, images, scripts, or stylesheets. All media are labelled placeholder boxes (for example `[Campaign photo: model in matte black hooded shell jacket against wet concrete]`) with the correct aspect ratio and a muted grey fill.
- Fictional content only: invented brand, product names, prices in euros, colourway names, and copy. Contact links use `.example` addresses only, such as `hello@nimbusnord.example`.
- No cookie or consent banner of any kind is replicated.
- No hex colours or font names appear in visible copy; measured values live only in the specification below and in your CSS.
- Respect `prefers-reduced-motion`: disable non-essential transitions and any looping animation.
- Keyboard access: visible focus rings, menus operable with Escape to close, drawer focus trapped while open.
- Honest responsive behaviour: the reference was measured at desktop and mobile widths; intermediate widths follow the breakpoints in §1 and are interpolated, not separately verified.

# Replica Specification

## §1 Palette and type

Measured palette (homepage HTML plus its own linked stylesheet only; seven values maximum):

| Role | Value | Use |
| --- | --- | --- |
| Paper white | `#ffffff` | Page background, text on dark panels |
| Near-black ink | `#10100f` | Primary text, dark panels, primary buttons (often at 80% opacity over imagery) |
| Mist grey | `#efefef` | Alternating panel fill, placeholder media, hover fills |
| Silver line | `#cfcfcf` | Hairline dividers, borders, disabled states |
| Stone grey | `#b3b3b2` | Secondary text, captions, placeholder labels |
| Slate grey | `#797979` | Muted links, footer secondary text |
| Graphite | `#555554` | Deep secondary text on light panels |

Colour is otherwise carried by product photography: matte black, bark brown, sage, navy, cloud white, and dusk blue colourways. The interface itself stays monochrome; never introduce a saturated accent colour for buttons, badges, or links. Sale or promotional emphasis, if shown, is typographic (weight or underline), not chromatic.

Typography: a neutral grotesque sans-serif throughout — no serif, no display face. Headings use the semibold weight of the same family with a very tight line-height of 0.9 and slight negative tracking, set large and mostly in sentence case, with occasional fully capitalised chapter titles. Body and UI text is regular weight. Measured sizes: captions and legal text 0.75rem; small UI labels, prices, and navigation 0.875rem; body 1rem; sub-headings 1.25rem; section headings 1.5rem to 2rem; chapter titles 2.5rem; oversized campaign display up to 3.5rem, with one 60px display treatment. Line-height for running text is relaxed (about 1.6); headings compress to 0.9. Labels such as colourway counts ("2 colours") sit at 0.75rem in stone grey.

Shape language: buttons, quantity steppers, swatches, and chips are fully pill-shaped (9999px radius). Cards and media panels use soft corners between 0.5rem and 1.5rem; large campaign panels approach 1.5rem on desktop and tighten on mobile. Inputs are pill or near-pill with a 1px silver border. Shadows are essentially absent; separation comes from hairlines, tonal panel changes, and whitespace. Layout breakpoints measured in the stylesheet: 768px, 1024px (the dominant desktop switch), 1280px, and 1536px. Content is edge-to-edge for campaign chapters, with inner padding that grows from about 1rem on mobile to 2.5rem or more on desktop; text columns inside chapters are narrow and left-aligned even when the panel is full width.

## §2 Header and navigation

A fixed or sticky header, white or transparent-over-hero resolving to white on scroll, roughly 56–64px tall. Left: primary navigation links in 0.875rem — "New in", "Women", "Men", "Bags", "Footwear", "Accessories", "Home Away", "World", "Gifts". Centre: the wordmark in spaced capitals. Right: "Search", a cart link showing a count in parentheses such as "Cart (0)", and on mobile a "Menu" button. A skip-to-content link is the first focusable element.

Each top-level item opens a mega-menu panel on hover (desktop) or tap (mobile drawer). The panel is a white full-width sheet with three zones: a "Quick links" column (shop-all, new arrivals, most popular, seasonal guides, gift card), one or two category columns with small grey group headings (for example Outerwear / Clothing / Accessories, each listing six to nine fictional subcategories), and a "Promotions" rail of product cards with placeholder imagery, product name, and colourway count. A close control sits at the panel's edge. The mobile menu is a full-height drawer: top-level items expand accordion-style into breadcrumb-like sub-lists, with service links (Service, Company, Stores, Terms) pinned at the foot. Search opens an overlay with a large pill input and suggested terms; the cart opens a right-hand drawer titled "Shopping cart" with an empty state, a "Complete the set & save" cross-sell heading, and fictional line items when products are added from product cards.

## §3 Campaign hero

The first viewport is a full-bleed campaign panel: placeholder photograph of models in insulated winter outerwear in a muted urban setting, aspect ratio roughly 16:9 on desktop and 3:4 on mobile, with softly rounded corners inset from the page edge. Overlaid at lower left: a small eyebrow label, a large heading in the spirit of "Explore Holiday 2026", one short line of copy, and two pill buttons — a dark filled button ("Shop popular gifts") and a light or outlined companion ("For her" / "For him"). Text over imagery is white; the dark button uses near-black at about 80% opacity so the photograph ghosts through. No carousel dots, no auto-rotation is required; if slides are implemented they cross-fade rather than slide (see §8A).

## §4 Category chapters

Below the hero, a vertical sequence of large category chapters, alternating full-bleed photographic panels and split panels (image one side, text the other, reversing direction each chapter). Each chapter has: a chapter title at 2.5rem (for example "Bags", "Outerwear", "Footwear", "Home Away", "Nimbus Nord Stores"), a single supporting sentence ("Suitable for all journeys.", "Warm and winter-proof.", "Rubber boots for all occasions and all-terrain.", "Homeware, the Nimbus Nord way.", "Welcome to our universe of the urban outdoors."), and one or two pill call-to-action buttons ("Shop bags", "Shop women's", "Shop men's", "Explore the campaign", "Shop the collection", "Explore our retail spaces"). Placeholder media boxes carry descriptive labels naming the scene and colourway. Chapters are generously spaced; on mobile they stack with the image first and text beneath, buttons full-width or auto-width left-aligned. A "Winter layers / winter accessories" sub-chapter pairs two smaller tiles side by side on desktop.

## §5 Product rails

Where product rails appear (inside mega-menus and as homepage strips), each card is: a square or 4:5 placeholder image on mist grey, product name in 0.875rem semibold, colourway count in 0.75rem stone grey, and price in 0.875rem. Fictional examples: "Alta-Style Puffer Jacket — Black", "Rolltop Rucksack Large — Dusk Blue, 28L", "Weekend Bag — Bark, 36L", "Dry Boot Short — Cloud / Bark", "Breakfast Set with Cups — Stone". Hovering a card swaps or fades the image to a second placeholder view and reveals a small pill "Quick add" button; colour swatches are small filled circles with a ring on the selected one. Rails scroll horizontally with snap alignment and small circular previous/next buttons (1.25rem, larger 1.75rem variant) that fade out when disabled at either end.

## §6 Trust strip and newsletter

A three-column service strip on white or mist grey, each cell a short statement with a small line icon: "All orders ship within 24 business hours", "2-year product warranty", "30-day returns". Below it, a newsletter block: heading in the spirit of "Get your weekly dose of Nimbus Nord", one sentence promising early access, product drops, member offers, and events, then an inline pill email input with a dark pill submit button ("Sign up"). Submitting shows an inline fictional confirmation; no data leaves the page. A legal-guarantee note and an image-authenticity note ("images show real products on real models; post-production enhancement only") may appear as small print in a modal or footer-adjacent block, in 0.75rem slate grey.

## §7 Footer

A light footer with four link columns — Service (Contact, Shipping, Returns, Warranty, Store locator, Legal guarantee, Withdraw from purchase), Company (About, Career, Image bank, Press), Social (Instagram, Facebook, Pinterest, TikTok, LinkedIn as text links), and a country/region selector ("Shipping to" with a pill select). On mobile each column collapses into an accordion with + / − indicators. The bottom bar carries "© Nimbus Nord 2026. All rights reserved" and legal links: Terms & Conditions, Privacy Policy, Cookie Policy, Accessibility Statement, Sitemap. Footer text is 0.875rem, headings semibold, links slate grey darkening to ink on hover.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and no duration is invented. Consent, loader, and spinner artefacts are excluded from genuine motion counts.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Buttons, pills, quantity stepper (hover/active) | Background and border colour shift | 200–300ms | ease | Measured stylesheet transition durations 0.2s / 0.3s |
| Navigation links and footer links (hover) | Colour / opacity shift | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Mega-menu panel (open/close) | Fade with slight vertical settle | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet; exact travel not recorded |
| Cart drawer and overlay | Panel slides in, backdrop fades (backdrop is light grey at about 52% opacity) | 500ms | ease | Measured stylesheet drawer/overlay durations |
| Full-screen modal (search, legal note) | Backdrop fade; content and close control fade in after | 500ms backdrop, 300ms content | ease | Measured stylesheet |
| Slide-fade enter/exit (menus, toasts) | Opacity fade combined with translateY from −1rem | 1000ms | ease | Measured stylesheet keyframe-less transition classes |
| Fast slide-fade variant | Same fade and −1rem rise, quicker | not recorded | ease | Class present; duration not separately measured |
| Product card image (hover) | Cross-fade to second view; quick-add pill fades in | 300ms | ease | Measured stylesheet opacity transitions |
| Colour swatch (hover/selected) | Border colour change, ring appears | 300ms | ease | Measured stylesheet |
| Carousel / rail buttons | Opacity fade when disabled at rail ends | 300ms | ease | Measured stylesheet |
| Sticky add-to-cart bar (product contexts) | Slides up from translateY(100%) | 300ms | ease | Measured stylesheet, reduced-motion aware |
| Shop-the-look hotspot | Scales from 0.75 to 1, items fade in | 300ms | ease | Measured stylesheet |
| Video play button (hover/focus) | Scales to full size, fades in | 200ms | ease | Measured stylesheet |
| Form inputs, checkboxes, radios, switch thumb | Border colour and thumb translation | 200ms | ease | Measured stylesheet; switch disabled under reduced motion |
| Region/country collapse | Grid-rows expansion with opacity | 300ms | ease | Measured stylesheet |
| Header announcement / glass items | Background and opacity shift on scroll state | 300–500ms | ease | Measured stylesheet |
| Skeleton pulse (loading placeholders) | Opacity pulse to 0.5 at midpoint, infinite | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) | Measured keyframes; loading artefact, excluded from genuine counts |
| Script-driven easing token | General UI easing curve available to scripted animation | not recorded | cubic-bezier(0.25, 1, 0.5, 1) | Script literal |
| Header navigation icon frame (hover/state change) | Opacity cross-fade of the icon frame | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, both the dominant desktop event and repeated on hover |
| Lazy-loaded chapter imagery (enters viewport) | Opacity fade-in as each image loads | 1000ms | ease | Rendered capture on desktop and mobile |
| Overlay backdrop (search/menu open) | Opacity fade | 500ms | ease | Rendered capture |
| Scroll-triggered chapter text reveals | not recorded | not recorded | not recorded | Not observed; do not invent |
| Page-to-page transitions | not recorded | not recorded | not recorded | Single homepage only |

The overall motion character is restrained: short 200–300ms colour and opacity transitions for interactive elements, 500ms for large surfaces (drawers, modals), and a single slower 1000ms slide-fade for layered menus. Nothing bounces, springs, or loops decoratively in genuine content.

## Responsive

Desktop (1024px and above, refining at 1280px and 1536px): full horizontal navigation with mega-menus, campaign chapters full-bleed or split two-column, product rails show four to five cards, footer in four columns. Tablet (768–1023px): navigation condenses, chapters stack or keep a narrow split, rails show two to three cards. Mobile (below 768px, verified at 390px wide): hamburger menu drawer with accordions, hero image crops to portrait, chapters stack image-first, buttons remain pill-shaped and thumb-sized, footer columns become accordions, trust strip stacks vertically, newsletter input and button stack or stay inline with a shortened label. Touch targets are at least 40px. Only the desktop and mobile widths were directly evidenced; tablet behaviour is interpolated from the measured breakpoints and should be treated as approximate.

## What does not exist

- No cookie or consent banner, and no consent preferences dialog.
- No saturated brand accent colour, gradient hero, or drop-shadow card system.
- No serif or display typeface; no italic editorial headlines.
- No auto-playing carousel with dots on the hero, no marquee ticker, no parallax scrolling, no scroll-jacking.
- No star ratings, review counts, or testimonial wall on the homepage.
- No live chat widget, pop-up discount modal, or countdown timer.
- No real checkout, account login, or payment marks beyond fictional placeholder text.
- No blog or editorial article grid; "World" content is represented only as a navigation entry and the stores chapter.

## Build

Build a single HTML file with embedded CSS and vanilla JavaScript. Structure: skip link, header with nav/mega-menus/search overlay/cart drawer, main with hero chapter, category chapters, product rail, trust strip, newsletter, footer with accordions. Use CSS custom properties for the seven palette values, pill radius, and the 200/300/500/1000ms duration scale. Implement mega-menu open/close on hover and click, mobile drawer with accordions, cart drawer with fictional add/remove and count update, search overlay with suggestion filtering over a small fictional index, product-card hover image swap, rail scrolling with button disabled states, and newsletter inline confirmation. All imagery is labelled placeholder boxes with aspect-ratio set in CSS. Honour `prefers-reduced-motion` by removing transitions and the pulse animation. Keep JavaScript dependency-free and the whole file self-contained.

## Verify

Check at 1440×900 and 390×844: header layout and wordmark centring; mega-menu opens with three zones and closes on Escape; mobile drawer accordions expand; hero heading, copy, and both pill buttons legible over the placeholder; chapter order bags → outerwear → winter layers → footwear → home away → stores; product cards show name, colourway count, and price with hover swap; trust strip three statements; newsletter submits to an inline confirmation; footer columns collapse on mobile; no consent banner anywhere; no real brand names, product names, or `.com` contact addresses in visible copy; transitions match the §8A durations and disappear under reduced-motion emulation; focus rings visible on every interactive element; page has no horizontal scrollbar at either width.

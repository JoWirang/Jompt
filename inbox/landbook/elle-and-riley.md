---
title: Maren and Vale Cashmere
sourceUrl: https://elleandriley.com
siteType: Fashion & Beauty
author: tole
tags: luxury-cashmere, e-commerce, hero-slider, product-grid, editorial-fashion
---

# Maren and Vale Cashmere

## Role

You are a front-end developer building a one-page luxury cashmere storefront homepage for Maren and Vale, a fictional knitwear house for women and men. The page is quiet, photographic, and almost monochrome: white and pale sage-tinted grounds, black text, an elegant display serif for campaign headlines and an italic quote, and a clean sans in bold uppercase for section titles. Every photograph is represented by a labeled placeholder panel in soft summer tones. In live order the page contains: a slim announcement bar; a transparent header that turns white on scroll, with a centred wordmark, category navigation with wide dropdown panels, a currency picker, and search, wishlist, account, and bag icons; a full-viewport two-slide hero slider; a large italic serif quote about fibre grade; a three-card summer colour collection row; a split featured-product panel; a tabbed shopping section with twelve product cards; a two-panel editorial section; a three-column quality-benefits section; and a pale footer with four link groups.

Add nothing beyond this specification: no product detail page, no working cart or checkout, no account area, no search results, and no second page. Every link points to an in-page anchor or an address ending in .example and goes nowhere. Wishlist hearts, size rows, tabs, and the currency picker are visual and inert beyond the open, close, and active states described here.

## Goal

One self-contained page that feels like a premium cashmere boutique in high summer: full-bleed campaign imagery, generous white space, hairline gaps between product cards, and restrained measured motion. Headlines sit around 40 to 42 px in a light display serif; section titles are bold uppercase sans around 20 px; product names and prices are small regular sans. The hero and colour sliders move at a measured 600 ms, ordinary hover and colour changes run at 400 to 500 ms ease, and product-card hover imagery crossfades in over 500 ms while the resting image fades out over 250 ms. Where a duration is not recorded, do not invent one. Load nothing external, embed no real media, and play no audio.

## Rules

- Use only the fictional brand, product names, colour names, prices, and copy written in this prompt. Do not substitute real names, real products, real certifications, or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; placeholder panels use those values plus plainly described soft tones rendered without new hex codes, for example through opacity over the pale ground.
- Type is described by character only. Do not name or load any proprietary font; use a generic elegant serif stack for display text and a generic clean sans-serif stack for everything else.
- Motion must follow §8A, whose timings come from rendered capture in both viewports and from measured stylesheet and script values. Anything not listed is not recorded and must rest settled: no invented parallax, marquee, or scroll reveals.
- Respect reduced-motion preferences: settle every transition at once and show the first hero slide and all cards in their final state.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@marenvale.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: full-bleed photograph of a model in a blush-pink cashmere tee beside a pale pool".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Product names, colour names, badges, and prices stay consistent everywhere they repeat.
- The hero slider does not autoplay and does not loop; it stops at the first and last slide.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: page ground, scrolled header ground, button grounds, and headline text over photography.
- Black #000000: primary text, wordmark, dark buttons, active tab text, and footer text.
- Pale sage white #f7f9f2: featured-product panel ground and footer ground.
- Hairline grey #ebebeb: card edges, dividers, and quiet panel borders.
- Soft near-black #262525: secondary text and dark icon strokes.
- Mid grey #5d5d5d: inactive tab text, muted captions, and outline-button borders.
- Light grey #b6b6b6: inactive pagination bullets, placeholder label text, and disabled details.

No saturated accent hue is specified in the interface itself; colour arrives only inside the placeholder photography panels, which should read as blush pink, pistachio green, lagoon aqua, cream, powder pink, dark brown, and grey-marl tones described in words, never as extra hex values.

Typography by character: an elegant, light display serif for hero headlines at about 42 px on desktop and 40 px on mobile, tight leading, sentence case; the same serif in italic at about 42 px for the fibre quote, dropping to about 32 px on mobile; collection-card titles in that serif at about 30 px. A clean sans carries everything else: section titles bold, uppercase, about 20 px with slight letter spacing; featured-product title bold uppercase about 26 px on desktop and 18 px on mobile; navigation, tabs, product names, and prices small regular sans around 13 to 15 px. Buttons are small uppercase sans labels with modest letter spacing inside rectangular white or black buttons with square corners and generous horizontal padding. Secondary links are underlined text whose underline grows on hover.

Layout character: hero, colour cards, featured panel, and editorial panels run edge to edge with no outer margin; contained sections use about 40 px side padding on desktop and 20 px on mobile. Product cards sit in a tight grid with only about 4 px gaps, portrait imagery at roughly a 3:4 ratio, square corners, and no shadow. The overall rhythm alternates one full-bleed image moment with one contained shopping or text section.

## Announcement bar and header

At the very top sits a slim announcement bar, about 40 px tall, centred small sans text carrying two messages: "Complimentary Express Shipping Over $500" and "14-Day Returns". It is part of the fixed header group and collapses away as the visitor scrolls or opens a menu, its height easing over 400 ms (timing in §8A). No rotation timing is recorded, so present the messages as a quiet pair or a simple alternation without invented animation.

Below it, the header is transparent over the hero with white text and a white wordmark; once the page scrolls past the hero, or a menu opens, it becomes a white bar with black text and the dark wordmark, the two wordmark versions crossfading over 500 ms. On desktop the layout is: currency picker showing "NZD" at the far left, category navigation, the MAREN AND VALE wordmark centred in spaced capitals, and search, wishlist, account, and bag icon buttons at the right. The top-level navigation items, in order, are New Arrivals, Women, Men, Accessories, Gifting, and About. Women, Men, Accessories, Gifting, and About open wide dropdown panels of grouped links: for example Women groups Clothing (Sweaters, Cardigans and Jackets, Pants and Skirts, Tees and Camisoles), Neckline (Crewneck, V-Neck, Turtle and Mockneck, Polo, Hoodie), and Featured (Essentials, Signature, Cable, Matching Sets); Men groups Baby Cashmere, Cable Knit, Cardigans, Pants, and Quarter Zip; Accessories groups Wraps and Layers, Hats and Beanies, Socks and Slippers, and Care Products; Gifting groups Gifts for Her, Gifts for Him, Gifts for the Journey, and Gifts $350 and Under; About groups About Us, Stores, Cashmere Care, and Journal. Keep dropdown contents plausible, fictional, and consistent with the categories named on the page. The currency picker opens a small panel listing New Zealand (NZD $), Australia (AUD $), China (AUD $), Hong Kong SAR (AUD $), Singapore (AUD $), and United States (USD $), fading in over 300 ms with its chevron rotating over 300 ms; choosing a currency is inert in this build. On mobile the navigation collapses behind a menu button at the left, the wordmark stays centred, and search and bag icons remain at the right; the menu opens a full-height white drawer, fading in over 500 ms, listing the same top-level items with expandable Women and Men groups and the currency picker inside. Dropdown opening timing beyond the measured colour and underline transitions is not recorded; show and hide panels without invented animation.

## Hero slider

The first body section is a full-viewport-height hero slider of exactly two slides, each a full-bleed placeholder photograph panel with a headline and one white rectangular button. The slides, in order:

1. Headline "An Ode to Coral Bay". Button "SHOP THE COLLECTION". Placeholder: full-bleed photograph of models in blush-pink and cream cashmere beside a pale resort pool with white umbrellas.
2. Headline "Three Summer Colors". Button "SHOP NOW". Placeholder: full-bleed photograph of three models in blush-pink, pistachio, and lagoon-aqua cashmere tees against a bright studio ground.

The slider shows one slide at a time, moves at a measured 600 ms per slide change, and neither autoplays nor loops: swiping, dragging, or pressing a pagination bullet moves between the two slides and stops at each end. Small round pagination bullets sit near the bottom, the active bullet black or white against the image and the inactive bullet light grey, and pressing a bullet jumps to that slide. Headline and button stay grouped over the lower or central area of each slide in white serif and white-button styling, readable over the placeholder tones. Separate desktop and mobile placeholder crops are used, the mobile crop taller and portrait.

## Fibre quote

Directly under the hero, on the white ground, sits a single large italic serif statement with generous padding, about 80 px vertical on desktop and 36 px on mobile, left-aligned within a measure of roughly 790 px: "Not all cashmere is equal. We use only A-grade cashmere, the longest, finest fibres, so each piece softens with wear and holds its shape for years." There is no button, attribution, or supporting copy in this section; the sentence stands alone.

## Summer colour collections

Next is a row of exactly three tall portrait collection cards, edge to edge in a three-column grid on desktop, each about a 3:4 ratio, with the colour name in white serif near the bottom left and a small underlined white "Shop Now" link beneath it. The three cards, in order: Blush, Pistachio, and Lagoon. Placeholder labels name the colourway, for example "Placeholder: photograph of a model in a blush-pink cashmere sweater against a sunlit wall". On mobile the row becomes a swipeable slider showing about 1.12 cards at once so the next card peeks in, moving at the same measured 600 ms per slide change, with no autoplay and no looping. The whole card is a link to a .example address.

## Featured product

After the colour cards comes a split panel in two equal halves on desktop: a portrait placeholder photograph on one side and a pale sage-white content panel on the other, its contents spaced between top and bottom with about 40 px padding. The panel carries the bold uppercase title "Cashmere Slim Fit Tee", the price "$450 NZD", a "Shop Now" button, and the small caption "In Lagoon, inspired by the pool". Placeholder: photograph of the slim-fit cashmere tee in lagoon aqua worn with cream trousers. On mobile the halves stack, image first, content panel beneath, with the title dropping to about 18 px.

## Tabbed shopping section

Next is a contained shopping section headed "New Arrivals" in bold uppercase sans on the left, with a row of four text tabs aligned to the right of the heading: New Arrivals, Coral Pink, Best Loved, and Back In Stock. The active tab is black and fully opaque; inactive tabs are mid grey at reduced opacity, and tab colour changes run at 400 ms ease. Pressing a tab only moves the active state in this build; the same twelve products remain shown. Below is a tight grid of exactly twelve product cards, four across on desktop and two across on mobile, with about 4 px gaps. Each card is a portrait placeholder photograph at roughly a 3:4 ratio, then the product name in small regular sans, then the price with "NZD", and on hover a second placeholder image crossfades in over 500 ms as the resting image fades out over 250 ms, a wishlist heart appears at the top right, and a size row appears over the lower image. Badges such as "NEW" sit on the image where listed. The twelve products, in order, with fictional prices:

1. Featherweight Cashmere Oversize Tee, Blush, $590, badge NEW, sizes SM and ML.
2. Signature Cashmere V-Neck, Blush, $650, badge NEW, sizes XS to XL, three more colours.
3. Cashmere Travel Wrap, Blush, $650, badge NEW, twenty more colours.
4. Essential Cashmere Crew Cardigan, Blush, $690, badge NEW, sizes XS to XL, six more colours.
5. Cashmere Button Polo, Dark Brown, $790, sizes from XS.
6. Cashmere Travel Wrap, Cream, $650, twenty more colours.
7. Featherweight Cashmere Oversize Crew, Dark Grey Marl, $690, sizes SM and ML.
8. Essential Cashmere Crew Tee, Powder Pink, $450, badge Essential, sizes XS to XL, one more colour.
9. Essential Cashmere Crew Cardigan, Brown Marl, $690, sizes XS to XL, six more colours.
10. Cashmere Slim Fit Tee, White, $450, sizes XS to XL, four more colours.
11. Essential Cashmere Rib Crew Sweater, Brown Marl, $590, sizes XS to XL.
12. Cashmere Cable Crew, Cream, $750, sizes XS to XL.

Placeholder labels name the garment and colourway, for example "Placeholder: product photograph of a blush-pink featherweight oversize cashmere tee on a model, pale ground", with a second hover label describing a closer or alternate view. Prices are plain dollars with no decimals and no strikethrough or sale pricing anywhere. On touch devices every card must read correctly at rest without hover.

## Editorial pair

After the shopping grid comes a two-panel editorial section, two equal columns on desktop stacking on mobile. Each panel is a portrait placeholder photograph at roughly a 4:5 ratio with a bold uppercase title, one line of small copy, and an underlined text link beneath. The panels, in order:

1. Title "A Closer Look". Copy "Of the same fibre, photographed in the city." Link "Explore the Lookbook". Placeholder: photograph of a model in a cream cable-knit sweater on a city street.
2. Title "A Love Letter to the City". Copy "Our founder on the city, the women who live there, and our new campaign." Link "Read the Story". Placeholder: photograph of two models in soft pink and grey cashmere crossing a bright avenue.

The whole image area of each panel is a link to a .example address, and the underlined link grows its underline over 400 ms on hover.

## Why the grade matters

The final body section is headed "Why the Grade Matters" in bold uppercase sans, followed by three equal columns on desktop, stacking on mobile. Each column is a portrait placeholder photograph at roughly a 3:4 ratio with one short statement beneath it. The three statements, in order: "100% A-grade cashmere, the longest, finest fibres."; "Pills less, softens with wear and holds its shape for years."; "Independently certified against a recognised cashmere standard." Placeholder labels show fibre close-ups, a hand smoothing a knit, and a folded stack of sweaters. There is no button in this section.

## Footer

The footer sits on the pale sage-white ground with about 40 px padding, organised as a large wordmark and short line on the left and four link groups on the right on desktop, stacking on mobile. The groups, in order, with their links:

- Shop: New Arrivals, Shop All.
- Information: Shipping and Returns, Terms and Conditions, Privacy Policy, FAQs, Careers.
- About: Cashmere Care, Stores, The Cashmere Guide.
- Connect: Contact, Instagram, Facebook.

Group headings are small, bold, and uppercase; links are small regular sans that darken on hover at the measured 400 to 500 ms. A bottom row carries "Copyright 2026 Maren and Vale" and the contact address hello@marenvale.example. No newsletter signup form, app badges, payment marks, or award marks appear.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 x 900 and mobile 390 x 844 recorded 356 genuine started animations on desktop and 113 on mobile once a third-party consent-dialog artifact (1 desktop, 3 mobile) is excluded; the desktop page measured about 5532 px tall. The genuine families are header and navigation colour, fill, and stroke transitions at 500 ms ease; underline width growth at 400 ms ease; announcement-bar collapse at 400 ms; currency-panel fade and chevron rotation at 300 ms; wordmark crossfade at 500 ms; mobile-menu fade at 500 ms; and product-card hover imagery, size rows, and wishlist hearts at 500 ms in and 250 ms out. Script values agree: both the hero slider and the colour-card slider are configured with a 600 ms slide speed, one or about 1.12 slides in view, no autoplay, and no looping. Measured stylesheet values agree: the dominant transition is all properties at 400 ms ease, with 500 ms ease and 300 ms ease as the next families. Rows below state only what the rendered events, stylesheet, and scripts support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero slide change between the two campaign slides, stopping at each end | Swipe, drag, or pagination bullet; no autoplay, no loop | Hero slide track | 600 ms | 0 ms | not recorded | Script slider speed 600, one slide in view |
| 2 | Colour-card slider movement on mobile, about 1.12 cards in view | Swipe or drag; no autoplay, no loop | Colour-card track | 600 ms | 0 ms | not recorded | Script slider speed 600 |
| 3 | Header turns from transparent white-text to white black-text, wordmarks crossfade | Scrolling past the hero, or opening a menu | Header bar and both wordmarks | 500 ms | 0 ms | ease | Rendered capture in both viewports; stylesheet transitions |
| 4 | Announcement bar collapses away | Scrolling, or opening a menu | Announcement bar | 400 ms | 0 ms | ease | Rendered capture in both viewports |
| 5 | Navigation, tab, and link colour changes; underline grows from zero to full width | Hover, focus, or tab press | Nav links, tabs, underlined links | 400 ms | 0 ms | ease | Rendered capture (width and colour families); stylesheet all 400 ms ease |
| 6 | Icon colour, fill, and stroke changes | Hover over header icons | Search, wishlist, account, and bag icons | 500 ms | 0 ms | ease | Rendered capture in both viewports |
| 7 | Currency panel fades in and out; chevron rotates | Pressing the currency picker | Currency panel and chevron | 300 ms | 0 ms | ease | Rendered capture on desktop |
| 8 | Mobile menu drawer fades in and out | Pressing the menu button | Mobile drawer | 500 ms | 0 ms | ease | Rendered capture on mobile |
| 9 | Product hover image crossfades in while resting image fades out; size row and wishlist heart fade in | Hover over a product card | Card imagery, size row, heart | 500 ms in, 250 ms out for the resting image | 0 ms | ease | Rendered capture on desktop; stylesheet hover transitions |
| 10 | Dropdown panel opening | Hover or focus on a nav item | Wide dropdown panels | not recorded | not recorded | not recorded | No panel timing measured beyond rows 5 and 6 |
| 11 | Quote, editorial, and benefits sections entering view | Scrolling | Body sections | not recorded | not recorded | not recorded | No scroll-reveal timing measured; sections rest visible |

No other motion exists in this specification. There is no parallax, no marquee, no counting-up statistics, no page-transition effect, and no scroll-jacking. Sections rest fully visible from load, and under reduced-motion preferences every transition settles at once.

## Responsive

Responsive behaviour is verified at the two captured ends, desktop 1440 x 900 and mobile 390 x 844, with measured stylesheet steps near 576 px, 601 px, 768 px, 900 px, 992 px, and 1200 px; intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the header is one row with currency picker and navigation left, wordmark centred, and icons right; the hero fills the viewport height; the quote sits at about 42 px within a wide measure; colour cards form a three-column edge-to-edge row; the featured product splits into two halves; the product grid shows four cards across; editorial panels sit side by side; benefits form three columns; and the footer spreads its link groups across the right half.

At narrow widths: the header collapses to menu button, centred wordmark, and search and bag icons, with a full-height drawer; hero headlines drop to about 40 px over taller portrait crops; the quote drops to about 32 px; colour cards become a swipeable row showing about 1.12 cards; the featured panel stacks image over content; the product grid shows two cards across; editorial and benefits panels stack in one column; tabs wrap or scroll sideways without clipping; and footer groups stack. The build may choose its own breakpoint values as long as no width breaks, overlaps, or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No consent or cookie banner of any kind, and no popup, toast, chat widget, or award badge anywhere on the page.
- No newsletter signup block in the body or footer.
- No testimonials, reviews, star ratings, press logos, or social feed.
- No journal or blog teaser section beyond the About dropdown link.
- No sale pricing, strikethrough prices, discount badges, or countdown timers.
- No working cart, checkout, account, search results, wishlist page, or product detail pages; every link and picker is inert beyond its described visual state.
- No embedded video, audio, map, or real photography; every image moment is a labeled placeholder panel.
- No autoplay or looping on either slider, and no carousel arrows on the hero.
- No parallax, marquee, scroll-jacking, or scroll-triggered reveals beyond §8A.
- No real brand names, real product names, real certification names, or real contact details anywhere; every name, price, and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the two sliders, the header scroll state, dropdowns and the mobile drawer, the currency panel toggle, and the tab active state. With scripting disabled, the first hero slide, the quote, all three colour cards, the featured product, all twelve product cards, both editorial panels, the benefits, and the full footer must still read correctly. Load no external fonts, images, scripts, or stylesheets. Use a generic elegant serif stack for display text and a generic clean sans-serif stack for everything else. Use only the seven measured hex values; never write any other colour as hex. Render every photographic moment as a labeled placeholder panel with separate desktop and mobile crops for the hero. Keep all copy, product order, colour order, prices, and addresses exactly as written in this prompt. Honour reduced-motion preferences by settling everything immediately.

## Verify

Check the finished page against this list before calling it done:

- The announcement bar carries the two shipping and returns messages and collapses on scroll over 400 ms.
- The header is transparent with white text over the hero and white with black text after scrolling, wordmarks crossfading over 500 ms; navigation reads New Arrivals, Women, Men, Accessories, Gifting, About, with the MAREN AND VALE wordmark centred.
- The hero holds exactly two slides, "An Ode to Coral Bay" with SHOP THE COLLECTION, then "Three Summer Colors" with SHOP NOW, moving at 600 ms with pagination bullets, no autoplay, and no looping.
- The italic serif quote about A-grade fibre stands alone under the hero.
- Colour cards read Blush, Pistachio, and Lagoon in that order, three across on desktop and a 1.12-card swipe row on mobile.
- The featured panel shows Cashmere Slim Fit Tee at $450 NZD with the Lagoon caption on the pale ground.
- The tabbed section shows the four tabs and the twelve products in the exact order and prices given, four across on desktop and two on mobile, with hover image crossfade, size rows, and wishlist hearts.
- Editorial panels read "A Closer Look" and "A Love Letter to the City" with their links, and the benefits section carries its three statements.
- The footer shows the four link groups with the exact lists given and hello@marenvale.example on the pale ground.
- Motion matches §8A exactly: 600 ms sliders, 500 ms header and card hovers, 400 ms underlines and announcement collapse, 300 ms currency panel; nothing else moves.
- At wide and narrow widths the layout behaves as described with no horizontal page scrolling, overlap, or clipped text, and reduced-motion preferences settle everything at once.
- No banner, popup, chat widget, embedded media, or external request exists anywhere on the page, and every address ends in .example.

---
title: Northmere Movement
sourceUrl: https://adanola.com/
siteType: Fashion & Beauty
author: tole
tags: activewear, e-commerce, hero-carousel, product-slider, minimal-fashion
---

# Northmere Movement

## Role

You are a front-end developer building a one-page e-commerce homepage for Northmere, a fictional women's activewear and soft-clothing label. The page is a calm, image-led storefront in a near-monochrome palette: warm off-white grounds, black text, white buttons, and full-bleed photography represented everywhere by labelled placeholder panels. In live order it contains: a slim rotating announcement bar; a header with a centred wordmark, category navigation, and search, account, and bag icons; a full-width autoplaying hero carousel of two slides, each with a centred headline and a white pill-free rectangular button; a "New & Trending" horizontal product slider of ten cards with a View All button; a full-bleed moving-image banner with a bottom-centred headline and button; a "Shop by Category" carousel of six portrait cards; a "Shop by Colour" row of five portrait cards; a final full-width "New here?" hero panel with a centred headline and button; and a five-column footer with link lists, social links, and a shipping-region selector.

Everything is quiet and commercial rather than editorial: short headlines, uppercase button labels, small product names with a price beneath, and generous white space between sections. There is no long-form copy, no testimonial, no journal teaser, and no newsletter block in the body of the page. Add nothing beyond this specification: no search results page, no product detail page, no working cart or checkout, no account area, and no second page. Every link points to an in-page anchor or an address ending in .example and goes nowhere; Quick Add buttons are inert.

## Goal

One self-contained page that feels like a premium soft-activewear storefront: warm off-white and white grounds, black and near-black text, hairline grey borders, and photography doing all the colour work through labelled placeholder panels in muted warm tones. Type is a clean humanist sans throughout — medium-weight headlines at roughly 30 px on mobile rising to 36 px on desktop, small 13–14 px navigation and product text, and uppercase letter-spaced button labels. Motion is restrained and measured: the announcement messages cross-slide every five seconds at 300 ms ease-in-out, the hero carousel auto-advances every three seconds with smooth scrolling, carousel arrows fade in over 300 ms on hover, and ordinary hover colour changes run at 150 ms. Where a duration is not recorded, do not invent one. Load nothing external, embed no real media, and play no audio.

## Rules

- Use only the fictional brand, product names, colour names, prices, and copy written in this prompt. Do not substitute real names, real products, or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; placeholder panels use those values plus plainly described muted tones rendered without new hex codes, for example through opacity of black over the warm ground.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean sans-serif stack.
- Motion must follow §8A, whose timings come from rendered capture in both viewports and from measured stylesheet and script values. Anything not listed is not recorded and must rest settled — no invented fades, parallax, or scroll reveals.
- Respect reduced-motion preferences: stop the announcement rotation and hero autoplay, show the first message and first slide settled, and settle every transition at once.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@northmere.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: full-bleed photograph of a model in espresso-brown leggings and a matching zip top".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Product names, colour names, and prices stay consistent everywhere they repeat.
- The announcement bar and hero carousel pause on hover and on keyboard focus within them, and resume afterwards.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: page ground, header ground, button grounds, and headline text over photography.
- Black #000000: primary text, wordmark, button borders, active pagination bar, and footer text.
- Warm off-white #f2f1ef: product-card and category-card grounds behind placeholder imagery.
- Pale warm white #f9f8f5: alternating section ground and quiet panel fills.
- Hairline grey #e3e3e3: card borders, footer dividers, and slider track edges.
- Near-black #1e1e1e: primary-button hover ground and secondary text.
- Mid grey #919191: muted captions, inactive pagination, and placeholder label text.

No accent hue is specified in the interface itself; colour arrives only inside the placeholder photography panels, which should read as muted espresso brown, damson plum, ivy green, soft pink, navy, and marshmallow cream tones described in words, never as extra hex values. Hover states are expressed by grounds moving from white toward the warm off-white, or black buttons lightening to near-black.

Typography by character: one clean, slightly warm humanist sans-serif throughout, medium weight for headlines and navigation emphasis, regular weight for product names and footer links. Hero headlines are about 30 px with tight leading on mobile and about 36 px on desktop, sentence case, medium weight. Section headings match that scale one step down on mobile. Navigation, product names, and prices sit around 13–14 px. Buttons are small uppercase labels with modest letter spacing, medium weight, inside rectangular white buttons with a 1 px black border and square corners. Footer column headings are small, uppercase, and bold. Nothing is set in a display serif; hierarchy comes from size, weight, and spacing alone.

Layout character: full-bleed hero and banner panels edge to edge; content sections centred in a wide container with about 16 px side padding on mobile and 24 px on desktop; section vertical padding around 54 px. Product and category cards are portrait, roughly 4:5, with square corners and no shadow. The overall rhythm alternates one full-bleed image moment with one contained shopping row.

## Announcement bar and header

At the very top sits a slim announcement bar, one line tall, centred small text on the white ground, rotating between exactly two messages: "Extended delivery timeframes due to high volume." and "THE NORTHMERE REWARDS CLUB". Each message is a link to a .example address. Every five seconds the outgoing message slides down and fades while the incoming message rises from below and fades in, the pair crossing over 300 ms ease-in-out (timing in §8A). Hovering or focusing within the bar pauses the rotation; leaving resumes it. Only one message is readable at a time and the inactive one is hidden from assistive technology.

Below it, the header is a white row: on desktop, category navigation on the left, the NORTHMERE wordmark centred in spaced capitals, and search, account, and bag icon buttons on the right. The top-level navigation items, in order, are New, Shop, Active, Sweats, Knitwear, and Gifting. Each opens a wide dropdown panel of grouped links — for example Shop groups Bestsellers, Clothing, and Accessories; Active groups Bottoms, Tops, and Shop by Fabric; Sweats groups Tops and Bottoms — with a small placeholder image panel at one side of the panel. Dropdown link text is small, sentence case, with group headings in bold uppercase. The exact dropdown contents are secondary; keep them plausible, fictional, and consistent with the categories named on the page. On mobile the navigation collapses behind a menu button on the left, the wordmark stays centred, and search and bag icons remain on the right; the menu opens a full-height drawer listing the same top-level items with expandable groups. Dropdown and drawer opening timings are not recorded; show and hide them without invented animation, or with only the measured 150 ms colour transitions on their links.

## Hero carousel

The first body section is a full-width hero carousel of exactly two slides, each a full-bleed placeholder photograph panel roughly half again as tall as it is wide on mobile and a wide cinematic crop on desktop, with a centred headline in white and one white rectangular button beneath it. The slides, in order:

1. Headline "Meet Espresso". Button "SHOP NOW". Placeholder: full-bleed photograph of a model in espresso-brown soft leggings and a matching zip top against a warm studio ground.
2. Headline "Refresh your wardrobe". Button "SHOP ACTIVE". Placeholder: full-bleed photograph of two models in cream and ivy-green active sets walking toward camera.

The carousel auto-advances every three seconds, wrapping from the second slide back to the first, and pauses while hovered. Slides move by smooth horizontal scrolling with snap alignment, one slide per view; the scroll duration itself is not recorded, so use the platform's smooth scroll without specifying a custom timing. A slim pagination indicator sits at the bottom: one short bar per slide, the active bar black and the inactive bar mid grey, updating as slides change; pressing a bar jumps to that slide and restarts the autoplay timer. Arrow-key navigation moves between slides when the carousel has focus. Headline and button stay centred over each slide; the button ground is white, its text black, its border 1 px black, with generous horizontal padding.

## New & Trending product slider

Next is a contained section headed "New & Trending" in medium-weight sentence case on the left, with a small white "VIEW ALL" button aligned to the right of the heading row. Below is a horizontal slider of exactly ten product cards, scrollable sideways with snap alignment and a hidden scrollbar. On desktop about four and a half cards are visible at once, so the fifth card is cut off to invite scrolling; on mobile about one and a half cards show. Each card is a portrait placeholder photograph panel on the warm off-white ground, then the product name in small regular text, then the price, then a "Quick Add" button that is inert in this build. The ten products, in order, with fictional prices:

1. Seamless Leggings — Damson Plum, £42.
2. Knit Zip Funnel Sweatshirt — Midnight Navy, £62.
3. Cloud-Soft Leggings — Blossom Pink, £48.
4. Seamless Zip Top — Damson Plum, £48.
5. Cloud-Soft Racer Tank — Marshmallow Cream, £42.
6. Knit Stripe Rugby Top — Ivy Green, £52.
7. Cloud-Soft Leggings — Espresso Brown, £48.
8. Seamless Racer Bra — Damson Plum, £33.
9. Waffle Straight-Leg Trousers — Espresso Brown, £44.
10. Everyday Socks — White, £9.

Placeholder labels name the garment and colourway, for example "Placeholder: product photograph of damson-plum seamless leggings on a model, warm off-white ground". Prices are plain pounds with no decimals and no strikethrough or sale pricing anywhere. Slider arrow controls, if shown on hover at the sides, fade in over 300 ms (timing in §8A); the slider must remain fully usable by swipe, drag, and keyboard without them.

## Seasonal banner

After the product slider comes a second full-bleed image moment: a wide moving-image banner represented by a still placeholder panel labelled "Placeholder: wide moving image of models in autumn knitwear and leggings crossing a pale studio set; shown as a still in this build". Centred near the bottom of the panel, in white, is the headline "Autumn/Winter Staples" with a white "SHOP NOW" button beneath it. There is no other copy on the banner. In this build the panel is a still image placeholder; do not embed video, do not autoplay anything, and do not add playback controls. The headline is the page's single top-level heading in spirit — the largest statement on the page — set at the same hero scale as the carousel headlines.

## Shop by Category

Next is a contained section headed "Shop by Category", followed by a horizontal carousel of exactly six portrait category cards with 12 px gaps, scrollable sideways with snap alignment and a hidden scrollbar. On desktop four cards show at once; on mobile each card takes about 72 percent of the width so the next card peeks in. Each card is a 4:5 placeholder photograph panel on the warm off-white ground with the category name centred near the top in white and a small white uppercase button centred near the bottom. The six categories, in order: Loungewear, Accessories, Tops, Sweats, Leggings, Knitwear. Each button repeats its category name in uppercase, for example "LOUNGEWEAR". Side arrows appear on hover — small 32 px white squares with a black border and a chevron, centred vertically, inset about 14 px from each edge — fading in over 300 ms; on touch devices they rest visible. Placeholder labels describe a model wearing that category, for example "Placeholder: photograph of a model in cream loungewear seated on a pale sofa".

## Shop by Colour

Immediately after, a contained section headed "Shop by Colour" presents exactly five portrait colour cards in the same card anatomy: placeholder photograph, colour name centred near the top in white, and a small white uppercase button near the bottom repeating the colour name. The five colourways, in order: Espresso Brown, Black, Sea Green, Midnight Blue, Damson Plum. On desktop the five cards sit in one row; on mobile they scroll sideways like the category carousel. Each placeholder panel is dominated by its named colourway, described in the label, for example "Placeholder: photograph of a model in a sea-green matching active set". No colour swatch dots, hex labels, or filter controls appear; the cards themselves are the navigation, linking to .example addresses.

## New here hero

The final body section is one more full-width hero panel, a single slide with no carousel controls and no autoplay. A full-bleed placeholder photograph — "Placeholder: full-bleed photograph of a model in a cream sweat set against a warm studio ground" — carries a centred white headline "New to Northmere?" and a white "START HERE" button beneath it. It mirrors the opening hero's typography and button style exactly, closing the page's alternation of image moments and shopping rows.

## Footer

The footer sits on the white ground with a hairline top border, organised as five link columns on desktop that stack into accordions or a simple stacked list on mobile. The columns, in order, with their links:

- COMPANY: About Us, Contact Us, Stockists, Careers.
- CUSTOMER CARE: Account, Help & FAQs, Shipping, Returns, Returns Policy, Size Guide, Gift Card, Accessibility.
- REWARDS & PAYMENTS: Rewards Club, Rewards Club Terms, Rewards Club FAQs, Pay-Later FAQs.
- LEGAL: Accessibility Statement, Privacy Policy, Terms and Conditions, Website Terms of Use, Legal Notice, Modern Slavery Statement, Sitemap.
- SOCIAL: Instagram, TikTok, YouTube, Newsletter, Pinterest.

Column headings are small, bold, and uppercase; links are small regular text that darken on hover at the measured 150 ms. Below the columns sits a "Shipping to:" region selector showing a country and currency, opening a long alphabetical list of countries with their currencies; in this build the selector is inert beyond opening and closing, and the default reads "United Kingdom (GBP £)". A row of small payment-method marks may be represented by plain text labels only, never by real logos. The contact address hello@northmere.example appears in the footer. No newsletter signup form, app badges, or award marks appear.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 loaded the full page (about 4569 px tall on desktop, 3844 px on mobile) and recorded 30 genuine started animations on desktop and 34 on mobile once third-party popup, anti-flicker, and embedded-frame artifacts are excluded — every one of them the announcement bar's paired 300 ms ease-in-out slide-up-in and slide-down-out keyframes, repeating on the five-second rotation. Measured stylesheet values agree: the announcement keyframes run 300 ms ease-in-out; carousel arrows fade over 300 ms; ordinary colour transitions run 150 ms with a cubic-bezier(0.4, 0, 0.2, 1) curve; opacity and visibility transitions run 200 ms ease-in-out. Script values agree: the announcement rotates every 5000 ms and the hero carousel autoplays every 3000 ms with smooth scrolling. Rows below state only what the rendered events, stylesheet, and scripts support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Announcement messages cross-slide: incoming rises from below fading in, outgoing sinks fading out | Every 5000 ms, paused on hover/focus | The two announcement slides | 300 ms | 0 ms | ease-in-out | Rendered capture in both viewports (the only genuine animation family); stylesheet keyframes; script interval 5000 ms |
| 2 | Hero carousel advances to next slide, wrapping after the second | Every 3000 ms, paused on hover; pagination press; arrow keys | Hero slide track | not recorded (smooth scroll) | 3000 ms between advances | not recorded | Script autoplay delay 3000 ms and smooth-scroll behaviour; no rendered timing |
| 3 | Category carousel arrows fade in | Hover over the carousel (rest visible on touch) | 32 px side arrow squares | 300 ms | 0 ms | ease | Stylesheet opacity transition |
| 4 | Link and button colour changes | Hover | Navigation links, footer links, buttons | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet default transition |
| 5 | Panel opacity and visibility changes | Opening/closing overlays such as dropdowns | Dropdown and drawer panels | 200 ms | 0 ms | ease-in-out | Stylesheet opacity/visibility transitions |
| 6 | Hero pagination bar recolours | Slide change | Pagination bars | 200 ms | 0 ms | not recorded | Stylesheet background-colour transition |
| 7 | Product slider and category/colour rows scroll | Swipe, drag, arrows, keyboard | Slider tracks | not recorded | not recorded | not recorded | Snap scrolling; no timing measured |
| 8 | Mobile menu drawer opens and closes | Pressing the menu button | Navigation drawer | not recorded | not recorded | not recorded | No drawer timing measured; appear and disappear, or use only row 5 |
| 9 | Seasonal banner movement | Page load / in view | Banner panel | not recorded | not recorded | not recorded | Moving image represented by a still placeholder in this build |

No other motion exists in this specification. There is no parallax, no marquee, no scroll-triggered reveal, no counting-up statistics, no page-transition effect, and no scroll-jacking. Sections rest fully visible from load. Anything not listed above rests in its final state, and under reduced-motion preferences the announcement rotation and hero autoplay stop and every transition settles at once.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 (about 4569 px tall) and mobile 390 × 844 (about 3844 px tall) — with measured stylesheet steps at about 640 px, 768 px, 1024 px, and 1280 px; intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the header is one row with navigation left, wordmark centred, and icons right; hero headlines sit at about 36 px; content sections use about 24 px side padding; the product slider shows about four and a half cards; the category carousel shows four cards; the five colour cards sit in one row; and the footer shows five columns side by side.

At narrow widths: the header collapses to menu button, centred wordmark, and search and bag icons; hero headlines drop to about 30 px and hero panels take a taller portrait crop with separate mobile placeholder panels; content padding tightens to about 16 px; the product slider shows about one and a half cards; category cards take about 72 percent of the width each; colour cards scroll sideways; and footer columns stack. The announcement bar, hero autoplay, and card anatomy are unchanged, and every card must read correctly at rest without hover. The build may choose its own breakpoint values as long as no width breaks, overlaps, or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No consent or cookie banner of any kind, and no popup, toast, chat widget, or award badge anywhere on the page.
- No newsletter signup block in the body or footer; the announcement bar's rewards message is the only promotional strip.
- No testimonials, reviews, star ratings, press logos, or social feed.
- No journal, blog, or editorial article teasers.
- No sale pricing, strikethrough prices, discount badges, or countdown timers.
- No working cart, checkout, account, search results, or product detail pages; Quick Add and every link are inert.
- No embedded video, audio, map, or real photography; every image moment is a labelled placeholder panel, and the seasonal banner is a still.
- No colour swatches, size selectors, or filter controls on the homepage.
- No parallax, marquee, scroll-jacking, or scroll-triggered reveals beyond §8A.
- No real brand names, real product names, real colourway names, or real contact details anywhere; every name, price, and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the announcement rotation, the hero carousel autoplay and pagination, the navigation dropdowns and mobile drawer, and the region selector toggle. With scripting disabled, the first announcement message, both hero slides reachable by scrolling, all ten product cards, both card rows, the closing hero, and the full footer must still read correctly. Load no external fonts, images, scripts, or stylesheets. Use a generic clean sans-serif stack for all text. Use only the seven measured hex values; never write any other colour as hex. Render every photographic moment as a labelled placeholder panel with separate desktop and mobile crops for the hero panels. Keep all copy, product order, colourway order, prices, and addresses exactly as written in this prompt. Honour reduced-motion preferences by stopping both rotations and settling everything immediately.

## Verify

Check the finished page against this list before calling it done:

- The page opens with the announcement bar rotating its two messages every five seconds, crossing over 300 ms ease-in-out, pausing on hover and focus.
- The header shows New, Shop, Active, Sweats, Knitwear, and Gifting with the NORTHMERE wordmark centred and search, account, and bag icons right on desktop; a menu drawer on mobile.
- The hero carousel holds exactly two slides — "Meet Espresso" with SHOP NOW, then "Refresh your wardrobe" with SHOP ACTIVE — auto-advancing every three seconds, pausing on hover, with working pagination bars and arrow keys.
- "New & Trending" lists the ten products in the exact order and prices given, about four and a half cards visible on desktop, with a VIEW ALL button and inert Quick Add buttons.
- The seasonal banner shows "Autumn/Winter Staples" and SHOP NOW over a still placeholder panel, with no embedded video or controls.
- "Shop by Category" shows Loungewear, Accessories, Tops, Sweats, Leggings, and Knitwear as portrait cards with hover arrows fading in over 300 ms.
- "Shop by Colour" shows Espresso Brown, Black, Sea Green, Midnight Blue, and Damson Plum in that order.
- The closing hero reads "New to Northmere?" with a START HERE button and no carousel controls.
- The footer shows the five columns with the exact link lists given, hello@northmere.example, and an inert "Shipping to:" selector defaulting to United Kingdom (GBP £).
- Motion matches §8A exactly: 300 ms announcement cross-slide on a 5000 ms rotation, 3000 ms hero autoplay, 300 ms arrow fade, 150 ms hover colours; nothing else moves.
- At wide and narrow widths the layout behaves as described with no horizontal page scrolling, overlap, or clipped text, and reduced-motion preferences stop both rotations.
- No banner, popup, chat widget, embedded media, or external request exists anywhere on the page, and every address ends in .example.

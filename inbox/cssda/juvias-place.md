---
title: Velvet Bean Beauty Storefront
sourceUrl: https://www.juviasplace.com
siteType: E-commerce
author: tole
tags: beauty-ecommerce, cream-and-cocoa, product-rails, hero-carousel, marquee
---

# Velvet Bean Beauty Storefront

## Role

You are a front-end developer building the homepage of Velvet Bean, a fictional beauty store selling high-pigment makeup, fragrance, body care, and skincare. It is a dense, warm, commerce-first page: a rotating announcement bar, a sticky header with a mega-menu, a two-slide hero carousel launching a café-inspired fragrance and body-care collection, a six-tile category shop row, several horizontal product rails with prices and add-to-bag buttons, a three-card scent finder, two full-width collection banners, a row of short vertical video cards, a scrolling value-proposition marquee, and a large footer with a newsletter signup. A cart drawer and a search overlay exist as hidden layers over the page. Everything named here — the brand, every collection, product, scent, price, and offer — is invented for this build. Media is represented by labelled placeholder panels in the palette colours, never by embedded photography, video files, or external assets. Commerce is presentational: add-to-bag updates the bag count and opens the drawer, but nothing is bought, sent, or stored. Links point to in-page anchors or .example addresses.

Add nothing beyond this specification: no blog, no reviews section, no loyalty programme, no chat widget, no account dashboard, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained page that feels like a warm, cocoa-toned beauty counter: cream grounds, deep espresso-brown text and buttons, soft pink and lavender badge accents, and marigold highlights. The composition alternates full-bleed photographic-style hero and banner slabs with cream product rails whose cards are small, boxed, and price-forward. Type pairs a wide, rounded, almost inflated geometric display face for headings with a clean humanist sans for body and UI; buttons are square-cornered, uppercase, and letterspaced. Motion is gentle and commercial: announcements cross-fade on a timer, the hero auto-advances, sections fade up a few pixels as they enter view, rails scroll natively with arrow controls and a thin progress scrollbar, and a value-proposition marquee loops endlessly above the footer. The measured motion values are given in §8A; where a duration is marked "not recorded", do not invent one.

## Rules

- Use only the fictional brand, collections, products, scents, prices, and copy written in this prompt. Counts are exact: two hero slides, six category tiles, eight trending products, three scent cards, six fragrance-rail products, two body-care products, five video cards, four marquee phrases.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and focus rings. Tints and shades must be made with opacity of those seven colours over one another, not with new hex values.
- Type is described by character only. Do not name or load any proprietary font. Use a wide, rounded geometric display stack for headings and a humanist sans stack for body, prices, and UI.
- Motion must follow §8A. Timings there are measured in a rendered CDP capture (mobile pass; the desktop pass timed out with zero events); anything marked "not recorded" must not be given an invented millisecond value in code comments or visible copy.
- Media is labelled placeholder panels only: a filled box in a palette colour with a short uppercase label such as "HERO IMAGE", "PRODUCT IMAGE", or "VIDEO PLACEHOLDER". No embedded photography, no video files, no external image URLs.
- No consent banner, no cookie notice, and no cookie-settings button anywhere, in any state.
- Prices are shown in dollars with two decimals on cards (for example $30.00) and as whole dollars inside the add-to-bag button label (for example "Add to bag — $30").

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Cream ground: #F8F4EE — page background tint, badge ground, banner washes.
- Espresso brown: #422D28 — primary buttons, header text accents, footer ground blocks, announcement bar.
- Warm near-black: #302B26 — body text, headings, prices.
- Soft pink: #E9A6D3 — "New" badge ground.
- Pale lavender: #F1E3FA — bestseller badge ground and soft section washes.
- Marigold: #FBB549 — rating stars and small highlight details.
- Burgundy: #992C33 — promotional announcement ground and sale accents.

White is produced by the cream at full lightness via opacity layering over itself where a pure card ground is needed; do not introduce an eighth hex for it — use the cream value lightened with a white overlay at low opacity, or simply the cream. Borders are the espresso brown at roughly 10–15% opacity. Backdrops behind the drawer and search overlay are the warm near-black at roughly 70–80% opacity.

Type character: headings use a wide, rounded, geometric display face with soft, inflated letterforms, set bold (weight about 700) and often uppercase or title case at large sizes; section headings sit around 28–40px on desktop. Body and UI use a humanist sans at weight 400, with 500/600 for emphasis and 700 for prices and button labels. Buttons are uppercase with about 0.1em letter-spacing, square corners (0px radius), and compact padding. Small eyebrow labels ("NEW DROP") are uppercase, letterspaced, and small (about 11–12px). Product names are 14–16px medium weight; prices are bold. The logo wordmark is compact, roughly 111px wide on desktop and 81px on mobile.

Layout rhythm: vertical section gaps step through roughly 16 / 30 / 40 / 48 / 60 / 77 / 104px. Content rails bleed to the viewport edge on mobile and sit inside a wide wrap on desktop. The main breakpoint is 1024px: at or above it the desktop header, mega-menu, and multi-column rails apply; below it the mobile header (about 66px tall), hamburger menu, and peek-style rails apply. A secondary step at 768px and a wide step at 1400px adjust rail widths. Reduced-motion preferences are respected in the source styles and must be respected here: disable the marquee, autoplay, and fade-up travel when the user prefers reduced motion.

## §2 Announcement bar

A full-width bar sits above the header, espresso-brown or burgundy ground with cream text, minimum height about 39px on mobile. It rotates through promotional messages, one visible at a time, centred, small uppercase-leaning text, with a "Details" affordance on offer messages. The fictional rotation is: "Free shipping on qualifying orders*", "Up to 55% off the holiday gift guide — Shop now", "25 days of gifts — two free gifts with orders $100+*", "Free matte liquid lipstick with orders $50+", "Free festival palette with orders $100+". A details expansion may list thresholds ("Free US shipping on orders $40+", "Free UK shipping on orders $75+", "Free EU and Canada shipping on orders $150+"). Messages rotate at roughly five-second intervals in the rendered capture; each incoming message fades in over 300ms ease-in-out, opacity 0 to 1 with a 2px upward settle (CDP-measured). Arrows are hidden. Pause rotation on hover or focus.

## §3 Header and mega-menu

Sticky header on a cream/white ground. Left: hamburger button (mobile only) and the Velvet Bean wordmark. Centre (desktop): primary navigation — Shop All, Makeup, Brushes & Tools, Body, Fragrance, Skincare, Bundles, Holiday Gift Guide — several items carrying a small pink "New" tag. Right: search icon, account icon, and bag icon with a count badge starting at 0. A country/region selector ("United States / USD") sits in the header utility area on desktop and in the footer on mobile; it is presentational, listing a handful of fictionalised options only, not a full country list.

Hovering or focusing "Shop All" or "Makeup" on desktop opens a mega-menu panel: columns headed Face (Foundation, Concealer, Blush, Bronzer, Highlighter, Setting Powder, Setting Spray), Eyes (Eyeshadow, Eyeliner, Lash, Brow), and Lips (Lipstick, Lip Gloss, Lip Balm, Lip Liner), plus a "Shop by Collection" column (Café Counter, Culture, Warrior, Nubian, Rebel, Garden) and two or three featured product tiles with "Shop now" links. On mobile the hamburger opens a full-height menu drawer with the same hierarchy as expandable rows, plus Login, Order Status, and Contact Us links. Menu and drawer transitions use 250ms ease-in-out (CDP-measured visibility and opacity transitions on the mobile navigation). Exact desktop mega-menu open/close timing is not recorded — the desktop capture pass timed out.

## §4 Hero carousel

A full-width, two-slide carousel, autoplaying every 5000ms (script literal) and looping. Each slide is a full-bleed placeholder panel (labelled "HERO IMAGE") with text overlaid at the left: a small uppercase eyebrow "NEW DROP", a large display heading, one sentence of copy, and a square espresso button.

- Slide one: heading "Café Counter Eau de Parfum", copy "Six irresistible fragrances inspired by the rich, decadent aromas of your favourite coffee shop.", button "Shop the collection".
- Slide two: heading "Café Counter Body Care", copy "Nourishing peptide body washes and luxurious whipped body butters for deeply hydrated skin.", button "Shop the collection".

Slide change is a fade or slide; the transition duration is not recorded — keep it plain and unremarkable, and do not state a millisecond value. Provide previous/next arrows and dot or progress indicators; pause autoplay on hover, focus, or reduced-motion preference. On mobile the text stacks over the lower half of the panel and the heading shrinks.

## §5 Shop by category

Section heading "Shop" with a "Shop all categories" link at the right. Below, six category tiles in a row on desktop (Face, Eyes, Lips, Fragrance, Body, Skincare), each a portrait placeholder panel (labelled with the category, for example "FACE IMAGE") with the category name beneath or overlaid. On mobile the tiles become a horizontally scrolling rail with the next tile peeking. Tile and product images carry a 250ms ease-in-out transition (CDP-measured on the hover-zoom image elements); the zoom scale itself is not recorded.

## §6 Trending product rail

Section heading "Trending" with carousel arrows at the right on desktop (hidden on mobile). A native horizontal scroll rail of eight compact boxed product cards, each showing: a square placeholder panel ("PRODUCT IMAGE"), a pink "New" badge, the product name, the price, and a full-width "Add to bag — $XX" button. The eight fictional products, in order: Café Counter Body Butter — Crème Brûlée ($35.00); Café Counter Body Wash — Crème Brûlée ($16.00); Café Counter Eau de Parfum Spray — First Date ($30.00); Café Counter Eau de Parfum Spray — Morning Joy ($30.00); Café Counter Eau de Parfum Spray — Café Fleuri ($30.00); Café Counter Eau de Parfum Spray — Chocolate Espresso ($30.00); Café Counter Eau de Parfum Spray — Latte Love ($30.00); Café Counter Eau de Parfum Spray — Crème Brûlée ($30.00). A thin progress scrollbar (about 4px tall on mobile) under the rail fills as it scrolls; its thumb movement is scroll-driven and linear (CDP/WAAPI duration "auto", tied to scroll position rather than time). Clicking "Add to bag" increments the header bag count and opens the cart drawer (§11); a small product thumbnail may fly toward the bag icon, but that effect was not observed in the rendered capture and its duration is not recorded.

## §7 Find your scent

Section heading "Find your scent". Three large editorial cards in a row on desktop, stacked or railed on mobile. Each card: a tall placeholder panel ("SCENT IMAGE"), the scent name in display type, a two-line description, and a "Shop the scent" link. The three fictional scents: Morning Joy — "A bright, playful blend of sunlit citrus, candied fruits, and fluffy marshmallow, wrapped in the warmth of amber and brown sugar."; Chocolate Espresso — "A rich, decadent blend of roasted coffee, indulgent cacao, and velvety whipped cream, finished with warm amber and sensual musks."; Latte Love — "A warm, comforting blend of rich caramel drizzle and steamed coffee, softened by creamy vanilla, amber, and delicate musks."

## §8 Collection rails and banners

Four stacked blocks alternate rails and full-width banners:

1. "Indulge Your Senses" — heading, one line ("The Café Counter Eau de Parfum Collection — six irresistible fragrances inspired by the cozy indulgence of your favourite café."), a "Shop the collection" button, then a rail of the six $30.00 fragrance sprays from §6 (Morning Joy, First Date, Chocolate Espresso, Latte Love, Crème Brûlée, Café Fleuri), each card as in §6.
2. "Wrap Your Skin in Luxury" — heading and one line ("The Café Counter Body Care Collection — nourishing peptide body washes and rich, whipped body butters for irresistibly soft, silky-smooth skin."), then two horizontal boxed cards: Body Butter — Crème Brûlée ($35.00) and Body Wash — Crème Brûlée ($16.00), followed by a "Shop collection" button.
3. "Brewed to Perfection" — a full-width banner placeholder panel ("BANNER IMAGE") with heading, copy ("Skin-loving ingredients including marula oil, shea butter, and ceramides, for deeply nourished, silky-smooth skin."), and a "Shop the collection" button.
4. "The Café Counter Collection" — a second full-width banner with heading, copy ("Your daily dose of indulgence — coffee-inspired makeup, irresistible fragrances, and luxurious body care designed to awaken your senses."), and a "Shop the collection" button.

Sections may fade up as they enter the viewport, triggered once per section; no such entrance animation was observed in the rendered capture, so its duration and travel are not recorded and must not be given an invented value. Under reduced-motion preference, sections appear without travel.

## §8A Motion Table

Evidence note: rendered CDP capture, mobile viewport 390×844 (desktop 1440×900 pass timed out on navigation and recorded zero events, so desktop-only motion is not recorded). Mobile raw count was 48 CDP events: 37 started, 11 canceled. Excluding the 11 canceled events and 6 third-party marketing-popup animation events (not page choreography, never replicated), 31 genuine page events remain. Every duration below is CDP/WAAPI-measured from those events; anything not observed is "not recorded" and must not be given an invented value. No consent or popup control was clicked or hovered during capture.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Timer, roughly every 5s | Announcement bar message | Fade in: opacity 0→1, translateY 2px→0 | 300ms | ease-in-out (keyframe) | CDP fadeIn, 4 occurrences; sampler opacity/transform |
| Continuous | Value-proposition marquee | Infinite horizontal loop, translateX decreasing | 30000ms, infinite iterations | linear | CDP + WAAPI marquee; sampler transform |
| Scroll | Product-rail progress scrollbar thumb | Scroll-linked thumb movement | auto (scroll-driven, not timed) | linear | CDP/WAAPI native-carousel-scrollbar, 3 thumbs |
| Click / state change | Mobile navigation drawer | Opacity and visibility change | 250ms | ease-in-out | CDP opacity + visibility transitions on nav |
| State change | Navigation links and toggle text | Visibility transition | 250ms | ease-in-out | CDP visibility transitions, repeated |
| Hover / state change | Category and product images (hover-zoom elements) | Visibility transition; zoom scale not recorded | 250ms | ease-in-out | CDP visibility transitions on image elements |
| Scroll / state change | Site header navigation bar | Height transition | 250ms | ease-in-out | CDP height transition, 2 occurrences |
| State change | Announcement "Details" button | Visibility transition | 250ms | ease-in-out | CDP visibility transitions |
| Timer / autoplay | Hero carousel | Advance between two slides | not recorded | not recorded | No hero transition observed in capture |
| Scroll into view | Section blocks | Entrance fade-up | not recorded | not recorded | Not observed in capture |
| Click "Add to bag" | Flying thumbnail | Travel to bag icon | not recorded | not recorded | Not observed in capture |
| Click | Cart drawer, search overlay, desktop mega-menu | Open/close | not recorded | not recorded | Not observed in capture (desktop pass timed out) |
| Page load | Hero and header entrance | — | not recorded | not recorded | No entrance event observed |

## §9 See it in action

Section heading "See it in action". A rail of five vertical (roughly 9:16) placeholder panels labelled "VIDEO PLACEHOLDER", each with a play glyph, and beneath each a compact product row: name, variant, price, and a small "Add to bag" button. The five fictional rows alternate two palette products: "Blushed & Bronzed Cream + Powder Pro Palette, Volume 1 — $25", "Blushed & Bronzed Blurring Pro Palette, Volume 2 — $25", then Volume 1, Volume 2, Volume 1 again. Videos do not actually play; clicking a panel may toggle a simple "playing" state on the placeholder, with no recorded timing. No audio ever plays.

## §10 Marquee and footer

Above the footer, a full-width marquee band (espresso ground, cream text) loops four phrases separated by a small glyph: "Bold, high-pigment formulas", "Cruelty-free", "Clean beauty ingredients", "Free US shipping on orders $40+". The track contains repeated copies (the source repeats the set three times with clones for a seamless loop) and translates linearly to −100% of one copy, infinitely, over a CDP-measured 30000ms loop. Pause on hover and under reduced-motion preference.

Footer: espresso-brown ground, cream text. Top area: the wordmark with the line "Bright, bold, and proud", and a newsletter block headed "Join the Tribe" with the line "Be the first to know about new drops, exclusive offers, and more.", an email field labelled "Email Address", and a subscribe button (presentational; submitting shows a thank-you line and sends nothing). Link columns: Shop (Shop All, New, Bestsellers, Makeup, Brushes & Tools, Fragrance, Body, Skincare, Bundles), Company (About, Tribe Talk, Affiliate Program, Contact Us), Help (Account, FAQ, Store Locator, Shipping & Returns, Privacy Policy, Terms & Conditions). Bottom row: country/region selector ("United States / USD"), social icon links (presentational, .example targets), and a copyright line "© 2026 Velvet Bean. All rights reserved."

## §11 Cart drawer and search overlay

Cart drawer slides in from the right over a dimmed backdrop. Header "Your bag" with a close button. Two progress meters at the top: "Free Shipping" and "Free Festival Palette", with copy such as "You're $40 away from Free Shipping" that updates from the bag total. Empty state: "Your bag is empty", "Discover new products or add your favourites!", and a "Shop bestsellers" button, plus a "Latest drop" promo tile for the Café Counter Collection. When items are added from any rail, list them with name, price, and quantity controls; quantity changes update the meters. A sticky checkout bar may appear at the drawer's foot; its hide animation is a translateY slide, linear, duration not recorded. Search overlay: a full-width panel under the header with a field placeholder "Search products and collections", a "Popular searches" row (Blush, Bronzer, Foundation, Lip liner, Concealer, Lip gloss), and a "Shop by category" row (Eyes, Face, Lips, Brushes & tools, New arrivals, Best sellers). Both layers close on backdrop click, close button, or Escape; their exact open/close timing is not recorded (the measured 250ms ease-in-out applies to the mobile navigation drawer).

## Responsive

The mobile layout was rendered in capture at 390×844 (full page height about 7692px); the desktop pass at 1440×900 timed out on navigation with zero events, so desktop pixel-level behaviour is not verified and must not be claimed. Breakpoint details below come from the homepage's own stylesheets and markup. What the styles establish: the primary breakpoint is 1024px (desktop header, mega-menu, and rail arrows at or above; mobile header about 66px tall, hamburger drawer, hidden rail arrows, and peek rails below). Secondary steps at 768px and 1400px adjust rail widths and wraps; a 767px step tightens small-screen spacing. Rails bleed to the viewport edge on mobile. Product-card image height on mobile is about 194px with width about 173px per the source settings. The announcement bar's mobile minimum height is about 39px. Hero text, category tiles, scent cards, and footer columns stack or rail on small screens as described per section. Anything more specific — exact fold positions, exact card counts visible per rail at a given width — is not recorded.

## What does not exist

No consent or cookie banner and no cookie-settings control. No real brand names, collection names, product names, or scent names from the source site. No embedded photography, video files, or external assets of any kind. No working checkout, payment, account login, order tracking, or email delivery. No blog, reviews, ratings summary section (marigold is reserved for star glyphs if shown on cards), loyalty programme, store locator map, or chat widget. No second page: every link is an in-page anchor or a .example address. No audio. No invented motion timings beyond §8A.

## Build

Build one self-contained page (single HTML file with inline styles and script, or an equivalent single-component app) implementing §§2–11 in order. Use semantic landmarks: announcement region, header with nav, main with one section per numbered block, footer. Rails are scrollable regions with arrow buttons that scroll by one card width and a progress scrollbar reflecting scroll position. The announcement rotation and hero autoplay run on 5000ms timers, pause on hover/focus, and stop under prefers-reduced-motion. If section fade-up is implemented, use an intersection observer adding a visible class once, with no invented millisecond value (§8A: not recorded). Add-to-bag updates the bag count, drawer contents, and free-shipping meters. Mega-menu, mobile drawer, cart drawer, and search overlay are mutually exclusive layers with focus trapping basics and Escape-to-close. All media is labelled placeholder panels in palette colours. Load nothing external: no webfonts, no images, no scripts, no analytics.

## Verify

Check, in order: (1) the page contains exactly the sections and counts in the Rules — two hero slides, six category tiles, eight trending cards, three scent cards, six fragrance-rail cards, two body-care cards, five video cards, four marquee phrases; (2) only the seven §1 hex values appear anywhere in the code, including shadows and placeholders; (3) no proprietary font is named or loaded, and no external asset is requested; (4) announcement and hero advance every 5000ms and pause on hover/focus; (5) announcement fade-in is 300ms ease-in-out over 2px, the marquee loop is 30000ms linear, navigation/image/header transitions are 250ms ease-in-out, and no millisecond values are invented for "not recorded" rows; (6) rails scroll natively, arrows work on desktop, and the progress scrollbar tracks; (7) add-to-bag increments the count, opens the drawer, and updates the free-shipping meter; (8) at 390px wide the hamburger drawer replaces the desktop nav and rails peek, and at 1440px the mega-menu opens on hover/focus; (9) with reduced motion preferred, the marquee, autoplay, and fade-up travel are disabled; (10) no cookie or consent UI exists in any state, and every outbound link is an anchor or a .example address.

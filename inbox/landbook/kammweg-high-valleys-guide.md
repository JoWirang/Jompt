---
title: Kammweg — Rediscover the High Valleys
sourceUrl: https://montamont.com/
siteType: Travel & Hotels
author: tole
tags: alpine guide, hotel stays, editorial shop, mountain journal, destinations
---

# Kammweg — Rediscover the High Valleys

## Role

You are a front-end builder recreating a fictional editorial travel guide and small shop for exceptional mountain stays. Build a polished, image-led, long-scrolling homepage that feels like a printed alpine magazine crossed with a curated booking guide and a print-goods store. Everything named in this specification is invented: the brand, the mountain range, the hotels, the villages, the people, the products, the prices and all copy. Use labelled placeholder boxes for every photograph; never fetch or hotlink real imagery.

## Goal

A visitor should immediately understand three things: this is an insider guide to remarkable places to stay in a fictional high-valley region, it also sells printed guides and small goods, and it publishes stories from the mountains. The page must move in a calm editorial rhythm — a full-bleed hero, a short manifesto, a grid of selected stays, curated collections, a featured mountain pass, a product shelf, a story list, a magazine feature, a destinations row, a newsletter block and a dense footer. Navigation, search and a cart drawer should feel present and usable without any real backend.

## Rules

- Fictional content only. Do not use any real hotel, village, brand, person, publication or product name anywhere in the build.
- Placeholder media only: every image is a labelled box stating what photograph belongs there, with its aspect ratio noted in small mono type.
- No cookie banner, consent wall, age gate or newsletter pop-up is to be replicated. The newsletter appears only as an inline section near the footer.
- Colours come only from the palette in §1. Do not introduce additional hues for badges, prices or states; use weight, underline and the single pale-yellow accent instead.
- Type is described by character only. Use a neutral grotesque sans for UI and body, a refined high-contrast serif for display headlines, and a mono for labels, prices, elevations and metadata.
- Links that would leave the page point to addresses on the .example domain, for example https://kammweg.example/stays or hello@kammweg.example. Never use a real domain.
- Prices are fictional and shown in euros with a comma decimal separator, for example 42,90 €.
- Motion follows §8A exactly: short ease transitions on interactive surfaces, nothing bouncy, nothing that loops except the slow marquee described there.
- Keep the layout generous and quiet. Hairlines, whitespace and photography placeholders carry the design; avoid drop shadows except on the open cart drawer and search overlay.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as follows:

- Warm paper background: #f9f7f5 — the default page ground, slightly warm off-white.
- Ink: #1d1d1c — primary text, filled buttons, footer ground accents and hairline emphasis.
- Pale stone: #edebe9 — card grounds, image-placeholder fill, alternating section bands.
- Hairline stone: #e0dedc — dividers, card borders, input underlines.
- Mid grey: #969696 — secondary metadata, captions, disabled states.
- Signal pale yellow: #fefa8d — tiny accents only: a badge dot, a highlighted word underline, the active filter chip, a marquee band behind one headline.
- Pure white: #ffffff — header bar when solid, button faces on photographs, drawer and overlay surfaces.

Type character: the sans is a clean, slightly narrow grotesque with even stroke weight, used for navigation, buttons, card titles and body copy at comfortable sizes. The serif is an elegant, high-contrast display serif with fine hairlines, reserved for the hero headline, section headlines and pull-quotes, often set large with tight leading and occasional italic words. The mono is a plain typewriter-flavoured mono for eyebrow labels, tag chips, prices, elevations, dates and coordinates, usually uppercase with slight letter-spacing at small sizes.

Measured type scale to approximate: body and UI text clusters around 14–19px equivalents; card titles around 20–28px; section headlines around 40–44px; large display lines around 60px; the hero headline up to roughly 96px on wide screens. Eyebrow labels sit near 11–13px mono uppercase. Corner radius is consistently soft: about 0.6rem on cards, buttons, inputs and image placeholders, fully round only for small circular icon buttons and avatar-like dots.

## Header and navigation

A slim header sits over the hero and becomes a solid white bar with a hairline bottom border once the visitor scrolls. On the left, a compact wordmark in the grotesque sans, letterspaced, reading KAMMWEG with a small ridge-line mark. In the centre or left-of-centre, primary navigation: Shop, Stays, Explore. On the right, secondary items collapse into a "More" group containing Destinations, Passes, Journal, About Us, Contact, Stockist List and Press, followed by text links for Instagram, Newsletter and Spotify, then icon buttons for search and cart with a count in parentheses, initially ( 0 ).

Hovering a navigation label fills its background softly over 300ms ease; the label itself stays ink-coloured. The header hides while scrolling down through long sections and returns on scroll up, sliding with a 300ms ease transform. On narrow screens the navigation condenses to a menu button on the left, the wordmark centred, and search and cart icons on the right; opening the menu reveals a full-height white panel with large serif links for Shop, Stays and Explore, then smaller sans links for the secondary items, then social links at the foot.

A search icon opens a full-width white overlay beneath the header with a large input reading "Enter something to search", a close control, and an empty results area that shows suggested fictional terms as mono chips: "spa hotels", "rail journeys", "printed guides", "winter weekends". Typing filters a small fictional index of stays and stories locally; no network calls.

## Hero

The hero is a full-viewport photographic placeholder: a high mountain road switchbacking through larch forest toward a pale summit, labelled as such. A soft dark gradient at the bottom keeps white text legible. Near the lower left, a short white paragraph in the sans, about three lines: "The high valleys, reached the proper way: by following the curves that carry you toward light, air, and those destinations worth the ascent. Where every bend draws you closer to the good life in the mountains." Beneath it, two pill buttons: a white filled button "Discover the Stays" and an outlined white button "Shop our Products". Buttons gain a soft shadow and slightly deeper background on hover over 300ms ease.

Above the paragraph, small mono eyebrow text reads "EST. 2019 — A GUIDE TO THE VARDA HIGHLANDS". A thin scroll hint line with the word "Scroll" sits at the bottom edge. The hero image placeholder may very slowly scale, but no measured duration exists for that, so keep it static unless §8A says otherwise; do not invent a timing.

## Manifesto introduction

Directly under the hero, on warm paper, a two-column introduction. Left column: a large serif headline "Rediscovering the High Valleys" with the word "High" in italic, followed by a paragraph: "A love letter to the mountains — and the most charming places we have found. Kammweg is the insider's guide to standout destinations and hosts across four fictional valleys. Design favourites, timeless classics and hidden gems: find your stay, and the right kind of mountain time." A text link with an arrow reads "About Kammweg".

Right column: a tall portrait placeholder of a stone hotel terrace above a lake at dawn, with a caption in mono: "TERRACE AT FIRST LIGHT — LAKE VARDA". Below the columns, a row of three quiet statistics in mono and serif pairs: "140+ stays visited", "38 passes driven", "12 printed guides". Hairlines separate the statistics.

## Selected stays

Section header row: eyebrow "SELECTED STAYS", serif headline "Places worth the travel", and a right-aligned text link "Discover more". Below, a grid of stay cards, four across on wide screens, two on tablet, one on mobile. Each card: a 4:3 photographic placeholder with softly rounded corners, a small white "View" pill button appearing at the lower left of the image on hover, then the village and valley in mono uppercase, the hotel name in serif at about 28px, two or three lines of description, and a row of outline tag chips.

Fictional stays to include:

1. Hotel Lindenhof — Obervell, Varda Valley. "A wellness refuge among orchards above the river. Regional cooking, quiet retreats and a bathhouse built from pale local stone." Tags: Culinary, Spa.
2. Gasthaus Krone am Pass — Lunt, Serin Engadine. "A centuries-old inn, renovated over decades into a lived-in beauty, where chef Mara Feld gives alpine cooking a bright, spiced turn." Tags: Architecture, Culinary, Culture.
3. Hotel Adlerhöhe — Lechfeld, Arven Range. "Old-school glamour and mountain charm, a shimmering summer pool, and a club house made for long alpine evenings." Tags: Culinary, Spa, Ski.
4. Gasthaus Traube — Buchenau, Rheintal. "A historic inn with a dreamlike garden, stuccoed salons, a storybook dining room and a newly opened garden wing." Tags: Historic, Culinary, Interior.
5. Rifugio Sole Alto — Seiser Hochalm, Dolvar Heights. "At 1,910 m, a sun-soaked ski-in hideout, colourful and bold, a short carriage ride from the best dumplings in the valley." Tags: Architecture, Spa, plus a "+2" chip.

Cards lift very slightly and their image placeholder brightens on hover; the background colour of the View pill transitions over 300ms ease. Clicking a card would open a stay detail page; in this build it links to a .example address.

## Curated collections

A pale stone band, #edebe9, holds the collections. Eyebrow "CURATED COLLECTIONS", serif headline "Ways into the mountains". Three wide collection cards in a row, each a photographic placeholder with the collection name overlaid in white serif at the lower left and a mono count such as "18 STAYS": "Mountain Spa Collection", "Old Glitz Collection", "Alpine Modern Collection". A fourth text tile, ink-coloured with white type, reads "More Collections" with an arrow. Hovering a collection card deepens its image placeholder and slides the arrow a few pixels; the colour change runs 300ms ease.

## Featured pass

A split feature for a fictional mountain pass. Left: a wide photographic placeholder of hairpin bends above a reservoir. Right, on paper: eyebrow "COLLECTION — PASSES", serif headline "Vernina Pass", and a mono specification list with hairlines: "Elevation: 2.328 m", "Length: 33 km", "Open: year-round", "Surface: smooth asphalt, 18 hairpins". A paragraph describes driving it slowly, stopping for coffee at the summit house, and descending toward evening light. Two buttons: ink filled "Shop our Products" and outline "Discover more". A small route line graphic, drawn as a simple SVG polyline in ink with a pale-yellow dot at the summit, sits under the specifications.

## Shop shelf

Section header: eyebrow "THE SHOP", serif headline "Shop our Products", right-aligned "Discover more" link. A horizontally scrollable shelf of product cards, each with a square placeholder on pale stone, a badge where relevant ("New Arrival" or "Bestseller" as a small pale-yellow chip with ink text), product name in sans semibold, a short variant line in grey mono, price, and an "Add to cart" outline button that fills ink on hover over 300ms ease.

Fictional products: "Off to the High Valleys — Varda" 49,90 €, badge New Arrival; "Obervell Guide" 26,90 €; "Off to the High Valleys — Serin" 49,90 €; "Dolvar Guide" 26,90 €, badge Bestseller; "Kammweg Magazine — Issue 02" 18,00 €, badge Out now; "Sticker Pack — Varda" 14,90 €; "Summit Keyring" 16,90 €; "Postcard Set Obervell" 18,00 €. Adding an item increments the header cart count and opens the cart drawer described below; quantities can be changed there, and the subtotal updates with comma-decimal euro formatting.

## Stories from the mountains

Eyebrow "JOURNAL", serif headline "Stories from the Mountains", "Discover more" link. A list of four story rows separated by hairlines. Each row: a small 3:2 thumbnail placeholder, a mono date and category, a serif title at about 28px, and a mono place label with a "read" arrow link. Fictional entries: "18. September 2026 — Vernina Gran Turismo", Event, Serin; "10. September 2026 — The Valley Bookshop, Since 1933", Event, Varda; "14. April 2026 — Holding Time: A Watchmaker's Workshop", Journey, Lunt; "26. February 2026 — Restoring a 200 Year Old Farm in the High Valleys", Architecture, Arven. Hovering a row fills its background with pale stone over 300ms ease and nudges the arrow right.

## Magazine feature

A full-width ink-dark band, #1d1d1c, with white type. Left: eyebrow "KAMMWEG MAGAZINE", serif headline "From Obervell to Bad Serin", and a paragraph: "Over the Vernina Pass, down the snowy valley in a small blue car to a grand staircase above the river. A selection of local-style tips for winter weekends, including places and people whose cosy parlours and food are hard to leave." An outline white button reads "Discover more". Right: two overlapping magazine-cover placeholders, slightly rotated, labelled "ISSUE 02 COVER — SUMMIT ROAD" and "ISSUE 01 COVER — LAKE HOUSE", with soft rounded corners. Behind the headline, one word carries a pale-yellow underline stroke.

## Destinations

Eyebrow "DESTINATIONS", serif headline "Alpine Destinations" — here meaning the fictional high-valley towns — with a "Discover more" link. A row of five tall portrait cards, each a photographic placeholder with mono country-or-valley label and serif town name overlaid at the bottom, plus a small "View destination" pill on hover: Sankt Varda (Serin), Bad Serin (Varda), Cortinella (Dolvar), Andervell (Arven), Innbrucken (Rheintal). On mobile the row becomes a swipeable shelf with snap points. Image placeholders darken slightly on hover with a 300ms ease filter transition.

## Newsletter

A centred block on paper with generous padding. Serif headline: "The Kammweg Letter — Straight from the mountains into your inbox". Three short lines with small ridge marks: "Curated stories from the high valleys", "Design-led stays and insider tips", "Sent just when they are worth your time". Below, an email input with an ink underline and a filled ink "Subscribe" button. Submitting a valid-looking address swaps the form for a confirmation line, "Newsletter subscription successful!", and an invalid address shows "Newsletter subscription failed." in grey with the input underlined more heavily. No pop-up, no overlay. A small mono note reads "One letter a month. Unsubscribe any time. hello@kammweg.example".

## Footer

Footer on warm paper with a top hairline, four columns. Column one: wordmark, a two-line description, and "Well known from" followed by three grey placeholder wordmarks. Column two, "Explore": Shop, Stays, Journal, Destinations, Passes. Column three, "Company": About Us, Press, Stockist List, Career, Contact. Column four, "Follow": Instagram, Facebook, Spotify, Newsletter — all linking to .example addresses. A legal row beneath: Privacy Policy, Shipping Info, Returns, Imprint, and "Copyright ©2026, Kammweg Collective". A "Pay secure" line with small grey payment placeholder chips closes the footer. Link hover underlines animate via background-size over 600ms ease, matching the measured underline treatment.

## Cart drawer and overlays

The cart opens as a right-hand white drawer over a dimmed page, sliding in with a transform transition; no measured duration was recorded for the drawer itself, so use the standard 300ms ease and note it as an assumption in code comments only, not in visible copy. Header: "Your cart ( 0 )". Empty state: "Your cart is empty." plus a playful shrug line and a "You might also like" list of three compact product rows with thumbnail placeholders, names, prices and Add buttons. With items: line items with quantity steppers and remove controls, "Subtotal", a note "Tax included and shipping calculated at the checkout", an ink "Go to checkout" button and a "Continue Shopping" text button. Checkout links to a .example address. A jump-menu pill may appear while scrolling long stay sections on mobile, offering quick links to Stays, Shop and Journal; it slides with a 300ms ease transform and its position offset also transitions over 300ms ease.

## §8A Motion Table

Rendered capture evidence takes priority, then measured stylesheet values, then script literals. Unobserved motion is marked not recorded; no duration below is invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Header navigation label | Background colour fill | 300ms | ease | Rendered, repeated |
| Hover | White pill button on cards and hero | Background colour, border colour, colour and shadow change | 300ms | ease | Rendered |
| Hover | Stay and destination image placeholder | Brightness filter change | 300ms | ease | Rendered and stylesheet |
| Scroll | Header bar | Slides away on scroll down, returns on scroll up (transform) | 300ms | ease | Rendered on mobile |
| Scroll | Mobile jump-menu pill | Transform and bottom offset shift | 300ms | ease | Rendered on mobile |
| Hover | Text links with underline | Underline grows via background-size / background-position | 600ms | ease | Stylesheet |
| Hover | Card and button surfaces generally | Transform, opacity, background and border colour transitions | 200–300ms | ease / ease-in-out | Stylesheet |
| Idle | Marquee band (headline ticker, if used) | Continuous horizontal loop | 60000ms | linear, infinite | Stylesheet keyframes |
| Load | Page or section reveal | Not recorded | not recorded | not recorded | Not observed |
| Click | Cart drawer open/close | Slide transform | not recorded | not recorded | Not observed in capture |
| Click | Search overlay open/close | Fade / slide | not recorded | not recorded | Not observed in capture |
| Scroll | Parallax on hero or feature images | Not recorded | not recorded | not recorded | Not observed |

Notes: the dominant measured pattern is a 300ms ease transition on colour, background, filter, transform and shadow. A smaller set of stylesheet rules uses 200ms ease-in-out for transforms and 600ms ease for underline and combined transform/opacity changes. One cubic-bezier curve was measured in the stylesheet, cubic-bezier(.4,0,.2,1), associated with a component library rather than the main theme surfaces, so it is not applied to the core interactions above. Spinner and lazy-image fade artefacts were excluded from the genuine motion counts and are not to be replicated as design features.

## Responsive

Measured breakpoints cluster at 992px and 768px, with smaller adjustments near 640px and 576px and wide-screen rules near 1200px. Behaviour to implement:

- Above 992px: full header navigation, four-across stay grid, three-across collections, five-across destinations, split pass and magazine features, four-column footer.
- Between 768px and 992px: secondary navigation collapses into the More group, stay grid drops to two across, collections stack to two plus one, destinations become a scrollable shelf, hero headline steps down toward 60px.
- At and below 768px: hamburger header with centred wordmark, single-column stays, stacked manifesto and pass feature, product shelf swipes horizontally, story rows keep thumbnail left and text right but shrink, footer columns stack two then one, newsletter form stacks input above button.
- At and below 576px: hero buttons stack full width, statistics row wraps, tag chips may wrap to two lines, cart drawer takes the full width.

Mobile rendering was captured successfully, including the sliding header and jump-menu behaviour, so the mobile layout above is verified in broad structure; exact spacing at intermediate widths is approximated from the measured breakpoints rather than pixel-checked.

## What does not exist

- No real booking engine, availability calendar, price comparison or payment processing; checkout is a placeholder link.
- No user accounts, login, wishlist persistence or reviews system.
- No map, geolocation or directions feature.
- No cookie or consent banner, and no analytics or tracking scripts.
- No autoplaying video, audio or sound of any kind.
- No live chat, pop-up newsletter modal or exit-intent overlay.
- No real photography, logos, or third-party brand marks; placeholders only.
- No dark mode toggle; the single dark band is the magazine feature.

## Build

Build a single-page static site with semantic HTML, one stylesheet and a small script for the header scroll behaviour, mobile menu, search overlay filtering, cart drawer state and newsletter validation. Use CSS custom properties for the seven palette values and the 0.6rem radius. Placeholder media are divs with the pale-stone fill, a dashed hairline inner border, and centred mono labels naming the intended photograph and aspect ratio. Keep all fictional copy from this specification; where copy is not supplied, write in the same calm editorial voice and keep names invented. Ensure focus states are visible with an ink outline offset from the element, buttons are real buttons, the drawer and overlay trap focus while open and close on Escape, and all interactive targets are at least 44px tall on touch layouts.

## Verify

- Header: solidifies on scroll, hides scrolling down, returns scrolling up, each slide about 300ms ease; navigation hover fill matches.
- Hero: headline, paragraph, both buttons and eyebrow legible over the placeholder at desktop and mobile widths; buttons stack on small screens.
- Stays: five fictional cards with tags and View pills; hover brightens the placeholder and fills the pill over 300ms ease.
- Collections, pass feature, shop shelf, stories, magazine band, destinations, newsletter and footer all present in order with the fictional names and prices given.
- Cart: adding a product updates the count, opens the drawer, subtotal formats with comma decimals; empty state shows recommendations.
- Search: overlay opens, fictional suggestions filter as you type, Escape closes.
- Palette audit: only the seven §1 hex values appear in the stylesheet; no additional hues.
- Motion audit: every transition is 200ms, 300ms or 600ms with ease or ease-in-out, except the optional 60000ms linear marquee; nothing else loops.
- No cookie banner, no real brand or place names, no real domains; every external link uses .example.
- Responsive checks at roughly 1200px, 992px, 768px, 576px and 390px widths with no horizontal overflow except intentional shelves.

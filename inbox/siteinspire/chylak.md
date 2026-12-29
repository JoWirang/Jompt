---
title: Velmara Leather Goods Storefront
sourceUrl: https://chylak.com/us/en
siteType: E-commerce
author: tole
tags: e-commerce, leather-goods, editorial, carousel, minimal
---

# Velmara Leather Goods Storefront

## Role
You are a front-end developer recreating a quiet, editorial luxury leather-goods storefront homepage as a single self-contained page. All brand names, people, products, prices and copy below are fictional; use them exactly as given and invent no real-world references.

## Goal
Build a long, image-led shopping homepage for "Velmara", a fictional maker of handbags, shoes and jewellery rooted in regional craft traditions. The page alternates full-bleed editorial imagery, horizontally scrolling product carousels, four-column product grids, short heritage stories and a journal teaser, ending in a dense multi-column footer. The mood is gallery-calm: lots of white space, small type, hairline rules, and photography doing the talking.

## Rules
- No cookie banner, consent popup, newsletter modal or age gate of any kind.
- Every image is a labelled placeholder box (e.g. `[Placeholder: spotted-leather hobo bag on pale studio background]`) with a fixed aspect ratio so layout never shifts; no external image URLs.
- Links use `.example` addresses only (e.g. `https://velmara.example/bags`); contact email `help@velmara.example`.
- Prices are plain text in USD, no cart logic, checkout, search backend or account system — buttons and links are presentational.
- Respect `prefers-reduced-motion`: disable reveal, carousel and promo cycling motion.
- Keep the page usable with keyboard alone: visible focus states, aria-labels on icon buttons and carousel arrows.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum: near-black ink `#111` for text, buttons and the wordmark; white `#fff` page background; light grey `#ccc` hairlines and disabled states; mid grey `#999` secondary text and hover states; warm off-white `#f8f7f4` for editorial panel backgrounds; muted brick red `#bd3b2b` used sparingly for sale/stock accents; pale cream `#f2eee6` for alternating story panels. Everything else is photography colour inside the placeholder boxes.
Type by character, no proprietary names: a high-contrast old-style serif (Caslon-like) for display headings, collection titles and pull-quotes, set large with tight leading and normal case; a clean geometric-humanist sans for navigation, product names, prices and body copy, mostly 12–14px, with small uppercase letter-spaced labels for eyebrows and buttons. Product names sit in the sans at small size; prices directly beneath, same size, ink colour.

## §2 Promo bar and header
A slim top promo bar above the header carries one centred small-sans message such as "Return window extended until Jan 8" with a small close control at the right edge. Below it, a white header row: left, a menu toggle labelled "Menu" with a favourites heart icon; centre, the serif wordmark "VELMARA"; right, account, search and bag icons with text labels on desktop. The header is sticky; on scroll it stays pinned with a hairline bottom border.
The menu opens a full-height off-screen panel from the left listing Bags, Accessories, Shoes, Jewellery, Gift Guide, Heritage, Journal, plus secondary links (New Arrivals, Seasonal Collection, Bestsellers, Founder's Selection, Shop All, By Colour, Our Impact, Charity Projects, Campaigns, About, Store, Press, Help, Contact), a language/currency selector, and social links. Category rows drill into a second pane (e.g. Bags → All Bags, Basket, Bucket, Clutches, Evening, Handbags, Hobo, Saddle, Shell, Shoppers, Shoulder) with a "Back" row at top. Menu links turn mid-grey on hover.

## §3 Hero — gift guide
A full-width hero: one large editorial placeholder photograph filling the viewport width, with a serif heading "Gift Guide" and a single outlined button "See more" overlaid low-left. A visually hidden top-level heading describes the store ("Velmara — handbags, shoes and jewellery") for assistive technology. No slider dots, no autoplay video.

## §4 Seasonal collection carousel
Section heading in serif, e.g. "Autumn/Winter 2026", followed by a two-to-three sentence intro about a spotted-leather print inspired by mountain wildlife photography. Below, a horizontally scrolling carousel of product tiles with left/right arrow buttons at the edges. Each tile: square-ish placeholder image, product name (two lines maximum, some with a quoted finish such as `"spotted"` or `"black eel"`), and price (e.g. USD 575, USD 710, USD 505). Some tiles carry a small stock note, "Only a few left!" or "Waitlist". A second row of the same carousel pattern repeats with more tiles and a centred "See more" outlined button beneath.

## §5 Editorial story modules
Several story modules share one layout: serif heading, short intro paragraph (two to four lines, truncated gracefully), then a carousel or grid mixing product tiles with archival-style placeholder images that carry small captions such as "From the collection of the Regional Ethnographic Museum. Photo: A. Nowak". Themes in order: satin bags with hand beadwork inspired by archival embroidery; amber jewellery from a northern forest region; a founder's note on food history beside braided-motif jewellery; double-warp woven bags made with a named fictional weaver using a generational local technique, preceded by a press pull-quote strip ("This influencer-loved bag brand has a 15,000-person wait list" — attributed to a fictional magazine); bobbin-lace heritage pieces (lace apron, collars, cuffs, handbag with lace overlay); and belts with sculptural buckles. Each module ends with "See more" or "See All" as an outlined button.

## §6 Product grids — jewellery, shoes, bags
Between story modules sit plain category grids with a serif heading and a four-column tile grid on desktop. Jewellery tiles show name, quoted motif and price (USD 320–1,190 range). Shoe tiles add a size row (36–41) under the image, unavailable sizes struck through in light grey. Bag tiles repeat the standard name/price pattern with finishes like `"brown python"` and `"glossy black"`. Tiles have no card border or shadow; the image sits directly on white, name and price left-aligned beneath, generous vertical gaps between rows.

## §7 Journal, about, social and footer
A journal teaser row: three article tiles with placeholder image, serif title ("Searching for Long-Lost Beauty", "The Gold of the Forest Region", "A Sweet Tale of the Past") and a two-line excerpt, under a small "Journal:" eyebrow with a "Read More" link. Then an About block: two short paragraphs on designing elegant, useful handbags from Italian leather, handmade shoes from a small family workshop, limited series hand-stamped with a series number, and an "About the brand" link. A social strip headed "Follow @velmara.bags" shows a row of square placeholder images.
Footer: four-plus columns — Shop (long category list), Brand (Journal, Our Impact, Charity Projects, Campaigns, About, Retailers, Press, Jobs), Support (help@velmara.example, Help, Contact, shipping/returns links), and a language/currency selector — in small sans on white with hairline top border, plus social icons and a legal line.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything else is "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration / easing |
|---|---|---|---|
| Image load / scroll into view | Product and editorial images | Opacity fades 0 → 1 | 400 ms, linear (rendered, both viewports) |
| Scroll into view | Headings, tiles, intro paragraphs, journal tiles | Opacity reveal 0 → 1 | 800 ms, linear (rendered, desktop) |
| Scroll into view | Tiles, headings, buttons (pseudo-element borders) | Transform settle with slight travel | 600 ms, cubic-bezier(0.165, 0.84, 0.44, 1) (rendered) |
| Hover (pointer devices) | Product tile image | Image dims to about 70% opacity; second rollover image fades in where present | 400 ms opacity transition (measured) |
| Hover (pointer devices) | Product tile info overlay | Name/price block fades in and rises to centre | Opacity 400 ms; transform 600 ms cubic-bezier(0.165, 0.84, 0.44, 1) (measured) |
| Hover | Buttons and menu links | Border/background/colour shift to ink or mid-grey | 400 ms, cubic-bezier(0.39, 0.575, 0.565, 1) (rendered on mobile; measured) |
| Carousel arrow / drag | Product carousel track | Slides one group sideways | 400 ms slide speed (script literal) |
| Promo bar, multiple messages | Promo message | Cross-fade cycle between messages, paused on hover/focus | 10 s / 15 s / 20 s / 25 s linear infinite for 2/3/4/5 messages (measured; single-message state shows no cycle) |
| Menu open/close | Off-screen panel | Slide/fade in from left | Not recorded — use 400 ms opacity/transform consistent with above |
| Search/account/bag panels | Header panels | Fade/slide | Not recorded |
| Hero | Hero image/heading | Entrance animation | Not recorded |

## Responsive
Breakpoints cluster around 800–1024 px: at desktop widths (≥1024 px) product grids run four columns, carousels show several tiles with edge arrows, and the header shows text labels beside icons. Below roughly 800 px the header collapses to icons, grids drop to two columns, carousels become swipeable single-and-a-bit tile rows, story modules stack image above text, and the footer columns wrap into two then one. Type scales down modestly; the serif headings remain the largest element in each section. Touch targets stay at least 40 px. The layout must hold at 1440×900 and 390×844 without horizontal page scroll (carousels scroll internally only).

## What does not exist
No cookie/consent banner, no newsletter popup, no live chat, no video hero, no prices with decimals or strikethrough sale pricing, no star ratings or reviews, no filter sidebar on the homepage, no dark mode, and no real brand, person, place or publication names anywhere.

## Build
One HTML file with embedded CSS and a small script for: off-screen menu drill-in panes, carousel arrow scrolling, scroll-into-view reveal (IntersectionObserver adding an in-view class), image fade-in on load, and promo message cycling when more than one message exists. Placeholder boxes are divs with aspect-ratio, warm off-white background and a centred label. Keep total motion to the table above.

## Verify
Check at 1440×900 and 390×844: header sticks, menu drills in and back, every carousel arrows and swipes, tiles reveal on scroll with the stated timings, hover rollover works with a mouse and is inert on touch, no horizontal page scroll, no banner or popup appears, all links are `.example`, and the palette uses only the seven measured hex values.

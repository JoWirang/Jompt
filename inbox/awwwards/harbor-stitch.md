---
title: Harbor Stitch
sourceUrl: https://denimtears.com/
siteType: Fashion & Beauty
author: tole
tags: fashion-store, hero-wordmark, product-grid, flagship-footer, minimal-commerce
---

# Harbor Stitch

## Role

You are a front-end developer building a fashion e-commerce homepage for Harbor Stitch, a fictional clothing label, plus one product detail view shown below the homepage as a second view. The homepage is spare and direct: a single announcement line at the very top, a slim header row, one full-viewport hero photograph panel carrying a huge bold wordmark and a single underlined shop prompt, a four-column product grid of six garments on a white and very pale grey ground, and a footer block that doubles as a flagship-store notice with a large sign-up heading and one black button. The second view shows one product with its price, a row of sizes, a grey size-selection button, two tabs, and a recommendations heading. Build exactly these two views in one page. Add no cart drawer, no checkout, no account area, no search overlay, no lookbook gallery, no journal, no newsletter form fields, and no promotional popups.

## Goal

One self-contained page that feels like a quiet, confident clothing store: white ground, black text, black bars and buttons, pale grey product panels, and colour arriving almost entirely through the hero photograph panel. Type is small, plain, and largely in capitals, except for the hero wordmark, which is enormous, very bold, and wide, stretched across the top third of the photograph. The grid is orderly — product name at the left, price at the right, a small grey colour count beneath — and every product image carries a black quick-add bar across its foot. Nothing moves in the build: every state that was observed only as a hover or scroll change is shown in one settled, readable state, and the motion table records honestly which timings were measured in the underlying stylesheet, which were never observed on this page, and which could not be recorded at all. Load nothing external, embed no real photography or video, and play no audio. Every image is a labelled placeholder box describing the intended picture.

## Rules

- Use only the fictional brand name, store name, product names, prices, addresses, and copy written in this prompt. Invent no further products, prices, or store details.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone — the greens and sky blue of the hero photograph, the beige of benches — is described in words and mixed from those colours at partial opacity, or shown as a labelled placeholder panel.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Rendered timings in §8A govern; where a duration is marked not recorded, keep that element in its final readable state and invent no timing.
- Stylesheet timings that belong to platform components never observed on this page — loaders, spinners, modals, drawers, dropdowns, slide progress, parallax — are recorded in the motion table for completeness and are not built as motion anywhere.
- Respect reduced-motion preferences: the build is already static, so nothing changes; every element is present in its final state at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address, if one is shown, is store@harbor-stitch.example. Header items, footer items, buttons, sizes, and tabs are static, inert text in the build because their destinations and behaviour were not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: park benches and trees with two people standing".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000: primary text, the header text in its scrolled state, black buttons and bars, and the quick-add bar across each product image.
- White #fff: the page ground, the header bar in its scrolled state, the footer ground, text on black bars and buttons, and the hero wordmark over the photograph panel.
- Pale grey #f2f2f2: the very pale grey ground behind the shop grid and the lightest product placeholder panels.
- Mid grey #6e6e6e: small secondary text, including the colour count beneath each product, and the grey size-selection button on the product view.
- Cool grey #9ca3af: muted placeholder tones and secondary panel fills where a cooler grey is needed.
- Warm stone #DCD5D0: warm pale placeholder tones, standing in for beige and stone tones in product and hero panels.
- Deep green #25845c: the green register of the hero photograph panel, standing in for trees and planting, and nothing else in the interface.

Colour beyond these values — blue sky, beige bench slats, skin tones, garment colours — is described in words and mixed from the colours above at partial opacity inside labelled placeholder panels. The interface itself stays white, black, and grey; the hero panel is the one place where green and warm tones gather.

Typography by character only, never by name. Everything is set in a plain, neutral sans-serif. The hero wordmark is very bold, wide, and enormous, set in capitals across the top third of the hero, far larger than anything else on the page. Navigation items, product names, prices, buttons, and footer labels are small plain capitals with calm spacing. The colour count beneath each product is small grey text, quieter than the name and price. The footer sign-up heading is large and bold, second in scale only to the hero wordmark. Corners are square throughout: panels, bars, buttons, and grid cells have no rounding and no shadow. There are no decorative rules or dividers beyond the edges of panels and bars themselves.

## Announcement line

At the very top of the page stands a single announcement line in small capitals, reading in full: "IN-STORE AT MERIDIAN GOODS: 42 HARBOR LANE · NORTHGATE RESIDENCY: NOW OPEN AT THE EXCHANGE · SHOP NOW". The line is built as one static line of text on a white ground with black lettering; its bar colours were not recorded, so that pairing is a build decision. Rendered capture confirms the line moves as a ticker looping in 30000ms linear; build that loop, keeping the text readable. The closing words "SHOP NOW" are static, inert text: their destination was not verified, so they carry no action and no hover change. Nothing else stands in this strip — no close control, no arrows, no rotating messages.

## Header

Beneath the announcement line stands the header row. Its items, in order, are "MENU", "HARBOR STITCH", "SEARCH", "STORIES", "LOOKBOOK", "STORES", and "CART 0", all in small black capitals. The exact grouping was not pinned down, so arrange them as a build decision: "MENU" at the left, the brand name "HARBOR STITCH" at the centre, and "SEARCH", "STORIES", "LOOKBOOK", "STORES", and "CART 0" grouped at the right. On the reference page the header sits transparent with white text over the hero photograph and becomes a solid white bar with black text after scrolling; that change was seen but its timing was not recorded and no stylesheet rule for it was found, and the two states cannot both be the default. The build therefore shows the header in its scrolled state — a solid white bar with black text — at all times, with no transition. The word "STORIES" carries a black underline, shown as a static, visible underline in the build; on the reference page the underline appears on hover, fast, but its duration was not recorded, so no hover-triggered motion is built. Every header item is static, inert text: destinations were not verified, the cart count stays at zero, and nothing opens, expands, or navigates.

## Hero

The hero fills the first viewport edge to edge with one full-bleed photograph panel: park benches, trees, and two people, with green planting, blue sky, and beige benches described in words inside a labelled placeholder reading "Placeholder: park benches and trees with two people standing, green planting and blue sky". Use the deep green and warm stone of the palette, mixed at partial opacity, so the panel reads as a planted outdoor scene without pretending to be a photograph. Across the top third of the panel stands the huge bold wordmark "HARBOR STITCH" in white capitals, stretched wide; its exact colour was not pinned down, so white is used as a build decision, matching the white header text seen over the photograph. At the bottom centre of the hero stands the single word "SHOP", underlined, in white. It is static, inert text — its destination was not verified — with no hover change and no button chrome around it. Nothing else stands in the hero: no headline sentence, no paragraph, no price, no badge, no scroll indicator, and no carousel controls. The hero is present and settled from the moment the page is readable; no load animation was seen and none is built.

## Shop grid

Below the hero, on a white and very pale grey ground, stands the shop grid: four columns, six products, in this order, each with its name at the left and its price at the right in small capitals, and the small grey line "1 Color" beneath:

1. "Embossed Laurel Leather Parka Black" — "$1,450"
2. "Two-Tone Laurel Leather Parka Black" — "$1,050"
3. "Hibiscus Laurel Work Shirt Black" — "$545"
4. "Faux Fur Laurel Puffer Black" — "$920"
5. "Billboard Cap Camo" — "$75"
6. "Scarecrow Hoodie Melange Grey" — "$235"

Each product image is a labelled placeholder panel in pale grey, cool grey, or warm stone, carrying a short label naming the garment, for example "Placeholder: black leather parka with an embossed laurel wreath". Across the bottom of every product image stands a black bar with the white capital words "QUICK ADD". On the reference page that bar appears when a product card is hovered, fast, but its reveal duration was not recorded and no stylesheet rule for the reveal was found, so the bar is built as a static black bar, always visible, with no hover-triggered motion. Whether quick add works was not verified — it was not clicked — so the bar is static, inert text and adds nothing to any cart. The cards themselves do not navigate in the build. The grid keeps generous white space between cards, names and prices stay on one line each where the column allows, and the six products are the whole grid: no further rows, no "view all" control, no filters, no sorting, and no pagination are built.

## Footer and flagship store

Below the grid, on a white ground, stands the footer and flagship-store block, arranged in quiet columns of small black capitals. It carries, in order: the line "© Harbor Stitch 2026"; the store notice "FLAGSHIP STORE / Meridian Goods, 42 Harbor Lane"; the telephone line "(555) 014-2200"; and the hours "Mon-Sat 11am-7pm / Sun 12-6pm". Three footer items follow — "LEGAL", "HELP", and "COMPANY" — as static, inert text, because their destinations were not verified. A large bold heading reads "SIGN UP", and beneath or beside it stands one black button with white capital lettering: "SHOP NEW ARRIVALS". The button is static and inert; its destination was not verified, and no email field, form, or confirmation state is built around the sign-up heading. Nothing else stands in the footer: no social icons, no payment marks, no language selector, no back-to-top control, and no secondary navigation. A final stretch of white space closes the homepage view.

## Product view

Below the homepage, as a clearly separated second view, stands one product detail page for the first grid product. A heading marks it as the second view so the two views are never confused. The product is "Embossed Laurel Leather Parka Black", priced at "$1,450", matching its grid entry. Its image area is built from labelled placeholder panels in pale grey and warm stone, each carrying the prominent visible disclosure "Product image did not render in the browser — could not be verified", because on the reference page the product imagery did not render and could not be checked; the panels therefore describe the garment in words — "Placeholder: black leather parka with an embossed laurel wreath" — without claiming to show it. Beneath the name and price stands the size row "XS S M L XL XXL" as static, inert text, followed by a grey button with white capital lettering reading "SELECT SIZE", also static and inert: no size can be chosen, no state changes, and nothing is added to a cart. Two tabs follow, "Details" and "Shipping & Returns", as static, inert text; no tab body copy was recorded, so no body text is built beneath either tab and switching tabs does nothing. The view closes with the heading "You May Also Like" above four labelled placeholder panels, each carrying the same disclosure, "Product image did not render in the browser — could not be verified"; the names and count of recommended products were not recorded, so four panels stand as a build decision, with no invented product names or prices beneath them.

## §8A Motion Table

Rendered capture at desktop 1440x900 and mobile 390x844 (hover per scroll step, no consent control touched; mobile load timed out but still recorded events) started 173 desktop and 23 mobile animations. The announcement ticker actually loops at 30000ms linear in both viewports, navigation colour eases in 300ms with a 600ms background-size underline sweep, product imagery crossfades in 600ms, and a headline block settles in 650ms. Marketing-popup animations seen in capture are excluded and never built. Platform-component timings never observed on this homepage remain listed as measured stylesheet values and are not built.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Announcement line marquee | Auto | Announcement text | Text translates in a looping ticker | 30000 ms | 0 ms | linear, infinite | ticker | Rendered-confirmed in both viewports — build the loop |
| Navigation colour and underline | Hover | Header navigation items | Colour eases and underline background-size sweeps | 300 ms colour; 600 ms background-size | 0 ms | ease | Colour and background-size transitions | Rendered-confirmed on desktop |
| Product image crossfade | Hover or scroll | Product imagery | Image opacity crossfades | 600 ms | 0 ms | cubic-bezier(.4,0,.2,1) | Opacity transition | Rendered-confirmed in both viewports |
| Headline settle | Load or scroll arrival | Headline block | Transform and opacity settle together | 650 ms | 0 ms | cubic-bezier(.44,.24,.16,1) | Transform and opacity transitions | Rendered-confirmed in both viewports |
| Header colour change | Scroll | Header bar | Transparent with white text over the hero becomes a solid white bar with black text, fast, under about a second | not recorded | not recorded | not recorded | not recorded | Not recorded — no stylesheet rule found; header built in its scrolled state with no transition |
| Navigation underline | Hover | "STORIES" header item | Black underline appears, fast, under half a second | not recorded | not recorded | not recorded | not recorded | Not recorded — no stylesheet rule found; underline built static and visible, no hover motion |
| Quick-add bar reveal | Hover | Product card image | Black "QUICK ADD" bar appears across the bottom of the image, fast, under half a second | not recorded | not recorded | not recorded | not recorded | Not recorded — no reveal rule found; bar built static and always visible, no hover motion |
| Parallax item transform | Scroll | Parallax items inside a parallax view | Transform on scroll | 5000 ms | not recorded | cubic-bezier(.06,.83,.1,1) | not recorded | Measured in stylesheet — no parallax observed on the homepage; not built |
| Slide progress | not recorded | Slide progress bar | Width change, then a progress animation | 500 ms width; 4000 ms progress (default) | not recorded | ease-in-out width; linear animation | progress | Measured in stylesheet — no slideshow observed; not built |
| Dot loader | not recorded | Loader dots | Three dots pulse in sequence | 1000 ms | 0 ms, 100 ms, 200 ms | ease-in-out | dot-loader-dot | Measured in stylesheet — loader not observed; not built |
| Cart add spinner | not recorded | Cart spinner | Rotation while adding to cart | 800 ms | not recorded | linear | cart-add-spin | Measured in stylesheet — spinner not observed; not built |
| Quick-add spinner | not recorded | Quick-add spinner | Rotation while adding | 800 ms | not recorded | linear | spin | Measured in stylesheet — spinner not observed; not built |
| Modal content | not recorded | Modal panel | Opacity change | 500 ms | not recorded | cubic-bezier(.4,0,.2,1) | not recorded | Measured in stylesheet — modal not observed; not built |
| Drawer panel | not recorded | Drawer modal panel | Transform change | 500 ms | not recorded | cubic-bezier(.4,0,.2,1) | not recorded | Measured in stylesheet — drawer not observed; not built |
| Menu drill items | not recorded | Menu drill list items | Opacity and transform change | 500 ms | not recorded | cubic-bezier(.44,.24,.16,1) | not recorded | Measured in stylesheet — drill menu not observed; not built |
| Sidebar drill open | not recorded | Sidebar drill panel | Transform change | 350 ms | not recorded | cubic-bezier(.4,0,.2,1) | not recorded | Measured in stylesheet — drill navigation not observed; not built |
| Drill chevron | Hover | Drill forward and back chevrons | Shifts 2 px sideways | 150 ms | not recorded | not recorded | not recorded | Measured in stylesheet — drill navigation not observed; not built |
| Navigation dropdown | Hover | Dropdown panel | Opacity and visibility change | 300 ms | not recorded | ease | not recorded | Measured in stylesheet — dropdown not observed; not built |
| Search pagination marker | not recorded | Current page marker | Transform change | 160 ms | not recorded | ease | not recorded | Measured in stylesheet — search pagination not observed; not built |
| Mobile subcategory toggle | not recorded | Toggle icon | Transform change | 200 ms | not recorded | ease | not recorded | Measured in stylesheet — toggle not observed; not built |
| Slider thumbnails | not recorded | Thumbnail buttons | Opacity change | 300 ms | not recorded | ease-in-out | not recorded | Measured in stylesheet — thumbnail slider not observed; not built |
| Input label | not recorded | Form input label | Transform, colour, and weight change | not recorded | not recorded | cubic-bezier(.44,.24,.16,1) | not recorded | Not recorded — duration token not pinned down; not built |
| Speed tokens | not recorded | Theme speed tokens | Token values only: medium 300 ms, fast 150 ms, slow 600 ms | 300 ms; 150 ms; 600 ms | not recorded | not recorded | not recorded | Measured tokens only; not built as motion |
| Load appearance | Load | Whole page | No load animation was seen on reload | not recorded | not recorded | not recorded | not recorded | Not recorded — page built fully visible in its final state |

No other motion exists in the build beyond the §8A rendered rows: no carousel, parallax layer, cursor follower, or page-transition effect.

## Responsive

Responsive behaviour was checked in a rendered capture at desktop 1440 by 900 and mobile 390 by 844, which completed in both viewports and recorded the motion in §8A; no breakpoint values were recorded, and no small-screen arrangement was pinned down beyond that capture, so treat the following as build decisions rather than observed facts. On wide screens, keep the four-column grid, the centred brand name in the header, and the hero wordmark stretched across the top third. On narrow screens, let the header items wrap or stack without overlapping, keeping "MENU", the brand name, and "CART 0" readable; let the hero wordmark shrink to fit the width on one or two lines while staying bold and wide, with "SHOP" still underlined at the bottom centre; collapse the shop grid to two columns and then one, keeping each name, price, colour count, and quick-add bar attached to its card without horizontal scrolling; stack the footer columns into one column with the sign-up heading and black button full width; and stack the product view so image panels, name, price, sizes, grey button, tabs, and recommendations read top to bottom. Type stays small at every size except the wordmark and sign-up heading, which scale with the viewport. Hover states have no touch equivalent recorded, so on touch devices the underline and quick-add bars simply remain visible, as they already are in the static build.

## What does not exist

- No marquee motion; the announcement line is one static line of text.
- No header colour transition; the header stands in its scrolled white state at all times.
- No hover-triggered underline or quick-add motion; both are visible static elements.
- No parallax, slideshow, slide progress, modal, drawer, dropdown, loader, spinner, or pagination motion, and none of those components.
- No working cart, checkout, search, account, size selection, tab switching, or sign-up form; every control is static, inert text.
- No product names or prices beneath the recommendation panels, and no tab body copy.
- No real photography, illustration, video, or audio; every image is a labelled placeholder box.
- No banner, popup, badge, chat widget, or consent prompt.
- No rounded corners, shadows, or gradients on panels, bars, or buttons.
- No further products, pages, filters, sorting, or footer columns beyond those specified.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic sans-serif stack and the seven measured colours only. Lay the homepage out top to bottom — announcement line, white header bar with the underlined "STORIES", full-viewport hero placeholder panel with the huge white wordmark and underlined "SHOP", four-column grid of six product cards each with a static black quick-add bar, name left, price right, and grey "1 Color" beneath, then the footer and flagship-store block with the large "SIGN UP" heading and black "SHOP NEW ARRIVALS" button — followed by the product view as a separated second view with its disclosure panels, size row, grey "SELECT SIZE" button, two inert tabs with no body copy, and the "You May Also Like" heading above four disclosure panels. Implement no animation and no transition anywhere; every element is present in its final state immediately, which also satisfies reduced-motion preferences. Keep every control static and inert. All links, if any are used at all, point to in-page anchors or .example addresses.

## Verify

- The announcement line reads in full, stands still, and its closing "SHOP NOW" does nothing.
- The header is a solid white bar with black capitals — "MENU" left, "HARBOR STITCH" centre, "SEARCH", "STORIES", "LOOKBOOK", "STORES", "CART 0" right — and "STORIES" is underlined at rest.
- The hero fills the first viewport with a labelled park placeholder panel, the huge bold white wordmark across the top third, and underlined "SHOP" at the bottom centre.
- The grid shows exactly six products in the specified order with the specified fictional names and prices, each card carrying a labelled placeholder, a static black "QUICK ADD" bar, and a grey "1 Color" line.
- The footer carries the copyright line, flagship-store notice, telephone line, hours, "LEGAL", "HELP", "COMPANY", the large "SIGN UP" heading, and the black "SHOP NEW ARRIVALS" button, all inert.
- The product view shows the parka name and price, disclosure panels, the size row, the grey "SELECT SIZE" button, two tabs with no body copy, and four recommendation disclosure panels under "You May Also Like".
- No animation or transition runs anywhere; scrolling and hovering change nothing.
- Only the seven measured hex values appear in the build, type is a plain sans-serif throughout, and corners are square with no shadows.
- No banner, popup, form, video, audio, external request, or real photograph appears anywhere on the page.
- At 390 px wide the page is a single readable column with no horizontal scrolling, and every element is settled immediately.

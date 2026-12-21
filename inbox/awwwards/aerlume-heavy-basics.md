---
title: Aerlume Heavy Basics
sourceUrl: https://skylrk.com/
siteType: Fashion & Beauty
author: tole
tags: heavyweight-basics, orbit-shop, product-grid, full-screen-product, apparel-store
---

# Aerlume Heavy Basics

## Role

You are a front-end developer building the website of Aerlume, a small apparel store selling heavyweight basics — hoodies, joggers, tees, sweatpants, underwear, and socks — plus two small round speaker-like objects. The build is one self-contained page with three views. The first view is the Orbit view: a single fixed full-screen scene with no page scroll, where product cut-outs float around and in front of a large central disc. The second view is the Grid view, reached by a toggle, showing the same products as tiles in a seven-column grid with names, prices, and sold-out marks. The third view is a single product page for the zip hoodie, shown full-screen with view thumbnails at the left edge, colour dots at the right edge, and a rounded purchase card at the bottom right. No other product has its own page, because no other product page was recorded. There is no conventional stacked homepage, no hero copy, no story section, no newsletter block, and no footer beyond the small view controls.

## Goal

The site should feel like a quiet planetarium for clothing. A pale blue-grey grainy field fills the whole screen, a softer and darker blue-grey disc sits in the centre like a planet, and brightly coloured garments drift around it as cut-out objects with no cards, frames, or shadows described. The only type on the first view is the wide-spaced white wordmark in the top-left corner and a few small controls at the edges, so the products and the disc carry the entire composition. Switching to the grid turns the same field into a plain catalogue: small capital names and prices under each product, sold-out items marked in grey, nothing decorative added. The product page keeps the same pale field and lets one bright-blue zip hoodie fill the screen, with the buying controls reduced to a single pale rounded card. Every product image is a labelled placeholder box in a named colour; no real garment photography, logo artwork, or model imagery is loaded. Motion is narrow and measured only where rendered capture proved it: a menu panel eases in and out, a decorative background-size detail settles quickly, and on small screens the whole app shell's core variable eases slowly when its state changes. The orbit itself still rests in one fixed arrangement, because its slow rotation was observed but never timed.

## Rules

- Use only the fictional brand name, product names, colour names, prices, and copy written in this prompt. Invent no further products, prices, sizes, or descriptions; ten of the twenty-two grid products were not recorded and stay unbuilt.
- No measured hex values exist for this design, so the palette is described in words only. Do not add any hex value anywhere, including shadows, gradients, borders, and placeholder fills; mix every colour from the named colour words in the palette section.
- Motion must follow the motion table exactly. Rendered capture measured only the menu panel, decorative background-size, menu drop-surface, and small-screen core-variable transitions listed there, with the exact millisecond durations and easings given; build those and nothing else. The orbit rests in one fixed arrangement, view switches apply instantly, and every other control is settled in its final readable state. Where the table says not recorded, invent no timing.
- The Orbit view opens first on every load. "Grid" switches to the grid, "Orbit" switches back, choosing the zip hoodie opens the product view, and "CLOSE" returns to the Orbit view. The pill-shaped control at the top right opens and closes the menu panel with the measured timing in the motion table; inside the panel, in this exact order, sit a "Close" pill and the inert labels "New in", "Sound" with two smaller sub-labels "Room speakers" and "In-ear buds", "Extras" with two smaller sub-labels "Chargers" and "Cables", "Tops", "Bottoms", "Policies", "Returns", "Wallpapers", "Contact", "Newsletter", "Sound signup", "Find a store", and "Account", followed by a "Country/region" selector label and an "Update" button, and finally "Bag 0" — every one of them, including "Update", is a static label with no destination and submits nothing. Every other control — the bag icon, the globe icon, the grid-dots icon, the colour dots, the size selector, "INFO", "MORE LIKE THIS +", and "BAG" — is a static, inert label, because its behaviour was not recorded.
- The "ADD TO BAG" button is built disabled and inert, exactly as recorded before a size is chosen; choosing a size is not built, so it never enables.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: bright-blue zip hoodie cut-out, front view, no model".
- Keep both product counts exactly as written: the footer controls say "18 PRODUCTS" and the grid heading says "22 PRODUCTS". The discrepancy is deliberate and is not reconciled.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No hex values were measured for this design, so this section is words only and the build introduces no hex value at all. The colours, in their recorded roles:

- Pale blue-grey, slightly grainy: the background field of the Orbit view, the Grid view, and the product view, and the ground behind every grid tile.
- A darker, softer blue-grey: the large central disc in the Orbit view, read as a flat soft circle rather than a shaded sphere.
- Bright blue: one of the product colours, and the colour of the full-screen zip hoodie on the product view.
- Magenta-pink: one of the product colours, seen on a hoodie in the orbit.
- Mint green: one of the product colours, and one of the colour dots on the product view.
- Black: one of the product colours.
- Off-white: one of the product colours, the pale purchase card on the product view, and one of the colour dots.
- Grey: one of the product colours, the "SOLD OUT" marks under prices in the grid, and, in a darker shade, the disabled "ADD TO BAG" button.
- White: the wordmark text in the top-left corner.

Which colour belongs to which product was not recorded, apart from the bright-blue zip hoodie on the product view and the magenta hoodie noticed in the orbit. Distribute the six product colours — bright blue, magenta-pink, mint green, black, off-white, and grey — across the twelve placeholder boxes as a disclosed stand-in, and claim no specific colour for any specific product beyond those two. The overall impression is a cool, pale, slightly textured void with saturated garments floating in it and almost no interface chrome.

Typography by character only, never by name. Two voices carry everything. The first is a wide-spaced, futuristic, rounded sans used for the wordmark "AERLUME" in capitals, letterspaced far apart so the name reads as a piece of equipment labelling. The second is a small, plain, capitalised sans for product names, prices, counts, toggles, and the purchase card, always small and quiet against the garments. Nothing is set in a serif or a monospace face, and there is no paragraph text anywhere on the site: the longest strings are product names and control labels.

## Orbit view — wordmark and corner controls

The Orbit view is one fixed full-screen scene with no page scroll; scrolling was tested and did nothing. In the top-left corner sits the wordmark "AERLUME" in white, wide-spaced capitals, with no symbol or mark beside it. In the top-right corner sit two controls side by side: a plain pill-shaped menu control and a bag icon, both small and quiet against the pale field, built as simple line shapes with no lettering. In the bottom-left corner sit two more small icons: a globe icon and a grid-dots icon. Choosing the pill-shaped control opens and closes the menu panel near the top of the screen, easing with the exact measured timing in the motion table over its drop surface. The panel is a quiet pale surface whose contents stand in this exact order: first a small pill labelled "Close", then a single column of menu labels — "New in", "Sound" with two smaller sub-labels "Room speakers" and "In-ear buds", "Extras" with two smaller sub-labels "Chargers" and "Cables", "Tops", "Bottoms", "Policies", "Returns", "Wallpapers", "Contact", "Newsletter", "Sound signup", "Find a store", and "Account", followed by a "Country/region" selector label and an "Update" button, and finally "Bag 0". The two sub-labels under "Sound" and the two under "Extras" sit smaller and indented beneath their parent label; every other label stands at one size in one column. The "Country/region" row is a selector label only, with no option list built, and the "Update" button beside it is inert and submits nothing. Every label in the panel, "Close" included as a label, carries no destination: choosing any of them does nothing beyond the panel opening and closing from the corner control. Build no search field and no announcement bar in or behind the panel. The bag, globe, and grid-dots controls have no recorded behaviour and stay inert display shapes. The corners are the whole chrome of the first view, and the centre of the screen belongs entirely to the disc and the products.

## Orbit view — central disc and floating products

In the centre of the pale blue-grey grainy field sits one large, soft, darker blue-grey disc, big enough to dominate the middle of the screen. Around it and in front of it float product cut-outs — hoodies, joggers, tees, sweatpants, underwear, socks, and two small round speaker-like objects — each built as a labelled placeholder box in one of the six product colours, with no card, frame, price, or name label attached in this view. Twelve products were recorded by name, and each is built once in a fixed arrangement around the disc:

1. "ULTRAWEIGHT ZIP HOODIE"
2. "ULTRAWEIGHT JOGGER"
3. "ORBA"
4. "PULP"
5. "ULTRAWEIGHT HOODIE"
6. "2-PACK TRUNK BRIEF"
7. "2-PACK CREW SOCKS"
8. "ULTRAWEIGHT CREW"
9. "ULTRAWEIGHT SWEATPANT"
10. "ULTRAWEIGHT TEE"
11. "LONG-SLEEVE TEE"
12. "ULTRAWEIGHT TRUNK BRIEF"

On the recorded site the arrangement rotated slowly and continuously on its own, products growing slightly and sharpening as they came to the front and shrinking and softening as they passed behind the disc, with a full loop appearing to take well over a minute; several items also repeated around the orbit. None of that timing or those repeat positions was measured, so the build shows one fixed arrangement with each named product once and no rotation at all. Hovering a product in this view could not be verified — the target keeps moving, and hovering the magenta hoodie produced no visible label or change — so the floating products have no hover behaviour. Only the zip hoodie does anything when chosen: it opens the product view. The other eleven are inert objects in this view.

## Orbit view — footer controls

Along the bottom of the page sit the view controls, built as labelled text: "18 PRODUCTS" together with two toggles, "Orbit" and "Grid". These controls were present in the page but were not visibly rendered in any recorded screenshot, so their exact on-screen placement and styling were not verified; build them as small plain capital text along the bottom edge, quiet against the pale field, with the active view's toggle readable as the current one. Choosing "Grid" switches to the Grid view and choosing "Orbit" switches back; the switch appeared instant and no transition timing was measured, so the views simply replace each other. The count in these controls reads "18 PRODUCTS" even though the grid heading reads "22 PRODUCTS"; keep both numbers exactly as written and do not reconcile them. On the recorded site the chosen view survived a reload, but that persistence is not built: the page always opens in the Orbit view.

## Grid view — heading and product tiles

Choosing "Grid" replaces the orbit with a plain catalogue on the same pale blue-grey field. At the top of the view sits the heading "22 PRODUCTS" in small plain capitals. Below it, the products sit in a seven-column grid, recorded as seven columns by three rows, each tile showing the product image on the pale ground with the name in small capitals beneath it and the price below the name. Only twelve of the twenty-two products were recorded by name and price, so the grid shows exactly these twelve tiles, in this order, and the remaining ten stay unbuilt rather than invented:

1. "ULTRAWEIGHT ZIP HOODIE" — $265.00
2. "ULTRAWEIGHT JOGGER" — $195.00
3. "ORBA" — $285.00
4. "PULP" — $85.00
5. "ULTRAWEIGHT HOODIE" — $235.00
6. "2-PACK TRUNK BRIEF" — $85.00
7. "2-PACK CREW SOCKS" — $45.00
8. "ULTRAWEIGHT CREW" — $185.00
9. "ULTRAWEIGHT SWEATPANT" — $185.00
10. "ULTRAWEIGHT TEE" — $140.00
11. "LONG-SLEEVE TEE" — $130.00
12. "ULTRAWEIGHT TRUNK BRIEF" — $65.00

Eight of the twelve carry a "SOLD OUT" mark in grey under the price: "ORBA", "PULP", "ULTRAWEIGHT HOODIE", "2-PACK TRUNK BRIEF", "ULTRAWEIGHT CREW", "ULTRAWEIGHT SWEATPANT", "ULTRAWEIGHT TEE", and "LONG-SLEEVE TEE". The other four — the zip hoodie, the jogger, the crew socks, and the single trunk brief — show no sold-out mark. Each tile image is a labelled placeholder box in one of the six product colours, distributed as the same disclosed stand-in as the orbit. Hovering a grid product was tested twice and produced no visible change to the image, name, or price, so the tiles are completely static. The footer controls — "18 PRODUCTS" with "Orbit" and "Grid" — remain along the bottom in this view, and choosing "Orbit" returns to the floating arrangement instantly.

## Product view — full-screen garment and top controls

Choosing the zip hoodie, from the orbit or the grid, opens the product view: one bright-blue zip hoodie shown full-screen on the same pale blue-grey grainy field, built as a large labelled placeholder box reading "Placeholder: bright-blue zip hoodie, full-screen front view, no model". The garment dominates the screen and there is no headline, description, or story copy anywhere in this view. In the top-right corner sit two controls in small plain capitals: "CLOSE" with an X beside it, and "BAG". Choosing "CLOSE" returns to the Orbit view; "BAG" is an inert label, because what it opens was not recorded. There is no wordmark requirement recorded for this view beyond the corner controls, no breadcrumb, and no back link other than "CLOSE".

## Product view — view thumbnails and colour dots

Down the left edge of the product view sit three small view thumbnails, stacked vertically, each a tiny labelled placeholder box suggesting another angle of the same bright-blue zip hoodie. What choosing a thumbnail does was not recorded, so the three thumbnails are inert display boxes and the main garment never changes. Down the right edge sit four colour dots in a vertical row: bright blue, labelled "TIDE" and shown as the selected colour; mint green; magenta-pink; and off-white. Only the selected colour carries a name label; the other three dots are unlabelled colour circles. Choosing a colour dot was not observed, so the dots are inert and the garment stays bright blue. No size chart, fabric note, or care information appears beside either edge.

## Product view — purchase card and more-like-this

At the bottom right of the product view sits one rounded pale card holding the whole purchase block in small plain capitals. Its first line reads "ULTRAWEIGHT ZIP HOODIE $265.00". Below that sits a size selector labelled "SIZE / CHOOSE A SIZE", built as an inert label because opening it was not observed; no size options are shown. Below that sits a plain "INFO" label, also inert, with no panel behind it. At the bottom of the card sits a dark grey button reading "ADD TO BAG", built disabled and inert, exactly as recorded before a size is chosen; since choosing a size is not built, the button never becomes active and nothing can be added to a bag. Near the bottom centre-right, outside the card, sits the label "MORE LIKE THIS +" in small capitals; what it expands was not recorded, so it is an inert label and no related products appear. There is no quantity selector, no shipping note, no returns line, and no second card.

## §8A Motion Table

Rendered capture completed at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with no capture errors and no consent control clicked. Counting the started animation events in the capture record gives 3 started events on desktop and 10 started events on mobile. Desktop measured a menu panel easing its transform over 250 ms with ease and its opacity over 200 ms with ease, plus a decorative pseudo-element background-size transition over 200 ms with ease. Mobile measured the whole app shell's core variable transitioning over 900 ms with ease, started seven times during the pass, a menu drop surface easing its background colour over 250 ms with ease, the same decorative background-size transition over 200 ms with ease, and the menu panel easing its transform over 340 ms with cubic-bezier(0.2, 0.8, 0.2, 1). Every measured delay was 0 ms and no keyframe rule was recorded for any of these, because they are transitions rather than keyframed animations. Build exactly those transitions, with those values, and no others. The headline from earlier observation is otherwise unchanged: the slow continuous orbit rotation remains observed but unmeasured, so the orbit still rests in one fixed arrangement; the orbit-to-grid switch remains instant with no timed transition; grid hover remains tested with no visible change; orbit hover remains unverified; and every duration, delay, and easing not listed as measured below stays not recorded. The starting and ending transform values of the menu panel were not recorded, so the panel settles from a slight offset into its final readable position as a disclosed stand-in, claiming no exact distance.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Menu panel opening and closing, desktop | Click | Menu panel | The panel eases its transform into place while its opacity settles | Transform 250 ms; opacity 200 ms | 0 ms | ease | Not recorded | Rendered and measured on desktop — build exactly |
| Menu panel opening and closing, mobile | Click | Menu panel | The panel eases its transform into place; no separate opacity start was recorded on mobile | Transform 340 ms | 0 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Not recorded | Rendered and measured on mobile — build exactly |
| Menu drop surface colour | Click | Menu drop surface behind the panel | The drop surface eases its background colour as the menu opens | 250 ms | 0 ms | ease | Not recorded | Rendered and measured on mobile — build exactly |
| Decorative background-size detail | Hover or click during capture | Decorative pseudo-element on an interactive label | The background size of the decorative detail settles, as an underline-style detail would | 200 ms | 0 ms | ease | Not recorded | Rendered and measured on desktop and mobile — build exactly; which label carries it was not recorded |
| App shell core variable, mobile | State change during capture | Whole app shell | The shell's core variable eases to its new value; the transition started seven times during the mobile pass, so build one transition definition, not seven separate animations | 900 ms | 0 ms | ease | Not recorded | Rendered and measured on mobile — build exactly |
| Orbit continuous rotation | Automatic | Floating products around the central disc | Products rotate slowly around the disc, growing slightly and sharpening at the front, shrinking and softening behind it; a full loop appeared to take well over a minute | Not recorded | Not recorded | Not recorded | Not recorded | Observed in earlier observation; no timing was captured, so still unmeasured — build one fixed arrangement with no rotation |
| Scroll in Orbit view | Scroll | The whole page | No effect; scrolling did nothing | Not recorded | Not recorded | Not recorded | Not recorded | Observed — build a fixed full-screen view with no page scroll |
| Orbit product hover | Hover | A floating product | Intended effect could not be verified; hovering the magenta hoodie produced no visible label or change | Not recorded | Not recorded | Not recorded | Not recorded | Not verified — floating products stay inert, apart from the zip hoodie opening the product view |
| Grid product hover | Hover | A grid tile | No visible change to image, name, or price across two tests | Not recorded | Not recorded | Not recorded | Not recorded | Observed — tiles stay completely static |
| Orbit to Grid switch | Click | The product arrangement | The circle is replaced by the seven-column grid; the switch appeared instant | Not recorded | Not recorded | Not recorded | Not recorded | Observed — views replace each other with no transition |
| View persistence on reload | Reload | The chosen view | The grid view survived a reload on the recorded site | Not recorded | Not recorded | Not recorded | Not recorded | Observed behaviour; not built — the page always opens in the Orbit view |
| Footer controls rendering | Not recorded | "18 PRODUCTS" with "Orbit" and "Grid" | Present in the page but not visibly rendered in any recorded screenshot | Not recorded | Not recorded | Not recorded | Not recorded | Not verified — built as small labelled text along the bottom edge |
| Product view entrance | Click | The full-screen zip hoodie view | How the product view arrives was not recorded | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — the view simply replaces the previous one |
| Colour dot and thumbnail change | Click | Colour dots and view thumbnails | What choosing either does was not recorded | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — both stay inert and the garment never changes |
| Size selector and info | Click | "SIZE / CHOOSE A SIZE" and "INFO" | Opening either was not observed; "ADD TO BAG" stayed disabled before a size was chosen | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — both stay inert labels and the button stays disabled |

No other motion exists in the build: no orbit rotation, no fade-in beyond the measured menu panel opacity, no scroll reveal, no carousel, no marquee, no counter, and no page transition. The measured transitions are small and functional — a menu settling, a decorative detail resizing, a core variable easing on small screens — while the one slow rotation that was seen was never timed and stays unbuilt.

## Responsive

Responsive layout was not verified in the earlier observation, which covered one desktop viewport only. Rendered capture later completed at both 1440 by 900 and 390 by 844 and measured the small-screen menu and core-variable timings in the motion table, but it recorded no small-screen layout facts beyond the fixed full-screen height, so the arrangement below remains a build decision rather than a recorded fact. Keep the Orbit view one fixed full screen at every width with no page scroll: the wordmark stays top-left, the plus and bag controls stay top-right, the globe and grid-dots icons stay bottom-left, and the footer controls stay along the bottom edge. Shrink the central disc to fit the narrower field and pull the twelve floating placeholder boxes in around it, smaller and closer to the disc, keeping every product visible without overlap hiding the wordmark or the corner controls. In the Grid view, reduce the seven columns to two columns on narrow screens, keeping the heading, the tile order, the names, the prices, and the eight grey "SOLD OUT" marks exactly as written; the grid may scroll vertically on small screens if twelve tiles cannot fit one screen, while the Orbit view never scrolls. On the product view, keep the bright-blue garment full-screen, the three thumbnails down the left edge, the four colour dots down the right edge, and let the purchase card stretch across the bottom with the same four lines in the same order; "MORE LIKE THIS +" stays above or beside the card, and "CLOSE" and "BAG" stay top-right. Nothing scrolls horizontally at any width. The measured menu panel timing differs by width exactly as the motion table lists — transform 250 ms with ease and opacity 200 ms with ease on desktop, transform 340 ms with cubic-bezier(0.2, 0.8, 0.2, 1) on mobile, with the mobile drop-surface background colour at 250 ms with ease and the app shell core variable at 900 ms with ease — and nothing else moves at any width.

## What does not exist

- No continuous orbit rotation; it was observed but never timed, so the orbit rests in one fixed arrangement.
- No repeated products around the orbit; each of the twelve named products appears once, because the repeat positions were not recorded.
- No scroll effect in the Orbit view and no page scroll there at any width.
- No hover behaviour on floating products or grid tiles; grid hover was tested with no visible change and orbit hover could not be verified.
- No transition between the Orbit and Grid views, and no entrance motion for the product view; the only transitions are the measured menu panel, drop-surface, decorative background-size, and mobile core-variable ones in the motion table.
- No view persistence on reload; the page always opens in the Orbit view.
- No ten further grid products; only twelve of the twenty-two were recorded and the rest stay unbuilt.
- No product pages for any product other than the zip hoodie.
- No working size selector, size options, info panel, colour change, thumbnail change, related-products expansion, bag, search, or account page; the menu panel holds only the listed inert labels in order — "Close", the category and support labels with their four sub-labels, the "Country/region" selector label, the inert "Update" button, and "Bag 0" — with no destinations, no selector options, and nothing submitted, and every other unrecorded control is an inert label.
- No enabled "ADD TO BAG" button; it stays disabled and inert.
- No headline, description, story, newsletter, or paragraph copy anywhere; product names and control labels are the only text.
- No reconciled product count; "18 PRODUCTS" and "22 PRODUCTS" both stay exactly as written.
- No real garment photography, model imagery, or logo artwork; every product is a labelled placeholder box in a named colour.
- No measured hex values and no named typefaces; colour and type are described in words only.
- No banner, popup, badge, chat widget, or consent prompt.
- No audio and no video.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic wide-spaced rounded sans stack in capitals for the "AERLUME" wordmark and a generic plain sans stack in small capitals for names, prices, counts, toggles, and the purchase card; use no hex values at all, mixing the pale blue-grey grainy field, the darker blue-grey disc, white wordmark text, grey sold-out marks, the dark grey disabled button, the off-white card, and the six product colours — bright blue, magenta-pink, mint green, black, off-white, and grey — from colour words only. Lay out three views. The Orbit view opens first: one fixed full screen with no page scroll, "AERLUME" top-left, a pill-shaped menu control and bag icon top-right, with the menu panel opening and closing from that control at the measured timing and holding, in order, the "Close" pill, the category and support labels with the "Sound" and "Extras" sub-labels indented beneath their parents, the "Country/region" selector label with its inert "Update" button, and "Bag 0", every label inert, a globe icon and grid-dots icon bottom-left, the large soft darker blue-grey disc in the centre, the twelve named products once each as labelled placeholder boxes floating around and in front of the disc in a fixed arrangement with no rotation and no hover behaviour, and the footer controls "18 PRODUCTS" with "Orbit" and "Grid" as small labelled text along the bottom; only the zip hoodie opens the product view and only the toggles switch views, instantly. The Grid view shows "22 PRODUCTS" above twelve tiles in seven columns in the recorded order, each tile a labelled placeholder box with the name in small capitals, the price beneath, and a grey "SOLD OUT" mark under the price on exactly the eight recorded items, tiles completely static, footer controls unchanged. The product view shows the bright-blue zip hoodie placeholder full-screen, "CLOSE" with an X and "BAG" top-right, three inert view thumbnails down the left edge, four colour dots down the right edge with bright blue labelled "TIDE" as selected beside mint green, magenta-pink, and off-white, the rounded pale purchase card at the bottom right reading "ULTRAWEIGHT ZIP HOODIE $265.00", "SIZE / CHOOSE A SIZE", "INFO", and a dark grey disabled "ADD TO BAG" button, and the inert "MORE LIKE THIS +" label near the bottom centre-right; "CLOSE" returns to the Orbit view. Nothing else moves anywhere: no rotation, scroll reveal, or view transition at any width, only the measured menu panel, drop-surface, decorative background-size, and mobile core-variable transitions from the motion table. Under reduced-motion preferences those transitions are removed and the menu panel simply appears and disappears in its final readable state.

## Verify

- The page opens in the Orbit view: one fixed full screen, no page scroll, "AERLUME" top-left, pill-shaped menu control and bag icon top-right, globe and grid-dots icons bottom-left, the darker blue-grey disc centred, and the twelve named products once each around it, completely still. Choosing the menu control opens the plain menu panel with transform 250 ms ease and opacity 200 ms ease on desktop, and transform 340 ms cubic-bezier(0.2, 0.8, 0.2, 1) on mobile, its labels inert.
- "Grid" instantly replaces the orbit with "22 PRODUCTS" and twelve tiles in seven columns in the recorded order, with the recorded prices and grey "SOLD OUT" marks on exactly eight tiles; "Orbit" instantly returns; the footer controls read "18 PRODUCTS" in both views and the two counts are never reconciled.
- Choosing the zip hoodie opens the product view: bright-blue garment full-screen, three thumbnails at the left edge, four colour dots at the right edge with "TIDE" selected, the pale purchase card with price, size label, "INFO", and a disabled dark grey "ADD TO BAG", "MORE LIKE THIS +" near the bottom, and "CLOSE" returning to the Orbit view.
- The menu panel opens and closes from the pill-shaped control at the measured timing and shows its labels in exact order — "Close", "New in", "Sound" over "Room speakers" and "In-ear buds", "Extras" over "Chargers" and "Cables", "Tops", "Bottoms", "Policies", "Returns", "Wallpapers", "Contact", "Newsletter", "Sound signup", "Find a store", "Account", the "Country/region" selector label with the inert "Update" button, and "Bag 0" — and every other unrecorded control — bag, globe, grid-dots, colour dots, thumbnails, size selector, "INFO", "MORE LIKE THIS +", "BAG", the other eleven products, and all grid tiles on hover — does nothing.
- Reloading always lands on the Orbit view, whatever view was showing before.
- No hex value, named typeface, real photograph, logo artwork, banner, popup, or consent prompt appears anywhere; every product is a labelled placeholder box in a named colour.
- At 390 px wide the Orbit view stays one fixed full screen with a smaller disc and all twelve products visible, the grid drops to two columns with order, prices, and sold-out marks unchanged, the product card stretches across the bottom with its four lines in order, nothing scrolls horizontally, and only the measured menu, drop-surface, decorative background-size, and core-variable transitions move.

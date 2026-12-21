---
title: Saba
sourceUrl: https://thedola.com/
siteType: E-commerce
author: tole
tags: fashion-store, giant-wordmark, product-grid, editorial, orange-red
---

# Saba

## Role

You are a front-end developer building a one-page online shop and creative-agency showcase for Saba, a fictional store for contemporary coastal lifestyle goods: small-run apparel, records, books, magazines, skateboard decks, beauty goods, and objects, presented with the confidence of a printed poster. The page is loud and spare at the same time. A giant lowercase wordmark dominates the top, a photographic hero feature carries a short heading and a shop button, a long product grid lists fourteen goods with names, prices, and sizes, an editorial strip pairs a photograph with a caption and a city clock line, an about blurb introduces the platform beside a row of category links, and a plain footer closes the page with navigation links and a newsletter entry. Below the shop sections, an about block on a bright yellow field tells the founders' story in one large bold paragraph, in two language versions. Everything named on the page is invented for this build: the shop, the products, the photographer, the people in the captions, the founders, the city, and every line of copy. Add nothing beyond this specification: no checkout flow, no account area, no search results page, no blog, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a bold shop window pasted onto a warm cream wall: vivid orange-red, black, warm beige, and cream fields, bright yellow reserved for the about block, and white text laid over photographs. The wordmark and headings are enormous, condensed, bold, and lowercase; labels and navigation are small and uppercase; product names and prices sit in a regular, quiet sans-serif so the merchandise photography does the shouting. Motion is a short, measured entrance choreography and then stillness: the giant wordmark slides into place over 1000 ms, the header actions fade in over 200 ms after a 600 ms delay, and the page sections fade in over 600 ms after a 1300 ms delay, all confirmed in rendered capture. Photographs fade in over 150 ms as they load, and portrait image wrappers carry a 500 ms transform transition on hover. Nothing loops, nothing autoplays, and no other timing is invented. All photography is labelled placeholder boxes, nothing external is loaded, no audio plays, and no real brand, person, product, or place is referenced anywhere.

## Rules

- Use only the fictional shop name, products, people, city, and copy written in this prompt. Never substitute a real store, label, publication, photographer, or person.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Warm beige and any other tone not in that list are described in words only and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the menu opening, the currency switch, the cart, the language toggle, or the city clock.
- Respect reduced-motion preferences: when reduced motion is requested, the wordmark, header actions, sections, and photographs rest in their final states immediately, and the portrait hover transform is removed.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@saba.example and the newsletter link points to news@saba.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: portrait photograph of a striped rugby polo on a model".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- The newsletter entry in the footer is a plain link or static text, never an inline form. There is no form anywhere on the page, and no working checkout, search, or account control.
- The menu pill, currency control, cart count, category links, and shop button are inert labelled controls; they do not open panels, switch prices, or navigate anywhere real.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Vivid orange-red #d64f29: the signature field colour — the brief intro ground, accent panels, price and label highlights, and the shop button.
- Bright yellow #f9dd4b: the about block's full-bleed field, and small highlight stickers in the shop sections.
- Warm cream #fefefa: the main page ground and the text colour laid over photographs and orange-red fields.
- Soft black #121212: headings, body text, product names, prices, and rules on light ground.
- Pale grey #dedede: hairline dividers between product tiles and quiet placeholder fields.
- White #ffffff: product tile grounds and text over the darkest photographic placeholders.

Warm beige, used for secondary panels and the editorial strip ground, is not carried by a measured hex value in this list: render it by mixing vivid orange-red and bright yellow at low opacity over warm cream, described in words, and never introduce a beige hex value. Shadows, where used at all, are flat and minimal; the design relies on flat colour fields, hairline rules, and photographic placeholders rather than elevation. Corners are square or nearly square throughout; the one rounded element is the menu pill in the header.

Typography by character only, never by name. The wordmark and headings use an enormous condensed bold lowercase sans-serif, tight-leaded and poster-scaled, so a four-letter wordmark can span most of the viewport width. Labels, navigation, category links, and buttons use a small uppercase sans-serif with generous letter spacing. Product names, prices, sizes, captions, and body copy use a regular neutral sans-serif at a modest reading size. The about paragraph is set large and bold, filling its yellow field like a manifesto. Nothing is set in a serif face anywhere, and no handwriting face appears.

## Header and wordmark

The header is built around the giant lowercase wordmark "saba", set in the condensed bold face at poster scale so it dominates the first screen, anchored toward the bottom centre of the opening view before settling into the header. On load it enters with a transform transition of 1000 ms using a strong ease-out curve, cubic-bezier(0.19, 1, 0.22, 1), confirmed in rendered capture: the sampled wordmark travelled from a raised offset of roughly one hundred pixels to its resting position. Around it, the header actions fade in with an opacity transition of 200 ms, ease, after a 600 ms delay, also confirmed in rendered capture, rising from fully transparent to fully opaque. The actions are: a "MENU" pill, a currency control reading "EUR / USD", and a cart link showing a count of "0". Hovering the menu pill and the cart produced no visible change in observation, repeated twice each, so keep both visually still on hover and build no hover styling for them. The menu pill, currency control, and cart are inert: no panel opens, no prices convert, and no cart drawer appears. At the captured mobile size the giant desktop wordmark treatment was not present in the rendered motion — no wordmark entrance was recorded there — so the mobile header keeps a smaller wordmark and the same inert actions without inventing an entrance timing for them.

## Hero feature

Below the header, the hero feature presents a large photographic placeholder under the short heading "Our Bay", set in the condensed bold lowercase style, with a photographer credit line reading "BY NIA KESTREL" in small uppercase and a solid orange-red button reading "SHOP NOW" in uppercase cream text. The photograph is a labelled placeholder, for example "Placeholder: wide photograph of friends in bright jerseys outside a corner shop at golden hour", with white heading text laid over or directly above it. The button is inert. The hero section is one of the page sections that fade in on load: opacity over 600 ms with the same strong ease-out curve, cubic-bezier(0.19, 1, 0.22, 1), after a 1300 ms delay, confirmed in rendered capture across the slider, editorial, products, media, collection, text, and split sections. Before that fade completes the sections rest transparent; after it they rest fully opaque and still. No headline word-stagger, parallax, or scroll-triggered reveal was recorded, so none is built: scrolling simply moves the page.

## Product grid

The product grid lists fourteen fictional goods in a regular multi-column grid divided by pale grey hairlines, each tile carrying a portrait photographic placeholder, a product name in the regular sans-serif, a price, and size options where the item is apparel. The fourteen products, in order, are: "Harbour Rugby Polo" at 159 EUR; "The Meridian Brothers — Night Market LP" marked "Sold out" with no price shown; "Kora Bay Home Jersey" at 130 EUR in sizes S, XL, XXL; "Kora Bay Away Jersey" at 130 EUR in sizes M, L, XL; "Concrete Poetry: A Coastal Modernism Reader" at 48 EUR; "Saba Quarterly, Issue 07" at 16 EUR; "Long-Sleeve Signal Tee" at 60 EUR; "Short-Sleeve Signal Tee, Cream" at 40 EUR; "Short-Sleeve Signal Tee, Orange" at 40 EUR; "Deck — Palm Court Graphic" at 70 EUR; "Deck — Night Ferry Graphic" at 70 EUR; "Short-Sleeve Signal Tee, Black" at 40 EUR; "Field Notes from the Ferry Terminal" at 55 EUR; and "Sunday League Soccer Jersey" at 89 EUR. Each tile's photograph is a labelled placeholder naming the item, for example "Placeholder: portrait photograph of a skateboard deck leaning on a tiled wall". Photographs fade in as they load with an opacity transition of 150 ms, ease, confirmed repeatedly in rendered capture at both captured sizes — thirty-five such fades on desktop and thirty-five on mobile — so placeholder panels may fade from transparent to opaque over exactly 150 ms when they first appear. Portrait image wrappers carry a transform transition of 500 ms, ease, confirmed repeatedly in rendered capture during the hover pass at both sizes; apply it to a very gentle scale of the image inside its frame on hover, so slight it reads as a breath rather than a zoom, and remove it under reduced motion. Shorter 250 ms transform transitions on the same wrappers were also recorded during the hover pass; treat them as the same hover behaviour settling, and build only the single 500 ms hover transition rather than inventing a second effect. No second-image swap, quick-add button, or price change on hover was confirmed, so tiles show one image each and nothing else changes.

## Editorial strip

An editorial strip interrupts the grid with a wide photographic placeholder, a caption naming three fictional people from a community football project — for example "Mina, Theo, and June after the Sunday final" — and a city clock line reading "Kora Bay, 11:34 am" in the regular sans-serif, beside a "New in" link in small uppercase. The photograph is a labelled placeholder, for example "Placeholder: wide photograph of three friends in mismatched jerseys laughing on a concrete pitch". The clock line is static text in this build: it reads as a live clock on the reference page, but no updating behaviour or timing was measured, so render the fixed line and never tick it. The "New in" link is inert. The strip belongs to the sections that fade in on load over 600 ms after the 1300 ms delay, and its portrait imagery follows the same 150 ms photograph fade and 500 ms hover transform as the product tiles. No caption animation, clock blink, or link underline sweep was recorded.

## About blurb and categories

An about blurb on a warm beige field, mixed in words from the measured colours, introduces the platform in a short invented sentence: Saba is a shop and studio for contemporary coastal living, gathering small-run clothing, records, books, and objects from independent makers, alongside events and creative work made with the people behind them. Beside or beneath the blurb, a row of category links in small uppercase reads: "New in", "Tops", "Pants", "Outerwear", "Vintage", "Beauty", "Accessories", and "Books". The links are inert in-page anchors. No hover timing was recorded for the category links, so keep them visually still or change them plainly with no invented duration. This text section is among those confirmed fading in over 600 ms after the 1300 ms delay on desktop.

## About block

Below the shop sections — or, if the page is split, as the linked about view — an about block opens on a full-bleed bright yellow field with the heading "About saba" in the condensed bold lowercase style, followed by one large bold paragraph in soft black. The paragraph, in invented words, tells how the venture began as a showcase for standout contemporary coastal living, built around a hand-picked mix of design pieces and products, and grew into a studio running events and creative work alongside independent talent, labels, and small ventures; how two fictional founders, "Ana Serra" and "Yusuf Ade", launched it in 2022, each carrying a double heritage linking a northern capital with the coast; and how they set out to present a different picture of the place they know — youthful, contemporary, inventive, and wired — through small-run apparel, objects, beauty goods, books, and magazines, the backstories of the makers behind them, and more on the studio's projects. A second version of the same paragraph follows in another language, paraphrased in the same invented spirit, with language toggles reading "EN" and "FR" at the top right as inert text; hovering the second toggle showed no visible change in observation, so build no toggle behaviour and no hover styling. No entrance timing was recorded for the about block beyond the general section fade, so it rests in place once faded in.

## Footer

The footer sits on the warm cream ground under a hairline rule. A row of navigation links in small uppercase reads "Social", "About", "Search", "Policies", and "Credits", all inert in-page anchors except "Social", which points to social@saba.example. A copyright line reads "© 2026 saba" in the regular sans-serif. A newsletter block carries the label "Subscribe to the newsletter" as a plain link pointing to news@saba.example; it is never an inline form, and there is no email input anywhere on the page. The contact address hello@saba.example may appear as a plain mail link. No consent banner, floating consent icon, or settings popup is built, whatever the footer link labels say, and no footer hover timing was recorded.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Load | Giant wordmark | Transform entrance, settling from a raised offset of roughly 100 px to rest | 1000 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Confirmed in rendered capture on desktop; sampled offset travelled to zero | Rendered |
| Load | Header actions (menu pill, currency, cart) | Opacity fade from transparent to opaque | 200 ms | 600 ms | ease | Confirmed in rendered capture on desktop; sampled opacity rose from 0 to full | Rendered |
| Load | Page sections (hero, editorial, products, media, collection, text, split, spacers) | Opacity fade from transparent to opaque | 600 ms | 1300 ms | cubic-bezier(0.19, 1, 0.22, 1) | Confirmed in rendered capture on desktop across eleven section instances | Rendered |
| Load / scroll | Photographs as they load | Opacity fade from transparent to opaque | 150 ms | 0 ms | ease | Confirmed repeatedly in rendered capture: 35 instances on desktop, 35 on mobile | Rendered |
| Hover | Portrait image wrappers in product and editorial tiles | Gentle transform, a very slight scale inside the frame | 500 ms | 0 ms | ease | Confirmed repeatedly in rendered capture during the hover pass at both sizes | Rendered |
| Hover | Portrait image wrappers, shorter settle | Transform transition recorded on the same wrappers | 250 ms | 0 ms | ease | Recorded during the hover pass at both sizes; treated as the same hover behaviour settling, not built as a second effect | Rendered, not built separately |
| Hover | Menu pill and cart | No visible change | not recorded | not recorded | not recorded | Hovered twice each in observation with no obvious change | Observed still |
| Hover | Language toggles in the about block | No visible change | not recorded | not recorded | not recorded | Hovering the second toggle showed no visible change | Observed still |
| Continuous | City clock line | Static text; does not tick | not recorded | not recorded | not recorded | Reads as a live clock on the reference page; no updating behaviour measured | Not built as live |
| Load | Mobile header wordmark | Rests in place | not recorded | not recorded | not recorded | No wordmark entrance recorded at the mobile size | Not recorded |
| Scroll | Headings, captions, category links, footer | Rest in final position | not recorded | not recorded | not recorded | No scroll-triggered reveal recorded beyond photograph fades | Not recorded |

Inspection-only values that must not be built: video-player fade, popup, and progress animations and payment-button spinner, dash, and skeleton animations measured in the stylesheet belong to library components with no element on the page — there is no video player and no payment button — so build no player, spinner, or skeleton. A menu-container size transition and assorted small control transitions were likewise measured without an observed trigger; do not borrow them for the menu pill or any other element above.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: the giant wordmark dominates the opening view, the product grid runs in multiple columns, and the entrance choreography — wordmark 1000 ms, header actions 200 ms after 600 ms, sections 600 ms after 1300 ms — plays once on load. At the mobile size, stack the product grid into fewer, wider columns, keep the wordmark smaller with the same inert menu pill, currency control, and cart, and keep the photograph fade of 150 ms and the portrait hover transform of 500 ms where hover exists; no wordmark or section entrance was recorded at the mobile size, so mobile content rests in place without invented entrance timings. The captured page heights were roughly 9606 px on desktop and 6605 px on mobile, reflecting the long product grid. No intermediate breakpoints or tablet layout were verified, so do not present any as observed; simple fluid stacking between the two captured sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No newsletter form, email input, or any form at all; the newsletter entry is a plain link.
- No checkout, payment button, cart drawer, account area, login, or working search.
- No video, audio, canvas, embedded frame, loader screen beyond the measured entrance fades, or scroll-jacking.
- No second-image hover swap, quick-add control, or price conversion behind the currency control.
- No live ticking clock; the city clock line is fixed text.
- No blog, careers page, or press kit beyond the about block.
- No real brand names, product names, publications, photographers, founders, cities, prices copied from any existing shop, or copy from any existing site; everything is fictional and written for this build.
- No chat widget, award badge, countdown timer, or exit-intent prompt.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a condensed bold sans for the wordmark and headings, a small uppercase sans for labels and navigation, and a regular neutral sans for product names, prices, and body copy. Draw the wordmark as styled text at poster scale. Every photograph is a labelled placeholder box using only the six measured colours at full or partial opacity, with warm beige mixed in words from those colours. The entrance choreography, photograph fades, and portrait hover transform use exactly the durations in the motion table; everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled, with every section resting opaque and the wordmark at rest.

## Verify

- Check that the only hex values anywhere in the build are the six listed in the palette section.
- Check that the wordmark entrance runs 1000 ms with cubic-bezier(0.19, 1, 0.22, 1), header actions fade over 200 ms after a 600 ms delay, and sections fade over 600 ms after a 1300 ms delay, on desktop.
- Check that photographs fade over 150 ms and portrait wrappers transition their hover transform over 500 ms, with no other invented durations anywhere.
- Check that no banner, popup, form, video, audio, spinner, skeleton, chat widget, or ticking clock exists in the build.
- Check that all fourteen products appear with their fictional names, prices, sizes, and the one "Sold out" marker.
- Check that every name, person, city, and line of copy is the fictional one written in this prompt, and that the only email addresses end in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.

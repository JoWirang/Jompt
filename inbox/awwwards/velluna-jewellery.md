---
title: Velluna Jewellery
sourceUrl: https://marcopanconesi.com/
siteType: Fashion & Beauty
author: tole
tags: jewellery, editorial-grid, pale-grey, mega-menu, quiet-luxury
---

# Velluna Jewellery

## Role

You are a front-end developer building the homepage of Velluna, a fictional jewellery house. The page is a long, quiet editorial shopfront, not a single screen: a travelling delivery ticker and a pale-grey header with Shop and About menus, Search, and a Cart showing 0; a full-width opening editorial image; a short philosophy statement with a Discover link; a four-image collection row that becomes a horizontal slider on small screens; two Objects editorials pairing images with paragraphs; a closing full-width image; and a footer carrying five service notes, extensive link columns, social links, credits, and a newsletter signup. Search and cart exist as overlays: search offers popular terms, suggestions, and a popular-products list, while the cart drawer opens empty with recommendations and service notes. Everything is restrained, near-white, and grey, with imagery doing most of the talking and text kept small, plain, and sparse.

## Goal

The page should feel hushed, luminous, and gallery-like. The ground is white, lettering is a measured mid grey that deepens toward black on hover, and large pale editorial photographs — labelled placeholders here — carry the visual weight. The wordmark sits in the header in thin, elegant, widely spaced serif capitals. Navigation is textual and understated, marked with small downward arrows, and opens into dense multi-column menus organised by anatomy, category, family, and composition. Below the header the rhythm alternates image, text, image row, paired editorials, and a final image, before a practical footer. Motion is narrow and measured: the delivery ticker travels in a continuous 20000ms linear infinite loop, and a plain near-white intro veil fades in opacity over 500ms with cubic-bezier(0,0,0.2,1) as it clears on load. No other timing was rendered, so menus, overlays, hovers, and scroll behaviour rest in their final readable states with no invented animation.

## Rules

- Use only the fictional house name, collections, products, prices, people, and copy written in this prompt. All links point to placeholder addresses ending in .example, and the newsletter uses a fictional .example destination.
- Hex values are limited to the measured set in §1. Do not invent further hex codes or introduce saturated colour; the page lives in white, pale grey, and near-black.
- Typography is described by character only. Do not name a typeface.
- Motion follows the motion table exactly: only the ticker and the intro veil are timed. Every other timing is not recorded, so those elements change state plainly with no invented duration or easing.
- Every photograph is a labelled placeholder box. No real photograph, logo, or asset is loaded, and no image address appears anywhere.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere. The only overlay built at load is the plain, text-free intro veil; search and cart overlays open only when chosen.
- Respect reduced-motion preferences: with reduced motion, the ticker rests as a static repeated line and the intro veil is absent.

# Replica Specification

## §1 Palette and type

Measured hex values, and no others:

- #ffffff — the page ground, header, ticker band, overlays, and footer.
- #a4a4a4 — the resting grey of navigation, ticker text, wordmark, placeholders, and secondary lettering; also used at partial strength as the pale wash behind the search and newsletter fields.
- #323232 — the deepest measured tone, reserved for the darkest text accents.

Black is used in words only for hover states, where grey lettering and the wordmark deepen toward black. There is no accent colour, no coloured button, and no dark section. Hairlines, where needed, are the palest grey. Placeholder boxes are white and off-white with faint circular jewellery forms, so imagery stays almost dissolved into the ground.

Typography, by character only and never by name, has two voices. The wordmark voice is a thin, elegant serif with fine strokes, generous letter spacing, and all-capital setting. Everything else — navigation, menus, paragraphs, product names, prices, footer — is a small, plain, unadorned sans, regular weight, modest size, with product names and footer headings slightly bolder. Headings such as the philosophy title are the same plain sans at a modestly larger size, not display type. Nothing is italic, nothing is underlined at rest, and no monospace appears.

## Delivery ticker and header

Across the very top runs a repeated small pale-grey line on white: "Complimentary worldwide delivery on jewellery until 14 February", duplicated for a seamless loop, travelling steadily in a 20000ms linear infinite cycle, with a small close control at the right edge. Below it, the header row holds, from the left: a "Shop" control with a downward arrow, the centred wordmark "VELLUNA" in spaced serif capitals, then "About" with a downward arrow, "Search" with a downward arrow, and "Cart" with the count "0". On narrow screens the row simplifies to "Menu" on one side, the wordmark, and "Cart 0".

Choosing Shop opens a wide menu panel. Its top row lists "Autumn Collection", "Signatures", "New", "Jewellery", "Bespoke", and "Objects". Below, four grouped columns appear: "Anatomy" with Ear, Neck, Wrist, Body; "Category" with Signatures, Seasonal, Shop All; "Families" with Aura, Bloom, Cluster, Loop, Coil, Star; and "Composition" with Silver, Gold, Enamel, Gems. Choosing About opens a slimmer panel listing "Autumn Collection", "Signatures", "Campaigns", "Contact", "Craft", and "Philosophy". All menu links are inert placeholder links. Menu opening carries no recorded timing and is built as a plain state change; resting lettering is grey and deepens toward black on hover, with no recorded hover timing.

## Opening editorial image

Directly below the header, one full-width editorial photograph spans the page edge to edge in a wide eight-column field. Build it as one large labelled placeholder box, white and off-white, with two large faint circular jewellery shapes resting left and right, their rims catching a whisper of shadow. The label reads "Placeholder: opening editorial photograph — pale circular jewellery forms on near-white". No headline, caption, or button sits on it. It rests settled and fully visible beneath the clearing intro veil; the slow gathering of the image around the wordmark that was observed visually carries no measured timing and is not reproduced as a timed effect.

## Philosophy statement

Below the opening image, a text block on white carries the heading "A Dialogue in Metal", a short paragraph, and a "Discover" link. The paragraph reads: "Jewellery is treated as an extension of the body, so each piece becomes both gesture and reply, shaped by a quiet conversation with the inner self. Adornment is never passive: forms curve and turn, tracing the body in a choreography of movement and presence." The block is left-aligned, narrow relative to the page, with generous white space around it, small plain sans text in grey deepening toward near-black for the heading, and the Discover link set plainly beneath the paragraph with no button styling.

## Collection image row

Next comes a row of four equal editorial images, each a labelled placeholder and each a placeholder link into a collection: "Placeholder: collection image — all jewellery", "Placeholder: collection image — Aura family", "Placeholder: collection image — Star family", and "Placeholder: collection image — Cluster family". The images sit flush against one another with no gaps, captions, or titles, forming one continuous pale band across the page. On narrow screens the same four images become a horizontally scrolling slider with hidden scrollbar, one image largely filling the width at a time. No slide timing, autoplay, or hover timing was recorded; the slider is moved by direct scrolling only.

## Objects editorials

Two editorial pairings follow, each combining an image with a heading, a Discover link, and a paragraph, arranged in a four-column field on desktop and two columns on small screens. The first is headed "Objects" with a Discover link and reads: "Stacked gemstones balance one above another in a sculptural candle holder, each element deliberate yet precarious, holding movement inside stillness. Lit, the flame plays across the stones and turns illumination into a quiet, ceremonial gesture." Its placeholder is labelled "Placeholder: objects editorial — stacked gemstone candle holder". The second is also headed "Objects" with a Discover link and reads: "Cylindrical metal vases in three sizes carry gemstones on fine stems that radiate outward, recalling stems and blossoms in bloom and stones held in orbit. Functional and sculptural at once, each vase brings warmth, colour, and a gentle sense of wonder to a room." Its placeholder is labelled "Placeholder: objects editorial — metal vases with gemstone stems". Text sits in the same small plain sans, grey on white, with the image and text columns offset so the pairings do not mirror each other mechanically.

## Closing editorial image

The main column ends with one more full-width editorial image, again a labelled placeholder — "Placeholder: closing editorial photograph — pale jewellery forms on near-white" — spanning edge to edge and acting as a placeholder link into the full collection. No text overlays it. It gives the page a quiet visual full stop before the footer.

## Search overlay

Choosing Search opens a full-width panel beneath the header. At its top, a pale washed field carries the placeholder text "Type here what you are looking for..." in grey. Below, three groupings appear. "Popular Search" lists Coil Hoops, V Helix Earrings, Necklaces, Rings, Earrings, Coil, and Cuffs. "Suggestions" lists Signatures, Ear Cuffs, Bloom, Bestsellers, Circle Cuffs, V Earrings, and New. "Popular Products", with a "Shop all" link, lists fictional products with prices in euros, for example Bloom Cuff €240, Coil Hoops Small €235, Pierced Coil Hoops €285, Halo Hoops €430, Bloom Helix Ear Cuff €145, Pierced Star Hoops Large €405, Loop Ear Cuff €290, and Nova Earrings €305, with one item marked "Sold Out". Each product row is a placeholder link with its name in slightly bolder small sans and its price beside it. The overlay opens and closes as a plain state change; no timing was recorded.

## Cart drawer

Choosing Cart opens a drawer panel. It states "Your cart is empty" with a "Continue shopping" link, then "0 items in your cart", "Subtotal €0", "Taxes and duties excluded", and "Shipping: complimentary". A gift-note field offers "Is this order a gift?" with a 150-character limit. "View Cart" and "Checkout" controls follow, then three plain notes: "Complimentary shipping on orders above €400", "Click and collect available by appointment", and "Designed in one city, made in another" rendered with fictional place-free wording as "Designed and made in our atelier". A "You may also like" block with a "Shop more" link lists six fictional recommendations with prices and "Quick Add" controls, for example Halo Hoops €430, Bloom Helix Ear Cuff €145, Pierced Star Hoops Large €405, Pierced Helix Earrings €375, Loop Ear Cuff €290, and Pierced Huggies €355, each with a small labelled placeholder thumbnail. No drawer timing was recorded; it appears as a plain state change.

## Footer

The footer begins with five service notes in a row, each a bold small heading over a grey line: "Complimentary Shipping — on orders above €400"; "Click and Collect — available by appointment"; "Returns — eligible within 7 days of delivery"; "Customer Service — Monday to Friday, 10:00 to 18:00"; and "Origin — designed and made in our atelier". Below, link columns repeat the shop taxonomy: Autumn Collection, Signatures, New, Jewellery, Bespoke, Objects; Families Aura, Bloom, Cluster, Loop, Coil, Star; Composition Silver, Gold, Enamel, Gems; Anatomy Ear, Neck, Wrist, Body; Category Signatures, Seasonal, Shop All. A further column lists the social names Instagram, Facebook, and LinkedIn as placeholder links, plus FAQ, Contact, and Legals. A credits line reads "©26 Velluna" with fictional credits "Strategy — A. Martin", "Art direction and design — T. Laurent", and "Development — Studio North". Finally, a newsletter block headed "Newsletter" carries the line "Sign up to be the first to know about new arrivals and exclusive offers", an email field with placeholder "Your email" on a pale grey wash, and a plain "Submit" control. All footer links are inert placeholders.

## §8A Motion Table

Rendered capture completed without errors at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the page and hovering and clicking non-anchor controls under a strict rule that consent controls are never clicked. Exactly three animations started on desktop and exactly three on mobile, the same three on each: two identical ticker animations on the delivery band, each 20000ms, linear, repeating infinitely and still running in the final snapshot, and one opacity transition on a plain full-screen intro veil, 500ms with cubic-bezier(0,0,0.2,1), which started as the page loaded and the entry gate cleared and was then recorded as cancelled rather than completed, on both viewports. Nothing else started, even though the live page is long — page height 4097 on desktop and 3289 on mobile — with navigation, search, menu, and submit targets present. Accordingly, the build contains only the two measured motions, and every other element rests in its final readable state.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero arrival | Load | Opening editorial image around the wordmark | The wordmark appears first on plain white, then the pale image gathers slowly around it over several seconds | not recorded | not recorded | not recorded | not recorded | Observed visually; no timing recorded on either viewport; not built as a timed effect — wordmark and image rest settled beneath the clearing intro veil |
| Ticker travel | Load, continuous | Top delivery band, duplicated for a seamless loop | The repeated delivery line travels steadily across the top and loops without a gap | 20000ms | 0ms | linear | Travel cycle repeating infinitely | Rendered on both viewports; two identical ticker animations started on each and were still running at the end; built as measured. Under reduced motion the line rests static |
| Intro veil fade | Load, as the entry gate clears | Plain full-screen near-white intro veil, carrying no text | The veil fades in opacity and clears to reveal the settled page beneath | 500ms | 0ms | cubic-bezier(0,0,0.2,1) | Opacity fade, single pass | Rendered on both viewports; started on each, then recorded as cancelled rather than completed, so duration and easing are built but completion in capture is not claimed. Removed from interaction once cleared. Under reduced motion it is absent. This veil is not a consent prompt |
| Menu, search, and cart overlays | Click | Shop and About panels, search overlay, cart drawer | Panels appear and disappear | not recorded | not recorded | not recorded | not recorded | No timing started in rendered capture; built as plain state changes |
| Collection slider | Scroll or swipe on narrow screens | Four-image collection row | Horizontal scrolling with hidden scrollbar | not recorded | not recorded | not recorded | not recorded | No autoplay or slide timing recorded; direct scrolling only |
| Hover behaviour | Hover | Navigation, wordmark, links, product rows | Grey lettering deepens toward black | not recorded | not recorded | not recorded | not recorded | Colour change described from the stylesheet; no hover timing rendered, so none is built |
| Scroll behaviour | Scroll | Whole page | No scroll-triggered animation or reveal started on either viewport | not recorded | not recorded | not recorded | not recorded | Not recorded; no scroll reveal or parallax is built |

## Responsive

Rendered capture ran at desktop and mobile sizes and recorded the same motion on both, with page heights of 4097 and 3289 respectively. The stylesheet's main breakpoint sits at 768px, with further steps at 640px, 1024px, 1280px, and 1536px, and the editorial blocks collapse their multi-column grids to a single column at or below 768px, the Objects pairings to two columns. The collection row is a four-column grid on desktop and a horizontally scrolling slider with hidden scrollbar on small screens. The header simplifies to Menu, wordmark, and Cart 0 on narrow screens, with the full taxonomy available inside the menu. The ticker keeps travelling at 20000ms linear infinite and clips at the edges; the intro veil clears the same way at either size. Footer service notes and link columns stack. Beyond these points, exact stacking order inside overlays is a plain build decision rather than a verified fact.

## What does not exist

- No consent banner or cookie prompt is built, and none of its wording is reproduced. The plain text-free intro veil is the only load overlay.
- No slow load fade-in of the hero itself is built; with no measured timing it is described, not reproduced.
- No product detail page, checkout flow, account page, or second page exists in the build; every link is an inert placeholder.
- No prices appear outside the search popular-products list and the cart recommendations, and no purchase can be completed.
- No headline, caption, or call to action sits on the opening or closing editorial images.
- No hover timing, menu timing, drawer timing, slider autoplay, scroll reveal, or parallax is built; the ticker and intro veil are the only animations.
- No audio and no video.
- No named typefaces anywhere, and no hex values beyond the three measured in §1.
- No real photograph, logo, or asset is loaded; all imagery is labelled placeholder boxes.

## Build

Build one self-contained page. At the top, place the repeated delivery line travelling in a 20000ms linear infinite loop with a close control, then the header with Shop, the centred VELLUNA wordmark, About, Search, and Cart 0, simplifying to Menu, wordmark, and Cart 0 on narrow screens. Wire Shop and About to their menu panels with the taxonomy above, Search to the search overlay with its field, popular terms, suggestions, and popular products, and Cart to the empty cart drawer with gift note, totals, notes, and recommendations — all as plain state changes with no invented timing. Below the header, stack in order: the full-width opening editorial placeholder, the philosophy statement with Discover link, the four-image collection row (slider on small screens), the two Objects editorials, and the closing full-width placeholder. Finish with the footer: five service notes, taxonomy columns, social and legal links, fictional credits, and the newsletter signup. Use only the measured palette and the two type voices, keep contrast low and whitespace generous, and lay the plain intro veil over the page at load, fading its opacity out over 500ms with cubic-bezier(0,0,0.2,1) before removing it from interaction. Under reduced motion the ticker rests static and the veil is absent.

## Verify

Check the finished page point by point. Confirm the ticker repeats the exact delivery line, travelling in a seamless 20000ms linear infinite loop with a close control. Confirm the header shows Shop, the centred spaced serif VELLUNA wordmark, About, Search, and Cart 0, and that Shop and About open panels with the full fictional taxonomy. Confirm the section order: opening editorial placeholder, philosophy statement with Discover, four-image collection row becoming a slider when narrow, two Objects editorials with their paragraphs, closing editorial placeholder, then the footer with five service notes, link columns, social and legal links, credits, and newsletter. Confirm Search opens the overlay with its field, popular terms, suggestions, and priced popular products, and Cart opens the empty drawer with subtotal, gift note, and priced recommendations. Confirm the palette uses only the three measured hex values, no typeface is named, all imagery is labelled placeholders, and every link is an inert placeholder. Confirm the only animations are the ticker and the intro veil fading over 500ms with cubic-bezier(0,0,0.2,1), that nothing animates on scroll, hover, menu, or drawer, and that under reduced motion the page starts settled. Finally, narrow the viewport past 768px and confirm the header simplifies, editorial grids collapse, and the collection row scrolls horizontally.

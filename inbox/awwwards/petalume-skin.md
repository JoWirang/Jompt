---
title: Petalume Skin
sourceUrl: https://mytopicals.com/
siteType: Fashion & Beauty
author: tole
tags: skincare, ecommerce, product-carousel, holiday-campaign, serif-headlines
---

# Petalume Skin

## Role

You are a front-end developer building a skincare e-commerce homepage called Petalume Skin, plus a second "Shop All" collection view reached from the homepage. Build the homepage in this order: a black announcement bar; a dark maroon sticky header; a full-bleed red holiday hero with a giant cropped PETALUME wordmark, a red pill tag, and the headline "Wrap a Gift, Keep a Gift."; a product carousel headed "You make skin look radiant." with ten product cards, arrows, and a progress bar; a full-bleed dark teal collector's-set feature with an overlay card; a two-column "WE'RE PETALUME" brand section; a three-panel video collage headed "Glossier than your average skincare"; a staggered social gallery with no heading; and a light grey footer with a giant wordmark and an email signup. The Shop All view carries the same header and footer, a heading, a collection menu row, Filter and Sort buttons, and a four-column product grid showing one recorded row. There is no login flow, no checkout, and no working cart in the build.

## Goal

The page should feel like a loud, joyful beauty storefront dressed for a holiday gift promotion. Saturated red and pink imagery, a heavy rounded wordmark cropped by the edge of the screen, and large light serif headlines with italic accents carry the personality, while small clean sans-serif text handles prices, buttons, and navigation. Every photograph and video panel is a labelled placeholder box; no real imagery or video is loaded.

## Rules

- Use only the fictional brand, product names, prices, and copy written in this prompt. Invent no further products, reviews, claims, or sections.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, and placeholder fills; any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Navigation items, currency, search, sign-in, cart, and every footer link render static and inert; their destinations were not verified. The only working movement between views is the "Shop all" button opening the Shop All view and a "Back to Home" link returning, both build devices.
- The announcement bar shows its first message only and does not rotate. The header stays in its dark maroon first state. The carousel does not advance; its arrows and progress bar are static and inert.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@petalume.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: product photograph — Dawnlight Starter Kit".
- No banner, popup, chat widget, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: show every section, card, and image layer settled at full opacity at once, with no fades and no hover dimming.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000000: the announcement bar, the "Add to bag" buttons, and the darkest text.
- Near-black #131212: body text, prices, and quiet interface text.
- Bright red #FF454E: the holiday hero's red family, the pill tag, and the limited-edition tags.
- Soft pink #FFC7C9: pink product packaging tones and gentle placeholder fills.
- Warm yellow #FFE056: small promotional highlights and the promo tile's family.
- Mid grey #CFCFCF: hairlines, dividers, and muted borders.
- Pale grey #F6F6F6: the footer ground and quiet panel fills.

Colour beyond these values — the dark maroon of the header, the deep red and gold of the hero ornaments, the dark teal of the collector's-set feature, the tan of the handbag photograph, and the varied pinks, greys, and skin tones of the social gallery — is described in words and mixed from the colours above at partial opacity. White is the page ground behind the shopping sections. The overall impression is a black-and-white storefront interrupted by saturated red, pink, and teal campaign panels.

Typography by character only, never by name. The giant wordmark is a very heavy, bold, rounded sans-serif, set so large in the hero and footer that its letters are cropped by the screen edge. Headlines are a large, light serif, with single words or phrases picked out in italic serif for emphasis. Body copy, buttons, prices, navigation, and labels use a small, clean sans-serif; navigation and footer links are uppercase with modest letter spacing. There is no monospace anywhere in the visible design. Buttons and tags are pill-shaped or softly rounded; product cards are plain rectangles on white.

## Announcement bar

A slim black bar sits at the very top of the page with white centred text. It shows one message: "Unwrap 3 FREE pairs of eye masks on orders $65+ 🎄", followed by a "Shop now →" link-styled item and a small pause button labelled "||". A second rotating message exists in the original concept — "Order by Dec. 14 for delivery before the holidays 🎁" — but the rotation interval was not recorded, so the bar is built static with the first message only, and the pause button is inert. The message cluster carries the short enter fade recorded in the motion table on load.

## Header

Below the announcement bar stands a sticky header in dark maroon, described in words and mixed from the palette at partial opacity, with white text. On one side sit "SHOP", "LEARN", and "WATCH"; on the other side sit "USD", "SEARCH", "SIGN IN", and a cart indicator showing "0". The PETALUME wordmark in the heavy rounded sans-serif sits centred in the bar. In the original the header later becomes a light grey translucent bar over white sections; that colour change was not recorded with a timing, so the header is built static in the dark maroon first state at every scroll position. Every header item renders static and inert. The menu-style links carry the group-hover opacity behaviour in the motion table: when the group is hovered, sibling links dim while the hovered link stays at full opacity.

## Hero

The hero is a full-bleed red holiday scene built as a labelled placeholder box reading "Placeholder: hero photograph — red holiday scene with gold and red ornaments and a red gift box with silver stars". Across the scene, cropped by the edges of the screen, stands the giant PETALUME wordmark in the heavy rounded sans-serif. A red pill tag reads "ORDER BY DECEMBER 14". Beneath it, the headline in large light serif reads "Wrap a Gift, Keep a Gift.", followed by the subtext "Spend $65+, get a free ornament with 1 pair each of Dawnlight Eye Masks in Blush Pink, Amber & Midnight." and a button labelled "Shop now", which renders static and inert. Whether the original hero slowly pans and zooms, and whether it is a still photograph or a video, could not be verified, so the hero is built still, with only the large-panel fade from the motion table on load.

## Product carousel

On white, the carousel section opens with the heading "You make skin look radiant.", set in the large light serif with "radiant" in italic, and a "Shop all" button that opens the Shop All view. Four cards are visible at a time in a horizontal strip, with arrow controls and a thin progress bar beneath; the arrows and progress bar are shown static and inert, and the strip does not advance on its own. All ten cards are built in this order, each with a labelled placeholder product photograph, its name, its price and was-price where given, its tag where given, and a black "Add to bag" button carrying the current price:

1. "Dawnlight Complete Dark-Spot Bundle" — $84, was $104 — "Add to bag $84"
2. "Dawnlight Under-Eye Masks: Collector's Set" — $58, was $68 — tag "LIMITED EDITION" — "Add to bag $58"
3. "Dawnlight Under-Eye Masks" — $24 — "Add to bag $24"
4. "Dawnlight Dark-Spot Peel Pads" — $21 — "Add to bag $21"
5. "Dawnlight Dark-Spot Kit" — $29, was $46 — "Add to bag $29"
6. "Bright Eyes & Glossy Lips Kit" — $32, was $47 — "Add to bag $32"
7. "Dawnlight Starter Kit" — $26, was $34 — tag "BEST SELLER" — "Add to bag $26"
8. "Cloudwhip Moisturizer" — $36 — "Add to bag $36"
9. "Dawnlight Brightening + Clearing Serum" — $30 — tag "BEST SELLER" — "Add to bag $30"
10. "Smoothing Body Duo" — $54, was $60 — "Add to bag $54"

Product placeholder fills use the soft pink and bright red family at partial opacity, each labelled for example "Placeholder: product photograph — Dawnlight Starter Kit". The section itself fades in as it enters the viewport, and each product image carries the delayed blurred-layer fade from the motion table as it loads. No star ratings, review counts, or shade selectors appear on the cards.

## Collector's-set feature

A full-bleed dark teal feature panel follows, built as a labelled placeholder box reading "Placeholder: feature photograph — Dawnlight Under-Eye Mask collector's set on dark teal". An overlay card on the panel carries the copy in this order: a small line "SAVE $10", the line "Three collectible colourways in one collection", the product name "Dawnlight Under-Eye Mask: Collector's Set", the sentence "Each mask helps brighten the look of dark circles and depuff tired eyes.", and a button reading "Add to bag $58 $68" with the was-price shown struck through or muted. The button renders static and inert. The panel fades in as it enters the viewport following the section fade in the motion table.

## Brand section

The brand section is two columns on white. The left column carries the heading "WE'RE PETALUME", the sentence "A fresh take on the pharmacy aisle that's changing how you feel about your skin.", three bullets, and an "About us" button that renders static and inert:

- "Science-backed formulas & quality active ingredients"
- "Every skin shade and condition, included"
- "Vegan & cruelty-free products"

The right column is a labelled placeholder box reading "Placeholder: photograph — handbag" in a warm tan tone described in words. No founder names or statistics appear.

## Video collage

The next section is headed "Glossier than your average skincare" in the large light serif with italic emphasis, followed by the lines "Join us in taking skincare past the bathroom mirror" and "Tag us in your caption, @PetalumeSkin, to join in on the fun", and a "Join in" button that renders static and inert. Beneath the copy stand three tall panels side by side, built as labelled placeholder boxes reading "Placeholder: video panel — Glossier than your average skincare (1 of 3)", "(2 of 3)", and "(3 of 3)", in teal, pink, and gold tones described in words. The original panels play muted video in a loop, but that motion was not recorded with a timing, so the panels are built still and no video is loaded.

## Social gallery

A staggered masonry-style gallery of photo and video panels follows, with panels of varied heights offset against each other in pink, grey, and tan tones. Each panel is a labelled placeholder box reading "Placeholder: social gallery photo or video panel". No heading or caption copy belongs to this gallery, so none is built. Panel count was not recorded; build twelve panels as a build decision.

## Footer

The footer stands on the pale grey ground. It opens with an email signup block: the line "Enter your email to unlock your welcome offer.", an "Email address" field, and a "Sign up" button, both static and inert; no address is collected or submitted. Three link columns follow, every link static and inert:

- "Help": "FAQS", "CONTACT US", "STORE LOCATOR", "RETURN PORTAL", "ORDER TRACKING", "SUBSCRIPTIONS", "PROMOTIONS"
- "About": "ABOUT US", "CAREERS", "PETALUME REWARDS", "PARTNERSHIPS", "INSIDER PROGRAM"
- "Socials": "INSTAGRAM", "TIKTOK", "YOUTUBE", "X"

One line may carry the contact address hello@petalume.example as inert text. Legal links read "Terms of service", "Accessibility Commitment", "Privacy policy", and "Return & refund policy", followed by the line "© PETALUME,2026" with the comma and no space. The footer closes with the giant PETALUME wordmark in the heavy rounded sans-serif, cropped by the edges of the screen, as in the hero.

## Shop All view

The second view reuses the announcement bar, header, and footer exactly as specified above. Its body opens with the heading "Shop All" and a "Back to Home" link as a build device. A collection menu row lists, in order: "Shop All", "Best Sellers", "Body Care", "Bundle + Save", "Lip + Eye", "Acne", "Dark Spots", "Body Texture", and "Dryness + Eczema", all static and inert. "Filter" and "Sort" buttons sit with the menu row, also static and inert; no filtering or sorting is built. Below stands a four-column product grid showing only its first recorded row, in its settled final state:

1. A promo tile in the warm yellow family reading "Free Dawnlight Eye Holiday Ornament Set on orders $65+"
2. "Dawnlight Under-Eye Masks: Collector's Set" — $58, was $68, with a labelled placeholder product photograph
3. "Smooth Path Ingrown Tonic" — $27, with a labelled placeholder product photograph
4. "Dawnlight Under-Eye Masks" — $24, with a labelled placeholder product photograph

No further grid rows are built, because none were recorded.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 69 animations were recorded as started; on mobile, 13. Both passes hit a page-load timeout while waiting for the load event, but recording continued and the page content, scroll, hover, and click passes all ran, so the timings below are rendered evidence rather than stylesheet guesses. The desktop page measured 5406 px tall and the mobile page 4914 px tall. The in-page sampler watched computed opacity and transform: sections moved from opacity 0 to 1, menu links dimmed to about 0.2 opacity, and large panels moved from near 0 to 1 with no transform. Counts include repeated recordings of the same systems. Earlier stylesheet-only inspection had left every visible behaviour unassigned; the rendered capture now assigns the section fade, the image fade, the menu-link dimming, and the enter fade below, while the announcement rotation interval, hero pan or zoom, header colour change, carousel advance, and video loop remain unrecorded.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Section fade-in | Scroll into view | Whole sections, recorded 5 times on each viewport | The section's opacity eases from 0 to 1 with no movement | 400 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; apply it as each homepage section enters the viewport |
| Product image blurred-layer fade | Load and scroll into view | A blurred image layer over product imagery, recorded 5 times on desktop and 2 on mobile | The blurred layer's opacity eases away, sampled from 1 down toward 0, revealing the settled image beneath | 500 ms | 250 ms | linear | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; build it as a soft blurred placeholder layer that clears after each product image appears |
| Menu-link group dimming | Hover | Menu-style text links, recorded 12 times on desktop; not recorded on mobile | Sibling links dim to about 0.2 opacity while the hovered link stays at full opacity; interrupted recordings show shorter partial durations, consistent with the transition reversing | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop; apply it to the header and menu link groups on wide screens only |
| Message enter fade | Load; message change in the original | A small content cluster, recorded twice on each viewport | A plain fade from low opacity to 1 with no transform | 300 ms | 0 ms | Plain linear in the recording; per-keyframe easing ease | Offset at 0%; one iteration; fill none | Measured in rendered capture on desktop and mobile; apply it to the announcement message on load only, since the rotation interval is not recorded |
| Large panel fade | Load and scroll into view | A large grid panel, recorded twice on desktop and once on mobile, plus a slower-settling variant recorded once on desktop | The panel's opacity eases from near 0 to 1 with no transform | 600 ms; one recording at 300 ms | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) for the 600 ms recordings; plain linear for the 300 ms recording | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; element attribution was not pinned down, so apply the 600 ms fade to the hero panel and other full-bleed panels only |
| Side figure crossfade | Load and scroll pass | A desktop-only side figure column, recorded 32 times on desktop; absent on mobile, where the column is hidden | The figure column's opacity eases from 0 to 1 with no transform, repeatedly as imagery changes | 600 ms | 0 ms | Sampled smooth ease-in-out curve: progress reaches about 0.01 at 14% of the duration, 0.11 at 31%, 0.5 at 50%, 0.89 at 69%, and 0.99 at 86%, then settles to 1 at 100%; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop; build one such crossfade for a wide-screen hero or feature figure and omit it on narrow screens |
| Overlay backdrop fade | Click on a header control during the capture | A full-screen dimmed, blurred backdrop, recorded on both viewports | The backdrop fades in on open and out on close | 150 ms | 0 ms | Plain linear in the recording; per-keyframe easing ease | Offset at 0% on enter and 100% on exit; one iteration; fill none | Measured in rendered capture, but no overlay view is built because the controls are inert; recorded here so the timing is not lost |
| Drawer slide | Click on a header control during the capture | A right-hand drawer panel, recorded on desktop | The drawer slides in from the right on open and back out on close, sampled at a 384 px horizontal offset in its closed position | 500 ms on open; 300 ms on close | 0 ms | Plain linear in the recording; per-keyframe easing cubic-bezier(0.4, 0, 0.2, 1) | Offset at 0% on enter and 100% on exit; one iteration; fill none | Measured in rendered capture, but no drawer is built because the cart and menu controls are inert |
| Dialog zoom fade | Click on a header control during the capture | A centred dialog panel, recorded on both viewports | The dialog fades in while scaling from about 0.95 to 1, and reverses on close | 200 ms | 0 ms | Plain linear in the recording; per-keyframe easing ease | Offset at 0% on enter and 100% on exit; one iteration; fill none | Measured in rendered capture, but no dialog is built because the controls that open it are inert |
| Instant state set | Load | One plain block, recorded on both viewports | A zero-duration state application with no visible motion | 0 ms | 0 ms | Plain linear | Single offset at 100%; one iteration; fill none | Measured in rendered capture; build nothing for it |
| Announcement rotation | Automatic | The announcement bar message | The message changes between the two recorded texts; only the 300 ms enter fade above was measured | not recorded | not recorded | not recorded | not recorded | Not recorded — build the bar static with the first message; invent no rotation interval |
| Hero pan or zoom | Automatic | The hero photograph | A slow pan or zoom was suspected from still views, and whether the hero is a photograph or a video could not be verified; no such motion was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the hero still apart from its load fade |
| Header colour change | Scroll | The sticky header | The header changes from dark maroon over the hero to light grey translucent over white sections; no transition timing was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the header static in the dark maroon first state |
| Carousel advance | Click or automatic | The product carousel strip, arrows, and progress bar | No advance, arrow response, or progress movement was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the strip settled with static, inert arrows and progress bar |
| Video collage and gallery loop | Automatic | The three video panels and gallery video panels | Muted looping video was expected but no loop timing was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build still labelled placeholder panels; load no video |
| Button hover | Hover | "Shop now", "Shop all", and "Add to bag" buttons | No hover change was recorded for the call-to-action buttons | not recorded | not recorded | not recorded | not recorded | Not recorded — build no hover state on buttons; the menu-link dimming above is the only hover behaviour |

No other motion exists in the build. There is no page-transition effect, no cursor follower, no parallax, no marquee, no counter, and no auto-playing media. The page's signature is quiet for a loud storefront: sections and imagery simply fade in over 400 to 600 ms as the reader scrolls, while the only pointer feedback is the menu links dimming around the hovered one.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 5406 px tall and the mobile page 4914 px tall, so the mobile page is somewhat shorter rather than fundamentally different. The same core systems ran at both sizes: the 400 ms section fade, the delayed blurred-layer image fade, the 300 ms message enter fade, the 600 ms large-panel fade, and the overlay and dialog timings. Two differences were recorded: the side figure column and its 600 ms crossfade exist on desktop only and are hidden at mobile width, and the menu-link group dimming was recorded on desktop only. Fine small-screen arrangement was not pinned down; the following are build decisions. On narrow screens, keep the announcement bar to one wrapped line, collapse the header to the wordmark with the cart indicator, let the giant hero wordmark crop harder, show one to two carousel cards at a time in the same static strip, stack the brand section with the handbag placeholder below the text, stack the three video panels, reduce the social gallery to two staggered columns, stack the footer columns, and show the Shop All grid in two columns. Nothing scrolls horizontally except the carousel strip inside its own section.

## What does not exist

- No working cart, checkout, login, search, or currency switcher; every such control is inert.
- No announcement rotation, hero pan or zoom, header colour change, carousel advance, or button hover state.
- No overlay, drawer, or dialog view, despite their timings being recorded during the capture's click pass.
- No real photography or video; every visual is a labelled placeholder box.
- No star ratings, review counts, shade selectors, founder portraits, or statistics.
- No heading or caption on the social gallery, and no product rows beyond the first recorded Shop All row.
- No banner, popup, chat widget, or consent prompt.
- No monospace type anywhere in the visible design.

## Build

Build two self-contained views with no external requests: no web fonts, no image files, no libraries, and no video. Use a generic heavy rounded sans-serif stack for the wordmark, a generic light serif for headlines with italic accents, and a generic clean sans-serif for everything else, with the seven measured colours only and every other tone mixed from them at partial opacity. Lay the homepage out as a single column: black announcement bar with the first message only; dark maroon sticky header with the centred wordmark; full-bleed red holiday hero placeholder with the cropped giant wordmark, pill tag, headline, subtext, and inert button; the ten-card carousel strip with static arrows and progress bar; the dark teal collector's-set feature with its overlay card; the two-column brand section; the three-panel video collage as still placeholders; the staggered social gallery; and the pale grey footer with signup block, three link columns, legal links, and the cropped giant wordmark. Build the Shop All view with the same bar, header, and footer, its heading, menu row, inert Filter and Sort buttons, and the four-column grid's first row only, reached from "Shop all" and left by "Back to Home". Implement the motion exactly as measured: sections fade in over 400 ms with cubic-bezier(0.645, 0.045, 0.355, 1) as they enter the viewport; each product image's blurred placeholder layer clears over 500 ms linear after a 250 ms delay; the announcement message fades in over 300 ms on load; full-bleed panels fade over 600 ms with cubic-bezier(0.215, 0.61, 0.355, 1); a wide-screen side figure crossfades over 600 ms with the sampled ease-in-out curve; and menu-link groups dim siblings to about 0.2 opacity over 500 ms with cubic-bezier(0.4, 0, 0.2, 1) on hover. Build no rotation, pan, zoom, colour change, carousel advance, overlay, drawer, dialog, or video. Under reduced-motion preferences, settle everything at full opacity at once and disable the hover dimming.

## Verify

- The announcement bar shows only "Unwrap 3 FREE pairs of eye masks on orders $65+ 🎄" with "Shop now →" and an inert "||" button, and never rotates.
- The sticky header stays dark maroon with "SHOP", "LEARN", "WATCH", "USD", "SEARCH", "SIGN IN", cart "0", and the centred PETALUME wordmark, all inert.
- The hero shows the red holiday placeholder, the cropped giant wordmark, the "ORDER BY DECEMBER 14" pill tag, "Wrap a Gift, Keep a Gift.", the ornament subtext, and an inert "Shop now" button, with no pan or zoom.
- The carousel heading reads "You make skin look radiant." with "radiant" in italic, and all ten cards appear in order with their names, prices, was-prices, tags, placeholder photographs, and black "Add to bag" buttons; the arrows and progress bar never move the strip.
- The dark teal feature shows "SAVE $10", the colourways line, the collector's-set name and sentence, and "Add to bag $58 $68" on its overlay card.
- The brand section shows "WE'RE PETALUME", its sentence, three bullets, inert "About us" button, and the handbag placeholder.
- The video collage shows its heading, two lines, inert "Join in" button, and three still labelled panels; the social gallery shows staggered labelled panels with no heading.
- The footer shows the signup line, inert email field and "Sign up" button, the three link columns, legal links, "© PETALUME,2026", and the cropped giant wordmark.
- The Shop All view shows its heading, menu row, inert Filter and Sort buttons, and exactly one grid row: the promo tile and three product cards.
- Sections fade in over 400 ms, product image layers clear over 500 ms after a 250 ms delay, the announcement message fades over 300 ms, full-bleed panels fade over 600 ms, and menu links dim around the hovered link over 500 ms; no other motion appears.
- Only the seven measured hex values appear in the build, type is heavy rounded sans-serif, light serif, and clean sans-serif throughout, and no real imagery or video is loaded.
- No banner, popup, overlay, drawer, dialog, or external request appears anywhere.
- At 390 px wide the page stacks as specified with no uncontrolled horizontal scrolling, and under reduced motion everything is settled immediately.

---
title: Lumo Penda
sourceUrl: https://samoondoh.com/
siteType: Fashion & Beauty
author: tole
tags: accessories-shop, bags, charms, product-grid, mega-menu
---

# Lumo Penda

## Role

You are a front-end developer building a homepage for Lumo Penda, a fictional fashion accessories label selling bags, keychains, and charms. Build a single scrolling shop homepage — a grey promo bar, a white navigation bar with a bag mega-menu, a bright lime announcement bar, a full-bleed hero photograph panel with no headline text, a best-seller product grid in rows of four, a feature section for an oversized flap bag, a row of six collection links, a lime guide band in three columns, and a three-column footer with a newsletter field — plus one simple second view, a best-collection page with a fluffy star keychain banner and five products. Add no checkout, no account flow, no search results, no product detail pages, no chat widget, and no further pages.

## Goal

One self-contained page that feels like a bright, playful accessories shop: mostly white and near-black, with one electric lime-yellow-green carrying the announcement bar, the guide band, and every hover accent, while the photography placeholders supply the mint, navy, yellow, purple, pink, and red. Type is a plain, spaced sans-serif in capitals for the wordmark and navigation, and small plain sans-serif for product names and prices. Almost everything rests still. The only motions in the build are three measured ones: a navigation underline that grows on hover, a mega-menu that reveals on hover, and a very slow zoom on the feature photograph. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box.

## Rules

- Use only the fictional brand, copy, product names, prices, and contact details written in this prompt. Invent no further products, collections, claims, or destinations.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, borders, and placeholder fills. Photographic tones beyond those values are described in words and mixed from the measured colours at partial opacity, or shown as labelled placeholder panels.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. The re-capture described in the motion table rendered product-card, quick-add, image, popup, and mobile-sidebar timings, but it did not render the navigation underline, the mega-menu reveal, or the feature zoom, so the measured stylesheet values still govern those three built motions. Where a duration or animated property is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing or effect.
- Build no announcement marquee, no hero carousel, and no loader; none of those motions was recorded. Build no chat or promo pop-up either: popup and chat-widget timings were rendered in the re-capture, but they belong to overlays that are deliberately not reproduced. Build no scroll reveal: a staggered product-card timing was rendered, but its animated property was not recorded, so cards are built fully visible rather than given an invented entrance effect.
- Respect reduced-motion preferences: when reduced motion is requested, show the mega-menu and underline changes instantly and disable the feature photograph zoom.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@lumopenda.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero photograph".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000000: primary text, the wordmark, buttons, and the darkest placeholder panels.
- Near-black #1C1C1C: secondary headings and deep neutral surfaces.
- Mid grey #505050: the promo bar ground and quiet secondary text.
- Soft grey #7B7B7B: muted labels, captions, and hairline details.
- Electric lime #D5F100: the announcement bar, the guide band, navigation hover colour, and the handwritten-style size note.
- Pale lime #D4EE56: a lighter lime tint for small accents beside the electric lime.
- Off-white #EFEFEF: the lightest panel tone, mixed toward white for the navigation bar and page ground.

Colour beyond these values — the mint green knit, navy strap, and yellow stars in the hero photograph; the purple suede, brown flap bag, and black belt bag in the feature section; the pink, red, mint, and neutral collection photographs; the lime green, pink, red, and white fluffy keychains in the collection banner — is described in words only and suggested with labelled placeholder panels mixed from the colours above at partial opacity. The overall impression is a white page with black text, grey at the very top, and lime used as a loud, cheerful band rather than a subtle accent.

Typography by character only, never by name. Everything is set in a clean, plain, neutral sans-serif. The wordmark and navigation items are spaced black capitals at a small size. Section headings are plain capitals, modest in size rather than oversized. Product names and prices are small regular sans-serif, with prices no bolder than the names. Footer links and the newsletter line are small regular text. One exception stands out: a handwritten-style lime script reading "L size" sits on the brown flap bag card; no script typeface was measured, so build it as plain lime text in the same sans-serif, slightly rotated if desired as a build decision, and invent no handwriting font. There is no serif and no monospace anywhere in the visible design.

## Promo bar

A grey bar in mid grey runs across the very top of the page, holding one centred line of small pale text: "Free Shipping Over 240USD code | LUMOLOVE25". The bar is static and inert in the build: it carries no link, no close control, and no hover change, and it scrolls away with the page.

## Header and navigation

Beneath the promo bar stands a white navigation bar. At the left is the wordmark "LUMO PENDA" in spaced black capitals. In the centre sit the navigation items in small capitals, in this order: "☃️WINTER EDIT💜", "BEST", "NEW", "BAG", "PUFFSTAR", "STORE", "FAQ", "LUMO FEED", and "Express💛LUMO". At the right sit a country selector reading "Canada (CAD $)" and a row of small header icons, built as small text labels reading "Social", "Video", "Login", "Wishlist", "Search", and "Bag", because no icon artwork was recorded.

Hovering "BAG" opens a large mega-menu panel beneath the bar and turns the word "BAG" electric lime. The panel holds three columns headed "COLLECTION", "MATERIAL TYPE", and "SIZE GUIDE", with two product images on the right captioned "NEW EVERYDAY BAG" and "ORBIT IN FLAP". No column link items were recorded, so the three columns show their headings only; invent no links beneath them. The two product images are labelled placeholder boxes. The mega-menu reveals on hover and on keyboard focus, using the measured timing in the motion table. Hovering a navigation item also grows a thin underline beneath it, and the item text turns lime with no transition, because no duration was measured for that colour change. One honest wrinkle: hovering "BEST" was seen to show no dropdown and no colour change, while the measured hover colour rule exists generally; the build applies the underline and lime hover to navigation items generally, including "BEST".

"BEST" links to the best-collection view described below, as a build device so the second view is reachable. Every other navigation item, the country selector, and the header icon labels render as static, inert text; their destinations were not verified, and none of them navigates, opens a menu, or submits anything.

## Announcement bar

Directly below the navigation bar runs a bright electric-lime bar holding one centred line of small black text: "⭐️The Winter Collection journey starts now!⭐️". The bar is built static. No scrolling marquee motion was confirmed and no marquee rule was measured, so the text rests still in the centre of the bar; do not animate it sideways, loop it, or duplicate it.

## Hero

The hero is one full-bleed photograph panel with no headline text, no button, and no caption overlaid on it — a photograph only. Build it as a large labelled placeholder box reading "Placeholder: hero photograph — a woman in a mint-green knit with a navy bag strap, yellow stars on a white wall, a black cat-face graphic over her hair, and a large yellow five-pointed star beside a smaller star". Suggest the composition with simple shapes only: a pale ground, a mint block for the knit, a navy diagonal for the strap, and yellow star shapes. No real person, logo, or photographic detail appears. The panel is static: no carousel slide change was observed and no slideshow rule was measured, so build no arrows, dots, autoplay, or crossfade.

## Best seller grid

Below the hero stands a section headed "BEST SELLER" in plain capitals, with "VIEW ALL" and a pair of small arrows at the side of the heading. "VIEW ALL" and the arrows render static and inert; their behaviour was not verified.

Beneath the heading, product cards stand in rows of four. Each card holds a square product photograph placeholder and a small heart icon at the top right of the photograph. No individual product names or prices for these homepage cards were recorded, so build no name and no price on them; the recorded names and prices appear only on the best-collection view. The number of cards was not recorded either, so build one row of four cards as a build device, each labelled "Placeholder: best seller product photograph", with placeholder tones suggesting purple, pink, red, and mint products. The hearts are inert; clicking them changes nothing and fills nothing in.

## Feature section

The next section is headed "FLAP ORBIT BAG L : NOW IN LARGE! ⭐️" in plain capitals. Below the heading, a large photograph placeholder occupies about two-thirds of the width on the left, labelled "Placeholder: feature photograph — a large purple suede bag". On the right, two smaller cards stack vertically: the upper card is labelled "Placeholder: feature photograph — a brown flap bag" and carries the text "L size" in lime as plain text, and the lower card is labelled "Placeholder: feature photograph — a black belt bag with yellow and green star charms".

Hovering the large feature photograph zooms it very slowly to 1.2 times its size, using the exact measured timing in the motion table; this zoom was measured in the stylesheet but is slow enough to be easy to miss, so do not speed it up, shorten it, or add a caption explaining it. The two stacked cards rest still. Nothing in the section is a link, and no price, button, or product description is built, because none was recorded.

## Collection links row

Below the feature section runs a row of six collection links, each a photograph placeholder with a caption beneath it, in this order:

- "FLAP ORBIT BAG"
- "PUFFSTAR⭐️"
- "BELT ORBIT BAG"
- "POCKET CARRY BAG"
- "THE BELT BAG"
- "POCKET CUP BAG"

Each placeholder is labelled "Placeholder: collection photograph" followed by its caption, and the six tones suggest lavender, pink, pale pink, blush, light grey, and tan products. The destinations were not verified, so all six render static and inert, with no hover zoom, underline, or colour change of their own.

## Guide band

A full-width electric-lime band follows, divided into three equal columns reading "MATERIAL GUIDE", "SIZE GUIDE FOR LAPTOP", and "STORE" in black capitals. The band is static, and the three items render inert; their destinations were not verified, and no icons, descriptions, or arrows are built beneath the headings.

## Footer

The footer stands on white with black text, in three columns. The first column lists "LUMO PENDA", "About Us", "LUMO FEED", "FAQ", "Contact", "Wishlist", and "My Page". The second column is headed "POLICY" and lists "Shipping & Returns", "Scam & Counterfeit", "Privacy", and "Terms of Service". The third column is headed "NEWSLETTER" and carries the line "Sign up to our newsletter and be the first to receive our latest updates.", an "E-mail" field, and a black button reading "SUBSCRIBE". No address was ever entered, so the field and button render static and inert; submitting nothing, validating nothing, and showing no success message. A quiet line may carry the contact address hello@lumopenda.example as inert text.

At the foot of the footer stand a row of payment marks, built as small labelled placeholder boxes reading "Placeholder: payment mark", because no payment artwork is reproduced, and the line "© 2026 - LUMO PENDA". All footer links render static and inert; their destinations were not verified.

## Best collection view

The second view is a best-collection page, reached from the "BEST" navigation item, with a "Back to Home" link returning to the homepage as a build device. It reuses the same promo bar, navigation bar, announcement bar, and footer as the homepage. Its own content opens with the heading "BEST" and a full-bleed banner photograph placeholder labelled "Placeholder: banner photograph — fluffy star keychains in lime green, pink, red, and white, each with a small face". Beneath the banner sits a single "Filter" control, shown static and inert; no filtering, sorting, or panel opening is built, because none was verified.

Below the filter, products stand in a four-column grid. Exactly five products are built, each with a square photograph placeholder, a heart icon labelled for wishlist use, the product name in small lowercase text, a "Sale price" line, and a black "Add to cart" button that renders static and inert:

- "pocket cup bag M veg black" — Sale price "$148.00 CAD"
- "( restock Dec 12) pocket carry bag L veg black" — Sale price "$182.00 CAD"
- "(restock Dec 13) pocket carry bag XL veg black" — Sale price "$194.00 CAD"
- "star puffstar eco fur neon" — Sale price "$21.00 CAD"
- "puffstar keychain eco shearling ivory" — Sale price "$17.00 CAD", marked "SOLD OUT"

Keep the slightly uneven spacing inside the first restock parenthesis exactly as written. The sold-out product keeps its heart, price, and button, with the "SOLD OUT" mark shown plainly; do not grey it out, disable it differently, or add a notify-me control, because none was recorded. The fifth product wraps onto a second row, leaving the rest of that row empty.

## §8A Motion Table

A rendered re-capture was completed at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering and scrolling in each pass. The desktop pass recorded 124 animations as started over a page height of 6005, and the mobile pass recorded 88 animations as started over a page height of 2740. Rendered desktop evidence includes a staggered product-card animation at 200 ms with ease-in-out and delays from 400 ms to 2798 ms, quick-add button opacity and transform transitions at 200 ms with ease-in-out, image and image-overlay animations at 600 ms linear, and modal and overlay in-and-out animations at 200 ms linear; that modal is a popup overlay and is deliberately not built. Rendered mobile evidence includes list-item animations at 1250 ms and 900 ms linear, sidebar panel animations at 1250 ms and 250 ms, a collapsible panel at 300 ms linear, chat-widget elements at 400 ms linear, and a social-feed pause button at 150 ms ease; the chat-widget elements are third-party and are excluded from the build evidence. The navigation underline at 200 ms, the mega-menu reveal at 250 ms, and the feature zoom at 8000 ms were not rendered in either pass — the only 250 ms mobile events belonged to the sidebar panel, not the mega-menu — so those three built motions still rest on measured stylesheet values, which rank next in the trust order. Unobserved behaviour stays not recorded rather than invented.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Navigation underline | Hover | Primary navigation item underline | Underline grows horizontally to full width beneath the item | 200 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; not rendered in the re-capture; built |
| Navigation item hover colour | Hover | Primary navigation item text | Text colour changes to electric lime | not recorded | not recorded | not recorded | not recorded | Measured colour, no measured duration; built as a plain instant change |
| Mega-menu reveal | Hover or focus on "BAG" | Dropdown mega-menu panel | Panel reveals beneath the navigation bar | 250 ms | 50 ms | ease-in-out | not recorded | Measured stylesheet value; not rendered in the re-capture (the mobile 250 ms events were the sidebar panel); built. It was seen to open seemingly instantly, but the measured value governs |
| Feature image hover zoom | Hover | Large feature photograph | Image scales slowly to 1.2 times its size | 8000 ms | not recorded | cubic-bezier(.25,.46,.45,.94) | not recorded | Measured stylesheet value, fine-pointer and no-preference only; not rendered in the re-capture; built exactly as measured |
| Header transitions | not recorded | Header bar | Background, colour, border, and shadow transitions, with a faster transform transition | 200 ms / 200 ms / 200 ms / 200 ms / 150 ms | not recorded | ease-in-out for transform; otherwise not recorded | not recorded | Measured stylesheet value; no visible header change was assigned to it, so build no header motion from it |
| Header section transform | not recorded | Header section wrapper | Transform transition | 250 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; not assigned to an observed element; not built |
| Secondary navigation icon hover | Hover | Header icon strokes | Icon stroke colour changes to electric lime | not recorded | not recorded | not recorded | not recorded | Measured colour only; icons are text labels in the build, so not built |
| Product card image | not recorded | Product card photograph | Opacity transition | 100 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; no opacity change was observed or triggered; not built |
| Product card quick-add button | not recorded | Quick-add button on product cards | Opacity and transform transitions | 200 ms / 200 ms | not recorded | ease-in-out | not recorded | Rendered on desktop in the re-capture, matching the measured stylesheet value; no quick-add control appears in the recorded layout, so not built |
| Previous and next button | not recorded | Carousel-style previous and next controls | Opacity, transform, and visibility transitions | 150 ms / 150 ms / 150 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; no such control was observed; not built |
| Play button | not recorded | Play button | Transform transition | 200 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; no play button was observed; not built |
| Hot-spot ping | Automatic | Shop-the-look hot-spot marker | Ping animation, repeating in alternate direction | 2000 ms | not recorded | ease-in-out | ping | Measured stylesheet value; no hot-spot was observed; not built |
| Inline icon animation | Hover | Circular button icon | Icon animation running forwards once | 350 ms | not recorded | ease-in-out | animateIconInline | Measured stylesheet value; no such button was observed; not built |
| Progress bar | not recorded | Progress bar fill | Transform transition | 450 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; no progress bar was observed; not built |
| Timeline navigation | not recorded | Timeline navigation buttons | Opacity and font-size transitions, with an underline transform | 250 ms / 250 ms / 250 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value; no timeline was observed; not built |
| Shop-the-look fade | not recorded | Shop-the-look section backdrop | Opacity transition | 400 ms | not recorded | not recorded | not recorded | Measured stylesheet value; no such section was observed; not built |
| Magazine image hover | Hover | Magazine item photograph | Image transform on hover | 600 ms | not recorded | ease | not recorded | Measured stylesheet value; no magazine item was observed; not built |
| Widget spinner keyframes | Automatic | Third-party widget spinners | Two spinning loader animations | 800 ms / 700 ms | not recorded | linear | not recorded | The 700 ms social-feed spinner was rendered in both passes and the 800 ms value is a measured stylesheet value; both belong to third-party widgets; not built |
| Rendered image animation | not recorded | Product and overlay images | Animated property not recorded | 600 ms | not recorded | linear | not recorded | Rendered on desktop in the re-capture, distinct from the magazine hover value below; placeholders are built static, so not built |
| Mobile sidebar and list | not recorded | Sidebar panels, list items, collapsible panel, and back button | Animated properties not recorded | 1250 ms / 900 ms / 250 ms / 300 ms | not recorded | linear, with the 250 ms panel event at ease | not recorded | Rendered on mobile in the re-capture; the small-screen layout itself was not verified, so the build keeps a simple static menu and does not reproduce these timings |
| Social-feed pause button | not recorded | Third-party social-feed pause control | Colour, border, and shadow transitions, with a slower opacity transition | 150 ms / 200 ms | not recorded | ease | not recorded | Rendered on mobile in the re-capture; third-party control, not built |
| Header-adjacent rendered transitions | not recorded | Country selector, its popover and chevron, and the collection toolbar | Colour, popover, chevron transform, and toolbar top transitions | 200 ms / 200 ms / 200 ms / 150 ms | not recorded | ease-in-out for the selector colour and toolbar; ease for the popover and chevron | not recorded | Rendered on desktop in the re-capture; the selector and toolbar are inert in the build, so not built |
| Unattributed rendered animations | not recorded | Unnamed containers and a pseudo-element | Animated properties not recorded | 300 ms / 2000 ms | not recorded | linear | not recorded | Rendered in the re-capture but not attributable to any recorded element; not built |
| Announcement marquee | Automatic | Announcement bar text | Text scrolling sideways as a marquee | not recorded | not recorded | not recorded | not recorded | Not recorded — no measured rule and no confirmed movement; built static |
| Hero carousel | Automatic | Hero photograph | Slides changing | not recorded | not recorded | not recorded | not recorded | Not recorded — no measured rule and no slide change observed; built as one static panel |
| Product-card staggered animation | Load or scroll, not distinguished in the evidence | Product cards | Animated property not recorded | 200 ms | 400 ms to 2798 ms, staggered | ease-in-out | not recorded | Rendered on desktop in the re-capture; not built, because the effect itself was not recorded, so cards are built fully visible with no invented entrance |
| Load or entrance | Load | Whole homepage | Loader or whole-page entrance animation | not recorded | not recorded | not recorded | not recorded | Not recorded apart from the product-card stagger above; no loader was rendered; built fully visible |
| Chat and promo pop-up | Automatic | Chat widget and modal popup overlay | Chat elements animating, and a modal with its overlay animating in and out | 400 ms / 200 ms | not recorded | linear | not recorded | Rendered in the re-capture — chat-widget elements at 400 ms linear on mobile and modal/overlay in-and-out at 200 ms linear in both passes; third-party and popup overlays are deliberately not built |

No other motion exists in the build. The rendered product-card stagger, quick-add, image, mobile-sidebar, social-feed, header-adjacent, and unattributed timings above are recorded as evidence only and are not reproduced, and neither are the rendered chat and popup overlays. There is no marquee, no carousel, no parallax layer, no cursor follower, no page-transition effect, no counter animation, and no looping animation of any kind. The page's character is stillness punctuated by three small, exact responses: the 200 ms underline, the 250 ms mega-menu reveal after its 50 ms delay, and the almost imperceptible 8000 ms feature zoom.

## Responsive

Responsive behaviour was not verified. The rendered re-capture described in the motion table completed on mobile as timing evidence — 88 animations started over a page height of 2740 — but no mobile layout, breakpoint, or small-screen arrangement was inspected, so none is claimed as observed. Treat everything in this section as a build decision rather than a recorded fact.

On narrow screens, keep the promo bar and announcement bar to single centred lines, let the navigation items wrap or collapse behind a simple menu button that reveals them as static text, and keep the wordmark and the "Bag" label visible. Stack the best-seller cards two to a row, stack the feature photograph above its two cards, wrap the six collection links three to a row, stack the three guide-band columns, and stack the footer columns with the newsletter last. On the best-collection view, show the five products two to a row beneath the banner and filter control. The hero placeholder keeps its full-bleed width and a shorter height. Type sizes stay close to the desktop sizes, the mega-menu becomes a simple stacked panel, and nothing scrolls horizontally.

## What does not exist

- No checkout, cart drawer, account page, login flow, search results, or product detail page; every button and icon label is inert.
- No product names or prices on the homepage best-seller cards, and no more than the five listed products on the best-collection view.
- No mega-menu column links beneath the three headings, and no destinations for the navigation items, collection links, guide band, or footer links beyond the best-collection view and its return link.
- No announcement marquee, hero carousel, scroll reveal, loader, entrance animation, parallax, or looping motion.
- No chat pop-up, chat button, or promo modal, even though their timings were rendered in the re-capture; they are deliberately not reproduced.
- No filtering or sorting behaviour behind the "Filter" control, and no working wishlist hearts or newsletter signup.
- No banner, popup, badge, or consent prompt anywhere.
- No real photography, illustration, video, or audio; every visual is a labelled placeholder box, and no payment artwork is reproduced.
- No serif, monospace, or handwritten typeface in the visible design; the "L size" note is plain lime text.

## Build

Build one self-contained page plus the best-collection view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic sans-serif stack and the seven measured colours only. Lay the desktop page out as a single full-width column in the order specified: grey promo bar, white navigation bar, lime announcement bar, full-bleed hero placeholder, best-seller grid in rows of four, feature section with the large photograph left and two stacked cards right, six collection links in a row, lime guide band in three columns, and the three-column footer. Implement exactly three motions: the navigation underline growing over 200 ms with ease-in-out on hover, the navigation text turning lime instantly with no transition, the "BAG" mega-menu revealing over 250 ms with ease-in-out after a 50 ms delay on hover and focus, and the feature photograph scaling to 1.2 over 8000 ms with cubic-bezier(.25,.46,.45,.94) on hover where a fine pointer is available. Keep every other control static and inert, the announcement bar and hero perfectly still, and all sections fully visible without scroll-triggered effects. Under reduced-motion preferences, apply the underline and mega-menu changes instantly and disable the feature zoom.

## Verify

- The grey promo bar shows its shipping line, the white navigation bar shows the spaced wordmark, the nine navigation items, the country selector, and the six icon labels, and the lime announcement bar shows its winter line without moving.
- Hovering "BAG" turns the word lime and reveals the mega-menu with its three column headings and two captioned placeholder images after the measured delay; hovering any navigation item grows its underline over 200 ms.
- The hero is one full-bleed labelled placeholder with no headline, button, arrows, or dots, and it never changes.
- The best-seller section shows its heading, inert "VIEW ALL" and arrows, and one row of four square placeholder cards with hearts and no names or prices.
- The feature section shows its heading, the large purple placeholder on the left, and the brown and black stacked cards on the right, with "L size" in plain lime text; hovering the large photograph zooms it to 1.2 over a full 8000 ms.
- The six collection links, the three guide-band columns, and the three footer columns appear in order with exactly the copy specified, and the newsletter field, subscribe button, and payment placeholders are inert.
- The best-collection view shows its heading, fluffy keychain banner placeholder, inert filter control, and exactly five products in a four-column grid with the names, sale prices, hearts, inert add-to-cart buttons, and one "SOLD OUT" mark specified, plus a working "Back to Home" link.
- Only the seven measured hex values appear in the build, type is a plain sans-serif throughout, and no marquee, carousel, scroll reveal, chat widget, banner, popup, form submission, video, audio, external request, or real photograph appears anywhere.
- At a narrow width the page stacks as described with no horizontal scrolling, and under reduced motion the underline and mega-menu apply instantly and the feature zoom is disabled.

---
title: Fairway Reverie — Performance Golf Apparel for Men and Women
sourceUrl: https://headgolf.com/
siteType: Shopping & Retail
author: agot
tags: golf apparel, e-commerce, holiday sale, editorial campaign, product carousel
---

# Fairway Reverie — Performance Golf Apparel for Men and Women

## Role

You are a senior front-end engineer building a single-page e-commerce homepage for a fictional golf apparel label. Work from this specification alone. Every brand name, product name, person, campaign title, and sentence of copy here is invented; reproduce the invented copy where quoted and do not substitute real-world names, logos, photographs, prices in figures, or contact details. Product and campaign media are labelled placeholder boxes with stated aspect ratios. Amounts are written in words, never with currency symbols or codes.

## Goal

Build a commerce homepage that behaves like a magazine: a rotating announcement bar, a mega-menu header, a full-bleed holiday hero slideshow, a gift-tier strip, paired-set offers, an editorial campaign section, a category gateway, a product carousel with sale pricing in words, campaign and lookbook stories, a second paired-set block, and a dense footer with newsletter signup. The visitor should feel a seasonal sale immediately, understand the gift thresholds within seconds, and be able to browse men, women, campaigns, and fabrics from the header without leaving the page. Motion is retail-polished: announcement messages crossfade and slide, hero slides fade over one another, drawers glide, and hover states answer within a fifth of a second.

## Rules

- One homepage only. Category, product, campaign, and account links point to fairway-reverie.example paths; the cart drawer is a visual state with an empty-cart message, not a working checkout.
- All copy is the fictional copy supplied here. Sale percentages may appear as figures, for example thirty percent written as 30 percent, but money amounts are always words: seventy-seven, one hundred ten, two hundred, four hundred.
- Placeholder media only: labelled boxes naming the intended photograph, garment flat-lay, or campaign image. No external image requests, no images of real people, no logos.
- One hero slide is a video in the original design; represent it as a labelled video placeholder box with a pause control drawn in the corner, and do not autoplay anything with sound.
- Motion values are measured. Implement the durations and easings in the motion table as written and label evidence sources in code comments.
- Reduced-motion preferences stop the announcement rotation, hero autoplay, and drawer sliding; states change instantly and all content remains reachable.
- Keyboard access: mega menus open on focus as well as hover, drawers trap focus and close on Escape, carousel controls are real buttons with aria labels.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheets:

- White ground: #FFFFFF
- Pale grey section ground: #F6F6F8
- Light grey borders and fills: #EEEEEE and #DDDDDD
- Mid grey secondary text: #666666 and #555555
- Near-black ink: #111111 and #151515
- Pure black, header text and buttons: #000000
- Sale red: #A8323A, with deep accent #6B1D24 on a blush ground #F3E8E6
- Holiday wine: #97201F, with a brighter companion #A12A2B
- Warm cream editorial ground: #F4F1EA
- Teal accent from review and badge components: #108474
- Struck-through price grey: #6B6B6B
- Focus blue: #000F9F
- Error red: #ED0000

The page is overwhelmingly white and near-black; wine and sale red carry the seasonal campaign, cream carries editorial stories, and teal appears only in small trust badges. Buttons are black rectangles with white uppercase text; sale prices are sale red, regular prices struck through in grey.

Typography: a condensed grotesque for display in the spirit of a classic American sans, light and regular weights, with a clean humanist sans for body and prices. Base font size 16px. Hero display: clamp from 34px to 64px, uppercase, letter-spacing 0.02em, line-height 1.02. Section heading: 28px to 44px uppercase. Editorial heading size follows a fluid scale near calc(1rem + 2.25vw) on desktop. Body 15px to 16px, line-height 1.55. Navigation and buttons: 13px to 14px uppercase, letter-spacing 0.08em. Announcement bar: 12px uppercase. Prices: 15px, sale price weight 600.

Layout: full-bleed bands with an inner gutter of 15px on mobile and 40px from 960px. Product cards sit in a four-to-five column rail on desktop. Corner radius is small, mostly square corners with 4px softening on inputs; this label looks tailored, not rounded.

## §2 Announcement bar

A slim black bar across the very top rotates four messages: Holiday sale, 30 percent off everything; Free gift with every order, your choice; Buy a track jacket, get the jogger free; Choose a free polo or tee at two hundred, jacket at four hundred; and Free domestic shipping on orders of seventy-five and more. One message shows at a time, centred, white uppercase text, with a small close button at the right edge. Rotation is measured live: outgoing and incoming messages slide and fade with transform and opacity transitions of 750ms ease. Pause rotation on hover and on keyboard focus, stop it entirely under reduced motion, and remember dismissal for the session only.

## §3 Header and mega menus

Below the announcement bar, a white header: left navigation Men, Women, Journey, Fabrics; centre wordmark Fairway Reverie in black uppercase; right Account, Search, and Cart with a count reading (0). Hovering or focusing Men or Women opens a full-width mega menu with columns: All, Tops, Bottoms, Outerwear, Accessories, New Arrivals, Best Sellers, and the current season collection, Summer Fall 2026. Journey opens Campaigns, Lookbooks, and Stories columns listing invented entries: A Botanical Reverie, The Golfer Escape, Stories From the Southwest, Spring Summer 2027 Collection, Summer Fall 2026 Collection, Spring Summer 2026 Collection, Summer Fall 2025 Collection, and a tour ambassador story. Fabrics is a single link. Menu panels fade and drop a few pixels; the measured menu-hover keyframe animation runs 500ms. A search button opens a search drawer with an input and suggestion links Tops, Bottoms, Outerwear, Accessories. The cart button opens a right-side mini-cart drawer: heading Cart (0), empty message Your cart is empty, a Close button, a View shopping bag button, and status lines for refresh and update errors kept visually hidden until needed. The drawer content wrapper fades with opacity 500ms ease-in-out, measured live; the panel itself slides with the large transition token, 350ms ease-in-out. On mobile the header collapses to a burger labelled Menu, the wordmark, search, and cart; the burger opens a full-height drawer repeating the same navigation tree as accordions.

## §4 Holiday hero slideshow

A full-bleed slideshow, height near 78vh on desktop, with at least four slides crossfading at opacity 700ms ease, measured live on slide changes, with dot indicators 13px across and a Pause slideshow button. Slide one: eyebrow The Holiday Sale, display 30 percent off everything, line Free domestic shipping on seventy-five and more, button Shop the sale, over a labelled placeholder, Holiday fairway scene, wide photograph placeholder. Slide two: Free gifts with every order, choose one, with three tiers: a keychain or bandana with every order; a polo or tee at two hundred and more; a jacket at four hundred and more. Slide three: Buy one, get one free on selected items, button Shop the sets. Slide four: Extra 30 percent off holiday sale with any purchase with a free gift, heading Exclusive holiday selections, line Shop for a friend or for yourself, button Shop now. A further slide carries the video placeholder, labelled Campaign film, muted loop placeholder, with copy Everyone wants a partner who looks good and button Shop now, plus a complimentary jacket tier at four hundred and more and a complimentary polo tier at two hundred and more. Autoplay advances about every six seconds, pauses on hover, focus, or the pause button, and never advances under reduced motion. Slide copy fades up as each slide becomes active.

## §5 Editorial campaign band

On cream #F4F1EA, a split editorial block. Eyebrow: The game never looked better. Heading: Golf performance wear. Copy: Fabrics that elevate golf wear to new heights. Button: Discover now. Beside it, a tall placeholder labelled Campaign portrait on the fairway, photograph placeholder, aspect ratio 3 by 4. A small caption reads Pause slideshow is not needed here; keep the band still. Below, three gateway tiles labelled Shop All, Men, and Women, each with sub-links Tops, Bottoms, Outerwear, Accessories, and a placeholder image area. Tiles zoom their placeholder fill slightly on hover, transform 500ms ease.

## §6 Collection carousel

Eyebrow: Summer Fall 2026 Collection. Heading: Where performance meets personality. Copy: The season delivers effortless elegance with a playful edge. A horizontal product rail with previous and next buttons shows five invented products, each with a placeholder garment box, name, sale price in words, struck regular price in words, and a View Product link: Signature Polo, sale seventy-seven, regular one hundred ten; Stripe Knit Polo, sale eighty-seven and a half, regular one hundred twenty-five; Drawstring-Hem Polo, sale eighty and a half, regular one hundred fifteen; Knit Pleat Dress, sale one hundred ninety-nine and a half, regular two hundred eighty-five; Double Pleated Pants, sale one hundred twenty-two and a half, regular one hundred seventy-five. Cards lift subtly and the garment placeholder scales from 1 to 1.03 on hover over 500ms ease. The rail scrolls by one card width with each button press with smooth behaviour, and by native swipe on touch.

## §7 Campaign, lookbook, and story cards

Three editorial cards in a row on desktop, stacked on mobile, under a quiet heading row: Campaign, Journey, Lookbooks, Stories, with a Read All link. Card one, Campaign: A Botanical Reverie. Copy: Summer and Fall 2026 unfolds as a botanical reverie, where the fairway softens into a garden and golf becomes a journey through nature, character, and imagination. Link: Discover the collection. Card two, Lookbook: Coastal Reverie. Copy: An exploration of blooming fairways, ocean air, and life along the shoreline, inspired by the journey from lush greens to the water edge, capturing wild florals, coastal wildlife, and the rhythm of the sea through elevated performance apparel. Link: Read More. Card three, Stories: Tour Ambassador. Copy: Fairway Reverie is proud to welcome June Calloway as our first official tour ambassador. As a rising talent in the game, June embodies the passion, dedication, and modern spirit that define the next generation of golfers. Link: Read More. Each card carries a labelled placeholder, aspect ratio 4 by 5, and the whole card is a link to a fairway-reverie.example path.

## §8 Paired-set offers

Heading: Buy one, get one free. Sub-line: The paired bottom is free. Choose its size and color in your cart. Button: Shop all sets. Three set cards, each with two garment placeholders, a Bottom free badge, and prices in words. Technical Fabric Set: Track Jacket, sale one hundred eighty-nine, regular two hundred seventy; Jogger, free, valued at one hundred fifty-five; button Shop the set. Tape Set: Tape Track Jacket, sale one hundred seventy-five, regular two hundred fifty; Tape Joggers, free, valued at one hundred fifty; button Shop the set. Ruffle Top and Yoke Skirt: Ruffle Sleeveless Top, sale ninety-one, regular one hundred thirty; Yoke Pleat Skirt, free, valued at one hundred forty; button Shop the set. A closing line reads A gift from Fairway Reverie, exclusive holiday selections, it comes with our warmest thanks. Hovering a set card raises it 4px over 250ms ease-out and underlines its button.

## §9 Footer and newsletter

A near-black footer with four link columns. Shop: Mens, Womens, Accessories. About: Journey, About us, Careers. Connect: Contact Us, Affiliates, Instagram, Youtube. Support: FAQs, Returns and Exchanges, Wholesale. A currency and language selector lists options in words only, such as English with domestic pricing, English with northern pricing, French with northern pricing, and English with island pricing, with no symbols or codes. Newsletter block: heading Join our newsletter, email input labelled Email Address, Subscribe button, and the line Thanks for contacting us. We will get back to you as soon as possible, shown after a fictional submit, plus a consent sentence naming the privacy policy and terms. Legal row: Terms and Conditions, Privacy Policy, and the line Fairway Reverie is operated under licence by Alder Fairway Management. Copyright 2026 Fairway Reverie. All rights reserved. Contact email care@fairway-reverie.example with no telephone number anywhere.

## §8A Motion Table

Evidence labels: CDP means recorded running in a real browser engine during capture; CSS means measured in served stylesheets but not triggered during capture; JS means a literal in served scripts. Rendered CDP values win over declared values.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Timer, about every five seconds | Announcement messages, transform and opacity | Outgoing slides up and fades out; incoming slides in and fades in | 750ms each, no delay | ease | Fixed bar, not scroll linked | Vanilla class rotation; free alternative is the same rotation with CSS transitions | First message static, close button still works | CDP, thirty-five events recorded across rotations |
| Autoplay timer and dot click | Hero slides, opacity | Active slide opacity 1, others 0, crossfade | 700ms | ease | Not scroll linked; pauses off-screen | Swiper fade effect; free alternative is a vanilla crossfade with the same timing | No autoplay, manual dots only, instant swap | CDP, eight slide events recorded |
| Cart open and close | Mini-cart drawer content, opacity; panel, transform | Content fades in; panel translateX 100 percent to 0 | Opacity 500ms; panel 350ms | ease-in-out both | Locks body scroll while open | Vanilla drawer; free alternative CSS transform classes | Instant open and close | CDP for opacity; CSS large-transition token 350ms ease-in-out for panel |
| Page load | Loading screen, opacity and visibility | Opaque overlay to transparent and hidden | 250ms | ease-in-out | Once on load | Vanilla class; free alternative is removing the overlay | Overlay removed immediately | CDP, two events; excluded from the genuine-motion count as a loader artefact |
| Hover and focus | Mega menu panel, opacity and transform | Hidden, translateY 8px to visible at rest | 500ms keyframe animation | ease family, keyframes named menu-hover | Not scroll linked | CSS keyframes; free alternative opacity and transform transitions | Instant panel | CSS keyframes measured twice; hover state not isolated during capture |
| Hover | Header icons and links, background-color and colour | Transparent to pale grey fill | 200ms | ease-in-out | Not scroll linked | CSS; free alternative is the same CSS | Colour change only | CDP one icon event plus CSS small-transition token 200ms ease-in-out |
| Hover | Call-to-action buttons, background and label | Fill sweeps or darkens; one measured keyframe set named cta-hover | 1000ms keyframe; standard button transitions 200ms to 300ms | ease-in-out | Not scroll linked | CSS; free alternative background transition 250ms | Instant colour change | CSS |
| Hover | Product and set cards, transform | Scale 1 to 1.03 on media; card lift 4px | Media 500ms; lift 250ms | ease for media, ease-out for lift | Not scroll linked | CSS; free alternative is the same CSS | No scale or lift | CSS |
| Scroll into view | Editorial blocks, opacity and transform | Fade up 20px | 750ms paired opacity and transform in one component; other reveals 500ms | ease | Once on entry | GSAP with ScrollTrigger detected in bundle; free alternative IntersectionObserver plus CSS | Instant appearance | CSS and JS library detection; scroll reveals not isolated in capture |
| Ambient | Decorative background layer, transform | Slow drift loop | 30000ms | linear, infinite | Continuous | CSS keyframes named animateAmbient; free alternative is the same keyframes | Static | CSS |
| Accordion open | Mobile menu sections, grid-template-rows | Collapsed row to expanded row | 300ms | ease-out | Inside drawer | Alpine-style collapse; free alternative CSS grid rows transition | Instant expand | CSS plus Alpine detected in bundle |
| Form feedback | Newsletter and gift messages, opacity and transform | Hidden to visible with a small rise | Short fade-in keyframes near 1000ms in one component, 200ms opacity and visibility in another | ease-in-out | Not scroll linked | Vanilla class; free alternative CSS transitions | Instant message | CSS |
| Carousel buttons | Product rail, scroll position | One card width with each press | Browser smooth scrolling, no fixed duration | Native | Horizontal only | Swiper for hero, native scroll for rail; free alternative scroll-snap | Instant jump | JS, Swiper detected; rail behaviour inferred from markup |

Declared versus rendered easing: stylesheet tokens declare a small transition of 200ms ease-in-out and a large transition of 350ms ease-in-out, and the browser rendered ease-in-out for the cart fade and header icon exactly as declared. Announcement and hero transitions rendered as plain ease at 750ms and 700ms respectively, longer and softer than the tokens; implement the rendered values. Three reduced-motion mentions exist across component stylesheets; apply a global reduced-motion rule regardless. Review-star and spinner animations from third-party widgets, including an 800ms linear spin, are not part of this design and must not be built.

## Responsive

The dominant breakpoint is 960px, used across the theme, with secondary steps at 768px, 992px, and 1420px, and max-width rules at 767px and 768px. Below 960px the header collapses to burger, wordmark, search, and cart; mega menus become accordion drawers; the hero display drops toward 34px and gift tiers stack; editorial splits stack with media first; the product rail shows one and a fraction cards to hint swiping; story and set cards stack full width; footer columns wrap two by two, then one. Gutter is 15px on mobile, 40px from 960px. A mobile capture pass was unreliable because the page streams slowly and the body was not ready when measured, so mobile behaviour here is derived from the media queries, not observed; verify on a real device-width viewport during the build. Touch targets at least 44px; hover-only states must have tap equivalents.

## What does not exist

No working checkout, no payment form, no account login, no order tracking, no size guide modal, no quick-add buttons on cards, no review stars on the homepage, no live chat, no cookie banner in this replica, no blog index beyond story cards, and no telephone number. Prices never appear as figures and never with currency symbols or codes. The cart count stays at zero; adding items is out of scope. The video slide is a placeholder with a drawn pause control, not an embedded player.

## Build

Build as a static page with a small script: announcement rotator with pause and dismiss, mega menus with hover and focus handling, search and cart drawers with focus traps, a hero crossfade slideshow with dots and pause, a scroll-snap product rail, mobile accordion navigation, and IntersectionObserver reveals. A Swiper-style library may drive the hero; a vanilla crossfade with identical 700ms ease timing is equally acceptable and lighter. GSAP-style scroll reveals are optional; IntersectionObserver plus CSS transitions reproduce the measured values without a dependency. Keep placeholder media as styled boxes with role img and aria labels, keep the loading overlay minimal and removable without script, and ensure the announcement bar and hero are usable before any script runs.

## Verify

Check each item before calling the build done. Announcement messages rotate with a visible 750ms slide and fade, pause on hover, and dismiss cleanly. Hero slides crossfade over about 700ms, dots track the active slide, and pause stops autoplay. Mega menus open on hover and keyboard focus and close on Escape. Cart drawer fades its content over about 500ms, traps focus, and shows the empty message. Product rail scrolls by one card and every price is written in words with no currency symbol or code anywhere on the page. At 390px wide there is no horizontal scrollbar, navigation is behind the burger, and gift tiers stack. With reduced motion emulated, nothing rotates, autoplays, slides, or loops, and all copy is readable. Search the built page for any real-world brand, product, or person name and confirm none appears; confirm every link and email uses the example domain; confirm no telephone number exists.

Honest caveats for the builder: this specification was assembled from served code and an automated browser-engine capture, not from a human browsing session. The page loads slowly enough that early capture variants timed out or found an empty body; genuine motion was recorded only after a longer wait with hover and click interaction, which is why announcement, hero, cart, and icon timings are labelled CDP while mega-menu, card, and reveal timings remain CSS or JS measured. The loading-screen fade was recorded but excluded from the genuine count as a loader artefact. One hero slide is a real video in the served code and is specified here as a labelled placeholder. Mobile behaviour is derived from media queries because the mobile capture pass did not settle.

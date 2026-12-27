---
title: Norraine
sourceUrl: https://aligne.co/
siteType: Fashion & Beauty
author: tole
tags: womenswear, e-commerce, product-grid, split-cards, editorial
---

# Norraine

## Role

You are a front-end developer building the one-page homepage for Norraine, a fictional contemporary womenswear label designed in a fictional east-end studio district. The page is a commerce homepage, not a brand manifesto: a rotating announcement bar, a sticky header with mega-menu navigation, a full-bleed campaign hero, then an alternating rhythm of four-product grids and two-up split campaign cards, an editorial journal block, and a link-heavy footer. Cart, search, quick-buy and back-in-stock drawers sit over the page. In live order the page is: announcement bar; sticky header; campaign hero headed "All signs point to celebration"; "New arrivals" product grid of four; split cards for "The party edit" and "Winter sale — now up to 60% off"; "Sale" product grid of four marked-down pieces; split cards for "Trending now" and "Sale coats"; knitwear product grid of four under "Don't even mind the cold"; split cards for gift cards and festive delivery; "The Fitting Room" journal block with three story cards; and the footer. That is the whole page. Add nothing beyond it: no lookbook gallery, no size-guide page, no checkout, no account dashboard, no chat widget and no second page — every link is an in-page anchor or a .example address and goes nowhere.

## Goal

One self-contained page that feels like a sharp fashion storefront: white ground, deep-chocolate ink, one cobalt-blue interactive accent, extended uppercase grotesque headlines with wide letter-spacing against small monospace body text, square corners, hairline rules, and photography represented everywhere by labelled placeholder panels. Product cards carry badges, colour names, prices and a small cobalt quick-add square; campaign cards overlay a title and an underlined call to action on a tall image. Motion is restrained and measured: the announcement messages cross-fade, hero lines rise from behind masks, campaign imagery drifts with a scrubbed parallax, drawers and the mobile menu slide, and hovers recolour to cobalt in a quarter second. Every timing in §8A comes from rendered capture, measured stylesheet values, or script literals; anything not recorded there rests settled. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, prices, copy and contact details in this prompt. No real brand, retailer, person, place or product name appears anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, overlays, borders and placeholder fills; translucency of those values is allowed.
- Type is described by character only. Do not name or load any proprietary font; use a generic extended grotesque sans stack for headings and a generic monospace stack for body text.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax or reveals beyond the rows given.
- Respect reduced-motion preferences: show everything settled at once, stop the announcement rotation and parallax, and open drawers and menus instantly.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@norraine.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: campaign photograph, model in sequinned midi dress".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind; the announcement bar is a store message strip, not a consent prompt, and has no accept or dismiss control.
- Prices, badges and colour names are fictional display text. There is no working basket, checkout, search index or stock system; drawers show their empty and form states only.
- Keep product names, prices and section order consistent wherever they repeat.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep chocolate #24170f: primary ink — body text, headings, header and footer text, announcement-bar ground, borders, solid buttons and the quick-view strip.
- White #ffffff: page ground, header and footer ground, text on chocolate, button labels and drawer grounds.
- Cobalt blue #0073ff: the interactive accent — link and button hover fills, header link hover, quick-add plus icon, spinner stroke and badge text.
- Beige #be9d7b: warm placeholder panel fills for campaign imagery.
- Calico cream #e7dcd1: pale placeholder panel fills and quiet section tints.
- UI grey #e1e1e1: hairline dividers, disabled borders and secondary placeholder fills.
- Off-white #f4f4f4: lightest placeholder fills and drawer footer tint.

No other colour appears: no sale red (markdowns are shown by struck-through prices and text badges, not colour), no link blue beyond the cobalt above, no gradient except a translucent chocolate overlay darkening campaign imagery toward the text. Hover states are expressed by the cobalt accent, underlines and small movements, not by new colours.

Typography by character: headings use an extended grotesque sans — wide letterforms, even stroke — always uppercase with letter-spacing of about 0.1em and line height 1. Heading sizes step 14, 15, 22, 30 and 38 px, the top three shrinking to 18, 24 and 30 px below the tablet step; product-grid titles sit at 25 px bold. Body text uses a monospace sans character at 11, 13 and 14 px with line height 1.4, regular 400 with medium 500 and bold 700 for emphasis; navigation and prices are uppercase monospace at about 14 px. Hierarchy comes from the extended-versus-monospace contrast, uppercase and spacing — never from colour variety or serifs.

Layout character: full-bleed campaign sections alternating with padded product grids; side padding about 15 px on mobile rising to 40–50 px on desktop; grid gutters 10 px on mobile and 30 px on desktop; section block padding 40 px rising to 60 px. Corners are square everywhere — buttons, cards, drawers and placeholder panels are sharp rectangles, with circles reserved for small carousel dots and icon buttons. Buttons are at least 183 × 44 px, uppercase monospace, 1 px bordered, transparent or chocolate-filled, turning cobalt on hover. Favour dense commerce rhythm: image, title, price, repeated without decorative whitespace.

## Announcement bar

A slim chocolate strip across the very top, white uppercase monospace text centred, carrying three rotating store messages in order: "Free standard delivery on orders over £150", "Winter sale now live — shop now", and "Order by midday on the 23rd for festive delivery | Free next-day delivery over £150". One message shows at a time and the strip cross-fades between them (timing in §8A); small previous/next arrows flank the message. The strip has no close button and no consent wording. It sits above the sticky header and scrolls away with the page top, while the header below it sticks.

## Sticky header and mega menus

The header is sticky at the top, white ground, about 56 px tall, laid out as three columns: navigation left, wordmark centre, actions right. The wordmark reads "NORRAINE" in extended uppercase grotesque, about 143 px wide on desktop and 114 px on mobile. Desktop navigation, uppercase monospace 14 px, reads in order: "New arrivals", "Shop", "Collections", "The Fitting Room", "Our story". "Shop", "Collections", "The Fitting Room" and "Our story" open mega-menu panels listing, respectively: shop categories (Shop all, Sale, Coats & jackets, Knitwear, Blazers, Dresses, Tops, Trousers, Tailoring, Denim, Jeans, Co-ords, Leather, Skirts, Shorts) with a seasonal column (Winter sale, Partywear, Winter coats) and a collections column (The icons, Trending now, Gifts, 9-to-9 dressing, Winter 26 collection); collection links (Gifting, The icons, Trending now, Discover all); journal stories (the three story titles from the journal block below); and story links (About us, Women in sport, Our stores, Gift card). Mega-menu promotion images scale slightly on hover (timing in §8A). Right-side actions are search, account and bag icons with a "(0)" count, plus an "Update country/region" control on wide screens. Hovering any header link recolours it cobalt; a transparent-over-hero variant slides a white backing panel down on hover or once stuck (timing in §8A). On mobile the navigation collapses to a hamburger at the left; the wordmark stays centred and search and bag remain.

## Mobile menu

Pressing the hamburger opens a full-height white menu panel sliding in from the left beneath the header (timing in §8A), its two bars morphing toward a cross. The panel lists "New arrivals", "Shop", "Collections", "The Fitting Room" and "Our story" as large rows; rows with children slide a sub-panel in from the left carrying the same category, collection, story and about links as the mega menus, with a back row at its top. Below the rows sit "Login", "Get help", "Contact us" and "Update country/region". Closing reverses the slide. All links are inert .example or in-page anchors, and under reduced motion the panel appears instantly with no slide.

## Campaign hero

The hero is a full-bleed campaign image with text overlaid, represented by a labelled placeholder panel: "Placeholder: festive campaign photograph, model in evening tailoring under string lights". A translucent chocolate overlay darkens the image so white text stays legible. The copy block, centre aligned within 15 px mobile and 50 px desktop padding, reads: a small subheading "Written in the threads", the headline "All signs point to celebration" in large extended uppercase grotesque, and an outlined white button "Discover now" that fills white and turns chocolate on hover. On entry the subheading fades to partial opacity, headline lines rise from behind line masks, and the button fades in (timings in §8A); the background image drifts in a scrubbed parallax as the section passes (behaviour in §8A). There is no price, product tag or scroll indicator in the hero.

## New arrivals product grid

A white section with a header row: the title "New arrivals" in 25 px bold extended uppercase at the left and an underlined "Shop now" link at the right. Below, four product cards in a row on desktop (two columns on mobile), each card a tall placeholder panel with a badge, product name, colour names where relevant and price in small monospace:

1. "Placeholder: model wearing indigo denim maxi dress" — badge "New in" — "Maren denim maxi dress" — £168.00.
2. "Placeholder: model wearing cream borg waisted jacket" — badge "Back in stock" — "Cleo borg waisted jacket" — £198.00.
3. "Placeholder: folded satin pyjama set in red and black" — colours "Red / Black" — "Hana & Hugo pyjama set" — £188.00.
4. "Placeholder: model wearing waisted knot blazer" — badge "New in" — "Dara waisted knot blazer" — £194.00.

Each card carries a small white quick-add square with a cobalt plus at its lower corner, and on hover-capable devices hovering a card swaps to a second placeholder view, reveals image dots and slides a chocolate quick-view strip up (timings in §8A). Card text is left-aligned, names in regular monospace, prices beneath.

## Split cards — party edit and winter sale

Two tall campaign cards side by side on desktop, stacked with a 12 px gap on mobile, each a full-bleed placeholder image with overlaid white text near the bottom: left, "Placeholder: partywear campaign, sequinned dresses at a dinner table", kicker "Shop partywear", title "The party edit"; right, "Placeholder: winter coats campaign in falling snow", kicker "Shop sale", title "Winter sale — now up to 60% off". Each card is one large inert link with an underlined call to action; a small quick-add thumbnail button may sit at the top corner of a card. Mobile uses a 4:5 crop of the same placeholder. No prices appear on these cards.

## Sale product grid

The same grid pattern headed "Sale" with an underlined "Explore now" link, four marked-down pieces showing struck-through original and reduced prices, colour names in uppercase monospace, and a "Sale" badge:

1. "Placeholder: model wearing faux-fur collar wrap coat" — colours "Black / Navy / Grey" — "Greta faux fur detachable collar wrap coat" — was £294, now £204.99.
2. "Placeholder: model wearing satin party midi dress" — "Lena satin party midi dress" — was £184, now £90.99.
3. "Placeholder: model wearing ponte waisted blazer" — colours "Black / Navy / Oxblood / Lime green / Cobalt blue" — "Bria ponte waisted blazer" — was £114, now £33.49.
4. "Placeholder: model wearing satin sash mini dress" — "Selma satin sash mini dress" — was £168, now £82.99.

Quick-add squares, hover second view, dots and quick-view strip behave exactly as in the new-arrivals grid.

## Split cards — trending now and sale coats

A second two-up split pair in the same format: left, "Placeholder: trending tailoring campaign on a city street", kicker "Shop now", title "Trending now"; right, "Placeholder: long wool coats campaign against a stone wall", kicker "Shop outerwear", title "Sale coats". Underlined calls to action, white overlaid text, 4:5 mobile crops, no prices.

## Knitwear product grid

The grid pattern again, headed with the kicker-style title "Don't even mind the cold" and section label "Knitwear" with an underlined "Explore now" link, four knits:

1. "Placeholder: model wearing fairisle knitted cardigan" — badge "New in" — "Brin fairisle knitted cardigan" — £168.00.
2. "Placeholder: model wearing cobalt crew-neck knit" — badge "Back in stock", colours "Cobalt blue / Red" — "Dio crew neck knit" — £128.00.
3. "Placeholder: model wearing quarter-zip jumper" — badge "Back in stock", colours "Bio green / Camel" — "Enna quarter zip jumper" — £128.00.
4. "Placeholder: model wearing fairisle wrap knit cardigan" — badge "New in" — "Margo fairisle wrap knit cardigan" — £188.00.

## Split cards — gift card and festive delivery

A third split pair: left, "Placeholder: gift card held against a ribboned parcel", kicker "Shop gift card", title "Can't decide? Let them"; right, "Placeholder: courier parcel with festive ribbon at a doorway", kicker "Discover more", title "Get it in time for the holidays". Same overlay, underline and crop treatment as the earlier pairs.

## Journal block — The Fitting Room

An editorial section headed "The Fitting Room" with a short paragraph: "Creating collections, making connections, and building confidence are at the heart of what we do. The Fitting Room is a space for highlighting all the hard work — our newest campaigns, collaborations, and the women who wear them." An underlined "Discover more" link follows. Beneath, three story cards in a row on desktop, stacked on mobile, each a placeholder image with an uppercase kicker and title and an "Explore" link:

1. "Placeholder: winter event guests in evening tailoring" — "Norraine winter event" — "A Norraine night out in the city".
2. "Placeholder: two friends laughing in party dresses" — "Her kind of night" — "For our party people".
3. "Placeholder: portrait of a bronze-medal athlete in tailoring" — "Big moves, good company" — "Mara's story".

Story imagery carries the slow hover treatment in §8A. There are exactly three stories, no dates, no author names and no comment counts.

## Drawers — bag, search, quick buy, notify

Four overlay drawers slide over the page from the side on a dimmed backdrop (timing in §8A), each white with a close control and square corners. The bag drawer is headed "Bag (0)" and reads "Your bag is currently empty." with a "Start shopping" button and a "You may also like" row of placeholder product thumbnails. The search drawer holds a single search field with placeholder text "Search" and an empty results area. The quick-buy drawer shows a loading line, then a product placeholder, size options, quantity stepper and an "Add to bag" button, all inert. The notify drawer is headed "Notify me when available", explains "We'll email you as soon as this is back in stock.", and contains a size line, an email field, a checkbox labelled "Send me other news, sales, and offers too", a submit button, and the reassurance "We won't spam you. You'll only get notified about this product."; its success and error lines ("You're all set" / "Something went wrong") exist as hidden states only. Pressing Escape or the backdrop closes a drawer. No drawer submits anywhere real; forms post to .example addresses.

## Footer

The footer closes the page on white with chocolate text, generous padding (45 px mobile, 65 px desktop), and columns of uppercase monospace links under bold letter-spaced titles. Columns in order: an about column (About Norraine, Our stores, Creator programme, The Fitting Room, Shop all, New arrivals, Gift card); "Customer care" (Delivery & returns, Returns portal, Find your size, EU right of withdrawal); "Follow" (Instagram, Pinterest, TikTok, Newsletter); and an "Update country/region" control. On mobile the columns become collapsible rows with plus indicators. A bottom bar carries "© 2026 Norraine. All rights reserved." and legal links "Terms of service", "Privacy policy", "Cookie policy" and "Do not sell my information", all .example, plus the contact line hello@norraine.example. A back-to-top control appears after scrolling one viewport and smooth-scrolls to the top (behaviour in §8A). The footer repeats once only in this build.

## §8A Motion Table

Rendered captures at desktop 1440 × 900 and mobile 390 × 844 loaded the full page (about 9392 px tall on desktop, 10546 px on mobile) and recorded 529 started animations on desktop and 585 on mobile; after excluding consent-banner and spinner artifacts (3 on desktop, 97 on mobile, none replicated), 526 genuine desktop and 488 genuine mobile animations remain. The dominant rendered family in both viewports was the 250 ms cubic-bezier(0.104, 0.204, 0.492, 1) hover/state transition across product cards, quick-view strips, dots and links, with 200 ms image fade/filter transitions, the 10 ms linear announcement cross-fade, 300 ms header backing/logo transitions, and 1000 ms lazy-image fades. Script literals supply the hero line reveals and parallax; measured stylesheet values supply drawers, menus and accordions. Rows state only what those sources support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Announcement messages cross-fade | Rotation and arrows | Announcement slides, opacity swap | 10 ms | not recorded | linear | Rendered capture both viewports; measured inline stylesheet rule |
| 2 | Hero subheading fades in | Section top reaches viewport centre | Subheading, opacity 0 to 0.6 | 750 ms | 0 ms | not recorded | Script literals |
| 3 | Hero headline lines rise | Same entry trigger | Headline line masks, rising 100% of line height, 80 ms stagger | 800 ms plus 80 ms per extra line | 0 ms | not recorded | Script literals |
| 4 | Hero paragraph lines rise | Same entry trigger | Paragraph line masks, 20 ms stagger | 800 ms plus 20 ms per extra line | 0 ms | not recorded | Script literals |
| 5 | Hero button fades in | Same entry trigger | Button opacity, offset by accumulated line time | 500 ms | derived from rows 2–4 | not recorded | Script literals |
| 6 | Campaign image parallax | Scrolling through section | Background image translating -8% to 8% | not recorded (scroll-scrubbed, scrub value 1) | 0 ms | none (linear) | Script literals |
| 7 | Lazy video fades in | Media loaded | Video panel opacity 0 to 1 | 1000 ms | 0 ms | ease | Measured stylesheet |
| 8 | Header backing panel slides down | Hover or stuck state | White panel behind transparent header | 300 ms | 0 ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured stylesheet |
| 9 | Header logo cross-fade | Header state change | Light wordmark opacity | 300 ms | 0 ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured stylesheet |
| 10 | Link and button hover recolour | Hover | Colour, background and border to cobalt | 250 ms | 0 ms | ease on buttons; cubic-bezier(0.104, 0.204, 0.492, 1) on links | Measured stylesheet |
| 11 | Mega-menu promotion image scales | Hover | Promotion image to scale 1.05 | 500 ms | 0 ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured stylesheet |
| 12 | Product card hover swap | Hover on hover-capable devices | Primary image fades out revealing second view; dots fade in | 250 ms | 0 ms | linear for dots; cubic-bezier(0.104, 0.204, 0.492, 1) for swatches | Measured stylesheet |
| 13 | Quick-view strip slides up | Card hover | Chocolate strip from below card edge | 250 ms | 0 ms | linear | Measured stylesheet |
| 14 | Journal image hover drift | Hover | Story image transform/opacity | 1000 ms | 0 ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured stylesheet |
| 15 | Mobile menu slides in | Hamburger press; reverses on close | Menu dialog from -100% horizontal, fading | 300 ms slide; 400 ms fade | 0 ms | ease | Measured stylesheet |
| 16 | Mobile sub-panel slides in | Category row press | Sub-panel from -100% horizontal, fading | 300 ms slide; 400 ms fade | 0 ms | ease | Measured stylesheet |
| 17 | Hamburger bars morph | Menu opening | Bars transform and fade | 200 ms | 0 ms | ease | Measured stylesheet |
| 18 | Drawer slides in | Bag, search, quick-buy or notify trigger | Drawer panel transform; backdrop darkens | 500 ms panel; 500–700 ms backdrop | 0 ms | ease | Measured stylesheet |
| 19 | Drawer footer fades | Drawer state change | Drawer footer opacity and visibility | 300 ms | 0 ms | ease | Measured stylesheet |
| 20 | Footer accordion indicator | Column title press on mobile | Plus indicator and sub-menu | 250 ms | 0 ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured stylesheet |
| 21 | Accordion height animation | Disclosure press | Panel height to content height | 600 ms | 0 ms | not recorded | Script literals |
| 22 | Image fade-in on load | Image loaded | Lazy images opacity and filter | 200 ms | 0 ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured stylesheet |
| 23 | Back-to-top smooth scroll | Pressing control after one viewport of scroll | Page scrolls to top | not recorded | 0 ms | not recorded | Script literal smooth scroll only |
| 24 | Announcement rotation interval | Continuous | Message advance timing | not recorded | not recorded | not recorded | No interval value measured; cross-fade is row 1 |
| 25 | Loading spinner | Quick-buy loading state | Circular spinner rotation and dash | 1400 ms, infinite | 0 ms | linear rotation; ease dash | Measured stylesheet keyframes |

No other motion exists in this specification. There is no marquee in the announcement bar as built (the messages cross-fade), no counting-up statistics, no page-transition effect, and no scroll-jacking. Anything not listed rests in its final state, and under reduced-motion preferences every row above must settle at once, with the announcement rotation, parallax and spinner stopped.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 and mobile 390 × 844 — with measured stylesheet steps concentrated at 768 px and 1068 px, plus product-grid steps at 992 px and minor steps at 750, 901, 1190 and 1280 px. Intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: announcement messages centred with arrows; header navigation visible with mega menus, account and country controls shown, wordmark about 143 px; hero copy padded 50 px; product grids four across with 12 px column gaps and 60 px section padding; split cards two across on a 12-column grid, each spanning six; journal stories three across; footer columns side by side. At narrow widths: header navigation hides behind the hamburger below 1068 px, wordmark about 114 px, account and country controls hide; hero padding 15 px and heading sizes step down; product grids two across with 4 px column gaps and 40 px section padding; split cards stack full width with 4:5 mobile crops and 12 px gaps; journal stories stack; footer columns become collapsible rows. The announcement bar, quick-add squares, badges and prices remain at every width. The build may choose its own breakpoint values within the measured steps as long as no width breaks, overlaps or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No checkout, payment form, account dashboard or order tracking anywhere; the bag drawer shows its empty state only.
- No lookbook, size-guide page, store locator map or blog index; journal stories are three inert cards.
- No search results index, filters or sorting; the search drawer is a field and an empty area.
- No consent or cookie banner of any kind, and no popup, toast, chat widget or award badge.
- No embedded real photography, video, audio, map or social feed; every image is a labelled placeholder panel.
- No colour beyond the seven measured values; markdowns use struck-through prices, not a sale colour.
- No second page: shop, collections, story and legal links are inert anchors or .example addresses.
- No form validation, success message or real submission; notify and newsletter forms are fields and buttons only.
- No real brand, retailer, person, place, product or price details anywhere; every name and price is the fictional one given here and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the announcement rotation, mega menus, mobile menu and sub-panels, hero line reveals and parallax, product-card hover states, drawers, footer accordions and back-to-top. With scripting disabled, the announcement messages stacked readably, header, hero, all three product grids, all split cards, journal stories and footer must still read correctly, and drawer contents must remain reachable as plain sections or hidden without breaking layout. Load no external fonts, images, scripts or stylesheets. Use a generic extended grotesque sans stack for headings and a generic monospace stack for body text. Use only the seven measured hex values; never write any other colour as hex. Render every photograph as a labelled placeholder panel. Keep all copy, product order, prices, badges and addresses exactly as written. Honour reduced-motion preferences by settling everything immediately and stopping all loops.

## Verify

Check the finished page against this list before calling it done:

- The page opens on the chocolate announcement bar cross-fading its three messages above the sticky header and campaign hero, with no consent banner, badge or popup.
- Desktop navigation opens mega menus with the listed categories; the mobile hamburger slides the menu and sub-panels in at the §8A timings.
- The hero headline lines rise from their masks, the subheading settles at partial opacity, the button fades in, and the background drifts with scroll.
- The three product grids show four fictional products each in order, with badges, colour names, prices, struck-through markdowns in the sale grid, quick-add squares and hover second views.
- The three split-card pairs show party edit/winter sale, trending now/sale coats, and gift card/festive delivery with overlaid titles and underlined calls to action.
- The journal block shows its paragraph and exactly three story cards.
- Bag, search, quick-buy and notify drawers slide over a dimmed backdrop and close on Escape or backdrop press; the bag reads empty with a zero count.
- The footer carries its four link groups, country control, legal .example links and copyright line, collapsing to accordions on mobile, and back-to-top smooth-scrolls.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling, overlap or clipped text, and reduced motion settles everything with loops stopped.
- No external request, embedded media, consent banner or real name exists anywhere, and every address ends in .example.

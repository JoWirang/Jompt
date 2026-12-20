---
title: Mundara Oral System
sourceUrl: https://www.koppen.co/
siteType: Health & Wellness
author: tole
tags: oral-care, e-commerce, product-system, serif-editorial, ingredient-list
---

# Mundara Oral System

## Role

You are a front-end developer building the homepage of Mundara, a fictional oral-care brand that sells one complete mouth-care system rather than a single tube of toothpaste. The page is a single long shop homepage and nothing else: a thin free-shipping banner across the very top, a small cream menu box fixed at the top-left corner with a bundles tile beside it, a full-bleed hero photograph with a large white serif headline at the lower left, a press-logo strip, a four-column best-sellers product grid on white, a system section pairing a narrow text column with a large flat-lay photograph, three routine set sections with lettered component buttons, a full-bleed product band, a featured-ingredients section with a name list on the left and a large photograph and description on the right, a press quote with a next control, a large statistics row, a repeat of the three set cards, and a footer with customer care, social, and newsletter columns. There is no second page, no product detail view, no cart drawer, no checkout, and no account area; every control that was not verified stays a quiet inert label.

## Goal

The page should feel like a calm bathroom shelf photographed for a design magazine: white ground, pale green accents, one cream panel, grey-blue and pale grey photography, a dark green tube and a brown bottle doing the colour work inside the imagery, and large light elegant serif headlines floating over quiet space. Commerce is present everywhere — prices sit inside the add-to-cart buttons, ratings sit under product names, sets carry struck-through and sale prices — yet nothing shouts. The rhythm is editorial first and transactional second: banner, hero, press names, products, philosophy, routines, ingredients, proof, statistics, sets again, footer. Every photograph is a labelled placeholder box in the described tones; no real product photography, logo artwork, or press masthead is loaded.

## Rules

- Use only the fictional brand name, product names, press names, quote, person, and copy written in this prompt. Invent no further products, ingredients, claims, reviews, prices, or contact details.
- No hex colour values appear anywhere in the build. No colour was ever measured for this design, so the palette is described in words only and realised with named colour words and opacity mixes; do not introduce hex values for backgrounds, text, borders, shadows, gradients, tags, or placeholder fills.
- Type is described by character only, never by name: a large light elegant serif for headlines, small widely spaced capital sans-serif for navigation, tags, and buttons, and small plain sans-serif for body text.
- Motion follows the motion table exactly. Rendered capture measured one house timing — 300 ms, no delay, cubic-bezier(0.85, 0, 0, 1) — for the banner fade, the bundles-tile hover, and the header and menu-row height and opacity changes on scroll, and those are built at exactly that timing. Everything else stays untimed: the press strip stands still, sections rest settled and fully opaque, and the dark add-to-cart bar across the bottom of a product photo appears instantly on hover with no transition, because its timing was never recorded.
- The lettered set buttons, the press quote next control, the banner close mark, the about label, and every footer and newsletter control are inert. Their behaviour was not verified, so they do nothing when chosen and lead nowhere.
- No newsletter pop-up is built, even though one was seen during observation; the footer newsletter column is the only newsletter element. No banner, badge, chat widget, or consent prompt appears anywhere on the page.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero photograph — oral-care products on a glass shelf against a grey-blue wall".
- Truncated lines end with an ellipsis exactly as written in this prompt. Do not complete them into tidy sentences.
- Respect reduced-motion preferences: under reduced motion the measured 300 ms fades and header changes are removed and every element rests settled and fully opaque, and the instant hover bar remains instant.

# Replica Specification

## §1 Palette and type

No measured hex values exist for this design, and none may be invented. The palette, in words only, is: white as the background throughout the main page; pale green for the free-shipping banner across the top and for the small best-seller tags on product cards; cream for the small menu box fixed at the top-left; grey-blue and pale grey inside the photography, from the hero wall to the pale product-photo backgrounds; a dark green toothpaste tube and a brown mouthwash bottle as the saturated objects inside the placeholder imagery; and dark, near-black text and button bars resting on the white ground. A dark red tone belonged to a pop-up that is not built, so it appears nowhere in the page. Hairlines, secondary text, and struck-through prices are the dark text colour at partial opacity over white; no further colour is introduced. The overall impression is a white page washed with pale green and cream, interrupted by large grey-blue photographic fields.

Typography by character only, never by name. Headlines — the hero line, section headings, set names, the press quote, and the large statistics — are set in a large, light, elegant serif with generous line spacing and no bold weight anywhere. Navigation labels, tags, buttons, prices inside buttons, and the small section eyebrows are set in a small plain sans-serif in capitals with wide letter spacing. Body copy, benefit lines, ingredient descriptions, and footer links are set in a small plain sans-serif at a comfortable reading size, sentence case, left aligned. The contrast between the airy serif and the tracked-out capital sans is the whole typographic system; nothing is set in a monospace face and nothing is italicised for decoration.

## Free-shipping banner

Across the very top of the page runs a thin pale green banner, full width, holding one centred line of small capital sans-serif text: "All orders above $75 USD receive free shipping". At the right end of the banner sits a small close mark, an "×". The close mark is inert: it was never tested, so choosing it does nothing and the banner never dismisses. The banner scrolls away with the page rather than sticking, and nothing else lives in it — no countdown, no code, no second message rotating through.

## Menu box and bundles tile

Fixed at the top-left corner, overlapping the hero, sits a small cream menu box: a compact rectangular panel with the wordmark "MUNDARA" at its top in spaced capitals, then the labels "Shop All" and "About" stacked beneath it, and a cart count "(0)" as the last line. Immediately to the right of the box sits a separate small tile reading "Shop Bundles". The box stays fixed in place while the page scrolls beneath it. Every label in and beside the box is inert: "About" in particular leads to no second view, because no distinct about content was ever verified, and the cart count never changes. There is no search field, no account icon row, and no hamburger control; the little cream box is the entire navigation.

## Hero

The first screen is a full-bleed photograph, built as a labelled placeholder box reading "Placeholder: hero photograph — oral-care products on a glass shelf against a grey-blue wall", in grey-blue and pale grey tones with a dark green tube and a brown bottle among the products on the shelf. At the lower left of the photograph, in large white light serif, stands the headline "The World's First Oral Care System", with the smaller line beneath it: "8 products designed for every part of your mouth." Beneath that sits a small white button with dark spaced-capital text: "Shop All Products". The button is inert. Nothing else overlays the hero: no badge, no rating stars, no scroll indicator, and the headline never moves, fades, or parallaxes.

## Press-logo strip

Directly under the hero, on white, runs a press strip introduced by the small spaced-capital label "As Seen In", followed by nine fictional publication names in a single row in their own quiet wordmark styles, rendered as plain text: "The Interiors Journal", "Mode Weekly", "The Strategist's Shelf", "Mintel Row", "Beauty Ledger", "The Matter Report", "Monograph", "The Future Shelf", and "Gloss Quarterly". On the observed page this strip scrolled continuously to the left in a slow loop, the names repeating; because no duration or easing was ever recorded, the build stands the strip still in one static row, all nine names visible, with no marquee movement invented. The names are inert labels, not links.

## Best sellers

The first commerce section opens on white with the serif heading "Best Sellers" and, beside or beneath it, the small spaced-capital note "Save 15% with Sets". Below stands a four-column product grid. Each card holds a pale grey product photograph placeholder, an optional pale green tag, the product name, a one-line benefit, a star rating with a review count, and a full-width button carrying the price. The four products, in order, are:

- "The System" — benefit "For Total Mouth Care", rating "5.0" with "(8)" reviews, button "Pre-Order $265.00", and a "Sold Out" note on the card.
- "Mint Toothpaste" — benefit "Gently Whitens & Fluoride-Free", rating "4.9" with "(27)" reviews, button "Add To Cart $25.00", a pale green "Best Seller" tag, and a small "Protect" label.
- "Mint Mouthwash" — benefit "Oral pH Support & Alcohol-Free", rating "4.8" with "(20)" reviews, button "Add To Cart $35.00".
- "Healthy Mouth Mints" — benefit "Enamel & Remineralization Support", rating "5.0" with "(10)" reviews, button "Add To Cart $18.00".

Hovering a product card reveals a dark bar across the bottom of its photograph carrying the same add-to-cart text and price; the bar appears instantly with no transition, because the observed reveal was fast but never timed. The buttons themselves are inert and add nothing to any cart. Beneath the grid, centred, sits the spaced-capital label "View All Products", also inert. No filters, sort controls, or quick-view panels accompany the grid.

## The system

The next section pairs text with photography. In a narrow left column on white: the small spaced-capital eyebrow "The System", the large light serif heading "Oral Care For Your Whole Mouth", a paragraph of small plain sans beginning "Oral care is the most consistent health routine we have. Twice daily, 730 times per year, and over 5…" — ending with that ellipsis exactly — and a quiet button reading "Create Routine", inert. Filling the right two-thirds of the section is a large flat-lay photograph placeholder labelled "Placeholder: flat-lay photograph — the full product system arranged on pale grey stone", in pale grey tones with the dark green tube and brown bottle among the arranged pieces. The column and the photograph sit side by side with generous white space; nothing overlaps and nothing animates in.

## Routine sets

Three set sections follow, one routine at a time, each built the same way: a large product photograph placeholder, the set name in serif, a one-line promise, a row of lettered component buttons, and a buy button carrying a struck-through price and a sale price. The three sets are:

- "Detox Set" — promise "Remove Buildup For Deeper Clean", lettered buttons "a. Copper Tongue Scraper + Holder", "b. Stone Holder", "c. Oil Pull", and "d. Beaker", and the button "Buy Set ( $83.00 $71.00 )" with the first price struck through.
- "Protect Set" — promise "Strengthen & Protect", its own lettered component buttons in the same a-to-d pattern, and the button "Buy Set ( $80.00 $68.00 )".
- "Support Set" — promise "Sustain & Repair", lettered component buttons in the same pattern, and the button "Buy Set ( $74.00 $63.00 )".

The lettered buttons are inert labels: whether choosing one changes the displayed product image was never verified, so the photograph never changes and no component is ever highlighted as selected. The buy buttons are likewise inert. The exact component lists for the second and third sets were not transcribed, so their lettered buttons carry the same quiet a-to-d pattern with short generic component labels in the same register, treated as build assignment rather than recovered fact.

## Full-bleed product band

After the sets, a full-bleed photograph placeholder spans the whole width, labelled "Placeholder: product photograph — toothpaste tube and mouthwash bottle on a bathroom shelf", again in grey-blue and pale grey with the dark green and brown packaging. Overlaid on the photograph, in white, stand two product names — "Mineral Daily Toothpaste" and "Alcohol-Free Mint Mouthwash" — and a small spaced-capital "Shop" link. The link is inert. Nothing else overlays the band: no price, no rating, no button border beyond the quiet text link.

## Featured ingredients

The ingredients section opens with the spaced-capital heading "FEATURED INGREDIENTS". On the left stands a vertical list of nine ingredient names in large light serif, in this exact order: "Hydroxyapatite", "Papain", "Clove Oil", "Xylitol", "Copper", "Neem", "Bromelain", "Coconut Oil", "Parsley". On the right, a large ingredient photograph placeholder labelled "Placeholder: ingredient photograph — pale mineral powder and green leaves on stone", with a description beneath it reading, in full: "A natural mineral clinically proven to help rebuild enamel and reduce sensitivity for stronger teeth", followed by the small spaced-capital label "Learn More", inert. The description shown belongs to the first ingredient; the other eight names are inert labels and choosing them changes neither the photograph nor the text, because that behaviour was never verified.

## Press and recognition

The press section opens with the spaced-capital heading "PRESS & RECOGNITION" and one large serif quote, ending with an ellipsis exactly as written: "“The mouth is central to overall health and must be maintained in more ways than just brushing the t…" Beneath the quote, the attribution "Dr. Mara Ellison" with the small spaced-capital line "FOUNDER OF ELLISON DENTAL" under it, and a small spaced-capital "NEXT" control. "NEXT" is inert: whether the quote advances was never verified, so the first quote is the only quote and it never changes. There are no dots, arrows, counters, or logos in this section.

## Statistics

A large statistics row follows on white: three figures in huge light serif, each with a small spaced-capital label beneath — "2x" over "PER DAY", "730x" over "PER YEAR", and "54,750x" over "OVER A LIFETIME". Beneath the row, a line of small plain sans begins "A habit practiced twice a day for a lifetime deserves more than cheap materials and conventional for…" and ends with that ellipsis exactly. The figures never count up, tick, or animate; they rest at their final values from the moment the section is reached.

## Repeated set cards

The three routine sets then repeat as a row of set cards with the same content as the set sections: "Detox Set" with "Buy Set ( $83.00 $71.00 )", "Protect Set" with "Buy Set ( $80.00 $68.00 )", and "Support Set" with "Buy Set ( $74.00 $63.00 )", each with its product photograph placeholder and promise line. This repetition is part of the page as observed, not a mistake to tidy away; the cards are inert in the same way as the sections above them.

## Footer

The footer closes the page on white in quiet columns of small plain sans. The first column is headed "Customer Care" with the labels "Contact Us", "FAQ", "Shipping & Delivery", and "Returns & Exchanges". The second is headed "Social" with "Instagram", "Substack", and "TikTok". The third is headed "Newsletter" with the line "Join for 10% off your first order", an email field labelled "Email*", a "Submit form" button, and a "Phone" label. A final row carries "© 2025 MUNDARA. All rights reserved." and "Site Credits". Every footer label and the newsletter field and button are inert: nothing submits, nothing navigates, and no confirmation message ever appears. The contact address for the fictional brand, if one is ever needed in copy, is hello@mundara.example and appears nowhere as a working link.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full page and hovering at each scroll step, with no consent control ever clicked. Both passes completed with no errors this time: 13 animations started on desktop and 13 on mobile, over page heights of 10,207 px and 8,582 px respectively, so the earlier timed-out, zero-event result is superseded. The headline finding is a single house timing: nearly every recorded transition runs 300 ms with no delay and cubic-bezier(0.85, 0, 0, 1) easing — the free-shipping banner fading in, the bundles tile changing background colour on hover, the header row changing height, and the sticky header and its side panel cross-fading in opacity as the page scrolls, with sampled opacity moving between 0 and 1 on both viewports. One thin underline element animated over 400 ms with the same easing, its trigger not isolated. A newsletter pop-up fade of 350 ms was also recorded, and a cart panel and its backdrop transitioned at the same 300 ms house timing; neither the pop-up nor any cart view is built, so both are recorded here and excluded from the build. Against the earlier observation table, the press strip's slow looping scroll and the product card's fast hover bar still produced no timed events and remain observed-but-untimed, section entrances still show no clear fade, and the lettered set buttons and press next control remain unverified. The build therefore uses the measured 300 ms timing only where capture measured it, and invents no timing anywhere else: the strip stands still, sections rest settled, and the hover bar appears instantly.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Press-logo strip scroll | Load | The press strip under the hero | The publication names scroll continuously to the left in a slow steady loop, the same names repeating; seen during observation, no timed event in rendered capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed, untimed; built as a static strip, no scroll invented |
| Product-card hover bar | Hover | A product card photograph, seen on the mouthwash card | A dark add-to-cart bar with price is revealed across the bottom of the photo, fast, under half a second by eye | Not recorded | Not recorded | Not recorded | Not recorded | Observed, untimed; built as an instant hover reveal with no transition |
| Newsletter pop-up appearance | Load or scroll | A newsletter pop-up panel | The pop-up fades in; recorded in rendered capture on both viewports | 350 ms | 0 ms | Linear at effect level, ease per keyframe | Opacity 0% to 100% | Measured in rendered capture; not built at all, by rule |
| Section entrances on scroll | Scroll | Page sections generally | Sections appeared as they were scrolled to; no clear fade was seen, and rendered capture recorded no section-entrance animation | Not recorded | Not recorded | Not recorded | Not recorded | Observed without clear effect; built settled and static |
| Set lettered buttons | Click | The a-to-d component buttons in each set section | Whether choosing one changes the displayed product image was never verified; no resulting motion was captured | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; built as inert labels |
| Press quote advance | Click | The "NEXT" control in the press section | Whether the quote advances was never verified; no resulting motion was captured | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; first quote only, control inert |
| Menu box and header row | Scroll | The cream menu box at the top-left and the header row carrying it | The box stays at the corner while the page scrolls beneath it, and the header row changes height as scrolling begins and ends | 300 ms | 0 ms | cubic-bezier(0.85, 0, 0, 1) | Height transition, no keyframes | Measured in rendered capture on both viewports; built at the measured timing |
| Banner dismissal | Click | The close mark on the free-shipping banner | Never tested; whether the banner dismisses is unknown | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; close mark inert, banner stays |
| Statistics count-up | Scroll into view | The three large figures | No counting motion was seen or captured; the figures rest at their final values | Not recorded | Not recorded | Not recorded | Not recorded | Not observed; built static |
| Hero and header cross-fade | Scroll | The sticky full-screen header and its side panel | As the page scrolls away from the top the header fades out while the side panel fades in, and the reverse on return; sampled opacity moved between 0 and 1 on both viewports | 300 ms | 0 ms | cubic-bezier(0.85, 0, 0, 1) | Opacity transition, no keyframes | Measured in rendered capture; built at the measured timing |
| Banner fade-in | Load | The pale green free-shipping banner | The banner fades from transparent to fully opaque on load | 300 ms | 0 ms | cubic-bezier(0.85, 0, 0, 1) | Opacity transition, no keyframes | Measured in rendered capture on both viewports; built at the measured timing |
| Bundles-tile hover | Hover | The bundles tile beside the menu box | The tile background colour changes on hover and returns on leave | 300 ms | 0 ms | cubic-bezier(0.85, 0, 0, 1) | Background-colour transition, no keyframes | Measured in rendered capture; built at the measured timing |
| Control underline | Not isolated | A thin underline beneath a header control | A one-pixel underline animates once; which control and trigger produced it was not isolated in capture | 400 ms | 0 ms | cubic-bezier(0.85, 0, 0, 1) | Two keyframes, 0% and 100% | Measured in rendered capture; trigger not recorded, not built as a separate effect |
| Cart panel and backdrop | Click | A cart panel and its dimmed backdrop | The panel height and backdrop opacity transition when the cart opens; no cart view exists in this build | 300 ms | 0 ms | cubic-bezier(0.85, 0, 0, 1) | Height and opacity transitions, no keyframes | Measured in rendered capture; not built, cart stays an inert count |

No other motion exists in the build: no parallax, carousel, counter, marquee, page transition, or scroll-driven scaling. The kinetic character of the page is quiet and measured — a still shelf of products under a fixed cream menu box, the banner, tile, and header moving only at the one recorded 300 ms house timing, and a single instant hover bar as the only other response to the pointer.

## Responsive

Responsive behaviour is honestly thin. The earlier observation covered one desktop viewport only. The rendered capture reached both a 1440 by 900 desktop viewport and a 390 by 844 mobile viewport far enough to locate the menu box, bundles tile, cart count, and product areas as hover and click targets at both sizes, which shows the same composition exists at phone width, and both passes completed over full page heights, but no arrangement, stacking order, or type size at small widths was verified beyond the same composition and the same measured 300 ms header and banner timing existing at phone width. Small-screen layout is therefore a build decision, not a recovered fact: keep the pale green banner and the fixed cream menu box with its bundles tile at the top-left, let the hero photograph fill the first screen with the serif headline at the lower left at a reduced scale, wrap the press names into quiet rows, stack the four product cards in one column in the same order with the instant hover bar becoming a permanently visible bar under each photo since touch has no hover, stack the system text above its flat-lay photograph, run each set section full width with its lettered buttons wrapping, keep the ingredients list above its photograph and description, stack the three statistics vertically, run the repeated set cards in one column, and stack the footer columns. Nothing scrolls horizontally at any width, and the measured 300 ms banner, tile, and header timing is identical at every size.

## What does not exist

- No second page: no about view, product detail view, cart, checkout, or account area exists, and "About" is an inert label.
- No scrolling press marquee in the build; the strip stands still because its timing was never recorded.
- No newsletter pop-up anywhere, despite one being seen during observation; only the footer newsletter column exists, and it submits nothing.
- No quote carousel advance; the first press quote is the only quote and "NEXT" does nothing.
- No image change behind the lettered set buttons and no description change behind the ingredient names.
- No working commerce: add-to-cart, pre-order, buy-set, shop, and view-all controls are all inert, and the cart count stays "(0)".
- No banner dismissal; the close mark does nothing.
- No hex colour values and no named typefaces anywhere in the build.
- No animation, transition, parallax, counter, or scroll reveal beyond the measured 300 ms banner fade, bundles-tile hover, and header height and opacity changes in the motion table; the only other pointer response is the instant hover bar on product cards.
- No real photography, logo artwork, or press mastheads; every image is a labelled placeholder box and every press name is plain fictional text.
- No banner, badge, chat widget, or consent prompt beyond the free-shipping banner itself.
- No audio and no video.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic light elegant serif stack for headlines, a small widely spaced capital sans for navigation, tags, and buttons, and a small plain sans for body text, with the palette in named colour words only — white ground, pale green banner and tags, cream menu box, grey-blue and pale grey placeholder photography, dark green and brown packaging inside the placeholders — and no hex value anywhere. Lay the page out in exact order: the pale green free-shipping banner with its inert close mark; the cream menu box fixed at the top-left carrying "MUNDARA", "Shop All", "About", and "(0)", with the "Shop Bundles" tile beside it; the full-bleed hero placeholder with "The World's First Oral Care System", "8 products designed for every part of your mouth.", and the inert "Shop All Products" button at the lower left; the static "As Seen In" strip with the nine fictional publication names; "Best Sellers" with "Save 15% with Sets" and the four product cards in order with their benefits, ratings, tags, and priced buttons, the dark add-to-cart bar appearing instantly on card hover, and "View All Products" beneath; the system section with its narrow left text column, truncated paragraph, inert "Create Routine" button, and large flat-lay placeholder filling the right two-thirds; the three set sections — Detox, Protect, Support — with promises, inert lettered component buttons, and buy buttons with struck-through and sale prices; the full-bleed product band with its two product names and inert "Shop" link; "FEATURED INGREDIENTS" with the nine-name serif list on the left and the photograph placeholder, mineral description, and inert "Learn More" on the right; "PRESS & RECOGNITION" with the single truncated quote, its attribution, and the inert "NEXT"; the statistics row "2x", "730x", "54,750x" with labels and the truncated line beneath; the three repeated set cards; and the footer with customer care, social, and newsletter columns and the copyright row. Only the measured motion animates: the banner fades in, the bundles tile changes background on hover, and the header row and header opacity change on scroll, each at 300 ms with cubic-bezier(0.85, 0, 0, 1) and no delay; every control is inert, and under reduced motion those transitions are removed.

## Verify

- The page opens with the pale green banner, the fixed cream menu box and bundles tile at the top-left, and the full-bleed hero placeholder with the white serif headline, sub-line, and inert button at the lower left.
- Scrolling passes, in order: the static press strip, the four best-seller cards with correct benefits, ratings, tags, and priced buttons, the system section, the three set sections with lettered buttons and struck-through prices, the full-bleed band, the ingredients list and description, the single press quote, the statistics row, the repeated set cards, and the footer.
- Hovering any product card shows the dark add-to-cart bar across the bottom of its photo instantly, with no fade or slide, and it vanishes instantly on leave.
- Nothing else moves at any point: no marquee, no section fade-in, no counter, no parallax; the only timed motion is the 300 ms banner fade, bundles-tile hover, and header height and opacity change on scroll, and the menu box stays fixed while the page scrolls. Under reduced motion even those rest settled.
- "About", "Shop All", "Shop Bundles", every buy and add-to-cart button, the lettered set buttons, the ingredient names, "NEXT", the banner close mark, and every footer and newsletter control do nothing when chosen.
- No hex colour value, named typeface, real photograph, pop-up, or consent prompt appears anywhere in the build.
- At 390 px wide the page stacks in the same order with the menu box still fixed, product cards in one column, and nothing scrolling horizontally.

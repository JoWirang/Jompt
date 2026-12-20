---
title: Noria Kitchen
sourceUrl: https://sakiproducts.com
siteType: Shopping & Retail
author: tole
tags: kitchen-appliances, kettles, product-grid, video-hero, ecommerce
---

# Noria Kitchen

## Role

You are a front-end developer building a two-view marketing and shopping site for Noria Kitchen, a fictional maker of copper-pot coffee makers, tea makers, and precision kettles based in the invented coastal city of Port Meridian. The primary view is a long homepage: a dark floating pill header, a full-screen hero panel with a centred text band near its base, a four-tile product category row, a four-column best-seller grid, four alternating large product feature bands, a press-logo strip, three review cards, a quality-commitment band, a dark newsletter band, and a dark footer. The second view, reached from the "Meet Noria" links, is a dark story page with a hero statement, four story section bands, and a frequently-asked-questions block whose first question stands open. Use only the fictional brand, product names, prices, press names, people, places, and copy written in this prompt. Add nothing beyond this specification: no account pages, no checkout, no search overlay, no blog index, and no chat widget.

## Goal

One self-contained page with two switchable views that feels like a quiet, premium kitchen ritual: black, white, and warm cream bands, large thin headlines, silver-grey kettle photography described as labelled placeholder panels, and small plain sans-serif body text. Motion is exact where it was measured in rendered capture: the header drops in from above the viewport edge, the hero text band rises and fades in, three concentric ping rings pulse endlessly behind a hero control, the products menu opens with a fading panel and a rotating chevron, category and product cards answer the pointer within a few hundred milliseconds, and a thin progress bar runs along the very top of the page during view changes. Where a duration was not recorded, the element rests in its final readable state. Load nothing external, embed no real photography or video, and play no audio.

## Rules

- Use only the fictional names, products, prices, and copy in this prompt; no real brand, retailer, publication, or place names anywhere.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Cream, white, black, silver, beige, and the warm red accent are described in words and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for scroll-triggered heading reveals, for the story-page accordion, or for any automatic carousel advance.
- Respect reduced-motion preferences: when reduced motion is requested, show the header, hero band, menus, and cards settled at once, stop the ping rings, and switch views instantly with no progress bar.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@noria-kitchen.example.
- Media are labelled placeholder panels naming what belongs there, for example "Placeholder: brushed-steel kettle pouring a thin stream, steam curling against a dark ground". No video element is built; hero and product media areas are still panels.
- No banner, popup, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Controls whose destinations are not specified render static and inert; do not invent destinations for them.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep teal-black #0C1D24: the darkest ground, the floating pill header field, the newsletter band, and the footer.
- Petrol #193B4A: secondary dark bands, the story-page ground family, and deep placeholder fields.
- Slate teal #34525F: quiet secondary text on light bands, hairlines, and muted placeholder tones.
- Forest slate #294540: the quality-commitment band ground and deep green-grey accents.
- Lagoon #0f4449: hover fields, active menu states, and mid-dark placeholder panels.
- Oxblood brown #2a0b0b: the dark brown story view, warmed further with partial-opacity overlays of the colours above.
- Signal blue #0078FF: a small measured accent reserved for focus outlines and the tiniest status marks only; it is never a band colour.

The page bands themselves read as black, white, and warm cream; kettle photography reads silver and grey on muted beige; the card hover field and the top progress bar read warm red. None of those photographic or accent colours carries a measured hex in this prompt, so describe them in words and mix them from the seven values above at partial opacity over white or black grounds. Do not introduce cream, beige, silver, or red hex values to paint them.

Typography by character only, never by name. Everything is set in a clean, light-to-regular plain sans-serif; there is no serif and no display face anywhere. Main headlines are large and thin with tight tracking, set at a calm reading hierarchy: the hero headline largest, feature-band headlines slightly smaller, section headings smaller again. Body text, navigation, prices, and footer links are small plain sans-serif. The wordmark is a short lowercase-feeling word set in the same sans at a modest weight. Eyebrow labels above feature headlines are small with wide tracking. Corners are generously rounded on the header pill, menu panels, category tiles, and product cards, and fully rounded on buttons and colour swatches.

## Header

A dark floating pill bar sits sticky at the top of the page, centred, with the wordmark "Noria" at its left, the items "Products", "Meet Noria", "Support", and "✦ Ritual Club" across its middle, and a cart icon at its right. On load the whole header enters from above: rendered sampling caught it starting about 84 px above its resting line and travelling down at the measured 300 ms timing after a 300 ms delay, easing plainly. Build that entrance once, on first load, on both views.

"Products" carries a small chevron and opens a menu panel beneath the pill: a wide, rounded, white panel, wider than the pill itself, fading and becoming visible at the measured 300 ms timing while its chevron rotates at the same 300 ms timing. Inside, category entries — "Kettles", "Tea Makers", "Pour Over", "Coffee Maker", "Coffee", and "Samovar" — sit as large text buttons; choosing a category reveals a nested panel that fades in from ninety-five percent scale at the measured 200 ms ease-out timing, holding rounded category tiles whose hover state answers within 200 ms with a darkening gradient field and lightening text, described in words and mixed from the measured colours. "Meet Noria" leads to the story view. "Support", "✦ Ritual Club", and the cart icon render static and inert. On narrow screens the pill compresses to the wordmark and a "Menu" button; the pill's background, border, and text colours crossfade at the measured 200 ms timing when its state changes, and the menu chevron rotates at 200 ms.

A thin progress bar, a few pixels tall, runs fixed along the very top edge of the viewport in the warm red accent described in words. During a view change its width and opacity animate at the measured 300 ms ease-out timing, filling quickly and then fading away; it is present in both the desktop and mobile captures, so build it on both.

## Hero

The hero is a full-screen still panel: a labelled placeholder describing a steaming brushed-steel kettle against a dark ground, steam rising in a slow curl. No video element is built and no headline sits over the upper part of the panel. Near the base of the hero, a centred text band holds the word "Noria" as a small heading, the headline "The Craft of Water, Perfected.", the line "From copper-pot coffee to precision kettles, we design appliances that bring ritual back to your kitchen.", and two pill buttons: "Shop Our Products", which renders static and inert, and "Meet Noria", which leads to the story view. The band enters on load rising about 105 px while fading from transparent, at the measured 300 ms timing after a 300 ms delay. Buttons answer hover with a soft double ring shadow at the measured 200 ms timing; the light button rings in translucent white, the dark button in translucent deep teal-black, both mixed from the measured palette.

Behind one hero control sit three concentric ping rings: circular outlines at thirty, twenty, and ten percent white, each scaling from its resting size to twice that size while fading from full opacity to nothing, looping endlessly at the measured 1000 ms linear timing. Two such ring groups were recorded, one in the hero and one repeated further down the page; build both, identical. The rings are decoration only and never intercept the pointer.

## Product category tiles

Below the hero, a row of four large category tiles: "Copper-Pot Coffee", "Tea Maker", "Kettles", and "Alder Gooseneck Kettle". Each tile is a rounded panel with a labelled placeholder image area and its name set large. On wide screens, hovering a tile floods its field with the warm red accent at the measured 300 ms colour timing while its heading and supporting line turn white at the same 300 ms timing; on narrow screens the tiles rest already in that flooded state with white text. The tiles render static and inert; they open nothing.

## Our Best Sellers

A section headed "Our Best Sellers" with a static "Shop Our Products" pill button, then a four-column grid of product cards on wide screens. The four cards, in order, all fictional:

1. "Selene Electric Kettle Pro" — $154.00
2. "Tea Maker" — $204.00
3. "Alder Gooseneck Kettle" — $109.00
4. "Copper-Pot Coffee Maker" — $139.00

Each card holds a labelled placeholder panel for the product photograph on a muted beige field, the product name, its price, a row of small round colour swatches, and an "Explore" link. On wide screens the swatch row rests hidden and fades in when its card is hovered, at the measured 300 ms opacity timing; a soft circular disc behind the card's control fades in at 300 ms while its label brightens from seventy percent to full opacity at the same 300 ms timing. "Explore" itself shows no separate hover change beyond the card's, and every "Explore" link and the section button render static and inert.

## Feature band: Selene Electric Kettle Pro

A large alternating band, image one side and text the other: a labelled placeholder panel for the flagship kettle, the eyebrow "The Selene Electric Kettle Pro", the headline "Precision Temperature for Every Cup.", and the line "Meet Selene — our flagship kettle." Small feature icons beside the text swap with a combined slide-and-fade: the outgoing icon translates vertically while fading at the measured 500 ms timing, and a companion panel scales between one hundred twenty-five percent transparent and full size opaque at the measured 300 ms timing. No automatic advance was recorded, so the swap happens only when the visitor chooses a feature, and the first feature rests shown.

## Feature band: Alder Gooseneck Kettle

The mirror layout of the previous band: placeholder panel for a slender gooseneck kettle pouring a thin stream, eyebrow "Alder Gooseneck Kettle", headline "Every Pour, On Purpose." The same measured icon-swap and panel-scale timings apply where feature controls appear; otherwise the band rests in its final readable state.

## Feature band: Copper-Pot Coffee

Alternating again: placeholder panel for a small copper pot foaming over gentle heat, eyebrow "Copper-Pot Coffee", headline "The Ritual, Perfected.", and the lines "Meet Noria." and "No ordinary brewing." The media area is a still panel; no video element is built.

## Feature band: Tea Maker

The final alternating band: placeholder panel for a glass tea maker with leaves unfurling, eyebrow "Tea Maker", headline "A Fresh Take On Tea". The media area is a still panel, and the band rests fully readable with no scroll-triggered reveal timing claimed.

## As Featured In

A quiet press strip headed "As Featured In", holding seven fictional publication names set as plain text wordmarks in a row: "HEARTH & VINE", "Homes & Hearths", "Hearthside", "Better Hearths & Gardens", "Fortune & Field", "The Morning Wire", and "The Ledger Review". No logos are drawn and no link leaves the page; the names rest static in slate teal on the light band.

## Loved by Coffee & Tea Drinkers Worldwide

A section headed "Loved by Coffee & Tea Drinkers Worldwide." with the rating line "★★★★★ 4.8 based on 1,400+ reviews" and three review cards in a row on wide screens. Each card carries a five-star row, a short fictional quotation, and a fictional first name with a fictional town:

1. "The Selene holds its temperature like it means it. My morning pour-over has never been this calm." — Marta, Port Meridian
2. "Copper-pot coffee the way my grandfather made it, without watching the stove like a hawk." — Emre, Larkspur Bay
3. "It is the first appliance I leave out on the counter on purpose." — June, Alder Falls

The cards rest static; no carousel, no auto-advance, and no hover timing was recorded for them.

## Our Commitment to Quality

A deep forest-slate band headed "Our Commitment to Quality", with the headline "Designed in Port Meridian." and the lines "No Plastic. No Compromise." and "Every Product, Tested in Our Lab." The text rests in its final state; no entrance timing is claimed for this band.

## Join the newsletter

A dark newsletter band headed "Join 24,000+ Coffee & Tea Lovers", with the headline "Get 10% Off On Your First Order", the line "Join our newsletter to stay up to date on features and releases.", and an email field with a pill submit button. The field renders inert: it accepts typing for appearance only, submits nothing, and shows no confirmation state. The contact address hello@noria-kitchen.example may appear as small print beneath the field.

## Footer

A dark footer on the deep teal-black ground. It holds the wordmark, the copyright line "2026 Noria Kitchen. All rights reserved.", and the link list: "Meet Noria", "Return Policy", "Shipping Policy", "Warranty Policy", "Video Guides", "Blog", "Wholesale", "Chat With Us", "Track Your Order", "Accessibility", "Warranty Registration", "Returns + Exchanges + Warranty", and "Glossary". Only "Meet Noria" leads anywhere, to the story view; every other footer link renders static and inert.

## Meet Noria (story view)

The second view is a dark brown page on the oxblood ground. It opens with the headline "The Soul of Tradition, Through the Eyes of Science", the paragraph "Everything at Noria began with one question: why does boiling water have to touch plastic? No one had a good answer — so we built one.", and a static pill button "Our Story ↓" that leads nowhere. Four story bands follow, each a heading over a short fictional paragraph and a labelled placeholder panel:

1. "A Doctor's Diagnosis" — a fictional founder, Dr. Ines Halden, notices how many kettles shed their linings into the water and starts sketching a plastic-free path for every drop.
2. "Same Roots, One Vision" — two fictional families, one from a copper-working town and one from a tea-growing valley, discover they have been asking the same question from opposite ends of the ritual.
3. "Plastic-Free: Not a Preference. A Decision" — every water path in every product is steel, glass, or copper, even where plastic would be cheaper and easier to mould.
4. "The Complaint-Free Product Philosophy" — each design is tested until the support inbox goes quiet, then tested again.

The view closes with a questions block headed "Questions? Answers." The first question, "Where are Noria products made?", stands open with a short fictional answer naming the invented Port Meridian workshop; the remaining questions rest closed. The accordion is inert: clicking a closed question changes nothing, and no opening timing was recorded. The same header, progress bar, and footer frame this view, and returning home is via the wordmark.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 1154 started animations on a page about 9237 px tall, and the mobile capture at 390 by 844 recorded 29 started animations on a page about 7681 px tall, both with no errors. The desktop count is dominated by repeated hover passes over the products menu and cards — the same 200 ms and 300 ms transitions firing again and again — so the table below lists each distinct measured behaviour once. The headline findings overturn the older static reading of this page: the header and hero band genuinely enter at 300 ms after a 300 ms delay, the ping rings loop at 1000 ms, the products menu, category tiles, and product cards all answer the pointer at 200–300 ms, feature icons swap at 500 ms, and the top progress bar animates at 300 ms on both viewports. Two stylesheet-measured loops from the older inspection — a 10000 ms linear marquee and a 5000 ms ease-in-out fade pulse — did not appear in either rendered capture, so neither is built. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Header pill | Header travels down from about 84 px above its resting line, after a 300 ms delay | 300 ms | ease |
| Load | Hero text band | Band rises about 105 px while fading from transparent, after a 300 ms delay | 300 ms | ease |
| Load (looping) | Ping rings, two groups of three | Each ring scales to twice its size while fading to nothing, endlessly; rings rest at thirty, twenty, and ten percent white | 1000 ms | linear |
| Hover / click | Products menu panel | Wide rounded panel fades and becomes visible beneath the pill; chevron rotates with it | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / click | Nested category panel | Panel fades in from ninety-five percent scale, origin at its top edge | 200 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover | Menu category tiles | Tile field darkens into a gradient and text lightens | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Category tiles (wide screens) | Tile field floods with the warm red accent; heading and line turn white | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Product card swatch row | Swatches fade in over the card on wide screens | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card control disc and label | Disc fades in behind the control; label brightens from seventy percent to full opacity | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Pill buttons | Soft double ring shadow grows around the button | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Feature icons | Outgoing icon translates vertically while fading; incoming icon takes its place | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Feature companion panel | Panel scales between one hundred twenty-five percent transparent and full size opaque | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| View change | Top progress bar | Thin bar fills along the top edge, then fades away; recorded on desktop and mobile | 300 ms | cubic-bezier(0, 0, 0.2, 1) |
| State change | Mobile header pill | Pill background, border, and text colours crossfade; menu chevron rotates | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Headings and product panels | No scroll-triggered reveal was recorded in either capture; everything rests in its final visible state | not recorded | not recorded |
| Load (stylesheet only) | Marquee element | Measured in stylesheet inspection at 10000 ms linear, but never seen moving and absent from rendered capture; do not build it | 10000 ms | linear |
| Load (stylesheet only) | Fade-pulse element | Measured in stylesheet inspection at 5000 ms ease-in-out, but never seen moving and absent from rendered capture; do not build it | 5000 ms | ease-in-out |
| Click | Story-page questions | First question stands open, the rest closed, accordion inert | not recorded | not recorded |
| Auto | Feature or review advance | No automatic advance recorded; features change only when chosen | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the homepage runs about 9237 px tall on desktop and about 7681 px on mobile, so the page is a long scroll at both sizes and the story view is shorter than the homepage. On wide screens the category tiles form one row of four, best sellers form a four-column grid, feature bands alternate image and text side by side, and reviews sit three across. On narrow screens the header compresses to wordmark plus "Menu" button with its measured 200 ms colour and chevron transitions, category tiles rest in their flooded accent state with white text, grids stack to one or two columns without horizontal scrolling, feature bands stack image above text, and the swatch rows rest visible rather than waiting for hover. The ping rings, hero entrance, and top progress bar behave identically at both sizes. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal the swatches, menu, or card controls.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only, and no video element of any kind.
- No marquee and no fade-pulse element, despite their stylesheet-measured timings; neither was seen moving.
- No scroll-triggered heading or image reveal animation; sections rest in their final visible state.
- No automatic advance for features, reviews, or any carousel.
- No working accordion on the story view; the first question stands open and the rest stay closed.
- No newsletter submission, confirmation state, account, cart drawer, checkout, or search.
- No destinations behind "Support", "✦ Ritual Club", the cart icon, category tiles, "Explore" links, or footer links other than "Meet Noria".
- No real brand, product, publication, person, or place names, and no addresses other than .example.

## Build

One self-contained page with semantic landmarks: a sticky header holding the pill navigation and products menu, a main region holding the hero, category tiles, best-seller grid, four feature bands, press strip, reviews, quality band, and newsletter band, a footer, and the story view as a second main region swapped in place. Custom properties for the seven measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly: header and hero entrances at 300 ms after a 300 ms delay, ping rings looping at 1000 ms linear, menu and card hovers at 200–300 ms, feature icon swaps at 500 ms, and the top progress bar at 300 ms ease-out on view change. The products menu opens on hover and on focus and click, closes on Escape, and returns focus to its button. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline in the signal blue, the page remains fully readable with scripting disabled because both views' content rests in its final state, and reduced-motion mode settles everything at once with the rings stopped.

## Verify

Check the finished page against this prompt: a dark floating pill header entering from about 84 px above its line at 300 ms after a 300 ms delay, with wordmark, "Products", "Meet Noria", "Support", "✦ Ritual Club", and cart icon; a products menu panel fading in at 300 ms with a rotating chevron, a nested category panel scaling from ninety-five percent at 200 ms ease-out, and menu tiles answering hover at 200 ms; a full-screen hero placeholder panel with the centred band rising about 105 px and fading in at 300 ms after 300 ms, holding the headline, line, and two pill buttons with 200 ms ring-shadow hovers; two groups of three ping rings scaling to double size and fading out at 1000 ms linear, looping; four category tiles flooding with the warm red accent at 300 ms on wide screens and resting flooded on narrow ones; four best-seller cards with the fictional names and prices, swatch rows fading in at 300 ms, and control discs and labels brightening at 300 ms; four alternating feature bands with 500 ms icon swaps and 300 ms companion-panel scaling, changing only when chosen; the press strip with its seven fictional names; three review cards under the 4.8 rating line; the quality band, inert newsletter field, and dark footer with only "Meet Noria" leading anywhere; the dark brown story view with its headline, four story bands, and inert questions block with the first question open; a thin top progress bar filling and fading at 300 ms ease-out on view change at both viewport sizes; only the seven measured hex values anywhere, with cream, beige, silver, and red carried by words and partial-opacity mixes; no marquee, no fade pulse, no video, no scroll reveals, no external media, no real names, and no addresses other than .example; and reduced-motion mode showing everything settled with the rings stopped.

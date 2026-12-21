---
title: Fizz Parade Drinks
sourceUrl: https://drinkmockly.com/
siteType: Food & Drink
author: tole
tags: non-alcoholic-drinks, bold-headlines, flavour-cards, party-brand, e-commerce
---

# Fizz Parade Drinks

## Role

You are a front-end developer building the website of Fizz Parade, a fictional maker of non-alcoholic party drinks from the invented coastal city of Port Solace. The build is one self-contained page with two views: the homepage as the main view, and an About view reached from the navigation and shown in place of the homepage, with a way back through the same navigation. The homepage is a loud stack of full-bleed colour blocks: a dark green ticker, a cream navigation bar, a split photographic hero, a bright red seasonal section, a giant pale lilac headline laid over two flavour photographs, two flavour cards, a dark green manifesto panel, a photo-and-text panel, three press quotes, a shop-all flavour row, a find-us section, and a dark green footer carrying a giant wordmark. The About view opens with that same giant wordmark in cream over a night-time street photograph, followed by a run of large headings, a closed how-to-drink accordion, and closing shop headings. There is no product page, no checkout, no working cart, no store locator, and no wholesale form in the build: those labels are present and styled, but their destinations were not recorded, so they stay inert.

## Goal

The page should feel like a street party printed on a poster. Heavy condensed capital headlines span the full width, colour arrives in flat saturated blocks — dark green, cream, bright red, pale lilac — and large photography does the persuading between the slogans. The voice is bold, playful, and party-forward, insisting at every turn that skipping alcohol never means skipping the fun, and it pointedly refuses wellness language: no health claims, no fashionable ingredients, no apology. Everything is big, legible, and unembarrassed. Motion, by contrast, is not part of the build at all: an earlier observation saw sections revealing on scroll, a giant headline drifting at a different rate from its photographs, a button changing colour on hover, and a navigation dropdown opening, but none of those timings was ever measured, and a later rendered capture could not complete, so every section rests settled and fully visible from the first moment. Every photograph is a labelled placeholder box; no real photography, logo artwork, or can design is loaded.

## Rules

- Use only the fictional brand name, flavour names, place names, quotes, credits, prices, and copy written in this prompt. Invent no further flavours, stockists, awards, or contact details.
- Keep the palette to the colours described in words in the palette section. No measured colour values exist for this design, so no hex values appear anywhere in the build, including shadows, gradients, borders, and placeholder fills; mix and shade the named colours in words and by eye instead.
- Motion must follow the motion table. Only the rendered-confirmed loops animate: the hero marquee, the scrolling gallery, and the repeated-line marquee, at exactly their §8A durations. No scroll reveal, parallax, hover colour change, dropdown, or popup is built. Keep every other element settled in its final readable state with no invented timing.
- The homepage and the About view are the only two views. The "About" navigation item switches to the About view and the homepage link switches back; "Shop", "Find Us", "Wholesale", and "Cart (0)" are inert labels because their destinations were not recorded.
- Only the two flavour cards written here exist. Do not add further flavours to the cards, the shop-all row, or anywhere else, and do not complete their deliberately cut-off description lines.
- The three manifesto columns are built empty, because their text was never recorded and must not be invented; the same applies to body copy for the photo-and-text panel beyond its headline.
- The About accordion is built closed and inert, showing its heading and four item labels only.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: photograph — a hand pouring a pink can".
- Respect reduced-motion preferences trivially: since nothing moves, the page is already still, and it must stay that way under every preference setting.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page. A newsletter popup was observed once in the original; it is never built, and its wording is not reproduced.

# Replica Specification

## §1 Palette and type

No measured colour values were ever recovered for this design, so the palette is described in words only and the build uses named colours matched by eye. Do not introduce hex values for any of them:

- Dark green: the ticker bar, the manifesto panel, the footer field, and the hero button ground.
- Cream, an off-white: the navigation bar, the page background between colour blocks, and all text set on dark green or bright red.
- Pale lilac, a soft lavender: the giant background headline over the flavour photographs, and nothing else in the settled build. An earlier observation saw it as the hero button's hover colour; that state is not built.
- Bright red: the seasonal section background, full-bleed and unapologetic.
- Pink and orange: present inside the photography only, suggested in the placeholder faces and labels, never as interface colours.
- Black: body text on cream. Cream text sits on dark green and on red; the two never swap.

The overall impression is a poster wall: cream ground, then green, then red, then lilac lettering over photographs, then green again, with black small text doing the quiet work between the shouts.

Typography by character only, never by name. Two voices carry everything. The first is a very heavy, condensed, slightly irregular capital letterform with a hand-drawn feel, used for every headline, the giant background line, the footer wordmark, and the About hero wordmark; headlines are set in all capitals, tightly spaced, and as large as the width allows. The second is a small, plain sans used for body copy, buttons, navigation, ticker text, quotes' attributions, and footer lines, in sentence case for sentences and capitals for labels. Nothing is set in a serif or a monospace face, no italic display treatment is used, and the contrast between the shouting capitals and the small plain text is the whole typographic system.

## Ticker

Across the very top runs a dark green bar with cream text reading "FREE SHIPPING ALWAYS. BECAUSE WE'RE EASY LIKE THAT." The line is centred, small, and plain, and the bar is built completely static: whether the original line scrolls sideways was never verified, so in the build it does not move, repeat, or loop. There is no close button, no second message, and no link in the bar.

## Navigation bar

Directly beneath the ticker, a cream bar carries the navigation in small plain text: "Shop", "About", "Find Us", "Wholesale", and "Cart (0)". Only "About" does anything — it switches to the About view, and from there the homepage link switches back. "Shop", "Find Us", "Wholesale", and "Cart (0)" are inert labels; their destinations were not recorded and no pages are built for them, and the cart count stays at zero forever because nothing can be added to it. An earlier observation saw a wide dropdown open when hovering "Shop", with two column headings and flavour and category links beneath them; the dropdown's contents beyond those headings were not recorded and its timing was never measured, so the build shows no dropdown at all and hovering the navigation changes nothing. There is no search field, account link, or call-to-action button in the bar.

## Hero

The hero is a split photographic panel. On the left, a person pours from a pink can; on the right, an alligator rests in profile; along the bottom right sits a row of cans. Build it as labelled placeholder boxes: "Placeholder: photograph — a hand pouring a pink can" on the left, "Placeholder: photograph — an alligator in profile" on the right, and "Placeholder: photograph — a row of bright cans" along the bottom right, their faces suggesting pink and orange in words and flat colour. Over or beneath the photographs, the headline in heavy condensed capitals: "NON-ALCOHOLIC PARTY DRINKS FROM PORT SOLACE." Beneath it, one button, dark green with cream text: "BRING THE PARTY HOME". The button is built in its resting state only; an earlier observation saw it turn pale lilac with dark text on hover, quickly, but that timing was never measured, so in the build hovering changes nothing and choosing the button goes nowhere, because its destination was not recorded. There is no subheading, price, rating, or scroll cue in the hero.

## Seasonal section

A full-bleed bright red section follows, carrying two photographs and one headline. Build the photographs as labelled placeholder boxes, "Placeholder: photograph — seasonal cans beside wrapped gifts" and "Placeholder: photograph — a table set for a winter party", arranged as a pair on the red field. The headline in heavy cream capitals: "THE LANTERN SEASON EDITION IS HERE." Beneath it, two buttons in a row: "SHOP RUBY GINGER SPARK" and "SHOP ALL". Both are inert, their destinations unrecorded, and neither changes on hover in the build. There is no countdown, price, or gift guide in this section; the red field, the two photographs, the headline, and the two buttons are the whole of it.

## Giant headline over flavour photographs

Next, two flavour photographs stand side by side with a giant headline laid over them in pale lilac: "BIG FLAVOUR FROM THE LITTLE HARBOUR." The lettering is the heaviest condensed capitals on the page, spanning the full width and overlapping both photographs, which are built as labelled placeholder boxes reading "Placeholder: photograph — a ruby-red can among ginger root" and "Placeholder: photograph — a dark can beside citrus peel and coffee beans". An earlier observation saw the headline drift at a different rate from the photographs while scrolling; that movement was never measured, so in the build the headline sits in one fixed position over the two photographs and scrolls with the page like everything else. Nothing in this section is a link or a button.

## Flavour cards

Below the giant headline, two flavour cards stand in two equal columns. Each card is a photograph placeholder above a flavour name in heavy capitals and a short description that deliberately trails off mid-sentence; keep the cut-off exactly as written and do not complete either line:

1. "RUBY GINGER SPARK" — "Fall hard and fast. Fiery ginger and tart ruby berries deliver a spicy-sweet bite worthy of a harbour…", placeholder "Placeholder: photograph — a ruby-red can with ginger and berries".
2. "CITRUS COFFEE VELVET" — "Cast your spell. Smooth coffee meets rich cocoa and bright citrus with a whisper of fennel. It's a vo…", placeholder "Placeholder: photograph — a dark can with coffee beans and citrus peel".

Only these two flavours were recorded, so only these two cards exist; do not add a third card, a price, a pack size, or an add-to-cart button to either. Hover effects on the cards were never tested, so in the build hovering changes nothing and choosing a card goes nowhere.

## Manifesto panel

A dark green panel with cream text carries the headline "BOOZE-OPTIONAL. BUT NEVER BORING." in heavy capitals, and beneath it three text columns side by side. The columns' wording was never recorded, so they are built empty — three quiet columns of space under the headline, holding no invented sentences, statistics, or ingredient claims. The emptiness is deliberate and must not be filled. There is no button or link in the panel.

## Photo-and-text panel

A panel pairing one large photograph with one headline. The photograph is a labelled placeholder box, "Placeholder: photograph — friends raising bright cans at a street party". The headline, in heavy capitals, reads "FIZZ PARADE IS NOT HERE TO REPLACE THE BAR — JUST THE BORING PART." No body copy beyond the headline was recorded for this panel, so none is built; the photograph and the headline carry the section alone, with no button beneath them.

## Press quotes

Three quotes stand in three columns on the cream ground, each a short line in large type with a small capital attribution beneath:

- "Best can I've had since my last parade" — "THE NIGHT MARKET HOST"
- "IT TASTES LIKE A PARTY IN A CAN" — "TRAM CONDUCTOR"
- "FIZZ PARADE IS THE SPIRIT OF PORT SOLACE IN A CAN" — "BRASS BAND LEADER"

The attributions are roles, not publications, and that is kept exactly as written; do not upgrade them into named magazines or add star ratings, logos, or dates. The quotes are inert text and hovering changes nothing.

## Shop-all flavour row

A section headed "SHOP ALL" in heavy capitals, holding a horizontal flavour row. The row's full extent was never verified, so the build shows only the two recorded flavours — "RUBY GINGER SPARK" and "CITRUS COFFEE VELVET" — as cards in the same style as the flavour cards above, reusing their placeholder labels. There are no carousel arrows, dots, scroll controls, prices, or add-to-cart buttons, because none was recorded; the row simply rests with its two cards visible. Do not invent further flavours to fill the row out.

## Find us

A section headed "FIND US NEAR YOU" in heavy capitals, with one button or link beneath it: "FIND US ON THE MAP". The label is inert — no map, store list, postcode field, or directions were recorded, and none is built. The heading and the single label are the whole section, given generous cream space around them.

## Footer

The page ends in a dark green footer. Across it, spanning the full width, stands the giant wordmark "FIZZ PARADE®" in cream heavy condensed capitals, set as type rather than artwork. With it, a repeated marquee line in cream capitals, "NO BOOZE ✦ ALL PARTY ✦ BOLD FLAVOUR", shown as a static repeated line because no movement timing was ever measured; it does not scroll in the build. Then the subscribe line "SUBSCRIBE FOR 12% OFF YOUR FIRST ORDER", shown as text only with no email field, because no field was recorded in the footer and the observed popup that once carried one is never built. Then the small lines, in order: "©2026 Fizz Parade. All rights reserved.", "DESIGN BY: HARBOUR POSTER STUDIO", "DEVELOPMENT BY: LANTERN ROW COLLECTIVE", and the contact address hello@fizzparade.example shown in full as inert text. There is no back-to-top button, language switcher, social row, or second copyright line, because none was recorded.

## About view

Choosing "About" in the navigation replaces the homepage with the About view; the homepage link returns. The ticker, navigation bar, and footer remain as on the homepage. The view opens with the giant wordmark "FIZZ PARADE®" in cream heavy capitals laid over a full-width night-time street photograph, built as a labelled placeholder box reading "Placeholder: photograph — a lantern-lit street at night, crowds below balconies", the wordmark spanning the width over it. Beneath, the heading "About Fizz Parade" in smaller plain type, then a run of heavy capital headings in this order, each given generous space and no invented body copy between them:

- "MADE FOR THE LANTERN PARADE, NOT WELLNESS."
- "SOBER CURIOUS, SOBER SERIOUS, OR BOOZE-INFUSED."

Then the how-to-drink accordion, built closed and inert: its heading reads "HOW TO DRINK FIZZ PARADE (Yes, there's a right way. It's called: however you want.)" and beneath it the four item labels stand as a plain list — "STRAIGHT FROM THE CAN.", "WITH A SPLASH.", "FANCY IT UP.", and "ON THE GO." Choosing an item opens nothing, because no accordion behaviour was recorded in detail, and no instructions are invented beneath the labels. After the accordion, the headings continue:

- "PROUDLY BORN IN PORT SOLACE... A CITY THAT KNOWS HOW TO TURN UP."
- "NOT CLINICALLY PROVEN TO DO ANYTHING." with three lines beneath it: "NO FAKE WELLNESS CLAIMS.", "NO ADAPTOGENS OR BUZZWORDS.", and "NOT TRYING TO BE ANYTHING BUT OURSELVES."
- "MADE FOR PORT SOLACE. MIXED ANYWHERE." with the label "TASTE THE LITTLE HARBOUR" beneath it, inert.

The view closes with the heading "STOCK THE FRIDGE, MIX A DRINK, OR JUST SCROLL THE FLAVOURS." and the label "SHOP ALL" beneath it, also inert. There is no team photograph, founding story, address, or press section in the About view beyond what is listed here, and no body paragraphs are invented between the headings.

## §8A Motion Table

Rendered capture at desktop 1440x900 and mobile 390x844 (scroll, hover, and non-anchor click passes; no consent control touched) started 4 desktop and 19 mobile animations. The loops are now measured: the hero marquee runs 24000ms linear on desktop and 13000ms linear on mobile, a scrolling gallery carousel runs 60000ms linear in both viewports, and a repeated-line marquee runs 192000ms linear on desktop and 52000ms linear on mobile. Mobile also rendered navigation panel transitions of 450ms and fade transitions of 350ms ease-in-out; cart-drawer transitions seen in capture belong to commerce behaviour this build never reproduces. Earlier observed behaviours — scroll reveal, headline drift, hero button hover, dropdown, newsletter popup — still have no measured duration and stay not recorded, built settled or not at all.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scroll reveal | Scroll | Page sections | Sections fade or slide into view as they enter the viewport; observed once, described as fast | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build every section settled and fully visible |
| Giant headline drift | Scroll | The pale lilac headline over the flavour photographs | The headline moves at a different rate from the photographs beneath it; observed once, described as slow and tied to scrolling | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the headline in one fixed position |
| Hero button hover | Hover | The "BRING THE PARTY HOME" button | The button changes from dark green with cream text to pale lilac with dark text | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the button in its resting state, hover changes nothing |
| Navigation dropdown | Hover | The "Shop" navigation item | A wide dropdown menu opens with two column headings and flavour and category links | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build no dropdown; contents beyond the headings were not recorded |
| Newsletter popup appearance | Load and first interaction | A newsletter popup | The popup appears shortly after the first interaction or scroll, once, and does not reappear after reload | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — never build the popup and do not reproduce its wording |
| Hero marquee | Continuous, automatic | The hero marquee track | The track loops seamlessly | 24000ms desktop, 13000ms mobile | 0ms | linear, infinite | Marquee keyframes | Rendered-confirmed — build the loop at these durations |
| Scrolling gallery | Continuous, automatic | The gallery carousel | The carousel track scrolls continuously | 60000ms | 0ms | linear, infinite | Scroll keyframes | Rendered-confirmed in both viewports — build the loop |
| Mobile navigation panel | Click menu control | The mobile navigation panel | Panel transform and opacity settle | 450ms | 0-100ms | cubic-bezier(0.22, 1, 0.36, 1) / cubic-bezier(0.76, 0, 0.24, 1) | Transition | Rendered on mobile only |
| Repeated-line marquee | Continuous, automatic | The repeated line track | The track loops seamlessly | 192000ms desktop, 52000ms mobile | 0ms | linear, infinite | Marquee keyframes | Rendered-confirmed — build the loop at these durations |
| Flavour card hover | Hover | The two flavour cards | Hover effects were never tested | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build no hover effect |
| Accordion opening | Click, not verified | The About how-to-drink accordion | No opening behaviour was recorded in detail | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the accordion closed and inert |

No other motion exists in the build: no parallax, counter, page transition, or scroll-driven scaling, and no duration is invented for any element. The kinetic character is a poster with three slow loops — colour blocks and capital headlines at full volume, marquees drifting.

## Responsive

Responsive layout was not visually verified beyond rendered capture completing at desktop 1440x900 (page height 11229) and mobile 390x844 (page height 11569); no breakpoint or small-screen arrangement is recorded fact. Everything in this section beyond that limit is a build decision. Keep the ticker line centred and allow it to wrap to two lines rather than shrink below legibility. Keep the five navigation labels in one row if they fit, otherwise let them wrap beneath the ticker in the same order, with "About" still switching views and the rest inert. Stack the hero placeholders vertically — pouring can, alligator, row of cans — with the headline and button beneath, the headline wrapping as needed. Stack the seasonal section's two photographs above its headline, and its two buttons full width in the same order. Let the giant lilac headline wrap over the two flavour photographs stacked vertically, staying the largest type on the page. Stack the two flavour cards in a single column in the same order, descriptions still cut off exactly as written. Stack the manifesto headline above its three empty columns, which become three empty stacked blocks. Stack the photo-and-text panel's photograph above its headline. Set the three press quotes in one column in the same order. Show the shop-all row's two cards stacked, still with no controls. Keep the find-us heading and label centred with generous space. In the footer, let the giant wordmark scale to the width, keep the repeated line static and wrapping, and stack the subscribe, copyright, credit, and contact lines. The About view stacks the same way: wordmark over the night-street placeholder, headings wrapping, accordion labels in one list, closing headings in order. Nothing scrolls horizontally at any width; loop durations follow the per-viewport §8A values.

## What does not exist

- No product page, checkout, quantity picker, or working cart; "Cart (0)" stays at zero and every shop button is inert.
- No store locator, map, stockist list, or wholesale form, despite their navigation and section labels.
- No navigation dropdown in the build, despite its observed headings; its contents and timing were not recorded.
- No newsletter popup, email field, or subscribe form anywhere; the footer subscribe line is text only.
- No scroll reveal, headline drift, hover colour change, ticker movement, or marquee movement; every timing is not recorded and the page is completely still.
- No flavour cards beyond the two recorded flavours, and no completion of their cut-off descriptions.
- No manifesto column text and no body copy for the photo-and-text panel beyond its headline; both were never recorded and are not invented.
- No accordion behaviour; the About accordion is closed and inert with no instructions beneath its labels.
- No prices, pack sizes, ratings, awards, or health claims anywhere on either view.
- No working footer, credit, or contact links; the only address shown ends in .example.
- No audio player, video player, carousel controls, counter, or chat widget.
- No banner, badge, or consent prompt.
- No real photography, can design, or logo artwork; every image is a labelled placeholder box and the wordmark is set as type.
- No hex colour values and no named typefaces anywhere in the build.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic very heavy condensed capital stack for headlines and wordmarks and a generic plain sans for body, buttons, and navigation; use the named colours only — dark green, cream, pale lilac, bright red, black, with pink and orange confined to placeholder faces — and no hex values at all. Lay the homepage out in this order: the static dark green ticker, "FREE SHIPPING ALWAYS. BECAUSE WE'RE EASY LIKE THAT."; the cream navigation bar, "Shop", "About", "Find Us", "Wholesale", "Cart (0)", only "About" switching views, no dropdown; the split hero placeholders — pouring pink can, alligator, row of cans — with "NON-ALCOHOLIC PARTY DRINKS FROM PORT SOLACE." and the resting dark green "BRING THE PARTY HOME" button; the bright red seasonal section with its two photograph placeholders, "THE LANTERN SEASON EDITION IS HERE.", and the inert "SHOP RUBY GINGER SPARK" and "SHOP ALL" buttons; the giant pale lilac "BIG FLAVOUR FROM THE LITTLE HARBOUR." fixed over the two flavour photograph placeholders; the two flavour cards, "RUBY GINGER SPARK" and "CITRUS COFFEE VELVET", descriptions cut off exactly as written; the dark green manifesto panel, "BOOZE-OPTIONAL. BUT NEVER BORING.", above three empty columns; the photo-and-text panel with "FIZZ PARADE IS NOT HERE TO REPLACE THE BAR — JUST THE BORING PART." and no body copy; the three press quotes with their role attributions; "SHOP ALL" with the same two flavour cards and no controls; "FIND US NEAR YOU" with the inert "FIND US ON THE MAP" label; and the dark green footer with the giant "FIZZ PARADE®" wordmark, the static repeated "NO BOOZE ✦ ALL PARTY ✦ BOLD FLAVOUR" line, the subscribe line as text only, copyright, the two fictional credits, and hello@fizzparade.example. The About view reuses ticker, navigation, and footer, and carries the cream wordmark over the night-street placeholder, "About Fizz Parade", the two opening headings, the closed inert accordion with its four labels, the born-in-Port-Solace heading, the not-clinically-proven heading with its three lines, the made-for-Port-Solace heading with its inert label, and the closing stock-the-fridge heading with "SHOP ALL". Nothing animates under any preference setting.

## Verify

- The homepage reads in order: ticker, navigation, split hero, red seasonal section, giant lilac headline over flavour photographs, two flavour cards, manifesto panel, photo-and-text panel, press quotes, shop-all row, find-us section, dark green footer; "About" swaps in the About view and the homepage link returns.
- Nothing moves: no scroll reveal, no headline drift, no hover colour change, no dropdown, no ticker or marquee movement, and no popup appears on load, scroll, hover, or click.
- Only the two recorded flavours appear, in the cards and again in the shop-all row, with their descriptions still cut off mid-sentence and no prices or cart buttons.
- The manifesto columns are empty and the photo-and-text panel carries its headline only.
- The press quotes keep their role attributions, the cart stays at "Cart (0)", and every shop, find-us, wholesale, and map label is inert.
- The About view shows the wordmark over the night-street placeholder, the headings in order, the closed inert accordion, and the closing shop heading, with no invented body copy.
- Only the named colours appear, with no hex values anywhere, pink and orange stay inside placeholder faces, and no real photography or artwork is loaded.
- The footer subscribe line is text only, the credits are the fictional ones written here, and the only address shown ends in .example.
- At 390 px wide every section stacks in the same order, nothing scrolls horizontally, and the page remains completely still.

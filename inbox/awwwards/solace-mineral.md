---
title: Solace Mineral
sourceUrl: https://www.hardsun.com/
siteType: Shopping & Retail
author: tole
tags: sunscreen, mineral-spf, sparse-collage, product-page, review-table
---

# Solace Mineral

## Role

You are a front-end developer building a one-page product site for Solace Mineral, a fictional tinted mineral sunscreen gel sold in a single shade family. The page is deliberately sparse: a very white ground, a loose scattered collage of large thin-line drawings, portrait panels, small product photographs described as labelled placeholders, and small text sitting in pale grey boxes with generous empty space between everything. A wide stretched wordmark sits at the top left, a black bag bar sits at the top right, and a small purchase bar stays at the bottom left while the visitor scrolls. Below the collage come repeated wearer blocks interleaved with ingredient labels and two short review cards, a skin-tone selector, a newsletter line, a full review table presented by its column headings and controls, a large white gap, and a quiet footer. Add nothing beyond this specification: no hero headline block, no pricing tiers, no ingredient encyclopedia, no checkout flow, no account area, and no second page.

## Goal

One self-contained page that feels like a printed specimen sheet rather than a conventional shop: mostly white, mostly empty, with small plain text, hairline drawings, pale tint dots, and photographs scattered at uneven intervals. The product facts are stated as flat labels — mineral content, spectrum, water resistance, size, rating — never as marketing paragraphs. Motion is restrained and exact where it was measured: collage blocks fade in with a very short staggered ease, and small text items blink through a hard on-off pulse while their parent is hovered. Everything else rests still. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box describing the intended image.

## Rules

- Use only the fictional brand name, people, shade number, price, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Photographic tones beyond those colours are described in words and mixed from them at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the first-load appearance of the collage, for any hover change on the skin-tone buttons, or for the purchase bar staying in place during scroll.
- Respect reduced-motion preferences: when reduced motion is requested, show every collage block settled and fully opaque at once, stop the blinking pulse so every label stays readable, and make every control change state instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@solace-mineral.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: portrait wearing Shade 214, daylight, white ground".
- No banner, popup, newsletter prompt overlay, award badge, or chat widget appears anywhere on the page. In particular, build no consent banner of any kind; the newsletter is a plain in-page line only.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000: body text, the top-right bag bar, thin-line drawings, and the selected skin-tone label.
- Charcoal #414141: secondary text where black would be too hard, and quiet table headings.
- Mid grey #8a8a8a: muted metadata, unselected tone labels, and placeholder label text.
- Warm tan #ae8a79: one of the two tint dots in the purchase bar and the warmer portrait placeholder cast.
- Pale grey #f4f4f4: the small boxes behind ingredient labels and the review cards.
- Pale straw #f5e1a4: the lighter tint dot in the purchase bar and the lightest shade swatch.
- White #fff: the page ground, text on the black bag bar, and the large empty gap before the footer.

Small photographic details — an orange fruit, blue dots in a detail photograph — are described in words only and mixed from the colours above at partial opacity rather than introduced as new values. Portrait placeholder casts are warm tan, pale straw, and pale grey washes. Hairlines are black or mid grey at partial opacity.

Typography by character only, never by name. Almost everything is small plain sans-serif at a modest reading size with tight leading, set like labels on a specimen sheet rather than body copy. The wordmark is the exception: a wide, stretched, heavy sans-serif, much larger than anything else, letterspaced so it reads as a drawn logotype rather than typed text. Headings such as the skin-tone label and the newsletter line stay in the same small sans, distinguished by placement and weight rather than size. Table headings are small and regular. Buttons and controls are plain text labels; there are no pill shapes, no rounded cards, and no drop shadows anywhere. Corners are square throughout.

## Header

The header is two elements and a great deal of white. At the top left, the wordmark "SOLACE" in the wide stretched heavy sans. At the top right, a solid black rectangular bar carrying white small text reading "Bag 000". Nothing sits between them: no navigation row, no search field, no account link. The bag bar is a plain label in this build; activating it does nothing, because no bag view was recorded. The header does not shrink, gain a background, or change on scroll in any way that was recorded, so keep it exactly as first presented.

## Product collage

The opening viewport is a loose scattered collage on white, not a centred hero. Large thin-line drawings — a recycling triangle and a shield outline — are drawn as simple black hairline outlines with no fill, at a scale much larger than the text around them. Between and around the drawings sit portrait panels and a product bottle panel, each a labelled placeholder: "Placeholder: tinted sunscreen bottle, white ground", "Placeholder: portrait wearing Shade 214, daylight", "Placeholder: detail photograph with orange fruit", and "Placeholder: detail photograph with blue dots". The arrangement is uneven, with blocks offset from any obvious column rhythm and generous white gaps; do not tidy it into a symmetrical grid.

Scattered through the collage, in small text inside pale grey boxes, are the product labels, presented flatly and in this order of emphasis: "Shade 214"; "25% Zinc Oxide Mineral Sunscreen Gel"; "Broad Spectrum SPF 50"; "80 Minute Water + Sweat Resistant"; "1.7 fl oz / 50mL"; "5.0/5 ★★★★★ (38)"; "Ingredients"; "Lightweight Formula"; "Details". There is no large headline sentence and no supporting paragraph; the shade name and the mineral label carry the opening. The rating label is a plain button-like text element. "Ingredients", "Lightweight Formula", and "Details" are plain labels; no expanding panel content was recorded for them, so they rest as text and open nothing.

On first load the reference page showed blank white apart from the wordmark, with content appearing after a delay of several seconds and images arriving progressively. No timing for that appearance was recorded, so build no waiting state: the collage is present from the start, apart from its measured short staggered fade described in the motion table.

## Wearer blocks and review cards

Below the opening collage, portrait blocks repeat in a fixed order, interleaved with further ingredient labels and two short review cards. The wearer captions read, in order: "Aria wears Shade 214", "Tomas wears Shade 214", and "Aria wears Shade 214" again. Each caption sits with its portrait placeholder panel, labelled for example "Placeholder: Aria wearing Shade 214, daylight, white ground". Exact positions of the blocks relative to the ingredient labels were not pinned down, so keep the recorded order, keep the spacing loose and uneven, and invent no additional wearers.

The two review cards are small pale grey boxes. One is headed "June" and the other "Ren", each with five stars. No review body copy was recorded for either card, so show the name and stars only and invent no testimonial text. The cards sit among the wearer blocks rather than in a separate testimonials section, and they carry no photograph, date, or verified badge.

## Skin tone and purchase bar

A small section headed "Skin Tone" offers three tone options labelled "VL", "L", and "M". "VL" is shown as the selected tone in black and bold; the other two rest in mid grey. Hovering these buttons produced no visible change when tested repeatedly, and no hover rule was measured, so they rest unchanged under the pointer. Selecting a tone beyond the recorded selected state was not verified; keep "VL" selected and treat the others as plain labels rather than building an unrecorded shade-switching behaviour. Slide-change thumbnail controls near the collage behaved the same way: hovering changed nothing visible and the first thumbnail stayed the full-colour one, so build no thumbnail hover state either.

The purchase bar sits at the bottom left and stays there while the page scrolls. It reads "Add to bag $38" with two pale tint dots beside the text, one pale straw and one warm tan. It is a small flat bar, not a floating pill, and it carries no quantity selector, shade name, or shipping note. No timing was recorded for it staying in place, so it simply remains fixed at the bottom left with no slide-in, fade, or shrink. Activating it opens no recorded bag or checkout view, so in this build it rests as a labelled control with no destination.

## Newsletter

A single quiet line headed "Sign up for Our Newsletter" with a "Submit" control. Its exact position on the page was not pinned down, so place it between the product blocks and the review table, in the same small sans, with generous white around it. No email field behaviour, success message, or submission destination was recorded; present the heading and the Submit label plainly and build no form validation, confirmation state, or overlay. If an input is shown at all, keep it a plain unadorned field with no placeholder copy beyond what is written here — safer still, show the heading and Submit label only.

## Review table

The full review table is presented by its controls and column headings. Above the table sit four plain controls in this order: "Filter by +", "Newest ↓", "Expand All +", and "Search Reviews". The column headings, in order, are: "Name", "Rating", "Shade", "Age", "Gender", "Skin Tone", "Skin Type", "Concerns", "Benefits", "Review", "Images", "Recommended", and "Date". No review rows were recorded, so build the headings and controls only and invent no rows, names, dates, or ratings beneath them. The controls are static labels in this build: filtering, sorting, expanding, and searching behaviour were not recorded, so none of them opens a panel or changes the table. The table is set in the same small sans with hairline rules; it may scroll horizontally on narrow screens rather than compressing its thirteen columns into illegibility.

## White gap and footer

Between the review table and the footer is a large empty white gap — a deliberate stretch of nothing, roughly a viewport of blank ground. Build it as empty space; do not fill it with a call to action, a logo, or a divider ornament.

The footer is small plain text on white. It carries a distributor line reading "Dist. by Solace Mineral Ltd. / 14 Example Lane / Example City", then the plain links "Social", "Contact Us", "Terms and Conditions", and "FAQ", and finally "Solace Mineral Ltd. ©2026". The destinations of these links were not verified, so point them to in-page anchors or .example addresses and build no separate pages for them. In particular, no questions page content was recorded — activating the questions link on the reference page left the homepage content unchanged — so "FAQ" rests as a footer label and opens no view in this build. The contact link may use hello@solace-mineral.example.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|---|
| Collage block fade-in | Load and scroll into view | Scattered collage and wearer blocks across the page grid | Opacity rises from 0 to fully opaque; sampled blocks passed through partial opacity on the way | 50ms | Staggered, from 0ms in 50ms steps up to 1000ms across blocks | ease-out | Fill both; one play per block | Rendered — measured in the browser capture: 34 started animations of this kind on desktop |
| Label pulse | Hover on a parent item | Small text labels inside hovered items, including purchase-bar and list labels | Opacity alternates fully visible, invisible, fully visible in a hard blink | 200ms | 0ms | linear as rendered | 0% opacity 1, 50% opacity 0, 100% opacity 1; repeats indefinitely while active | Rendered — 55 started animations of this kind on desktop; one still running at capture end |
| Overlay opacity change | not recorded | An overlay element whose visible mapping was not pinned down | Opacity change | 400ms | not recorded | ease-in-out | Stylesheet rule only | Measured in stylesheet; element not identified, so build no overlay motion from it |
| Soft pulse | not recorded | An element whose visible mapping was not pinned down | Opacity falls to one half and returns | 2000ms | not recorded | cubic-bezier(.4,0,.6,1) | 50% opacity .5; repeats indefinitely | Measured in stylesheet; element not identified, so build no visible motion from it |
| First-load appearance | Load | Whole collage content | Blank white apart from the wordmark, then content appears after several seconds | not recorded | not recorded | not recorded | No fade rule measured | Not recorded — build the page present from the start, apart from the measured block fade |
| Skin-tone and thumbnail hover | Hover | "VL", "L", "M" buttons; slide-change thumbnails | No visible change on repeated hovering | not recorded | not recorded | not recorded | No hover rule measured | Not recorded — controls rest unchanged under the pointer |
| Purchase bar staying in place | Scroll | "Add to bag $38" bar at bottom left | Bar remains at the bottom left while the page scrolls | not recorded | not recorded | not recorded | No timed behaviour measured | Not recorded — keep it fixed with no slide or fade |

Rendered capture notes, stated plainly: the desktop capture at 1440 by 900 recorded a page height of 6108 and 89 started animations in total — the 34 staggered block fades and 55 label pulses above — with no load-time or scroll-time animation list beyond those. The mobile capture at 390 by 844 recorded a taller page height of 9482 and the same rating label and purchase bar near the bottom of the first viewport, but it returned no started animation events, and the capture run as a whole timed out before finishing cleanly. Mobile motion is therefore not recorded: apply the same measured desktop timings on small screens, or settle everything instantly under reduced motion, and invent no separate mobile timing.

## Responsive

Desktop is the recorded layout: a wide white field, the wordmark top left, the black bag bar top right, collage blocks scattered across a multi-column grid with uneven offsets, and the purchase bar fixed at the bottom left. The measured desktop page height was 6108 at a 1440 by 900 viewport. On the 390 by 844 mobile viewport the page measured 9482 tall — substantially longer, consistent with the collage stacking into a narrower column — and the rating label and purchase bar were still present near the bottom of the first screen, with the purchase bar spanning the width at the bottom edge. Beyond that, exact mobile positions were not recorded, and mobile animation events were not captured, as noted in the motion table.

Build the small-screen version as a faithful stacking of the same order: header first, then collage blocks one or two across with the same loose white spacing, wearer blocks and review cards in their recorded sequence, skin-tone selector, newsletter line, review table scrolling horizontally under its thirteen headings, the large white gap, and the footer. Keep the wordmark wide and stretched, keep the bag bar black at the top right, and keep the purchase bar fixed at the bottom left with its two tint dots. Text stays small; do not enlarge the labels into headlines to fill the narrower screen, and do not add a mobile menu, sticky header shadow, or bottom navigation that was never recorded.

## What does not exist

- No hero headline, subheading paragraph, or call-to-action button in the opening collage.
- No navigation menu, search field, account link, or language selector in the header.
- No bag drawer, cart page, checkout, quantity selector, or shipping information.
- No shade-switching behaviour, before-and-after slider, or thumbnail hover state.
- No expanding ingredient, formula, or details panels; those words are flat labels.
- No review body copy on the two review cards, and no review rows under the table headings.
- No filtering, sorting, expanding, or searching behaviour behind the table controls.
- No questions page, terms page, or contact page; footer links rest as labels.
- No newsletter success message, validation state, or overlay prompt.
- No consent banner, popup, chat widget, award badge, or announcement bar of any kind.
- No video, audio, background music, or animated illustration.
- No rounded cards, pill buttons, drop shadows, gradients, or coloured section backgrounds; the ground stays white and corners stay square.
- No social feed, press logos, certification badges, or stockist list.
- No second page of any kind; this is a single scrolling page.

## Build

Build one self-contained page with plain structure, styling, and the smallest script needed for the two measured motions. Use generic sans-serif families only, described by character: small plain sans for labels and a wide stretched heavy sans for the wordmark. Use only the seven measured hex values listed in the palette section; every other tone is those colours at partial opacity. Draw the recycling triangle and shield as inline hairline outlines with no fill. Present every photograph as a labelled placeholder box using the labels written in this prompt, washed in pale grey, pale straw, or warm tan. Keep the collage scattered and uneven with generous white space; resist tidying it into a symmetrical product grid. Fix the purchase bar at the bottom left. Implement the collage fade exactly as measured — 50ms, ease-out, delays staggered in 50ms steps up to 1000ms, fill both, once per block — and the label pulse exactly as measured — 200ms, linear as rendered, opacity 1 to 0 to 1, repeating while its parent is hovered. Build no motion from the unmapped overlay or soft-pulse stylesheet rules. Under reduced motion, settle all blocks opaque at once and stop the pulse. All links point to in-page anchors or .example addresses.

## Verify

Check the finished page against this list before calling it done. The header shows only the stretched wordmark at top left and the black "Bag 000" bar at top right. The opening is a scattered white collage with two hairline drawings, labelled placeholder panels, and the nine product labels including "Shade 214", the mineral gel label, "Broad Spectrum SPF 50", and the 5.0/5 rating with 38 reviews. Wearer captions appear in the order Aria, Tomas, Aria, interleaved with ingredient labels and the June and Ren five-star cards with no invented review text. The skin-tone selector shows "VL" selected in black and bold, with "L" and "M" resting unchanged on hover. The purchase bar reads "Add to bag $38" with pale straw and warm tan dots and stays at the bottom left through the whole scroll. The newsletter heading and Submit label sit between the product blocks and the table with no overlay or success state. The review table shows its four controls and thirteen headings in order with no rows beneath. A large white gap precedes the footer, whose distributor line, four links, and copyright line match this prompt. Only the seven measured hex values appear anywhere. The block fade runs at 50ms ease-out with 50ms stagger steps, the label pulse blinks at 200ms, and nothing else moves. No banner, popup, second page, or external asset exists. On a narrow screen the same order stacks, the table scrolls sideways, and the purchase bar remains at the bottom.

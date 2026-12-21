---
title: Quiet Cup Matcha
sourceUrl: https://idlehourmatcha.com/
siteType: Food & Drink
author: tole
tags: matcha-shop, full-bleed-hero, category-tiles, serif-type, minimal-footer
---

# Quiet Cup Matcha

## Role

You are a front-end developer building a very short homepage for Quiet Cup Matcha, a fictional speciality Japanese matcha shop, together with one small second view telling how the shop began. The homepage is only four bands tall: a slim header row, a full-bleed hero photograph panel with a headline centred low over it and a small black button beneath the words, three equal full-height category photograph tiles standing side by side, and a white footer carrying a newsletter form, three link columns, and a giant wavy black script wordmark across the bottom. There is no product grid and there are no prices anywhere on the homepage. Build this homepage and the single about view only. Add no shop listing, no product detail page, no basket drawer, no checkout, no account page, no journal, no testimonial block, and no announcement bar of any kind.

## Goal

One quiet, photographic page that sells a ritual rather than a catalogue. Silver tins with red, yellow, and pale-blue labels fill the hero; bright green powder, warm beige ceramics, and a whisked bowl fill the three category tiles; everything else is white ground, black text, and an elegant serif for the few large words. The visitor reads one headline, sees three doors into the shop, and reaches a calm white footer whose oversized handwritten wordmark is the last and largest thing on the page. Nothing moves: the hero, tiles, and footer rest in their final state from the moment the page is readable. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box describing the intended picture.

## Rules

- Use only the fictional brand name, copy, and contact details written in this prompt.
- No measured hex values were published for the reference page, so use no hex values at all anywhere in the build, including shadows, gradients, borders, and placeholder fills. Colour is carried by named tones described in words in the palette section: white, black, silver, red, yellow, pale blue, bright green, and warm beige. Do not invent a colour code to stand in for any of them.
- Motion must follow the motion table. No animation timing was recorded for any element, so build the whole page static and fully visible, with no load fade, no scroll reveal, no hover transition, and no invented duration, delay, or easing anywhere.
- The hero sub-line is deliberately unfinished. Build it ending exactly where this prompt ends it, with no full stop and no completion, however natural it would be to finish the sentence.
- Controls whose destinations were not verified render as static, inert text or buttons: they navigate nowhere, submit nothing, and show no hover change. Only the about link and the return link in the about view do anything, and both stay inside the page.
- Respect reduced-motion preferences trivially, because nothing animates in the first place; the page is identical with and without that preference.
- All links point to in-page anchors or to addresses ending in .example. The contact address, where one is needed, is hello@quiet-cup.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: silver tea tins with red, yellow, and pale-blue labels".
- No banner, popup, award badge, chat widget, age gate, login prompt, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No colour values were measured or published for the reference page, so this section names tones in words only and the build uses those named tones and nothing else:

- White: the page ground, the footer ground, and the text on the small black hero button.
- Black: the header text, the hero button fill, the footer text, and the giant script wordmark across the bottom of the footer.
- Silver: the metal tins that fill the hero photograph and the tin in the first category tile.
- Red, yellow, and pale blue: the three label colours on the silver hero tins, and nothing else on the page.
- Bright green: the powdered tea in the first category tile and the whisked bowl in the third.
- Warm beige: the stacked ceramics in the second category tile.

Anything finer — the sheen on a tin lid, the shadow inside a bowl, the grain of a ceramic glaze — is described in words inside the placeholder labels and mixed from the named tones above at partial opacity. The chrome of the page itself stays white and black; all other colour arrives through the placeholder photography panels.

Typography by character only, never by name. An elegant, light serif carries the hero headline, the three category labels, and the about heading, giving the page its calm editorial voice. A small, plain sans-serif carries the header, the hero sub-line, the button, and everything in the footer, including the newsletter heading and the link columns. A wavy handwritten script, set very large, carries the footer wordmark and nothing else; it should feel drawn rather than typeset, with uneven, looping letterforms. There is no other display type on the page, and no text is set in capitals except the small footer headings and the newsletter line.

## Header

A single slim row sits at the very top of the white page, in small plain sans-serif black text. At the left stand two items, "Shop" and "About". At the right stand two items, "Log in" and "Cart 0". There is no wordmark, no logo mark, and no other navigation in the header; the brand name does not appear here at all. "Shop", "Log in", and "Cart 0" are static, inert text in the build: their destinations were not verified, so they navigate nowhere and show no hover change. "About" is the one working item, linking to the about view described below. The exact left and right split was not pinned down beyond the recorded order of the four items, so this arrangement is a build decision that keeps that order.

## Hero

Directly beneath the header, a full-bleed photograph fills the width of the page: silver tea tins crowded together, their labels in red, yellow, and pale blue. Build it as a labelled placeholder box on a silver field, reading "Placeholder: silver tea tins with red, yellow, and pale-blue labels", tall enough to dominate the first screen. Centred low over the photograph, in the elegant serif, stands the headline: "Speciality Japanese matcha and the things that make it better". Beneath the headline, in smaller plain type, stands the sub-line, kept unfinished exactly as written here: "Quiet Cup Matcha sources exceptional ceremonial matcha from Japan and pairs it with refined, minimal" — the sentence stops there, with no full stop and no closing words, and it is never completed in the build. Below the sub-line sits a small black button with white text reading "Discover". The button is static and inert: its destination was not verified, so it navigates nowhere and shows no hover change. The hero is still on load, on scroll, and under the pointer; nothing in it moves, fades, or parallaxes.

## Category tiles

Beneath the hero, three equal full-height photograph tiles stand side by side, each one third of the page width, with no gaps and no captions beyond a single serif label on each tile. In order:

1. "Matcha" — a silver tin beside a spoon heaped with bright green powder. Placeholder label: "Placeholder: tea tin with a spoon of bright green powder", on a silver field.
2. "Ceramics" — stacked warm beige ceramic pieces with a pale shell resting among them. Placeholder label: "Placeholder: stacked ceramics and a shell", on a warm beige field.
3. "Tea accessories" — a bowl of whisked green tea with a bamboo whisk beside it. Placeholder label: "Placeholder: bowl of green tea with a bamboo whisk", on a bright green field.

Each label is set in the same elegant serif as the hero headline. The tiles are static and inert in the build: their destinations were not verified, so they navigate nowhere, and hovering a tile produces no zoom, colour change, or size change. No prices, product names, or counts appear on or beneath the tiles.

## Footer

Beneath the tiles the page ends in a white footer, set in small plain sans-serif black text. On the left stands the newsletter block: the line "SIGN UP FOR NEWSLETTER (10% OFF YOUR FIRST ORDER)", an email field labelled "Newsletter", and a "Subscribe" button. The form is static and inert in the build: whether it submits was not verified, so it accepts no submission and shows no success or error state. Next to it stand three link columns, in this order:

- "SHOP" — "All".
- "QUIET CUP" — "About", "FAQ", "Contact".
- A third group with no heading: "Shipping & returns", "Privacy policy", "Terms of service".

After the columns stands a "STAY IN TOUCH" group with three items: "Photo journal", "Short films", and "Notes". Two small lines close the text of the footer: "© 2026 Quiet Cup Matcha. All rights reserved." and "Designed in Copenhagen. Made in Japan." Every footer item is static, inert text in the build, with no hover change and no navigation; the contact address hello@quiet-cup.example may stand in for the contact item if a mail link is required, and it is the only address used anywhere. The exact grouping and placement of the columns beyond their recorded order was not pinned down, so the arrangement above is a build decision. Across the very bottom of the footer, spanning the full width, stands the wordmark "quiet cup" in the giant wavy black script described in the palette section, set as plain text in a generic cursive style, larger than any other type on the page. Nothing follows it.

## About view

The "About" header item opens a second view in place of the homepage, built as an in-page target view with a "Back to home" link returning to the homepage. The same slim header stands at its top. Beneath it, in the elegant serif, stands the heading: "It began as a feeling, not as a business plan". Three short passages follow, in plain readable text:

- "After more than ten years designing digital products, I wanted to make something you could hold. Something with texture, ritual, and weight."
- "The idea took shape in Lisbon, over a cup of very good matcha. It was never only about the taste; it was about the pause it created."
- "I carried that feeling home to Copenhagen, a city that knows tea well but not this kind, and started Quiet Cup."

Nothing else stands in this view: no portrait, no photograph, no timeline, no team list, and no button beyond the return link. The return link is a build device so the visitor is never stranded; it is plain text and shows no hover change.

## §8A Motion Table

Rendered re-capture update (batch 109): capture completed at 1440x900 (page height 2408, 2 started) and 390x844 (3372, 7 started), superseding the earlier incomplete pass below. The only rendered motion is a dialog slideInRight 250 ms linear and fadeIn 100 ms linear in both viewports, plus mobile menu-enter 400 ms linear and top 150 ms / transform 250 ms delay 150 ms ease transitions. No hero, tile, or scroll animation was rendered; those rows below remain not recorded and static.

A rendered capture was attempted at a desktop viewport of 1440 by 900. The page load did not complete inside the capture window, so the capture recorded a title and an empty animation list: zero animations were recorded as started, no running animations were sampled, and no hover or scroll behaviour could be observed in that pass. A mobile capture at 390 by 844 did not complete and produced no usable record, so nothing about small-screen motion is verified. Earlier direct observation of the page found it still on load, on scroll, and on hover, with no obvious change when the hero button and the first category tile were hovered twice. No stylesheet values were obtained for the reference page at any point. Every timing below is therefore not recorded, and the build is static throughout.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Page load appearance | Load | Whole page | No load animation was observed; the page rests fully visible | not recorded | not recorded | not recorded | not recorded | Not recorded — build fully visible in its final state, with no load fade and no invented timing |
| Hero stillness | Load and scroll | Hero photograph panel and headline | Still on load and on scroll; no parallax, drift, or reveal observed | not recorded | not recorded | not recorded | not recorded | Not recorded — hero built static |
| Hero button hover | Hover | "Discover" button | No obvious zoom, colour, or size change when hovered twice | not recorded | not recorded | not recorded | not recorded | Not recorded — button built static and inert, with no hover state |
| Category tile hover | Hover | Category tiles, first tile checked twice | No obvious zoom, colour, or size change | not recorded | not recorded | not recorded | not recorded | Not recorded — tiles built static and inert, with no hover state |
| Scroll behaviour | Scroll | Hero and category tiles | No scroll-linked animation observed; sections are simply revealed by normal scrolling | not recorded | not recorded | not recorded | not recorded | Not recorded — normal scrolling only |
| Newsletter submit | Submit | Newsletter form | Not verified; the form was never submitted | not recorded | not recorded | not recorded | not recorded | Not recorded — form renders static and inert and does not submit |
| About view change | Click | "About" header item and "Back to home" link | The about view replaces the homepage; no transition was observed | not recorded | not recorded | not recorded | not recorded | Not recorded — build as a plain view change with no transition |

No other motion exists in the build. There is no marquee, no carousel, no cursor follower, no page-transition effect, no looping animation, and no hover state of any kind. Because no timing was recorded for anything, the finished page contains no animation and no transition properties at all.

## Responsive

Responsive behaviour was not verified. Only one desktop viewport was observed directly, the rendered desktop capture did not finish loading, and the mobile capture produced no usable record, so no breakpoint, stacking order, or small-screen arrangement is an observed fact. Treat the following as build decisions. On narrow screens, keep the header as one slim row with the same four items in the same order, allowing the gaps to shrink before anything wraps. Let the hero placeholder keep its full-bleed width with the headline, unfinished sub-line, and button centred low over it, and let the headline wrap to two or three lines rather than shrinking into small type. Stack the three category tiles vertically at full width, keeping their order and their serif labels, each tile still tall enough to read as a photograph panel. In the footer, stack the newsletter block first, then the three link columns and the stay-in-touch group in their recorded order, then the two small closing lines, and let the giant script wordmark scale to the width of the screen without wrapping or overflowing. The about view keeps its heading and three passages in a single readable column at every width. Nothing on the page requires horizontal scrolling at 390 pixels wide.

## What does not exist

- No product grid, product names, or prices anywhere on the homepage.
- No shop listing, product detail page, basket drawer, checkout, or account page; the header items other than "About" are inert text.
- No wordmark or logo in the header.
- No completed hero sentence; the sub-line ends unfinished, exactly as written in this prompt.
- No heading on the third footer link group, and no invented heading stands in for it.
- No newsletter submission, success message, or error state.
- No animation, transition, hover state, marquee, carousel, parallax, cursor effect, or looping motion of any kind.
- No announcement bar, banner, popup, badge, chat widget, age gate, login prompt, or consent prompt.
- No real photography, illustration, video, or audio; every image is a labelled placeholder box.
- No hex colour values anywhere, because none were measured or published.
- No portrait, timeline, or team list in the about view; only the heading, the three passages, and the return link.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic elegant serif stack for the headline, tile labels, and about heading, a generic plain sans-serif stack for the header, sub-line, button, and footer, and a generic cursive stack for the giant footer wordmark. Use the named tones from the palette section only, with no hex values and no colour functions inventing new tones. Lay the homepage out as four stacked bands: the slim header row, the full-bleed silver hero placeholder with its centred headline, unfinished sub-line, and small black inert button, the three equal category tiles side by side, and the white footer with the inert newsletter block, the three link columns, the stay-in-touch group, the two closing lines, and the giant script wordmark across the bottom. Build the about view as an in-page target view reached from the "About" header item, with a plain "Back to home" link, the serif heading, and the three passages, and nothing else. Keep every unverified control inert, keep the page fully visible and static from the start, and include no animation or transition properties at all. Stack the tiles and footer blocks on narrow screens as described in the responsive section. All links point to in-page anchors or to hello@quiet-cup.example.

## Verify

- The header shows "Shop" and "About" at the left and "Log in" and "Cart 0" at the right, with no wordmark or logo, and only "About" does anything.
- The hero is a full-bleed silver placeholder labelled with the tins and their red, yellow, and pale-blue labels, with the serif headline centred low over it.
- The hero sub-line ends at "refined, minimal" with no full stop and no completion, and the small black "Discover" button beneath it is inert with no hover change.
- Exactly three equal category tiles stand side by side in the order "Matcha", "Ceramics", "Tea accessories", each a labelled placeholder in its named tone, with no prices and no hover change.
- The white footer shows the newsletter line with its labelled field and inert "Subscribe" button, the three link columns in order with no heading on the third group, the stay-in-touch group, and the two closing lines naming Quiet Cup Matcha and Copenhagen.
- The giant wavy black script wordmark "quiet cup" spans the bottom of the footer and is the largest type on the page.
- The about view shows the serif heading and exactly the three passages, with a working "Back to home" link and nothing else.
- No animation or transition runs anywhere: load, scroll, hover, and the view change are all plain and immediate, and no duration or easing value appears in the build.
- No hex colour value appears anywhere; colour comes only from the named tones in the palette section.
- No banner, popup, form submission, video, audio, external request, or real photograph appears anywhere on the page.
- At 390 pixels wide the tiles and footer stack into one readable column with no horizontal scrolling, as a build decision rather than a verified behaviour.

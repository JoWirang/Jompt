---
title: Rowan Field — Identity and Graphic Design
sourceUrl: https://www.gp.works/
siteType: Portfolio
author: agot
tags: portfolio, identity-design, fullscreen-stack, minimal, image-led
---

# Rowan Field — Identity and Graphic Design

## Role

You are a senior front-end engineer building a single-screen portfolio for a fictional independent design studio. The whole experience is a stack of seventeen full-viewport project panels presented one at a time, preceded by a short animated wordmark reveal and followed by a quiet contact panel. There is no scrolling page, no navigation bar, no grid of thumbnails and no marketing copy. Restraint is the product: white space, one typeface, one ink colour, one muted gold accent, and exactly one image visible at any moment. Every timing in this specification is measured; reproduce the numbers rather than inventing softer ones.

## Goal

Build a one-page portfolio for Rowan Field, a fictional independent studio specialising in identity, website and graphic design. A visitor first sees a black blind roll up to reveal a large wordmark, then steps through seventeen fictional projects, each shown as a single centred image panel with a small counter above it and a title below it. Clicking advances the stack; after the last project the contact panel appears, slowly inverting from white to black if the visitor lingers. The page must feel like turning the pages of a printed portfolio on a table: deliberate, silent and precise.

## Rules

- One page, one viewport, no document scroll. The body is exactly the height of the window and overflow is hidden.
- Exactly one typeface family at regular weight everywhere, including headings, counters, titles and footer copy. No bold, no italic, no second display face.
- Palette is closed: ink, white, black and one muted gold. No other colour may appear, including in placeholder artwork, focus states or selection.
- Every project, client, person, place and address named here is fictional. Do not substitute real brands, real people or real places anywhere, including alt text and asset names.
- All imagery is labelled placeholder artwork drawn with flat shapes and gradients inside the closed palette. Never reproduce a real photograph, logo or wordmark.
- Motion is limited to the measured transitions in the motion table. Do not add parallax, marquees, scroll reveals, hover lifts, page transitions or staggered entrances.
- The stack is operable by pointer, touch and keyboard. Arrow keys and space advance; the counter and title must always describe the visible panel.
- The page remains readable with scripting disabled: the contact panel content and the first project title must be present in the document.
- On a phone held in landscape, show only the portrait prompt panel described below; never squeeze the stack into a short viewport.

# Replica Specification

## §1 Palette and type

Palette, complete and closed:

- Ink: `#1d1d1d`, the body text colour, link colour at rest and heading colour.
- Paper: `#ffffff`, the background of the header, stack list, counter band, title band and contact panel before inversion.
- Black: `#000000`, the reveal blind, the inverted contact panel background and the landscape prompt background.
- Muted gold: `#bea05a`, used only for link hover, heading hover, the text selection background and the five-pixel loading bar. It never fills a panel and never colours body copy at rest.

Type: one neutral grotesque sans family, regular weight four hundred only, with a generic sans-serif fallback. Base size is twenty pixels on a twenty-four pixel line height below the wide breakpoint, and twenty-two pixels on a forty pixel line height at five hundred ninety-one pixels and wider. Letter spacing is nought point seven five pixels on counters, titles, the contact panel and the landscape prompt. Overlay copy is fourteen pixels on eighteen pixel leading with nought point five pixel letter spacing on small screens, rising to twenty pixels on twenty-four pixel leading when wide. The contact statement is twenty-eight pixels on thirty-four pixel leading when wide. Headings inherit the base size; hierarchy comes from position and whitespace, never from scale. Selection background is the muted gold with ink text left unchanged.

## §2 Opening reveal

The first screen is a fixed full-viewport white header layered above the stack. Centred in it, a wordmark placeholder panel occupies a square region whose height is the full viewport width capped at eighty percent of viewport height; the mark itself is sixty-six point six six six five percent of that region's height, centred both ways. A black blind covers the whole header at first. When the opening sequence starts, the blind height animates from one hundred percent to zero over five hundred milliseconds with cubic-bezier(0.25, 0.25, 0.185, 0.99), rolling upward to expose the mark. A reversed, inverted copy of the mark sits behind the blind so the reveal reads as light emerging from black. One thousand milliseconds after the roll-up begins, the stack is shown and the header fades out: opacity to zero over five hundred milliseconds with ease after a five hundred millisecond delay, then display none. A five-pixel-wide gold loading bar is anchored to the bottom right corner; its height transitions over one hundred milliseconds with ease while assets load, and on completion its opacity fades to zero over three hundred milliseconds with ease after a three hundred millisecond delay. The bar is a progress artefact only and must never be mistaken for content.

## §3 The project stack

Beneath the header sits a fixed full-viewport stack region. Its list is plain white, full width and height, with no markers, margin or padding. Each of the seventeen items is absolutely positioned to fill the viewport, stacked invisibly at opacity zero with a negative stacking order. The visible item is opacity one at stacking order one. Showing an item is instant: opacity transitions over zero milliseconds, while hiding an item fades opacity over one hundred fifty milliseconds with ease and delays the stacking-order change by one hundred fifty milliseconds so the outgoing panel dissolves beneath the incoming one. Inside each item, a vertical flex column distributes three bands: a counter band that grows to fill spare height with a ten-pixel bottom margin, the image band, and a title band that grows with a ten-pixel top margin. Counter and title bands are white and centre their text. The image band is a square region, height equal to viewport width capped at eighty percent of the item height, centring the placeholder panel. Portrait panels are sixty-six point six six six five percent wide and full height of the band; landscape panels are full width and sixty-six point six six six five percent high. The seventeen fictional projects, in order, are:

- 01 — Harbour Lights Festival: one portrait placeholder panel, counter reading 01 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 02 — Miso House: one landscape placeholder panel, counter reading 02 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 03 — Alder and Vine: one portrait placeholder panel, counter reading 03 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 04 — North Table: one landscape placeholder panel, counter reading 04 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 05 — Ember Room: one portrait placeholder panel, counter reading 05 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 06 — The Copper Tap: one landscape placeholder panel, counter reading 06 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 07 — Fern Skincare: one portrait placeholder panel, counter reading 07 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 08 — The Station Tavern: one landscape placeholder panel, counter reading 08 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 09 — Wrap and Weave: one portrait placeholder panel, counter reading 09 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 10 — Parliament Row Kitchen: one landscape placeholder panel, counter reading 10 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 11 — June Hartley Studio: one portrait placeholder panel, counter reading 11 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 12 — Stone and Stem: one landscape placeholder panel, counter reading 12 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 13 — Vine Trail Tours: one portrait placeholder panel, counter reading 13 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 14 — Petal and Root: one landscape placeholder panel, counter reading 14 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 15 — The Hart and Flower: one portrait placeholder panel, counter reading 15 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 16 — Extra Quiet Perception: one landscape placeholder panel, counter reading 16 of seventeen, title link centred under the panel, hover reveals counter and title together.
- 17 — Lakeside House: one portrait placeholder panel, counter reading 17 of seventeen, title link centred under the panel, hover reveals counter and title together.

## §4 Stack interaction

Clicking or tapping the visible image advances to the next project; clicking the title follows that project's fictional case link instead. On wide screens the image cursor becomes a small cross mark, eleven by thirteen pixel hotspot, in dark or light variant depending on panel brightness, signalling that the image is a control rather than a link. When the stack is active on a wide screen, counter and title rest at opacity zero, fading over three hundred milliseconds with ease-out; hovering the item fades both back to opacity one over the same three hundred milliseconds. The title carries an invisible centred hit area fifty percent wide so the hover state is easy to hold. Touch devices keep counter and title visible at all times, since there is no hover. Keyboard: right arrow and space advance, left arrow returns, and focus outlines use the muted gold at two pixels with a two-pixel offset. Advancing past the seventeenth project hides the stack and reveals the contact panel; returning from the contact panel restores the last project.

## §5 Project overlay

Some projects open an overlay instead of navigating. The overlay is fixed to all four edges at the highest stacking order, a centred flex column, initially display none at opacity zero. Opening first makes it display flex, then fades opacity to one over one hundred fifty milliseconds with ease, while the project image beneath blurs to a five-pixel blur with a one hundred fifty millisecond ease filter transition. Overlay content is white, centred, fourteen pixels on small screens and twenty pixels when wide, with twenty pixels of padding. Where a project has moving imagery, the overlay holds a labelled video placeholder filling its region, muted and looping, with a visible pause control; it never autoplays with sound. Closing reverses the fade over one hundred fifty milliseconds and removes the blur over the same duration. Escape closes the overlay and returns focus to the title that opened it.

## §6 Contact panel

The final panel is a fixed full-viewport white region behind the stack, revealed when the stack hides. It is a vertical flex column with space distributed around three bands: a header band that grows, a central copy band, and a footer band that grows. The header band centres the studio name as a heading; hovering it on wide screens turns it muted gold over one hundred fifty milliseconds with ease and shows a pointer, signalling a return to the stack. The central band is the square region again, height equal to viewport width capped at eighty percent, holding centred paragraphs with twenty-pixel vertical margins when wide and thirteen-pixel margins when narrow. The statement reads that Rowan Field is an independent studio specialising in identity, website and graphic design. Below it, a fictional address line for Unit Four, Fourteen Mill Lane, Exampleton, followed by a fictional telephone number written in words and digits, then an email link to studio@rowanfield.example, and a social profile link labelled plainly as a social profile. The footer band centres a privacy notice link. If the visitor stays on this panel, an idle timer inverts it: background and text cross-fade to black background and white text over two thousand milliseconds with ease, links included. Moving the pointer or pressing a key reverts the panel over five hundred milliseconds with ease. The inversion is slow enough to feel like dusk rather than a theme toggle, and it must never trigger while the stack is visible.

## §7 Landscape prompt

On phones between three hundred twenty and seven hundred thirty-six pixels device width held in landscape, the header, stack and contact panel are hidden and a black full-screen prompt appears instead: white twenty-two pixel text on twenty-six pixel leading, letter spacing nought point seven five pixels, centred, reading as a polite request to turn the device portrait. The exception is a showreel state, where the contact panel's central band alone remains visible at natural height. Rotating back to portrait restores the exact panel and project that were visible before, with no replay of the opening reveal.

## §8A Motion Table

Sources are labelled by trust order: CDP rendered values first, then CSS measured values, then script literals. Rows marked untriggered were measured in code but not observed firing during capture; implement them exactly as written regardless.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Opening sequence start | Reveal blind height | one hundred percent to zero | five hundred milliseconds, no delay | cubic-bezier(0.25, 0.25, 0.185, 0.99) | None, fixed layer | Plain CSS transition; no library needed | Blind removed instantly, mark shown at once | CDP rendered, eight events |
| Stack shown, one thousand milliseconds after roll-up | Header opacity, then display | one to zero, then none | five hundred milliseconds after five hundred millisecond delay | ease | None | Plain CSS transition plus script timer | Instant hide | CSS measured |
| Asset loading | Gold loading bar height, then opacity | zero to full height, then one to zero | height one hundred milliseconds; opacity three hundred milliseconds after three hundred millisecond delay | ease | None | Plain CSS transition | Bar hidden entirely | CSS measured, untriggered |
| Advance or return | Stack item opacity and stacking order | incoming zero to one instantly; outgoing one to zero | incoming zero milliseconds; outgoing one hundred fifty milliseconds, stacking change delayed one hundred fifty milliseconds | ease | None, no document scroll | Plain CSS transition | Instant swap both ways | CSS measured |
| Hover item, wide screens | Counter and title opacity | zero to one on hover, one to zero on leave | three hundred milliseconds | ease-out | None | Plain CSS transition | Opacity change instant | CSS measured |
| Hover link or heading, wide screens | Link colour, icon fill | ink to muted gold | one hundred fifty milliseconds | ease | None | Plain CSS transition | Instant colour change | CSS measured |
| Open overlay | Overlay opacity; image filter blur | zero to one; zero to five pixel blur | one hundred fifty milliseconds each | ease | None | Plain CSS transition | No blur, instant overlay | CSS measured, untriggered |
| Close overlay | Overlay opacity; image filter blur | one to zero; five pixel blur to zero | one hundred fifty milliseconds each | ease | None | Plain CSS transition | Instant | CSS measured, untriggered |
| Idle on contact panel | Panel background and text colour, links included | white and ink to black and white | two thousand milliseconds | ease | None | Plain CSS transition plus idle timer | No inversion; panel stays white | CSS measured |
| Pointer or key activity after inversion | Panel background and text colour | black and white back to white and ink | five hundred milliseconds | ease | None | Plain CSS transition | Not applicable | CSS measured |
| Hover overlay title input, wide screens | Title colour | ink to muted gold | one hundred fifty milliseconds | ease | None | Plain CSS transition | Instant | CSS measured |

There is no keyframe animation anywhere in this design, no scroll-driven motion, no stagger and no parallax. If a proposed effect is not in this table, it does not belong in the build.

## Responsive

Below five hundred ninety-one pixels the base type is twenty pixels on twenty-four pixel leading, counter and title stay visible without hover, overlay copy is fourteen pixels, and contact paragraphs use thirteen-pixel vertical margins. At five hundred ninety-one pixels and wider, type rises to twenty-two on forty, hover states and the cross cursor appear, counter and title rest hidden until hover, overlay copy rises to twenty pixels and contact margins widen to twenty pixels. The square image band always caps at eighty percent of viewport height, so on short wide windows the bands above and below shrink first and the image never crops. Portrait panels keep their sixty-six point six six six five percent width at every size. Phone landscape shows the portrait prompt as specified. At a three hundred twenty pixel width the counter, title and contact statement must wrap without overlap and without horizontal scrolling; the gold loading bar remains five pixels wide at the bottom right.

## What does not exist

There is no navigation menu, no logo lockup beyond the opening mark, no thumbnail grid, no project index page, no about page, no services list, no testimonials, no awards list, no blog, no newsletter form, no contact form, no map, no cookie banner, no search, no filtering, no sorting, no pagination, no footer columns and no social icon row. There are no cards, shadows, borders, rounded corners or gradients in the interface chrome. Do not add a scroll indicator, a progress percentage, project descriptions, client logos, dates, categories or credits to the stack panels; counter, image and title are the complete anatomy. Do not add sound, autoplay audio or a showreel on the home screen.

## Build

Build one self-contained page with semantic landmarks: a header for the reveal, a main region containing an ordered list of seventeen project items, and a footer region for the contact panel. Keep the stack state in a single index variable; render visibility by toggling classes so the measured transitions do the work. Preload the first three placeholder panels, lazy-load the rest, and reserve each panel's aspect ratio so nothing shifts. The opening sequence must not block interaction for longer than the measured reveal: if assets stall, show the stack anyway after the one thousand millisecond timer. Announce project changes politely to assistive technology with the counter and title text. Every placeholder panel carries a role of image and a label naming it as a placeholder for its fictional project. The email link is a mail link; the telephone number is plain text. No external requests are required beyond the page itself and its placeholder artwork.

## Verify

Open the page at a wide desktop viewport and confirm the black blind rolls up over five hundred milliseconds, the wordmark is revealed, and the first project appears with counter and title hidden until hover. Step through all seventeen projects by click, tap and arrow keys, confirming instant incoming panels, one hundred fifty millisecond outgoing fades, and correct counters throughout. Open an overlay project and confirm the five-pixel blur and one hundred fifty millisecond fade; close it with Escape. Advance past the last project to the contact panel, wait for the two-thousand-millisecond inversion to black, then move the pointer and confirm the five-hundred-millisecond revert. Resize below five hundred ninety-one pixels and confirm smaller type and always-visible counter and title. Rotate a phone-sized viewport to landscape and confirm the portrait prompt, then back. Enable reduced motion and confirm instant swaps, no blur and no inversion. Finally, search the finished file for any real studio, client, person or place name and confirm none appears; only the fictional Rowan Field wording and its seventeen fictional projects may be present.

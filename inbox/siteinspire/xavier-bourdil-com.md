---
title: Aldous Reed
sourceUrl: https://xavierbourdil.com/
siteType: Portfolio
author: agot
tags: photography, fullscreen-carousel, dark-gallery, minimal-nav, portrait-images
---

# Aldous Reed

## Role

You are a front-end developer building a single-page photography portfolio for a fictional photographer named Aldous Reed. The page is not a marketing site with stacked sections; it is one full-viewport horizontal gallery. A transparent navigation bar floats over a near-black stage, and five portrait-format photographic series sit in a draggable, arrow-driven carousel that fills the entire window height. Every other decision — the tiny uppercase type, the white-on-black palette, the absence of body copy — serves the photographs. Build it as one self-contained page with no backend, no account system, and no checkout. The shop and about destinations exist as navigation labels only and must not open real external destinations in the replica; wire them as inert links that point to the top of the page or to a clearly labelled placeholder panel.

## Goal

Recreate the measured experience exactly: a 100vh dark stage in #111111, a 70px transparent header with the photographer's name on the left and three comma-separated uppercase links on the right, and a horizontal carousel of five series — Figures, Portraits, Streets, Landscapes, and Details — each shown as a tall portrait image with a small uppercase series label and a larger uppercase series word beneath or over it. The visitor moves between series by dragging, by clicking the invisible left and right halves of the stage, or by keyboard. Hovering a slide dims its image to forty percent opacity so the label reads clearly. The section fades in on load over 700ms. Nothing scrolls vertically on desktop; the page height equals the viewport height.

## Rules

- Use only fictional names, labels, and copy. The photographer is Aldous Reed; the five series are Figures, Portraits, Streets, Landscapes, and Details.
- Every photograph is a labelled placeholder box, for example a dark grey rectangle carrying the text "Placeholder photograph — Figures series, portrait format". Never hotlink, embed, or imitate a real photograph, and never reproduce a real person's likeness.
- No prices, no currency symbols, no phone numbers, and no real email addresses anywhere. If a contact address is needed, use hello@aldousreed.example and never place it at the end of a sentence.
- Keep the palette to the measured hex values in section 1. Do not introduce accent colours, gradients, shadows, or rounded corners; the reference design is flat, square, and monochrome.
- Type stays small and uppercase in the chrome of the page. The only large text is the series word at 20px; there is no hero headline and no paragraph copy on the homepage.
- Motion must match the motion table in section 8A, including durations, easings, and the reduced-motion fallback. Do not add parallax, scroll-triggered reveals below the fold, or decorative loops that are not listed there.
- The carousel must be operable by keyboard and must expose its state to assistive technology with appropriate roles and labels.
- The page must not scroll vertically at desktop sizes, and must not overflow horizontally at a 390px-wide mobile viewport.

# Replica Specification

## §1 Palette and type

Measured palette, in order of importance:

- Stage background: #111111. This near-black fills the whole viewport behind the carousel, the transition wrapper, and every slide cell, including the empty space around each portrait image. Odd and even cells share the same #111111; there is no alternation.
- Primary text and icon colour: #FFFFFF. The logo wordmark, the navigation links, the small series label, the large series word, and the arrow glyphs are all pure white.
- Pure black: #000000. Used for the hamburger strokes in the compact menu state and as the base ink token; on this dark homepage it is mostly latent, but keep the token defined.
- Mid grey: #848484. A secondary grey token present in the measured stylesheet; use it only for muted placeholder captions so they sit below white in the hierarchy.
- Progress and hairline grey: #999999. The thin top progress hairline uses this grey at a height of 3px. In the replica this hairline is a loading artefact and is not replicated as a design element; the token is recorded here for completeness only.
- Supporting greys measured in the wider stylesheet, available for placeholder fills and borders if needed: #E6E6E6, #CCCCCC, #666666, #BBBBBB, #F5F5F5, #F9F9F9, #333333. None of these should appear as large surfaces on the homepage; the stage remains #111111.

Typography. The reference uses a neutral grotesque sans-serif at weight 500 for headings and labels, with a humanist sans at weight 400 as the general body face. In the replica use a system grotesque stack such as "Helvetica Neue", Arial, sans-serif at weight 500 for the wordmark, navigation, and series labels, and the same stack at weight 400 for any incidental text. Do not load a display serif. The root font size is 18px, and the measured sizes below are given in pixels after that root is applied:

- Wordmark and navigation links: 14px, weight 500, uppercase, line-height 24px, letter-spacing about 0.9px on the wordmark. Navigation links sit inline with a left padding of 2px and are separated by commas that are part of the label text, so the right-hand group reads "Selections, About, Shop" as three links.
- Small series label: 12px, uppercase, letter-spacing 1.5px, line-height 50 percent of its size, colour #FFFFFF, inside a title block padded by 72px on desktop.
- Large series word: 20px, uppercase, colour #FFFFFF, padding-top 10px, line-height 1. This is the biggest type on the page; resist enlarging it.
- General paragraph size, if a placeholder caption needs one: 14px with line-height 1.5.
- Hamburger icon, compact state: 24px wide, strokes 2px tall, the middle stroke offset by a 7px top margin, the outer strokes translated 6px up and down, moving to 8px on hover.

Layout tokens: content container maximum width 1516px; at viewports of 1170px and wider the container side padding is 30px and the column gutters are 16px; below 1170px the gutters are 15px. The header inner offsets are 30px from each edge on desktop. The carousel section is exactly 100vh tall, its row and column are 100 percent height, and the section carries a negative top margin of minus five percent so the stage tucks under the transparent header.

## §2 Header and navigation

The header is a transparent bar, 70px tall, positioned over the top of the stage with no background colour, no border, and no shadow. On the left, the wordmark "Aldous Reed" in 14px uppercase white links back to the top of the page. On the right, three uppercase white links read "Selections,", "About,", and "Shop", each 14px, laid out inline with the commas included in the first two labels so the group reads as a single comma-separated phrase. The header does not gain a background on scroll because the page does not scroll; it is effectively fixed over the gallery. In the compact state a hamburger control appears: three 2px strokes, 24px wide, opening a full-screen menu that repeats the same three links. The menu overlay itself uses the same #111111 background and white uppercase 14px links, centred, with generous vertical spacing of at least 24px between items. Keep the header above the carousel in stacking order so the invisible carousel arrow zones never cover the links; the arrow zones must start below the 70px header band or the header must receive pointer events first.

## §3 The fullscreen carousel stage

The stage is one section, 100vh tall, background #111111, containing a horizontal carousel of five slides. Each slide cell is the full height of the stage and holds one portrait-format placeholder image with a natural aspect ratio of roughly three units wide to four units tall, matching measured image dimensions of 864 by 1148 pixels. The image is centred in its cell and scaled to fill the cell height without distortion; on a 1920 by 1000 viewport the visible image column is about 750px wide, leaving dark #111111 margins on both sides. Only one series is centred at a time, with the neighbouring slides partially visible or just off-stage depending on cell width; the carousel wraps around so moving past Details returns to Figures. Dragging horizontally moves the track with pointer-following physics and a flick settles on the nearest slide. The previous and next controls are invisible zones each covering fifty percent of the stage width and the full stage height, anchored to the left and right edges respectively, with transparent backgrounds and a white arrow glyph that appears at the vertical centre near each edge. Their opacity transitions over 200ms linear. There are no page dots, no slide counter, no captions under the images, and no autoplay; the gallery waits for the visitor.

## §4 Series labels

Each slide carries a title block padded by 72px on desktop. Inside it, a small label at 12px uppercase with 1.5px letter-spacing sits above a large word at 20px uppercase with 10px of padding above it. Both are #FFFFFF and left-aligned within the block. The five pairs, using fictional series names, are: small label "Series one" over "Figures"; "Series two" over "Portraits"; "Series three" over "Streets"; "Series four" over "Landscapes"; "Series five" over "Details". The small label may also be the single word "Selection" repeated, but the numbered form above is preferred because it gives the replica a clear order. When a slide is hovered, its image dims to opacity 0.4 over 300ms with ease timing, which is what makes the white label legible against a bright photograph; the label itself does not move, scale, or change colour on hover. The whole slide is a link to that series; in the replica the link is inert and must not navigate to a real destination.

## §5 Placeholder imagery

Each of the five slides shows one labelled placeholder box instead of a photograph. The box fills the same portrait area the photograph would occupy, uses a flat fill drawn from the supporting greys — for example #333333 for Figures, #2A2A2A for Portraits, #3A3A3A for Streets, #262626 for Landscapes, and #303030 for Details — and carries centred caption text in #848484 at 12px uppercase with 1.5px letter-spacing reading, for example, "Placeholder photograph — Figures". The caption must remain readable when the box dims to opacity 0.4 on hover, so keep the caption as a sibling overlay rather than a child of the dimming layer, or accept the dimming as part of the effect. Do not use stock photography, generated faces, or gradient art in place of the boxes; the point of the replica is the layout and motion, not the imagery. Alt text for each box describes it as a placeholder for the named series.

## §6 Footer and page end

There is no visible footer on the homepage. The stage ends at the bottom of the viewport and the page does not continue. Do not add a footer, a copyright line, social icons, a newsletter form, or a contact block; their absence is part of the design. If the build needs a document title, use "Aldous Reed — Photography". Meta description, if present, is one fictional sentence about photographic series of figures, portraits, streets, landscapes, and details, with no real place names.

## §7 Interaction model

Pointer: dragging the stage horizontally scrubs the carousel track; releasing with velocity flicks to the adjacent slide; clicking the left invisible half goes to the previous series and clicking the right invisible half goes to the next. Hovering a slide dims its image to 0.4 opacity; hovering the arrow zones raises the arrow glyph opacity. Keyboard: left and right arrow keys move between series when the carousel has focus, and the focus outline must be visible against #111111, for example a 2px solid #FFFFFF outline offset by 4px. Touch: horizontal swipe moves between series; vertical swipe does nothing because the page does not scroll. The header links and the hamburger remain clickable at all times. No modal, lightbox, or zoom state exists on the homepage; clicking a slide image itself, outside the arrow zones, follows the inert series link and therefore does nothing visible in the replica.

## §8A Motion Table

Sources are labelled by trust order: CDP rendered values first, then CSS measured declarations, then JS literals. Where a rendered value disagrees with a declared value, both are recorded and the rendered value governs the build.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Carousel section, opacity | 0 to 1 | 700ms, delay 0ms, no stagger | ease-out | None; runs once on load, page does not scroll | Plain CSS transition; no library needed | Show section at opacity 1 immediately | CDP rendered |
| 2 | Page load | Unnamed overlay div, opacity | 0 to 1 | 350ms, delay 0ms | linear | None | Plain CSS transition | Instant, no fade | CDP rendered |
| 3 | Hover or focus on stage edges | Previous arrow button, opacity | Resting opacity to full opacity | 200ms, delay 0ms | linear | None | Carousel library button styling; free alternative is a hand-rolled button with a CSS opacity transition | Opacity changes instantly | CDP rendered |
| 4 | Hover or focus on stage edges | Next arrow button, opacity | Resting opacity to full opacity | 200ms, delay 0ms | linear | None | Same as row 3 | Opacity changes instantly | CDP rendered |
| 5 | Hover on a slide | Slide image layer, opacity | 1 to 0.4 | 300ms, delay 0ms | ease | None | Plain CSS transition on the image wrapper | Dim instantly to 0.4 with no transition | CSS measured |
| 6 | Drag, flick, arrow click, or arrow key | Carousel track, transform translateX | Current slide offset to adjacent slide offset | Physics-driven; settle governed by friction 0.35 and attraction, no fixed duration | Library physics curve, effectively ease-out | Horizontal only; vertical scroll locked | A draggable carousel library of the Flickity family; free alternative is a scroll-snap track with pointer-drag handling in vanilla script | Jump directly to the target slide with no sliding | JS literal for friction; behaviour observed in rendered page |
| 7 | Hover on navigation links | Header links, all properties | Resting white to hover state | 200ms, delay 0ms | linear | None | Plain CSS transition, the most common declaration in the stylesheet at fourteen occurrences | Instant state change | CSS measured |
| 8 | Hover on menu icon | Hamburger outer strokes, transform translateY | 6px offset to 8px offset, mirrored top and bottom | 200ms, delay 0ms | linear | None | Plain CSS transition | Strokes stay at 6px offset | CSS measured offsets; timing from the shared 200ms linear rule |
| 9 | Scroll-triggered reveal setup | Section reveal elements, opacity and transform | Hidden offset state to natural position | 400ms, delay 0ms, stagger equal to per-element delay value | Library default ease | Would trigger on scroll into view; on this one-viewport page it resolves during load | An animation library of the GSAP family with a scroll-trigger plugin; free alternative is an IntersectionObserver adding a class with a 400ms CSS transition | Elements shown in final state with no movement | JS literal |
| 10 | General interface feedback | Buttons and links, all properties | Resting to hover or active state | 300ms, delay 0ms | ease | None | Plain CSS transition, nine occurrences in the stylesheet | Instant state change | CSS measured |
| 11 | Image or panel fade | Fading panels, opacity | 0 to 1 or 1 to 0 | 250ms, delay 0ms | ease-out | None | Plain CSS transition | Instant | CSS measured |
| 12 | Emphasised panel entrance | Panels using the expo curve, all properties | Offset or transparent to natural | 700ms to 800ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) | None on this page | Plain CSS transition with the measured custom easing token | Instant final state | CSS measured |

Notes on disagreements and exclusions. The rendered section fade is 700ms ease-out, which matches the 700ms expo-curve family in the stylesheet in duration but not in easing name; build row 1 as 700ms ease-out because the rendered value governs. The arrow buttons render at 200ms linear even though the wider stylesheet also contains 300ms ease rules for other buttons; the 200ms linear value is the one that applies to the carousel arrows. A thin top progress hairline animating its width was observed during load; it is a loading artefact, is excluded from the genuine motion count, and must not be replicated. A 50-second linear cover-zoom keyframe exists in the stylesheet for cover layouts, but no cover element is present on this homepage, so it is not part of the replica and must not be added. Spinner and preloader keyframes in the stylesheet are likewise absent from the homepage and are not replicated. No prefers-reduced-motion block was measured in the reference stylesheet; the fallbacks in the table are therefore specified by this brief rather than copied, and they must be implemented regardless.

## Responsive

Breakpoints measured in the stylesheet: up to 543.98px, 544px to 767.98px, 768px to 991.98px, 992px to 1169.98px, and 1170px and wider. Container side padding is 30px at 1170px and wider; column gutters are 15px below 1170px and 16px at and above it. At a 390px-wide mobile viewport the rendered page shows no horizontal overflow and no heading element, because the homepage has no headline; the stage remains 100vh and the portrait image column narrows to fit the width while keeping its three-to-four aspect. On mobile the header keeps the wordmark on the left and collapses the three links behind the hamburger control; the series title block padding reduces from 72px to 24px so the 12px label and 20px word stay inside the image column. Arrow zones remain the left and right halves of the stage, which on touch devices means a tap on either half changes series; make sure the header band still receives taps first. Type sizes do not scale up on large screens: the wordmark and links stay 14px, the label 12px, and the series word 20px at every breakpoint, which is why the page feels like a gallery wall rather than a poster.

## What does not exist

- No hero headline, subheadline, or paragraph copy on the homepage.
- No footer, copyright line, social icons, or newsletter form.
- No page dots, slide counter, thumbnails strip, or autoplay.
- No lightbox, zoom, or single-image view on the homepage.
- No prices, product grid, cart, or checkout, despite the Shop label in the navigation.
- No contact form, map, address, or phone number.
- No accent colour, gradient, drop shadow, or rounded corner anywhere.
- No vertical scrolling content below the stage on desktop.
- No cookie banner, consent dialog, or loading spinner as a designed element.
- No video, audio, or animated background.

## Build

Build one static page. Structure: a header element containing the wordmark link, a nav with the three links, and a hamburger button for the compact state; a main element containing one section of height 100vh with background #111111; inside it, a carousel viewport with a track of five slide cells, each cell containing a placeholder box, a title block with the small label and large word, and an inert series link; previous and next buttons positioned as transparent half-width zones with white arrow glyphs. Style with plain CSS custom properties for the palette tokens in section 1, the 18px root size, and the measured type sizes. Implement the carousel either with a draggable carousel library or with a scroll-snap track plus pointer-drag handling; either way it must wrap around, respond to arrow keys, and settle with friction-based easing rather than a fixed-duration tween. Add the load fade on the section at 700ms ease-out, the arrow opacity transitions at 200ms linear, the slide hover dim at 300ms ease to opacity 0.4, and the link transitions at 200ms linear. Include a prefers-reduced-motion media query that removes the fade, the dim transition, and the sliding settle, jumping directly between slides. Give the carousel region an accessible label, mark the current slide for assistive technology, and keep a visible focus outline. No build step, framework, or external asset is required; system font stacks and placeholder boxes keep the page self-contained.

## Verify

- Load the page at 1920 by 1000: the stage fills the viewport in #111111, the header is transparent with white 14px uppercase text, one portrait placeholder is centred, and the page does not scroll vertically.
- Confirm the section fades from opacity 0 to 1 over about 700ms with an ease-out curve, and that no progress hairline or spinner is present.
- Hover a slide: its image layer dims to opacity 0.4 over 300ms ease while the 12px label and 20px word stay white and still.
- Click the right half of the stage, then the left half: the carousel moves one series each way and wraps from Details back to Figures; drag and flick behave the same; arrow keys work when the carousel is focused.
- Hover the stage edges: each arrow glyph fades in over 200ms linear.
- Resize to 390px wide: no horizontal overflow, the hamburger appears, the title block padding is 24px, and taps on each half still change series without covering the header.
- Enable reduced motion in the operating system or browser: the fade, dim transition, and sliding settle are gone, and slides change instantly.
- Search the finished page text for any real name, real place, currency symbol, phone number, or non-example email address; there must be none. Confirm every image area is a labelled placeholder box.

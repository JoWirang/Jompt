---
title: Corvin Ashgrove
sourceUrl: https://jonasreymondin.com/
siteType: Portfolio
author: agot
tags: portfolio, full-screen slider, glass navigation, rolling counter, neo-grotesque
---

# Corvin Ashgrove

## Role

You are a senior front-end engineer building the homepage of a fictional independent creative front-end developer. Reproduce the layout, motion timings, and interaction behaviour specified below as closely as possible, using entirely fictional brand, copy, project names, and contact details. The page is a single full-viewport composition, not a scrolling document: a loader with masked rising text, a giant name treatment over a full-bleed project slider, a centred glass thumbnail strip, a rolling edition counter, and a floating pill navigation docked near the bottom edge. Everything moves with measured, deliberate easing curves; nothing uses generic defaults.

Evidence note for the builder: the timings below come from a terminal dissection of the served CSS, a grep of the JavaScript chunks, and a rendered-animation capture of the loading sequence. Interactive states that could not be operated live during capture are labelled as inferred from class names and CSS state rules; implement them exactly as specified here.

## Goal

Build one self-contained homepage that fills exactly one viewport height (100svh) with no page scroll. In order of layers: a fixed loader overlay, a full-bleed mirrored project slider of fourteen slides, a top header bar, a centred hero text block, a glass thumbnail navigation strip across the middle, four small cross marks, and a floating bottom navigation pill with an overlay dimmer behind it. A custom mouse follower replaces the native cursor affordance on pointer devices. The visitor cycles through fourteen fictional projects; the background slide, the thumbnail strip, the project title, and the rolling counter stay in sync.

## Rules

- Use only fictional content. The developer is Corvin Ashgrove; do not use any real person, studio, client, project, or place name anywhere in the build.
- Write all visible copy in English. Keep it terse and typographic: short labels, one role line, one availability line, project titles.
- No currency symbols and no prices anywhere. If an amount is ever needed, spell it out in words.
- Contact details are fictional: write to hello@corvinashgrove.example for new commissions, and keep that address mid-sentence exactly as shown here.
- Project imagery is labelled placeholders only, never photographs of people. Each placeholder is a rich duotone gradient panel carrying the project title in small type at one corner, so slide changes read clearly without real artwork.
- Honour prefers-reduced-motion everywhere, even though the reference stylesheet ships no reduced-motion block: no loader text rise, no rolling counter spin, instant slide changes, and all reveals shown in their final state.
- Do not add sections below the fold, a footer, testimonials, a contact form, or a blog. The composition is deliberately one screen: loader, slider, header, hero text, thumbnail strip, bottom pill.
- Keep the project list usable without JavaScript by rendering a plain fallback list of the fourteen project titles inside a noscript element.

# Replica Specification

## §1 Palette and type

Measured palette, use these hex values exactly:

- Warm paper light: #fdfaf8, used for the loader background and hero text on imagery.
- Near-black ink: #0a0b0d. Warm charcoal: #2a2928. Muted warm grey: #6d6a67 for secondary labels.
- Brand brown: #502812. Brand burnt orange: #c94700. These two are accents only: selection colour, small marks, active states, never large fields.
- Glass navigation fill: #0a0b0d at fifty percent opacity with a backdrop blur of 2rem; on hover the pill fill deepens to #212224 at eighty percent opacity and the blur tightens to 30px.
- Overlay dimmer behind the open navigation: black at twenty percent opacity.
- Hairlines on imagery: white at eight to ten percent opacity. Placeholder slide gradients may use the brand brown and burnt orange darkened toward #0a0b0d.

Typography: a neo-grotesque sans in the Neue Montreal family, four faces — Regular, Medium, Bold, and Italic — with Arial and Helvetica fallbacks. All sizes are fluid clamps driven by viewport width with the formula pattern clamp(min, min plus slope over 960 times (100vw minus 480px), max). The measured scale steps are: display clamp(6.25rem, fluid, 25rem) for the giant name; clamp(2rem, fluid, 5rem); clamp(1.5rem, fluid, 2.3125rem); clamp(1.25rem, fluid, 1.75rem); clamp(1.125rem, fluid, 2.3125rem); body and labels clamp(0.875rem, fluid, 1.125rem); micro labels clamp(0.5625rem, fluid, 0.9375rem). Line-height on display type is tight, roughly 0.95 to 1.05. The accessible h1 is visually hidden at font-size 0; the visible name treatment is decorative text duplicating it. Selection colour inverts to ink background with paper text.

Radii are small and precise: the glass thumbnail strip uses a fluid radius clamp(0.3375rem, fluid, 0.5625rem); navigation pills are fully rounded. Shadows are minimal; depth comes from backdrop blur and opacity, not drop shadows.

## §2 Loader

A fixed overlay covers the viewport at z-index 10001, flex-aligned centre vertically and start horizontally, with a paper #fdfaf8 background layer behind the text. The inner block spans the full width. Loader text sits inside overflow-hidden masks; each word span starts translated down by one hundred percent of its height and rises to zero over 400ms with cubic-bezier(0.65, 0, 0.35, 1) when the visible class lands. The loader copy is the developer name and the edition label, for example "Corvin Ashgrove" and "Folio 06", set large in the neo-grotesque. When loading completes, the background layer and the inner text fade to opacity 0 over 200ms ease, then the overlay is removed from the layout. The rendered capture confirms this exact sequence: a 400ms masked rise, then 200ms opacity fades on the background pseudo-element and the inner block. Under reduced motion, show the text statically and remove the overlay instantly once assets are ready.

## §3 Full-bleed project slider

Behind everything sits a mirrored slider of fourteen slides. Each slide is 102vw wide, full height, flex-centred, overflow hidden, promoted with translateZ(0) and will-change transform. The slide image fills the frame with object-fit cover; in this build each slide is a labelled duotone placeholder panel instead. Slides crossfade and drift rather than hard-cutting: the simple-slide state transition is all properties over 400ms ease, including its pseudo-element overlay, and the rendered capture shows twelve background-colour transitions of 400ms ease firing across the slide set during the intro settle. Two image renditions exist per project in the reference (a large 2100 by 1575 rendition and a 900 by 675 rendition); mirror that with responsive placeholder sizes so the strip thumbnails stay light. The first slide loads eagerly, the rest lazily. There is no video anywhere on the page; do not add one.

The fourteen fictional projects, in order: Ternwick, Brindle Works, Vesperline, Folio 05, Factum, Galena Reel, Millrace Standard, Salt and Ashenford, Rookery, Fernway, Harrowgate Exchange, Cask and Kilnwick, Ostara Room, Folio 04. Each title appears as the slide placeholder label, in the thumbnail strip, and in the bottom pill current-project readout. Two entries are earlier editions of the portfolio itself, numbered 05 and 04, which explains the edition counter in the hero.

## §4 Header bar and hero text

The hero section is a flex column, height 100svh, width one hundred percent, content starting at the top. The inner block is a centred flex column with height calc(50 percent plus a fluid 1.8rem to 3rem), padding fluid 1rem to 2rem, text colour paper #fdfaf8, and space-between distribution so the header bar pins to the top and the hero text block sits at the vertical middle. The header bar carries six items spread across the width: the wordmark, the edition label, the role line, the availability line, the year mark, and a contact link. Measured visible strings to fictionalise in spirit: an edition label reading "Folio 06", the name, a copyright year mark, the role line "Independent Creative Front-End Developer", and an availability line in month-dot-year form such as "Avail: 11.2026". Keep that terse, tabular character; do not expand into sentences.

The giant name treatment uses the display clamp up to 25rem, tight leading, paper colour, and split-line masked reveals: lines start translated down 110 percent with opacity 0, and animate in over 800ms with cubic-bezier(0.785, 0.135, 0.15, 0.86); the exit state reverses over 600ms with the same curve. Per-line delay is a custom property, defaulting to zero; stagger lines by roughly 90ms each in the build. Four small cross marks are positioned as registration marks around the hero composition, one near each quadrant, drawn as thin plus signs in paper at low opacity.

## §5 Rolling edition counter

Beside the edition label sits a rolling number: two digit columns, each a vertical track of the digits 0 through 9 repeated, inside an overflow-hidden mask one digit tall. The track transform transitions over 600ms with cubic-bezier(0.65, 0, 0.35, 1); the rendered capture confirms both digit columns animating at exactly 600ms on that curve during load, settling on the current edition number 06. When the active project changes to an earlier edition slide, roll the counter to that edition. The digit items are inline blocks in tabular figures so the column never shifts width. Under reduced motion, set the final digits with no roll.

## §6 Glass thumbnail strip

Centred across the middle of the viewport is the thumbnail navigation strip: absolutely positioned at left fifty percent and top fifty percent, translated back by half its own size, with a fluid upward offset of 0.45rem to 0.75rem on smaller screens. It has the glass fill #0a0b0d at fifty percent opacity, backdrop blur 2rem, fluid radius up to 0.5625rem, fluid padding 0.225rem to 0.375rem, and a maximum width of the viewport minus a fluid 2.7rem to 4.5rem. Inside, the fourteen thumbnails sit in a row; the active thumbnail is full opacity and slightly enlarged, inactive thumbnails are dimmed. A progress border element wraps the strip and fills to show position within the fourteen projects. Clicking a thumbnail jumps to that project; arrow keys move one step; dragging or swiping the background slider also advances. The strip is a slider component with synchronised state, not a row of independent links: background slide, thumbnail highlight, progress fill, title readout, and counter all update in the same frame. Slide changes use the 400ms ease state transition from section 3. On narrow screens the strip maximum width tightens to the viewport minus a fluid 1.8rem to 3rem and thumbnails shrink rather than wrapping.

## §7 Floating bottom navigation pill

Fixed near the bottom edge, centred horizontally by translating from 50vw minus half its width, sits the navigation pill at z-index 9998, rising to 10001 when visible. Its bottom offset is a fluid 1rem to 2rem; on the home state it lifts higher, computed from a quarter of the viewport height so it clears the thumbnail strip. The pill background pseudo-element transitions height and width over 300ms with cubic-bezier(0.4, 1, 0.7, 1), and background colour and backdrop blur over 600ms with cubic-bezier(0.76, 0, 0.24, 1); on hover the fill deepens to #212224 at eighty percent and blur tightens to 30px. The whole pill transitions bottom, transform, visibility, and opacity over 400ms with cubic-bezier(0.4, 1, 0.7, 1); the hidden state drops it by half its height, fades it out, and sets visibility hidden. The rendered capture confirms the home pill entering with transform, visibility, and opacity each at 400ms on that curve.

The pill has three width states. Home state: height fluid 2.7rem to 4.5rem, width fluid 13.45rem to 22.42rem, holding Work, About, and Contact links plus the current project readout. Projects state: taller, fluid 4.05rem to 6.75rem, width fluid 22.5rem to 37.5rem, expanding to reveal the project list. About state: width fluid 12.15rem to 20.25rem. State changes animate through the 300ms size and 600ms colour transitions above, so the pill morphs rather than snapping. Inside, navigation buttons transition height and width at 300ms cubic-bezier(0.4, 1, 0.7, 1) with background and blur at 600ms cubic-bezier(0.76, 0, 0.24, 1); button icons rotate and shift over 400ms to 600ms on cubic-bezier(0.76, 0, 0.24, 1), and icon colour follows at 400ms. The current-project readout transitions width at 400ms and colour at 600ms; its icon background and glyph colour transition at 300ms. Project numbers and titles in the expanded list fade opacity over 600ms cubic-bezier(0.76, 0, 0.24, 1). Behind the expanded pill, a fixed overlay dimmer at black twenty percent opacity fades in over 500ms ease and captures clicks to close. These expanded states are inferred from CSS state rules and class names; they were not operated live during capture, so implement them to the measurements given.

## §8 Mouse follower, reveals, and page transitions

On pointer devices a custom mouse follower tracks the cursor: a small circular badge whose opacity transitions over 300ms ease, with an inner content layer transitioning opacity, width, and height over 300ms ease so it expands into a labelled button over interactive zones, for example reading "View" over the slider and "Open" over a thumbnail. The follower button layer fades at 300ms ease. Hide the follower on touch devices and under reduced motion.

Scroll and entrance reveals use a translate-and-fade system: entering elements transition all properties at 300ms ease-out plus opacity and transform at a default 600ms with cubic-bezier(0.215, 0.61, 0.355, 1), delayed by a stagger custom property defaulting to 200ms per index. Exiting elements reverse at 500ms with cubic-bezier(0.55, 0.055, 0.675, 0.19), with the stagger order inverted so the last element leaves first. Route changes crossfade at 150ms ease-in-out; a pixel-fade variant runs 300ms ease. A plain fade enters at 400ms ease-out after a 300ms delay and leaves instantly. A cookie consent bar and modal, if included, animate transform and opacity at 250ms with button colour states at 200ms; keep consent copy fictional and minimal, or omit consent entirely.

JavaScript-side motion literals found in the chunks, to use for slider and intro choreography where CSS does not govern: durations of 300ms, 800ms, 1200ms, and 1500ms; easings power2.out, power2.inOut, power1.inOut, and inOutCubic; a default stagger of 100ms with a 200ms variant. Smooth scrolling on sub-pages uses a lerp-based scroller; the homepage itself does not scroll. The reference stack is a Vue/Nuxt application with GSAP and ScrollTrigger for choreography, Swiper for the synchronised sliders, Lenis for smooth scroll, and a small WebGL helper; free equivalents are GSAP core, Swiper, and Lenis, all open source, or hand-rolled requestAnimationFrame transforms if you prefer zero dependencies. No source maps were served, and no reduced-motion rules exist in the reference CSS, so the reduced-motion behaviour in these rules is a build requirement, not a measured behaviour.

## §8A Motion Table

| # | Element / trigger | Property, from to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Loader text spans, on load | transform translateY 100 percent to 0 | 400ms, delay 0 | cubic-bezier(0.65, 0, 0.35, 1) | CSS measured and CDP rendered |
| 2 | Loader background and inner, on complete | opacity 1 to 0 | 200ms | ease | CSS measured and CDP rendered |
| 3 | Rolling counter digit tracks, on load and edition change | transform, digit roll | 600ms | cubic-bezier(0.65, 0, 0.35, 1) | CSS measured and CDP rendered, two columns |
| 4 | Bottom pill, home entrance | transform, visibility, opacity | 400ms each | cubic-bezier(0.4, 1, 0.7, 1) | CSS measured and CDP rendered |
| 5 | Background slides, project change | all properties including overlay pseudo-element | 400ms | ease | CSS measured; CDP shows twelve 400ms ease background transitions |
| 6 | Split-line hero text, entrance | transform translateY 110 percent to 0, opacity 0 to 1 | 800ms in, stagger about 90ms per line in build | cubic-bezier(0.785, 0.135, 0.15, 0.86) | CSS measured |
| 7 | Split-line hero text, exit | transform to translateY 110 percent, opacity to 0 | 600ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | CSS measured |
| 8 | Pill size morph between home, projects, about | height and width | 300ms | cubic-bezier(0.4, 1, 0.7, 1) | CSS measured, state inferred |
| 9 | Pill fill and blur, hover and state change | background colour, backdrop blur to 30px | 600ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 10 | Navigation overlay dimmer, pill expand | opacity 0 to 1 | 500ms | ease | CSS measured, state inferred |
| 11 | Navigation button icons, hover | transform and colour | 400ms to 600ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 12 | Current-project readout | width 400ms, colour 600ms; icon 300ms | 300ms to 600ms | cubic-bezier(0.4, 1, 0.7, 1) and cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 13 | Project list numbers and titles, expand | opacity | 600ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured, state inferred |
| 14 | Mouse follower and its content | opacity, width, height | 300ms | ease | CSS measured |
| 15 | Reveal system, entrance | opacity and transform, staggered | 600ms, stagger 200ms per index default | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS measured |
| 16 | Reveal system, exit | opacity and transform, reverse stagger | 500ms, stagger 200ms per index default | cubic-bezier(0.55, 0.055, 0.675, 0.19) | CSS measured |
| 17 | Route crossfade | opacity | 150ms | ease-in-out | CSS measured |
| 18 | Pixel-fade variant | opacity | 300ms | ease | CSS measured |
| 19 | Slider and intro choreography | transform and opacity | 300ms, 800ms, 1200ms, 1500ms; stagger 100ms default, 200ms variant | power2.out, power2.inOut, inOutCubic | JS literal, element mapping inferred |
| 20 | Cookie bar and modal, if present | transform and opacity; button states 200ms | 250ms | ease default | CSS measured |

Rows 8, 10, and 13 describe states present in CSS but not operated live during capture. No keyframe animations exist in the reference stylesheet; all motion is transitions plus JavaScript choreography.

## Responsive

Breakpoints measured in the stylesheet: max-width 1024px, 900px (the main tablet and phone rework, thirty-one rules), 768px, and 640px. Fluid clamp sizing does most of the work between breakpoints. At 900px and below the header bar items compress, the hero inner height formula tightens, the pill widths switch to their smaller fluid ranges, and the thumbnail strip maximum width narrows. The rendered mobile capture at 390 by 844 shows a single screen with no horizontal overflow and no page scroll: body scroll height equals the viewport height. Keep that contract at every width: one screen, no scroll, thumbnails shrink instead of wrapping, the pill stays reachable above the bottom safe area, and the giant name scales down through its clamp rather than clipping.

## What does not exist

No video element or video file anywhere on the page. No footer, no below-the-fold sections, no testimonials, no pricing, no contact form, no blog list, no social feed. No keyframe animations in the stylesheet. No reduced-motion block in the reference CSS, which the build must add anyway. No photographs of people; all project imagery is placeholder panels. No real client names, project names, or contact details.

## Build

Build a single self-contained page. Structure: loader overlay, background slider with fourteen placeholder slides, header bar, hero text block with split lines and cross marks, rolling counter, glass thumbnail strip with progress border, overlay dimmer, bottom navigation pill with home, projects, and about states, mouse follower, and a noscript fallback list. Wire one shared active-project state so background, thumbnails, progress, readout, and counter update together. Implement the loader sequence, counter roll, pill morph, and reveal system at the exact durations and easings in the motion table. Use GSAP core plus Swiper and Lenis, or equivalent hand-rolled transforms; do not substitute generic ease defaults for the measured cubic-bezier curves. Add keyboard support: arrow keys change project, Escape closes the expanded pill, and focus states are visible against imagery.

## Verify

Check that the loader text rises at 400ms on cubic-bezier(0.65, 0, 0.35, 1) and fades at 200ms; that both counter columns roll at 600ms on the same curve and settle on 06; that the pill enters at 400ms on cubic-bezier(0.4, 1, 0.7, 1) and morphs size at 300ms with fill and blur at 600ms on cubic-bezier(0.76, 0, 0.24, 1); that slide changes run 400ms ease with thumbnail, progress, readout, and counter in sync; that split lines enter at 800ms and exit at 600ms on cubic-bezier(0.785, 0.135, 0.15, 0.86); that at 390 by 844 there is no scroll and no horizontal overflow; that reduced motion removes the loader rise, counter roll, and slide drift; and that no real name, currency symbol, or person photograph appears anywhere.

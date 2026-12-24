---
title: Velora Frame — The New Screen Photography Exhibition
sourceUrl: https://www.hollywoodexhibit2026.com/
siteType: Art, Culture & Media
author: agot
tags: exhibition, photography, webgl, typography, archive
---

# Velora Frame — The New Screen Photography Exhibition

## Role

You are a senior creative developer building a single-screen, award-calibre exhibition microsite. You work fluently with a WebGL canvas layer, a DOM typography layer above it, a custom cursor, film grain, and precisely choreographed entrance timing. You treat measured milliseconds and easing curves as specification, not decoration, and you never invent a section the page does not have.

## Goal

Build one full-viewport page for Velora Frame, a fictional joint photography exhibition presented by two fictional picture magazines, Velora and Frame Quarterly. The whole experience is a single black screen: a WebGL field of archival portrait photographs drifts behind enormous staggered serif words, a small line of venue copy sits at the bottom, and a fine grain overlay plus a difference-blend cursor icon complete the room. There is no scrolling story, no navigation bar, no ticket form, and no footer menu. The page must feel like walking into a dark gallery where the wall text lights up word by word while photographs float in the dark behind it.

All brand names, magazine names, venue names, city names, people, and copy in this specification are fictional placeholders. Every photograph is a labelled placeholder box; do not hotlink, embed, or reproduce any real photograph, logo, masthead, or artwork.

## Rules

- One route, one screen. The document body is exactly one viewport tall on desktop; nothing below the fold is required to understand the page.
- Black is the room. The page background is pure black `#000000` and the primary text is white `#ffffff`; colour comes only from the placeholder photograph planes inside the canvas.
- Typography carries the composition. The headline is split into separate lines and offset blocks, never one centred paragraph.
- Entrance timing is measured and must be reproduced as written in section 8A: five staged reveals at delays of 1000ms, 1200ms, 1300ms, 1900ms, and 2500ms, each 800ms long.
- The grain overlay never stops and never intercepts the pointer.
- The custom cursor icon uses difference blend mode so it inverts over both black and white.
- No currency symbols, no prices, no dates written as a sales offer, no email addresses except a fictional contact ending in the reserved example domain, and that address must never end a sentence.
- Reduced motion must still present a complete, legible screen: every headline line visible, grain stopped, canvas static.
- Honesty rule for the builder: values labelled CDP were rendered and recorded in a headless browser capture; values labelled CSS were measured from the stylesheet; values labelled JS were read as literals in script bundles. States that could not be triggered in capture are described from CSS or JS evidence only and are marked as such. No live human browser session was used, so hover and click behaviour beyond the recorded capture is inferred from code, not observed by hand.

## Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet:

- Room black: `#000000`, the body and canvas clear colour.
- Text white: `#ffffff`, headline and venue line.
- Soft white at half strength: `#ffffff80`, used for hairlines and secondary marks.
- Mid grey: `#909090`, the most repeated grey in the sheet, used for muted labels.
- Warm stone grey: `#7d7676`, secondary captions.
- Slate grey: `#626978`, tertiary metadata.
- Neutral grey: `#707070`, disabled or resting states.
- Charcoal: `#3a3a3a`, panel edges on black.
- Pale grey: `#e7e7e7`, light surfaces if a light card ever appears.
- Deep grey: `#5e5e5e`, subdued text on light surfaces.

There is no accent colour in the interface chrome. If a placeholder photograph plane needs a tint, use muted photographic greys and warm sepia placeholders, clearly labelled as placeholder boxes, so the black-and-white typography remains the only designed colour system.

Type system:

- Display serif: a high-contrast Didone-style serif at weight 100 to 300, used for every headline line, with letter spacing of `0.07em`. A free alternative with the same posture is a light Didone revival from a public font library; the fallback stack is Georgia, then generic serif.
- Italic serif: the same display family in italic at weight 300, reserved for a single emphasised word if the composition needs one.
- Sans for labels and venue copy: a neutral grotesque sans at weight 400, letter spacing `0.03em` for small labels. A free alternative is any humanist grotesque with tabular figures; fallback is system sans.
- Fluid scale, measured: the layout interpolates between a 375px minimum width and a 1920px maximum width. Label text runs 12px to 14px, call-to-action text 14px to 16px, body text 16px to 20px with line height 1.25 and letter spacing of minus two percent, small headline 20px to 30px, subheadline 30px to 40px, medium headline 35px to 60px, and the largest headline 50px to 100px. Every headline line height is exactly 1.
- The largest word is set in the 50px to 100px fluid step; the two magazine-name lines use the 35px to 60px step; the opening word uses the 20px to 30px step. On a 390px wide phone the recorded rendered headline size is 32px, with no horizontal overflow.

Spacing rhythm: page padding is 20px horizontally and 32px vertically on small screens, rising to 32px horizontally and 80px vertically on large screens. The bottom venue line sits in a full-width centred row with 32px of bottom padding.

## §2 The room: canvas and grain

The lowest layer is a fixed, full-viewport WebGL canvas, positioned at inset 0, with pointer events disabled on its wrapper so it never blocks text selection or clicks. Inside it, a field of rectangular photograph planes floats in shallow three-dimensional space: each plane is a labelled placeholder box with a thin lighter edge, sized roughly like a portrait print, scattered at different depths so nearer planes read larger and softer. The whole field drifts very slowly and parallaxes a few pixels against pointer movement; the drift is a continuous render loop, not a CSS animation, so it has no duration in the motion table and must be implemented as a requestAnimationFrame loop with damped interpolation toward the pointer target.

Above the canvas sits the grain overlay: a noise texture layer sized 200 percent by 200 percent, offset minus 50 percent top and left, pointer events none, animated by the grain keyframes in section 8A. The texture itself is a placeholder: generate it procedurally on a small offscreen canvas or with an inline SVG turbulence filter, tiled, at low opacity, so the build stays self-contained with no external image file.

A loading spinner exists in the code as a 1000ms linear infinite rotation, but it is a loader artefact, not a designed motion; if you include a loader, keep it minimal, remove it the moment the first headline reveal begins, and do not count it as part of the choreography.

## §3 Headline composition

The headline is a single h1 broken into staged blocks, arranged as an asymmetric stack inside the padded viewport:

- Block one, the opening word: the word THE, set in the small headline step, pushed down by a top margin of four percent and held at the top of the stack with automatic bottom margin, left aligned.
- Block two, first magazine name: the word VELORA, medium headline step, pulled left by a negative left margin of forty percent of its container on wide screens so it bleeds toward the edge, left aligned.
- Block three, second magazine name: the word FRAME, medium headline step, pulled left by a negative margin of ten percent, with a negative top margin of two percent so it tucks under the previous line, right aligned within its row.
- Block four, the subject word: the word SCREEN, largest headline step, centred with automatic horizontal margins and a negative top margin of two point three percent, so it overlaps the rhythm of the lines above.

Each block starts at opacity 0. The exact reveal for each block is in section 8A. The words themselves are fictional; keep the four-block structure and the offsets, because the offsets are the design. On narrow screens the negative margins reduce so no word clips: the recorded phone render has zero horizontal overflow at 390px.

Between and behind the words, the canvas photograph planes remain visible in the gaps. The text layer sits above the canvas with a stacking order of 10, and the text itself has pointer events disabled except where a link is present, so pointer movement reaches the parallax handler cleanly.

## §4 Venue line and bottom row

At the bottom of the screen, an absolutely positioned full-width row, centred, with 32px bottom padding, holds one line of small sans copy: As seen in the Velora Tower, located in the fictional city of Northport. The row reveals as the second staged element, at a 1200ms delay, before two of the headline blocks, so the room is labelled before the full title finishes arriving. Keep the line short, white, and quiet; it is a caption, not a call to action. There is no button under it.

If a contact is required by the builder's brief, place a single fictional address such as visits@veloraframe.example in the venue row, followed by more words so the address never ends the sentence, for example: write to visits@veloraframe.example for group visits.

## §5 Custom cursor

A fixed cursor layer sits at the top-left origin with the highest stacking order on the page, pointer events none, and mix-blend-mode difference. Inside it, a circular view icon starts at scale 0 and a plus icon is centred with transform origin at fifty percent. The icon follows the pointer with damped motion in the render loop and scales up when the pointer hovers a photograph plane region, signalling that the plane can be viewed. Because no live browser session was available, the hover scale-up is CSS and JS measured, not hand-observed: the resting state scale 0 is in the stylesheet, and the transition utilities available are 500ms, 600ms, and 700ms durations with the two named easings in section 8A. Implement the scale-up at 500ms with the out-sine easing and mark it as inferred. On touch devices the cursor layer is hidden entirely; there is no hover to serve.

A small cursor dot element also exists in the markup. Keep it as a 6px white dot inside the difference layer if you implement the full cursor, or omit the dot and keep only the view icon; do not show both a native cursor and a large custom ring at rest. The native cursor may remain visible as a fine pointer, since the custom layer is an accent, not a replacement.

## §6 Character reveal utility

The stylesheet defines a character reveal utility: elements start at opacity 0 with a 6px blur filter and will-change on opacity and filter, then animate over 200ms with ease-out to opacity 1 and blur 0, filling forwards. Use it for any secondary line that should resolve letter by letter, with a per-character delay you choose in 20ms steps; the measured utility itself is 200ms ease-out. This utility was present in CSS but its trigger was not separately recorded in capture, so label it CSS-measured in your implementation notes.

## §7 What the screen does not contain

There is no navigation, no menu button, no ticket purchase flow, no date picker, no sponsor logo wall, no social icon row, no newsletter form, no cookie banner in the designed composition, no video element anywhere in the served markup, and no scrollable article. A video check was performed on the served HTML: zero video tags, zero moving-image file references; the moving imagery is entirely the WebGL canvas. Do not add a hero video. There are also no image elements in the static markup; every photograph lives in the canvas as a texture plane, which is why placeholder boxes must be drawn as planes, not as img tags.

## §8A Motion Table

Trust order: CDP rendered values first, then CSS measured, then JS literals. Where declared and rendered easing differ, both are given. Every row states trigger, element and property, from-to, duration, delay, stagger, easing, scroll behaviour, library plus free alternative, and reduced-motion fallback.

Row 1. Source: CDP rendered. Trigger: page load, staged entrance. Element: opening word block, opacity and vertical offset. From opacity 0 and translateY 20px to opacity 1 and translateY 0. Duration 800ms, delay 1000ms, stagger none, it is the first of five. Easing rendered cubic-bezier(0.65, 0.05, 0.36, 1); the same curve is the declared entrance curve in script. Scroll behaviour: none, the page does not scroll. Library: Web Animations API via a motion library; free alternative is element.animate with the same keyframes, no dependency. Reduced motion: show the word immediately at opacity 1 with no offset.

Row 2. Source: CDP rendered. Trigger: page load. Element: bottom venue row, opacity. From opacity 0 to opacity 1. Duration 800ms, delay 1200ms, stagger 200ms after row 1. Easing rendered cubic-bezier(0.65, 0.05, 0.36, 1). Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: visible immediately.

Row 3. Source: CDP rendered. Trigger: page load. Element: first magazine-name block, opacity and offset. From opacity 0, translateY 20px to opacity 1, translateY 0. Duration 800ms, delay 1300ms, stagger 100ms after row 2. Easing rendered cubic-bezier(0.65, 0.05, 0.36, 1). Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: visible immediately.

Row 4. Source: CDP rendered. Trigger: page load. Element: second magazine-name block, opacity and offset. From opacity 0, translateY 20px to opacity 1, translateY 0. Duration 800ms, delay 1900ms, stagger 600ms after row 3. Easing rendered cubic-bezier(0.65, 0.05, 0.36, 1). Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: visible immediately.

Row 5. Source: CDP rendered. Trigger: page load. Element: largest subject word, opacity and offset. From opacity 0, translateY 20px to opacity 1, translateY 0. Duration 800ms, delay 2500ms, stagger 600ms after row 4. Easing rendered cubic-bezier(0.65, 0.05, 0.36, 1). Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: visible immediately. The full title therefore finishes arriving at 3300ms after navigation start in the recorded capture.

Row 6. Source: CDP rendered, unnamed nodes. Trigger: page load, overlapping the headline staging. Elements: seven small unnamed animated nodes, interpreted as photograph plane or caption accents resolving in sequence. Durations rendered between 106ms and 334ms, with one longer 1283ms ease-in-out node beginning at 1600ms delay; the short nodes begin at delays of 2200ms, 2351ms, 2653ms, 2792ms, 3017ms, 3352ms, and 3458ms. Easing rendered ease-in-out for all seven. From-to was not exposed by the capture for these nodes; implement as opacity 0 to 1 on small caption accents and label the interpretation honestly. Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: skip, accents visible.

Row 7. Source: CDP rendered and CSS measured, agreeing. Trigger: continuous, from first paint. Element: grain overlay, transform. Keyframes step through eleven translate positions: 4 percent, minus 3 percent; minus 3 percent, 5 percent; 6 percent, minus 1 percent; minus 5 percent, minus 4 percent; 2 percent, 6 percent; minus 6 percent, 2 percent; 5 percent, minus 5 percent; minus 1 percent, 3 percent; 3 percent, minus 6 percent; minus 4 percent, 4 percent; ending 1 percent, minus 2 percent. Duration 150ms per cycle, delay 0ms, infinite iterations. Declared timing in CSS is step-end; rendered easing reported by the capture is linear, because the step function is carried by the keyframe jumps. State both: declared step-end, rendered linear. Scroll: none, fixed layer. Library: pure CSS keyframes; free alternative is the same CSS, no library needed. Reduced motion: animation none, grain static or removed.

Row 8. Source: CSS measured, trigger not recorded. Element: character reveal utility, opacity and filter blur. From opacity 0 and blur 6px to opacity 1 and blur 0. Duration 200ms, delay per character as chosen by the builder, fill forwards. Easing ease-out declared; no rendered value recorded. Scroll: none. Library: CSS keyframes; free alternative is the same. Reduced motion: text visible with no blur.

Row 9. Source: CSS measured. Element: generic transition utilities. Durations available: 150ms default, plus 500ms, 600ms, and 700ms utility steps. Easings: default cubic-bezier(0.4, 0, 0.2, 1); out-sine cubic-bezier(0.39, 0.57, 0.56, 1); in-out-quart cubic-bezier(0.77, 0, 0.18, 1). Properties covered: colour, background colour, border colour, opacity, transform, filter, and backdrop filter. Use 500ms out-sine for the cursor icon scale, 600ms in-out-quart for any panel fade, and 700ms only for slow image-plane emphasis. Scroll: none. Library: CSS transitions; free alternative is the same. Reduced motion: durations collapse to near zero.

Row 10. Source: JS measured literals, not separately rendered. Script bundles contain repeated duration literals of 300ms, 400ms, 500ms, 600ms, 700ms, 800ms, and 1000ms, plus two easing arrays, cubic-bezier(0.4, 0, 0.1, 1) and cubic-bezier(0.25, 0.1, 0.35, 1), and long ambient durations of two, three, six, and seven seconds consistent with slow canvas drift cycles. Treat the 800ms literal as corroboration of rows 1 to 5, the two easing arrays as secondary curves for canvas plane easing, and the multi-second literals as ambient loop periods. Do not present these as rendered values. Library in the original build is a WebGL renderer plus a tween library with scroll-trigger code present but unused on a non-scrolling screen; free alternatives are a small WebGL scene written directly or a canvas 2D fallback with the same plane layout, and the Web Animations API for tweens.

Loader note: a 1000ms linear infinite spin was recorded on a spinner element. It is a loading artefact and is excluded from the genuine motion count.

Capture summary for honesty: the recorded headless capture produced fifteen animation events in total; excluding the spinner artefact, fourteen are genuine, comprising the five staged reveals, the grain loop, and the seven unnamed accent nodes. The first capture attempt with a full load wait timed out at sixty seconds; the successful variant waited for document content loaded, then eight seconds, then scrolled, which on this single screen simply confirms there is nothing below.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px minimum widths, plus a maximum width rule at 479px, and hover-capable pointer queries that gate hover styles to devices with a fine pointer. The fluid type scale does most of the work between 375px and 1920px, so breakpoints mainly adjust padding: 20px by 32px on small screens, 32px by 80px on large. The recorded mobile render at 390px by 844px shows a 32px headline, a document height of 663px in the emulated pass, and no horizontal overflow. On phones, keep the four headline blocks stacked with reduced negative margins, keep the venue line centred above the safe-area inset, hide the custom cursor layer, and reduce the number of canvas planes so the frame rate holds. Mobile behaviour beyond the recorded viewport metrics is derived from the media queries, not from a hand-held device test, and should be labelled that way in any delivery note.

## What does not exist

No navigation bar, no menu, no ticket flow, no pricing, no dates for sale, no sponsor wall, no social links, no newsletter, no video, no image tags, no article body, no footer columns, no search, no account system, and no second page. If a stakeholder asks for any of these, they are new scope, not part of this replica. The only interactive promises are pointer parallax on the canvas, the difference-blend cursor accent, and the staged entrance.

## Build

Build as a single page with three layers: canvas, typography, grain, plus the cursor layer above all. Use semantic markup: one h1 containing the four blocks as spans, one paragraph for the venue line, and aria-hidden on the canvas, grain, and cursor layers. Provide a text alternative for the exhibition title in the document title and meta description using fictional copy. Generate the grain procedurally. Draw placeholder photograph planes as labelled boxes with visible placeholder text inside the canvas texture or, in a 2D fallback, as bordered rectangles with the word placeholder. Implement the five staged reveals with element.animate using the exact delays, duration, and easing from section 8A, starting from opacity 0 in CSS so there is no flash before script runs, and add a no-script fallback that forces opacity 1. Implement parallax with damped interpolation in the same animation frame loop that draws the planes; pause the loop when the document is hidden. Respect prefers-reduced-motion by cancelling the grain animation, the staged reveals, and the drift, presenting the final composed screen immediately.

## Verify

Check the following before delivery. One: the page at 1920px by 1000px shows four headline blocks with the measured offsets and no scrollbar. Two: timing, record the entrance and confirm reveals begin near 1000ms, 1200ms, 1300ms, 1900ms, and 2500ms and each lasts 800ms. Three: grain cycles at 150ms and never blocks clicks. Four: at 390px wide there is no horizontal overflow and the headline renders near 32px. Five: with reduced motion enabled, the full title and venue line are visible instantly and nothing loops. Six: search the built output for any real magazine name, real venue, real city, currency symbol, or external photograph reference; the count must be zero. Seven: confirm there is no video element and no image element in the final markup. Eight: keyboard focus reaches any link present, with a visible focus outline against black.

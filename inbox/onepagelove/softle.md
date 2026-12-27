---
title: Plushform — A Design Tool With Soft Bodies
sourceUrl: https://softle.app/
siteType: Tech & SaaS
author: agot
tags: coming soon, physics canvas, waitlist form, minimal white, soft-body letters
---
# Plushform — A Design Tool With Soft Bodies

## Role
You are a senior front-end engineer building a one-screen coming-soon page for a fictional design tool. The page is almost nothing: a white field, a canvas of soft, squishable letterforms that behave like physical objects, one small block of 12px text, and an email waitlist form styled to look like a selected object inside a design editor. Your craft shows in the physics feel, the exact intro choreography, and restraint everywhere else. You write semantic HTML, one stylesheet, and vanilla JavaScript with a 2D canvas. No framework is required; if you use one, the rendered result and timings must match this specification exactly.

## Goal
Recreate the reference page's structure, palette, typography, spacing, and motion as closely as possible while every brand name, sentence, and link is fictional. The fictional product is Plushform, a physics-native design tool that is not yet released. A visitor should grasp three things in five seconds: the wordmark itself is made of soft shapes that can be pushed around, the tool is coming soon, and there is one email field to join the waitlist. There is no navigation, no feature list, no pricing, no footer, and no scrolling on a desktop viewport. The whole page is a single centred column on white.

## Rules
- One page, one screen. The only link points to https://plushform.example/progress and opens in a new tab. The form never submits to a real endpoint: validate locally, show the success state locally, and send nothing over the network.
- All copy is fictional and written for Plushform. Do not reuse sentences from any real product. There are no prices anywhere on this page.
- The canvas artwork is drawn by your own code: soft rounded letterforms spelling the fictional name, built from particles and constraints. No external images, no screenshots, no borrowed logos, no stock photography.
- Motion values in the motion table are measured values. Implement them exactly: do not round 1757ms to 1800ms, do not swap the sampled easing curve for a generic ease-out, and do not add entrance animations beyond the ones listed.
- Respect prefers-reduced-motion exactly as specified in the motion section: the intro becomes an opacity-only fade with no vertical travel.
- No analytics, no trackers, no embedded video, no third-party embeds. The page must remain readable with JavaScript disabled: the text block is visible and statically positioned in that case.
- Forced light theme. Even if the operating system prefers dark mode, the page stays white with near-black text.

# Replica Specification

## §1 Palette and type
Palette, measured from the reference stylesheet and script bundle:
- --white: #FFFFFF (page background, input focus background, handle fill, label text on blue)
- --ink: #1A1A1A (all body text, input text, caret colour)
- --blue: #0D99FF (selection label background, icon button background, submit button background, dotted input border, focus outlines)
- --blue-hover: #0B87E0 (hover and active state of the blue buttons)
- --grey-tip: #737373 (tooltip background behind the icon button)
- --placeholder: #8A8A8A (email input placeholder text)
- --error-border: #FC3F00 (dotted input border in the error state)
- --error-text: #C93200 (error message text)
- --shape-warm: #FF4D14 (warm orange-red used inside the canvas artwork)
- --shape-blue: #0D99FF (the same editor blue, reused inside the canvas artwork)
There is no gradient anywhere in the interface chrome. Saturated colour appears only in the canvas shapes and the small blue editor-style controls. Keep the white field truly white; do not tint it grey or cream.

Typography: one variable sans family for everything, stack "Geist Variable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif. If the named family is unavailable the stack falls through to the system sans, which is acceptable. Sizes are deliberately tiny, like editor UI text:
- Headline (h1): font-size min(16px, 4.6cqi) against the text block's inline size, line-height 20px, weight 400, colour #1A1A1A, white-space nowrap. On a desktop viewport it renders at 16px; on a 390px phone it renders at about 14px.
- Body copy: 12px, line-height 16px, weight 400, colour #1A1A1A.
- Selection label, icon button, tooltip, input, submit button: 12px, line-height 15px to 16px, weight 400.
- The visually hidden label for the email field is 1px clipped text, present for assistive technology only.
Do not enlarge the type for readability. The smallness is the design: the canvas is the hero, the words are a caption.

Layout constants: the outer column is a flex column, align-items center, justify-content center, min-height 100svh, padding-block 20px, overflow clip. The canvas stage is width 100%, height min(488px, 100vw), flex-shrink 0. The text block below it is width min(400px, calc((100% - 80px) * 400 / 408)), margin-top 35px, padding-bottom 24px, display flex column with gap 16px, and container-type inline-size so the headline can size in cqi units. When a status paragraph appears inside the form, the text block's bottom padding drops to 0. Overscroll behaviour is disabled on html and body.

## §2 Page shell
The document is a single HTML file: charset, viewport meta (width=device-width, initial-scale=1.0), the title "Plushform — A Design Tool With Soft Bodies", one embedded style block, and a body containing one main element. The main element is position relative, display flex column, align-items center, width 100%, and carries a data-intro attribute that starts as "pending" and flips once the intro is released. Inside it, in order: the canvas stage, then the text block. There is no header, no logo row, no navigation, no footer, and no scroll cue. On a 1920 by 1000 viewport the composed column is about 679px tall and vertically centred, leaving white space above and below; the page does not scroll. Do not top-anchor the column and do not add a background texture.

## §3 Canvas stage — soft-body wordmark
The stage is a position relative box, width 100%, height min(488px, 100vw). Inside it, a canvas element fills the stage absolutely (inset 0, width and height 100%, display block), with touch-action none, user-select none, and role img with an aria-label naming the fictional product. The canvas backing store matches its CSS size at a 1x ratio in the reference capture (1920 by 488 on desktop); on high-density displays you may scale the backing store by devicePixelRatio, but the CSS geometry must not change.

What the canvas draws: the fictional wordmark as a row of soft, rounded, blobby letterforms packed side by side, like inflated shapes pressed into a selection box. Each letter is a soft body simulated with verlet integration: particles around the letter outline, distance constraints between neighbours, an area-preservation pressure term so letters reinflate after being squished, and collision handling between letters and against the stage bounds. Letters bend, squish, and collide rather than moving as rigid sprites. Fill colours come from the measured palette: warm shapes in #FF4D14, blue shapes in #0D99FF, with white used for counters and highlights. The exact letter outlines and particle counts of the reference were not measurable from outside the canvas, so draw your own rounded letterforms for the fictional name; the behaviour, colours, and packing are what must match, not any specific glyph path.

Pointer behaviour: pressing and dragging on the canvas grabs the nearest letter and pulls it; neighbouring letters deform and push each other aside, then settle back with a soft wobble when released. The simulation runs on requestAnimationFrame with a fixed-step accumulator so motion is frame-rate independent. On touch devices with orientation permission, device tilt feeds a gravity vector so the letters slide toward the low side of the phone; without permission, gravity stays at zero and the letters rest where they were packed. Keep the simulation cheap enough to hold 60fps on a mid-range phone: a few hundred particles total is plenty.

Honest caveat to preserve in code comments: the reference's internal physics constants (stiffness, damping, pressure) are not observable from rendered output, so tune your constants until the settle wobble lasts roughly one second and letters neither jitter at rest nor collapse under their own packing. Do not claim pixel-identical physics.

## §4 Selection label and progress button
Floating over the canvas, centred horizontally, is a small editor-style selection tag row: position absolute, left 50%, top calc(50% + 145px) of the stage, transform translate(-50%, 12px), display flex, align-items center, gap 4px, pointer-events none except on the button itself. It contains two elements:
- A label chip: padding 2px 4px, border-radius 4px, background #0D99FF, colour #FFFFFF, 12px text, line-height 1.25, white-space nowrap. Fictional copy: "Plushform is coming soon".
- An icon link: 19px by 19px, inline-flex centred, border-radius 4px, background #0D99FF, colour #FFFFFF, containing a 12px eye outline icon (stroke currentColor, stroke-width 2, round caps and joins). It links to https://plushform.example/progress in a new tab with rel noreferrer and an aria-label such as "Follow progress".
- A tooltip attached to the icon link: position absolute, left 50%, top calc(100% + 4px), transform translateX(-50%), height 100%, padding 0 4px, border-radius 4px, background #737373, colour #FFFFFF, white-space nowrap, opacity 0, pointer-events none. Fictional copy: "Follow progress". It fades to opacity 1 when the icon link is hovered (only on devices that support hover) or focus-visible.
The whole tag row starts hidden during the intro (opacity 0 via a utility class) and is revealed when the intro releases; do not animate it separately beyond that reveal. The icon link background darkens to #0B87E0 on hover over 150ms, and its focus-visible outline is 2px solid #0D99FF with a 2px offset.

## §5 Text block — headline and paragraphs
The text block holds two groups with an 8px internal gap each. First group:
- Headline (h1), fictional copy: "What if shapes could push back?" Keep it on one line at desktop width; the nowrap rule and cqi sizing exist to guarantee that.
- Paragraph, fictional copy: "Plushform is a physics-native design tool. Bend, squish, and collide shapes for real, instead of faking softness point by point."
Second group is a grid stack (both children in grid-area 1 / 1) so the form and the status message can swap without layout shift:
- A paragraph, fictional copy: "Join the exploration of a new set of design tools."
- The waitlist form described in the next section.
- An aria-live polite status region aligned to the start of the same grid cell, empty until a submission succeeds or fails.
All four visible text elements (headline, first paragraph, second paragraph, form wrapper) carry the intro reveal treatment from the motion table: they start at opacity 0 and translateY(16px) while the intro is pending, then transition to opacity 1 and translateY(0) with individual delays and durations that all finish at the same instant.

## §6 Waitlist form — editor selection styling
The form is a flex column, width 100%, 12px text, colour #1A1A1A, with novalidate set and aria-live polite. Inside, a flex row with gap 8px:
- The email field wrapper is a label element, position relative, flex 1 1 auto, min-width 0, height 32px, display flex, align-items center, padding-inline 6px, border 1px dotted #0D99FF, cursor text. On focus-within the border becomes solid and the background becomes #FFFFFF. In the error state the dotted border colour becomes #FC3F00.
- Inside the label, an inline-grid stacks a hidden sizing span and the real input in the same cell. The input is 12px, line-height normal, height 16px, width 100%, no border, no outline, transparent background, colour #1A1A1A, caret-color #1A1A1A, placeholder "Enter your email" in #8A8A8A, type email, autocomplete email, autocapitalize none, autocorrect off, spellcheck false, enterkeyhint send. Autofill must not paint the browser's yellow background: use an inset box-shadow of 0 0 0 100px #FFFFFF and -webkit-text-fill-color #1A1A1A.
- Four selection handles appear on focus-within: a container at inset -5px, pointer-events none, display none until focus, holding four 8px by 8px squares, background #FFFFFF, border 1px solid #0D99FF, pinned to the four corners. This is the detail that makes the field look like a selected object; do not omit it.
- The submit button is 100px wide, 32px tall, flex-shrink 0, inline-flex centred, gap 4px, border-radius 4px, background #0D99FF, colour #FFFFFF, 12px text, white-space nowrap, cursor pointer, touch-action manipulation. Fictional copy: "Join waitlist" followed by a 12px corner-arrow icon (stroke currentColor, stroke-width 2). Hover on fine pointers and the active state darken the background to #0B87E0 over 150ms; focus-visible outline is 2px solid #0D99FF, offset 2px; disabled state is opacity 0.85 with cursor default.
- While submitting, the button shows a 12px spinner icon rotating 360 degrees over 800ms, linear, infinite, and the button is disabled.
- On success, the form row is replaced by a confirmation box: display flex, align-items center, gap 8px, min-height 32px, padding 7px 10px, background #FFFFFF, border 1px dotted #0D99FF, with a blue check icon in #0D99FF and fictional copy such as "You are on the list. Watch your inbox."
- On an invalid address, an error line appears below with margin-top 8px, colour #C93200, fictional copy such as "Enter a valid email address.", and the field border turns #FC3F00. Validation is local only; nothing is transmitted.

## §7 Intro choreography
The intro is a single release moment. While data-intro is "pending", the text block is positioned absolutely at the top of the main column, centred, visibility hidden, so the canvas can settle without the text pushing layout; the four reveal elements sit at opacity 0, translateY(16px). When the intro releases, the text block returns to static flow and every reveal element transitions to opacity 1, translateY(0). The delays and durations are staggered so all four finish together at 1837ms after release: headline delay 80ms duration 1757ms; first paragraph delay 240ms duration 1597ms; second paragraph delay 400ms duration 1437ms; form wrapper delay 560ms duration 1277ms. The stagger step is a constant 160ms and each duration shrinks by the same 160ms, which is why the finish times align.

The easing is a sampled curve: transition-timing-function is declared first as cubic-bezier(0.23, 1, 0.32, 1) and then overridden by a 49-stop linear() function that approximates a spring-like ease-out: linear(0, 0.0163, 0.0576, 0.1145, 0.1805, 0.2505, 0.3211, 0.39, 0.4556, 0.5169, 0.5735, 0.6251, 0.6717, 0.7136, 0.7508, 0.7839, 0.813, 0.8386, 0.861, 0.8805, 0.8975, 0.9122, 0.9249, 0.9359, 0.9454, 0.9536, 0.9606, 0.9666, 0.9717, 0.9761, 0.9799, 0.9831, 0.9858, 0.9881, 0.9901, 0.9918, 0.9932, 0.9944, 0.9954, 0.9963, 0.997, 0.9977, 0.9982, 0.9986, 0.999, 0.9993, 0.9996, 0.9998, 1). Use the full linear() list where supported and keep the cubic-bezier declaration before it as the fallback. Two additional Web Animations run on the wrappers with the same easing: the canvas stage animates over 1837ms with no delay, and the text block wrapper animates over 1757ms with an 80ms delay. Rendered capture confirms all of these values exactly; they are not estimates.

What triggers the release is internal (the reference releases once its canvas scene is ready); in the replica, release on the first animation frame after the canvas has drawn its first settled frame, and in all cases release within 600ms of DOMContentLoaded so text never stays hidden. With JavaScript disabled, a noscript style forces the text block static and visible and the reveal elements to opacity 1 with no transform.

## §8 Motion inventory
Every moving thing on the page is one of: the intro reveal transitions, the two wrapper Web Animations, the canvas physics loop, three 150ms hover fades, and the submit spinner. There is no scroll-triggered motion because the page does not scroll, no marquee, no parallax, and no looping decorative animation in the interface chrome. The canvas loop is continuous but idle letters come to rest; it is a simulation, not a keyframed animation, so it has no duration or easing to tabulate.

## §8A Motion table
Source priority: CDP rendered capture first, then measured CSS, then script literals. Rows marked CDP were observed as real animation events in a headless Chromium capture of the reference (standard load, commit, and hover-interaction variants); the hover rows fired in both directions during the interaction variant.

| # | Element / trigger | Property, from to | Duration / delay | Easing | Source |
|---|---|---|---|---|---|
| 1 | Canvas stage wrapper, intro release | wrapper entrance (opacity/transform settle) | 1837ms / 0ms | sampled linear() curve, fallback cubic-bezier(0.23, 1, 0.32, 1) | CDP WebAnimation |
| 2 | Text block wrapper, intro release | wrapper entrance | 1757ms / 80ms | same sampled curve | CDP WebAnimation |
| 3 | Headline, intro release | opacity 0 to 1, translateY 16px to 0 | 1757ms / 80ms | same sampled curve | CDP transition |
| 4 | First paragraph, intro release | opacity 0 to 1, translateY 16px to 0 | 1597ms / 240ms | same sampled curve | CDP transition |
| 5 | Second paragraph, intro release | opacity 0 to 1, translateY 16px to 0 | 1437ms / 400ms | same sampled curve | CDP transition |
| 6 | Form wrapper, intro release | opacity 0 to 1, translateY 16px to 0 | 1277ms / 560ms | same sampled curve | CDP transition |
| 7 | Icon link, hover in and out | background #0D99FF to #0B87E0 and back | 150ms / 0ms | ease | CDP transition |
| 8 | Tooltip, icon hover or focus | opacity 0 to 1 and back | 150ms / 0ms | ease | CDP transition |
| 9 | Submit button, hover in and out | background #0D99FF to #0B87E0 and back | 150ms / 0ms | ease | CDP transition |
| 10 | Submit spinner, while submitting | rotate 0 to 360deg, infinite | 800ms / 0ms | linear | CSS keyframes |
| 11 | Canvas soft bodies, pointer drag and tilt | particle positions, verlet integration | continuous, fixed-step | not applicable | script behaviour |

Filled rows: 10 of 11 carry a measured duration; row 11 is a simulation with no duration by nature. Reduced motion: under prefers-reduced-motion reduce, reveal elements transition opacity only (transition-property: opacity), the pending state applies no transform, and the text block is statically positioned even while pending. The canvas should also calm down: keep letters drawable and draggable, but remove idle wobble amplification and ignore device tilt. The 150ms hover fades and the spinner may remain; if you remove the spinner rotation, replace it with a static "Sending" label so state is still communicated.

## §9 Responsive behaviour
There are no width breakpoints in the reference stylesheet; the layout is fluid by construction. The canvas stage height is min(488px, 100vw), so on a 390px phone the stage is 390px tall and the whole composition fits an 844px viewport with no horizontal overflow and no scrolling. The text block width formula keeps 40px of breathing room on each side at small widths while capping at 400px on desktop. The headline scales through container query units: about 14px at 390px viewport width, 16px once the block reaches full width. The selection tag row stays centred at calc(50% + 145px) of the stage height at every width. On coarse pointers, the email input uses a well-known zoom-avoidance trick: font-size 16px, width 133.333%, height 20px, transform scale(0.75) with transform-origin left center, so it renders at 12px visually but does not trigger focus zoom on mobile browsers; the hidden sizing span gains 3px of end padding in the same media query. Hover styles are gated behind hover-capable media queries so touch devices never stick in a hover state. Test at 390 by 844 and 1920 by 1000; both must show the full composition without scrolling.

## §10 What does not exist
Do not invent any of the following; the reference page has none of them: navigation or menu, logo lockup outside the canvas, feature grid, screenshots or product imagery, testimonials, pricing, FAQ, footer, social icon row, cookie banner, chat widget, scroll-triggered sections, dark mode, language switcher, or a second page. There is no video element and no WebGL; the canvas is 2D. There is no loading spinner for the page itself. The only outbound link is the small eye-icon progress link, and the only form is the waitlist form. If a stakeholder asks for more content, the correct answer within this replica is that the page is intentionally one screen.

## §11 Build order
1. Static shell: white page, centred column, canvas stage box, text block with fictional copy, selection tag row, and the form with editor styling. Verify geometry at 1920 by 1000 and 390 by 844 before adding motion.
2. Intro choreography: pending state, release trigger, the four staggered transitions with the sampled easing, the two wrapper animations, the noscript fallback, and the reduced-motion variant.
3. Canvas soft bodies: letter outlines as particle rings, distance constraints, area pressure, letter-to-letter and letter-to-wall collision, pointer grab and drag, optional tilt gravity. Tune until letters squish and recover in about a second.
4. Form states: focus handles, error state, submitting spinner, success box, all local with no network traffic.
5. Polish pass: hover fades at 150ms, tooltip, focus outlines, coarse-pointer input scaling, forced light theme.

Free alternatives: everything here is achievable with plain CSS transitions, the Web Animations API, and a hand-rolled verlet solver in vanilla JavaScript; no paid library is needed. If a physics library is preferred, a free 2D engine can substitute for the solver, but soft-body area pressure must be implemented on top of it, and the intro timings must still match the table exactly.

## §12 Verify
- Load the page and confirm the four text elements finish their reveal together at about 1837ms after release, with delays 80, 240, 400, and 560ms.
- Drag a letter sideways: neighbours deform and collide, and the row settles back within roughly a second of release.
- Hover the eye icon and the submit button: background darkens to #0B87E0 over 150ms, tooltip fades in over 150ms.
- Focus the email field: dotted border turns solid, four 8px corner handles appear at inset -5px.
- Submit an invalid address: error text in #C93200, border #FC3F00. Submit a valid one: spinner rotates at 800ms per turn, then the dotted success box appears. Confirm in the network panel that nothing was sent.
- Emulate prefers-reduced-motion: text fades in with no vertical movement and is never trapped invisible.
- Disable JavaScript: headline, paragraphs, and form are visible and statically laid out.
- Resize to 390 by 844: no horizontal overflow, headline about 14px, stage 390px tall, input does not zoom on focus.
- Search the finished file for any real brand name, real link, or price; there must be none. The only outbound address is the fictional example link.

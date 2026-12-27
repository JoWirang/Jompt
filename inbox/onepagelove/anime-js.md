---
title: Motionforge Animation Engine
sourceUrl: https://animejs.com/
siteType: Tech & SaaS
author: tole
tags: developer-tool, animation, dark, documentation, interactive-demo
---

# Motionforge Animation Engine

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional JavaScript animation library called Motionforge. Work as if handing over the public face of a beloved open-source developer tool: dark, dense, playful, and demonstrably alive, with live-feeling demos beside every claim. Every name, person, product, price, statistic, and sentence below is invented for this build; do not substitute any real company, library, maintainer, sponsor, or copy.

## Goal

Build one very long, dark, scroll-driven product homepage that sells an animation engine plus a companion visual editor. The page must prove motion rather than merely describe it: a giant wordmark hero with an install command, a mock editor window whose timeline and canvas animate, a gallery of eight feature chapters (timeline orchestration, staggering, scroll synchronisation, automatic layout, text effects, vector shape tools, a 3D adapter, and responsive scoping), a modular bundle-size breakdown with per-module weights, a sponsors wall with empty logo slots, a get-started band over slowly falling shapes, and a dense documentation-style footer. A visitor should understand the whole toolkit in one scroll, poke at every demo, copy the install command, and reach the documentation links without leaving the page.

## Rules

- Fictional content only. Use the invented names and copy in this specification. Contact addresses use the `.example` domain, for example `hello@motionforge.example`. Links that leave the page point to `https://motionforge.example/` placeholders or to in-page anchors.
- Media is never real photography, video, logos, or screenshots. Every image, canvas, 3D scene, avatar, and logo area is a labelled placeholder box or a simple geometric shape built with CSS/SVG: a flat panel with a small mono caption such as `[ Editor canvas — placeholder ]`, the correct aspect ratio, and no external URLs, stock libraries, or generated pictures.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, advertisement slot, or tracking notice of any kind, even as decoration.
- Seven measured hex values in §1 are the entire literal palette. The wider rainbow accent family is described in words only (red, coral, orange, yellow, citrus, lime, green, turquoise, cyan, sky, indigo, lavender, purple, magenta, pink); realise those accents by mixing the two measured accent anchors toward the ground colour, or by named CSS colours close in spirit, but do not introduce further hex literals anywhere in the build.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; either leave it static, tie it directly to scroll position with no time-based easing, or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop the arrow loops, the falling-shapes backdrop, and all entrance and demo movement; keep every demo in a readable resting state with content fully visible.
- Keyboard and touch parity: navigation, search trigger, version switcher, demo controls, copy buttons, and footer links all work by keyboard with a visible focus ring; nothing important is hover-only.
- One page only. Navigation and feature links scroll to sections on this page; documentation, editor, sponsor, and account entries are placeholder links, not separate routes.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Dark page ground: `#1d1c1b`
- Deeper dark ground, recessed bands and footer wells: `#151514`
- Light ink on dark, headline colour: `#f6f4f2`
- Light ground for inverted sections and the editor scene: `#dfd9d4`
- Dark ink on light: `#2c2825`
- Primary warm accent, the red end of the rainbow family: `#ff4b4b`
- Primary cool accent, the sky end of the rainbow family: `#33b3f1`

Around those anchors sits a full rainbow accent system, one hue per feature chapter, each hue expanded into a ramp by mixing it toward the ground colour in perceptual steps (roughly 7%, 35%, 58%, 75%, 85%, 92%, and 97% ground). In words, in order, the family runs red, coral, orange, yellow, citrus, lime, green, turquoise, cyan, a deeper azure, sky, royal blue, indigo, lavender, purple, magenta, and pink, with silver, gold, and platinum reserved for sponsor tiers. Foreground greys are likewise mixes of the ink toward the surface in eight steps, from full ink down to a near-ground whisper used for hairlines. The practical effect: near-black warm charcoal everywhere, warm off-white text, and each section tinted by its own saturated hue in headings, chips, demo shapes, and code highlights, while body copy stays neutral. Buttons are small rounded rectangles with a tinted fill that brightens instantly on hover and settles back on leave (see §8A); there are no large pill calls to action except the install command and sponsor slots.

Typography is described by character, not by named proprietary faces. Two voices:

1. **Condensed grotesque sans** — a variable-width, slightly condensed grotesque with even stroke weight, used for everything from the giant wordmark to body copy. Measured size steps: extra-extra-extra-large `3.5rem` on wide screens stepping down to `2.5rem` on narrow, extra-extra-large `2.5rem` / `2rem`, extra-large `1.75rem` / `1.5rem`, large `1.25rem`, medium `1.125rem` / `1rem`, small `1rem`, extra-small `0.875rem`, and extra-extra-small `0.75rem` / `0.8125rem`. Headlines are sentence case, tight, and often centred in the hero chapters; feature headlines sit left with a coloured keyword.
2. **Legible monospace** — a clean coding mono in regular, semibold, and extra-bold weights, used for code samples, install commands, module weights, eyebrow labels, chapter indices, and button microcopy. Code is syntax-tinted with the chapter hue family: keywords in the accent, strings lighter, punctuation muted.

Geometry: spacing steps of `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.25rem`, `1.5rem`, `1.75rem`, `2rem`, `2.5rem`, `3rem`, `4rem`, and `8rem`. Page and content gutters are `1rem` on narrow screens, `1.5rem` in the middle range, and content gutter grows to `4rem` on wide screens. Corner radii are `0.125rem`, `0.25rem`, `0.5rem`, `0.75rem`, and `1rem`; chips and inputs use the small steps, cards and the editor window the large steps, and demo dots and dials are fully round. Borders are 1px hairlines in the faintest ink mix. The page is long — roughly twenty-two viewport heights at desktop size — because each feature chapter gets a near-full-screen stage.

## §2 Fixed header and navigation

A compact fixed header bar spans the top on the dark ground with a hairline bottom border, height about `3.5rem`, above all content. Left: the wordmark `Motionforge` set in the condensed grotesque with a small geometric mark (a square rotated a few degrees, split into warm and cool halves) and a version switcher beside it — a small mono button reading `4.0.0` that opens a tiny menu listing `4.0.0`, `3.2.2`, and `2.1.0`, switching only the label. Centre or right, the main navigation: `Editor`, `Learn`, `Docs`, a `Search` button with a magnifier glyph and a keyboard-shortcut hint chip, `My Account`, and a highlighted `Animator Kit` link carrying a small `NEW` badge in the warm accent. Nav link colour swaps use the measured hover timing in §8A: instant in, 125ms ease-out back.

On narrow screens the navigation collapses behind a menu button at the right; opening it reveals a full-width panel under the header with the same items stacked, plus a documentation index grouped under mono headings — `Engine` (Getting started, Animation, Layout, Timeline, Scroll Observer, 3D Adapter), `Editor` (Getting started, Interface, Editing values, Timeline editing, Saving), and `AI coding agents`. The panel's exact open/close choreography is not recorded; use the measured 250ms height ease-out row from §8A and note the substitution in a comment. The search button opens a centred overlay panel with a text input, filter chips (`All`, `Engine`, `Editor`), and an empty results area reading `Type to search the docs.`; no real search index is built, and typing simply filters a short hard-coded list of the section names on this page.

## §3 Hero

The hero fills the first viewport on the dark ground, centred. At the top, a very large wordmark lockup: the geometric mark at display size beside or above `Motionforge` in the condensed grotesque at extra-extra-extra-large scale or larger, letters tight, off-white, with one letter or the mark's half tinted in the warm accent. Beneath it, a centred headline at extra-extra-large size: “Animation engine for the web.” and a supporting line in muted ink: “Fast, versatile and lightweight. A JavaScript library to animate anything on the web.”

Below the copy, an install command bar: a dark recessed rounded rectangle in mono reading `install motionforge`, with a copy button at its right edge that swaps its label to `Copied` briefly; the label-swap timing is not recorded, so tie it to the 125ms colour family. Under the bar, two text links with animated arrows: `Learn more` scrolling to §4, each arrow looping on the measured 1500ms linear cycle from §8A (a small horizontal nudge that resets), and a secondary `Explore the docs` placeholder link. At the hero's foot, a sponsor strip: a mono eyebrow `PLATINUM SPONSORS`, then a row of three empty dashed-border slots each labelled `[ Your logo here — placeholder ]`, the first slot slightly larger. No real logos anywhere. A faint dotted grid or scattered tiny geometric shapes (circles, squares, triangles in muted rainbow tints) may sit behind the hero at low opacity; if they move, their timing is not recorded, so keep them static or scroll-linked only.

## §4 Toolbox and editor showcase

A light inverted section on the `#dfd9d4` ground with dark ink, introducing the two halves of the product. Centred eyebrow in mono: `TOOLBOX`. Headline, centred, extra-extra-large: “The complete animator toolbox.” Supporting line: “Code animations with the engine, and fine-tune every detail in the editor.” Two toggle-like tabs or anchor chips beneath: `The engine` and `The editor`, switching which half of the showcase is emphasised; the switch timing is not recorded, so reuse the 300ms scripted row from §8A and note it.

The centrepiece is a large mock editor window, a labelled placeholder built from boxes: a window chrome bar with three round traffic-light dots, a mono address pill reading `motionforge.example/editor`, and small toolbar icon buttons; below, a left layers panel with rows of mono labels (`Heading`, `Orbit`, `Probe`, `Dots`, `Ticker`), a central canvas placeholder labelled `[ Editor canvas — placeholder ]` containing a few coloured geometric shapes (a ring, a dot on an orbit path, a row of squares) in the rainbow family, a right inspector panel with labelled value fields (position, rotation, scale, opacity) showing fictional numbers, and a bottom timeline strip with ruler ticks, two or three coloured clip bars, and a vertical playhead line. The playhead and canvas shapes may drift on the measured long linear loops from §8A; exact editor choreography is not recorded, so keep movement slow, linear, and clearly a placeholder. Under the window, three short columns summarising the pairing: `Write it in code`, `Tune it visually`, `Ship it anywhere`, each with two lines of fictional copy and a `Learn more` arrow link using the 1500ms arrow loop. On narrow screens the editor window scales down as one unit, side panels hide, and the three columns stack.

## §5 Feature gallery overview

A dark section acting as a table of contents for the eight chapters that follow. Mono eyebrow `FEATURES`, headline “Everything moves. Everything is controllable.”, then a grid of eight cards, four across on wide screens, two on medium, one on narrow. Each card carries its chapter hue as a top border or tinted fill, a mono index `01`–`08`, a title, one line of copy, and a small geometric motif (clock hands, dot grid, scroll chevrons, shuffled rectangles, split letters, a morphing blob outline, a cube outline, a resizing frame). The eight fictional chapters, in order:

1. Runs like clockwork — timelines and synchronised callbacks.
2. Advanced staggering — grids, values, and positions.
3. Scroll observer — trigger and sync on scroll.
4. Automatic layout — display, grid, and order changes.
5. Text effects — split, scramble, and reveal.
6. Vector toolset — morph, draw, and follow paths.
7. 3D adapter — objects, materials, and instancing.
8. Responsive animations — media-query scoping.

Cards are anchor links to their chapters. Hover brightens the card fill instantly and settles back over 125ms ease-out, per §8A. No card entrance timing is recorded; keep cards visible without entrance animation or reuse the 300ms scripted row with a comment.

## §6 Feature chapters

Eight near-full-screen dark chapters follow, one per feature, each with the same anatomy: a mono eyebrow with the chapter index and category, a large headline with one keyword tinted in the chapter hue, a short paragraph, a checklist of three sub-features with small square markers, a `Learn more` arrow link on the 1500ms loop, a live-feeling demo stage on the opposite side, and a small code card under or beside the demo showing a fictional snippet in mono with tinted syntax. Demo stages are placeholder geometry animated only with §8A timings; where the original choreography is scroll-synchronised, tie progress directly to scroll position through the chapter with no time-based easing, because exact scroll mapping is not recorded. Alternate demo-left and demo-right on wide screens; stack copy above demo on narrow.

**6.1 Runs like clockwork.** Hue: lavender. Copy: “Orchestrate animation sequences and keep callbacks in sync with a powerful timeline API.” Checklist: Synchronise animations; Advanced time positions; Playback settings. Demo: a clock face placeholder with tick marks, a rotating hand, and a row of small ticks that dip in sequence; code card shows a fictional timeline snippet with a `1920` duration literal and a `360` rotation, matching the measured script literals in §8A. The hand's exact period is not recorded beyond those literals; use the 1920ms literal as one revolution, linear.

**6.2 Advanced staggering.** Hue: citrus. Copy: “Create stunning effects in seconds with the built-in stagger utility.” Checklist: Time staggering; Values staggering; Timeline positions staggering. Demo: a 13-by-13 grid of dots that scale in a wave from the centre, echoing the measured grid literal; code card shows a stagger call with a `200` step and centre origin. Wave timing beyond the literal is not recorded; drive it from scroll position or the 200ms step, and say which in a comment.

**6.3 Scroll observer.** Hue: coral. Copy: “Synchronise and trigger animations on scroll with the scroll observer API.” Checklist: Multiple synchronisation modes; Advanced thresholds; Complete set of callbacks. Demo: a tall track with a progress line that draws as the chapter scrolls, three threshold markers that light up as they pass, and a mono readout of fictional progress percentage. All movement is scroll-linked; no duration is recorded or invented.

**6.4 Automatic layout.** Hue: green. Copy: “Animate display, grid, flex and document order changes automatically with the layout API.” Checklist: Display animation; Enter and leave states; Staggered transitions. Demo: a set of six cards with a toggle button switching between grid and list arrangements, cards gliding to their new positions; code card shows a `900` duration literal with a strong in-out ease, both measured script literals from §8A. Use exactly that pairing for the toggle.

**6.5 Text effects.** Hue: pink. Copy: “Split text into lines, words and characters, and scramble it with the built-in text utilities.” Checklist: Text scrambling; Text splitting; Responsive split effects. Demo: a headline whose words rise into place one by one and a mono line that scrambles through block characters before settling; code card shows a scramble call with a block-character cursor and a word split with a `50` stagger literal. Scramble duration is not recorded; use the 50ms stagger literal for word entrances and leave scramble speed tied to a measured 300ms scripted row, noted in a comment.

**6.6 Vector toolset.** Hue: sky. Copy: “Morph shapes, follow motion paths, and draw lines easily with the built-in vector utilities.” Checklist: Shape morphing; Line drawing; Motion path. Demo: an orbit ring that draws itself, a probe dot travelling the ring, and a blob outline morphing between two shapes; code card shows draw, morph, and motion-path calls with a `40` stagger literal and a cubic in-out ease. Exact morph period is not recorded; use the 1500ms linear loop family or scroll linkage, noted in a comment.

**6.7 3D adapter.** Hue: orange. Copy: “Animate 3D objects, materials and instanced meshes with a simplified 3D API.” Checklist: Extended transforms; Materials and uniforms; Instanced meshes. Demo: a labelled placeholder panel `[ 3D scene — placeholder ]` containing a wireframe cube outline and a field of small instanced squares that breathe in scale; code card shows a looping timeline with randomised offsets and a `5` stagger literal. No real 3D library is loaded; flat geometry only, timing from §8A rows or scroll linkage.

**6.8 Responsive animations.** Hue: indigo. Copy: “Make animations respond to media queries easily with the scope API.” Checklist: Media queries; Custom root element; Scoped methods. Demo: a circle that bounces vertically in a wide frame and horizontally in a narrow frame, with a mono readout naming the active fictional breakpoint; code card shows a portrait media query switching axes with a `100` stagger literal. The bounce period is not recorded; tie it to the 1000ms ease-in-out loop family from §8A or scroll linkage, noted in a comment.

## §7 Modules and bundle size

A light inverted section on the `#dfd9d4` ground. Mono eyebrow `MODULES`. Headline, extra-extra-large: “A lightweight and modular API.” Supporting line: “Keep your bundle size small by only importing the parts you need.” Below, a bundle breakdown panel: a header row reading `Bundle size` with a fictional total `48.10 KB`, then a stacked horizontal bar segmented by module, each segment tinted with a different rainbow hue and sized in proportion to its weight. Under the bar, a two-column list of modules with mono weights, each row a small coloured square, a name, and a weight; hovering a row highlights its bar segment with the instant-in, 125ms-out colour timing. The fictional module list, weights invented for this build: Timer `+2.60 KB`, Animation `+7.10 KB`, Timeline `+2.70 KB`, Animatable `+0.50 KB`, Draggable `+5.60 KB`, Layout `+5.80 KB`, Scope `+0.70 KB`, Scroll `+3.90 KB`, Vector `+1.10 KB`, Text `+3.95 KB`, Utils `+1.05 KB`, Stagger `+1.70 KB`, Easings `+0.65 KB`, Spring `+1.05 KB`, Web Animations bridge `+2.15 KB`, Engine `3.50 KB`, 3D adapter `+4.00 KB`. A footnote in muted ink: “Weights are fictional placeholders for layout purposes.” The bar segments have no recorded entrance animation; render them at final size, or grow them with the measured 500ms transform ease-out row and note the substitution.

## §8 Sponsors

A dark section. Mono eyebrow `SPONSORS`. Headline: “Our sponsors.” Supporting line: “Motionforge is free and open source, and is only made possible with the help of our sponsors.” Three tier groups follow, each with a mono tier label and a row of empty dashed-border slots labelled `[ Your logo here — placeholder ]`: `Platinum` with three large slots, `Gold` with four medium slots, and `Silver` with six small slots, silver, gold, and platinum tints used for the tier labels in words-and-mix form only. Beneath, a funding-goal card: a heading `Funding goal`, a percentage readout starting at `0%`, a progress track whose fill uses the warm accent, a line reading `Loading sponsors…` replaced after a moment by fictional sponsor names in mono (`Northwind Labs`, `Fernbank`, `Kite Systems`, `Marbleline`), and a link `Become a sponsor` pointing to a placeholder. The percentage count-up and fill timing are not recorded; set the final value immediately, or reuse a measured §8A row and note the substitution — do not invent a duration. Slot hover uses the standard instant-in, 125ms-out timing.

## §8A Motion Table

Measured rows only. “Rendered” means observed running in a real browser at desktop 1440×900; the mobile pass did not complete, so no mobile-specific motion is claimed. “CSS” means read from the site's own stylesheets; “JS” means a literal in its scripts. Unobserved behaviour is listed as not recorded and must not be given invented timings. One advertising fade observed in the browser is excluded as a third-party artifact and is not replicated.

| # | Trigger / element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| 1 | Learn-more arrows, all chapters | Small horizontal nudge loop on the arrow glyph, repeating forever | 1500ms | linear | Rendered, desktop |
| 2 | Get-started backdrop columns | Columns of shapes falling very slowly, looping forever, paused off-screen | 180000–270000ms per column | linear | Rendered, desktop |
| 3 | Hover on nav links, buttons, cards | Colour/background brightens instantly on entry | 0ms | — | CSS hover-in token |
| 4 | Leaving hover, colour and opacity settles | Colour, opacity, position settle back | 125ms | ease-out | CSS + rendered colour transitions |
| 5 | Pressing buttons and inputs | Pressed-state shift | 50ms | ease-out family | CSS press token |
| 6 | Expanding panels and rows | Height expansion | 250ms | ease-out | CSS |
| 7 | Transform settles on stage elements | Transform transition | 500ms | ease-out | CSS |
| 8 | Rainbow accent change | Accent hue cross-fades between chapter colours | 750ms | ease | CSS |
| 9 | Busy / loading indicator | Bar scales in from the left, flips origin at midpoint, scales out, loops | 1000ms | ease-in-out | CSS keyframes |
| 10 | Layout demo toggle | Cards glide between grid and list | 900ms | strong cubic in-out, power 5 | JS literal in code sample |
| 11 | Clock demo hand | One full 360-degree revolution | 1920ms | linear family | JS literal in code sample |
| 12 | Stagger demos | Per-item step delays of 5ms, 10ms, 40ms, 50ms, 100ms, and 200ms depending on chapter | as listed | cubic in-out / out families | JS literals in code samples |
| 13 | Scripted demo animations generally | Transform/opacity animation in feature demos | 100ms, 150ms, 250ms, 300ms, 350ms, 500ms, 600ms typical | out(3), inOut(3), linear most common | JS literals, unattributed to single elements |
| 14 | Scroll-synchronised chapter demos | Progress tied to scroll position through each chapter | not recorded | not recorded | Scroll-link only; no time easing invented |
| 15 | Hero entrance choreography | — | not recorded | not recorded | Keep static or row 13 |
| 16 | Editor window choreography | — | not recorded | not recorded | Slow linear drift only, rows 1–2 family |
| 17 | Text scramble speed | — | not recorded | not recorded | 50ms stagger literal only, §6.5 |
| 18 | Sponsor funding count-up | — | not recorded | not recorded | Set final value or reuse a row above |
| 19 | Mobile-specific motion | — | not recorded | not recorded | Mobile pass incomplete; do not claim |
| 20 | Page-to-page transitions | — | not recorded | not recorded | Single page; none built |
| 21 | Cursor-follow effects | — | not recorded | not recorded | Do not add |

Script literals also present but not separately attributed to a visible element: durations of 40ms, 200ms, 400ms, 650ms, 714ms, 800ms, 1050ms, 1500ms, 1600ms, 2200ms, and 3700ms, and easings named in the out, in-out, in, circ, quart, sine, expo, and steps families with powers between 1 and 6. Prefer the rendered and CSS rows above; use these literals only where a row already matches.

## §9 Get started

A dark band over the falling-shapes backdrop: several vertical columns of small geometric shapes (circles, squares, triangles, rings) in muted rainbow tints drifting downward on the very long linear loops measured in §8A row 2, each column a different period within that range, paused when the band is off-screen and frozen under reduced motion. Centred content: headline “Start animating.”, a line “Getting started — install Motionforge with one command:”, the install command bar again (`install motionforge` with copy button), and two links: `Explore the docs` and `Learn about the editor`, both placeholder links with looping arrows. Beneath, a small mono note: `hello@motionforge.example` for questions. The backdrop must never intercept clicks and must sit behind a slight dark scrim so text stays readable.

## §10 Footer

A dense dark footer on the deeper `#151514` ground with hairline top border. Top area: the wordmark and mark again, a one-line description “Animation engine for the web.”, and a `Stay in the loop` email field with a subscribe button; submitting shows `Thanks — you are on the list.` inline, with no real submission and no modal. Link columns with mono headings: `Site` (Home, Engine docs, Editor docs, Easings, Changelog, Privacy), `Animator Kit` (Get access), `Editor` (Learn), `Sponsors`, `My Account`, and `Socials` with four plain text links labelled `Social A` through `Social D`, each pointing to `https://motionforge.example/`. A second sponsor strip repeats the platinum and gold empty slots in miniature with mono labels `Platinum sponsors` and `Gold sponsors`. Bottom row: `© 2026 Motionforge Contributors.`, a fictional maintainer credit `Built by the Motionforge collective.`, and a `Back to top` button. All footer link hovers use the instant-in, 125ms-out colour timing. No advertisement slot, no consent or cookie settings panel, and no embedded third-party widgets of any kind.

## Responsive

Breakpoints measured in the stylesheets: `699px`, `899px`, and `1199px` maximum-width steps, with matching minimum-width steps at `900px`, `1200px`, and `1500px`, plus a tall-viewport rule at `64rem` minimum height affecting the editor dock. Desktop was rendered at 1440×900 with a page height of about 20276px; treat that as the verified size. The mobile render did not complete, so mobile layout below is specified from the stylesheet breakpoints only and mobile motion is not verified — keep it fluid rather than pixel-locked and do not claim device-specific designs. Below `1199px`, feature chapters narrow their demo stages and the gallery grid drops to two columns; below `899px`, chapters stack copy above demo, the editor window hides its side panels, gutters shrink to `1.5rem` then `1rem`, and headline steps drop to their narrow values; below `699px`, the header collapses to wordmark plus menu button, the gallery and module lists go single-column, sponsor slots wrap two per row, and the install bar truncates gracefully with the copy button always reachable. Everything must remain usable at 390px wide with no horizontal scroll, and demo stages must keep a readable resting state without hover.

## What does not exist

- No real logos, sponsor marks, avatars, photography, video, or screenshots; labelled placeholders and flat geometry only.
- No cookie/consent banner, settings panel, chat widget, newsletter pop-up, exit-intent modal, or advertisement slot.
- No separate pages: no documentation pages, editor app, account area, pricing page, or sponsor checkout is built; those entries are placeholder links or anchors.
- No pricing table, cart, checkout, login form, or real search index; the search overlay filters only this page's section names.
- No real 3D scene, physics engine, or external animation library; demos are flat CSS/SVG geometry using §8A timings.
- No cursor-follow, magnetic-button, or page-transition effects; none were recorded.
- No map, embedded social feeds, or third-party widgets of any kind.
- No invented motion timings beyond §8A; rows marked not recorded stay static, scroll-linked, or reuse the noted measured row.
- No additional hex literals beyond the seven in §1, anywhere in markup, styles, or scripts.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JS is ideal; a small component framework is acceptable if the output is equivalent). Structure: fixed header with version menu, search overlay, and mobile panel; hero with install bar and sponsor slots; light toolbox/editor showcase; feature gallery; eight feature chapters with demo stages and code cards; light modules/bundle section; sponsors with funding card; get-started band over falling shapes; dense footer. Implement copy-to-clipboard buttons, version label switching, search overlay filtering of section names, mobile menu, engine/editor tab emphasis, layout demo toggle, scroll-linked chapter progress via intersection/scroll position, sponsor funding final state, footer subscribe acknowledgement, and reduced-motion handling. Use CSS custom properties for the seven palette values, the rainbow mixes, the type steps, spacing, and radii; use the exact durations and easings from §8A as named variables so they can be audited. All interactive elements are real buttons, links, and inputs with labels and visible focus rings. Placeholder media boxes carry visible mono captions and `role="img"` with descriptive `aria-label`s. Code samples are fictional, escaped text, never executed.

## Verify

- Palette audit: search the built files for hex values; only the seven §1 values appear, and rainbow accents are mixes or named colours.
- Motion audit: every transition and animation duration and easing matches a §8A row; no invented millisecond values; arrow loops run at 1500ms linear; falling columns use periods inside the measured range; reduced-motion stops loops, falling shapes, and demo movement while keeping content visible.
- Content audit: no real brand, library, person, sponsor, or domain names anywhere; emails end in `.example`; outbound links go to `https://motionforge.example/` or anchors; no cookie banner, advertisement, or consent markup exists.
- Interaction checks at 1440×900 and 390×844: version menu switches label; search overlay opens, filters section names, and closes with Escape; mobile menu opens and closes; copy buttons report `Copied`; gallery cards jump to chapters; layout demo toggles grid/list at 900ms; scroll-linked demos track position without time easing; subscribe field acknowledges inline; no horizontal scroll at 390px.
- Accessibility checks: full keyboard traversal with visible focus, menus and overlays expose expanded state and trap focus while open, form fields have labels, placeholder media has text alternatives, and body copy contrast is readable on both dark and light grounds.

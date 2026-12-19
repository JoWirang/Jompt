---
title: Velnine Studio
sourceUrl: https://degacsid.com/
siteType: Agency & Studio
author: tole
tags: 3d-room, crt-televisions, creative-studio, webgl, menu-overlay
---

# Velnine Studio

## Role

You are a front-end developer building the homepage for Velnine Studio, a fictional creative studio whose entire site is one fixed, full-screen 3D room. There is no scrolling page, no hero copy block, no services grid, and no footer. The room itself is the interface: stacks of old CRT televisions stand to the left and right with navigation words glowing on their screens, a glossy black abstract sculpture shaped like the numeral 9 with a sphere at its centre dominates the middle of the floor, a poster hangs on the back wall, the floor is warm wood, and the walls are dark. A wordmark sits at the top left, a hamburger control at the top right, and a small SKIP control near the bottom right during the opening. A full-screen menu overlay and a bright red second view complete the piece. Add nothing beyond this specification: no pricing, no client logos, no testimonial, no contact form, and no article list.

## Goal

One self-contained page that feels like stepping into a dim studio set built from obsolete broadcast equipment. The first viewport must read instantly: dark walls, warm floor, two television stacks framing a black numeral-nine sculpture, one poster line on the back wall, and almost no other text. The televisions carry the navigation, the hamburger opens a full-screen overlay whose links rise in a measured stagger, and the second view is a flat, loud red field with a diagonal white stripe and an enormous white pixel-style 9. Every 3D object, photograph, and texture is a labelled placeholder panel or a simple modelled shape; load nothing external, embed no video, and play no audio. Where the reference used a real-time 3D canvas, build the room from layered panels, gradients mixed from the named colours, and simple shapes so the composition, proportions, and motion timings survive without any external asset.

## Rules

- Use only the fictional studio name, copy, and contact detail written in this prompt. The single contact address is hello@velnine.example, shown only inside the menu overlay if a contact line is needed.
- Only one measured hex value exists for this site, the warm off-white #fffcf9. Every other colour is described in words in the palette section; do not invent further hex values for the black, the red, the wood, or the greys, including in shadows, gradients, borders, and placeholder fills. Mix tints and shades from the named colours and from #fffcf9 at reduced opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a duration for the loading counter, the page transition, the custom cursor, or any camera drift.
- Respect reduced-motion preferences: when reduced motion is requested, skip the loading counter and the opening entirely, show the settled room at once, stop the scan, roll, sheen, and glitch loops, and make the menu overlay, its links, and the hamburger change state instantly.
- All links point to in-page anchors or to addresses ending in .example. The television screens and menu items are navigation anchors to the overlay and second-view states of this one page, never to real destinations.
- Placeholder panels carry a short visible label naming what belongs there, for example "Placeholder: stack of old CRT televisions, dark grey cases, black screens".
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no small floating consent icon.
- The poster's second line is partly hidden behind the sculpture and was never fully read. Build only the one poster line given below; do not reconstruct, guess, or invent a second line.

# Replica Specification

## §1 Palette and type

One measured colour, and only this hex value:

- Warm off-white #fffcf9: screen text on the televisions, the wordmark, menu link text, and pale highlights on dark fields.

All remaining colours are described in words because no further values were measured, and none may be invented:

- Room black: the side walls, the television screens, the menu overlay field, and the body of the numeral-nine sculpture, which is glossy enough to catch a pale highlight along one edge.
- Dark wall grey: the back wall behind the poster, one step lighter than the side walls so the room reads as a box with depth.
- Warm wood brown: the floorboards, running front to back, warmer and lighter than every other surface in the room.
- Television case grey: the chunky cases of the CRT sets, a desaturated dark grey with slightly lighter top faces where the room light lands.
- Silver grey: the sphere at the centre of the sculpture and the small grey lettering on the diagonal stripe of the second view.
- Signal red: the entire field of the second view and the thin ring of the custom cursor; a flat, bright, fully saturated red with no gradient.
- Poster white: the poster panel on the back wall and the diagonal stripe and giant numeral on the second view, a clean white close to the warm off-white above.

Typography by character only, never by name. The wordmark and the menu links are a very heavy, tight, grotesque sans in capitals, the menu links large enough to fill much of the overlay height when stacked. The television screen words are the same heavy sans at a smaller size, centred on each screen, in capitals. The poster line is a heavy sans in capitals, left-aligned on its white panel. The second view uses a chunky pixel or blocky display lettering for the giant numeral 9, for the small words on the diagonal stripe, and for the three items at the bottom right; render that character with a stepped, squared-off treatment rather than a smooth text face, and keep it white on the red field except for the grey stripe lettering. Small controls such as SKIP and the back link are a plain, small, medium-weight sans in capitals with wide tracking. There is no body copy anywhere on either view, so no paragraph style is needed.

## Loading opening

Before the room settles, a loading screen shows the wordmark "VELNINE" and a counter line reading "LOADING 009" that counts upward toward 100. A small SKIP button sits near the bottom right corner, roughly 76 px from the right edge and 44 px from the bottom on a 1440 by 900 viewport, and activating it dismisses the opening early. The counter is script-driven and its total duration was not recorded, so build it as a short count that can be skipped, honour reduced motion by omitting it entirely, and never let it block the room for longer than the count itself. A panel opacity transition of 350 ms ease was rendered shortly after load on both desktop and mobile captures; use that measured fade for the opening panel releasing into the room. The exact counter speed, digit styling beyond the plain capital line, and any sound are not recorded and must not be invented.

## Header

Two controls float over the room and stay fixed while it is shown. At the top left, the wordmark "VELNINE" in heavy capital lettering, warm off-white, roughly 126 px from the left edge and 63 px from the top on desktop, and about 86 px from the left and 41 px from the top on a 390 px wide phone. At the top right, a hamburger button of three horizontal bars, warm off-white, roughly 74 px from the right edge on desktop and 47 px from the right edge on mobile, vertically aligned with the wordmark. The hamburger is a real button with an accessible label; its three bars morph into a close mark when the overlay opens, at the measured timings in the motion table. A further round button sits at the bottom centre of the viewport on both captures; its label and purpose were not recorded, so render it as a plain, quiet circular control with a generic accessible label and no invented function beyond a pressed state. No other header text, navigation row, language switch, or search control exists.

## The room

The room fills the viewport exactly, 100 percent of the width and height, with no scrollable content beneath it; the rendered page height equals the viewport height on both desktop and mobile. Dark side walls frame a slightly lighter back wall, and a warm wood floor occupies the lower portion, its boards converging toward the back wall so the floor plane reads in perspective. The composition is symmetrical around the sculpture: television stacks left and right, poster centred on the back wall behind the sculpture, sculpture standing on the floor at centre. Lighting is low and warm, with the brightest areas on the television screens, the poster, and the glossy highlight of the sculpture. Build the room as layered panels and simple shapes with visible placeholder labels on the modelled objects; do not load a 3D model, texture, or photograph.

## Television stacks

Stacks of old CRT televisions stand on the floor to the left and right of the sculpture, several sets piled unevenly, cases in dark grey with deep black screens. Five screens carry navigation words in heavy capital lettering, warm off-white, centred on the glass: SERVICES, PROCESS, ABOUT, CASE STUDIES, and CONTACT. Which screens sit on which side was not pinned down; place SERVICES, PROCESS, and ABOUT on the left stack and CASE STUDIES and CONTACT on the right stack, in that order, as a build device, and keep the stacks visually balanced. The screens behave as navigation anchors to the corresponding overlay or second-view state. Their glass carries the CRT effects measured in the motion table: a scanline sweep looping at 8000 ms linear, a slow vertical roll looping at 7000 ms linear, and a sheen travelling across the glass looping at 11000 ms with ease-in-out keyframes. These loops run continuously while the room is shown and stop under reduced motion. A hovered panel in the room transitions its background colour and shadow at 140 ms ease on desktop; apply that measured timing to the screen glow deepening on hover or focus, without moving or resizing the set. Exact set counts, case dimensions, and screen sizes were not recorded; keep each stack clearly a pile of chunky CRT sets rather than flat monitors, and label the placeholder panels accordingly.

## Sculpture and poster

At the centre of the floor stands a large glossy black abstract sculpture in the shape of the numeral 9, taller than the television stacks, with a smooth silver-grey sphere held at the centre of its loop. Its surface is near-black with a soft pale highlight, and it casts the room's main shadow on the wood floor. It is decorative: no label, link, or control attaches to it, and any slow camera or object drift around it was not verified, so keep it still. Behind it, centred on the back wall, hangs a white poster panel carrying one line in heavy black capitals: "MAKING UNFORGETTABLE MARKS." A second, smaller line exists on the poster but is mostly hidden behind the sculpture and was never fully read; build no second line and invent no wording for it. The poster is flat and unlit compared with the screens, and it does not move, tilt, or respond to hover.

## Menu overlay

Activating the hamburger opens a full-screen overlay in room black over the room, carrying five large navigation links stacked vertically in heavy warm off-white capitals: SERVICES, PROCESS, CASE STUDIES, ABOUT, and CONTACT, plus a quiet "Close menu" control. The opening sequence is measured and must be followed exactly. Two lid panels sweep first, each running 520 ms with ease keyframes at 0, 42, 58, and 100 percent. The five links then rise into place, each fading from opacity 0 and a 14 px downward offset to full opacity at rest, running 450 ms with cubic-bezier(0.4, 0, 0.2, 1) keyframe easing and staggered delays of 120, 180, 240, 300, and 360 ms in link order. Two overlay panels fade at 300 ms ease alongside the rise. The hamburger bars morph at the same moment: the outer bars rotate and shift over 340 ms with cubic-bezier(0.5, 0, 0.2, 1), and the middle bar fades out over 200 ms ease. A glitch effect runs on an overlay layer in a 5000 ms linear loop with steps(1) keyframes, quiet until about 90.5 percent of the cycle, then stepping through offsets at 91.5, 92.5, 93.5, and 95 percent before resetting; keep it subtle, a brief offset flicker rather than a constant distortion. On mobile, a hovered or tapped menu item additionally transitions a label span's colour at 250 ms ease and its transform at 550 ms with an 80 ms delay and cubic-bezier(0.2, 0.8, 0.2, 1); no equivalent desktop menu-link hover change was recorded beyond the 140 ms panel transition, so do not add a desktop colour swap. The overlay traps focus while open, closes on Escape, on its close control, and on choosing a link, and returns focus to the hamburger. A scanline sweep also loops across an overlay layer at 8000 ms linear, matching the television glass.

## Second view

Choosing ABOUT passes through a page transition: a black screen crossed by a single horizontal glowing white line, which then expands to reveal the second view. That transition is script-driven and its duration was not recorded; build it as a plain state change or a brief line-and-expand effect with no invented timing claim, and skip it under reduced motion. The second view itself is a full-screen flat signal-red field. A wide white stripe runs diagonally across it, carrying small grey pixel-style lettering reading "VEL NINE". At the centre stands an enormous white pixel-style numeral 9, filling much of the viewport height. At the bottom right, three small white pixel-style items read "ROOTS", "CREW", and "CLASH?" stacked or grouped together; what each opens was not verified, so render them as quiet anchors to in-page states with no invented panels behind them. A back link reading "← BACK TO THE ROOM" returns to the room. There is no body copy, no team grid, no photograph, and no footer on this view, and its motion was not captured, so every element on it is still unless the visitor navigates away.

## Cursor

A custom cursor, a white dot inside a thin red ring, follows the pointer over the room. It is a cursor, not page content: build it only as a pointer-following ring that never intercepts clicks, hide it on touch devices and under reduced motion, and keep the native cursor usable for keyboard and assistive technology. Its follow speed and any hover expansion were not recorded, so do not invent a lag, scale, or label for it.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 34 started animations and the mobile capture at 390 by 844 recorded 25, and together they confirm motion that stylesheet inspection alone had left unverified: the CRT scan, roll, and sheen loops on the television glass, the two-panel lid sweep and staggered link rise of the menu overlay, the hamburger morph, the overlay glitch loop, and the measured hover transitions. The loading counter, the page transition, the custom cursor, and any camera drift produced no rendered CSS animation and remain not recorded. The second view was not part of the capture, so no motion is claimed for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Opening panel | Panel fades as the room is revealed | 350 ms | ease |
| Page load | Loading counter | "LOADING 009" counts upward toward 100, skippable via SKIP | not recorded | not recorded |
| Auto | Television screen scanlines | Scanline sweep loops across the glass, two layers | 8000 ms loop | linear |
| Auto | Television screen roll | Slow vertical roll loops through the picture | 7000 ms loop | linear |
| Auto | Television screen sheen | Sheen travels across the glass, keyframes at 0, 50, and 100 percent | 11000 ms loop | ease-in-out per keyframe |
| Hover | Room panel or screen glow | Background colour and shadow deepen on hover or focus | 140 ms | ease |
| Hover | Small bottom controls | Control opacity rises from a resting dim state on hover or tap | 250 ms | ease |
| State change | Room panels | Panel opacity fades between room states, two layers | 260 ms | ease |
| Click | Menu overlay lid panels | Two lid panels sweep as the overlay opens, keyframes at 0, 42, 58, and 100 percent | 520 ms each | ease per keyframe |
| Click | Menu overlay panels | Two overlay layers fade in alongside the link rise | 300 ms | ease |
| Click | Menu links | Five links fade and rise 14 px into place, delays 120, 180, 240, 300, and 360 ms | 450 ms each | cubic-bezier(0.4, 0, 0.2, 1) per keyframe |
| Click | Hamburger outer bars | Bars rotate and shift into a close mark | 340 ms | cubic-bezier(0.5, 0, 0.2, 1) |
| Click | Hamburger middle bar | Middle bar fades out | 200 ms | ease |
| Auto | Menu overlay glitch layer | Brief stepped offset flicker near the end of each cycle, steps at 90.5 to 95 percent | 5000 ms loop | steps(1) per keyframe |
| Auto | Menu overlay scanlines | Scanline sweep loops across an overlay layer | 8000 ms loop | linear |
| Hover or tap | Menu item label, mobile | Label colour transitions on the active item | 250 ms | ease |
| Hover or tap | Menu item label, mobile | Label transform shifts after a short delay | 550 ms, delay 80 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Navigation | Page transition | Black screen, one horizontal glowing white line expands into the red second view | not recorded | not recorded |
| Mouse move | Custom cursor | White dot with red ring follows the pointer | not recorded | not recorded |
| Mouse move | Room camera | No camera or object drift verified; the room stays still | not recorded | not recorded |
| Scroll | Page | Scrolling does nothing; the room is a fixed viewport with no scrollable content | not recorded | not recorded |
| Click | Second-view items | "ROOTS", "CREW", and "CLASH?" destinations not verified; keep them quiet anchors | not recorded | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and both captures completed with no errors. Both confirm the same fixed-viewport room: page height equals viewport height, the wordmark and hamburger sit on the top line, the bottom-centre round button and the SKIP control remain reachable, and the menu overlay opens with the identical lid sweep, staggered link rise, hamburger morph, and glitch loop at phone width. On mobile the menu links sit left of centre, the first around 320 px from the top, and a tapped item shows the measured label colour and transform transitions. Exact breakpoint widths, how the television stacks compress or overlap the sculpture at intermediate sizes, whether the poster line wraps, and the second view at any size were not recorded and must not be claimed as verified. Make conservative choices that preserve the composition: wordmark and hamburger never overlap, the sculpture stays centred and fully visible, both television stacks remain at least partly visible with their screen words legible, the poster line stays readable behind the sculpture, and the diagonal stripe and giant numeral of the second view scale to the viewport without horizontal scrolling. Hover-only behaviour, the screen glow and panel transitions, must degrade to plain tap and focus states on touch screens, and every control, including SKIP, the hamburger, and the menu links, stays comfortably tappable at 390 px wide.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, or chat widget anywhere.
- No scrolling page, hero copy block, services grid, case-study list, pricing, testimonial, contact form, or footer on either view.
- No body copy on the second view, no team grid, and no photograph or portrait anywhere.
- No second line on the back-wall poster; the partly hidden line is omitted entirely and no wording is invented for it.
- No real video, audio, photography, logos, 3D models, or external media; labelled placeholder panels and simple shapes only.
- No measured hex value beyond the warm off-white #fffcf9, and no invented colour values for the black, red, wood, or greys.
- No recorded duration for the loading counter, page transition, custom cursor, or camera drift, and no invented timing for any of them.
- No desktop menu-link colour swap, no television screen resize on hover, and no sculpture or poster interaction.
- No social row, sitemap, or contact route beyond the .example address, and no destination behind "ROOTS", "CREW", or "CLASH?" beyond a quiet in-page state.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark and hamburger, a main region holding the room, the menu overlay as a dialog, and the second view as a separate section shown in place of the room. Custom properties for the single measured colour and the named colours, fluid clamp sizing for the wordmark, menu links, poster line, and giant numeral, and transform and opacity for all animation. The room is a fixed viewport section with layered panels for walls, floor, television stacks, sculpture, and poster, each modelled object carrying a visible placeholder label and a text alternative. The CRT scan, roll, and sheen loops and the overlay glitch and scan loops are CSS keyframe animations at the measured durations; the menu sequence runs the lid sweep, panel fades, staggered link rise, and hamburger morph together on open, and reverses plainly on close. With scripting disabled, the settled room is simply present, the loading opening never appears, the menu links are reachable as ordinary anchors, and the second view is reachable by its anchor. The overlay traps focus while open, closes on Escape and on its close control, and returns focus to the hamburger. Every control is keyboard reachable with a visible focus outline, the television screen words are real text, and the page remains fully readable with images absent because every object is a labelled panel rather than an image element.

## Verify

Check the finished page against this prompt: a fixed full-screen room with no scrolling at 1440 by 900 and at 390 by 844; wordmark top left and hamburger top right on both sizes; SKIP near the bottom right during the opening and a quiet round button at the bottom centre; television stacks left and right with SERVICES, PROCESS, and ABOUT on the left screens and CASE STUDIES and CONTACT on the right; scanlines looping at 8000 ms, roll at 7000 ms, and sheen at 11000 ms on the glass; screen glow transitioning background colour and shadow at 140 ms on hover; glossy black numeral-nine sculpture with a silver sphere at centre and the poster line "MAKING UNFORGETTABLE MARKS." on the back wall with no second line; menu overlay opening with two lid panels at 520 ms, panel fades at 300 ms, five links rising 14 px over 450 ms with delays of 120 to 360 ms in 60 ms steps, hamburger bars morphing at 340 ms with the middle bar fading at 200 ms, and a glitch flicker stepping near the end of a 5000 ms loop; mobile menu label colour at 250 ms and transform at 550 ms with an 80 ms delay; the red second view with diagonal white stripe reading "VEL NINE", a giant white pixel-style 9, "ROOTS", "CREW", and "CLASH?" at the bottom right, and "← BACK TO THE ROOM"; only the one measured hex value #fffcf9 anywhere, with every other colour named in words; no external media, no real brand or people names, and no addresses other than .example; reduced-motion mode showing the settled room with no counter, no loops, and instant menu state changes; and a conservative 390 px layout with no horizontal scrolling and no claim of verified breakpoint or second-view fidelity.

---
title: Cerivane
sourceUrl: https://www.duroc.ma/
siteType: Food & Drink
author: agot
tags: immersive, webgl, video-intro, agriculture, scroll-experience
---

# Cerivane

## Role

You are a senior front-end engineer and motion designer building a single-page immersive brand experience for Cerivane, a fictional grower of premium cherry tomatoes founded in nineteen eighty-nine. You work with semantic HTML, modern CSS, vanilla JavaScript, one full-screen video element, and a WebGL canvas scene. You reproduce layout, choreography, timing, and interaction behaviour precisely, while every word, name, image, model, and link in the build is fictional placeholder content invented for this replica.

## Goal

Build a full-viewport, non-scrolling-feeling homepage that plays out in three acts. Act one is a branded loading screen with a progress ring. Act two is a full-screen film with skip, mute, and play controls. Act three is a scroll-driven WebGL diorama of a miniature farm world that the visitor orbits by scrolling, with three floating anchor buttons pinned to points inside the scene, a scroll tutorial overlay, a certification badge, a bottom-centre pill menu that expands into a full navigation card, a cookie banner, and a circular scroll-progress indicator. The page must feel like a toy theatre: saturated tomato reds, huge pill radii, heavy uppercase labels, and one shared easing curve behind almost every movement.

## Rules

- Fictionalise everything: the brand is Cerivane, the copy is invented English, and no real company, person, place, product name, or social handle appears anywhere. Contact links point to hello@cerivane.example in the middle of a sentence, never at the end of a line, and catalogue or legal links use cerivane.example paths mid-sentence too.
- No prices, no currency symbols, no currency codes, and no amounts written as numerals with units of money; if a quantity is needed, spell it out in words.
- Media are labelled placeholders: the film is a muted looping placeholder video element, the farm world is a placeholder WebGL scene built from simple coloured geometry or stand-in models, and every pictogram is a simple inline SVG shape. Never hotlink real photography or real model files.
- One easing curve rules the interface: cubic-bezier(0.66, 0, 0.34, 1) for panels, menus, cookies, masks, and loading; cubic-bezier(0.4, 0.01, 0.01, 1) for the coloured pill buttons and the burger lines. Do not invent additional interface easings.
- Durations come only from the measured set: 100ms, 200ms, 250ms, 300ms, 400ms, 500ms, 750ms, and 1000ms, plus the 1500ms loading-ring delay. The default interface beat is 400ms.
- The page is a fixed stage, not a document: the home container is exactly 100vh, the film and the canvas are fixed inset zero, and body scrolling is intercepted as scene progress rather than page travel.
- Respect prefers-reduced-motion: view-transition animations are removed entirely, and the build must additionally offer a static fallback described in the motion table.
- Keep the build self-contained in one HTML file with inline CSS and JavaScript; a WebGL helper library may be loaded from a public CDN, with a plain canvas fallback if it fails.

# Replica Specification

## §1 Palette and type

The palette is a family of tomato reds with one blue counterpoint reserved for the impact section. Measured custom properties: interface red #d23b37; about red #d23b37 with deep variant #8d1d1a, dark variant #ae2521, and push variant #df4a46; product orange-red #d64119 with deep variant #a5130d, dark variant #b32d09, and push variant #ff8736; video red #a0201e with dark variant #7f1816; skip-button red #d64119 over #a5130d; legal and contact red #a0211d; impact blue #2d78b2 with deep navy #03223e, dark blue #1864a0, and push blue #66a2cc. Neutrals: white #ffffff, black #000000, light grey #dadada, menu grey #e5e5e5, dark grey #575757, and mid grey #a9a9a9. The loading screen and cookie banner sit on interface red #d23b37; the home background before the scene reveals is about red #d23b37; the scroll tutorial scrim is black at thirty percent opacity.

Type is a single humanist sans family in weights 300, 400, 500, 700, and 900, each with italics except the black weight. Use a free geometric-humanist substitute with a true 900 weight. Labels are uppercase, weight 900, line-height 1, white. Pill button labels are 16px on small screens and 25px from 690px up. Navigation page links reach 42px, secondary links 30px, small print 12px, and the scroll tutorial caption is 16px weight 900 uppercase. Radius scale: 20px, 26px, 36px, 44px, 48px, and 60px pills, with 100 percent circles for icon buttons and rings. The single layout breakpoint is min-width 690px, used nineteen times; there is also a max-width 520px rule and hover-capability queries for pointer-fine devices.

## §2 Stage, loading screen, and state machine

The root stage is a relative container of height 100vh on about red #d23b37. Inside it, in stacking order: the WebGL experience layer fixed inset zero at z-index minus one, initially masked to nothing; the film layer fixed inset zero at z-index one, display none until the intro; the loading layer covering the full stage; the scroll tutorial at z-index ten, pointer-events none; the certification badge absolute at bottom 20px right 20px, moving to bottom 40px right 40px from 690px, its image 42px tall; the navigation shell; and the cookie banner fixed to the bottom at z-index four.

A small store drives four statuses: loading, intro, experience, and the menu-enabled flag. While loading, the home element carries a loading class. When asset loading finishes, status becomes intro and the film starts playing; when the film ends or is skipped, status becomes experience, the canvas starts ticking, and the menu is enabled. Forty milliseconds after entering experience, the intro class is removed and the experience class is added, which triggers the mask reveal. The menu-enabled flag is applied to the body after a 500ms timeout when a previous state exists, so the compact menu pill slides in half a second after the experience begins rather than popping.

The loading screen is interface red #d23b37 with a centred white logo mark and a 32px by 32px progress ring. The logo runs a 750ms intro keyframe: opacity zero and scale 1.5 held through the first quarter, settling to opacity one and scale one. The ring starts at opacity zero scale zero and runs a 250ms intro with a 1500ms delay, filling forwards. A CSS custom property carries load progress as a percentage, updated from the asset loader ratio rounded to whole percent; when the ratio reaches one, a loaded class swaps the ring to a 250ms outro that scales it back to zero. The whole loading layer then collapses: height transitions in 1ms after a 1000ms delay while mask-size animates over 750ms with the house curve, so the red screen irises away through a centred shape mask. The experience layer mirrors this: mask-size zero at rest, growing to full over 750ms with cubic-bezier(0.66, 0, 0.34, 1) when the experience class lands. Use a simple organic blob or rounded shape as the mask image placeholder.

## §3 Film act

The film fills the viewport, muted by default, playsinline, with two placeholder sources chosen by orientation: a portrait cut for portrait screens and a landscape cut otherwise. Three controls overlay it. The skip pill sits absolute left fifty percent, translated back by half its width, bottom 16px on small screens and 40px from 690px, coloured with the skip reds #d64119 over #a5130d, labelled with an invented word such as Continue. The mute and play buttons are circular pictogram buttons whose icon state is driven by a custom property toggling between zero and one, sliding a two-icon strip. Progress is tracked every animation frame as currentTime over duration; past ninety-eight percent the film is declared ended. Skipping fades the volume down by steps of 0.075 per animation frame, adds a skipped class that fades the skip pill out over 400ms with the odd measured curve cubic-bezier(0, 0, 1, 0), and after 1500ms pauses the film and seeks to its end. Ending or skipping moves the store to experience, starts the canvas, and enables the menu. If the visitor returns to the home route later, the film does not replay; the experience starts directly.

## §4 WebGL farm diorama

The canvas fills the experience layer. Rendering is capped at a device pixel ratio of two and ticked on a fixed interval of one ninetieth of a second rather than the display refresh. The scene is a miniature farm world assembled from eight placeholder model groups: a windmill, a roller conveyor, a water wheel, a schoolhouse, a ground plane, a monument, packaging crates, and a plinko-style sorting board, plus paper-grain normal and roughness textures and a matcap texture. Materials are matcap-shaded for leaf, burgundy, red, yellow, orange, and cabin surfaces, with a standard material elsewhere; a normal map is applied globally so every surface reads as moulded paper. Lighting is a single attached light following the camera rig.

Scroll input becomes camera travel: wheel and touch movement accumulate into a speed value scaled by 0.0025 per tick while the scene is playing, and zero while loading. The camera orbits the diorama; rotation wraps around a full turn, and progress is the wrapped rotation divided by the full turn, published to the store as a ratio between zero and one. Pitch eases toward its attracted target by a factor of 0.05 per tick, and roll is damped toward a speed-derived lean with a 0.2 factor, clamped to half its current value, so fast scrolling banks the horizon like a fairground ride. The camera rig attaches its light at an offset of forty units up. Zoom-in and zoom-out handlers exist but are empty in the measured build; leave them as no-ops. Clicking the canvas without scrolling cycles the material treatment through its debug variants; a scroll gesture aborts the click. Keep this behaviour but make it harmless: one material variant is enough, and the click may simply do nothing visible.

## §5 Floating anchor buttons

Three coloured pill buttons float over the scene, one per destination: impact in blue #2d78b2 over navy #03223e, about in red #d23b37 over #8d1d1a, and products in orange-red #d64119 over #a5130d. Each frame the scene projects three anchor points to two-dimensional labels; the buttons are positioned with a transform translating them by the projected x in viewport-width units and y in viewport-height units, so they track the miniature buildings as the camera orbits. Visibility is a custom property naming a keyframe: anchor-show fades opacity zero to one, anchor-hide fades to zero and removes pointer events, both 250ms forwards. Buttons start hidden.

The pill button component is shared with the skip control. Structure: a wrapper with background colour transitioning over 400ms with cubic-bezier(0.4, 0.01, 0.01, 1), a link whose before and after layers slide on hover over the same 400ms, and a label padded 14px 20px 18px 52px at 16px, or 16px 30px 19px 69px at 25px from 690px, weight 900 uppercase white, translating minus 32px at rest on small screens and minus 39px on large, sliding to zero on hover or touch. A touched attribute is set on tap and removed after 400ms, mirroring the hover slide on touch devices. The label transition is transform 400ms cubic-bezier(0.4, 0.01, 0.01, 1).

## §6 Scroll tutorial and progress ring

When the experience begins, a full-stage tutorial overlay shows a centred pictogram and an uppercase caption such as Scroll down to discover the Cerivane world, on a black thirty-percent scrim. Desktop and mobile pictogram variants swap at the 690px breakpoint. The first wheel or touchmove after entering experience adds a scrolled class and removes the listeners; the overlay then fades opacity over 750ms with cubic-bezier(0, 0, 1, 0) and collapses height in zero seconds after a 1000ms delay. A circular scroll-progress ring lives in the navigation area: its background is black at ten percent, its arc is interface red #d23b37, its centre is white, and a custom property sets the arc percentage from the scene progress ratio rounded to whole percent. The same ring component, recoloured, is the loading ring. Body background colour transitions over 250ms when route colours change, and a scroll ratio above 0.01 removes an on-top class from the body.

## §7 Bottom pill menu and navigation card

Navigation is a bottom-centre pill that expands into a card. Two layers share the stage: a compact pill, absolute bottom zero left fifty percent translated minus fifty percent, grey #e5e5e5, clip-path inset zero round 44px, and an expanded card, relative, overflow hidden, clipped to inset ninety percent thirty-five percent zero round 44px when closed. Opening runs a 400ms linear height keyframe from zero to auto with pointer events disabled until the final frame, while clip-path transitions over 400ms with the house curve delayed 120ms; the card white background layer scales from zero with transform-origin centre bottom over 400ms. Closing reverses: clip-path 400ms house curve with no delay, background scale collapsing in zero seconds after 400ms, and a collapse keyframe holding height auto until ninety-nine percent then zero. The compact pill mirrors this with its own clip-path, opacity, and transform transitions: clip-path 400ms delayed 400ms, opacity 200ms delayed 200ms, transform 100ms delayed 300ms when opening; when the menu is hidden entirely, clip-path 400ms, opacity 100ms delayed 300ms, transform 100ms delayed 300ms. Its white inner layer is clipped inset zero round 34px and insets to 8px on burger hover over 400ms, giving a pressed-paper effect.

Inside the card, content fades and rises: opacity and transform 200ms house curve closed, 400ms delayed 120ms open. Compact content transitions opacity 500ms delayed 300ms and transform 500ms. Page links slide in with a 750ms keyframe from translateY minus fifty percent to zero when the menu opens, and link opacity transitions over 400ms house curve on hover. The link list, in invented English, is About, Our Tomatoes, Our Impact, then subpages Catalogue, The Film, Contact, Legal Notices, a language pair EN and FR separated by bullet separators, and two circular social buttons. The burger is two lines transitioning transform 400ms cubic-bezier(0.4, 0.01, 0.01, 1). The close button background and pictogram rotate on hover over 400ms house curve. Clicking the compact pill opens; clicking the close button or the expanded card closes. The logo click is stop-propagation only. The whole navigation shell fades in with opacity 200ms delayed 250ms and transform 250ms ease-out delayed 250ms when the menu is enabled. Route changes to subpages open a popin layer: the main stage mask shrinks over 750ms house curve delayed 75ms with z-index flipping after 750ms, and closing runs a 750ms collapse keyframe forwards. Subpage content itself is out of scope; link targets are cerivane.example paths and the popin may show a simple placeholder panel.

## §8 Cookie banner

The cookie banner is fixed bottom, full width, z-index four, height zero overflow hidden until activated. Its wrapper is interface red #d23b37, padding 40px 16px, centred text on small screens; from 690px it becomes a flex row, space-between, left-aligned, padding 40px 80px. The wrapper starts translated down one hundred percent and transitions transform 400ms house curve; text and buttons fade and rise with opacity and transform 400ms delayed 400ms. Copy is invented: a sentence about cookies, a learn-more link to a cerivane.example path mid-sentence, and two buttons, Refuse and Accept, whose background colour transitions over 400ms house curve. The banner appears 1000ms after the menu is enabled if no choice is stored; accepting stores the choice persistently, refusing stores it for the session only, and either choice removes the banner class. A previously accepted choice suppresses the banner on load.

## §8A Motion Table

Source labels: CDP means rendered capture, CSS means measured stylesheet, JS means script literal. The capture recorded ten animation events and confirmed the loading and anchor timings exactly as measured.

| Motion | Trigger | Timing | Source |
|---|---|---|---|
| Loading logo intro, opacity 0 scale 1.5 to opacity 1 scale 1 | Page load | 750ms, house curve in CSS, rendered linear in capture | CDP + CSS |
| Loading ring intro, scale 0 to 1 | Page load | 250ms, delay 1500ms, cubic-bezier(0.66, 0, 0.34, 1) | CDP + CSS |
| Loading ring outro, scale 1 to 0 | Load ratio reaches one | 250ms forwards, no delay | CDP + CSS |
| Loading layer mask collapse | Load complete | mask-size 750ms house curve; height 1ms delay 1000ms | CDP + CSS |
| Experience mask reveal, mask-size 0 to full | Experience status, plus 40ms | 750ms cubic-bezier(0.66, 0, 0.34, 1) | CSS + JS |
| Anchor buttons show and hide | Scene projection each tick | 250ms forwards, opacity only | CDP + CSS |
| Anchor buttons track scene | Camera orbit | Per-tick transform in vw and vh units, no transition | JS |
| Menu card expand and collapse | Compact pill or close click | Height keyframe 400ms linear; clip-path 400ms house curve, delay 120ms opening | CDP + CSS |
| Menu background scale | Menu open or close | Transform 400ms house curve; collapse 0ms delay 400ms | CSS |
| Compact pill hide and show | Menu state and menu-enabled flag | Clip-path 400ms, opacity 100ms to 200ms, transform 100ms, delays 200ms to 400ms | CSS |
| Menu content fade and rise | Menu open | 400ms house curve delay 120ms; compact content 500ms | CSS |
| Navigation links slide in | Menu open | 750ms keyframe translateY minus 50 percent to 0, house curve | CSS |
| Link and social hover opacity | Hover | 400ms house curve | CSS |
| Pill button label slide | Hover or touch, touched removed after 400ms | Transform 400ms cubic-bezier(0.4, 0.01, 0.01, 1) | CSS + JS |
| Burger lines, close button rotate | Menu toggle and hover | 400ms cubic-bezier(0.4, 0.01, 0.01, 1) and house curve | CSS |
| Navigation shell entrance | Menu enabled after 500ms timeout | Opacity 200ms delay 250ms; transform 250ms ease-out delay 250ms | CSS + JS |
| Film skip pill fade | Skip click | Opacity 400ms cubic-bezier(0, 0, 1, 0); volume steps of 0.075 per frame; pause after 1500ms | CSS + JS |
| Film end detection | Playback progress past 98 percent | Per-frame progress check | JS |
| Scroll tutorial fade | First wheel or touchmove in experience | Opacity 750ms cubic-bezier(0, 0, 1, 0); height 0s delay 1000ms | CSS + JS |
| Cookie banner rise | 1000ms after menu enabled, no stored choice | Transform 400ms house curve; inner fade 400ms delay 400ms | CSS + JS |
| Popin open and close | Route change to or from subpage | Mask-size 750ms house curve delay 75ms; collapse keyframe 750ms | CSS |
| Camera orbit, pitch, roll | Scroll and touch input | Tick interval one ninetieth second; speed scale 0.0025; pitch lerp 0.05; roll damp 0.2 | JS |
| View transitions between routes | Navigation | Fade and slide keyframes, removed under reduced motion | CSS |

Reduced motion: the measured stylesheet removes view-transition and route-scope animations under prefers-reduced-motion. The build must go further for safety: under reduced motion, skip the film act, show the scene as a static framed diorama with anchor buttons in fixed positions, remove mask reveals and tutorial overlay, and make menu and banner changes instant. That extension is a build requirement, not a measured behaviour, and is labelled as such.

## Responsive

One breakpoint governs the layout: min-width 690px. Below it, pill labels are 16px with tighter padding, the skip pill sits 16px from the bottom, the badge sits 20px from the corner, cookie padding is 40px 16px with centred stacked text, and the mobile scroll pictogram shows. From 690px, labels are 25px, the skip pill sits 40px up, the badge moves to 40px, cookies become a 40px 80px flex row, and the desktop pictogram shows. A max-width 520px rule trims one component. Hover styles are gated behind pointer-fine and hover-capable queries; touch uses the touched attribute instead. The film source swaps by orientation, portrait cut for portrait viewports. The canvas resizes to the stage and caps pixel ratio at two. Capture at 390 by 844 showed no horizontal overflow and a body height equal to the viewport, confirming the fixed stage. There is no heading element on the page; the logo and labels carry the hierarchy.

## What does not exist

There is no hero headline, no paragraph copy, no product grid, no prices, no shop, no form, no search, no footer, no testimonial, no statistics band, and no scrollable document flow on the homepage. There is no hamburger in a top bar; navigation lives in the bottom pill. There is no autoplay sound; the film is muted until the visitor unmutes. There is no visible scrollbar, no pagination, and no back-to-top control. Subpages exist as routes behind the popin but their content is not part of this replica. Zoom handlers exist in code but do nothing. If a section is not listed in this specification, do not invent it.

## Build

Build one self-contained HTML file. Structure: stage container, experience layer with canvas, film layer with video and three controls, loading layer with logo and ring, tutorial overlay, badge, anchor layer with three pill buttons, navigation shell with compact pill and expanded card, cookie banner. Implement a tiny store with status, menu-enabled, loader ratio, scene progress, and anchor projections, mirroring the measured state names in spirit. Use CSS custom properties for every palette colour, the ring progress percentage, the anchor visibility keyframe name, and the pictogram state. The WebGL scene may use a CDN helper library such as Three.js, which is what the measured bundle contains, with matcap materials and placeholder geometry standing in for the eight model groups; if the library fails, draw a static coloured diorama on a two-dimensional canvas and keep anchors fixed. Alternatives: any small WebGL wrapper is acceptable, and the whole scene can be faked with layered CSS shapes if WebGL is unavailable, provided scroll still orbits something and anchors still track. Fonts: a free humanist sans with weights 300 to 900. All links use cerivane.example mid-sentence, the contact address is hello@cerivane.example mid-sentence, and no real brand, place, person, or handle appears.

## Verify

Check the sequence end to end: loading logo settles in 750ms, ring appears after 1500ms, mask irises away over 750ms, film plays muted with working skip, mute, and play, skip fades volume and lands in the experience within 1500ms, tutorial dismisses on first scroll with a 750ms fade, scrolling orbits the diorama with banking roll, anchor pills track their buildings and fade in 250ms, the compact menu appears after the 500ms enable delay, the card expands with the 120ms clip delay, links slide in over 750ms, cookies rise 1000ms after the menu enables and remember the choice, and the progress ring follows scene progress. Test at 390 by 844 and at a desktop size above 690px, confirm no horizontal overflow, confirm reduced-motion removes transitions and skips the film, and grep the file to confirm zero real brand names, zero currency symbols or codes, and every example address sitting mid-sentence.

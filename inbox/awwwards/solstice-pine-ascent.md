---
title: Solstice Pine Ascent
sourceUrl: https://d3pth.store/christmas2026.html
siteType: Music Film & Entertainment
author: tole
tags: 3d-game, winter, hud, interactive, seasonal
---

# Solstice Pine Ascent

## Role

You are a senior front-end engineer and game-feel designer building a single-screen, browser-playable 3D climbing game. You work with plain HTML, CSS and JavaScript, CSS 3D transforms for the world geometry, and a fixed heads-up display (HUD) layered above the scene. You care about readable game state at a glance, forgiving controls on keyboard, mouse and touch, and a quiet, dark, wintry mood that lets a single illuminated pine carry the whole composition.

## Goal

Build "Solstice Pine Ascent", a fictional seasonal micro-game by the invented studio Northlight Playworks. The player spawns at the foot of an enormous decorated pine standing alone in a black void, climbs its connected green boughs platform by platform, stands on the golden crown platform at the top to switch on the tree lights, then descends safely and runs to a far-end platform while the whole tree pulses with light. A short greeting message closes the run. The entire experience lives on one full-viewport page: there is no scrolling, no navigation, no menu screen and no footer. Everything the player needs — mission stage, goal text, height, fall count, control hints and touch controls — is presented as a sparse HUD over the 3D scene.

## Rules

- One page only, exactly one viewport tall and wide, with page scrolling disabled. The game canvas area fills the screen edge to edge.
- All copy, names, numbers and messages are fictional and written for this build. Do not copy text from any existing site or game.
- The world background is pure black. Only the tree, its platforms, its lamps and the HUD carry colour; there is no sky, ground plane, fog gradient or scenery beyond the pine and the final platform.
- Media and 3D geometry are built from labelled placeholder planes and simple coloured faces. Do not hotlink images, fonts, models or textures from anywhere.
- No cookie banner, consent dialog, newsletter modal, account system, shop, score leaderboard or social sharing widget exists in this build.
- Links, if any are needed for the greeting line, use a fictional ".example" address only.
- Every animation duration stated in this specification is a measured value. Where a timing is marked "not recorded", implement a sensible equivalent and do not present the invented value as measured.
- Respect reduced-motion preferences: the gesture tutorial and the HUD fade transitions are disabled when the visitor prefers reduced motion.
- The game must remain playable with keyboard only, with mouse look plus keyboard movement, and with touch controls alone.

# Replica Specification

## §1 Palette and type

The palette is a near-black stage with pale winter greens and one warm gold accent. Use only these measured colours, plus translucent versions of the same hues for glassy HUD panels:

- Stage black: #000000 — the page, the world void and the loading screen.
- Pale ink: #f0f2eb — primary HUD text, brand name and button labels.
- Sapling green: #b7d4b2 — mission stage eyebrow, secondary highlights and the centre marker tint family.
- Candle gold: #f2e4b1 — metric values, the crown platform family and the victory message text family.
- Signal orange: #ff7400 — reserved for the small animated brand mark in the top-left corner; it appears nowhere else.
- Deep pine: #273d31 — HUD button hover fill and the darkest panel greens.
- Moss border: #52685b — HUD button and panel borders at rest.

HUD panels are translucent dark green-black glass with a one-pixel moss border and a corner radius of roughly 9–12 px. There are no drop shadows on panels or buttons; separation comes from the border and the translucency alone. The only shadow in the interface is a soft dark text shadow behind the small control legend so it stays legible over bright branches.

Typography is a clean, neutral humanist sans-serif throughout — the kind of grotesque used for product interfaces, with no display face, no serif and no monospace anywhere. Weights run from regular for body text through semibold for labels to a heavy bold for the brand name, the mission stage eyebrow and the jump button. The type scale is deliberately small and instrument-like:

- Brand name: about 13 px, heavy weight, slight letter-spacing, never wrapping.
- Brand edition line under it: about 10 px, uppercase, wide letter-spacing, muted green-grey.
- Mission stage eyebrow: about 10 px, uppercase, letter-spacing around 0.16 em, sapling green, heavy weight.
- Mission goal sentence: about 13 px, regular weight, line-height near 1.45, capped at roughly 36 characters per line.
- Metric labels: about 10 px uppercase with wide tracking; metric values about 12 px bold in candle gold.
- Control legend along the bottom: about 11 px with bold key names at about 12 px.
- In-world floating labels (for example a greeting written across the far platform): about 29 px, bold, uppercase-feeling wide tracking, centred on their plane.
- Touch jump button: a bold 17 px main word over a 9 px tracked caption.

## §2 Loading screen

On first paint the visitor sees a plain black screen with a single centred line of small, widely tracked, pale text naming the game, for example "NORTHLIGHT PLAYWORKS / PINE ASCENT". It is non-interactive and sits above everything else. As soon as the engine reports ready, the loading layer fades out and is removed from hit-testing; the fade is a measured 350 ms ease on opacity with visibility flipping at the end of the same interval. If the engine fails to start, the same layer instead stays visible, switches to a warm cream text colour, and shows a short multi-line explanation with comfortable line-height and generous padding; in that failure state the scene and HUD are hidden entirely. There is no progress bar, percentage counter, spinner graphic or logo animation on the loading screen.

## §3 The 3D scene

The scene is a CSS-3D world: a full-viewport stage with a perspective of roughly 880 px, preserve-3d transform style on every container, and absolutely positioned flat planes ("cards") placed in 3D space to form the tree. Each plane is centred on its own transform origin, hides its back face, and ignores pointer events so input always reaches the input layer above it.

The pine itself is assembled from many flat faces:

- A trunk of stacked brown-toned planes rising from the spawn point.
- Dozens of green bough platforms spiralling and branching upward, each a flat coloured face the player can stand on. Bare branch faces and lit branch faces are distinct plane types; the lit variants carry the lamp emitters described below.
- A golden crown platform at the very top — the goal of the first stage — visually distinct from every green bough.
- A tree-tip marker above the crown.
- A distant far-end platform at ground level, reached in the final stage, carrying a large in-world text label plane.
- Lamp emitter planes fixed physically on the branches. They are present in both the lights-off and lights-on states but render at zero opacity until the lights are switched on, then fade in (measured 160 ms ease-in-out on opacity; see §8A).

The surrounding world is deliberately empty black. There are no stars, snow particles, mountains, houses, gifts or ground. Placeholder construction is acceptable and expected: each bough, trunk segment, lamp and platform may be a labelled coloured plane (for example a plane captioned "bough platform" in the build notes) as long as the silhouette reads as one tall conical pine with a golden crown, floating in darkness, and the climbable route is continuous from the ground to the crown.

Camera behaviour: the view is first-person-ish, following the player, with drag-to-look on mouse and touch, and an optional pointer-lock mode entered by clicking the scene, during which the cursor disappears. A tiny pale centre dot (about 4–5 px, softly ringed) marks the middle of the screen at all times. The exact camera smoothing, field of view and physics constants are not recorded; choose values that make the climb feel calm and readable rather than twitchy.

## §4 HUD top bar

A fixed top bar spans the width of the screen with fluid side padding (clamp between roughly 14 px and 32 px) and three zones:

Left — brand block. A small animated brand mark about 36 px wide sits beside two stacked lines of text: the studio/game name in heavy 13 px type, and beneath it an uppercase edition line such as "SOLSTICE EDITION · BUILD 7" in muted 10 px tracked capitals. The mark is an orange rounded square outline containing two glyph shapes that morph into each other in a continuous loop: one glyph squeezes horizontally to a sliver and fades out while the other expands from a sliver into place, then the exchange reverses. The loop period is a measured 2600 ms, ease-in-out, repeating infinitely; the two glyphs run the same period in opposite phase. The mark keeps animating even after the rest of the introductory HUD has faded away.

Right — actions. A status pill reading "Mouse: unlocked" (switching to a locked wording while pointer lock is active) and a "Reset (R)" button. Both share the HUD button style: translucent dark fill, one-pixel moss border, about 10 px radius, 12 px semibold label, comfortable padding. Hover and keyboard focus lighten the fill toward deep pine and brighten the border; pressing nudges the button down by one pixel. The status pill is informational only and does not respond to clicks. The reset button returns the player to the spawn point and zeroes the run state; pressing the R key does the same.

## §5 Mission panel

Below the top bar on the left, offset roughly 95 px from the top, sits the mission panel: a translucent dark-green glass card, at most about 420 px wide, with 13–15 px padding. It contains three stacked elements:

1. Stage eyebrow — for example "01 / CLIMB THE PINE" in sapling green tracked capitals.
2. Goal sentence — one or two lines of plain instruction, for example "Jump up the branches. Stand on the golden crown platform."
3. Metrics row — separated from the goal by a hairline top border, showing two labelled values: "HEIGHT" with a value such as "0 / 2400", and "FALLS" with a running count. Labels are muted tracked capitals; values are bold candle gold.

The panel narrates a three-stage mission, and its eyebrow and goal text swap as stages complete:

- Stage one: climb the connected green boughs and stand on the crown platform.
- Stage two: the lights switch on; descend safely and reach the far-end platform. The eyebrow announces the lights, and the lamp emitters across the tree fade in.
- Stage three: the whole tree pulses with light while a greeting is shown. The eyebrow names the pulsing stage and the goal line invites the player to watch.

Falling from a great height is "fatal" in fiction only: the player respawns partway up the tree (for example at the halfway branch), the falls counter increments, and a transient message explains what happened. The mission panel border warms to a gold tone when the mission is won. Exact stage-transition timings and the pulse period of the tree in stage three are not recorded; implement them as gentle, clearly readable beats.

## §6 Bottom bar, legend and message line

A bottom bar holds the control legend on the left and a small engine/status tag on the right. The legend is one or two short lines of 11 px muted text with bold key names, along the lines of "W A S D / ARROWS move · SPACE jump · R reset" and "Look: drag to look · click to lock mouse", presented on the same translucent panel background as the other HUD cards. The right-hand tag is a 10 px uppercase tracked status line (for example an engine-ready note) aligned right; it hides on coarse-pointer devices and on narrow screens.

A centred message line floats above the bottom area (roughly 200 px from the bottom on desktop). It is hidden by default and appears for transient announcements: respawn notices, fall explanations, stage confirmations. Its resting style is small warm-cream text on a near-opaque dark panel with a muted olive border and about 8 px radius. In the won state it grows up: larger bold text (clamping roughly 14–20 px), wider maximum width, more padding, gold border and pale gold text on a dark olive-black panel, carrying the closing greeting, for example "WARM SOLSTICE & A BRIGHT NEW YEAR" followed by a one-line wish from the fictional studio. A link inside the greeting, if present, inherits the text colour, is underlined with a small offset, and brightens to white on hover.

## §7 Touch controls and gesture tutorial

On touch-capable displays only, two extra control clusters appear; on mouse-and-keyboard devices they never render.

- Direction pad: a 3×3 grid about 152 px square anchored to the bottom-right, with arrow buttons (up, left, down, right) in the cross positions and empty corners. Buttons are translucent dark green with moss borders, about 11 px radius, and large arrow glyphs. Pressed or active buttons fill with a lighter green. The pad only exists while a touch display is detected.
- Jump button: a wide button anchored bottom-left, roughly 112–176 px wide and about 62 px tall, stacking a bold tracked "SPACE" over a small caption such as "JUMP FORWARD". It shares the HUD button styling with a slightly greener tint, a one-pixel press nudge, a visible focus outline, and a dimmed disabled state at about half opacity.

When a touch display is first detected, a one-time gesture tutorial plays over the scene: three fingerprint-style hand glyphs demonstrate swipe, then two-finger spread, then two-finger pinch, in sequence, centred on screen, non-interactive, and removed from layout when finished. The whole sequence is one measured 7400 ms linear timeline, played once, with each gesture fading in and out inside its own slice of that timeline and the finger glyphs translating along their gesture paths with a measured cubic-bezier(0.55, 0, 0.12, 1) easing on the movement keyframes. Under reduced-motion preferences the tutorial is suppressed entirely. It never blocks input and never replays within the session.

Introductory HUD fade: after about ten seconds of active gameplay, the brand text, reset button, mouse status pill and bottom bar fade out together (measured 650 ms ease on opacity, visibility flipping at the end) so the tree owns the screen; the animated brand mark, mission panel, centre dot and touch controls remain. The fade is also disabled under reduced-motion preferences.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and no duration has been invented.

| Element / event | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Brand mark glyph A | Page load, continuous | Squeezes horizontally to a sliver, fades out, returns | 2600 ms, infinite | ease-in-out | Rendered capture + stylesheet |
| Brand mark glyph B | Page load, continuous | Expands from a sliver into place, then reverses, opposite phase to glyph A | 2600 ms, infinite | ease-in-out | Rendered capture + stylesheet |
| Loading layer | Engine ready | Fades out, then visibility hidden | 350 ms | ease (visibility flips linearly at the end) | Rendered capture + stylesheet |
| Introductory HUD (brand text, reset button, mouse status, bottom bar) | About ten seconds of active gameplay | Fades out together, then visibility hidden; brand mark keeps animating | 650 ms | ease (visibility flips linearly at the end) | Rendered capture + stylesheet |
| Gesture tutorial container | Touch display first detected | Plays once, then removed from layout | 7400 ms, once | linear | Rendered capture (mobile) + stylesheet |
| Gesture tutorial: swipe / spread / pinch visibility | Within the tutorial timeline | Each gesture fades in and out inside its slice of the sequence | 7400 ms timeline, once | linear | Rendered capture (mobile) + stylesheet |
| Gesture tutorial: finger movement | Within the tutorial timeline | Finger glyphs translate along swipe, spread and pinch paths | 7400 ms timeline, once | cubic-bezier(0.55, 0, 0.12, 1) on movement keyframes | Stylesheet |
| Lamp emitter planes | Lights switched on at the crown | Fade from transparent to fully visible | 160 ms | ease-in-out | Stylesheet only; not observed in capture |
| HUD button press | Pointer down / active | Translates down 1 px | not recorded | not recorded | Stylesheet state only |
| HUD button hover / focus | Hover or keyboard focus | Fill lightens to deep pine, border brightens | not recorded | not recorded | Stylesheet state only |
| Player movement, jumping, gravity, respawn | Keyboard, mouse, touch pad | First-person climb physics | not recorded | not recorded | Script-driven; no measured timing |
| Camera look / pointer lock | Drag, or click to lock | View rotates; cursor hidden while locked | not recorded | not recorded | Script-driven; no measured timing |
| Tree light pulse (final stage) | Reaching the far-end platform | Whole tree pulses with light | not recorded | not recorded | Script-driven; no measured timing |
| Message line appearance | Falls, respawns, stage changes, victory | Panel appears / restyles for victory | not recorded | not recorded | Stylesheet state only |

Rendered capture summary: desktop produced 12 raw animation events, of which 2 were loading-screen artifacts, leaving 10 genuine events (the two looping brand glyphs, the four introductory-HUD fade transitions counted as opacity plus visibility pairs, and the loading pair excluded). Mobile produced 28 raw events, of which 9 were cancellation notices and 2 were loading artifacts, leaving 17 genuine events (the nine gesture-tutorial animations, the two brand glyphs, and the introductory-HUD fade pairs). No consent or cookie control exists on the page and none was clicked; the only controls actuated during capture were the reset button and the touch direction arrows.

## Responsive

The layout is a fixed full-viewport stage at every size; responsiveness is about HUD density, not reflow. Verified breakpoints from the stylesheet:

- At or below about 780 px wide: top bar padding tightens; the mission panel moves up and narrows (maximum about 350 px), its goal text drops to about 11 px and metrics tighten; the brand mark shrinks to about 28 px and brand text to about 11 px; the mouse status pill is hidden; the bottom bar lifts above the touch controls (about 185 px from the bottom) and its status tag is hidden; legend text drops to about 9 px; the jump button and direction pad shrink slightly and sit closer to the corners; the message line sits higher and smaller.
- At or below about 620 px wide: HUD buttons compact further, the brand edition line truncates with an ellipsis, and the jump button shortens.
- At or below about 380 px wide: the brand edition line truncates harder, action buttons stop wrapping, and the second legend panel is hidden entirely.
- Coarse-pointer devices: the right-hand status tag is hidden, and the touch pad, jump button and gesture tutorial become available; fine-pointer devices never see them.
- Safe-area insets are respected for bottom-anchored controls.

Honest limits: only the desktop (1440×900) and mobile (390×844) viewports were rendered during inspection. Intermediate widths, landscape phones, tablets and very large displays were not rendered; their behaviour is described from stylesheet breakpoints only and is not verified. The 3D climb itself was not played to completion during inspection, so stage-two and stage-three presentation is described from the page's own text and state styles rather than from a completed run.

## What does not exist

- No scrolling page, article, gallery, shop, pricing, blog or footer.
- No navigation menu, hamburger, search, account, login or settings screen.
- No cookie or consent banner of any kind.
- No sky, terrain, snow, stars, buildings or any scenery beyond the pine, its crown and the far-end platform.
- No character avatar, enemy, collectible counter, timer, lives system or leaderboard.
- No background music toggle, volume control or sound settings in the interface.
- No social links, share buttons, newsletter form or contact form.
- No pause menu; reset is the only run control besides movement.
- No progress bar or percentage on the loading screen.

## Build

Build a single self-contained page. Structure it as: a loading layer; a 3D stage (perspective container, world container, level container holding generated plane elements); a full-screen input layer above the stage that captures drag, click-to-lock and keyboard focus; a HUD layer above that containing the top bar, mission panel, centre dot, message line, bottom bar, touch pad and jump button; and the gesture tutorial overlay, present only when a touch display is detected.

Generate the pine procedurally in script: trunk planes, a continuous spiral of green bough platforms from ground to crown, lamp emitter planes attached to selected boughs, the golden crown platform, a tip marker, and the far-end platform with its in-world label plane. Keep the world background pure black and the stage containers transparent so distant planes are never occluded by container backgrounds. Implement simple player physics — position, velocity, gravity, platform landing, fall detection with respawn partway up, height and falls metrics — plus the three-stage mission state machine that swaps the mission panel text, fades the lamps in, pulses the tree and shows the greeting. Wire keyboard (WASD and arrows, space to jump, R to reset), drag look, pointer lock with its status pill, and the touch pad and jump button. Apply the measured timings from §8A exactly: 2600 ms brand loop, 350 ms loading fade, 650 ms introductory HUD fade after about ten seconds of play, 7400 ms one-shot gesture tutorial, 160 ms lamp fade. Honour reduced-motion preferences for the tutorial and HUD fades. Use placeholder labelled planes for all geometry; do not load external assets of any kind. A fictional contact line such as hello@northlight-playworks.example may appear in the greeting if needed, and no other address.

## Verify

- Load the page: black loading line appears, then fades out in about 350 ms, revealing the pine in a black void with the full HUD.
- Brand mark glyphs morph into each other continuously on a 2600 ms loop; the mark is the only orange element on screen.
- Mission panel shows stage one, a goal sentence, HEIGHT and FALLS metrics with gold values.
- Climb with WASD/arrows and space; drag to look; click to lock the mouse and confirm the status pill updates and the cursor hides; press R and the reset button and confirm the player returns to spawn.
- Fall from height: falls counter increments, a message explains the respawn, and play continues partway up.
- Reach the crown: lamps fade in over about 160 ms, mission text advances to the descend stage.
- Reach the far-end platform: the tree pulses, the message panel adopts its gold victory styling, and the greeting shows.
- After about ten seconds of play the brand text, reset button, mouse pill and bottom bar fade out over 650 ms while the brand mark, mission panel and centre dot remain.
- On a touch viewport (390×844): the gesture tutorial plays once over 7400 ms and disappears, the direction pad and jump button appear and move/jump the player, the mouse pill and status tag are hidden, and the mission panel fits without overlapping the top bar.
- At 1440×900 and 390×844 there is no page scroll, no horizontal overflow, and no element overlaps the centre dot.
- With reduced-motion enabled, the gesture tutorial does not play and HUD fades are instant.
- Confirm there is no cookie banner, no external asset request, and no non-fictional name, address or link anywhere in the build.

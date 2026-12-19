---
title: The Skylark
sourceUrl: https://aviator.yakudoo.games/
siteType: Games & Sports
author: tole
tags: game, 3d-scene, flying, menu, leaderboard
---

# The Skylark

## Role

You are a front-end developer building the full-screen menu scene for The Skylark, a fictional cartoon flying game by the fictional studio Bumble and Brine. The whole experience is one fixed, full-viewport sky scene with no scrollable page and no second page: a bright sky-blue world, a small three-by-three dot-grid menu button in the top-left corner, a speaker button in the top-right corner, the huge white title "THE" over "SKYLARK" in very bold tall capitals at the centre, a cartoon green-and-orange propeller plane with a clear bubble canopy flying across the title, a pale blimp on the right carrying the studio name "Bumble and Brine", and bright-blue sea and land along the bottom. Below the title sit two mode buttons, "FLY EASY" and "POP'EM ALL", side by side inside one thin outlined box joined by thin horizontal lines. Opening the menu reveals a dark translucent panel down the left-hand side with the heading "Menu" and the items "LEADERBOARD", "HOW TO PLAY", "SHOP", "SETTINGS", and "SOUND ON". A leaderboard board, a brief loading state, and an in-game heads-up display state complete the set of screens described here. Add nothing beyond this: no marketing hero copy, feature grid, screenshot gallery, pricing, download badges, newsletter form, or footer.

## Goal

One self-contained build that feels like opening a cheerful arcade flying game: the sky fills the frame edge to edge, the title is big enough to read as scenery rather than a heading, the little plane crosses in front of the letters, and the two mode buttons are the only obvious way forward. The scene may be a real-time 3D scene or, if that is out of scope, a carefully composed layered illustration panel with the same sky, sea, plane, blimp, and title balance, but the entrance, menu, button, board, and heads-up display timings must follow the motion table either way. Every rendered element is either real text and controls or a labelled placeholder box; load nothing external, embed no video, and play no audio. Whether the two modes start genuinely different gameplay was not verified, so this prompt specifies the menu scene and its surrounding states, not invented flight mechanics, enemies, scoring rules, or levels.

## Rules

- Use only the fictional game title, studio name, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, and placeholder fills. Other hues needed for the canopy, blimp shading, and sea sparkle are described in words and mixed from those seven colours only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a duration for the plane's bob and drift or for the fly-away-and-return camera move on reload.
- The hover streaks and letter-wind effects on the mode buttons are measured stylesheet values only; they did not appear in rendered capture and no obvious visible hover change was seen in stills, so implement them subtly if at all and never let them change the buttons' size, colour, or layout.
- Respect reduced-motion preferences: when reduced motion is requested, skip the loading fade, show the settled scene at once, keep the plane still, stop the energy-gauge wave and the rotate hint loop, and let the menu, board, and heads-up display appear as plain state changes.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is crew@bumble-and-brine.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: cartoon propeller plane with a clear bubble canopy crossing the title".
- No banner, popup, newsletter prompt, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Sky blue #8fd3ff: the bright upper sky and the lightest air around the title.
- Sea blue #2f6db0: the bright-blue sea and land mass along the bottom of the scene, and the deeper blue accents.
- Night navy #0b2150: the dark translucent menu panel, the deepest sky shading, and dark text on pale surfaces.
- Signal orange #e8450e: the plane's orange panels and the warmest accents; never a background field.
- Sage green #bcc99c: the plane's olive-green bodywork, softened toward a pale sage, and quiet green details.
- Warm cream #edeadf: the blimp's pale body, leaderboard board surface, and warm off-white panels.
- Title white #fff: the huge title, button outlines and labels, menu text, and the corner icons.

The bubble canopy is a clear pale blue described in words, the blimp's shading a pale grey-blue described in words, and secondary text a muted blue-grey described in words; mix all of these from the seven measured colours rather than introducing new values. The sky should read bright and cheerful, deepening toward the sea blue and night navy only at the edges and behind the menu panel, never as a moody gradient.

Typography by character only, never by name. The title is a very bold, tall, plain grotesque sans in capitals, set so large that "SKYLARK" spans most of the viewport width and "THE" sits above it at a smaller but still poster-like size, with tight leading so the two lines read as one stacked sign. Buttons, menu items, leaderboard rows, and heads-up display labels use a smaller bold sans in capitals with comfortable letter spacing; the menu heading "Menu" is the one mixed-case word, set large and bold. Numbers in the heads-up display are bold, tabular-feeling figures, noticeably larger than their labels. Corners are mostly square or only gently rounded on the outlined mode box and the leaderboard board; the dot-grid menu button is nine small round white dots in three rows of three, and the speaker button is a plain white speaker glyph. There are no decorative serifs, scripts, or outlined display letters anywhere.

## Loading state

On first load a loading screen covers the scene and then fades away to reveal the settled menu scene: the loading layer's opacity eases out at the measured 700 ms timing, and this fade was confirmed in rendered capture on the small viewport. A start slot inside it fades at 200 ms, and its start button eases opacity at 200 ms, letter spacing at 250 ms, and transform at 150 ms, all measured stylesheet values. No loading copy, percentage counter, spinner, or progress bar was recorded, so do not invent any: the loading state is a plain sky-toned layer that leaves, or, under reduced motion or with scripting disabled, is absent entirely and the settled scene shows directly. Immediately after a reload the camera and plane can appear to fly away and return, with the title and buttons briefly absent and only sky, sea, and a distant plane visible for a few seconds before the menu scene reappears; that move has no recorded duration or easing, so never invent one — either tie it to real scene readiness or present the settled scene directly.

## Full-screen sky scene

The scene fills the first viewport exactly and the page does not scroll. Bright sky blue fills the upper two-thirds; bright-blue sea and land form a low band along the bottom, built as a labelled panel reading "Placeholder: bright-blue sea and land along the bottom of the scene" if it is not a true 3D world. The title sits centred, slightly above the vertical middle: "THE" in huge white bold tall capitals, and below it "SKYLARK" larger still, spanning most of the width. The cartoon propeller plane flies across the title, overlapping the letters: olive-green and orange bodywork, a clear bubble canopy, a visible propeller, and a slight cheerful tilt. If it is not a real model, label it "Placeholder: cartoon green-and-orange propeller plane with a clear bubble canopy flying across the title" and keep it in front of the type, never behind it. On the right, a pale blimp floats at title height carrying the words "Bumble and Brine" in dark lettering on its cream body; label it "Placeholder: pale blimp carrying the studio name" if it is a panel. The plane bobs and drifts gently and continuously in front of the title, looping slowly at a few seconds per bob by visual estimate; no duration, easing, or path was recorded for it, so drive it as a gentle continuous drift without claiming a measured period, and keep the plane still under reduced motion.

In the top-left corner sits the menu button: nine small white dots in a three-by-three grid, comfortably tappable, with an accessible label such as "Open menu". In the top-right corner sits a white speaker button with an accessible label such as "Sound"; whether any sound actually plays was not verified, so this build plays no audio and the button is a labelled control that may toggle its own pressed state and the menu's "SOUND ON" wording, nothing more. Both corner buttons fade at the measured timings in the motion table when the scene state changes: the menu button's opacity eases at 300 ms and its visibility flips after a 300 ms delay, both confirmed in rendered capture, and its icon eases opacity at 200 ms and rotation at 300 ms by measured stylesheet values. A small tip label near the corner controls eases its position at 200 ms, confirmed in rendered capture; its exact wording was not recorded, so keep it to a short plain hint such as "Menu" or omit the text and keep the element as a labelled hint.

## Mode buttons

Below the title, centred, the two mode buttons sit side by side inside one thin white outlined box, joined to the box and to each other by thin horizontal white lines extending outward like rules on a sign. The left button reads "FLY EASY" and the right button reads "POP'EM ALL", in bold white capitals on the sky, with generous padding so each is an easy tap target. The pair fades in with the scene: each button's opacity eases at 200 ms, confirmed repeatedly in rendered capture on both viewports as the scene settled and as states changed. The button label eases its left margin at 250 ms by measured stylesheet value. On hover, measured stylesheet rules describe thin streaks running inside the button at roughly 800 ms to 1400 ms per streak, letters swaying in a wind effect at 1000 ms per letter with a per-letter negative delay, and a letter wave at 1000 ms with its own per-letter stagger; none of these started in rendered capture and no obvious visible hover change — no colour, size, or underline change — was seen in stills, so treat them as subtle texture at most, keep the resting appearance dominant, and provide a clear focus outline for keyboard users instead. Activating a mode was not verified to start distinct gameplay; in this build a mode button may move to the heads-up display state described below as a labelled placeholder game state, or remain a plain pressed control, but it must not invent flight mechanics, enemies, or scoring. On narrow screens the two buttons stay side by side, shrinking their labels rather than stacking, as rendered capture at 390 px wide showed both buttons on one row below the title.

## Menu overlay

Activating the dot-grid button opens a dark translucent panel down the left-hand side, over the scene, in night navy at partial opacity so the sky still breathes through it. At the top of the panel, the heading "Menu" in large bold white mixed case; below it, stacked with generous vertical rhythm, the items "LEADERBOARD", "HOW TO PLAY", "SHOP", "SETTINGS", and "SOUND ON" in bold white capitals. The panel and its links arrive with measured motion: the links container fades at 300 ms after a 100 ms delay, each link slides into place at 450 ms with a stagger of 100 ms plus 40 ms per item and eases its colour at 200 ms, and the panel itself fades at 200 ms. In the closed state the links settle back with a near-instant 10 ms slide after a 280 ms delay, and rendered capture confirmed exactly that closed-state timing, together with the whole links container sliding at 280 ms with a standard ease, on both viewports; the open-state stagger is a measured stylesheet value that capture did not confirm, because the capture's click pass reached the mode buttons before the menu. The menu must be closable from the same dot-grid button, by Escape, and by choosing an item; it traps focus while open and returns focus to the menu button on close. "LEADERBOARD" leads to the board below; the other items are labelled controls whose deeper screens were not recorded, so they may show a simple labelled placeholder panel or remain plain controls — do not invent shop goods, prices, settings rows, or how-to-play instructions beyond a short plain placeholder line. On narrow screens the panel still hugs the left side and the items keep their order and spacing, as rendered capture at 390 px wide showed the links stacked down the left; exact panel width at small sizes was not recorded.

## Leaderboard board

Choosing "LEADERBOARD" brings up a board over the scene: a warm cream panel with dark navy text, gently rounded, centred or anchored clear of the menu panel. The board scales and fades in at 450 ms each, and its rows fade in at 250 ms each with a 40 ms per-row stagger, easing in on entry and out in the settled rows state after an optional board delay; these are measured stylesheet values, and the board's exact content and placement were not pinned down in observation. No pilot names or scores were observed, so the rows are clearly fictional placeholder rows in the same spirit — for example "1 — Pippa Larkspur — 12,480", "2 — Bram Tiller — 11,905", and "3 — June Okafor — 10,260" — labelled as placeholder standings, with rank, name, and score in bold capitals and tabular figures. Keep the board to a short list of such rows with a plain heading such as "LEADERBOARD" and a close control; no avatars, badges, seasons, or search field. Under reduced motion the board and rows appear at once with no stagger.

## In-game heads-up display state

After a mode starts, a heads-up display state exists over the scene; it was glimpsed only briefly after the reload transition, so this build presents it as a labelled state rather than a playable game. Its recorded elements are a score figure "0" with the label "DISTANCE", a level figure "01" with the label "LEVEL", and small "Pause" and "Sound" controls, in bold white type at the scene's edges, clear of the title area. A soft veil behind the display fades at 700 ms after a 150 ms delay, or 300 ms in the menu phase; display buttons fade at 200 ms and their icons scale at 120 ms with a soft overshoot-free ease. The statistics block and an energy gauge slide and fade in at 450 ms with a strong ease-in curve while their filter eases at 250 ms, then settle in the entered state at 700 ms after a 150 ms delay with a slight overshoot. The energy gauge carries a continuously travelling wave at 1800 ms linear, confirmed running in rendered capture on both viewports from load onward, and its colour stops ease at 250 ms. A verdict element, if shown at the end of a run, enters at 500 ms after a 1200 ms delay, and individual statistics enter at 300 ms with rank colours easing at 200 ms; the verdict's wording was not recorded, so use a short fictional line such as "Nice flying" or omit it. On a narrow portrait viewport a rotate hint appears: a small device outline turning in a 3000 ms loop with a smooth in-out curve, confirmed in rendered capture only on the small viewport and never on the desktop one; its wording was not recorded, so pair it with a short plain line such as "Turn your device sideways" or keep it as a labelled icon. None of this state invents gameplay: no enemies, collectibles, damage, or scoring rules are specified, and the plane's flight itself remains a labelled placeholder scene.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. Rendered capture recorded 18 started animations on the desktop viewport and 15 on the small viewport. It confirmed the loading fade, the closed-state menu timings, the corner-button and mode-button fades, the energy-gauge wave, and, on the small viewport only, the rotate hint. It did not confirm the mode-button hover streaks or letter effects, the menu open-state stagger, or the leaderboard board, which remain measured stylesheet values; and it recorded no timed animation for the plane or camera, which move inside the rendered scene rather than as page animations.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Loading screen | Loading layer fades away to reveal the settled scene | 700 ms | ease-out |
| Page load | Loading start slot | Start slot fades | 200 ms | ease-out |
| Page load | Loading start button | Opacity, letter spacing, and transform ease | 200 ms opacity, 250 ms letter-spacing, 150 ms transform | ease-out, ease-out, not recorded |
| Page load | Links container | Whole menu links container slides as the scene settles | 280 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Menu links, closed state | Each link and its anchor settles back, delay 280 ms | 10 ms | linear |
| Page load | Tip label | Hint label eases its position | 200 ms | ease-out |
| Page load | Energy gauge | Gauge slides and fades in, filter easing alongside | 450 ms slide and fade, 250 ms filter | cubic-bezier(0.55, 0, 0.9, 0.4), ease-in |
| Auto | Energy gauge wave | Wave travels continuously inside the gauge | 1800 ms loop | linear |
| Auto | Rotate hint device | Device outline turns in a loop, small portrait viewport only | 3000 ms loop | cubic-bezier(0.65, 0, 0.35, 1) |
| Auto | Plane | Plane bobs and drifts gently and continuously in front of the title, a few seconds per bob by visual estimate | not recorded | not recorded |
| Reload | Scene camera | Camera and plane appear to fly away and return, title and buttons briefly absent | not recorded | not recorded |
| State change | Mode buttons | Each mode button fades as the scene state changes | 200 ms | ease-out |
| State change | Menu button | Menu button fades; visibility flips after a 300 ms delay | 300 ms fade, 0 ms visibility | ease-out, linear |
| Menu open | Menu links container | Links fade in, delay 100 ms | 300 ms | ease-out |
| Menu open | Menu links | Each link slides in, delay 100 ms plus 40 ms per item; colour eases | 450 ms slide, 200 ms colour | cubic-bezier(0.2, 0.9, 0.3, 1), not recorded |
| Menu close | Menu links | Each link settles back, delay 280 ms; colour eases | 10 ms slide, 200 ms colour | linear, not recorded |
| Menu toggle | Menu button icon | Icon fades and rotates | 200 ms opacity, 300 ms rotate | not recorded, cubic-bezier(0.2, 0.9, 0.3, 1) |
| State change | Screen panel | Panel fades | 200 ms | ease-out |
| Hover | Mode button label | Label margin eases | 250 ms | ease-out |
| Hover | Mode button streaks | Thin streaks run inside the button, negative delays from 0 ms to -900 ms; not confirmed in rendered capture | 800 ms to 1400 ms per streak, looping | linear |
| Hover | Mode button letters | Letters sway in a wind effect, per-letter delay of -53 ms times index; not confirmed in rendered capture | 1000 ms per letter, looping | linear |
| Hover | Mode button letters | Letters rise and fall in a wave, per-letter delay of -80 ms times index; not confirmed in rendered capture | 1000 ms, looping | ease-in-out |
| Hover | Mode buttons, visible change | No obvious visible colour, size, or underline change seen in stills | not recorded | not recorded |
| Board open | Leaderboard board | Board scales and fades in | 450 ms scale, 450 ms opacity | not recorded |
| Board open | Leaderboard rows | Rows fade in, delay 40 ms per row | 250 ms | ease-in |
| Board settled | Leaderboard rows | Rows fade to settled state, board delay plus 40 ms per row | 250 ms | ease-out |
| Game start | Heads-up display veil | Veil fades in after a 150 ms delay; 300 ms in the menu phase | 700 ms | ease-out |
| Game start | Heads-up display buttons | Buttons fade; icons scale | 200 ms fade, 120 ms icon scale | not recorded, cubic-bezier(0.25, 1, 0.5, 1) |
| Game start | Statistics and energy gauge | Slide and fade in; filter eases alongside | 450 ms slide and fade, 250 ms filter | cubic-bezier(0.55, 0, 0.9, 0.4), ease-in |
| Game start | Statistics and energy gauge, entered | Settle into place after a 150 ms delay with a slight overshoot | 700 ms | cubic-bezier(0.2, 0.9, 0.3, 1.15) |
| Run end | Verdict element | Verdict enters after a 1200 ms delay | 500 ms | ease-out |
| Run end | Statistic entries | Each statistic enters; rank colour eases | 300 ms entry, 200 ms colour | ease-out, not recorded |
| State change | Energy gauge colours | Gauge colour stops and crest ease | 250 ms | not recorded |
| Any | Sound | Whether any sound plays was not verified; this build is silent | not recorded | not recorded |

## Responsive

The scene was rendered and measured at a desktop viewport of 1440 by 900 and at a small viewport of 390 by 844, and rendered capture completed on both, so the small-screen shape is partly known: at 390 px wide the two mode buttons remain side by side on one row below the title, the menu links stack down the left side, the corner buttons stay in their corners, and the rotate hint loop runs, while on desktop it never appears. The page does not scroll at either size; the scene always fills the viewport. Exact small-screen title size, panel width, and board placement were not recorded, so make conservative choices that preserve the hierarchy: the title scaling down to fit the width without clipping "SKYLARK", the plane still crossing the letters, the blimp smaller or tucked toward the right edge without covering the speaker button, the sea band still along the bottom, and every button comfortably tappable. Hover-only effects — streaks, letter wind, and letter wave — must degrade to plain tap and focus states on touch screens. Avoid horizontal scrolling at 390 px wide and do not claim pixel-level small-screen fidelity beyond the behaviours named here.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, or chat widget anywhere.
- No scrollable page, footer, marketing copy, feature grid, screenshot gallery, pricing, or download badges.
- No invented gameplay: no enemies, collectibles, damage model, scoring rules, or level designs beyond the labelled heads-up display state.
- No shop goods, prices, settings rows, or how-to-play instructions beyond short labelled placeholders; those screens were not recorded.
- No real pilot names or scores on the leaderboard; only the fictional placeholder rows.
- No loading percentage, spinner, or progress bar; the loading state is a plain fading layer.
- No invented duration for the plane's bob and drift or for the fly-away-and-return camera move.
- No audio of any kind; the speaker button and "SOUND ON" item are labelled controls only.
- No real photography, logos, video, or external media; labelled placeholders only.
- No additional modes, menu items, or screens beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a main full-viewport scene region, the title as the page heading, the mode buttons and corner buttons as real buttons, the menu as a navigation panel, the leaderboard as a dialog-like board, and the heads-up display as a clearly separated state region. Custom properties for the seven measured colours, fluid clamp sizing for the stacked title so "SKYLARK" fits any width, and transform and opacity for all animation. The sky, sea, plane, and blimp may be a real-time 3D scene or layered labelled panels with the same balance; either way the title, buttons, and menu items are real text above the scene. The menu and board trap focus while open, close on Escape and on their close controls, and return focus to the controls that opened them. The rotate hint appears only on narrow portrait viewports. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page works with scripting disabled as the settled scene with title, plane and blimp placeholders, mode buttons, and the menu items presented as a plain list.

## Verify

Check the finished page against this prompt: one fixed full-viewport sky scene with no scrolling; sky blue above and bright-blue sea and land along the bottom; huge white "THE" over "SKYLARK" in very bold tall capitals; cartoon green-and-orange propeller plane with a clear bubble canopy crossing the title; pale blimp on the right reading "Bumble and Brine"; nine-dot menu button top-left and speaker button top-right; "FLY EASY" and "POP'EM ALL" side by side in one thin outlined box joined by thin horizontal lines; loading layer fading at 700 ms with no counter or spinner; mode buttons fading at 200 ms and the menu button at 300 ms with its delayed visibility flip; menu panel down the left with "Menu", "LEADERBOARD", "HOW TO PLAY", "SHOP", "SETTINGS", and "SOUND ON", links sliding in at 450 ms with the 40 ms stagger and settling back at 10 ms after 280 ms; leaderboard board scaling and fading at 450 ms with rows staggering at 250 ms and 40 ms; heads-up display state with "0" and "DISTANCE", "01" and "LEVEL", "Pause" and "Sound", veil at 700 ms, statistics settling at 700 ms, and the energy-gauge wave looping at 1800 ms; rotate hint looping at 3000 ms on the narrow portrait viewport only; plane bobbing and camera move with no invented timings; hover streaks and letter effects subtle at most and absent on touch; only the seven measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode showing the settled scene with a still plane and no loops; and a 390 px layout with both mode buttons on one row, no horizontal scrolling, and no claim of unverified small-screen detail.

---
title: Void Ronin — Crimson Orbit
sourceUrl: https://www.darkstarfury.com/
siteType: Film & Entertainment
author: tole
tags: game, retro-electronic, canvas, arcade, immersive
---

# Void Ronin — Crimson Orbit

## Role

You are a front-end developer and interaction designer building a complete, playable-in-spirit browser game shell: a full-viewport, canvas-led arcade experience wrapped in a dense, instrument-panel interface. You think in screens and states rather than pages — loader, warning gate, intro film, main menu, scrollable dossier, leaderboard, pilot profile, mission briefing, heads-up display, pause menu, results, and end credits — all living inside one fixed viewport with a WebGL-style starfield canvas behind everything. You are comfortable with custom cursors, octagonal clipped panels, hairline borders, tiny uppercase telemetry labels, and scripted timeline animation.

## Goal

Recreate the structure, layout, visual system, and motion character of the reference experience as a fictional original: "Void Ronin — Crimson Orbit", an indie retro-electronic space-duelling game about a lone orbital swordsman and his crimson interceptor defending a besieged home world. The deliverable is a single-page application that opens on a loading screen with a huge angular wordmark and a percentage counter, passes through a photosensitivity warning with an "enter" gate, plays (or skips) a short intro film, lands on a main menu with start / about / highscores choices over a living starfield, and from there reaches every secondary screen: a long scrolling about dossier, a ten-row leaderboard, a pilot-profile setup, a mission briefing, the in-game HUD, a pause menu with sound and station controls, mission statistics, a game-over countdown, and final credits. Every name, person, station, weapon, spirit, score, and line of copy in your build is invented for this fictional game. Media is represented by clearly labelled placeholder boxes, never by copied artwork.

## Rules

- One viewport, no document scroll on the main screens. The only scrolling surface is the about dossier panel, which scrolls internally. The page itself never scrolls; the canvas fills the window behind every screen.
- Fictionalise everything: game title, pilot, ship, creator, radio stations, weapons, spirits, leaderboard aliases, and contact details are invented. Contact uses a `.example` address such as `crew@void-ronin.example`; links point to `.example` destinations only.
- No consent or cookie banner of any kind is built. The only gate is the in-fiction photosensitivity warning with its enter button.
- All artwork, video, portraits, icons, and ship imagery are labelled placeholder boxes (for example `[Placeholder: intro film frame]`, `[Placeholder: pilot portrait]`). Draw the starfield and simple geometry with canvas or CSS; do not hotlink external media.
- Colour comes only from the measured palette in §1. Do not introduce additional hues; translucency is achieved with opacity on those colours.
- Type is described by character, not by proprietary name: a wide, squared, geometric techno sans for display and labels, and a plain monospace for telemetry numerals.
- Motion timings come from §8A only. Where §8A says "not recorded", choose a tasteful value in the same family and do not present it as measured.
- Keyboard and touch controls described in the dossier must match the controls the HUD actually accepts: arrow keys / WASD to move, spacebar to fire, escape for the menu, and on touch devices a left thumb joystick, a right fire button, and a logo button for the menu.
- Respect the warning gate: nothing with intense flashing plays before the visitor presses enter, and a reduced-motion preference calms the equalizer bars, glow pulse, and cursor rotation.

# Replica Specification

## §1 Palette and type

Measured palette (homepage and its own stylesheet only; at most these seven values anywhere in the build):

- Void black `#000000` — page background, panel fills at reduced opacity, the canvas base.
- Signal red `#ff3838` — the dominant accent: wordmark strokes, button borders and fills, warning iconography, enemy-side markers, radial glows behind panels.
- Mint signal `#43ffc0` — the friendly accent: HUD life and shield readouts, pulsing glow, active states, friendly markers.
- Deep mint `#25ab6f` — secondary friendly tone: dimmed HUD segments, inactive-but-armed states, gradient stops under the mint.
- Oxblood red `#dc3535` — pressed and danger states, damage flashes, the darker stop in red gradients.
- Pale grey `#e0e0e0` — body copy on black where pure white would glare.
- White `#ffffff` — primary headings, button labels, numerals at full emphasis.

Panels are black at roughly 30–75% opacity over the canvas, edged with 1px hairlines in red or mint, frequently clipped into octagons by cutting the corners. Radial gradients bloom from transparent black into signal red behind hero panels. Glow is drop-shadow in mint or red, never a soft neutral shadow.

Type character: a squared, wide-tracked, geometric sans with squared-off curves and a distinctly technical, cockpit-label feel, used in weights from regular to extra-bold, almost always uppercase with generous letter-spacing for labels and buttons. Display sizes are fluid: menu and section headlines scale with viewport width, body copy sits around 1.2–1.6em relative units, and micro-labels drop to about 0.6em. Numerals in telemetry, timers, percentages, and scores use tabular figures; a monospace stack appears for raw system readouts. Small vertical stacks of Japanese-style glyphs (invented combinations, rendered as decorative text) sit beside section titles and HUD labels as a graphic motif — treat them as ornament, not as translatable copy.

Buttons share one construction: an octagonal outline frame, a translucent fill that floods on hover, a small triangular marker at the left edge that nudges sideways, and an animated dashed stroke that travels around the border. Labels are lowercase in the fiction ("enter", "skip", "start", "about", "highscores", "ready", "launch", "resume", "quit", "restart", "continue", "select") even though the typeface renders them with a technical uppercase flavour via letter-spacing and weight.

## Global frame and canvas

A fixed full-window canvas renders the living background: a slow starfield, drifting nebula washes in red and mint at very low opacity, and the player's ship silhouette idling near the lower third on menu screens. A second small canvas in a corner hosts the radio visualiser. A custom cursor replaces the pointer on fine-pointer devices: a small ring with an inner rotating dashed circle and a centre dot, tinted mint, expanding slightly over interactive elements. Corner brackets and hairline rules frame the viewport like a cockpit canopy. A persistent micro-telemetry strip can appear along an edge showing invented readouts — display mode, frame rate, date, time, build string, log counter, system value — in 0.6em uppercase mono-spaced labels, plus a copyright line for the fictional creator and the fictional radio collective.

## Loader screen

First paint is the loader. Centre stage: an enormous angular wordmark built from sharp diagonal cuts, drawn as vector paths or a labelled placeholder `[Placeholder: angular game wordmark]`, flanked by small glyph stacks. Beneath it, the word "loading" twice in small labels (left and right), a three-digit percentage counter ("000" climbing to "100") with a "%" sign, and a thin progress bar whose fill is signal red with a small ship-shaped marker riding its leading edge. A short invented tagline sits under the bar. A second, near-identical level loader variant exists for stage transitions: same wordmark treatment smaller, a stage title above the counter, and its own percentage and bar. The loader fades and scales away when loading completes; its exact exit timing is not recorded, so keep it in the 500–1000ms family from §8A.

## Photosensitivity warning gate

After loading, a centred octagonal panel over the dimmed canvas carries a warning icon placeholder, a short paragraph warning that the experience contains intense visual stimuli that may affect photosensitive visitors and advising discretion, and a single "enter" button in the standard octagonal style. Nothing animates aggressively behind it. Pressing enter is the visitor's explicit opt-in to sound and flashing content; before that press the experience is silent and still apart from gentle equalizer motion. This gate is part of the fiction and must not be restyled as a legal or consent banner.

## Intro film screen

Entering starts a short intro film: a full-bleed placeholder frame `[Placeholder: intro film — interceptor launch sequence]` with a timeline rail along the bottom showing elapsed and total time in "00.00 | 32.00" format, tick markers along the rail, a progress fill with a marker icon, and a "skip" button at the right edge. Small audio-reactive bars (twenty thin vertical bars) dance near a corner readout showing invented frequency, bandwidth, and latency figures. Skipping or finishing the film crossfades into the main menu; the film never autoplays with sound before the enter gate.

## Main menu screen

The menu is the home state. The wordmark returns at large scale in the upper area, glyph ornaments at its sides. Below or beside it, three stacked octagonal buttons: "start", "about", "highscores". Around the edges, the micro-telemetry strip runs: display and frame-rate readouts top-left, date and time, a build string such as "build: crimson-04", version "vers: 02.11.07", a log counter, a system value, and the copyright line naming the fictional creator "Mara Voss" and the fictional radio collective "Emberwave Radio". The ship idles over the starfield; equalizer bars in the corner keep time with the (placeholder) soundtrack. Hovering a menu button floods its fill, brightens its label from grey to white, starts the travelling dashed border stroke, and nudges its triangular marker. Choosing "about" or "highscores" slides the corresponding panel in over the menu; choosing "start" moves to profile setup or straight to briefing for a returning pilot.

## About dossier (scrolling panel)

A large octagonal panel, internally scrollable, with a close button (standard frame, × glyph) at its top corner and a vertical nav rail of three chapter markers. The dossier has four chapters:

1. **The Oath** — chapter title with glyph stack, the game title as headline, and two or three paragraphs of invented story: a distant future, a home world facing annihilation by machine invaders, a lone orbital swordsman named Ren Kaito and his interceptor, guided by a retro-electronic radio spirit. A "scroll down" cue with animated chevrons sits at the chapter foot.
2. **Way of the Blade** — how to play. Keyboard controls explained in copy: arrow keys or WASD to manoeuvre, spacebar to fire, escape for the menu, each key named in highlighted inline chips. Touch controls explained alongside: hold and move a thumb on the left on-screen joystick, tap the logo icon for the menu, tap or hold the right button to fire. Placeholder diagrams `[Placeholder: keyboard control diagram]` and `[Placeholder: touch joystick diagram]` accompany each half.
3. **Blades and Spirits** — the power-up catalogue in two groups of three. Blades: a swift single bolt for precise long-range shots; a twin-bolt assault, fast and heavy; a short-range lance beam with high damage. Spirits: one restoring hull integrity, one granting a temporary barrier, one granting an extra life. Each entry pairs a glyph stack and invented name with a one-line description and a placeholder icon tile.
4. **Credits and contact** — invented credits: created and produced by Mara Voss; soundtrack provided by Emberwave Radio, an independent retro-electronic station; thanks to invented contributors for logo design, 3D insight, and sound effects, each name linking to a `.example` address. A contact block with `crew@void-ronin.example` and the copyright line closes the panel.

Chapter titles use the wide techno sans at fluid display size; body copy is pale grey at comfortable measure; highlighted phrases flip to white or mint. The nav rail markers fill as their chapter reaches the top of the scrollport.

## Highscores panel

An octagonal panel headed "Highscores" with the motto "No nerve, no glory" and a line explaining that finishing the game submits a score automatically. Below, a ten-row table with columns rank, alias, callsign, and score. Rows alternate hairline separators; rank numerals are tabular; each callsign cell holds a small placeholder emblem `[Placeholder: callsign emblem]`; aliases and scores are invented (for example "VESPER-9", "LOWORBIT", "KITE-77" with six-figure scores). The top three rows tint toward mint, the rest stay grey-white. A close button returns to the menu. Empty rows, if any, show dashes rather than invented names.

## Pilot profile setup

Reached from "start" for a new pilot. Headed "Profile" with the subline "Craft your aura". Fields: an alias input with a character counter ("07 / 10") and helper text explaining the alias represents the pilot on the leaderboard; a callsign picker shown as a row of selectable emblem placeholders; and a station selector listing three invented stations — Emberwave FM, Darksynth analogue "Cinder FM", and horror-leaning "Static FM" — each with a "select" button, the chosen one marked active in mint. A "ready" button confirms and advances to briefing. Validation is gentle: an empty alias shakes the field label (timing not recorded) and blocks progress.

## Mission briefing screen

A split panel: left, an operator portrait placeholder `[Placeholder: operator portrait]` with animated audio bars beneath it and the operator's invented name; right, the pilot portrait placeholder with its own bars. Between or below them, three numbered blocks with glyph numerals: Protocol, Objectives, Instructions, each with two or three short invented lines. A mission timer readout "00.00 | 00.00" and a "launch" button anchor the bottom. Launching fades the briefing out and brings the HUD up over the canvas as the first wave approaches.

## In-game HUD and gameplay surface

The canvas becomes the playfield: the interceptor near the bottom, enemy formations descending, bolt fire, particle bursts in red and mint. The HUD frames it with instrument clusters: hull ("hp") segmented bar with glyph label, shield segmented bar, lives counter with glyph label, wave indicator, coordinate readout, and a mission clock "00 : 00 : 00" with glyph label. Life segments are octagonal cells whose borders, glow, and inner fill transition when they activate or drain (see §8A). A circular menu button with a pulsing mint glow ring sits in a corner. Centre-screen announcements appear in large techno type: "Get ready", "Wave incoming", "Wave cleared", "Stage cleared", each blinking in and out. On touch devices the left joystick zone and right fire button overlay the lower corners, translucent until touched.

## Pause menu

Escape or the HUD menu button opens an octagonal pause panel headed "Menu": sound toggles for effects and music, each an off/on pair of small buttons with the active state in mint; the station selector repeated with its three invented stations and select buttons; and "quit" and "resume" buttons. The game world dims and freezes behind it. Resuming returns to play; quitting returns to the main menu after a fade.

## Statistics, game over, and credits

After a mission, a statistics panel lists mission score, mission duration, shots fired, enemies struck, enemies defeated, accuracy, efficiency, and total score, each label left and tabular value right, values counting up (count-up timing not recorded). "quit" and "continue" buttons close the panel. Defeat shows a game-over panel: large "Game Over" headline, a countdown ring or segmented counter starting at ten with a large numeral, and "quit" / "restart" buttons; letting the countdown expire returns to the menu. Victory rolls final credits: the wordmark, final stats summary with invented alias, rank, and score, creator and music credits, a shout-out list of invented music artists, and a "quit" button. A short invented line of flavour text may appear among the credits.

## Unsupported-device screen

On very narrow or portrait phones that cannot host the playfield, a full-screen notice shows a rotate-device icon placeholder, the words "rotate device", and "Device is not supported" in the standard type treatment over black. It replaces, rather than overlays, the game.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything unobserved is "not recorded" and must not be presented as measured. Desktop capture produced 39 genuine started events (40 raw including one cancellation); the mobile pass did not complete (see Responsive), so mobile-specific motion is not recorded.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Corner equalizer bars (12 bars, always running) | scaleY oscillation through 0.2 / 0.8 / 0.5 / 0.9 / 0.4 stops, alternate direction, infinite | 800ms, 900ms, 1000ms, 1100ms, 1200ms, 1400ms per bar | cubic-bezier(0.25, 1, 0.5, 1) per keyframe | Rendered capture + stylesheet |
| HUD menu-button glow ring | drop-shadow pulse, mint, 2px to 4px+8px and back, infinite | 2000ms | ease-in-out | Rendered capture + stylesheet |
| Custom cursor inner ring | continuous 0–360deg rotation, infinite | 6000ms | linear | Rendered capture + stylesheet |
| HUD life segments activating | transform, border colours, box-shadow, opacity transitions on segment and label | 1000ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Panel close buttons settling | transform transition | 500ms | cubic-bezier(0.25, 1, 0.5, 1) | Rendered capture |
| Buttons, links, labels (hover / state change) | colour, background-color, fill, filter, transform transitions | 500ms or 1000ms depending on property | cubic-bezier(0.25, 1, 0.5, 1); some transforms cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Button border stroke on hover/active | dashed stroke travelling around the octagon (dashoffset 460 to 0), infinite | 2000ms | linear | Stylesheet |
| Button triangular marker | sideways nudge 0 to 4px and back, infinite while active | 1000ms | cubic-bezier(0.25, 1, 0.5, 1) | Stylesheet |
| Button press / appear blink | opacity 0 → 1 → 0 blink; short reverse blink on activation | 100ms reverse; 500ms forwards; 750ms infinite variant | cubic-bezier(0.25, 1, 0.5, 1) | Stylesheet |
| Menu item depth bob | perspective translateZ 0 → -8px → 0 | 350ms | cubic-bezier(0.25, 1, 0.5, 1) | Stylesheet |
| Link stripe sweep | highlight stripe left 0% → 100% with opacity peak mid-way, alternate | 1000ms | cubic-bezier(0, 0.55, 0.45, 1) | Stylesheet |
| Element fade-in pop | opacity 0 → 0.5 → 1 with scale 0 → 0.5 → 1, forwards | 150ms | cubic-bezier(0.25, 1, 0.5, 1) | Stylesheet |
| Blur pulse (transitions between screens) | filter blur 0 → 4px → 0 | not recorded | not recorded | Stylesheet keyframes only |
| Scripted screen timelines (panel entrances, wordmark reveals, HUD assembly) | position, opacity, scale choreography | common literals 100ms, 200ms, 250ms, 350ms, 500ms, 750ms, 1000ms, 1500ms, 2000ms | power2.out dominant; power2.in for exits; power4.out and expo.out for emphatic entrances; sine.inOut rare; none for linear sweeps | Script literals |
| Loader exit, intro crossfade, announcement timing, score count-up, alias shake | various | not recorded | not recorded | Unobserved |

The overall motion character is fast attack, long settle: short blinks and 350–500ms state changes under the dominant cubic-bezier(0.25, 1, 0.5, 1), with 1000ms instrument transitions under cubic-bezier(0.22, 1, 0.36, 1), and scripted entrances favouring power2.out. Ambient loops (equalizer, glow, cursor, border stroke) never stop on menu screens.

## Responsive

The layout is viewport-locked at every size; breakpoints in the stylesheet cluster around 1600px, 1440px, 1180px, 1080px, 980px, 920px, 820px, 740px, and 580px widths, with hover-only treatments gated behind hover-capable, fine-pointer media queries. Display type and panel widths scale fluidly between breakpoints; the about dossier's nav rail collapses toward the top on narrow widths; telemetry strips shed items as space tightens; touch controls replace keyboard hints on coarse pointers. Honest limits: the desktop capture at 1440×900 completed and is the basis for §8A; the mobile capture at 390×844 did not complete within its time budget, so small-screen behaviour is specified from the stylesheet breakpoints and the dossier's own touch-control copy, not from rendered mobile evidence. The unsupported-device screen is the specified fallback for portrait phones that cannot fit the playfield; its exact trigger width is not recorded.

## What does not exist

- No scrolling marketing page, hero-plus-sections landing layout, or footer sitemap; the menu is the home screen.
- No pricing, shop, cart, checkout, or account sign-up; the pilot profile is local fiction with no password.
- No blog, news feed, gallery grid, or social feed.
- No consent banner, cookie notice, or newsletter popup.
- No light mode; the experience is black at every size.
- No real audio streaming, real leaderboard backend, or real multiplayer; stations, scores, and submissions are simulated locally.
- No copied artwork, wordmark letterforms, portraits, or film frames — placeholders only.

## Build

Build a single-page application with a component per screen (loader, warning gate, intro, menu, about, highscores, profile, briefing, HUD, pause, statistics, game over, credits, unsupported) over one persistent canvas. Keep a small state machine for screen transitions so only one primary screen is active, panels layer over the menu, and the pause panel layers over play. Implement the starfield and simple ship/enemy geometry on canvas with requestAnimationFrame; keep gameplay deliberately light (move, fire, waves, collisions, score) since the interface shell is the subject. Define the seven palette values as design tokens and derive translucency with opacity. Build the octagonal button and panel as reusable primitives with clipped corners, hairline borders, travelling dashed stroke, and marker nudge. Use a timeline library or WAAPI for scripted entrances following §8A durations and easings; use CSS keyframes for the ambient loops. Wire keyboard (arrows/WASD, space, escape) and touch (left joystick, right fire, logo menu button) exactly as the dossier describes. Gate all sound and flashing behind the enter button, honour reduced-motion preferences by stilling ambient loops, and show the unsupported screen on narrow portrait viewports. All copy, names, stations, scores, and credits are the invented ones specified above; contact and links use `.example` only.

## Verify

- Cold load shows the loader with wordmark placeholder, percentage counter, and progress bar, then the warning gate; no flashing or sound occurs before enter is pressed.
- Enter leads to the intro film placeholder with timeline and skip; skip and natural end both reach the main menu.
- Menu offers start, about, and highscores over the animated canvas, with telemetry strips, equalizer bars running at their §8A durations, and the custom cursor rotating on fine pointers.
- About opens as an internally scrolling dossier with all four chapters, control explanations matching the implemented controls, six power-up entries, and invented credits with a `.example` contact; close returns to the menu.
- Highscores shows ten invented rows with rank, alias, callsign emblem placeholders, and scores.
- Start flows through profile (alias counter, callsign picker, three stations) and briefing (protocol, objectives, instructions, launch) into the HUD.
- HUD shows hull, shield, lives, wave, coordinates, and clock; life segments transition at 1000ms with cubic-bezier(0.22, 1, 0.36, 1); announcements appear between waves; escape opens pause with sound toggles, station select, quit, and resume.
- Statistics, game-over countdown, and final credits are reachable and return cleanly to the menu.
- Palette audit: only the seven §1 hex values appear; no other hex anywhere. Type audit: no proprietary font names in code or copy.
- Leakage audit: no real brand, creator, station, or domain words appear anywhere outside the sourceUrl line; no `example.com`; every email and link uses `.example`.
- Responsive audit: at 1440×900 the menu matches the specification; at narrow widths panels remain usable, touch controls appear on coarse pointers, and the unsupported screen appears on narrow portrait phones. Mobile motion values are not claimed as measured.
- Motion audit: every duration and easing in the build traces to §8A or is marked not recorded in comments; no invented millisecond values are presented as measured.

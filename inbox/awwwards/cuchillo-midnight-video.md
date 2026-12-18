---
title: Sablehour Tape Aisles
sourceUrl: https://midnightvideo.cuchillo.rocks/
siteType: Art, Culture & Media
author: agot
tags: webgl, liminal, video store, first person, retro
---

# Sablehour Tape Aisles

## Role

You are a front-end developer and interaction designer rebuilding a small, atmospheric art piece for the browser. You work with semantic HTML, modern CSS, and a real-time 3D scene rendered on a canvas. You care about mood as much as mechanics: darkness, neon glow, grain, on-screen-display lettering, and the quiet comedy of a rental shop that never closes. You build everything from labelled placeholder boxes and generated geometry; you never fetch real posters, real film stills, real logos, or real recordings.

## Goal

Build a single-viewport, first-person, walkable tape-rental store at night, presented as an endless liminal experiment. The visitor arrives on a title screen showing a dark aisle of shelves under ceiling lights, a large stacked neon sign, and a short row of keyboard hints. From there the visitor can read a membership-style information document, adjust a handful of mode switches on a pause screen, and then step into the aisles to look around, walk, run, jump, crouch, switch a flashlight on, and lift tapes from the shelves. Nothing is sold. There is no shop, no basket, no checkout, no account, and no price anywhere. The only money-like figure in the whole piece is a membership fee of 0.00 with no currency attached, paired with a promise that late fees do not exist.

The experience must feel like a tape deck left running in an empty room: a stop indicator, a running counter in the corner, blocky terminal lettering, soft blue-white glow, and shelves that continue past the point where the eye gives up. The page itself does not scroll. All movement happens inside the scene or inside one scrollable paper document.

## Rules

- One fixed viewport for the store. The document body never scrolls; only the information paper scrolls internally.
- Exactly one top-level heading. Its text is the fictional store name, presented visually as the stacked neon sign rather than as plain body text. Keep the heading available to assistive technology even when the sign is drawn in 3D.
- Every visual asset is a labelled placeholder box or simple generated geometry. Shelf covers are coloured rectangles with invented titles drawn as text. The television, the tapes, the sign, and the shelves are boxes, planes, and emissive materials, never external media.
- No real brand names, no real people, no real places, no real contact details. The operator is the fictional Sablehour Studio, reachable at hello@sablehour.example, with a fictional address in the invented town of Brindleford. Any link that leaves the piece points to a fictional address ending in .example, written so the address is never the final token of a sentence.
- No currency symbols and no currency codes anywhere. If a fee must be shown, show the bare number 0.00 and the words that explain it.
- Keyboard first. Mouse look, walking keys, run, jump, crouch, flashlight, take tape, and pause must all work from the keyboard and mouse without any form, sign-in, or purchase step.
- Sound is optional and off until the visitor chooses to play. Never autoplay audio. Provide a sound switch and respect it immediately.
- Honour reduced-motion preferences: stop the breathing logo, stop the progress sweep, show loading dots steadily, and replace sliding paper and dissolving titles with instant state changes.
- Keep the interface legible at 1920 by 1000 first, then adapt gracefully to smaller widths without inventing extra pages.
- Do not add a menu, a carousel, tabs, accordions, a search box, a cookie banner, or a newsletter form. None of those exist in this piece.

# Replica Specification

## §1 Palette and type

Measured colours from the loading layer, to be used as the core palette:

- Pure black `#000000` for the deepest background and letterbox darkness.
- Near-black blue `#030305` for the room tone behind the shelves.
- Dark blue-black `#0b0c12` for panels, the loader backdrop, and shadowed shelf ends.
- Pale periwinkle white `#d9def3` for primary on-screen-display lettering.
- Translucent periwinkle `#96aaff73` for glow halos and soft focus rings.
- Faint periwinkle wash `#d9def31f` for hairlines, dividers, and the edge of the paper document.
- White `#ffffff` for the brightest lettering and the centre of the flashlight beam.
- Translucent white `#ffffff8c` for secondary labels and dimmed hints.
- Fully transparent white `#fff0` and near-transparent white `#fff9` appear in gradient fades; reproduce those fades rather than hard edges.

Build-choice accent colours for the sign and shelves, chosen to match the observed mood rather than measured values: hot pink `#ff4fa3` for the lower plaque of the sign, electric cyan `#57e6ff` for the middle neon line, warm amber `#ffb347` for ceiling practicals, and a muted shelf palette of brick red, mustard, teal, plum, and faded cream for placeholder tape spines. Keep saturation low everywhere except the sign, so the sign reads as the only truly awake object in the room.

Type has three voices. First, a pixel terminal face in the spirit of VT323 for the loader, the counter, the stop indicator, and all on-screen-display labels; letter-spacing is wide, sizes are fluid, and text is almost always uppercase. Second, a clean monospace in the spirit of IBM Plex Mono for hints, switches, and small print. Third, a quiet serif in the spirit of IBM Plex Serif for the membership paper, where long paragraphs need to feel printed rather than projected. Free alternatives that preserve the mood: VT323 itself from Google Fonts for the terminal voice, IBM Plex Mono and IBM Plex Serif from Google Fonts for the other two, or Space Mono plus Source Serif if those are unavailable. Loader text uses a fluid size of `max(12px, 1.05vw)`. On-screen-display labels scale with viewport width and never drop below 12px. The paper document uses 15px to 17px serif body text with 1.55 line height.

Borders are hairlines, not cards. Corner radius is effectively zero across the interface; the only rounded shapes are the switch marks, the crosshair dot, and the glow of the sign. Shadows are glows: soft blue-white text shadow on lettering, a wide dark vignette at the edges of the viewport, and a radial falloff behind the pause screen.

## Loading intro overlay

The first thing a visitor sees is a full-viewport black overlay. Centred in it sits a small stacked wordmark for Sablehour, drawn as inline vector lettering so it can breathe and fade. Beneath the wordmark, one line of terminal text cycles through short invented status phrases, for example a line about warming the screen, a line about dusting the covers, and a line about threading the tape. Each phrase carries an animated ellipsis of three dots that appear one after another in stepped fashion. Beneath the phrase sits a thin progress bar: a faint track, a pale fill that grows from a small sliver toward most of the width, and a brighter sweep that travels across the fill again and again while loading continues.

The overlay is a loader, not a section. When the scene is ready, the children fade first, the wordmark fades and lifts slightly, and then the whole overlay fades out after a short delay and is removed from interaction. The title screen is already composed underneath, so the reveal feels like a curtain lifting rather than a page change. Whether the intro replays on a later visit is a build choice; replaying it briefly on every load is acceptable, and skipping it after the first visit is also acceptable, but the fade timings in the motion table must be respected either way.

Reduced motion: the wordmark does not breathe, the sweep does not travel, and the three dots stay visible at full opacity instead of stepping.

## Top bar and title hero

Under the loader sits the title screen, filling the viewport exactly. The background is a real-time 3D aisle: two long shelving units receding into darkness on the left and right, rows of placeholder tape boxes with muted spines, a dark floor with a faint reflection, and a line of ceiling lights that shrink toward a vanishing point. The camera is still on the title screen. A very subtle flicker and grain shimmer may play over the scene, so faint that two still frames seconds apart look identical at a glance; keep any changed area to a few percent of the frame and never move the camera on its own.

Across the top runs a three-part bar in terminal lettering. On the left, a stop indicator: the word STOP beside a small filled square. In the centre, an information control: the word INFORMATION beside a circled i, acting as a button that opens the membership paper. On the right, a tape counter reading SP 0:00:00 at rest, which begins counting once play starts and resets when the visitor returns to the title screen. The top bar never dissolves away with the rest of the title; it belongs to the deck, not to the scene.

Centred in the aisle hangs the sign, in three stacked lines. The top line is the studio name in large chrome-and-gothic lettering with a pale metallic gradient. The middle line is the word MIDNIGHT in neon tubing, cyan-white with a strong outer glow. The bottom line is the word TAPES on a hot pink plaque with dark lettering, slightly tilted as if hung by hand. Beneath the sign, one tagline in spaced terminal capitals promises that the store is open all night, every night. The single top-level heading carries the full fictional name for assistive technology; the sign itself is decorative geometry and lettering.

A large, quiet play control belongs to this screen even when it is visually understated: the word PLAY, centred low or integrated into the sign area, with a generous hit area. Activating it requests pointer lock, fades the title layer, brings up the heads-up display, and starts the counter. Until that moment, no audio plays and the camera does not move.

## Controls row and footer

Along the bottom of the title screen runs a single row of control hints in monospace capitals, each hint pairing a key cap with a short verb. The set, rewritten in the same spirit, is: mouse to look, the four walking keys to walk, shift to run, space to jump, C to crouch, F for the flashlight, click to take a tape, and escape to pause. Key caps are small outlined boxes with the letter centred; the verb follows in pale lettering. The row wraps gracefully on narrow widths and fades with the title layer when play begins, returning on the pause screen.

Beneath or beside the hints sits one footer line: a short credit describing the piece as a liminal experiment by the fictional studio, linking to hello@sablehour.example or to a fictional studio address at studio.sablehour.example, placed mid-sentence so the address is never sentence-final. There is no copyright line on the title screen itself, no social row, and no navigation menu. Hovering the information control or the footer link produces no dramatic change; at most a gentle brightening of opacity and glow.

## Pause screen and mode switches

Pressing escape during play, or losing pointer lock, opens the pause screen over a darkened, vignetted view of the aisle. The top bar remains. The centre carries the word PAUSE, a resume control labelled as an invitation to click to return, and four switches in a column, each switch showing its name with ON and OFF states and a sliding mark that steps rather than glides.

The four switches, with their starting states, are: survival mode, on by default, which governs whether the store can turn hostile in the dark; a seasonal halloween mode, off by default, which recolours practicals and swaps a few placeholder covers for pumpkin-toned ones; sound, on by default but silent until play begins; and interface, on by default, which can hide the heads-up display for a cleaner view. Toggling a switch updates state immediately, persists the choice in local storage, and never reloads the page. The pause layer fades its children in quickly while its backdrop vignette deepens; resuming reverses the fade and re-locks the pointer.

## The walkable store

Once play begins, the visitor stands in the aisle in first person. Mouse movement looks around with pointer lock. The walking keys move relative to facing; shift runs; space jumps with a simple gravity arc and a soft landing dip; C crouches, lowering the camera; F toggles a flashlight cone with a small battery indicator that appears when the light is on. Clicking while facing a tape within reach takes the tape: the placeholder box leaves the shelf, a small caption names the invented title, and a nearby television placeholder can be used to view a labelled still frame with a title card. No real film, poster, or recording is ever shown; the television shows a generated title card with invented credits and a test-pattern border.

Shelves repeat beyond the first aisle so the store feels endless: cross-aisles, end caps, a counter with a bell, a returns slot, and occasional section signs in terminal lettering naming invented categories such as late-night westerns, seaside melodramas, and instructional tapes nobody rents. A section label fades in near the top of the display when the visitor enters a new area, and occasional subtitle lines appear low on screen when something in the store changes. A small crosshair sits at the centre: a dot with four corner ticks that expand slightly when a tape is in reach. A hover caption above the crosshair names whatever the visitor is looking at.

Movement feel matters more than speed. Walking is unhurried, running is a modest multiple rather than a sprint, and landing from a jump settles with a damped spring dip of the camera rather than a hard stop. The exact spring and speed values are listed in the motion table as script literals. Collision is simple: shelves, counter, and walls block movement; the visitor cannot leave the store or fall through the floor. If survival mode is on, long stretches in darkness without the flashlight may dim the practicals and raise the grain; if it is off, the store stays merely quiet. None of this requires accounts, scores, or timers beyond the tape counter.

## Information dialog: the membership paper

Activating INFORMATION opens a paper document that slides up over the title or pause screen. The paper is a single scrollable sheet, cream-white with dark ink, serif body text, monospace form furniture, and a barcode-like strip of vertical rules near the end. Its header presents the store name, the all-night promise, and form furniture in the spirit of a membership agreement: a form code such as SH-01, a member-copy note, a store number, a revision date, the bare membership fee of 0.00, and a statement that late fees are none. A short welcome paragraph explains, in invented words, that the visitor is about to vanish between shelves and that the small print covers the legal notice, credits, and privacy.

Six numbered sections follow, each with a monospace heading and serif paragraphs, all copy invented for this build:

- Section 01, who is behind the counter: names the fictional operator Sablehour Studio Limited, an invented registration number, a fictional address on Ashgrove Row in Brindleford, and the contact address hello@sablehour.example written mid-sentence. It states plainly that the piece is an independent creative experiment.
- Section 02, how to play this place: explains walking, looking, taking a tape to the television, the survival mode default, the seasonal mode, the flashlight, and pausing with escape.
- Section 03, what is on the shelves: states that this is not a shop, nothing is for sale, and entry is free. It explains that tape titles are invented for the piece and that any resemblance to real films is coincidental. If a data source is credited in a variant build, credit it generically and state that the source does not endorse the store.
- Section 04, credits: credits the fictional studio, an invented public-domain song title with an invented performer and an early year, and the three type voices with their open licences.
- Section 05, what is written on the card: privacy in plain language. No name or email is asked for, no cookies are set, no advertising pixels run, preferences live in local storage on the visitor device, and any analytics are privacy-friendly and aggregate. Hosting is described generically without naming real providers.
- Section 06, small print: states the governing fictional jurisdiction, a last-updated date, and closing lines promising no late fees and no closing time, ending with a kind request to rewind, above the barcode strip and a member number.

The paper scrolls internally with a visible but quiet scrollbar. Escape or a close control dismisses it, sliding it back down. A link inside the paper offers the same text as a plain text page; following it leaves the store view for the legal page described next. While the paper is open, the title or pause layer behind it dims and its children fade, but the top bar stays readable.

## Legal text page

The plain text page carries the same six sections without the 3D scene: a simple dark or cream page, one top-level heading naming the membership agreement, the form furniture, the six sections in order, and a footer with a copyright line for the fictional studio and a link back to the store. It must be readable without scripting, with comfortable line length, generous margins, and the same contact address at hello@sablehour.example placed mid-sentence. No extra navigation, no sidebar, and no marketing copy belong on this page.

## §8A Motion Table

Source labels use three grades. CSS measured means a value taken from the served stylesheet of the reference build. JS literal means a value found as a literal inside the script bundles, including style rules embedded in script. Live impression means behaviour seen on screen without a measured number. Rows marked loader-excluded are real and measured but belong to the page-load loader, so they document the intro without counting as filled interaction rows. Anything not seen and not measured is written as not recorded; do not invent a number for it.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load, scene ready | Loader overlay opacity | 1 to 0 | 900ms, delay 450ms | not stated | CSS measured, loader-excluded |
| 2 | Page load, scene ready | Loader children opacity, bar and text | 1 to 0 | 450ms | not stated | CSS measured, loader-excluded |
| 3 | Loader finish | Loader wordmark opacity, exit keyframes | 1 to 0, forwards | 450ms | not stated | CSS measured, loader-excluded |
| 4 | Loading | Loader wordmark opacity, breathing loop | 0.82 to 1 and back, infinite | 3200ms | ease-in-out | CSS measured, loader-excluded |
| 5 | Loading | Loader status phrases opacity, cycling | visible only in first 3.99 percent of cycle, then 0, infinite | 35000ms cycle, stagger 1400ms per phrase index | linear | CSS measured, loader-excluded |
| 6 | Loading | Loader ellipsis dots opacity, three dots | thresholds at 25, 50, and 75 percent, infinite | 1600ms | step-end | CSS measured, loader-excluded |
| 7 | Loading | Progress fill scaleX | 0.04 to 0.9, forwards; transform settle 500ms | 28000ms fill, 500ms transform | linear fill, transform easing not stated | CSS measured, loader-excluded |
| 8 | Loading | Progress sweep translateX | minus 100 percent to 290 percent, infinite | 1300ms | ease-in-out | CSS measured, loader-excluded |
| 9 | Click INFORMATION | Membership paper translateY and visibility | 100 percent to 0, hidden to visible | 900ms | cubic-bezier(0.16, 1, 0.3, 1) | JS literal |
| 10 | Close paper or press escape | Membership paper translateY | 0 to 100 percent | 500ms | cubic-bezier(0.7, 0, 0.84, 0) | JS literal |
| 11 | Paper opens over title or pause | Background layer children opacity | 1 to 0, and back on close | 550ms | ease | JS literal |
| 12 | Play begins | Title layer opacity and filter | 1 to 0 with blur | 1400ms | ease | JS literal |
| 13 | Play begins | Title top bar strip opacity | 1 to 0, faster than the rest of the title | 250ms | ease | JS literal |
| 14 | Play begins | Heads-up display opacity | 0 to 1 | 1200ms, delay 400ms | ease | JS literal |
| 15 | Title or pause shown | Top-left and top-right indicators opacity | 0 to 1 | 800ms | ease | JS literal |
| 16 | Pause opens or closes | Pause children and vignette opacity | 0 to 1, and back | 250ms | ease | JS literal |
| 17 | Toggle a mode switch | Switch mark translateX | 100 percent to 0 when on | 160ms | steps(4) | JS literal |
| 18 | Enter a new store section | Section label opacity | 0 to 0.82 on entry, slow fade out | 250ms in, 1600ms out | steps(2) in, ease out | JS literal |
| 19 | Store event subtitle | Subtitle opacity | 0 to 0.95 on entry, slow fade out | 250ms in, 1100ms out | steps(3) in, ease out | JS literal |
| 20 | Flashlight on | Battery indicator opacity | 0 to 0.9 | 350ms | steps(4) | JS literal |
| 21 | Tape in reach | Crosshair corner ticks, all properties | contracted and transparent to expanded and visible | 200ms | cubic-bezier(0.2, 0.8, 0.2, 1) | JS literal |
| 22 | Crosshair state change | Crosshair dot transform and opacity | small to full | 180ms | ease | JS literal |
| 23 | Look at a tape or object | Hover caption opacity | 0 to 1 | 180ms | ease | JS literal |
| 24 | Inspect a tape | Inspect panel opacity | 0 to 1 | 500ms, delay 150ms | ease | JS literal |
| 25 | Inspect a tape | Inspect hints opacity | 0 to 0.85 | 500ms | ease | JS literal |
| 26 | Hints shown or hidden | Controls hints opacity | 1 to 0 or back | 2500ms | ease | JS literal |
| 27 | Touch joystick appears | Joystick opacity | 0 to 1 | 150ms | ease | JS literal |
| 28 | Hover footer or studio link | Link opacity and text shadow | 0.78 to 1 with glow | 250ms | ease | JS literal |
| 29 | Hover legal link | Link opacity | 0.82 to 1 | 200ms | ease | JS literal |
| 30 | Hover studio credit mark | Credit mark filter | resting to brightened | 250ms | ease | JS literal |
| 31 | Jump and land | Camera landing dip, spring settle | impulse 0.85, maximum dip 0.16, pitch factor 0.7 | spring constant 115, damping 13, cooldown 120ms | spring, no easing curve | JS literal |
| 32 | Walk, run, fall | Player movement constants | walk speed 3 units, gravity 9.8, air control 0.1 | continuous, frame based | not recorded | JS literal |
| 33 | Ambient store drift | Slow environmental drift cycle | start offset 0.5, rate range 0.2 to 0.62, step range 1.4 to 3.2 | duration range 13000ms to 20000ms | not recorded | JS literal |
| 34 | Idle title screen | Scene flicker and grain shimmer | near-identical frames seconds apart, small changed area | not recorded | not recorded | Live impression |
| 35 | Scroll the page | Whole viewport | no change, fixed single viewport | not recorded | not recorded | Live impression |
| 36 | Hover INFORMATION | Information control | no visible change | not recorded | not recorded | Live impression |
| 37 | Take a tape, use television | Tape box and television title card | shelf to hand, still card appears | not recorded | not recorded | not recorded |
| 38 | Flashlight beam | Light cone intensity and flicker | off to on | not recorded | not recorded | not recorded |

Script search notes, recorded honestly: no animation-library duration literals, no easing arrays, and no stagger literals were found in the script bundles. The values above come from style rules embedded in script and from movement constants. One duration range literal exists for ambient drift, listed in row 33, and one spring literal exists for landing, listed in row 31. A separate tuning panel bundle carries a 300ms height, opacity, and transform transition with cubic-bezier(0.2, 0.6, 0.35, 1); that panel is a developer tool and must not appear in the visitor experience.

Libraries by group, each with a free alternative. The 3D store group, rows 31 to 34 and 37 to 38: use Three.js, which is free and open source; the alternative is Babylon.js, also free, or hand-written WebGL if the scene stays this simple. The interface fade and slide group, rows 9 to 30: plain CSS transitions are enough and are the free default; if a library is preferred, use GSAP core or Motion One, both with free tiers, but never let a library change the measured durations. The loader group, rows 1 to 8: pure CSS keyframes, no library, with the free alternative being the Web Animations API built into the browser. The paper scroll group: native scrolling with CSS scroll behaviour; no library needed.

Reduced-motion fallback by group. Loader: wordmark and sweep animations removed, dots held at full opacity. Paper: slide transitions removed, paper appears and disappears instantly. Title, pause, and heads-up display: fades become instant state changes, hints appear without the long dissolve. Store: camera landing dip removed, grain and flicker removed, section and subtitle labels appear without stepped fades, and the ambient drift holds still. Movement itself remains available, because walking is user controlled, but head bob and landing pitch are switched off.

## Responsive

The reference layout is a fixed 1920 by 1000 viewport, and the build should be composed there first: top bar at the edges with generous side margins around 6vw, sign centred in the aisle, hints along the bottom, paper sheet centred with room to breathe. On narrower desktop widths, keep the same composition and let fluid type and the 6vw margins absorb the change; the hints row may wrap to two lines, and the paper sheet narrows while keeping its internal scroll.

On tablet and phone widths, the store remains a single viewport. The sign scales down but stays stacked in three lines. The controls row gives way to touch affordances: a virtual joystick on the left, look by dragging, and tap targets for flashlight, jump, crouch, and take tape, with the joystick fading in over 150ms as listed in the motion table. Switches on the pause screen become full-width rows with larger marks. The membership paper becomes nearly full width with smaller margins, still scrolling internally, still closing with an explicit control since escape may not exist. The top bar keeps all three parts, shrinking the counter first and the stop indicator second, never dropping the information control. Nothing gains a scrollbar at the document level at any width, and no section moves below a fold, because there is no fold.

## What does not exist

There is no shop, basket, checkout, price list, or currency anywhere. There is no account, sign-in, membership purchase, or booking flow; the membership paper is a joke document, not a form, and it collects nothing. There is no search box, no catalogue grid, no film detail page, and no real film data. There is no navigation menu, carousel, tab set, accordion, cookie banner, newsletter form, or social row on the store screen. There is no phone number. There are no real posters, stills, trailers, or recordings; every cover and every television image is a labelled placeholder. There is no second store page beyond the legal text page, and no below-the-fold content on the title screen. Do not invent any of these to fill space; the emptiness is the point.

## Build

Build one page for the store and one plain page for the legal text. The store page contains, in order: the loader overlay with wordmark, cycling status line, dots, and progress bar; the canvas for the 3D aisle; the top bar with stop indicator, information control, and counter; the title layer with sign, tagline, play control, controls row, and footer credit; the heads-up display with crosshair, hover caption, section label, subtitle, battery indicator, and inspect panel; the pause layer with resume control and four switches; and the membership paper with its six sections and barcode strip. Keep the single top-level heading in the title layer, visually represented by the sign.

Generate the store from repeated geometry: shelving units as boxes, tape spines as instanced coloured boxes with invented titles, ceiling lights as emissive planes with point or spot lights sparingly placed, a counter, a television placeholder, and section signs as textured planes drawn from canvas text. Cap pixel ratio for performance, reuse materials, and keep the frame budget comfortable on a modest laptop. Pointer lock drives looking; keyboard state drives movement; simple axis-aligned collision keeps the visitor in the aisles. Persist the four switch states and any found-tape count in local storage. Start audio only after the play gesture, generate any ambience procedurally or from placeholder tones, and stop it when the sound switch is off.

Use the palette and type from section 1 exactly, the copy structure from the section descriptions with all wording invented, and every duration, delay, stagger, and easing from the motion table. Where the table says not recorded, choose a quiet default and note the choice in code comments without presenting it as measured. Where the table says loader-excluded, still build the loader faithfully; excluded means uncounted, not unbuilt.

## Verify

Check the finished build against this list before calling it done. The loader shows wordmark, cycling phrases, stepped dots, progress fill, and sweep, then fades children in 450ms and the overlay in 900ms after a 450ms delay. The title screen fills the viewport with no document scrolling at any width, the top bar shows stop, information, and a counter resting at SP 0:00:00, and the sign stacks chrome studio name, neon middle line, and pink plaque above an all-night tagline. Exactly one top-level heading exists. The controls row lists look, walk, run, jump, crouch, flashlight, take tape, and pause. INFORMATION opens the paper with a 900ms slide on cubic-bezier(0.16, 1, 0.3, 1), the paper scrolls through all six sections to the rewind line and barcode, and closing slides it down in 500ms on cubic-bezier(0.7, 0, 0.84, 0). The legal text page repeats the six sections with one heading and a link back to the store.

Play requests pointer lock, dissolves the title over 1400ms, fades the heads-up display in over 1200ms after 400ms, and starts the counter. Walking, running, jumping, crouching, flashlight, taking a tape, and pausing all work; landing settles with the spring dip unless reduced motion is on. The pause screen shows survival on, seasonal mode off, sound on, and interface on, each switch stepping its mark in 160ms and persisting across reloads. No price, currency, shop, account, search, menu, carousel, cookie banner, phone number, or real media appears anywhere. Every contact address ends in .example and never ends a sentence. With reduced motion enabled, the loader holds still with dots visible, the paper appears instantly, fades become instant, and grain, flicker, drift, and landing dip are gone while the store remains fully walkable.

---
title: Wren Alder — A Pool You Can Play With
sourceUrl: https://kiabai.me
siteType: Portfolio
author: agot
tags: portfolio, webgl, water, playful, interactive
---

# Wren Alder — A Pool You Can Play With

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page portfolio for a fictional product designer who also builds. The fictional designer is Wren Alder. The page is not a document; it is a shallow tiled pool rendered in WebGL, filling the whole viewport, with project tiles floating on the water like toys. A visitor drags, stirs and taps the water, hovers a floating tile to peek at it, and clicks to open a case card or dive into a full-screen room. A guestbook tile lets the visitor leave a line that floats on the surface. Every photograph, icon, portrait and project image is a labelled placeholder; no real person, product, school, employer or place is reproduced.

Evidence note: motion rows labelled CDP were captured from the rendered page in a headless browser at 1920 by 1000 pixels. The capture was difficult: ordinary load and long-wait runs timed out while the scene and fonts settled, a commit run found no body yet, and a hover-and-click run reached the controls but the canvas was still transparent. Two variants, media-blocked and long-wait, each captured the same single genuine event, the 900 millisecond canvas fade-in. Rows labelled CSS or JS were measured in the served stylesheet and script bundles. The water simulation itself runs on the graphics processor and produces no discrete animation events, so its parameters are reported from measured script constants, not from capture. No separate live visual inspection was available.

## Goal

Build one full-viewport scene that feels like a toy and reads like a portfolio. Within seconds the visitor should understand: this designer makes products by hand, the pool is the navigation, and everything here can be touched. There is no scroll on the home scene; the body is fixed and overflow is hidden. Depth comes from water, shadow and physics rather than from page length. The only chrome is a small geometric logo mark top-left, a day and night switch and a language switch top-right, all floating on the deck colour.

## Rules

- Fictional person, projects, schools, employers and copy throughout. The designer is Wren Alder. The three fictional projects are a delivery-running game, an interview-practice companion and a dream-visualising wearable. Never name a real person, product, school, company or city.
- No currency symbols or currency codes anywhere. Scale is expressed in counts, years and plain numbers only.
- Media are labelled placeholder boxes and placeholder tiles with subject and aspect ratio printed inside. The portrait tile, project icons and room imagery are placeholders, never hotlinked assets. Short looping clips inside rooms are labelled placeholder panels with a play state, not real video files.
- Contact details use reserved example addresses only, for example hello@wrenalder.example in running text, never placed at the end of a sentence before a full stop.
- The home scene never scrolls. Rooms are the only scrollable surfaces, and they open over the pool rather than navigating away.
- Motion must honour reduced-motion preferences: tiles rest on the water instead of falling in, the name reveal is already complete, clouds drift at 0.4 speed, room clips stay paused on a still frame, and the theme and language knobs jump without transition.
- Keyboard access is mandatory: floating tiles have real button labels positioned over the scene, focus rings use the accent colour with a 2 pixel outline, the case card is a modal dialog with escape to close, and the guestbook form is a real form with a labelled input.
- If WebGL2 is unavailable, show the fallback message exactly in spirit: this page needs WebGL2, try a desktop browser. Never show a broken half-scene.

## Replica Specification

One fixed scene: a full-viewport canvas, a user-interface layer above it that ignores pointer events except on controls, a labels layer for tile buttons, a guestbook form, a hover peek card, a scrim, a modal case card, a logo button, a theme switch, a language switch, a hidden frame-rate readout and a WebGL fallback panel. The deck behind the pool is a pale warm grey with a faint 64 pixel grid of hairlines at 10 percent alpha, so the page looks like graph paper before the water fades in.

Six tiles float on the water: three project tiles, an about tile, a playground tile and a guestbook tile labelled Say hi. Tile artwork is painted onto 512 pixel canvases and used as textures; the icon tile size is 0.4 scene units with a squircle outline sampled at 96 points. Wide and tall layouts place the six tiles at different normalised spots, so the composition reflows by aspect ratio rather than by breakpoint alone. A screen-reader heading and paragraph state the name and the one-line positioning, because the visible name is drawn in the water itself.

## §1 Palette and type

Palette, measured from the served stylesheet custom properties, in day and night themes.

- Deck #F4F3F0 by day and #414348 by night; the deck is the page ground, card ground and control ground.
- Ink #0E1011 and paper #FFFFFF swap roles between themes: ink is the text colour by day, paper is the text colour by night.
- Accent #007AFF in both themes, used for focus rings, links, the guestbook tile, the send button and social marks.
- Muted ink is ink at 62 percent alpha by day and paper at 62 percent alpha by night.
- Night-only tokens: line is paper at 8 percent alpha, surface is paper at 7 percent alpha, muted is light grey at 55 percent alpha.
- Neumorphic shadows pair a warm dark shadow, rgba(146, 140, 128, 0.36) by day and black at 42 percent alpha by night, with a light shadow, paper at 96 percent alpha by day and 9 percent alpha by night. Cards, chips, switches and tiles all use the same shadow pair, so the interface looks pressed from one material.
- Scrim over the pool is rgba(8, 18, 26, 0.46). Peek and card glass starts as paper at 24 to 30 percent alpha with a 16 to 20 pixel backdrop blur at 1.5 saturation, then a later rule replaces it with the solid deck colour and a deep soft shadow; implement the solid deck version.
- Room media placeholder ground is #E4E8EA, the wide lot panel is #F8F8F0, the guestbook input ground is #ECEAE5, and a deep blue #0D2333 appears in painted tile art.

Type pairs a rounded display face for titles with a rounded gothic sans for interface text, both with system sans fallbacks; a second-language stack swaps in rounded and system faces for the alternate script. Substitute free equivalents with the same soft, rounded terminals. Measured sizes: room title scale 48, 28, 17 and 13 pixels on desktop, stepping down to 34, 23, 16 and 12 pixels in the compact room layout. Case card title 34 pixels, line-height 1.05, tracking minus 0.015em, dropping to 28 pixels under 760 pixels wide. Card body 15 pixels at line-height 1.55. Labels and eyebrows 11 to 13 pixels, uppercase, tracking 0.05 to 0.08em. Tile labels 13 pixels weight 700. The big statistic numeral in rooms reaches 64 pixels. Switch labels are 12 pixels weight 700 in the display face.

Breakpoints measured in the stylesheet: max-width 859.98 pixels for chrome and room layout, and max-width 759.98 pixels for the case card stacking. Radius values are generous: 14 pixels on cards and lots, 18 pixels on peek and guestbook, 24 pixels on next-project panels, 26 pixels on the case card, 36 pixels on wells and case heroes, 999 pixels on pills and switches, and 24 percent on app-icon imagery.

## §2 The pool scene

The canvas is fixed, inset zero, full width and height, touch-action none, starting at opacity 0 and fading to opacity 1 over 900 milliseconds with cubic-bezier(0.25, 1, 0.5, 1) once the scene is ready; that fade is the one genuine rendered event captured, twice, in the media-blocked and long-wait variants. The pool basin is 3.1 units across with a long axis of 2.3, a depth of 1.5, a rim of 0.22, a lip of 0.02 and deck tiles of 0.2 units. The water surface is a simulation grid of 344 cells with a drop strength of 2.3; ripples live for 4.5 seconds, wave speed is 1.17 and chop scale is 1.7.

The designer's name and positioning line are drawn as text in the scene, revealed line by line: three lines, a 550 millisecond delay before the reveal, a 420 millisecond step between lines and a 700 millisecond rise per line, eased with an ease-out cubic. After the reveal, the floor text alternates between the name and a geometric logo mark: each holds for 3.5 seconds and turns over 500 milliseconds. Clouds drift across the water as soft masks, spawning every 0.45 to 0.85 seconds when fewer than three are present and every 1.1 to 2.7 seconds otherwise, moving at full speed normally and 0.4 speed under reduced motion, with a cloud fade of 0.5.

Tiles fall onto the water on arrival unless reduced motion is preferred: each starts at a height of 2.3 plus 0.35 per index modulo three, with a delay of 0.3 seconds plus 0.13 seconds per index, spinning at 0.7 plus 0.12 per index in alternating directions, under gravity of 7.5. Once floating, tiles drift with a push of 5, wave thrust of 11, damping of 0.972 per step and a tilt drop of 0.045. At most seven loose blocks share the pool. Dragging stirs the water: stir rate 1.32, stir gap 0.04, a mirrored stir at 0.2 strength, and a fling decay time constant of 0.45 seconds when the pointer lets go. Separation between floating objects runs three passes with a gap of 0.018.

## §3 Chrome: logo, theme and language

The logo button sits top-left, 18 pixels from the top and 20 from the left, padding 8 pixels, containing a geometric mark built from eight rounded rectangles on a 402 by 250 grid, rendered 24 pixels tall. Hovering scales the mark over 250 milliseconds ease. Clicking returns to the pool from any room or card. Under 860 pixels wide it moves to 14 pixels from each edge with an 18 pixel mark.

The theme switch sits top-right, 22 pixels from the top and 24 from the right: a 60 by 32 pixel pill with an inset neumorphic shadow and a 26 pixel circular knob. The knob slides 28 pixels over 500 milliseconds with cubic-bezier(0.25, 1, 0.5, 1); the sun and moon glyphs inside rotate and cross-fade over 600 milliseconds with the same easing for transform and 400 milliseconds ease for opacity. The switch is a real switch role with an aria-checked state, labelled Night mode. The initial theme follows the operating-system colour scheme, then the visitor's stored choice; night also recolours the browser chrome to the night deck.

The language switch sits beside it, 94 pixels from the right: the same 60 by 32 pill, a knob sliding over 350 milliseconds with cubic-bezier(0.25, 1, 0.5, 1), and two 26 pixel labels, EN and a second-language glyph, whose colour transitions over 350 milliseconds. The initial language is chosen from the address, then storage, then the browser language list. Under 860 pixels both switches shrink to 54 by 30 pixels with 24 pixel knobs sliding 24 pixels. Under reduced motion, knob and glyph transitions are removed entirely.

## §4 Tiles, peek and case card

Each floating tile has an invisible button label projected over its position, 13 pixels weight 700, with 2 by 6 pixel padding and a 6 pixel radius, plus a quieter 13 pixel caption label that never takes pointer events. Hovering a tile raises a peek card: 300 pixels wide, 8 pixels padding, 18 pixel radius, a media placeholder, and a caption row with a title and an uppercase 10.5 pixel subtitle. The peek follows the tile, ignores pointer events, and its media can play a labelled looping placeholder clip. A pool credit line in 12 pixel muted type fades in over 400 milliseconds ease when relevant and out again.

Clicking a project tile opens the modal case card over a scrim. The scrim fades to rgba(8, 18, 26, 0.46) over 300 milliseconds ease. The card is width max-content capped at the viewport minus 32 pixels, 12 pixels padding, 26 pixel radius, a 30 pixel gap between media and body, opening with opacity over 220 milliseconds ease and transform over 500 milliseconds cubic-bezier(0.2, 0.85, 0.25, 1), visibility switching instantly on open and after a 500 millisecond delay on close. The body holds a 34 pixel title, 15 pixel summary, fact chips and tool chips as 32 pixel pills with neumorphic shadows, and a 44 pixel pill link that scales slightly on hover over 200 milliseconds ease. A 32 pixel circular close button sits 18 pixels from the top and right. Under 760 pixels the card stacks vertically at full width minus 32 pixels, media on top, title at 28 pixels.

The three fictional projects, each with year, category, role, tools, status and a one-line summary:

1. Parcel Dash, 2026, individual project, founder, designer and developer. Tools: design tool, code assistant, app framework. Status: mobile, in testing. Line: a location-based running game that turns real-world movement into delivery missions, built solo from concept to backend.
2. Interview Ready, 2026, founding designer and engineer for mobile. Tools: design tool, code assistant, app framework, 3D library. Status: two mobile platforms. Line: a practice companion for job interviews; designed and built the mobile app and rebuilt its homepage.
3. Dream Sand, 2024, individual project, interface designer. Tools: design tool, 3D modelling, code editor. Status: mobile plus a wearable sensor. Line: a mobile app and wearable that use machine analysis to visualise, record and analyse dreams.

## §5 Rooms: about, playground, guestbook and cases

Clicking the about, playground or a case tile dives into a room: a full-screen panel over the pool that fades in over 400 milliseconds ease, visibility delayed 400 milliseconds on the way out. Rooms scroll internally with pinch-zoom allowed, carry an eyebrow, a 28 pixel title, 17 pixel body text at line-height 1.6 capped at 60 characters, statistic blocks with 48 pixel numerals, chip rows, image rows, link lists and a next-project panel with 24 pixel radius whose shadow inverts on hover over 300 milliseconds ease. Case rooms add a hero well with 36 pixel radius and inset shadows, a 136 pixel app-icon placeholder at 24 percent radius, two-column problem and solution cards, numbered lists, a statistics row, and a four-column metadata grid that becomes two columns in the compact layout.

The about room presents a portrait placeholder, a short biography in fictional terms, education and experience rows with icon placeholders, social marks as 46 pixel circles that lift on hover over 350 milliseconds cubic-bezier(0.25, 1, 0.5, 1), and a resume link card. The playground room is a grid of small experiments with overlay captions that rise 6 pixels and fade in over 220 milliseconds. Room clips are labelled placeholder panels that play only while visible and only when reduced motion is off; a poster frame shows otherwise.

The guestbook tile opens the say form near the tile: an 18 pixel radius deck-coloured bar with an inset-shadowed input, width the smaller of 320 pixels and 58 percent of the viewport, minimum height 44 pixels, 16 pixel text, placeholder inviting the visitor to leave a line on the water, maximum 60 characters, and an accent send button. The form fades in over 200 milliseconds ease, visibility delayed 200 milliseconds on close. Submitting floats the line on the water as a cloud-like label; at most six guest lines share the surface, each hiding with a time constant of 0.25 seconds when displaced. Nothing is sent to a server in this replica.

## §6 View transitions and language change

Changing language uses a view transition when available: old and new root snapshots cross-fade over 1200 milliseconds with cubic-bezier(0.45, 0, 0.55, 1). The alternate language reflows the display and sans stacks to rounded second-script faces and repaints tile art text. Theme change, by contrast, is instant at the token level; only the knob and glyphs animate.

## §8A Motion Table

Trust order is CDP rendered first, then CSS measured, then JS literal. Library means the measured implementation approach; every row also names a free alternative with the same values. Reduced-motion fallback is per row where the measured code defines one; otherwise content appears in its final state with no transition.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Scroll behaviour | Source | Library and free alternative |
|---|---|---|---|---|---|---|---|
| 1 | Pool canvas, scene ready | Opacity 0 to 1 | 900ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | None; home never scrolls | CDP, captured in media-blocked and long-wait variants | CSS transition; free alternative is the same CSS transition |
| 2 | Theme knob, click switch | TranslateX 0 to 28px, 24px on small screens | 500ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS; click reached in capture but transition not recorded | CSS transition; free alternative is the same CSS |
| 3 | Sun and moon glyphs, theme click | Rotate and opacity cross-fade | Transform 600ms, opacity 400ms | cubic-bezier(0.25, 1, 0.5, 1) and ease | None | CSS | CSS transition; free alternative is the same CSS |
| 4 | Language knob and labels, click switch | TranslateX 0 to 28px; label colour swap | 350ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1); colour ease | None | CSS; click reached in capture but transition not recorded | CSS transition; free alternative is the same CSS |
| 5 | Logo mark, hover | Scale up slightly and back | 250ms, delay 0ms | ease | None | CSS | CSS transition; free alternative is the same CSS |
| 6 | Case card, tile click | Opacity 0 to 1, transform settle; close reverses with visibility delayed 500ms | Opacity 220ms, transform 500ms | ease and cubic-bezier(0.2, 0.85, 0.25, 1) | None; modal over pool | CSS | CSS transition; free alternative is WAAPI with identical keyframes |
| 7 | Scrim, card open and close | Opacity 0 to 1 over rgba(8, 18, 26, 0.46) | 300ms, delay 0ms | ease | None | CSS | CSS transition; free alternative is the same CSS |
| 8 | Room panel, tile click and back | Opacity 0 to 1; visibility delayed 400ms on close | 400ms, delay 0ms | ease | Room scrolls internally once open | CSS | CSS transition; free alternative is the same CSS |
| 9 | Guestbook form, tile click and submit or dismiss | Opacity 0 to 1; visibility delayed 200ms on close | 200ms, delay 0ms | ease | None | CSS | CSS transition; free alternative is the same CSS |
| 10 | Pool credit line, scene state change | Opacity 0 to 1 and back | 400ms, delay 0ms | ease | None | CSS | CSS transition; free alternative is the same CSS |
| 11 | About cards and social marks, hover | Lift transform and back | 350ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | Inside scrolling room | CSS | CSS transition; free alternative is the same CSS |
| 12 | Case link pill, hover | Scale slightly and back | 200ms, delay 0ms | ease | None | CSS | CSS transition; free alternative is the same CSS |
| 13 | Playground overlay caption, hover | Opacity 0 to 1, translateY 6px to 0 | Opacity 220ms, transform 220ms | ease | Inside scrolling room | CSS | CSS transition; free alternative is the same CSS |
| 14 | Next-project panel, hover | Shadow from raised to inset | 300ms, delay 0ms | ease | Inside scrolling room | CSS | CSS transition; free alternative is the same CSS |
| 15 | Language change, switch click | Root snapshot cross-fade | 1200ms, delay 0ms | cubic-bezier(0.45, 0, 0.55, 1) | None | CSS view-transition rule | View Transitions API; free alternative is an instant swap with the knob animation only |
| 16 | Name reveal, scene start | Three text lines rise and appear in sequence | Delay 550ms, step 420ms per line, rise 700ms per line | Ease-out cubic | None | JS constants | Custom shader and script timeline; free alternative is a 2D canvas or DOM text with the same timing |
| 17 | Floor name and logo alternation, ambient | Name turns to logo mark and back | Hold 3500ms, turn 500ms | Linear mix | None | JS constants | Custom script; free alternative is a CSS opacity cross-fade with the same hold and turn |
| 18 | Tile arrival, scene start | Tiles fall from height 2.3 plus 0.35 per index modulo three, spinning, to floating rest | Delay 300ms plus 130ms per index, gravity 7.5 | Physics, no easing curve | None | JS constants; skipped under reduced motion | Custom physics over a 3D library; free alternative is a 2D canvas physics sketch with the same constants |
| 19 | Water ripples, pointer stir and tile motion | Ripple expands and decays over its life | Life 4500ms, wave speed 1.17, chop scale 1.7 | Simulation, no easing curve | None | JS constants | GPU water simulation in a 3D library; free alternative is a fragment-shader ripple plane with the same life and speed |
| 20 | Cloud drift, ambient | Clouds cross the water and fade | Spawn every 450 to 850ms under three clouds, else 1100 to 2700ms; fade 0.5; speed factor 0.4 under reduced motion | Linear drift | None | JS constants | Custom script; free alternative is CSS-animated blurred shapes with the same spawn rhythm |
| 21 | Room diagram pulse rings, room open | Ring radius 44 to 110, opacity 0.5 to 0, looping | 1600ms per ring, stagger 800ms, infinite | Ease-out, recorded as a named power ease in the bundle | Inside scrolling room | JS literal | GSAP-style timeline; free alternative is WAAPI with the same radius, opacity and stagger |
| 22 | Room diagram speech bubble, room open | Scale 0.6 to 1, opacity 0 to 1, bob up 14px and back, then shrink to 0.85 and fade | In 300ms, bob 140ms twice, out 200ms | Back-out and power eases as named in the bundle | Inside scrolling room | JS literal | GSAP-style timeline; free alternative is WAAPI keyframes with identical values |
| 23 | Room diagram route drawing, room open | Route path draws along its length with a marker following | 1300ms and 800ms segments, with 120 to 320ms detail tweens | Sine in-out and power in-out as named in the bundle | Inside scrolling room | JS literal | GSAP-style timeline; free alternative is stroke-dashoffset WAAPI with the same durations |

Filled rows: 23 of 23 carry a measured or rendered duration or a measured physical constant set. Only row 1 is CDP-rendered; the rest are CSS-measured or JS-literal, because the headless capture could not keep the scene interactive long enough to record the remaining transitions, and the water simulation emits no discrete events. That limit is recorded here rather than smoothed over.

## Responsive

The scene is aspect-driven. Wide layouts spread the six tiles across the pool; tall layouts stack them in two loose columns with the about tile high, the playground low and the guestbook mid-height. Under 859.98 pixels the logo shrinks to an 18 pixel mark at 14 pixel offsets, both switches shrink to 54 by 30 pixels with 24 pixel knob travel, and room type steps down to the 34, 23, 16 and 12 pixel scale. Under 759.98 pixels the case card stacks vertically. The guestbook input caps at 58 percent of viewport width. Touch is first-class: the canvas takes touch-action none, dragging stirs water, a tap picks a tile, and rooms allow pinch-zoom while scrolling. A phone-class device check in the script lowers pixel ratio through steps of 2, 1.5, 1.25 and 1 to hold frame rate.

## What does not exist

- No scrolling home page, no hero headline in the document flow, no navigation menu and no footer. The pool is the whole home screen.
- No server guestbook in this replica: lines float locally and vanish on reload. Nothing is posted, stored or moderated.
- No real project imagery, portrait, resume file or social profile. Every tile, icon and room image is a labelled placeholder, and outbound links point to placeholder destinations.
- No contact form beyond the guestbook line, no newsletter, no search and no filtering. Six tiles are the whole map.
- No audio. The pool is silent; do not add splash sounds or ambient loops.
- No fallback document version of the portfolio. Without WebGL2 there is only the fallback message, plus the screen-reader heading and paragraph.

## Build

Build as one fixed scene with a WebGL2 canvas, a pointer-transparent interface layer, and DOM controls for logo, theme, language, tile labels, peek, scrim, case card, guestbook form and rooms. Render the pool basin, tiled deck, water surface with a ripple simulation, floating squircle tiles with canvas-painted placeholder art, drifting cloud masks and floor text that alternates between name and logo mark. Use the measured constants: basin 3.1 by 2.3 units, depth 1.5, simulation grid 344, drop strength 2.3, ripple life 4500 milliseconds, tile size 0.4, gravity 7.5, drift damping 0.972 and at most seven loose blocks. A free 3D library is the measured approach; a fragment-shader water plane with DOM tiles is the free alternative if a full scene graph is unavailable, keeping the same timings and constants.

State machine: pool, peek on hover, case card modal, room open, guestbook open. Escape closes the topmost layer and returns focus to the tile label that opened it. Theme and language persist in local storage and initialise from system preference, stored choice and address in that order of specificity. Reduced motion is read once at start and also honoured live: no tile fall, name already revealed, clouds at 0.4 speed, clips paused on posters, knob transitions removed. Pixel ratio steps down through 2, 1.5, 1.25 and 1 if frame rate sags.

## Verify

- Header check: fictional title, exact source address with no trailing slash added, official site type, author and five tags on one line.
- Sanitisation sweep: no real person, project, school, employer or city name outside the source address; fictional names only; reserved example address never ends a sentence.
- Scene check: canvas fades in over 900 milliseconds, six tiles fall with 130 millisecond stagger or rest immediately under reduced motion, name reveals in three lines after 550 milliseconds, floor alternates every 3.5 seconds with a 500 millisecond turn.
- Interaction check: dragging stirs ripples that live about 4.5 seconds, hover raises the 300 pixel peek, click opens the case card with 220 and 500 millisecond opening, scrim at 300 milliseconds, escape closes in stack order.
- Chrome check: theme knob travels 28 pixels over 500 milliseconds, language knob over 350 milliseconds, language change cross-fades over 1200 milliseconds where supported, small-screen switches travel 24 pixels.
- Room check: rooms fade over 400 milliseconds, scroll internally, clips play only while visible and never under reduced motion, guestbook accepts at most 60 characters and floats the line locally.
- Fallback check: with WebGL2 disabled, only the fallback message and screen-reader text appear; with reduced motion, no fall, no reveal animation and no knob transition.
- Honesty check: only the canvas fade is claimed as rendered capture; every other row stays labelled CSS or JS, and the capture timeouts are not hidden.

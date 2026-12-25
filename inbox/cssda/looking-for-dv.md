---
title: Lamplit Room
sourceUrl: https://nesterov.space/
siteType: Portfolio
author: agot
tags: interactive-room, canvas-portfolio, playful-ui, dark, object-exploration
---

# Lamplit Room

## Role

You are a senior creative developer building a single-screen interactive portfolio that behaves like a small explorable room rather than a scrolling page. You are comfortable with a full-viewport canvas scene, hand-tuned CSS keyframe work, custom cursors, layered modal objects, and the discipline of keeping every piece of chrome pinned to the edges of the browser so the room itself stays the hero.

## Goal

Build "Lamplit Room", a fictional portfolio for Tomas Vale, a creative developer and interface designer. The whole experience fits inside one viewport with no page scroll. A visitor arrives through a short retro television loading screen, lands in a dim lamplit room rendered on canvas, and explores by hovering and clicking objects: a television, a stack of video tapes holding the project work, a pager holding the contact details, a notebook of personal objects, a polaroid of memories, and a small set of paper keepsakes. Edge-pinned text carries the name, the role, the availability status, and the controls. Every object opens as a physical thing that flies, settles, wobbles, or buzzes into place, and every close action puts the object back rather than merely hiding it.

## Rules

- One viewport, no scroll: the document is exactly the height of the window, overflow hidden, overscroll disabled. Nothing on this site scrolls except the tiny text line inside the pager screen.
- The room is a canvas scene. All project, contact, memory, and keepsake content lives in layered overlays above the canvas, never in a conventional page flow.
- All copy is fictional and written for Tomas Vale. Every photograph, tape cover, object image, and video is a labelled placeholder; never reproduce a real person's likeness, a real project screenshot, or a real brand mark.
- Text chrome is pinned to the four edges of the browser with a consistent inset. The centre of the screen belongs to the room.
- Motion is physical and slightly imperfect: overshoot easings, small rotations, tape glitches, a buzzing pager, a wobbling sticker. Nothing moves with a flat corporate fade alone.
- Custom hand-drawn cursors are part of the interface: a magnifier over explorable areas, a magnifier with a minus sign when zoomed in, a hand over the lamp, and a round badge cursor over hot objects.
- Sound and tilt are opt-in toggles that start off. The camera or microphone is never requested without an explicit click, and the interface must state plainly that nothing is recorded.
- Keyboard support is mandatory: Escape always steps back one layer toward the room, arrow keys move between tapes and pager contacts, and every overlay is a labelled dialog.
- Respect reduced motion even though the reference build ships no reduced-motion stylesheet branch: provide the fallback described in the motion section so the room remains fully usable with animation removed.
- No prices, no currency, no client logos, no testimonials. This is a personal room, not a sales page.

# Replica Specification

## §1 Palette and type

The palette is a warm near-black room lit by one amber lamp. Measured values:

- Room background: #070605, with deeper shadow panels at #0c0907 and #1d1712.
- Primary text: #ffffff. Dimmed text is white at fifty-five percent opacity.
- Lamp accent: #ffcf8a. Gold details use #d7a945, #f7e3a1, #f4d785, and #b8852a.
- Paper and card stock: #f3eee3, #fbf7ee, #f6eedc, #efe3c8, #ebdfc4, #e4d6b8, and #f1e4cc.
- Aged paper edges and tape labels: #c8b28b, #bfa77f, #d2b077, #dcbd86, and #8a6a4a.
- Wood and leather browns: #2a1d12 as the dominant dark brown, #3a2a1c, #33271c, #5c4834, and #6b4a2c.
- Signal red for stamps and recording dots: #b0321c.
- Pager screen green: a pale #eaffef wash with a bright #d4ff8a indicator light.
- Glitch fringes pair a translucent red against a translucent cyan; keep them as rgba overlays, never as flat palette colours.

Typography uses three voices. The interface voice is a clean grotesque sans in the Inter family at weight 500, mostly 13px with a 1.2 line height, pinned to the edges. The handwriting voice is a casual marker hand in the Gochi Hand family, used for captions, sticky notes, tape labels, and anything that should feel written on the object itself. The terminal voice is a pixel monospace in the VT323 family, used inside the loader, the television on-screen display, and the pager screen. A fourth display grotesque in the Space Grotesk family at weights 400, 500, and 700 carries the larger name and status lines. Edge text sizes cluster at 10px, 11px, 12px, 13px, 17px, 19px, 20px, 24px, 26px, 27px, 28px, and 30px; object-internal text scales from the object width with calc expressions so a tape label grows with the tape.

## §2 The room canvas

A single fixed canvas fills the viewport, using dynamic viewport height units so mobile browser chrome does not crop the room. It renders a dim interior: a desk area, a lamp that can be switched on and off, a television, shelves and objects that act as hotspots. The canvas has touch-action none and text selection disabled, because dragging and tapping are exploration gestures. Hovering an explorable region shows the magnifier cursor; clicking zooms the camera toward that region, and the cursor gains a minus sign to signal that the next click steps back. Hovering the lamp shows the hand cursor, because the lamp is a toy, not a destination. Hovering a hot object hides the system cursor entirely and shows a round badge that follows the pointer with a short label such as "Explore the television" or "Check out the project". A small action hint appears near the pointer for the current hotspot and fades in and out in 180ms.

The scene is rendered with a requestAnimationFrame loop and hand-rolled easing; there is no animation library. One cubic ease-in-out function of the form four times t cubed, mirrored in the second half, drives camera moves. Tilt, when enabled, parallaxes the room gently with device orientation or pointer position. Sound, when enabled, adds soft object noises; both toggles live in the edge chrome and start off.

## §3 Loader: the television search

Before the room appears, a loader styled as an old television auto-search covers the screen. It shows a channel readout in the pixel font, a row of progress cells that fill one by one, and a status line that cycles through searching states. The progress cells change background in 150ms steps with no easing, like a tuner locking on. When loading completes, the loader fades out over 450ms with ease, and the edge interface items rise in with the uiOn keyframe: opacity from zero to one over 700ms with cubic-bezier(0.2, 0.7, 0.2, 1), staggered by an index custom property at 50ms per item, backwards fill so nothing flashes before its turn. Interface items without a stagger index instead fade over 1200ms with ease after a 200ms delay. A thought line near the top fades in over 1200ms with ease after a 200ms delay, its characters arriving one by one as described in the motion table.

## §4 Edge chrome: name, status, skills, controls

Four edge zones frame the room with a 20px inset. Top left carries the name as a guessing game: the surname is masked with underscore slots, and letters pop into the slots one at a time with the letterPop keyframe, dropping from above at 2.2 times size, rotated minus fourteen degrees, blurred, then settling over 1100ms with cubic-bezier(0.2, 0.9, 0.25, 1.3). Once settled, the letters ease their colour over 1600ms, and the completed name carries a slow gold shine sweeping across it every 3200ms linear, infinite. Top right carries small links and the legal notice trigger. The left and right sides carry vertical side labels. Bottom zones carry the availability status, a skills line, the memories trigger, and the sound and tilt toggles.

The status line reads as an open-for-work message whose final word quietly swaps every few seconds. Each swap runs the swapGlitch keyframe for 380ms in steps(1): the word slices horizontally with clip-path insets, shifts a few pixels left and right, and splits into red and cyan text shadows before resolving. A small status dot pulses with the pulse keyframe, opacity dipping to a quarter at the midpoint of a 2400ms ease-in-out infinite cycle. The sound toggle shows a tiny waveform of bars; when sound is on, the bars run the wave keyframe at 1600ms ease-in-out infinite, the second bar offset by a negative 400ms delay so the wave travels. The toggle icons cross-fade in 300ms.

## §5 Memories polaroid

A memories trigger in the edge chrome shows a small polaroid thumbnail that scales on hover over 400ms with cubic-bezier(0.2, 0.9, 0.3, 1.4), inside a container that itself transforms over 350ms with cubic-bezier(0.2, 0.9, 0.3, 1.3). Arrows beside it nudge over 300ms with ease. When a new memory lands, the photograph runs memLand: from 1.5 times scale rotated minus twelve degrees to rest over 700ms with cubic-bezier(0.2, 0.9, 0.3, 1.5), while its caption label bumps with the bump keyframe over 900ms, flashing the accent colour and lifting four pixels. Opening the memories view flies a copy of the photograph across the screen: transform over 950ms with cubic-bezier(0.55, 0, 0.25, 1), fading out over 250ms with ease after an 800ms delay as it lands in the gallery. Inside the gallery, a develop effect washes the photograph from a dark brown #3a2c20 through #6a5236 to clear over 2600ms ease-out after a 550ms delay, like a print developing in a tray. Gallery controls sit centred at the bottom; their arrows transform in 200ms, and the controls fade to a hint state in 150ms while the visitor is zoomed.

## §6 The tape shelf: projects as video tapes

Projects live on a shelf of video tapes. Clicking the shelf opens the tape layer: a dim backdrop fades in over 400ms with ease, side panels slide with translate over 500ms cubic-bezier(0.5, 0, 0.8, 0.4) and opacity over 300ms, then settle open with translate over 600ms cubic-bezier(0.2, 0.9, 0.3, 1) after a 350ms delay. The tape case itself arrives from below with transform over 750ms cubic-bezier(0.2, 0.9, 0.3, 1.1) and opacity over 150ms. The tape inside the case then slides up over 600ms with cubic-bezier(0.25, 0.8, 0.3, 1.04) after a 620ms delay, so the sequence reads as case first, tape second. A handwritten label names the project, and a round sticker button invites the visitor to play the site; the sticker scales on hover over 350ms with cubic-bezier(0.3, 1.6, 0.5, 1) with a shadow easing over 300ms, and periodically wobbles with stickWob over 1700ms ease-in-out, rotating through 3.2 degrees, minus 1.6 degrees, and 0.6 degrees before rest. A tip under the case tells the visitor to tap the cover to read the project notes, fading in over 250ms. Previous and next buttons and a put-it-back close button fade in over 300ms with ease; their own hover opacity changes in 200ms.

Flipping the cover reveals the sleeve notes: a short fictional project summary, the role, and the stack, all written for invented projects with placeholder cover art. Launching a project plays a launch sequence: the side panels translate away over 750ms with cubic-bezier(0.5, 0, 0.8, 0.4), the case closes down over 800ms with cubic-bezier(0.45, 0, 0.75, 0.45), and a video layer opens. Returning reverses the choreography with a 720ms cubic-bezier(0.2, 0.8, 0.3, 1) case move and side panels delayed by 60ms. Small tape adjustments have their own timings: a pull-out at 320ms cubic-bezier(0.4, 0, 0.2, 1), a settle at 500ms cubic-bezier(0.3, 0.8, 0.3, 1), a tuck at 260ms cubic-bezier(0.5, 0, 0.75, 0.4), and a slide-out at 550ms cubic-bezier(0.25, 0.8, 0.3, 1.08). Zooming into the open case takes 400ms with cubic-bezier(0.2, 0.8, 0.3, 1) while the tape fades in 150ms. A snap state removes transitions entirely so the case can be repositioned instantly between states without visible sliding.

## §7 The television and video layer

The television in the room can be switched on, channel-surfed, and used as the project player. Switching channels runs the vhs keyframe for 500ms in steps(1): the picture slices, shifts up to five pixels, and fringes red and cyan like a tracking error. A miniature television keepsake floats with objFloat over 5500ms ease-in-out infinite, drifting up seven pixels and rotating between minus 1.5 and plus 1 degree. Its screen image jitters with mtJitter over 4000ms in steps(1) infinite, mostly still with two brief two-pixel shakes near the midpoint; a rolling bar crosses it with mtRoll over 3200ms linear infinite; the glare flickers with mtFlicker over 2600ms in steps(1) infinite, dipping opacity at the thirty-one and seventy-two percent marks. A tip card attached to the television appears after a 900ms delay, transforming over 500ms with cubic-bezier(0.2, 1.5, 0.4, 1), then wobbles with tipWob over 1600ms ease-in-out starting at 1450ms; dismissing it drops the card away over 550ms with cubic-bezier(0.5, 0, 0.8, 0.5) and a fade delayed by 100ms.

The video layer is a modal dialog with a centred player box. It fades in over 350ms with ease, the box rising with transform over 450ms cubic-bezier(0.2, 0.9, 0.3, 1.05) and opacity over 300ms. The video itself is a placeholder element with native controls, playsinline, and preload none, so nothing downloads until the visitor presses play. Closing reverses the fade and delays the visibility change by the full 350ms so the fade-out is visible. Player navigation fades in 300ms, its buttons in 200ms. One playful state lets the visitor appear on the television through their own camera, only after an explicit click, with copy stating that nothing is recorded and a clear stop control; the feed never leaves the device.

## §8 The pager: contacts

Contacts live on a pager. Opening it fades the backdrop over 400ms with ease while the pager rises with transform over 750ms cubic-bezier(0.2, 0.9, 0.3, 1.15) and opacity over 200ms. On arrival the pager buzzes: pagerBuzz over 500ms linear, two iterations, translating three pixels side to side with a sub-degree rotation, while its indicator light blinks with pgLed over 500ms in steps(1) for six iterations. The LCD screen shows a heading, an index counter, and a scrolling line; long lines scroll with pgScroll over 6000ms linear infinite alternate, holding at both ends, and a block cursor blinks with pgBlink over 1000ms in steps(1) infinite. Four physical buttons sit on the pager body at percentage positions: previous, next, and copy on the lower row, and a further previous control near the top right. Copying a contact writes it to the clipboard and confirms on the LCD. Closing drops the pager with transform over 550ms cubic-bezier(0.55, 0, 0.8, 0.4) while the backdrop fades after a 350ms delay. Fictional contact entries cycle through an email address at hello@lamplit-room.example for general enquiries, a messaging handle, and a professional network profile, each labelled as a placeholder destination.

## §9 Notebook and paper keepsakes

A notebook layer lists personal objects, each with a placeholder photograph and a handwritten title in the spirit of small room artefacts: a game cartridge, a vinyl record, a cap, a tote bag, a flower, a basketball, a lucky cat figure. The layer backdrop fades over 450ms with ease; items transform over 300ms with cubic-bezier(0.2, 0.9, 0.3, 1.3) on hover; close and action buttons fade in 250ms with ease, and during the opening animation those buttons have transitions disabled so they do not chase the sheet. In list mode the sheet itself fades over 250ms and transforms over 300ms with cubic-bezier(0.2, 0.8, 0.3, 1). A spinning record image rotates a full turn over 14000ms linear infinite.

Paper keepsakes open in their own layer. The backdrop fades over 600ms with ease after a 350ms delay. A polaroid print first appears tilted with transform over 450ms cubic-bezier(0.5, 0, 0.75, 0) and opacity over 300ms delayed 150ms, then opens flat over 950ms with cubic-bezier(0.2, 0.9, 0.3, 1.12). Floating paper objects idle with objFloat over 5500ms ease-in-out infinite and fade or transform in 250ms and 300ms when toggled. A gold-foil keepsake arrives late and grandly: opacity over 300ms and transform over 800ms with cubic-bezier(0.2, 0.9, 0.3, 1.15), both delayed 1150ms. Other keepsakes follow at a 1250ms delay with transform over 800ms cubic-bezier(0.2, 0.9, 0.3, 1.25) and opacity over 450ms. Action buttons under the keepsakes fade in over 500ms with ease after an 1800ms delay, so the objects land before the controls appear. A tag label fades in 350ms with ease and its icon transforms over 450ms with cubic-bezier(0.2, 0.8, 0.2, 1).

## §10 Legal notice and small print

A legal trigger in the edge chrome opens an intellectual property notice card explaining, in fictional terms, that the objects in the room are personal keepsakes and that placeholder artwork stands in for anything not owned outright. The layer fades in 350ms with ease and the card rises with transform over 450ms cubic-bezier(0.2, 0.9, 0.3, 1.1). A clock in the corner shows a fictional city time ticking each second, and an Escape hint reminds the visitor how to step back to the room. When the gallery, tape layer, notebook, or video player is open, the gallery controls and edge items dim with 200ms ease fades so attention stays on the open object.

## §8A Motion Table

Capture honesty: there was no live browser observation for this build. Values below come from a rendered animation capture of the reference page plus measured stylesheet and script values. The rendered capture recorded 706 animation events in the standard load-and-scroll variant; excluding one page-shell fade, 705 are genuine interface motion, dominated by the thought-line characters and the status word glitch. States that need a click, such as the tape launch, pager buzz, and video layer, were not triggered during capture and are labelled CSS-measured from the stylesheet. The canvas camera moves are script-driven and labelled JS-measured. Where the capture and stylesheet disagree on easing for the entrance, both are stated.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Load complete | Edge interface items, opacity | 0 to 1 | 700ms, delay index times 50ms, items at 0ms to 300ms | cubic-bezier(0.2, 0.7, 0.2, 1) in CSS; capture reported linear | CDP |
| Load complete | Non-staggered interface items, opacity | 0 to 1 | 1200ms, delay 200ms | ease | CSS |
| Load complete | Thought line, opacity | 0 to 1 | 1200ms, delay 200ms | ease | CDP |
| Thought line typing | Each character, opacity filter transform | hidden blurred offset to rest | 350ms, stagger 9ms steps up to 297ms | ease for opacity and filter, cubic-bezier(0.2, 0.8, 0.2, 1) for transform | CDP |
| Status word swap, every few seconds | Status word, clip-path translate text-shadow | sliced fringed to clean | 380ms | steps(1) | CDP |
| Always | Status dot, opacity | 1 to 0.25 to 1 | 2400ms infinite | ease-in-out in CSS; capture reported linear | CDP |
| Name reveal | Surname letters, transform opacity filter | raised 2.2x rotated blurred to rest | 1100ms | cubic-bezier(0.2, 0.9, 0.25, 1.3) | CSS |
| Name settled | Surname letters, colour | accent to white | 1600ms | ease | CSS |
| Name complete | Name, background-position gold shine | 100 percent to minus 150 percent | 3200ms infinite | linear | CSS |
| Sound on | Waveform bars, opacity | 1 to 0.35 to 1 | 1600ms infinite, second bar delay minus 400ms | ease-in-out | CSS |
| Hover | Memories container, transform | rest to lifted | 350ms | cubic-bezier(0.2, 0.9, 0.3, 1.3) | CSS |
| Hover | Memories photograph, transform | rest to scaled | 400ms | cubic-bezier(0.2, 0.9, 0.3, 1.4) | CSS |
| New memory | Photograph, transform | 1.5x rotated minus 12deg to rest | 700ms | cubic-bezier(0.2, 0.9, 0.3, 1.5) | CSS |
| New memory | Caption label, colour transform | accent raised 4px to rest | 900ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS |
| Open memories | Flying photograph, transform opacity | thumbnail to gallery, fade at end | 950ms, fade 250ms delay 800ms | cubic-bezier(0.55, 0, 0.25, 1), ease | CSS |
| Gallery open | Photograph develop wash, opacity background | dark brown to clear | 2600ms, delay 550ms | ease-out | CSS |
| Open tape layer | Backdrop, opacity | 0 to 1 | 400ms | ease | CSS |
| Open tape layer | Side panels, translate opacity | off-canvas to open | 600ms delay 350ms, opacity 350ms delay 350ms | cubic-bezier(0.2, 0.9, 0.3, 1), ease | CSS |
| Open tape layer | Tape case, transform opacity | below to rest | 750ms, opacity 150ms | cubic-bezier(0.2, 0.9, 0.3, 1.1), ease | CSS |
| Open tape layer | Tape in case, transform | seated to raised | 600ms, delay 620ms | cubic-bezier(0.25, 0.8, 0.3, 1.04) | CSS |
| Hover | Sticker button, transform shadow | rest to scaled | 350ms, shadow 300ms | cubic-bezier(0.3, 1.6, 0.5, 1), ease | CSS |
| Idle prompt | Sticker, rotate wobble | 0 to 3.2 to minus 1.6 to 0.6 to 0 degrees | 1700ms | ease-in-out | CSS |
| Launch project | Side panels, translate | open to away | 750ms | cubic-bezier(0.5, 0, 0.8, 0.4) | CSS |
| Launch project | Tape case, transform | rest to closed down | 800ms | cubic-bezier(0.45, 0, 0.75, 0.45) | CSS |
| Return from project | Tape case and panels, transform translate | away to open | 720ms, panels delay 60ms | cubic-bezier(0.2, 0.8, 0.3, 1) | CSS |
| Tape adjustment | Tape pull-out, settle, tuck, slide-out, transform | seated variants | 320ms, 500ms, 260ms, 550ms | cubic-bezier(0.4, 0, 0.2, 1), cubic-bezier(0.3, 0.8, 0.3, 1), cubic-bezier(0.5, 0, 0.75, 0.4), cubic-bezier(0.25, 0.8, 0.3, 1.08) | CSS |
| Channel change | Television picture, clip-path translate shadow | sliced fringed to clean | 500ms | steps(1) | CSS |
| Always | Floating objects, transform | rest to up 7px rotated 1deg | 5500ms infinite | ease-in-out | CDP |
| Always | Record disc, rotate | 0 to 360 degrees | 14000ms infinite | linear | CSS |
| Always | Mini television jitter, roll, glare | still with brief shakes and flicker | 4000ms, 3200ms, 2600ms infinite | steps(1), linear, steps(1) | CSS |
| Television tip | Tip card, transform opacity then wobble | hidden to shown, wobble after | 500ms delay 900ms, wobble 1600ms delay 1450ms | cubic-bezier(0.2, 1.5, 0.4, 1), ease-in-out | CSS |
| Open video | Video layer and box, opacity transform | hidden to shown | 350ms, box 450ms | ease, cubic-bezier(0.2, 0.9, 0.3, 1.05) | CSS |
| Open pager | Pager, transform opacity | below to rest | 750ms, opacity 200ms | cubic-bezier(0.2, 0.9, 0.3, 1.15), ease | CSS |
| Pager arrival | Pager buzz, translate rotate | rest to shaken to rest, twice | 500ms, 2 iterations | linear | CSS |
| Pager arrival | Indicator light, opacity | off to on blink, six times | 500ms, 6 iterations | steps(1) | CSS |
| Pager line long | LCD text, transform scroll | start to end and back | 6000ms infinite alternate | linear | CSS |
| Always | LCD cursor, opacity blink | on to off | 1000ms infinite | steps(1) | CSS |
| Close pager | Pager, transform opacity | rest to below | 550ms, backdrop delay 350ms | cubic-bezier(0.55, 0, 0.8, 0.4), ease | CSS |
| Open notebook | Backdrop and items, opacity transform | hidden to shown | 450ms, items 300ms | ease, cubic-bezier(0.2, 0.9, 0.3, 1.3) | CSS |
| Open keepsakes | Polaroid, transform opacity | tilted to flat | 950ms, opacity 250ms | cubic-bezier(0.2, 0.9, 0.3, 1.12), ease | CSS |
| Open keepsakes | Gold keepsake, opacity transform | hidden to shown | 800ms, delay 1150ms | cubic-bezier(0.2, 0.9, 0.3, 1.15) | CSS |
| Open keepsakes | Other keepsakes, opacity transform | hidden to shown | 800ms, delay 1250ms | cubic-bezier(0.2, 0.9, 0.3, 1.25) | CSS |
| Open keepsakes | Action buttons, opacity | 0 to 1 | 500ms, delay 1800ms | ease | CSS |
| Hover hotspot | Action hint, opacity transform | hidden to shown | 180ms | ease | CSS |
| Click hotspot | Canvas camera, position scale | room view to object view | script-timed, hand-rolled cubic ease-in-out | cubic in-out function | JS |
| Loader | Progress cells, background | empty to filled per cell | 150ms per step | none stated | CSS |
| Loader done | Loader, opacity | 1 to 0 | 450ms | ease | CSS |

Reduced-motion fallback to implement: under a reduced-motion preference, disable the glitch, wobble, buzz, float, spin, shine, jitter, and pulse keyframes, replace overshoot transforms with 150ms opacity fades, keep the loader cells as a plain progress bar, and keep every overlay reachable and closable with the same buttons and Escape behaviour. The reference stylesheet contains no reduced-motion branch, so this fallback is an addition, stated honestly rather than presented as measured.

Library note: no animation library is used. The room is canvas plus requestAnimationFrame with one hand-written cubic easing function, and all overlay motion is CSS transitions and keyframes. A free alternative for builders who prefer a library is the Web Animations API for the overlay choreography, keeping the same durations and easings; do not add a heavy framework for this single screen.

## Responsive

Breakpoints measured in the stylesheet: 1180px, 900px, 700px, 700px portrait, a short landscape rule at 500px height, coarse-pointer rules, coarse-pointer portrait at 700px, and a very small 360px rule. The canvas always fills the viewport, including dynamic height units on mobile, and a rendered mobile pass at 390 by 844 showed no horizontal overflow and no conventional heading element, because the name lives in the edge chrome. On narrow screens the edge inset shrinks, side labels shorten or hide, the tape case and pager scale from viewport width with object-internal text following by calc, and tap targets grow under coarse pointers. In short landscape, vertical chrome compresses so the room keeps its centre. The guessing-name slots, status line, and toggles must never overlap the open object; when an overlay opens on a small screen, the dimming rules for edge items apply first.

## What does not exist

- No scrolling page, no sections below the fold, no footer, no navigation bar with page links.
- No project grid, case-study pages, or text articles; projects exist only as tapes and their sleeve notes.
- No contact form; contacts exist only on the pager with a copy action.
- No prices, no booking, no shop, no newsletter, no social feed.
- No autoplay video and no preloaded video; the player loads nothing until play is pressed.
- No account, no login, no comments, no analytics-driven personalisation in the fictional build.
- No reduced-motion branch in the reference stylesheet; the fallback above is to be added by the builder.
- No light theme; the room is always lamplit dark.

## Build

Build as a single static page: one HTML file, one stylesheet, one script. The script injects the overlay markup, owns the canvas scene and hotspot map, and toggles state classes on the body for gallery, tape-open, notebook, and video-play modes so the stylesheet can dim chrome and sequence object motion. Keep the index custom property pattern for staggered entrances. Placeholder artwork should be generated as simple labelled shapes or gradients with the object name written on them in the handwriting voice, so the build is complete without external images. The video placeholder is a native video element with controls and preload none pointing at no real file until the builder supplies one. Fonts: load the grotesque, handwriting, pixel mono, and display grotesque families with display swap. Keep the whole build dependency-free; canvas, CSS keyframes, and the Web Animations API cover everything measured.

## Verify

- Load the page and confirm the loader search completes, the edge items stagger in at 50ms steps, the thought characters arrive at 9ms steps, and the status word glitches on its swap cycle.
- Click every hotspot: lamp toggles, television channels glitch in 500ms steps, tape case opens with the case-then-tape sequence, pager buzzes twice on arrival, notebook and keepsakes open with their stated delays, and Escape steps back one layer each time.
- Confirm the sticker wobble, floating objects, spinning record, gold shine, and pager cursor run at the table durations, and that closing each object reverses its entrance rather than vanishing.
- Resize through 1180px, 900px, 700px portrait, short landscape, and 360px; confirm no horizontal overflow, no overlap between chrome and open objects, and readable object-internal text.
- Enable reduced motion and confirm glitch, wobble, buzz, float, spin, and shine stop while every object still opens and closes.
- Confirm sound and tilt start off, the camera state asks permission only after a click and states that nothing is recorded, and the video downloads nothing before play.

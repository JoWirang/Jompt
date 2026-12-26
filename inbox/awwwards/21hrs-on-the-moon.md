---
title: One Night on Selene — Lunar Surface Atlas
sourceUrl: https://www.21hrs.space/
siteType: other
author: tole
tags: [immersive, webgl, timeline, space, interactive]
---

# One Night on Selene — Lunar Surface Atlas

## Role

You are a front-end developer and creative technologist building a single-screen, immersive, scroll-and-drag lunar exploration experience. You work with a full-viewport canvas scene, a heads-up display (HUD) frame, a bottom timeline scrubber, and layered story panels. Every visual asset is a labelled placeholder box; you do not fetch real photography, audio, or video.

## Goal

Recreate the feeling of a museum-grade interactive documentary compressed into one viewport: a dark lunar surface fills the screen, a giant display title announces a fictional 21-hour surface stay, the visitor scrolls to "land", then drags across a map, scrubs a 0-to-21-hour timeline, and opens story chapters containing panorama, image, video, and audio placeholders. The page never scrolls like a document — it behaves like an instrument panel. Success means: the scene is always full-bleed, the HUD frame and timeline are always legible, every control feels tactile, and motion is slow, weighted, and cinematic rather than snappy.

## Rules

- Fictional content only. The mission is "Selene-9", the crew are Commander Mara Voss and Pilot Ilya Ren, the landing site is the "Glass Sea Basin". Invent all chapter titles, timestamps, transcripts, and captions. Do not use real mission names, real astronaut names, real agency names, or real place names anywhere.
- All media are labelled placeholder boxes: `[PANORAMA PLACEHOLDER — 360° surface view]`, `[IMAGE PLACEHOLDER — bootprint close-up]`, `[VIDEO PLACEHOLDER — descent camera]`, `[AUDIO PLACEHOLDER — surface radio loop]`. Never hotlink or embed real media.
- Any email or link shown in the interface must use a `.example` address, for example `crew@selene9.example` and `https://selene9.example/credits`.
- No cookie banner, consent dialog, newsletter modal, or tracking prompt of any kind.
- No proprietary font names. Describe type by character only (see §1) and use system or openly licensed equivalents.
- Colour is restricted to the measured palette in §1. Do not invent additional hex values; use opacity variations of palette colours for intermediate tones.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate — never present an estimate as measured.
- The experience must remain usable with sound off, with a keyboard, and on a narrow phone viewport. Sound is opt-in only; nothing autoplays audibly.
- Keep the whole experience in one viewport height (`100dvh`), `overflow: hidden` on the body. There is no page scrollbar; navigation happens through the timeline, the map, and the menu overlay.

# Replica Specification

## §1 Palette and type

Measured palette (six colours; use opacity for everything else):

| Role | Hex | Usage |
|---|---|---|
| Background / void | `#000000` | Page background, canvas clear colour, menu overlay at 90% opacity |
| Primary text / HUD ink | `#fff3ea` | Warm off-white for body text, HUD lines, timeline, compass, viewfinder, hints |
| Progress track | `#dad0c8` | Timeline progress bar fill, muted warm grey |
| Frame corner accent | `#e4b592` | The four viewfinder corner brackets, soft tan, at roughly 40% opacity with screen blend |
| Main title grey | `#d9d9d9` | Giant display title and its flanking rules, neutral light grey |
| Pop / alert red | `#ee1212` | Rare accent: recording dot, active marker pulse, warning micro-labels only |

Type character, two voices only:

1. **Display voice** — a bold geometric sans-serif, weight 700, always uppercase, tight letter-spacing (about `-0.03em` at display sizes, `-0.26px` at small title sizes), line-height 1. Used for the giant title, chapter titles, menu items, and the side labels flanking the intro paragraph. Sizes: giant title `max(80px, 20vw)` capped at `300px` on very wide screens; top title `20px` rising to `26px` at the tablet breakpoint; menu buttons `50px` rising to `100px`; side/centre intro labels `16px` rising to `18px`.
2. **Instrument voice** — a light monospace, weight 300–400, uppercase, `10px`–`12px`, letter-spacing about `-0.1px`. Used for timeline labels, hints, timestamps, coordinates, button labels inside framed controls, and the "best experienced with sound" message at 30% opacity.

A signature texture: nearly all HUD text and frame graphics carry a very slight blur (about `0.5px`, `0.8px` on the giant title), as if seen through a viewfinder or projected. Apply it sparingly so text stays readable; it is a flavour, not a legibility obstacle. Text selection is disabled on HUD chrome.

Layout constants measured from the reference: HUD frame inset `10px` on all sides; frame corner brackets `70px × 70px` on small screens, `150px × 150px` from `768px` up, with a `4px` border and a `10px` radius on the outer corner only; menu button at `top: 30px; left: 30px`; secondary menu cluster at `top: 30px; left: 70px`; timeline container `20px` from the bottom on small screens (`12px` from `768px`), width `calc(100% - 40px)` on small screens and `calc(100% - 370px)` from `768px`, centred horizontally; content column padding `10px` sides on small screens, `20px` from `768px`, and a `1440px` max-width centred column from `1440px` up. Pill buttons use a `50px` radius with a `2px` outline at 60% white. Breakpoints are exactly two: `768px` and `1440px`.

## §2 Preloader

On load, before anything else, show a centred preloader: a small glowing icon (placeholder box labelled `[ICON PLACEHOLDER — lander glyph]`, about `50px` wide) above or inside a `100px × 100px` progress ring, both centred with a translate(-50%, -50%) anchor at viewport centre, with the same slight viewfinder blur. The background is pure palette black; the two canvas layers (foreground scene, background starfield) sit behind it. The preloader fades in over `400ms` (CDP-measured, see §8A) and, once assets report ready, fades out and is removed; the exact fade-out duration was not separately recorded, so reuse `400ms`. Do not show a percentage unless you can drive it from real loading progress; a determinate ring driven by actual asset loading is acceptable, a fake counter is not. While loading, the HUD frame and timeline are present but dimmed/inert so the layout does not jump when the preloader leaves.

## §3 Intro / Landing screen

The first chapter is a title screen over the lunar scene:

- **Giant title**: two or three stacked uppercase words in the display voice, for example "ONE NIGHT / ON SELENE", centred, colour `#d9d9d9`, masked so the lower portion fades into the surface (a vertical mask from solid at 50% to transparent at 90%). The title block sits with its centre around 47–50% of viewport height, shifted up by 80% of its own height.
- **Top title row**: above the giant title, a smaller display-voice line (for example "MISSION SELENE-9 — GLASS SEA BASIN") flanked left and right by `2px` horizontal rules that grow from 0% to 100% width. A mirrored copy of the row may sit below the giant title, rotated 180°, for a symmetric instrument feel.
- **Intro paragraph block**: centred, max-width `1040px`, width `70vw` (`80vw` on very wide screens), positioned just below centre (about 52–56% height). Inside, a three-part row: left side label (small monospace eyebrow over a bold display value, e.g. eyebrow "MISSION" / value "SELENE-9"), centre paragraph in the display voice at `16–18px` ("Navigate the lunar surface and explore the twenty-one hours that defined the Glass Sea landing."), right side label right-aligned (eyebrow "SURFACE STAY" / value "21 HOURS"). On narrow screens the centre paragraph moves first (order -1), full width, with `30px` bottom padding; the side labels sit beneath it. A `2px` rule in title grey at 90% opacity separates the block, `10px` below on small screens, `30px` from `768px`.
- **Bottom cluster**: centred column, `300px` wide, anchored near the bottom (`bottom: 4%` small screens, `10%` from `768px`), gap `20px` (`50px` from `768px`). It contains a framed pill button (about `200px` wide, 3:1 aspect, label "GO TO MAP" in `12px` monospace) and a faint uppercase micro-message ("Best experienced with sound", `10px` monospace, 30% opacity) offset below it. A "SCROLL TO LAND" hint with a small animated chevron/marker belongs to this screen; its exact placement is flexible but it must not collide with the timeline.

Entrance choreography (measured, §8A): title characters rise from `y: 200` with stagger; the flanking rules grow over `1500ms`; side labels fade/slide from `y: 25` after a `400ms` delay; the separator rule scales X from 0 over `1500ms`; the go-to-map button and title container fade in over `400ms` after a `1000ms` delay; the camera and moon settle over `2000ms` while a very slow ambient drift continues (camera dolly up to `30000–40000ms`, surface blend up to `20000ms` — these long ambient moves should loop or ease to rest, never distract).

## §4 HUD frame and chrome

Persistent across every chapter:

- **Viewfinder frame**: four corner brackets inset `10px` from the viewport edges, `4px` borders in `#e4b592` at 40% opacity, screen blend mode, `10px` radius on the outer corner, each corner rotated 0°/90°/180°/270°. The frame fades in over `400ms` on load. It is pointer-events none.
- **Frame lines**: thin full-width horizontal rules near top and bottom of the timeline zone (`2px`, HUD ink at 50% opacity), plus per-item vertical ticks.
- **Circular buttons**: round outline buttons (menu, sound toggle, close) with a `2px` outline at 60% white, screen blend, slight blur, and an inner progress/foreground layer. On hover they scale to `1.15` over `750ms` with an ease-out curve, and any circular stroke inside draws itself via stroke-dashoffset over `1000ms`; on leave, scale returns to 1 over `750ms` and the stroke undraws over `1000ms` ease-in-out. Button label/icon opacity crossfades over `400ms` ease-out when toggling state (for example sound on/off). A small tweened value (750ms) drives the circular button's arc geometry on state change.
- **Compass / viewfinder / VU-meter style decorations**: small HUD ornaments in `#fff3ea` — a compass rose that rotates with map heading (tweened over `500ms` after a `1500ms` intro delay, with a springy follow for continuous heading), a viewfinder reticle, and an audio level meter that only animates when sound is enabled. Keep these as simple SVG line art in palette colours.
- **Hint pill**: contextual micro-hints ("Drag to explore", "Tap to zoom in", "Move mouse to pan", "Tap to organise images") in `10px` monospace, fading in/out; a looping hint marker slides horizontally from `x: 18%` to `x: -5%` over `2000ms` linear, repeating, to suggest dragging. Hints dismiss permanently after the visitor performs the suggested action.

## §5 Timeline scrubber

The signature navigation element, fixed at the bottom:

- A horizontal strip, `42px` tall slide row inside a container with `40px` top padding, uppercase `10px` monospace labels, no text selection.
- End labels: "0 HOURS" at the left, "21 HOURS" at the right (right-aligned, `100px` wide), both offset `-30px` above the strip, slight blur.
- Chapter items sit side by side, each with a `2px` left tick line in HUD ink, a title padded `0 10px` at 80% opacity, and a `20px` tall bottom fill that fades in on hover/active via an opacity transition of `300ms` with `cubic-bezier(.61,1,.88,1)` (the one measured CSS transition; CDP confirmed the `300ms` bottom-fill transition firing on hover in both viewports).
- A progress bar (`12px` tall, `#dad0c8` at 30% opacity) grows from the left behind the items as the visitor advances; top and bottom `2px` rules at 50% opacity bound the strip.
- **Markers**: a row of small markers above/along the strip fade in one by one — CDP measured `400ms` fades with delays stepping from `2000ms` to `2500ms` in `25ms` increments (roughly twenty-one markers, one per hour). Reproduce that stagger exactly: marker *i* delay = `2000 + 25 × i` ms, duration `400ms`.
- Interaction: clicking or dragging on the timeline jumps/scrubs to that hour; the active chapter title is full opacity, others 80% or less; keyboard left/right arrows move between chapters. Scrubbing updates the scene, the progress bar, and the chapter panel together. On small screens the timeline spans nearly the full width; from `768px` it narrows to leave room for side controls.

## §6 Map / surface exploration

After "GO TO MAP" or scrolling to land, the scene becomes an explorable surface map:

- The canvas shows a placeholder lunar terrain (`[TERRAIN PLACEHOLDER — heightfield surface with crater rims]`) with a lander marker, chapter pins, and a compass. Dragging pans; scroll/pinch zooms; the camera eases with weight — chapter transitions move the moon/camera over `2000ms` ease-in-out, light direction rotates over `1600–5000ms` ease-in-out, and ambient blend crossfades over `2000ms` (fast chapter change) to `20000ms` (slow ambient drift).
- Pins/markers blink softly: opacity tween to 0 and back (yoyo, one repeat) with a randomised duration between `100ms` and `1100ms` per blink, ease-in-out — measured in code as `0.1 + random × 1` seconds. The active pin may use the pop red `#ee1212` sparingly.
- Selecting a pin opens the corresponding story chapter (§7) without leaving the viewport; the map dims behind the panel.
- Pointer position subtly parallaxes the scene (normalised mouse X drives a gentle camera/container rotation over `2000ms` ease-in-out on chapter entry; continuous parallax easing is not recorded — keep it subtle).

## §7 Story chapters (deep-dive panels)

Each timeline chapter opens a deep-dive panel over the scene:

- Panel entrance: fade/slide over `1000ms` after a `300ms` delay (CDP-measured on the deep-dive wrapper in both viewports). Exit duration not recorded; mirror at `400ms`–`1000ms` and note it as an estimate.
- Chapter header uses the same top-title row as the intro (small display title flanked by growing rules) plus a giant chapter word where space allows.
- Media types, all placeholders: a draggable 360° panorama box ("Drag to explore"), an image gallery strip (thumbnails about `60px` wide, `10px` gaps; a wider `150px` variant with icon and subtitle), a video box with play/pause and a seek bar (seeking sets current time proportionally; ambient audio ducks to silence over `2000ms` ease-out while video plays and returns over `1000ms` ease-out afterwards), and an audio snippet player with a waveform/VU meter and transcript lines in monospace.
- Image interactions measured in hints: tap to zoom in/out, move mouse to pan inside a zoomed image, tap to organise/connect images in a gallery chapter. Implement zoom as a scale tween of `750ms` ease-out to `1.15` for hover states and a larger factor for tap-zoom (exact tap-zoom factor not recorded).
- Body copy: short fictional log entries with timestamps ("Hour 07 — Voss: 'The dust here holds a print like wet cement.'"), coordinates, and temperature readouts in monospace. Keep each chapter to one screen; internal panel scroll is allowed, page scroll is not.
- A close circular button returns to the map; menu overlay (§8) remains reachable.

## §8 Menu overlay and credits

- Menu button (top-left circular button) opens a full-screen overlay: background palette black at 90% opacity, centred column of huge display-voice buttons (`50px`, `100px` from `768px`, uppercase, gap `20px`), each with a framed outline that appears on hover. Overlay entrance measured at `300ms` on mobile (CDP) and a `200ms` final-state animation on desktop; use `300ms` fade for open and `200ms` for close. Menu items fade/slide in over `400ms` with small stagger delays (CDP saw roughly `110–175ms` offsets).
- Items: "MAP", "TIMELINE", "CHAPTERS", "CREDITS", "SOUND ON/OFF". Selecting an item closes the overlay and navigates; credits may be a panel listing fictional crew, fictional studio "Northlight Interactive", and a `.example` contact link.
- The overlay must trap focus while open and close on Escape.

## §8A Motion Table

Evidence priority: CDP-rendered events first, then measured CSS, then JS literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Preloader container, load | Fade in | 400 | 0 | linear (effect-level) | CDP desktop + mobile |
| 2 | HUD frame, load | Fade in | 400 | 0 | linear (effect-level) | CDP desktop + mobile |
| 3 | Circular buttons, load/toggle | Fade | 400 | 0 | linear (effect-level) | CDP, 8× desktop / 9× mobile |
| 4 | Title container, intro | Fade in | 400 | 1000 | linear (effect-level) | CDP desktop + mobile |
| 5 | Go-to-map button, intro | Fade in | 400 | 1000 | linear (effect-level) | CDP desktop + mobile |
| 6 | Intro paragraph + hint message, intro | Fade | 400 | 0 | linear (effect-level) | CDP desktop + mobile |
| 7 | Timeline markers (≈21), intro | Fade in, staggered | 400 each | 2000 → 2500, +25 per marker | linear (effect-level) | CDP desktop + mobile |
| 8 | Timeline item bottom fill, hover | Opacity transition | 300 | 0 | cubic-bezier(.61,1,.88,1) | CSS measured + CDP transition |
| 9 | Deep-dive chapter wrapper, open | Fade/slide in | 1000 | 300 | linear (effect-level) | CDP desktop + mobile |
| 10 | Menu overlay, open (mobile) | Fade in | 300 | 0 | linear (effect-level) | CDP mobile |
| 11 | Menu overlay, final state (desktop) | Fade | 200 | 0 | linear (effect-level) | CDP desktop WAAPI |
| 12 | Menu item containers, open | Fade in, staggered | 400 | ≈110–175 offsets | linear (effect-level) | CDP desktop + mobile |
| 13 | Giant title characters, intro | Rise from y 200, staggered | not recorded | stagger not recorded | not recorded | JS literal (offset/stagger only) |
| 14 | Title flanking rules, intro | Width 0% → 100% | 1500 | overlaps title by −1500 | power2.out | JS literal |
| 15 | Intro side labels, intro | Fade + rise from y 25 | not recorded | 400 | not recorded | JS literal |
| 16 | Intro separator rule, intro | ScaleX 0 → 1 | 1500 | overlaps by −800 | power2.out | JS literal |
| 17 | Circular button, hover | Scale 1 → 1.15 | 750 | 0 | ease-out | JS literal |
| 18 | Circular button stroke, hover in/out | Stroke-dashoffset draw / undraw | 1000 | 0 | ease-out / ease-in-out | JS literal |
| 19 | Circular button arc geometry, state change | Tweened arc values | 750 | 0 | not recorded | JS literal |
| 20 | Button label/icon, toggle | Opacity crossfade | 400 | 0 | ease-out | JS literal |
| 21 | Drag hint marker, idle loop | x 18% → −5%, repeat | 2000 | 0 | linear | JS literal |
| 22 | Map pin blink | Opacity to 0, yoyo ×1 | 100–1100 (randomised) | 0 | ease-in-out | JS literal |
| 23 | Moon/camera, chapter change | Position settle | 2000 | 0–800 offsets | ease-in-out | JS literal |
| 24 | Light direction, chapter change | Rotation | 1600–5000 | 400–800 offsets | ease-in-out | JS literal |
| 25 | Surface blend, chapter change | Crossfade blend | 2000 | 400–500 | ease-in-out | JS literal |
| 26 | Ambient camera dolly / blend drift | Slow drift | 20000–40000 | 500–800 | ease-in-out | JS literal |
| 27 | Compass heading, intro then follow | Rotate tween, then spring follow | 500 | 1500 intro delay | not recorded | JS literal |
| 28 | Ambient audio duck under video | Volume to 0 / restore | 2000 / 1000 | 0 | ease-out | JS literal |
| 29 | Generic panel fade in/out (framework transition) | Fade | 300 in / 200 out | 0 | not recorded | JS literal |
| 30 | Scroll-to-land gesture threshold / camera response | — | not recorded | — | — | not observed |
| 31 | Panorama drag inertia, pinch zoom curve | — | not recorded | — | — | not observed |
| 32 | Chapter panel exit, preloader exit | — | not recorded | — | — | not observed |

Notes: CDP effect-level easing reported as linear for the framework-generated fade animations; per-keyframe easing was also linear in the captured payloads, so treat rows 1–12 as plain fades and do not add decorative easing to them. The long ambient moves (row 26) are background drift, not interaction feedback.

## Responsive

Two measured breakpoints: `768px` and `1440px`. Verified behaviour: below `768px` the giant title is `max(80px, 20vw)`, menu buttons `50px`, top title `20px`, frame corners `70px`, timeline nearly full width, intro centre paragraph stacks first, bottom cluster sits at `bottom: 4%` with `20px` gaps, and viewport height uses dynamic units (`100dvh`/`100svh`) so mobile browser chrome does not crop the HUD. From `768px`: menu buttons `100px`, top title `26px`, frame corners `150px`, timeline narrows to `calc(100% - 370px)`, intro becomes a three-column row, bottom cluster `bottom: 10%` with `50px` gaps. From `1440px`: content column caps at `1440px`, giant title caps at `300px`, intro widens to `80vw`. Touch: drag to pan, tap to zoom, timeline items remain tappable; hover-only effects (button scale, timeline fill) must have tap/focus equivalents. Honest limits: exact behaviour between `390px` and `768px`, landscape phones, and foldables was not verified; the canvas scene's internal camera framing at extreme aspect ratios was not recorded. Keep HUD text at or above `10px` and never let the timeline overlap the bottom cluster.

## What does not exist

- No page scroll, no footer, no blog, no pricing, no sign-up form, no e-commerce, no search.
- No cookie/consent banner, no newsletter modal, no chat widget, no social share buttons.
- No real photography, real audio, real video, or real mission data — placeholders and fictional copy only.
- No light mode; the experience is always black-background.
- No multi-page navigation in the replica: intro, map, chapters, menu, and credits are states of one screen. (A credits panel replaces any separate credits page.)
- No autoplay sound; no sound at all until the visitor opts in.

## Build

Single-page app, any modern framework or vanilla modules. Structure: a canvas layer (2D or WebGL — a shader/heightfield placeholder terrain is enough; do not attempt photorealism), a HUD layer (frame, circular buttons, compass, hints), a timeline component, chapter panels, and a menu overlay, all coordinated by a small state store (`chapter`, `hour`, `soundOn`, `menuOpen`, `landed`). Use a tween library or WAAPI for the §8A timings; CSS transitions only where the table says CSS (row 8). Fonts: pick an openly licensed geometric sans (bold) and a light monospace; uppercase everything in HUD chrome. Respect `prefers-reduced-motion`: replace long drifts and staggers with instant or `200ms` fades, and stop the hint loop and pin blinking. Keyboard: arrows scrub chapters, Escape closes overlays/panels, Tab reaches every control with a visible focus ring in `#e4b592`. Performance: cap canvas pixel ratio at 2, pause rendering when the tab is hidden, and keep the HUD in DOM (not canvas) for accessibility. All copy fictional; all links `.example`; all media labelled placeholders.

## Verify

1. Load: preloader appears centred on black, fades in at `400ms`, HUD frame corners in `#e4b592` inset `10px`, no layout jump when the preloader leaves.
2. Intro: giant title at `max(80px, 20vw)` (cap `300px`), characters rise with stagger, flanking rules grow over `1500ms`, side labels arrive after `400ms`, go-to-map button fades in at `1000ms` delay over `400ms`.
3. Timeline: "0 HOURS" / "21 HOURS" end labels visible; markers fade in `400ms` each with delays `2000–2500ms` in `25ms` steps; hovering an item fades its bottom fill over `300ms` with `cubic-bezier(.61,1,.88,1)`; clicking/dragging scrubs chapters and the progress bar.
4. HUD: circular buttons scale to `1.15` over `750ms` on hover with stroke draw over `1000ms`; sound toggle crossfades its icon over `400ms` and produces no audio before opt-in.
5. Chapters: deep-dive panel enters over `1000ms` after `300ms` delay; panorama/image/video/audio placeholders are labelled; ambient audio ducks over `2000ms` under video and restores over `1000ms`.
6. Menu: overlay opens with a `300ms` fade over 90% black, items at `50px`/`100px` stagger in over `400ms`, Escape closes, focus is trapped.
7. Responsive: at `390px` wide nothing overlaps and the timeline is full-width; at `768px` and `1440px` the measured size changes apply; body never scrolls.
8. Content audit: no real mission/crew/agency names, no real media, no cookie banner, every link/email is `.example`, palette contains only the six measured hex values plus opacity variants.

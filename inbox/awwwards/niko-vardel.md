---
title: Niko Vardel
sourceUrl: https://skhiladze.com/
siteType: Portfolio
author: tole
tags: portfolio, motion, dark, showreel, timeline
---

# Niko Vardel

## Role

You are a front-end developer building a single-page portfolio homepage for Niko Vardel, a fictional motion designer and developer based in the invented coastal town of Valdora and working remotely worldwide. The page is a near-black navy field from top to bottom, held together by fixed corner chrome, a centred showreel window, six numbered accordion rows with a sticky preview card, a single tools line, an alternating vertical timeline, a giant closing name, and a film dialog. Add nothing that is not specified.

## Goal

One self-contained dark page that feels like a screening room: a quiet name in the corner, one glowing film window in the middle, work organised as numbered chapters that open one at a time while a preview card watches from the side, a life told as a timeline with a huge year, and a closing name large enough to fill the screen. All film and imagery is labelled placeholder boxes; load nothing external, embed no video, and play no audio.

## Rules

- Use only the fictional person, projects, places, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the hero rotation, the cursor effects, and every rise, reveal, and crossfade, and show all rows, cards, and the closing name settled and readable.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@niko-vardel.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: aurora film still with drifting snow".
- No sound plays automatically, and no sound toggle produces audio in this build.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black navy #090c12: the page ground from header to footer, and text on orange.
- Raised navy #11151c: preview card, timeline cards, and dialog panels.
- Warm off-white #f2f2ef: main text, the surname in the closing name, and pale pills.
- Muted grey #9aa0aa: secondary text, captions, inactive dots, and the first name in the closing name.
- Bright orange #fb5e28: the dot after the name, the message pill, the active row, and the progress dot.
- Soft orange #ff7a4d: orange highlights and the cursor glow.
- Border slate #2b3039: hairline row borders, card edges, and the timeline spine.

Film placeholders sit inside these colours as labelled panels; describe their tones in words rather than adding hex values.

Typography by character only: one clean geometric sans throughout, with a bolder, wider display cut of the same family for the numbered row titles, the timeline year, and the giant closing name. Small labels are plain sans, sometimes uppercase with wide spacing. Display type is fluid, roughly clamp(58px, 9.4vw, 180px) at its largest; headings sit near clamp(30px, 2.2vw + 14px, 46px); body text near clamp(16px, 0.15vw + 15.4px, 17px); small labels are 14px. Corners are modestly rounded, roughly clamp(12px, 1.35vw, 22px) on cards and windows, and fully round on pills and dots.

## Fixed chrome

Four corners and one edge stay fixed over the dark page. Top left: the wordmark "Niko Vardel" followed by a small bright orange dot. Top right: a quiet two-state toggle reading "Featured." and "Full", with "Featured." shown active; switching to "Full" is described in the motion table but no separate full view is built. Bottom left: language labels "EN" and "ES" beside a "Sound on" toggle label; the toggle changes its label state only and produces no audio. Bottom right: a bright orange pill reading "Write on Messenger" with near-black text, linking to a .example address; hovering it produces no visible change. Along the right edge, rotated vertically, a small badge reads "Site Honors". The chrome rises in on load at the measured timing and never covers the hero window's controls.

## Hero showreel window

The hero fills the first viewport on near-black navy. In the centre sits one rounded film window, a labelled placeholder reading "Placeholder: aurora film still with drifting snow and soft bokeh". Above or over its top edge, a small label reads "Showreel 2026". A round play button sits in the window. Beneath the window, two lines of metadata: "03 AI FILM & 3D" in small capitals and "CONCEPT · AURORA VALE", then a text link "Watch: Aurora Vale" that opens the film dialog. Five small dots sit below the window, one orange and four muted grey, showing rotation progress. The window cycles through five fictional films, advancing only when the current film would end — there is no fixed interval, so in this build either advance on a plain ended-style state change with no invented period, or hold the settled Aurora Vale state with its dot lit. Each change crossfades the window, fades the metadata rows, rolls the caption text, and expands the play label at the measured timings. Pressing play opens the dialog; it does not start any real playback.

## What I make

Heading: "What I make". Below it a two-column split: six numbered accordion rows on the left, a sticky preview card on the right. Each row shows a two-digit number and a large bold title; one row at a time turns orange and white and expands to reveal its project list as it reaches the middle of the screen, and clicking a row header expands that row instead. Hovering a row does not expand it. Row 03 is open on arrival. The six rows and their fictional projects:

- 01 "Motion design and explainers" — Northloop Spec, Cubehouse Concept, Market Prices Spec, Harbor Systems Spec.
- 02 "Ads in every format" — EV Summit Spec, Logistics Park 08 Client, AI, Ad Creative Reel Spec.
- 03 "3D and AI film" — Ember Lamp Spec, Modular Desk Light Spec, Aurora Vale Concept, Fern and Field Spec, AI.
- 04 "Screens and stage" — Stage Visuals Pack Spec, Lowtone Spec, Lowlight (Marina Remix) Spec.
- 05 "Sound, edit and colour" — Showreel 2026, One Line My film.
- 06 "Sites, apps and interactive" — The Drift Pillow Spec, B2B Safety App Store, Foresta Spec, Locker Spec.

Each project entry carries its name and a small grey tag such as Spec, Concept, Client, or My film. The sticky preview card is a raised-navy rounded panel holding a labelled placeholder, "Placeholder: aurora film still with drifting snow", which crossfades to the active row's featured project at the measured clip-path and filter timings. Hovering the preview shows a small white "Watch" pill that follows the pointer; it is part of the custom cursor described below and disappears under reduced motion or on touch.

## Tools

One plain line of off-white text, set like a sentence rather than a logo wall: "Tools: interface design, 3D modelling, colour grading, vector animation, interactive prototypes, HTML5, component frameworks and mobile apps, AI tools for video and images." It rises in on scroll like the other blocks and has no links, icons, or hover states.

## About timeline

Heading: "About". A vertical timeline runs down the centre of the section, six cards alternating left and right of a thin slate spine, while a very large year stays fixed at the top right of the section and changes with scroll position through "2022", then "2025", then "Now". Cards slide and fade in alternately from their own side as they enter view. The six fictional entries:

- "2019. Post-production supervisor for short-form film and social cuts."
- "2019–2021. Film colourist. The Salt Road, documentary, Field Notes · colour."
- "2019–2022. Computing studies at Northgate Institute, Valdora."
- "2023–2025. Independent developer. Sites and apps, from idea to release."
- "2025–2026. Startup app, end to end. All the way to the app store."
- "2026 →. Motion designer and developer. Films for clients abroad, and the site or app around them when needed."

No closing sentence follows the timeline; do not invent one. With scripting unavailable, all six cards stand settled in order with the year reading "Now".

## Closing and footer

After a long, empty near-black stretch, the closing arrives: the giant name "Niko Vardel." filling the width, "Niko" in muted grey, "Vardel" in warm off-white, and a bright orange dot closing it. The name fades and slides in on scroll at the measured rise timing. Beneath it, quiet contact columns: "Based in Valdora, North Coast"; "Languages: English, Spanish, Portuguese"; "Works remotely, worldwide"; an orange "Write on Messenger" pill linking to a .example address; the address hello@niko-vardel.example; and two plain social labels, "Professional profile" and "Video channel", as .example links. A small line reads "A point, a line, a plane, a name." Two quiet text controls, "Watch again" and "Motion on", sit in the footer; "Motion on" toggles the reduced-motion behaviour for the page, and "Watch again" returns the visitor to the hero window. In this dark closing area an orange glowing dot follows the pointer as part of the custom cursor; it never obscures text and is absent on touch devices.

## Film dialog — Aurora Vale

Choosing "Watch: Aurora Vale", pressing the hero play button, or opening the Aurora Vale entry in row 03 opens a modal dialog, not a new page. The page behind dims and blurs. Inside, a wide player panel holds a labelled placeholder, "Placeholder: aurora film with snow and bokeh particles", with a duration label "0:40" and plain pause, volume, and fullscreen control labels; no real playback occurs. Beneath the player: the small line "Concept · Music only", the title "Aurora Vale", the description "Launch film for a weather app", a link "Open on Video Channel" pointing to a .example address, and a pale pill button "Close". Opening dims the backdrop and brings the panel in at the measured timings, with the metadata and close pill following after their measured delay; closing reverses it faster and returns the visitor to "What I make" with row 03 still open. The dialog traps focus while open, closes with the Escape key, and under reduced motion simply appears and disappears.

## Custom cursor

On fine-pointer devices the native pointer gains companions rather than being replaced: a thin circular ring trails the cursor, a small point sits at its centre, a label pill morphs over interactive targets — reading "Watch" over the preview card — and a soft orange glow follows through the dark closing area. Each part eases at its measured timing, the label with its slight overshoot. A blinking type caret appears in text-entry contexts at its measured blink. The cursor never blocks clicks, never appears on touch, and is removed entirely under reduced motion.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. The hero crossfade, metadata fade, row expansion, preview clip-path reveal, dialog dim and metadata entrance, flock stagger, and mobile swipe indicator were all observed in rendered form at desktop and mobile sizes; the scroll-rise values come from measured stylesheet rules. The two shared easing curves are cubic-bezier(0.23, 1, 0.32, 1) for entrances and reveals, cubic-bezier(0.77, 0, 0.175, 1) for in-out moves, and cubic-bezier(0.33, 1, 0.68, 1) for soft filter fades.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Header, hero lines, dots, section blocks | Opacity and transform rise into place | 700 ms opacity, 900 ms transform | cubic-bezier(0.23, 1, 0.32, 1) |
| Load | View and bottom dock | Same rise, delayed | 700 ms opacity, 900 ms transform, 160 ms delay | cubic-bezier(0.23, 1, 0.32, 1) |
| Auto, film ends | Hero film window | Crossfade to the next film; no fixed interval | 420 ms opacity, 1100 ms filter | cubic-bezier(0.23, 1, 0.32, 1) opacity, cubic-bezier(0.33, 1, 0.68, 1) filter |
| Auto, film change | Hero metadata rows | Rows fade, visibility delayed to match | 260 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Auto, film change | Hero window frame | Frame morphs between film shapes in two scripted steps | 210 ms, then 420 ms | cubic-bezier(0.77, 0, 0.175, 1), then cubic-bezier(0.23, 1, 0.32, 1) |
| Auto, film change | Hero play label | Label expands in width, opacity, and padding | 420 ms width and padding, 220 ms opacity | not recorded |
| Auto, film change | Rolling caption text | Text rolls upward and fades | 380 ms transform, 220 ms opacity | cubic-bezier(0.77, 0, 0.175, 1) transform, ease opacity |
| Hover / press | Hero play button | Background colour and scale press | 180 ms background, 140 ms transform | ease background, cubic-bezier(0.23, 1, 0.32, 1) transform |
| Scroll / row change | Sticky preview card | Card and its film fade and filter-crossfade | 200 ms card opacity, 700 ms image filter, 220 ms film opacity | ease, cubic-bezier(0.33, 1, 0.68, 1) filter |
| Row expand | Row project window | Clip-path reveal of the featured project | 1100 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Row expand | Row extra content | Grid rows expand to reveal the project list | 520 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Row expand | Row window and go arrow | Window fades, arrow moves | 320 ms opacity, 240 ms transform | ease opacity, cubic-bezier(0.23, 1, 0.32, 1) transform |
| Dialog open | Dialog backdrop | Page behind dims | 380 ms | ease |
| Dialog open | Dialog panel | Panel entrance | 320 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Dialog open | Dialog film frame | Frame flies from the hero window shape into the dialog | 560 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Dialog open | Dialog metadata and Close pill | Meta and close pill enter after a delay | 420 ms, 240 ms delay | cubic-bezier(0.23, 1, 0.32, 1) |
| Dialog close | Dialog backdrop and panel | Backdrop undims, panel exits | 170 ms backdrop, 180 ms panel | ease backdrop, cubic-bezier(0.23, 1, 0.32, 1) panel |
| Pointer move | Custom cursor ring, point, label, glow | Ring, point, label pill, and orange glow trail the pointer | 160–450 ms per part | ease, label transform cubic-bezier(0.3, 1.3, 0.5, 1) |
| Auto | Cursor type caret | Caret blinks in steps, looping | 1060 ms loop | steps(1) |
| Auto | Swipe indicator (mobile) | Three marks rise and loop, staggered; the indicator itself fades in | 1900 ms loop, delays 0 ms, 160 ms, 320 ms; 500 ms fade with 900 ms delay | not recorded |
| Auto | Flock marks | Six small path marks shift in a stagger; a circle follows | 700 ms transform, delays 0–300 ms in 60 ms steps; 420 ms transform and 200 ms opacity for the circle | cubic-bezier(0.23, 1, 0.32, 1), ease opacity |
| Scroll | Floating message button (mobile) | Button fades and shifts as it docks | 240 ms opacity and transform | cubic-bezier(0.23, 1, 0.32, 1) |
| Auto | Opening rotating element | Slow rotation, looping; exact element not pinned down | 2600 ms loop | cubic-bezier(0.23, 1, 0.32, 1) |
| Toggle | Featured / Full switch | View fades; full-view windows reveal by clip-path | 300 ms view fade, 620 ms clip-path | ease, cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Message pill | No visible change | not recorded | not recorded |
| Hover | Accordion rows | No expansion and no visible change beyond the cursor ring | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the hero crossfade and frame morph, the preview clip-path reveal, the dialog entrance, a rising swipe indicator, and a floating message button were all observed in rendered form, so those behaviours must exist on small screens, with hover treated as a tap or focus state. Measured stylesheet breakpoints sit at 760 px, 1000 px, 1080 px, and 1199 px, with fine-pointer hover behaviour gated to devices that support hover. Below the wide breakpoints, keep the fixed chrome in its four corners but let the vertical badge drop away first; shrink the hero window to the page margins with its metadata and five dots beneath; stack "What I make" into one column with the preview card above the rows or pinned briefly at the top, keeping one row open at a time; run the timeline down a left-hand spine with all six cards on one side and the big year smaller above them; and let the giant closing name wrap without horizontal scrolling, contact columns stacking beneath it. The dialog becomes a full-width sheet with its player, metadata, and Close pill reachable by thumb. Exact small-screen spacing beyond those observations was not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No separate work, about, or contact pages; everything lives on this page, and the film opens as a dialog.
- No real video, audio, photography, or external media; labelled placeholders only.
- No fixed hero rotation interval; films advance when a film ends, or the settled state holds.
- No separate Full view beyond the toggle state and its measured reveal.
- No shop, pricing, booking flow, account area, or form.
- No closing sentence after the timeline, and no extra projects, rows, or timeline entries beyond the fictional sets above.
- No invented timing for the message-pill or row hover states.

## Build

One self-contained page with semantic landmarks and sections in the stated order. Custom properties for the seven measured colours, fluid clamp display type, and transform, opacity, filter, and clip-path for all animation. Fixed chrome as corner clusters with the vertical badge on the right edge; hero window as a labelled placeholder with metadata rows, rolling caption, play button, and five progress dots; accordion rows expanding one at a time by scroll position or click, with a sticky preview crossfading beside them; timeline cards alternating around a central spine with a scroll-driven year; closing name rising after a long dark stretch; the film as a native modal dialog with dimmed, blurred backdrop and focus trap; custom cursor as pointer-events-none companions on fine pointers only. Visible focus states throughout, text alternatives on every placeholder, and a reduced-motion path that stills rotation, cursor, rises, and crossfades while keeping every row and card readable.

## Verify

Check the finished page against this prompt: near-black navy ground throughout with only the seven measured hex values; fixed chrome in all four corners plus the vertical badge; hero window centred with "Showreel 2026", play button, metadata, watch link, and five dots with one orange; six numbered rows with row 03 open first, one expanding at a time in 520 ms while the preview reveals in 1100 ms; tools line as one sentence; six timeline cards alternating around the spine with the year moving "2022" to "2025" to "Now"; giant closing name in grey, off-white, and orange after the dark stretch; dialog dimming in 380 ms, panel entering in 320 ms, metadata following after 240 ms, and closing back to row 03; no external media, no real names, no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.

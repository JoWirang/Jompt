---
title: Alcove Image Works
sourceUrl: https://www.tokonoma.xyz/
siteType: Agency & Studio
author: agot
tags: image making, portfolio, canvas, experimental, studio
---

# Alcove Image Works

## Role

You are a senior front-end engineer and interaction designer building an experimental image-studio portfolio. You will reproduce the structure, states, and measured motion values in this specification using only the fictional studio, person, projects, places, and copy given here. Every artwork, photograph, and campaign image is a labelled placeholder box with fixed dimensions and a caption; do not hotlink media, do not invent image addresses, and do not use a real person's likeness.

## Goal

Build "Alcove Image Works", an image-making studio run by Anouk Bren, image maker, visual artist, and creative director. The experience opens on a black intro gate with two choices: a fast full-screen photo reel, or the full interactive site. The full site is a single-screen canvas portfolio, not a stack of sections: one central artwork that shifts with scroll, hover, and click, ringed by pill-shaped navigation labels, with project dialogs, a category system, a retro experiment directory, a contact page, and a tour page behind it. There is no shop, no price, no account, no checkout, and no contact form anywhere in the build.

## Rules

1. Use the fictional names and copy in this specification exactly. Do not substitute real studios, real clients, real cities, or real project titles.
2. The intro gate has no level-one heading. The full site carries one level-one heading with the text "Alcove Image Works — Image Making, Art, AI and Creative Direction", rendered as a visually hidden SEO heading; the visible hero shows the wordmark, pill outlines, canvas artwork, and labels instead of a headline.
3. The full site never grows stacked sections on scroll. Scrolling moves and zooms the central artwork and rotates the bottom pills; it does not reveal a footer, because no footer exists.
4. Every animation must carry the duration, delay, stagger, and easing stated in the motion table. Do not replace a stated value with a generic fade.
5. Media is always a labelled placeholder box: a solid fill, a 1px dashed inner border, and a centred caption naming the artwork, for example "Placeholder: pigment campaign frame 30 of 45, 1200 by 1500px".
6. Contact details use reserved example domains only, written mid-sentence inside parentheses, for example (studio@alcoveimage.example). Never print a telephone number. The only address is the fictional studio address in the contact section.
7. No currency symbol and no currency code appears anywhere, because nothing is sold. Counts, dates, percentages, and temperatures are the only numerals besides measurements.
8. Keyboard access is mandatory: Escape closes dialogs and exits the fullscreen shader, and every pill, tab, filter, and thumbnail is reachable and operable by keyboard.
9. Honour the reduced-motion branch described in the motion table: marching-ants borders freeze, trail images stop spawning, and reveals become instant state changes.
10. The build is self-contained. It must not reference any external design file, capture tool, or source document.

# Replica Specification

## §1 Palette and type

Colour tokens, used as CSS custom properties:

- `--void`: #16161a, intro gate and full-site background.
- `--panel`: #242424, dialog surface and directory rows.
- `--line`: #303030, hairline borders on dark surfaces.
- `--mist`: #767676, secondary text and disabled labels.
- `--paper`: #b8b6ae, warm off-white for body text on black.
- `--acid`: #baff00, primary accent, hover text, marching-ants highlight.
- `--signal`: #00d83a, secondary green for status text.
- `--neon`: #12fc25, shader and terminal accents.
- `--deep-blue`: #101c48, artwork placeholder fill variant.
- `--sky`: #96c1e9, artwork placeholder fill variant.
- `--blush`: #ffb3b3, artwork placeholder fill variant.
- `--alert`: #e33636, rare warning accent in the experiment directory.

Type system:

- Extended bold sans for wordmark, pill labels, headings, and buttons: an extended grotesque with Arial and Helvetica fallbacks, uppercase, letter-spacing 0.08em. Pill labels are 13px; dialog headings are 28px; the gate wordmark is 64px on desktop.
- Plain sans for body copy: Arial, Helvetica, sans-serif, 16px, line height 1.6, colour #b8b6ae.
- Retro monospace for the experiment directory and viewer counters: a chunky 8-bit style monospace with a Courier fallback, 14px, uppercase.
- Vertical reel labels are 12px uppercase with 0.22em letter-spacing, rotated -90 degrees.

Geometry: pills are 44px tall with 999px radius, 1px dashed borders, and 20px horizontal padding. Dialogs are 1080px wide maximum, 20px radius, #242424 fill. Thumbnails are 96px squares with 8px radius. The central artwork stage is 62vw wide and 72vh tall on desktop, centred. Spacing follows an 8px base unit; edge pills sit 28px from the viewport edges on desktop and 16px on mobile.

## §2 Intro gate

The root view is a black screen, #16161a, with no level-one heading and no scrollable content: document height equals the viewport height. Top-left, the studio wordmark placeholder ("Placeholder: studio wordmark, 220 by 48px"). Centre, the word "ALCOVE" in 64px extended bold, with a second identical "ALCOVE" overlapping it offset by 6px right and 6px down at 35 percent opacity, producing a doubled echo. Under it, the line "CLICK FOR FULL EXPERIENCE" in 13px uppercase #767676. Bottom centre, two lines: "ALCOVE IMAGE WORKS PRESENTS" and "SEASON 2 — NUMBER 325", both 12px uppercase. Bottom corners hold the two entry links as large pills: "QUICK SCROLL" bottom-left and "FULL SITE" bottom-right, each 56px tall with dashed borders and marching-ants animation on hover. Clicking anywhere on the gate except the Quick Scroll pill enters the full site. Returning to the root address after visiting sub-pages shows the gate again; reloading the full site directly does not replay the gate.

## §3 Full site: single-screen canvas portfolio

The full site is one viewport tall with no stacked sections. Top bar: wordmark placeholder left, a "Book a meeting" text link right. Centre: the canvas artwork stage, a placeholder composition ("Placeholder: central canvas artwork, 1240 by 900px") that reacts to pointer and scroll. Around the edges, seven pill labels sit in dashed pill outlines: ABOUT top-left area, SHOWS top-right area, ANALOG left edge, AI right edge, LAB bottom-left, DIRECTION bottom-centre-left, CONTACT bottom-right. On first paint several pills render as empty dashed outlines and their labels arrive with the reveal motion; the bottom pills sit rotated 180 degrees, reading upside down, and stay that way after scrolling. Bottom-right corner shows the counter "POINTS 0" in monospace 13px; it never changes during any interaction in this build and no points mechanic is explained or implemented. Bottom-centre shows a small award badge placeholder ("Placeholder: award badge, 120 by 40px") with marching-ants border.

Scroll behaviour: wheel or swipe input shifts the central artwork by up to 60px and scales it between 1.0 and 1.06, then eases back; scrolling up restores the resting composition. No new section appears at any scroll depth, and the page itself does not scroll. Hovering the ABOUT or AI pill hides the central artwork (opacity 1 to 0) and shows green text in #baff00 at centre reading "SEW ME TOGETHER" in 32px extended bold; moving the pointer away restores the artwork. Hovering the POINTS counter produces no visible change. Clicking the central artwork opens the project viewer in §5 on the featured project. Clicking a pill navigates to that category view in §6.

Ambient calibration: across a roughly 2.6 second window on the resting hero, about 3.58 percent of sampled pixels changed while the two frames looked identical; the motion is sub-visible canvas shimmer and anti-aliasing only. Match that restraint: the resting hero must look still, with no bouncing, drifting, or auto-rotating elements. Pointer movement may spawn faint trail images behind the cursor that fade and shrink per the motion table; that trail is the only ambient life.

## §4 Quick Scroll reel

A separate full-screen photo reel reached from the gate. One large artwork placeholder fills the viewport at a time ("Placeholder: reel frame, 1600 by 1000px"), advancing diagonally as the visitor scrolls: each frame translates from bottom-right to centre to top-left while the next enters. Left edge holds two mode buttons, "1" and "2", 48px squares; mode 1 is pressed by default and labelled for assistive technology as "Whip mode", mode 2 as "Slalom mode". Whip mode advances frames in straight diagonal steps; slalom mode weaves them side to side with alternating horizontal offsets of 120px. Top-right holds a "FULL SITE" pill linking back to §3. Bottom-right holds an envelope icon linking to the contact view. A progress readout in monospace shows scroll progress as a whole percentage, for example "4%" early and "87%" near the end. A vertical label on the right edge names the current frame group and index, changing as the reel advances, for example "ART / MOUNTAINS / 01" early and "AI / STEREOTYPE / 19" later. There is no level-one heading on this view.

## §5 Project viewer

Clicking the central artwork opens a viewer dialog over the full site. The featured project is "Pigment Editions", an AI image series. The dialog heading level one reads "Pigment Editions — Alcove AI project". A counter reads "45 IMAGES" and the position readout opens at "IMG 30•45", meaning frame 30 of 45 is shown first. The main frame is a placeholder ("Placeholder: pigment campaign frame 30 of 45, 1200 by 1500px"). A thumbnail strip of 45 thumbnails, each 96px square, sits below; clicking thumbnail 2 changes the readout to "IMG 2•45", swaps the main frame, and shows a pill reading "PRESS I FOR INFO". Pressing the I key toggles an info panel with the project description, category, and year. Category tabs across the top of the dialog read ABOUT, SHOWS, ANALOG, AI, LAB, DIRECTION, CONTACT; choosing a tab navigates to that category view. A CLOSE button returns to the full site. Thumbnail loading shows a thin progress line across the thumbnail top edge. Viewer entry, exit, thumbnail sizing, and copy reveals use the motion table values.

## §6 Category views

Each category is a dialog-style page over the black background with a CLOSE button returning to the full site, the same seven category tabs, and a list of project rows. Each row shows a title in 20px extended bold, a category tag, and a year; hovering a row shifts it 8px right and turns the title #baff00.

- About: heading level one "ABOUT". Copy: "ALCOVE IS AN IMAGE MAKING STUDIO — CREATING IMAGES FOR BRANDS THAT NEED TO BE SEEN". Then: "Our work is based on a simple belief: brands remember images, not words." Then the credit line: "Anouk Bren — image maker, visual artist and creative director". Then headed blocks: "WHY ALCOVE?", "SERVICES: IMAGE MAKING / ART / AI", "SIDELIGHT IS THE STUDIO CREATIVE DIRECTION ARM", "ANOUKBREN.ART IS THE PERSONAL PORTFOLIO AND ONLINE SHOP" (text only; no shop opens), and "WEBSITE: Designed and built by Anouk Bren". A "BOOK A MEETING" pill links to the tour view.
- Analog: a dialog list of 16 projects, including "ABSTRACT SERIES 1", "EMBER COCKTAIL", "EVIDENCE ROOM", "PERFUME SERIES", and "THE USUAL SUSPECTS". The remaining eleven rows use invented titles in the same register.
- AI: a dialog list of 18 projects, including "COSMETICS EDITIONS", "PIGMENT EDITIONS", "REFRACTED FACES", "CARS", "CRYSTALLIZED VOIDS", and "WILD". The remaining twelve rows use invented titles in the same register.
- Shows: a dialog list of 3 projects: "CUTOUT CITIZENS", "FUNNY GAMES", and "SWEET DREAMS". No level-one heading while the dialog is open.
- Direction: a dialog list of 6 projects: "WESTMERE DEPARTMENT STORE", "WESTMERE CO-WORKING", "WESTMERE GS1", "STREET PADEL 1", "STREET PADEL 2", and "POSTER SERIES". No level-one heading.
- Contact: heading level one "CONTACT". Copy: "LET'S MAKE SOMETHING." and "A BRAND, A CAMPAIGN, OR AN IMAGE." Contact lines: email written mid-sentence in parentheses, for example (studio@alcoveimage.example); a "BOOK A MEETING" pill linking to the tour view; the fictional address "Alcove Image Works, 14 Zelva Quay, Westmere" and a second line "Atelier: 9 Morra Lane, Westmere"; and a registration note, "VAT registered, organisation number on request". No form, no telephone number.

One observed quirk is preserved honestly: after viewing a project, the Analog and AI views may carry the previously opened project title as their heading text instead of a category heading. Build the category heading as the stable value and note the stale-title behaviour as not recorded rather than reproducing a bug on purpose.

## §7 Experiment directory and shader

The Lab view is a retro directory listing with no level-one heading. Header line in retro monospace: "ALCOVE LAB — A directory of experimental tools, shaders and machines." Filter buttons: ALL, SHADERS, CAMERA, ANIMATIONS. Ten rows list experiments with a filename, a type tag, a byte size, and a playful retro date, for example "BLOB.GLSL", "LIQUID.GLSL" with size 53,425, and "PHOTO_BOOTH.HTML"; another row shows size 16,384 and a date such as 08-18-1958. Choosing the SHADERS filter narrows the list to the single shader row. A "Scroll down" button under the list does nothing when only one filtered row is present; with the full list it scrolls the directory. Opening "LIQUID.GLSL" goes to the shader view: heading level one "LIQUID", copy "A liquid WebGL shader experiment.", and a "Run shader" button. Running it opens a fullscreen liquid-chrome shader canvas in #12fc25, #101c48, and #baff00 tones; Escape exits the shader and returns to the directory with the filter reset to ALL. The other nine experiments are listed but their inner behaviour is not recorded; opening one shows a placeholder panel naming the experiment.

## §8 Tour view

Reached from either "BOOK A MEETING" pill. No level-one heading; the city heading is level two. Copy: "THE TOUR. ROUTE: WESTMERE, KINGSMERE, PORTMERE, SOUTHHAVEN, EASTMERE" with arrow separators between city names. The open city panel shows "WESTMERE", dates "12 to 16 OCT", a live clock updating once per second, and a weather line "-1°C OVERCAST". City buttons labelled WES, KIN, POR, SOU, EAS sit in a row; WES is pressed and open, KIN, POR, and SOU are disabled at 40 percent opacity, and EAS is enabled. Note for the builder: the contact-page booking link and the about-page booking link may land on different city panels; both landings are acceptable and the route copy stays identical.

## §8A Motion Table

Source labels rank as follows: CDP rendered values govern where they exist, then CSS measured values, then JS literal values, then live observation. A row marked "not recorded" must be built as an instant state change or a static element; never invent a timing for it. Library guidance for every row: plain CSS transitions and keyframes plus a canvas 2D or WebGL layer cover the whole table; a free alternative for the shader is a fragment-shader playground embed, and a free alternative for reel physics is a scroll-progress listener driving transforms. Reduced-motion fallback for every row: marching-ants borders freeze, trail images do not spawn, the reel advances by direct cuts, and reveals land in final state instantly.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Intro gate animation events | Gate load and scroll attempt | Whole gate | No CSS or Web Animations events fire; the gate is canvas and script driven, document height equals viewport height | 0 events captured | Not applicable | Page does not scroll | CDP rendered |
| 2 | Marching-ants pill border | Always on dashed pills and award badge | Border dash offset | dash offset 0 to -16px | 500ms, infinite | linear | Unaffected by scroll | CSS measured |
| 3 | Viewer info prompt pulse | Info pill visible | Prompt pill border, dash offset and opacity | offset 0 to -16px, opacity 0.7 to 1 | 500ms, infinite | linear | None | CSS measured |
| 4 | Viewer open | Click central artwork | Viewer dialog, opacity | opacity 0 to 1 | 280ms | ease | Full-site scroll locked | CSS measured |
| 5 | Artwork hide on pill hover | Hover ABOUT or AI pill | Central artwork opacity, green text opacity | artwork 1 to 0, text 0 to 1 | 200ms | ease | None | Live observed, timing from CSS family |
| 6 | Pill transform settle | Pill labels arrive | Pill, transform | translateY 12px to 0, rotate to resting angle | 520ms | cubic-bezier(.22,1,.36,1) | Bottom pills rest rotated 180 degrees | CSS measured |
| 7 | Opacity fades, small | State changes across views | Labels, badges, overlays, opacity | opacity 0 to 1 or 1 to 0 | 80ms, 150ms, 160ms, 180ms, 200ms, 220ms, 240ms, 280ms, 300ms, 320ms values by element | ease | Mixed | CSS measured |
| 8 | Clip-path reveal | Dialog and panel entry | Panel, clip-path inset | inset 0 0 100 percent 0 to inset 0 0 0 0 | 340ms | cubic-bezier(.65,0,.35,1) | None | CSS measured |
| 9 | Viewer thumbnail resize | Thumbnail hover or selection | Thumbnail width and height | 96px to 120px | 340ms | cubic-bezier(.22,1,.36,1) | Strip scrolls horizontally | CSS measured |
| 10 | Thumbnail fade and filter | Thumbnail load | Thumbnail opacity and filter | opacity 0 to 1, grayscale 60 percent to 0 | 220ms | ease | None | CSS measured |
| 11 | Thumbnail loading line | Image loading | Line across thumbnail top, scaleX | scaleX 0 to 1 | 1080ms | linear | None | CSS measured |
| 12 | Viewer copy line reveal | Viewer open | Copy lines, opacity and transform | opacity 0 to 1, translateY 18px to 0 | 600ms, stagger by line delay values 45ms steps | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 13 | Word reveal | Headings enter | Words, opacity and transform | opacity 0 to 1, translateY 10px to 0 | 320ms per word | ease | Intersection triggered | CSS measured |
| 14 | Cursor trail image | Pointer moves over full site | Trail sprite opacity, scale, rotate | opacity 0.9 to 0 over 180ms; scale 1.0 to 0.82 and rotate 0 to 6deg over 650ms | 180ms fade, 650ms transform | ease fade, cubic-bezier(.22,1,.36,1) transform | Trail follows pointer, not scroll | CSS measured |
| 15 | Menu entry hover | Hover category tab or row | Colour and background colour | #b8b6ae to #baff00 | 140ms | ease | None | CSS measured |
| 16 | Static pill hover fill | Hover viewer pill | Pill transform and shadow; fill clip-path | not recorded as observed behaviour | 150ms transform and shadow, 380ms clip-path values exist | ease and cubic-bezier(.22,1,.36,1) | None | Not recorded |
| 17 | Width and height morphs | Layout state changes | Panels, width and height | state A size to state B size | 200ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 18 | Background colour shifts | Hover and active states | Buttons and rows, background colour | #242424 to #303030 | 350ms | linear | None | CSS measured |
| 19 | Long transform glides | Reel and canvas moves | Frames and artwork, transform | resting to shifted position | 680ms | cubic-bezier(.22,1,.36,1) | Scroll driven in reel | CSS measured |
| 20 | Cursor line draw | Custom cursor state change | Cursor plus and close lines, scaleX | scaleX 0 to 1 | 240ms | cubic-bezier(.22,1,.36,1) | Follows pointer | CSS measured |
| 21 | Viewer terminal caret | Viewer counter visible | Caret after counter, opacity | opacity 1 to 0, stepped | 1000ms, infinite | steps(1,end) | None | CSS measured |
| 22 | Lab sweep transitions | Entering and leaving Lab | Full-screen colour sweep, clip-path | covered to uncovered and reverse | 720ms | cubic-bezier(.65,0,.35,1) | None | CSS measured |
| 23 | Mobile pill drop | Mobile first paint | Pills, translateY and opacity | translateY -16px to 0, opacity 0 to 1 | 520ms, stagger 45ms | cubic-bezier(.22,1,.36,1) | None | CSS measured, mobile only |
| 24 | JS duration family | Script-driven state changes | Canvas artwork, dialogs, reel frames | state A to state B | 145ms, 190ms, 320ms, 330ms, 360ms, 430ms, 440ms, 460ms, 520ms, 720ms, 780ms, 1200ms values present; 520ms is the most frequent | See row 25 | Scroll and pointer driven | JS literal |
| 25 | JS easing family | Script-driven state changes | Same elements as row 24 | state A to state B | Paired with row 24 durations | cubic-bezier(.22,1,.36,1) most frequent, then cubic-bezier(.65,0,.35,1), cubic-bezier(.55,0,1,.45), cubic-bezier(.16,1,.3,1), cubic-bezier(0,.55,.45,1), cubic-bezier(.4,0,.2,1) | Scroll and pointer driven | JS literal |
| 26 | Quick Scroll reel advance | Scroll in reel view | Frames, transform diagonal | bottom-right to centre to top-left | Scroll-linked, progress readout updates continuously; settle glide 680ms | cubic-bezier(.22,1,.36,1) on settle | Directly scroll driven | Live observed |
| 27 | Reel mode switch | Mode 1 or 2 button | Reel path geometry | straight diagonal to weaving offsets of 120px | Instant geometry change, next scroll uses new path | Not applicable | Applies to subsequent scroll | Live observed |
| 28 | Lab filter narrow | SHADERS filter click | Directory rows, opacity and height | ten rows to one row | 280ms | ease | None | Live observed, timing from CSS family |
| 29 | Shader run and exit | Run shader button, Escape | Fullscreen shader canvas, opacity | opacity 0 to 1 on run, 1 to 0 on exit | 350ms | ease | None | Live observed, timing from CSS family |
| 30 | Bottom pill rotation | Scroll on full site | Bottom pills, rotate | upright to 180 degrees, then stays | 520ms | cubic-bezier(.22,1,.36,1) | Scroll triggered once, does not reverse on scroll up | Live observed |
| 31 | POINTS counter change | Any interaction | Counter text | Stays at POINTS 0 | not recorded | not recorded | not recorded | Not recorded |
| 32 | Offscreen and match reactions | Unknown trigger | Reaction overlays, opacity and transform | Values exist in styles, behaviour never observed | 160ms to 450ms values exist | ease and cubic-bezier(.55,0,.3,1) | not recorded | Not recorded |
| 33 | Mobile project wheel | Mobile viewport | Wheel of project cards | Desktop capture cannot confirm | not recorded | not recorded | not recorded | Not recorded |
| 34 | Slot fill | Unknown trigger | Pill slot fill colour | not recorded | 120ms value exists | ease | not recorded | Not recorded |
| 35 | Nine unopened Lab experiments | Opening a row | Experiment canvas | Placeholder panel only | not recorded | not recorded | not recorded | Not recorded |

Delay vocabulary measured across the stylesheet, for staggered entrances: 22ms, 45ms, 80ms, 90ms, 140ms, 150ms, 160ms, 180ms, 220ms, 240ms, 280ms, 290ms, 350ms, 360ms, 430ms, 500ms, 520ms, 570ms, 640ms, 660ms, 680ms, and 800ms. Use 45ms steps for pill and copy-line staggers unless a row states otherwise. Zero-millisecond durations in the source are visibility toggles, not motion; build them as instant visibility changes paired with the fade rows above.

## Responsive

Desktop reference viewport is 1920 by 1000px. At 390 by 844px the intro gate shows no horizontal overflow, document height equals 844px, and there is no level-one heading to size. Breakpoints measured in the stylesheet: 1100px, 900px, and 700px, plus a combined rule for coarse pointers up to 1100px. Mobile rules: the gate wordmark drops to 40px and the entry pills stack full-width with 16px margins; the full-site artwork stage becomes 92vw wide and 56vh tall; edge pills shrink to 38px tall, 12px labels, and reposition to the four corners and mid-edges without overlapping the artwork; the POINTS counter and award badge move above the bottom pills; category dialogs become full-screen sheets with 20px padding; the thumbnail strip scrolls horizontally with 72px thumbnails; the reel mode buttons move to the bottom-left above the envelope icon; the directory rows wrap filename and size onto two lines. Touch targets stay at least 44px in their smaller dimension, expanding pill hit areas with padding where the visible pill is 38px tall.

## What does not exist

- No prices, no currency, no shop, no cart, no checkout, no payment step. The online-shop line on the About view is text only.
- No footer and no copyright line on any view.
- No contact form, no telephone number, no booking form; booking is a link to the tour view.
- No cookie banner and no consent dialog.
- No account creation or sign-in.
- No stacked homepage sections, services grid, or work grid revealed by scrolling the full site.
- No points mechanic behind the POINTS 0 counter, and no explanation of the green hover text.
- No audio or video playback anywhere.

## Build

Build as a small multi-view front end: gate, full site, quick reel, category views, viewer dialog, lab directory, shader view, and tour view, sharing one stylesheet and one script bundle. The central artwork and trail layer use a single canvas element with device-pixel-ratio scaling capped at 2; placeholder artwork is drawn as labelled gradient panels in the palette colours so the composition reads correctly without media files. Scroll input on the full site is captured with a passive wheel listener and touch deltas, converted to a clamped progress value, and eased back to rest with the 680ms glide. The reel uses native document scroll with a tall track and transforms frames from scroll progress. The shader is a single fragment shader on a fullscreen canvas, paused when the tab is hidden. All placeholder boxes carry role img and an aria-label matching their caption. Focus outlines are 2px solid #baff00 with 2px offset. The visually hidden heading uses the standard clip pattern: 1px size, absolute position, overflow hidden.

## Verify

1. The gate has zero level-one headings, fits exactly one viewport at 390 by 844px with no horizontal overflow, and both entry pills navigate correctly.
2. The full site has one visually hidden level-one heading with the specified text, no footer, and scrolling shifts only the artwork and bottom pills, never revealing a section.
3. Hovering ABOUT or AI hides the artwork and shows the green text; leaving restores the artwork within 200ms.
4. Clicking the artwork opens the viewer at IMG 30•45; thumbnail 2 changes the readout to IMG 2•45 and shows the info pill; Escape and CLOSE both exit.
5. Category counts match: Analog 16 rows, AI 18 rows, Shows 3 rows, Direction 6 rows, and every tab navigates.
6. The Lab SHADERS filter narrows ten rows to one; the shader runs fullscreen and Escape returns with the filter reset to ALL.
7. Quick Scroll progress percentage and vertical label change with scroll, and mode 2 visibly changes the frame path on the next scroll.
8. The POINTS counter reads POINTS 0 after every interaction, and the tour disabled city buttons cannot be activated.
9. With reduced motion requested, marching ants freeze, no trail images spawn, and reveals land instantly.
10. Search the finished build for currency symbols, telephone numbers, and real studio, client, or place names; every search returns zero results outside the reserved example address.

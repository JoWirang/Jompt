---
title: Paloma Revera — Creative Developer in an Ink World
sourceUrl: https://daninka.com/world/
siteType: Portfolio
author: agot
tags: portfolio, webgl, creative-developer, ink-illustration, scroll-walk
---

# Paloma Revera — Creative Developer in an Ink World

## Role

You are a creative developer building a single-page interactive portfolio that behaves like a drawn world the visitor walks through by scrolling. You combine a full-screen canvas scene, a fixed editorial header, a side information panel, station chips along the bottom, and a case-study gallery that opens like a row of book spines. You build exactly what this specification describes: paper and ink colours, a high-contrast serif for display, a mono typeface for interface text, hard offset shadows, square corners, and motion with named durations and easings. Where a state is labelled untriggered, you build it from the measured stylesheet and script values and keep it robust, without inventing extra scenes.

## Goal

Build one immersive page. The viewport is a fixed stage; a 1200vh invisible scroller converts scroll into walking through an ink-drawn canvas landscape. Stations trigger a left panel, bottom chips mark progress, and a progress bar fills. Work opens a book-spine case gallery; a spine opens a case overlay. Negative inverts paper and ink; the language button toggles labels. An evolution line-art intro plays first.

## Rules

- Use only the fictional name, projects, awards, and copy in this specification. Do not add real brands, real people, real places, or real contact details.
- All imagery and video are labelled placeholders. Case videos are muted, looping, inline placeholder panels with a play-state label; do not hotlink media and do not show photographic people.
- The palette is paper, ink blue, and pale cream, with per-case accent colours only inside the gallery and case overlays. No gradients in interface chrome except the gallery radial ground described later.
- Square corners everywhere except circular award medallions, the custom cursor ring, ripple circles, and one pill-shaped primary button variant that is later overridden to square; follow the final square treatment in this specification.
- Hard offset shadows only: 3px by 3px solid ink, growing to 6px by 6px on hover with a minus 2px translation. No blurred shadows.
- Motion values are exact. Do not substitute generic fade durations where milliseconds are given.
- Respect prefers-reduced-motion: intro, header rise, panel rise, chip rise, gallery entrance, and beckoning button animations are disabled, and the world must still be navigable by chips and buttons without scroll-walking.
- Provide a no-JavaScript and no-WebGL fallback document with the same biography, skills, selected work, awards, and contact information in plain sections.
- Accuracy note: measured from served markup, stylesheet, scripts, and headless rendered capture including a software-rendered variant that played the intro. No live human browsing was used. Walk, panels, gallery, and case states that could not be triggered are labelled untriggered and specified from stylesheet and script values.

# Replica Specification

## §1 Palette and type

Light theme tokens, measured from root custom properties:

- Paper: #F7F4EC.
- Ink: #2331C8.
- Ink soft: rgba(35, 49, 200, 0.62).
- Veil, for translucent panels over the scene: rgba(247, 244, 236, 0.94).
- Pure white token: #FFFFFF, used sparingly.
- Black token: #000000, used in shadows and dark case text.
- Deep navy-black: #14142A, used as text on bright accent buttons.
- Gold medallion: #E9B949.
- Pale blue-grey: #CBD2DB.

Dark and negative theme tokens, measured from the dark colour-scheme rule and the Negative toggle logic:

- Paper becomes ink blue: #1424B8.
- Ink becomes pale cream: #F2EBCB.
- Ink soft: rgba(242, 235, 203, 0.68).
- Veil: rgba(20, 36, 184, 0.94).
- A brighter ink variant also appears: #2331C8 in light, with #1424B8 as the deep ground in negative.

Per-case accents, gallery and case only: #FFB8E6, #D2F52E, #FCBF00, #D8F46A, #CFC0FF, #FA4FDC, #FC710C, #5BB263, #1EA8FF, #F4A078, #71030D, #203F28, #F23588, #BDE81C, #FFC845, #A98BFF, #8CC8D7, #F55F5A. Assign one per fictional case; chrome stays paper and ink.

Typography:

- Serif display family: a Bodoni style high-contrast serif, weights 500 and 700, plus italic 500. Use a free Bodoni revival with Georgia and Times New Roman fallbacks. Name the stack in CSS as "Bodoni Replica", Georgia, "Times New Roman", serif.
- Mono interface family: a DM Mono style monospace, weights 400 and 500, with ui-monospace, Menlo, and Consolas fallbacks.
- Base body: 400 weight, 13px, line-height 1.55, mono family, colour ink, background paper.
- Header name: serif, weight 500, clamp(22px, 3.6vw, 40px), line-height 0.95, letter-spacing 0.01em, uppercase. Rendered at 40px with 38px line-height at a 1920px viewport, width about 384px.
- Header subtitle: mono, 11px, letter-spacing 0.14em, uppercase, colour ink soft, margin-top 8px.
- Top buttons: mono, 11px rendered, letter-spacing about 0.1em to 0.14em, uppercase. Rendered heights 31px; widths at desktop about 37px for the language button, 52px for Work, 75px for Links with an arrow, and 82px for Negative.
- Mono microcopy: 10px and 11px at weight 500, letter-spacing 0.14em, uppercase for labels; 12px line-height 1.45 for small paragraphs; 20px line-height 1 for large mono numerals or station numbers.
- Book spine labels: mono weight 600, clamp(11px, 1.15vw, 14px), line-height 1, letter-spacing 0.14em, uppercase, vertical writing mode.
- Primary gallery button: mono weight 700, 13px, letter-spacing 0.14em, uppercase, padding 15px 28px.
- Call-to-action link buttons in panels: mono weight 700, 12px, letter-spacing 0.14em, uppercase, padding 15px 22px, background ink, colour paper, border 2px solid ink.

## §2 Stage, scroller, and canvas layers

- The document body has margin 0, background paper, colour ink, mono base type, side padding at least 16px respecting safe-area insets, and user-select none for the stage chrome. Panel and case text re-enable text selection.
- An invisible scroller element is 1200vh tall, 1px wide, position absolute at left 0 top 0, pointer-events none, aria-hidden. It exists only to give the page scroll length; scroll position maps to walking progress.
- The stage is position fixed, inset 0, height 100vh with a 100lvh enhancement. Inside it, in order: a background canvas oversized beyond the viewport (rendered about 1978px by 1030px at desktop, offset minus 29px, minus 15px, giving parallax headroom), a flood layer for colour washes, a hero layer for large drawn elements, a bottom-terrain layer aria-hidden, and the main WebGL canvas at exactly viewport size, 1920px by 1000px at desktop, with an accessible label describing a figure walking through a drawn world.
- The drawn world itself, in this replica, is a canvas illustration: ink line work on paper, layered hills, plants, and a small walking figure whose leg cycle advances with scroll progress. It does not need a three-dimensional model file; a two-dimensional canvas with the same layer order, colours, and scroll mapping satisfies the replica. Label the canvas placeholder artwork in code comments, not on the page.
- A scroll hint element sits at right 22px, top 33 percent, vertical flex, gap 8px, mono 11px, letter-spacing 0.22em, uppercase, pointer-events none, opacity 0 until shown, transition opacity 700ms. It contains a label and two chevron marks, each 14px by 14px with 2px right and bottom borders, rotated 45 degrees, bouncing as described in the motion table.
- Custom cursor: fixed overlay, ring 38px, border 1.5px ink, dot 8px, mono 10px label; transitions in motion table; hidden on coarse pointers. Click ripples: 12px ink circles expanding per motion table.

## §3 Header and top controls

- Header is fixed, left at least 16px respecting safe-area, top 16px plus safe-area top, pointer-events none, z-index 2. It contains the name as an h1 and the subtitle line: Creative and Digital Lead, Remote, Porto Alba. Use middle-dot separators.
- The name reads Paloma Revera, uppercase by CSS transformation. The subtitle is uppercase mono at 11px in ink soft.
- Top controls container is fixed right at least 16px, top 16px plus safe-area, flex column, align end, gap 8px, z-index 3. The button row contains four buttons: language toggle labelled ES when English is active, Work, Links with a north-east arrow, and Negative.
- Buttons: transparent, ink text, square, ink fill grows left-to-right on hover (background-size 380ms, colour 300ms, transform 280ms, cubic-bezier(0.2, 0.8, 0.2, 1)), hard shadow 3px growing to 6px on hover over 220ms.
- Below the button row, a hint line in mono 11px, letter-spacing 0.1em, uppercase, ink soft, right aligned, max-width 34 characters. It carries short guidance such as scroll to walk. It is hidden on small screens.
- Links button toggles a links box region below the controls, initially hidden, with aria-haspopup, aria-expanded, and aria-controls wiring. Links inside are fictional: an email address at hello@palomarevera.example, followed by further text so the address is never sentence-final, plus two generic profile links labelled Professional Profile and Code Profile with placeholder destinations.
- Negative button toggles the negative theme tokens from section 1 across the whole stage, including canvas ink and paper colours. The toggle must persist only for the session; no storage requirement.
- Language button toggles interface labels between English and a second language. In this replica, translate only short interface labels and keep station copy in English, or provide full fictional translations; do not quote real site copy. The button label shows the language that will be activated.

## §4 Evolution intro

- The intro overlay is fixed inset 0, z-index 9, background paper, display grid, place-items centre, clip-path inset(0 0 0 0), with a closing transition of clip-path 1000ms cubic-bezier(0.76, 0, 0.24, 1) after a 150ms delay. It is aria-hidden and must not trap focus.
- Inside, a drawn line-art strip 1100px by 172px in viewBox terms pans horizontally: a camera track translates over 7000ms ease-in-out forwards, with keyframe holds and steps that move the view across a sequence of figures. A ground line draws itself via stroke-dashoffset from 1100 to 0 over 7000ms cubic-bezier(0.3, 0.5, 0.3, 1) with 100ms delay.
- Seven evolution figures pop in sequence: each figure group starts opacity 0, scale 0.45, translateY 12px, and settles to opacity 1, no transform, over 800ms with cubic-bezier(0.2, 1.4, 0.4, 1), fill both. Delays measured in capture: 300ms, 1200ms, 2100ms, 3000ms, 3900ms, 4800ms, 5700ms, a 900ms stagger.
- Labels under the figures fade and rise: opacity 0, translateY 4px, to opacity 1, no transform, holding, then fading out, over 900ms ease-out, fill both, at the same 900ms stagger starting 300ms. The final label variant stays visible at the end instead of fading out. English labels in order: Molecule, Cell, Fish, Amphibian, Primate, Early Human, Modern Human.
- A loading bar under the strip fills by scaleX from 0 to 0.88 over 7200ms cubic-bezier(0.2, 0.6, 0.3, 1) forwards, transform-origin left, with a hatched fill of repeating 45-degree ink stripes, 2px ink and 5px transparent period. The bar intentionally stops short of full.
- Intro name and role lines rise over 900ms cubic-bezier(0.2, 0.8, 0.2, 1), fill both, from translateY 105 percent and opacity 0 in one rise variant, or translateY 14px in the general rise variant. Use the 14px variant for interface text and the 105 percent variant only inside masked line wrappers.
- After the sequence, roughly seven to eight seconds, the intro clip-path closes upward over 1000ms with the 150ms delay, revealing the stage, header, and controls, whose own entrance animations are timed from page load as listed in the motion table.
- Under reduced motion, the intro is display none and the stage is immediately interactive. On small screens the intro strip scales down to fit width; figures and labels remain legible or the intro shortens.
- A graphics-acceleration gate exists: when the device reports software rendering, a centred message explains that the world would run slowly, with an Enter Anyway link and contact lines beneath. Build this gate only as a performance fallback with fictional contact details; in the replica, prefer entering the two-dimensional canvas world directly so the gate is rarely seen. Label the gate as captured in headless rendering, not as a designed marketing screen.

## §5 Stations, panel, chips, and progress

- Walking progress maps scroll position over the 1200vh scroller to a sequence of stations. Each station has a chip label, a panel title, panel body copy, and optionally a call-to-action that opens the gallery or a case.
- The side panel is fixed left at least 16px, top 50 percent, transform translateY(-46 percent) when hidden and translateY(-50 percent) when open, width min(390px, calc(100vw - 32px)), background veil, border 1px solid ink, padding 20px 22px, z-index 2, opacity 0 and pointer-events none when hidden, opacity 1 and pointer-events auto when open, max-height calc(100 percent - 190px), overflow auto, text selectable, touch-action pan-y. Transition opacity 350ms ease and transform 350ms ease.
- Panel children rise in stagger when the panel opens: each child animates rise 650ms cubic-bezier(0.2, 0.7, 0.2, 1), fill both, delay calc(index times 65ms plus 120ms), from opacity 0 and translateY 14px.
- Panel content for fictional stations, in order: one, Origins, a short paragraph about moving from illustration into code; two, Craft, listing fictional services such as custom storefront builds, branding, creative direction, and illustration, with stack and design tools named generically by category; three, Selected Work, introducing eight fictional cases and a button to open the gallery; four, Recognition, listing fictional award lines without real award-body names, for example Best Interface, Best Experience, and Innovation honours for this site, with years written in words or numerals as plain text; five, Contact, with the email address hello@palomarevera.example followed by a sentence continuing after it, plus generic profile links.
- A beckoning animation draws attention to the panel primary button: over 2600ms ease-in-out, delay 1400ms, infinite, the button rests, then translates minus 2px with shadow growing from 3px to 6px at seventy-six percent, overshoots to plus 1px with 2px shadow at eighty-eight percent, and returns. Hover or focus stops the beckoning.
- Chips navigation is fixed left 0 right 0, bottom 14px plus safe-area, side padding at least 16px, z-index 3. Inside, a horizontal row of station chips, each flex none, white-space nowrap, mono uppercase, with the same fill-on-hover treatment as top buttons. Chips rise on load over 600ms cubic-bezier(0.2, 0.7, 0.2, 1), fill both, delay calc(index times 55ms plus 1200ms).
- Clicking a chip scrolls the page smoothly to that station position over the 1200vh scroller, updating panel, progress, and figure position together. The active chip shows filled ink background with paper text.
- Progress bar is fixed left and right at least 16px, bottom 52px plus safe-area, height 7px, z-index 2, pointer-events none. It contains a track and a fill element plus a marker. Segment dots inside related step indicators are flex 1, height 5px, border 1px solid ink, border-radius 3px, transition background 300ms.
- Step or station text swaps animate with a slide-in from opacity 0 and translateX minus 12px over 500ms cubic-bezier(0.2, 0.9, 0.2, 1), fill both.
## §6 Work gallery of book spines

- The gallery is a full-screen dialog, fixed inset 0, z-index 5, background radial-gradient ellipse 70 percent by 60 percent at 50 percent 40 percent, from a mix of paper thirteen percent into ink, to ink at seventy percent, colour paper, overflow hidden, touch-action pan-y, visibility hidden until opened, user-select none. A light variant uses background paper and colour ink; choose the dark radial ground as primary because it is the first measured rule.
- Gallery top bar contains a kicker label and a close button labelled for returning to the walk. The stage area holds a row of book spines, one per fictional case, eight in total.
- Each spine is flex 0 0 clamp(44px, 5.2vw, 72px), position relative, background set to the case accent, border 0, padding 0, overflow hidden, cursor pointer, colour ink. Transition flex-basis 750ms cubic-bezier(0.65, 0, 0.25, 1), transform 750ms with the same easing, and box-shadow 750ms. On small screens the transition becomes flex-basis 750ms, transform 600ms cubic-bezier(0.2, 0.9, 0.2, 1), height 600ms with the same easing.
- Spine label is absolute inset 0, flex centred, writing-mode vertical-rl, mono weight 600 clamp(11px, 1.15vw, 14px), letter-spacing 0.14em, uppercase, white-space nowrap, transition opacity 300ms. Spine cover content is absolute inset 0, grid centred, padding 12px, opacity 0, transition opacity 400ms, container-type size for cover type scaling.
- Selecting or hovering a spine expands its flex-basis so the cover reveals while neighbours compress, the spine label fades out, and cover content fades in. Only one spine is expanded at a time on desktop; on touch, tapping expands and a second tap or an open button enters the case.
- Gallery entrance: spines animate in from opacity 0, translateZ minus 700px, rotate minus 28 degrees, scale 0.35, reaching opacity 1 by sixty percent, over 1100ms cubic-bezier(0.2, 0.9, 0.2, 1), backwards fill, delay calc(index times 80ms plus 150ms). The gallery heading animates letter-spacing from 0.4em and opacity 0 over 1200ms, delay 300ms, same easing, backwards. The caption block rises from opacity 0 and translateY 26px over 900ms, delay 800ms, same easing, backwards. Caption children repeat a shorter rise of 550ms with the same easing.
- Opening the gallery from the world uses a door or clip-path reveal: script-measured animation from a door-shaped clip to inset(0) over 950ms cubic-bezier(0.7, 0, 0.2, 1), skipped when reduced motion or a quick-entry flag is set. Implement clip-path inset animation on the gallery container.
- Gallery primary button: accent ground, colour #14142A, padding 15px 28px, mono 700 13px uppercase, square corners, shadow 4px 4px 0 ink, beckoning pulse 2600ms, hover stops animation and lifts minus 2px.
- Award medallions are circular, gold #E9B949, transform transition 250ms cubic-bezier(0.2, 0.8, 0.2, 1). Copy-email success pops per motion table row 30.

## §7 Case overlay

- Full-screen dialog, fixed inset 0, z-index 6, background paper, overflow auto, text selectable, padding 16px plus safe-area, bottom 24px. Entrance: opacity 0, translateY 28px, scale 0.985 to rest, 600ms cubic-bezier(0.2, 0.8, 0.2, 1).
- Layout: kicker chip, serif title clamp(30px, 6.2vw, 76px), mono discipline line, large media panel, two-column challenge/work/outcome text, links list, next-case control.
- Media panel: per-case aspect ratio, width min(100 percent, calc(62vh times aspect)), border 1px solid ink at eighteen percent mix, clip reveal inset(0 100 percent 0 0) to inset(0) over 550ms steps(11). Video placeholders are muted, looping, inline labelled panels; no real files.
- Thumbnails transition transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1); link rows transition padding and border-colour 250ms; close and open buttons transition transform 280ms, background 300ms, colour 300ms with hard-shadow hover.

## §8A Motion Table

Each row gives trigger, element, from-to, duration, delay, stagger, easing, scroll behaviour, library plus free alternative, reduced-motion fallback, and source label. Trust order is rendered capture first, then stylesheet, then script literals. Capture reports CSS animation easing as linear by default; stylesheet easings listed here govern.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Header name | Clip-path inset(0 100 percent 0 0) to inset(0 0 0 0) | 1200ms, delay 700ms, no stagger | cubic-bezier(0.7, 0, 0.2, 1) | Fixed | CSS; alt WAAPI | No animation; name visible | CDP tIn 1200ms delay 700ms, plus stylesheet |
| 2 | Page load | Header subtitle | Opacity 0, translateY 14px to opacity 1, none | 900ms, delay 1300ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed | CSS | Visible instantly | CDP rise 900ms delay 1300ms |
| 3 | Page load | Language button | Rise as row 2 | 700ms, delay 1100ms, stagger step 80ms across buttons | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed | CSS | Visible instantly | CDP rise 700ms delay 1100ms |
| 4 | Page load | Work button | Rise as row 2 | 700ms, delay 1180ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed | CSS | Visible instantly | CDP rise 700ms delay 1180ms |
| 5 | Page load | Links button | Rise as row 2 | 700ms, delay 1260ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed | CSS | Visible instantly | CDP rise 700ms delay 1260ms |
| 6 | Page load | Negative button | Rise as row 2 | 700ms, delay 1340ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed | CSS | Visible instantly | CDP rise 700ms delay 1340ms |
| 7 | Page load | Intro camera track | TranslateX across drawn strip with holds | 7000ms, delay 0ms | ease-in-out | Fixed overlay | CSS keyframes; free alternative WAAPI | Intro hidden | CDP cam 7000ms, plus stylesheet |
| 8 | Page load | Intro ground line | Stroke-dashoffset 1100 to 0 | 7000ms, delay 100ms | cubic-bezier(0.3, 0.5, 0.3, 1) | Fixed overlay | CSS on SVG | Intro hidden | CDP ln 7000ms delay 100ms |
| 9 | Page load, staggered | Seven evolution figures | Opacity 0, scale 0.45, translateY 12px to opacity 1, none | 800ms each, delays 300ms to 5700ms, stagger 900ms | cubic-bezier(0.2, 1.4, 0.4, 1) | Fixed overlay | CSS | Intro hidden | CDP evp seven events |
| 10 | Page load, staggered | Evolution labels | Opacity 0, translateY 4px to visible, hold, fade out; final label stays | 900ms each, delays 300ms to 5700ms, stagger 900ms | ease-out | Fixed overlay | CSS | Intro hidden | CDP lph and lphl events |
| 11 | Page load | Intro loading bar | ScaleX 0 to 0.88, origin left | 7200ms, delay 0ms | cubic-bezier(0.2, 0.6, 0.3, 1) | Fixed overlay | CSS | Intro hidden | CDP lbar 7200ms |
| 12 | Intro end | Intro overlay | Clip-path inset(0) to inset closing upward | 1000ms, delay 150ms | cubic-bezier(0.76, 0, 0.24, 1) | Reveals stage; scroll unlocks | CSS transition | No intro | CSS measured; close not captured |
| 13 | Scroll | Walking figure and world layers | Scroll progress over 1200vh maps to forward walk and layer parallax | Continuous, no fixed duration | Linear mapping with smoothing in script; exact smoothing unmeasured | Core mechanic; chips jump to stations | Canvas plus requestAnimationFrame in source; free alternative two-dimensional canvas with same mapping | Chips and buttons navigate without walk animation | Script and layout measured; walk untriggered in capture |
| 14 | Station reached | Side panel | Opacity 0, translateY(-46 percent) to opacity 1, translateY(-50 percent) | 350ms, delay 0ms | ease | Panel fixed while world scrolls beneath | CSS transition | Instant | CSS, untriggered |
| 15 | Panel opens | Panel children | Rise from opacity 0, translateY 14px | 650ms, delay index times 65ms plus 120ms, stagger 65ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed panel | CSS | No animation | CSS, untriggered |
| 16 | Page load | Station chips | Rise from opacity 0, translateY 14px | 600ms, delay index times 55ms plus 1200ms, stagger 55ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Fixed bottom nav | CSS | Visible instantly | CSS measured; chips not rendered in capture gate |
| 17 | Hover or focus | Top buttons and chips fill | Background-size 0 percent to 100 percent width, colour ink to paper | Background 380ms, colour 300ms, transform 280ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Fixed chrome | CSS | Instant fill | CSS, untriggered |
| 18 | Hover | General buttons and call-to-action links | Translate 0 to minus 2px, shadow 3px to 6px | 220ms transform and shadow, 250ms background, 300ms colour | cubic-bezier(0.2, 0.8, 0.2, 1) | None | CSS | No translation | CSS, untriggered |
| 19 | Idle attention | Panel primary button beckon | Rest to minus 2px shadow 6px to plus 1px shadow 2px to rest | 2600ms, delay 1400ms, infinite | ease-in-out | Fixed panel | CSS; stops on hover or focus | No animation | CSS, untriggered |
| 20 | Scroll hint shown | Hint chevrons | TranslateY minus 5px rotate 45 degrees opacity 0.35 to translateY 6px opacity 1 and back | 1300ms, infinite | ease-in-out | Fixed hint; fades opacity 700ms | CSS | Static chevrons | CSS, untriggered |
| 21 | Pointer move and hover target | Custom cursor ring and dot | Ring 38px resizing, label opacity 0 to 1 over target | Size 400ms, transform 200ms, dot 200ms to 250ms, label 250ms | cubic-bezier(0.2, 0.9, 0.2, 1) for ring | Fixed overlay, pointer-events none | CSS plus pointer script; free alternative same | Hidden; native cursor | CSS, untriggered |
| 22 | Click or tap | Ripple circle | Scale 1 to 9, opacity 1 to 0 | 750ms, delay 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Fixed at pointer | CSS animation created by script | No ripple | CSS, untriggered |
| 23 | Work button | Gallery door reveal | Door clip-path to inset(0) | 950ms, delay 0ms | cubic-bezier(0.7, 0, 0.2, 1) | Gallery fixed; world scroll locked | WAAPI in script; free alternative CSS clip-path transition | Instant open | Script literal, untriggered |
| 24 | Gallery opens, staggered | Book spines entrance | Opacity 0, translateZ minus 700px, rotate minus 28 degrees, scale 0.35 to rest | 1100ms, delay index times 80ms plus 150ms, stagger 80ms | cubic-bezier(0.2, 0.9, 0.2, 1) | Fixed gallery | CSS | Visible instantly | CSS, untriggered |
| 25 | Gallery opens | Gallery heading | Opacity 0, letter-spacing 0.4em to normal | 1200ms, delay 300ms | cubic-bezier(0.2, 0.9, 0.2, 1) | Fixed gallery | CSS | Visible instantly | CSS, untriggered |
| 26 | Gallery opens | Gallery caption and children | Rise from opacity 0, translateY 26px; children shorter rise | Caption 900ms delay 800ms; children 550ms | cubic-bezier(0.2, 0.9, 0.2, 1) | Fixed gallery | CSS | Visible instantly | CSS, untriggered |
| 27 | Spine hover or select | Book spine expansion | Flex-basis clamp(44px, 5.2vw, 72px) to expanded, label opacity to 0, cover opacity to 1 | Flex and transform 750ms; label 300ms; cover 400ms | cubic-bezier(0.65, 0, 0.25, 1) | Gallery row; no page scroll | CSS flex transition | Instant expansion | CSS, untriggered |
| 28 | Case opens | Case overlay | Opacity 0, translateY 28px, scale 0.985 to rest | 600ms, delay 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Overlay scrolls internally | CSS | Instant | CSS, untriggered |
| 29 | Case media appears | Case media panel | Clip-path inset(0 100 percent 0 0) to inset(0) | 550ms, delay 0ms, stepped | steps(11) | Inside case scroll | CSS | Visible instantly | CSS, untriggered |
| 30 | Copy email success | Copy control | Scale 1 to 1.12 rotate minus 3 degrees to rest | 450ms, delay 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) | None | CSS | No animation | CSS, untriggered |
| 31 | Tab pull | Coloured file tab | TranslateY 0 to minus 30px at forty percent to rest | 700ms, delay 0ms | cubic-bezier(0.3, 1.4, 0.5, 1) | None | CSS | No animation | CSS, untriggered |
| 32 | Final station celebration | Character group, badges, caption, exit | Script sequence detailed in section 7 | 350ms to 2100ms parts, delays 500ms to about 2500ms | Mixed cubic-bezier values in section 7 | Fixed overlay moment | WAAPI in script; free alternative CSS keyframes | Skipped | Script literals, untriggered |

Excluded as artefacts: none of the captured header or intro events are loader, consent, spinner, player, or skeleton artefacts; the intro loading bar is part of the designed evolution sequence and is included as row 11. The graphics-acceleration gate message captured in headless rendering is a fallback state, not a motion design element.

## §9 Fallback and accessibility

- Without JavaScript or canvas graphics, show a plain paper document: name, biography, services, eight fictional cases, generic recognition, and contact with the example email followed by continuing text. This is also the screen-reader equivalent. Gallery and case are modal dialogs with focus trap, Escape close, and focus return. Chips and spines are buttons with clear names. Arrow keys advance the walk.

## Responsive

- Desktop reference: 1920 by 1000. Header name 40px at left 16px top 16px, width about 384px, height 38px, subtitle below. Controls at right 16px, button height 31px. Background canvas oversized to about 1978px by 1030px. Main canvas exactly viewport size.
- Mobile reference: 390 by 844. CDP shows no horizontal overflow, header name 18px, subtitle hidden, controls constrained to max-width calc(100vw - 215px), hint hidden. Page scroll height in capture reads as the fixed stage with the 1200vh scroller driving progress.
- At or below 760px, and in portrait aspect ratios at or below 9 by 10: panel moves to bottom, left and right at least 16px, width auto, top auto, bottom 76px plus safe-area, transform translateY(10px) hidden to none open, max-height 40 percent, padding 14px 16px. Gallery spines become a vertical stack or horizontal scroll row with height transitions of 600ms. Header name 18px. Chips remain bottom-fixed and may scroll horizontally.
- At max-height 520px and 480px breakpoints, compress panel max-height, hide hint and subtitle, and reduce gallery heading size so controls never overlap the panel.
- At min-width 761px with max-height 800px, reduce panel padding and heading clamps to fit short desktop windows.
- Coarse pointers: larger chip and button hit areas, custom cursor hidden, spine expansion by tap rather than hover, walk progress by touch scroll with the same 1200vh mapping.
- Safe-area insets apply to header, controls, panel, chips, progress bar, gallery, and case padding at all sizes.

## What does not exist

- No conventional long-form article layout in the interactive mode; reading happens in panels and overlays.
- No top navigation bar with page links, no footer columns, no newsletter form, no search field.
- No cards with rounded corners or blurred shadows in the interface.
- No photographic hero image; the hero is drawn canvas line work.
- No pricing, commerce checkout, or currency amounts anywhere, even though several fictional cases concern storefronts.
- No social icon row; contact is text links only.
- No lightbox separate from the case overlay.
- No autoplay sound. Case video placeholders are muted by design.
- No infinite scroll beyond the final station; the walk ends and offers return to start.

## Build

- Build as a single page with layered fixed stage, canvas rendering loop driven by requestAnimationFrame, scroll progress read from the 1200vh scroller, and state for current station, theme, language, gallery open, expanded spine, and open case.
- Canvas drawing: paper ground, ink line landscape in at least three parallax layers, a walking figure with a simple leg cycle tied to progress, and station landmarks that grow or reveal as progress approaches them. Keep drawing code self-contained; no external model or texture files are required for the replica.
- Use CSS custom properties for paper, ink, ink soft, and veil, switched by a data-theme attribute for Negative and by prefers-color-scheme for initial dark preference.
- Fonts: free Bodoni style serif at weights 500, 700, italic 500, and mono at 400 and 500, font-display swap, subset to Latin.
- Intro: inline SVG strip with the seven figures as simple line drawings, camera track transform, ground line dash animation, labels, and hatched bar, all timed as in section 4, removed from the accessibility tree and skipped under reduced motion.
- Gallery and case overlays as dialog elements or equivalent modal regions with focus management, Escape handling, and scroll locking of the underlying walk.
- Placeholder media panels labelled with case title plus the words Placeholder Video or Placeholder Still, accent-tinted ground, and a centred mono label.
- Performance: cap canvas device pixel ratio at 2, pause rendering when the tab is hidden or an overlay fully covers the stage, and keep the fallback document in the initial markup.

## Verify

- On load at 1920 by 1000, check header name clip reveal 1200ms delay 700ms, subtitle rise 900ms delay 1300ms, and four control buttons rising 700ms at delays 1100ms, 1180ms, 1260ms, 1340ms.
- Check intro figures popping at 900ms stagger from 300ms to 5700ms, ground line drawing over 7000ms, camera pan 7000ms, bar reaching scaleX 0.88 over 7200ms, then overlay closing over 1000ms after 150ms delay. Under reduced motion, confirm no intro appears.
- Scroll through the 1200vh scroller and check the figure walks, layers parallax, progress bar fills, chips activate in order, and each station panel fades and translates over 350ms with children staggering at 65ms steps from 120ms.
- Click each chip and confirm smooth travel to its station with panel, progress, and active chip in agreement.
- Toggle Negative and confirm paper and ink tokens swap to #1424B8 ground and #F2EBCB ink across chrome and canvas. Toggle language and confirm only labels change and the button shows the next language.
- Open Work and check the 950ms door clip reveal, spines entering over 1100ms with 80ms stagger from 150ms, heading letter-spacing settling over 1200ms, caption rising over 900ms from 800ms delay, spine expansion over 750ms, and case overlay entrance over 600ms with media clip drawing in eleven steps over 550ms.
- Check hover fills on buttons and chips over 380ms, hard shadows growing from 3px to 6px with minus 2px translation over 220ms, beckoning buttons stopping on hover or focus, ripples expanding to scale 9 over 750ms, and custom cursor ring transitions at 400ms.
- At 390 by 844, check no horizontal overflow, header name 18px, subtitle and hint hidden, panel docked to the bottom, and chips reachable by horizontal scroll.
- Disable JavaScript and confirm the fallback document contains biography, services, eight fictional cases, recognition, and contact. Disable canvas graphics and confirm the same fallback or a clear enter-anyway gate with fictional details.
- Search finished page text for any real brand, person, place, award body, or email domain other than the fictional example address, and remove anything found. Confirm no currency symbols or codes appear anywhere.

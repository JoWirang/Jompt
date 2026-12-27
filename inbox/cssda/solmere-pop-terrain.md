---
title: Cohort Ridge — A City of Ages in Three Dimensions
sourceUrl: https://pop.ashwyn.studio
siteType: Art, Culture & Media
author: agot
tags: data-visualisation, 3d, interactive, dashboard, dark-ui
---

# Cohort Ridge — A City of Ages in Three Dimensions

## Role

You are a senior front-end engineer and data-visualisation designer. Build a single-page, full-viewport interactive 3D terrain that turns resident counts by single year of age, calendar year, and sex into a landscape of thousands of slender bars, wrapped in a quiet dark glass heads-up display. You own the WebGL scene, the synthetic dataset, every control, the guided tour, and all motion timing in this specification.

## Goal

Recreate the reference experience as an original fictional product named Cohort Ridge. A visitor lands on a black stage, sees a welcome card over a slowly revealed ridge field of blue and pink bars, and can then orbit the terrain, isolate one calendar year, one age, or one birth cohort, switch colour logic, jump between five camera views, play time forward, read statistics, open notes and a geometry tuner, and take a narrated-style guided tour with captions. The whole page is one fixed stage with no document scrolling: every panel floats above the canvas.

## Rules

- Fictional content only. The brand is Cohort Ridge, the place is the invented harbour city of Valmere, the narrator voices are named Wren and Solace, and every number comes from a synthetic dataset you generate in code. Never use a real city, a real statistics agency, a real person, or a real dataset.
- No external data fetch is required for the finished build. Generate the dataset deterministically in the browser so the page works offline and every reload shows the same terrain. A loading overlay may simulate a brief fetch, but it must resolve from local data.
- Media are labelled placeholder boxes only. There are no photographs, no logos, and no video files. The 3D terrain itself is drawn with WebGL geometry, not an image.
- Keep the stage fixed at 100 percent of viewport width and height, with overflow hidden on the body. Panels must never cause page scroll.
- Every animation must state its trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback. The motion table in section 8A is normative.
- Colour is data, not decoration. Blue always means the first group, pink always means the second group, teal always means interface accent and selection, and copper always means a highlighted cohort diagonal. Do not swap these meanings anywhere.
- All controls must be real buttons, selects, or range inputs with visible focus states and text or aria labels. Icon-only buttons need an aria-label and a tooltip.
- Text sizes are small and dense by design. Do not inflate the interface into a marketing page; this is an instrument, closer to a cockpit than a landing page.
- Contact details, if shown in the notes drawer, use a fictional address ending in the reserved example domain, for instance hello@cohortridge.example, and such an address must never be the last token of a sentence.
- No prices, no currency, no commerce. This is a free exploratory instrument.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet custom properties and used verbatim:

- Ink background: #000000, used for the page, the stage clear colour, and the boot overlay.
- Bone text: #e6efee, primary interface text.
- Dim text: #8fa5a3, secondary labels and inactive controls.
- Faint text: #617876, captions, tick labels, and uppercase micro-labels.
- First-group blue: #5aa9f0.
- Second-group pink: #f279b4.
- Copper highlight: #d2803f, reserved for the selected birth-cohort diagonal and its legend swatch.
- Teal accent: #48cfc0, brand wordmark, active states, focus rings, and selection outlines. A deep teal #14a59e appears in gradient stops, and a warm amber #ffd166 appears once for a warning glyph.
- Glass panel fill: rgba(16, 26, 31, 0.52), with a lighter inner wash of rgba(255, 255, 255, 0.045).
- Hairline edge: rgba(255, 255, 255, 0.085), strengthening to rgba(255, 255, 255, 0.16) on hover and for tooltip borders.
- Welcome scrim: rgba(2, 5, 7, 0.45).
- Panel shadow: 0 20px 48px rgba(0, 0, 0, 0.55) plus an inset top highlight of 0 1px 0 rgba(255, 255, 255, 0.07).
- Backdrop filter on every glass surface: blur(22px) saturate(165 percent), with the vendor-prefixed property included for Safari.

Typography uses three families. The interface sans is a rounded humanist sans in the Nunito family, falling back to system-ui, then Segoe UI, then sans-serif; body size is 16px. The display serif is a high-contrast Garamond-style serif, falling back to Georgia and Times New Roman, used only for the brand wordmark at 36px, weight 600, line-height 1, letter-spacing 0.005em, coloured teal #48cfc0 with the second word of the brand in bone #e6efee. The mono is an IBM Plex Mono style stack, falling back to ui-monospace and monospace, used for every numeric readout, tick label, and statistic so digits align in columns with tabular figures.

Interface text scale, all measured: micro-labels 9px and 10px uppercase with letter-spacing between 0.09em and 0.17em; captions and ticks 11px; dense labels 12px; control labels 13px; body and dock text 14px; caption card text 15px at line-height 1.55; welcome heading 28px in the serif; brand 36px. The tagline under the brand is 9px, uppercase, letter-spacing 0.17em, bone coloured, margin-top 7px. Weights are 400 for text, 500 for headings, 600 for the brand, and 700 only for the primary welcome button label.

Geometry tokens: page inset 12px on desktop and 8px on mobile; top bar height 70px on desktop and 54px on mobile; glass radius 12px; welcome card radius 16px; icon buttons 36px square with 8px radius, shrinking to 32px on mobile; pill radius 999px; tooltip radius 8px.

## §2 Stage and 3D terrain

The stage is a fixed element filling the viewport, inset 0 on all sides, holding one WebGL canvas. Behind the bars, paint a near-black radial vignette so the centre of the field reads slightly lifted from pure #000000 while the corners stay ink. There is no ground plane texture, no skybox, and no photographic backdrop.

The terrain is a grid of instanced boxes. One axis is single year of age, from age 0 to age 90 and over, running left to right across the front of the scene. The other axis is calendar year, from 1980 to 2026, receding away from the camera, so the nearest row is the most recent year and the farthest ridge is the earliest. Bar height encodes resident count for that age, year, and selected group. Default geometry, taken from the reference tuner defaults: bar width 0.38 units, age gap 0.64 units, bar depth 1.80 units, year gap 0.75 units, and height scale 50 units for the tallest bar. Bars are boxes translated so their base sits on the ground plane and only their height scales.

Generate the synthetic dataset with a seeded pseudo-random generator so it is stable: a broad working-age bulge that moves diagonally as years advance, a narrow childhood base that widens slightly in later years, a long thin tail past age 80, and a gentle sex-ratio tilt that flips sign after age 65. The diagonal movement of the bulge is the story of the piece: a birth cohort must be visible as a copper-lit diagonal ridge running through the field when cohort mode is active.

Colour logic has four modes, switched from the dock. Balance mode colours each bar by the ratio between the two groups, blending #5aa9f0 through a pale neutral to #f279b4. Ramp mode colours by height alone, from deep teal #14a59e at the base to bright teal #48cfc0 and finally amber #ffd166 at the peaks. Cohort delta mode colours by change since the previous year, copper #d2803f for growth and dim slate for decline. Combined mode stacks or blends both groups into one bar per cell. A separate share control chooses Both, First group, or Second group, and the unchosen group fades to 12 percent opacity rather than disappearing, so context survives.

Selection works three ways. Isolating a year dims every other row to 10 percent opacity and lifts the chosen row. Isolating an age dims every other column. Isolating a cohort lights one diagonal in copper #d2803f with a hatched overlay texture, generated on a small canvas with diagonal strokes, while the rest of the field dims. A median-age marker can be toggled: a thin teal plane or line standing at the median age for the selected year, labelled in mono type. A 90-plus band toggle brackets the final open-ended age column with a faint outline. Hovering any bar shows the tooltip described in section 6 and outlines the bar in teal.

Camera behaviour: drag to orbit with damped inertia, wheel or pinch to zoom within fixed limits, and right-drag or two-finger drag to pan, clamped so the terrain can never leave the frame entirely. Five preset views sit in the dock: Isometric, Front, Left, Right, and Top. Choosing one tweens the camera position and target together. Autofocus reframes the current selection. Orbit toggle starts a slow continuous rotation around the terrain centre. Refresh resets selection, colour mode, and camera to the opening framing.

## §3 Header, brand, and legend

Top-left, inset 12px from the corner, sits the brand block with no panel behind it, so the wordmark floats directly over the terrain. First line: Cohort in teal serif, Ridge in bone serif, 36px. Second line: the tagline VALMERE RESIDENT TERRAIN in 9px uppercase bone. Third line, the subtitle in 12px dim text: Single years of age across, years receding, residents up. The subtitle and the legend hide below the 768px breakpoint.

Under the subtitle, the legend is a glass panel listing the active colour meaning with 10px square swatches: blue #5aa9f0 for the first group, pink #f279b4 for the second group, copper #d2803f for the selected cohort, teal #48cfc0 for median and selection. In ramp mode the legend swaps to a horizontal gradient bar from #14a59e through #48cfc0 to #ffd166 with mono tick labels under it. Legend text is 11px dim, swatches have 2px radius, and rows are 18px tall.

Top-right is a row of six glass icon buttons, each 36px square, 8px radius, gap 6px, glyph 17px, colour dim #8fa5a3 rising to bone on hover with a rgba(255, 255, 255, 0.05) wash. In order: Home, which resets the view; Tour, a play triangle that starts the guided tour; Voice, a speaker that toggles spoken-style narration captions and switches between the two narrator names Wren and Solace in the tuner; Notes, which opens the notes drawer; Tuner, sliders that open the geometry drawer; and a statistics toggle. Every button carries a tooltip naming its action, appearing after a short hover delay.

A statistics panel can open beneath the top-right row: a glass card, padding 10px 12px, with a two-column definition list in 11px mono, terms in faint #617876 and values in bone, rows for selected year, selected age or cohort, total residents, median age, oldest band share, and the balance between groups. A footnote line in 10px faint text explains that figures are synthetic and illustrative.

## §4 Bottom dock and scrubbers

The bottom centre holds the control dock, a glass panel, max-width min(1088px, 100 percent), padding 10px, arranged as stacked rows with 8px gaps, inset 12px from the bottom and sides. A slim handle bar at its top collapses and expands the dock; the handle is full width, padding 3px 6px, 11px uppercase letter-spaced faint text with a chevron that rotates 180 degrees when collapsed.

Row one holds three segmented control groups, each a pill track with a rgba(255, 255, 255, 0.045) fill and 1px edge border. Colour group: Balance, Ramp, Cohort delta, Combined. Share group: Both, First group, Second group. View group: Isometric, Front, Left, Right, Top. Segment labels are 12px, padding 6px 12px, inactive colour dim, active segment filled teal-tinted rgba(72, 207, 192, 0.16) with bone text and a teal hairline. Beside the groups sit four small toggle buttons: Autofocus, Orbit, Median, and 90-plus band, plus a Refresh button, all 12px with the same glass treatment and a pressed state shown by the teal tint.

Row two holds three scrubbers, each labelled in 11px uppercase faint text with a mono value readout: Years, Ages, and Cohorts. Each scrubber is a range input spanning its full domain, 1980 to 2026, 0 to 90, and the corresponding birth years, with a play button at its left. Pressing play advances that scrubber one step at a time and updates the isolation in the scene; pressing again pauses. A separate All years, All ages, and All cohorts reset chip beside each scrubber clears that isolation. The range track is 3px tall, rgba(255, 255, 255, 0.14), with the filled portion teal; the thumb is a 14px circle, bone fill, teal ring, and it grows slightly on hover.

When the dock collapses, it shrinks to a narrow pill showing only the handle, and the terrain gets the full stage. When the guided tour is running, the dock fades out entirely and stops receiving pointer events, returning when the tour ends.

## §5 Welcome card, boot overlay, and tour captions

On first load a boot overlay covers the stage: solid #000000, centred column, the brand lockup in serif, a 16px weight-500 heading reading Loading resident data, a 13px dim line reading Preparing the Valmere terrain, and a 180px by 3px progress track in rgba(255, 255, 255, 0.12) with a teal segment sliding inside it. The overlay fades out once the dataset is generated and the first frame has rendered. A hidden file-drop affordance exists for completeness: dragging a data file over the stage shows a dashed teal outline and the line Drop the dataset file here, or click to choose a file, but the fictional build may simply acknowledge the drop and keep the synthetic data.

After the boot overlay clears, the welcome card appears over a scrim of rgba(2, 5, 7, 0.45). The card is glass, width min(432px, 100 percent), padding 32px 28px 24px, radius 16px, text centred. Heading in 28px serif: Welcome to Cohort Ridge. Body in 14px bone at line-height 1.6: Hello, first-time visitor. This is Valmere as a landscape: every ridge is an age group, every row a year, shaped by decades of births, ageing, and migration. A second paragraph invites the visitor to take the guided tour for a quick flight through the story, or to explore freely, and notes the tour can be started any time with the play button at the top right. Two actions sit side by side: a primary teal-filled button, Take the tour, dark text on #48cfc0, and a ghost glass button, Explore on my own. Choosing either dismisses the card; the choice is remembered for the session only.

The guided tour is a sequence of at least six stops. Each stop tweens the camera to a framed viewpoint, applies a selection or colour mode, and shows a caption card bottom-centre: glass, max-width min(640px, calc(100vw - 40px)), padding 14px 20px, radius 12px, 15px text at line-height 1.55, centred, with previous and next chevron buttons at its sides in 13px dim text brightening on hover. Caption text cross-fades between stops. Stops should cover the opening ridge, the moving working-age bulge, one isolated year, one copper cohort diagonal, the lengthening old-age tail, and the median marker. The final stop restores the opening view and returns the dock. Escape ends the tour at any point.

## §6 Drawers, tooltip, pill, and focus labels

Two drawers slide in from the right edge, each glass, width min(360px, calc(100vw - 16px)), inset 12px from the right and bottom, with a header row containing a 14px weight-600 title and a close button. The notes drawer contains short sections explaining how to read the terrain, what each colour mode means, keyboard shortcuts in mono kbd chips, and credits naming the fictional Valmere Civic Data Atelier, with the contact address hello@cohortridge.example placed mid-sentence. Its body scrolls internally with a thin scrollbar, thumb rgba(255, 255, 255, 0.15) on transparent.

The tuner drawer holds five sliders with mono value readouts, matching the measured defaults: Bar width 0.38, Age gap 0.64, Bar depth 1.80, Year gap 0.75, and Height 50. Moving any slider rebuilds the instanced geometry live. Below the sliders, a narrator row offers the two fictional voice names Wren and Solace as a segmented pair, affecting only the caption attribution line. A reset link restores all five defaults.

Hovering a bar shows a tooltip: fixed position following the pointer with a 12px offset, glass fill, 1px border in rgba(255, 255, 255, 0.16), radius 8px, padding 9px 11px, 12px text at line-height 1.5, pointer-events none, white-space nowrap. It lists age, calendar year, birth cohort, and the two group counts in mono figures with blue and pink dots. A status pill appears bottom-centre above the dock when a selection changes, announcing it in 13px tabular figures, padding 8px 18px, radius 999px, then fading away. Focus labels are small mono tags projected from 3D anchor points for the selected year, age, and cohort, each with a 6px teal dot and 11px bone text on a dark chip; they rise 10px and fade in when a selection is made and sink and fade out when it clears.

## §7 Footer and keyboard

A minimal footer sits bottom-left, 11px faint text: a copyright line with the current year, the fictional atelier name, and a Notes link that opens the notes drawer. Footer links brighten from faint to bone on hover. Keyboard support: arrow keys step the active scrubber, space plays or pauses it, number keys 1 to 5 choose camera views, letter keys toggle orbit and median, and Escape closes drawers, clears selection, or ends the tour in that order. Focus rings are 2px teal #48cfc0 outlines offset by 2px on every interactive element.

## §8A Motion Table

Sources are labelled honestly. CDP rendered means the value was captured from the running page through the browser Animation domain. CSS measured means the value was read from transition and animation declarations in the stylesheet. JS literal means a duration constant found in the script bundle. Rendered easing matched declared easing in every captured case; where the browser reported the keyword ease, the stylesheet also declared ease or omitted the timing function, which defaults to ease.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | First load, data ready | Welcome overlay opacity | 0 to 1 | 500ms, delay 0ms | ease | Stage fixed, no scroll | CSS transition; no library needed | Instant appearance, transition removed | CDP rendered |
| 2 | First load, data ready | Welcome card transform translateY | 12px to 0px | 500ms, delay 0ms | ease | Stage fixed | CSS transition | Card appears in place | CDP rendered |
| 3 | Hover or focus on any button or select | Background, colour, border colour | Resting glass to hover wash | 160ms, delay 0ms, all four border sides together | ease, declared by omission and rendered as ease | None | CSS transition | Colour still changes, duration set to 0ms | CDP rendered and CSS measured |
| 4 | Boot complete | Boot overlay opacity, then visibility | 1 to 0, visible to hidden | 600ms opacity, visibility flips after 600ms delay | ease | Stage fixed | CSS transition | Overlay removed instantly | CDP rendered, loader artefact excluded from the genuine count |
| 5 | Boot loading | Progress segment left position | minus 30 percent to 100 percent, looping | 1500ms per loop, infinite | ease-in-out declared; the browser reported linear for this loader loop, so implement ease-in-out and note the discrepancy | None | CSS keyframes | Static half-filled track | CSS measured, loader artefact |
| 6 | Open or close a drawer | Drawer transform and opacity, visibility | Translated 24px right and opacity 0 to resting and opacity 1; closing reverses with visibility delayed 350ms | 350ms transform, 240ms opacity, visibility 0ms with 350ms delay on close and 0ms delay on open | cubic-bezier(0.35, 0, 0.15, 1) for transform, ease for opacity | Drawer body scrolls internally | CSS transition | Drawer appears without sliding | CSS measured |
| 7 | Expand or collapse the dock | Dock max-width, padding, radius, margins, opacity, transform | Collapsed pill to full dock and reverse | 400ms max-width, 300ms padding and radius, 400ms opacity and transform; on collapse the size changes wait 320ms while the body fades first | cubic-bezier(0.3, 0, 0.2, 1) for max-width, ease for the rest | None | CSS transition | Instant resize, transition none | CSS measured |
| 8 | Dock body opens | Dock body max-height, opacity, margin-top | 0 and opacity 0 to natural height and opacity 1 | 350ms height with 400ms delay, 250ms opacity with 550ms delay, so the shell grows before content fades in | ease | None | CSS transition | Content shown immediately | CSS measured |
| 9 | Dock body closes | Dock body max-height, opacity, margin-top | Natural to 0 and opacity 0 | 300ms height, 150ms opacity, 300ms margin, no delay | ease | None | CSS transition | Instant | CSS measured |
| 10 | Tour starts or ends | Dock opacity, transform, visibility | Visible to opacity 0, translateY 12px, hidden after 400ms; reverse on tour end | 400ms, visibility delay 400ms when hiding | ease | None | CSS transition | Dock toggles instantly | CSS measured |
| 11 | Tour stop changes | Caption card opacity and transform | Opacity 0, translateY 8px to opacity 1, translateY 0 | 450ms, delay 0ms | ease | None | CSS transition | Caption swaps instantly | CSS measured |
| 12 | Caption text swaps within a stop | Caption text opacity | 1 to 0 to 1 | 250ms each way | ease | None | CSS transition | Instant swap | CSS measured |
| 13 | Hover caption previous or next | Colour and background | Dim to bone with wash | 150ms | ease | None | CSS transition | Instant colour change | CSS measured |
| 14 | Selection announced | Status pill opacity and transform | Opacity 0, translateY 6px to opacity 1, translateY 0, then reverse after a hold | 220ms in and out | ease | None | CSS transition | Pill appears and disappears instantly | CSS measured |
| 15 | Selection made | Focus label chip opacity and transform | Opacity 0, translateY 10px to opacity 1, translateY 0 | 340ms, fill both | cubic-bezier(0.2, 0.7, 0.3, 1) | Labels track 3D anchors each frame | CSS keyframes | Label shown statically, animation none | CSS measured |
| 16 | Selection cleared | Focus label chip opacity and transform | Opacity 1 to 0, translateY 0 to 10px | 260ms, fill both | ease-in | None | CSS keyframes | Label removed instantly | CSS measured |
| 17 | Pointer moves over bars | Tooltip opacity | 0 to 1 on entering a bar, 1 to 0 on leaving | 120ms | ease | Tooltip follows pointer | CSS transition | Tooltip still shows, no fade | CSS measured |
| 18 | Hover footer link | Link opacity | 0.75 to 1 | 180ms | ease, by omission | None | CSS transition | Instant | CSS measured |
| 19 | Dock handle toggled | Handle chevron transform rotate | 0deg to 180deg | 300ms | ease | None | CSS transition | Chevron flips instantly | CSS measured |
| 20 | Notes section expanded | Disclosure marker transform rotate | 0deg to 90deg | 200ms | ease | Drawer scrolls internally | CSS transition | Instant | CSS measured |
| 21 | Camera preset, autofocus, or tour stop | Camera position and target, plus selection dimming in the shader | Current framing to preset framing | Use the script tween constants found in the bundle: 180ms for small UI tweens, 240ms for selection changes, 280ms for camera moves, 320ms for tour flights; no stagger | Cubic ease-out in code; a cubic-bezier(0.25, 0.8, 0.25, 1) curve also appears in the bundle for one tween | No page scroll; wheel zooms the camera instead | Three.js with a hand-rolled tween, free; alternative is plain WebGL2 with the same tween maths | Camera jumps to the preset, selection still applies | JS literal |
| 22 | Orbit toggle on | Camera azimuth | Continuous rotation around terrain centre | One revolution per 60 seconds, linear, until toggled off or the user drags | linear | None | Three.js render loop | Orbit disabled entirely | JS behaviour, duration is a build choice |
| 23 | Scrubber play pressed | Active scrubber value and scene isolation | Step by step through years, ages, or cohorts | One step every 280ms, wrapping or stopping at the end with the play glyph restored | Step changes ease through the 240ms selection tween | None | requestAnimationFrame timer | Play advances in larger steps with no camera motion | JS literal cadence |

Reduced-motion summary, measured from the stylesheet: under prefers-reduced-motion reduce, dock transitions are removed, focus-label animations are removed, and welcome overlay and card transitions are removed. The build must extend the same treatment to drawers, captions, pill, and tooltip, disable orbit and tour camera flights while still showing captions, and keep every control fully usable. Note that the reference declares the loader keyframes as ease-in-out while the browser reported linear during capture; treat the declared value as the design intent and the rendered value as a capture artefact of the loading loop.

## Responsive

One breakpoint at 768px and below. Page inset drops from 12px to 8px and top bar height from 70px to 54px. The brand shrinks from 36px to 24px, the tagline to 8px with letter-spacing 0.13em, and the subtitle and legend are hidden entirely. Top-left width is capped at calc(100vw - 152px) so it never collides with the icon row. Icon buttons shrink to 32px with 17px glyphs and a 6px gap. The statistics panel stretches to full width with 11px text and wrapping values. The caption card uses 13px text, padding 10px 14px, line-height 1.5. The pill uses 12px text and padding 6px 14px. The bottom dock spans left 8px to right 8px with 6px padding and full width; segmented groups wrap onto two lines and scrubbers stack vertically, each full width, so the dock may grow taller but must remain collapsible to its pill. Drawers inset 8px from the right; the notes drawer width becomes calc(100vw - 16px) and the tuner min(280px, calc(100vw - 16px)). The welcome card keeps min(432px, 100 percent) width with 20px page padding. Mobile capture at 390 by 844 showed no horizontal overflow and a body height equal to the viewport, confirming the fixed-stage model; there is no h1 element, the brand is a styled div, so heading order for assistive technology should be supplied with an aria-labelled heading in the build.

## What does not exist

There is no marketing hero, no pricing, no sign-up form, no account system, no checkout, and no newsletter. There is no document scrolling, no sticky header, and no footer sitemap; the footer is one line. There are no photographs, no video, no logos, and no social links. There is no light theme; the stage is always ink black. There is no map, no table view, and no download button in the interface, although a file-drop affordance exists. The narrator voices are caption attributions only; the build must not claim real audio. Statistics are synthetic and must be labelled as such wherever they appear.

## Build

Build as a single page with a WebGL scene. Use Three.js from a public CDN or bundle it; the free alternative is hand-written WebGL2 with instanced boxes, which is feasible because the geometry is one repeated box. Generate the dataset in code with a seeded generator: ages 0 to 90-plus, years 1980 to 2026, two groups per cell, roughly nine thousand bars, drawn as instanced meshes split by group so share fading is a material opacity change. Colour modes are per-instance colour updates, recomputed on mode or selection change, never per frame. Dimming for isolation is also per-instance colour and opacity, tweened over 240ms by interpolating instance colours on the CPU for the affected set. The cohort hatch is a small generated canvas texture applied to a second instanced mesh shown only for the selected diagonal. Labels are HTML chips projected each frame from anchor points. All interface panels are HTML and CSS above the canvas with the glass treatment from section 1. Keep the whole build in one HTML file or a small static bundle with no server dependency, no analytics, and no external fonts required at runtime; system fallbacks must look acceptable if the named families are absent.

## Verify

Check the following before delivery. The stage fills the viewport with no scrollbars at desktop and at 390 by 844. The boot overlay fades over 600ms and the welcome card rises 12px over 500ms with ease. Buttons transition colour over 160ms. Drawers slide over 350ms with cubic-bezier(0.35, 0, 0.15, 1) while fading over 240ms. The dock expands with the 400ms cubic-bezier(0.3, 0, 0.2, 1) width change and the delayed body fade, and collapses with the 320ms delayed size change. Isolating a year, an age, and a cohort each dims the rest of the field and shows the correct focus label and pill. All four colour modes and all three share modes render with the exact hex values in section 1. The five camera presets, autofocus, orbit, median, 90-plus band, and refresh all work by pointer and keyboard. The tour visits at least six stops with 450ms caption transitions and hides the dock. Tuner sliders rebuild geometry live from the five measured defaults. With reduced motion emulated, transitions and label animations are gone, orbit and camera flights are disabled, and every control still works. No real place, person, agency, or dataset name appears anywhere in the build.

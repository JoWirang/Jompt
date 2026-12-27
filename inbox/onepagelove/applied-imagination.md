---
title: The Curiosity Altitude — An Essay on Reimagining Work
sourceUrl: https://applied-imagination.gpc.consulting/
siteType: Media & Entertainment
author: tole
tags: essay, scrollytelling, editorial, interactive, typography
---

# The Curiosity Altitude — An Essay on Reimagining Work

## Role

You are a front-end developer and creative technologist building a single-page, scroll-driven essay for a fictional strategy studio. The page is a long-form argument about why teams buy powerful new tools and then use them only to polish yesterday's tasks, and what changes when they reimagine the work itself. You work with a sticky masthead over a painted sky, a fixed altitude readout that descends as the reader scrolls, word-by-word blurred text reveals, oversized sticky statement scenes, an animated line chart, a probability-bar headline, a two-column paper exercise with pick-up tools, a "too familiar to too radical" spectrum slider that spawns falling objects, and a closing contact-plus-newsletter block on the "ground". Every photograph, portrait, prop, cloud layer, and illustration is a labelled placeholder box or a simple vector shape you draw yourself; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of descending through an argument. The reader starts at cruising altitude — a calm sky, a huge serif title, one sentence of promise, a byline — and literally loses altitude as they read: a fixed mono readout counts down from 30,000 feet toward the ground, clouds drift past in foreground and background layers, and each chapter lands closer to earth until the final form sits on a solid "ground" panel. The essay alternates quiet reading columns (words sharpening from blur as they enter) with full-viewport sticky scenes where a single huge sentence, a pair of tilted paper tags, a chart, or a probability bar performs the point being made. Two interactive set pieces break the reading rhythm: a split-screen exercise contrasting a narrow prompt with an open one, where paper sheets can be crumpled and tools picked up, and a spectrum slider the reader drags between "too familiar" and "too radical" while objects tumble in. Success means the scroll itself feels like the argument: smooth, continuous, altitude always visible, motion mostly scroll-linked rather than timed, with a few hard stepped "cut paper" jitters as the only looping decoration. Nothing looks like a dashboard, a landing page, or a blog template.

## Rules

- Fictional content only. The studio is "Northlight Practice", the essay is "The Curiosity Altitude", and the author is the fictional consultant "Mara Venn". Invent every company, airline, university, product, person, place, statistic label, and date. Do not use any real brand, real studio, real person, real product, or real place name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — layered painted clouds above a mountain ridge]`, `[PORTRAIT PLACEHOLDER — author at a studio desk]`, `[PROP PLACEHOLDER — vintage fountain pen, cut out]`, `[PROP PLACEHOLDER — paper scissors, cut out]`, `[OBJECT PLACEHOLDER — smart kettle, three-quarter view]`. Placeholder boxes may carry a subtle gradient or slow drift so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown in the interface must be fictional and use a `.example` address, for example `hello@northlight.example`, `https://northlight.example/essays`, and `https://letters.northlight.example/subscribe`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation. The only form is the closing contact/newsletter block specified below.
- No proprietary font names. Describe and implement type by character only (see §1): an editorial serif for display, a neutral grotesque sans for body, and a mono for labels.
- Colour is restricted to the measured palette in §1. Do not invent extra accent colours; intermediate tones come from opacity or colour-mixing of the measured colours.
- Motion timings must come from the §8A Motion Table. Most motion is scroll-linked (progress-driven, no duration); where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate, never as measured.
- The page scrolls natively and continuously. Sticky scenes pin for their measured scroll lengths; there is no scroll-jacking, no snap, and no discrete chapter navigation.
- Sound is off; nothing autoplays audibly and there is no sound toggle.
- The whole experience must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents, and the spectrum slider must be a real, labelled range input.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity or a mix of these:

| Role | Hex | Usage |
|---|---|---|
| Canvas / paper | `#faf5ee` | Page ground, light text on coloured tags, form panel |
| Ink | `#232424` | Body text, headings, hairlines, chart strokes |
| Signal red | `#f94e2a` | Primary accent, focus outline, first probability segment, spectrum end |
| Violet | `#9b338f` | Chapter labels, "too familiar" tag, newsletter panel, second segment |
| Sun yellow | `#ffc013` | Tilted tags, cut-paper buttons, fourth segment, spectrum middle |
| Ember orange | `#f66f00` | Third probability segment, button hover fill, spectrum shoulder |
| Sky blue | `#8cb8d1` | Sky gradient top, spectrum shoulder |

The sky behind the masthead is a vertical gradient from sky blue into transparency over a pale warm wash (an opacity tint of the yellow, not a new colour). Muted text, borders, and surfaces are ink or canvas at reduced opacity (roughly 14% ink for chart gridlines, 42% ink for axes, 65% for form labels, 78% for small names on violet). The altitude readout inverts by mixing canvas and ink according to how much solid ground covers the viewport, and gains a soft ink text-shadow as the ground arrives.

Type character, three voices:

- **Display serif**: a warm editorial serif with moderate contrast, weight 400 only, used for the masthead title, sticky statement sentences, article headings, asides (italic), and the closing statement. Letter-spacing is tight: about -0.025em on article headings, -0.035em on the largest framework heading, -0.015em on small form headings. Line-height is 0.94–1.02 at display sizes.
- **Body grotesque**: a neutral sans, weight 400, for essay paragraphs. Article body is `clamp(1.05rem, 1.35vw, 1.3rem)` with 1.48 line-height in a column at most 40rem wide; paragraph spacing is 1.45em. Small copy steps down to about 0.85–0.95rem at 1.4–1.5 line-height.
- **Mono labels**: an uppercase monospace, weight 500, letter-spacing 0.05–0.06em (0.16em for the scroll cue), for chapter tags, the altitude readout, probability candidates, spectrum labels, and buttons. Label sizes are capped near 11–13px even when the fluid scale grows.

Fluid scale measured from the reference: the root size is derived from a container clamp (minimum 992px, ideal 1440px, maximum 1920px on desktop; narrower ideal widths at tablet and phone steps), so `em`-based sizes breathe with the viewport. Display steps run 8em / 5em / 4em / 3.5em / 3em / 2.5em / 2em / 1.5em / 1.125em; paragraph steps 1.5em / 1em / 0.875em / 0.75em; label steps 1em / 0.875em / 0.75em. Article headings are `clamp(1.85rem, 3vw, 2.85rem)`, major headings `clamp(2.35rem, 4.5vw, 4rem)`, the framework heading `clamp(2.8rem, 4.15vw, 4.65rem)`. Horizontal page padding is 4em on desktop (1.5em small), vertical section rhythm 1.5em / 5em / 7em. Corner radius is essentially absent: 0 on panels and tags, 50% / 100vw only on circular portraits and glyphs. The signature easing for timed transitions is `cubic-bezier(0.3, 0.075, 0, 1)`.

## §2 Sky, clouds, and the altitude readout

Two fixed, pointer-transparent canvas layers frame the whole page: a background layer (sky gradient plus distant cloud/mountain placeholder shapes) and a foreground layer (nearer cloud wisps that pass in front of text at low opacity). Both are viewport-height, clipped, and driven by scroll progress and load progress; their exact drift rates were not recorded, so keep parallax gentle (foreground faster than background) and mark rates as estimates. A white preloader veil covers the page until assets report ready, then fades; its fade is loading machinery, excluded from the motion evidence — implement a simple fade or omit it, never fake a percentage.

The altitude readout is fixed at the left edge, vertically centred on desktop: a 1px-wide, 5em-tall track whose fill scales from the bottom with the remaining altitude fraction, beside a stacked mono label "ALTITUDE" (0.625em, letterspaced) and a tabular-nums value such as `30,000 FT` that counts down toward `0 FT` as overall scroll progress goes 0 → 1. The value starts blurred (7px) and transparent during load and sharpens as load progress completes; when it locks onto a milestone it plays a 420ms "lock" pulse (letter-spacing swell to 0.075em with a soft shadow at the midpoint, rendered in both viewports). The readout never intercepts pointer events. On small screens it moves to bottom-centre, rotated into a horizontal 7.5em track above the value. Exact milestone values were not recorded beyond the 30,000 start; descending linearly with scroll progress is faithful.

## §3 Masthead

The masthead occupies 165svh with a sticky full-viewport frame (grid rows: nav, content, footer) so the title scene holds while the sky and clouds move behind it, then releases into the essay. Top-centre sits a small studio glyph placeholder (3.25em wide) that fades/sharpens/scales from 0.96 in during load; on hover or focus it shrinks to scale 0.93 and shifts colour toward signal red over 260ms with the signature easing (rendered on desktop). Centre content: the huge serif title on two lines ("The Curiosity" / "Altitude"), a balanced dek at most 33em wide ("The breakthrough starts when we stop asking new tools to work like us and start reimagining the work itself." — write your own fictional equivalent), and a mono meta line "An essay by Mara Venn · March 2027 · 12 min read" with middot separators. Dek and meta rise about 1.1em / 0.8em while un-blurring from 10px / 9px as load progress completes; these are progress-driven, not timed. Bottom-right, a mono "SCROLL" cue (11px cap, 0.16em tracking) whose six letters rise in sequence during load and then roll vertically in a 4800ms infinite loop, each letter delayed `1700ms + index × 70ms` (rendered delays 1700–2050ms in both viewports), snapping from +135% to -135% at the 74% keyframe with a stepped cut. The cue fades out as the masthead scrolls away. The semantic H1 may be visually hidden if the title is rendered as styled lines, but it must exist for assistive technology.

## §4 Reading columns and word reveal

Essay text lives in centred article blocks: inner column at most 40rem, body grotesque as in §1, generous vertical padding (clamp 2.75rem–5rem around set pieces). Every paragraph is split into word spans; as a word's line rises through the viewport, the word's opacity goes 0 → 1 and its blur goes 7px → 0, computed from scroll position with a per-word-in-line offset (start near 99% of viewport height, complete near 75%, each word in a line shifted slightly). This is scroll-linked with no duration and no easing curve beyond the linear progress mapping; scrolling back up reverses it. A small number of key words are "boxed" — wrapped in a highlighted span whose edges carry the same stepped cut-paper jitter as the tags — inside otherwise plain sentences. Chapter labels are tilted mono tags (violet with canvas text at -1deg, or yellow with ink text at +1deg; padding about 0.9em 1.15em 0.82em) reading for example "02 / The exercise". Article headings are serif as in §1; asides are italic serif, muted, `clamp(1.25rem, 2vw, 1.7rem)`. Write 10–14 fictional paragraphs across the chapters; keep the argument arc: opening scene on a flight, the cost of misuse, pilots that go nowhere, the turn toward curiosity, childhood questioning, probability of the obvious answer, the two-prompt exercise, the familiar/radical framework, and the closing claim. Do not copy any real essay text.

## §5 Sticky statement scenes

Three full-viewport sticky scenes punctuate the essay, each a tall section (statement about 180svh, 220svh on small screens; the "becomes" finale about 175svh; probability about 130svh; closing about 108svh) with a sticky inner frame centring a serif sentence at most 74rem wide. The sentence itself is rendered as large styled lines (semantic heading visually hidden) and transforms with scroll progress — words or lines arriving, emphasised words changing colour — exact per-word choreography was not recorded, so use restrained opacity/blur/translate progress mapping and mark it as interpretation.

- **Cost statement**: two sentences ("People are not unlocking the true value of new tools." / "They are wearing themselves out with them.") with two tilted mono tags pinned to opposite corners: top-left violet tag "Wasting budget" at -2.5deg, bottom-right yellow tag "Working harder" at +2.5deg. Tags rise 0.85em and fade in with scroll progress, and their edges jitter through a 1000ms stepped clip-path "cut paper" loop (four polygon states, step-end, infinite; rendered in both viewports). Small prop placeholders (a briefcase with parachute, an overflowing inbox tray — invent gentle fictional props) drift near the tags with scroll.
- **Finale statement**: one sentence of transformation, "Artificial answers become practised curiosity." with the second half emphasised in an accent colour; the section overlaps neighbours with negative margins (about -30svh above, -26svh below) so scenes bleed into each other.
- **Closing statement**: "Human nature is not changing. Technology is." plus a centred dek that un-blurs from 10px and rises 1.1em with progress.

## §6 Chart — questioning peaks early

Inside the probability lead-in chapter, a figure at most 58rem wide: a 1000×620-aspect plot on a translucent canvas panel with a hairline ink outline, faint gridlines (14% ink), stronger axes (42% ink), mono axis labels (age 2–18 across, percentage 0–100 up), and three lines — "Question asking" peaking near age four then falling, "Reading" and "Writing" climbing. Line drawing is scroll-progress driven; the exact draw mapping was not recorded. Three small prop placeholders (question mark, hardcover book, fountain pen) sit at line heads with a 480ms stepped jitter: saturation/contrast held while coloured drop-shadows offset by 2–3px in rotating directions (halftone misregistration effect, rendered in both viewports). Legend colour boxes jitter their borders with the same 480ms stepped loop, some with negative delays (-160ms / -320ms rendered) so they do not pulse in unison. A caption in body type states the takeaway ("Question asking peaks at four, then falls away through childhood as reading and writing climb." — fictional equivalent). Chart plot, caption, and legend fade with 200ms linear opacity transitions when the chart activates (rendered in both viewports).

## §7 Probability headline

A sticky scene (130svh) presenting the sentence "The future of work is ___." where the final word cycles through four candidates with shares: "changing" 45% in signal red, "human" 31% in violet, "already" 17% in ember orange, "weird" 7% in sun yellow. Below the headline, a segmented bar 92% wide and `clamp(3.25rem, 7svh, 4.75rem)` tall divides into columns proportional to the shares (45fr / 31fr / 17fr / 7fr), each segment labelled in mono uppercase with word and percentage, text un-blurring from 6px and rising 0.65rem as the bar fills with scroll progress. Hovering or focusing a candidate scales its label to 1.045 over 260ms with the signature easing, letter-spacing transitioning with it (rendered in both viewports). As scrolling completes the scene, the headline settles on the most likely word while a caption notes "The most likely answer is rarely the most imaginative one." On narrow screens the drawn shares may rebalance so small segments stay legible; exact small-screen shares were not recorded. Candidates must be focusable and the settled sentence readable by assistive technology.

## §8 Two-prompt paper exercise

A split-screen set piece: two equal columns divided by a 1px vertical hairline at centre, max width 112rem. Each column has a tilted mono label ("Group 1" violet at -1.5deg / "Group 2" yellow at +1.5deg, both with the 1000ms stepped cut-paper edge loop, rendered in both viewports), a large serif prompt rendered on a paper sheet placeholder ("Draw a kettle" versus "Keep drinks warm all day" — a fictional narrow-versus-open pair), and a paper stage below. The prompt text sits on the sheet like ink (large base size, slight depth/parallax with scroll; exact 3D treatment not recorded — a flat sheet with subtle shadow and tilt is acceptable). Each sheet is a button: activating it crumples the paper (aria-pressed toggles; crumple animation timing not recorded — use a quick scale/rotate/crease interpretation and mark it estimate). Two tool placeholders — a fountain pen and scissors — are buttons at the sides; picking one up lifts/scales it (hover scale about 1.035 measured in script data) and lets the reader "draw" or "cut" on a sheet, at minimum toggling a drawn scribble or cut edge state. Keep interactions reversible, keyboard-operable, and clearly labelled; never trap scroll. On small screens columns stack, the hairline becomes horizontal, and tools remain reachable.

## §9 Familiar-to-radical spectrum slider

The framework chapter ("The Familiar Edge: push people forward without losing them") leads into an interactive spectrum. Two tilted mono end labels, "Too familiar" (violet, -1.5deg) and "Too radical" (red, +1.5deg), both with the 1000ms stepped cut loop and 180ms opacity transitions, flank a wide control: a gradient track `clamp(0.7rem, 0.9vw, 0.95rem)` tall running violet → sky blue (28%) → yellow (55%) → orange (76%) → red, outlined with a 1px ink ring, and a chunky thumb `clamp(1.7rem, 2.2vw, 2.15rem)`, with a mono "Drag" cue that nudges side to side (2600ms loop, ±5px, rendered in both viewports) until first dragged. The control is a real range input, 0–100 step 1, starting at 50, labelled for assistive technology with a value text describing position between the ends. As the value moves, object placeholders spawn above the track and tumble in: each object fades in, lifts, then falls with drift and rotation while fading out over 2400ms with `cubic-bezier(0.22, 0.75, 0.2, 1)`, scale 0.52 → 1 → 0.9, opacity peaking through the middle keyframes. Objects near the familiar end are conventional (smart kettle, notes app, analogue-faced watch, radio-styled speaker, conventional sedan); near the radical end they are stranger (invent equivalents). Spawn rate, object count, and exact value-to-object mapping were not recorded; keep it playful but performant, cap concurrent objects, and stop spawning when the section is off-screen. The thumb's border jitters with a 480ms stepped clip-path loop while active/hovered.

## §10 Ground — contact form, newsletter, footer

The descent ends on solid ground: a panel row (stacking on small screens) pairing a contact form with a violet newsletter card, both with hairline ink borders at low opacity. The form sits on translucent canvas with a 6px backdrop blur, padding `clamp(1.15rem, 2.4vw, 1.6rem)`: serif heading "Looking to bring more curiosity into your company?", a muted intro line, an email field (label mono 0.625rem at 65% opacity, input on white-at-60% with hairline border, 0.95rem text; focus border signal red with a 2px translucent red outline), an optional message field, a hidden honeypot field (tabindex -1, autocomplete off), and a cut-paper submit button ("Send it") — mono uppercase on a yellow jagged clip-path polygon that shifts to a lighter warm fill and jitters its edges (480ms stepped loop) on hover/focus, background transitioning 220ms with the signature easing (both rendered in both viewports). Submitting shows a success state rising 0.75rem while un-blurring from 8px over 620ms with the signature easing; no real submission occurs — prevent default and show the success message. The newsletter card is violet with canvas text, centred: a circular portrait placeholder overlapping a yellow glyph disc, the author name at 78% opacity, a serif heading "Follow along by letter", one line of copy, and a yellow cut-paper "Subscribe" button linking to `https://letters.northlight.example/subscribe`. Below, a quiet footer: studio glyph placeholder with the same stepped edge jitter, "Design by [fictional studio]", "© 2027 Northlight Practice", and a privacy link to `https://northlight.example/privacy`. Cut-paper buttons everywhere share the jagged polygon `polygon(2% 7%, 92% 0%, 100% 14%, 96% 94%, 12% 100%, 0% 82%)` family and the stepped jitter on hover.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Most motion on this page is scroll-linked or load-progress-linked and has no duration; those rows state the progress mapping instead. Preloader/curtain fades are loading machinery and are excluded from genuine motion evidence.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Scroll cue letters, idle loop | Roll translateY 0 → +135%, cut to -135%, back to 0 | 4800 | 1700 + index × 70 | cubic-bezier(0.3, 0.075, 0, 1), stepped cut at 74% | Rendered, desktop + mobile |
| 2 | Tilted tags / labels / boxed words | Clip-path cut-paper edge jitter, 4 states, infinite | 1000 | 0 | step-end | Rendered, desktop + mobile |
| 3 | Cut-paper button / legend boxes, hover/idle | Clip-path border jitter, 3 states, infinite | 480 | 0, some -160 / -320 | step-end / steps(1, end) | Rendered, desktop + mobile |
| 4 | Chart head props, idle | Misregistration drop-shadow offsets 2–3px, infinite | 480 | 0 | step-end | Rendered, desktop + mobile |
| 5 | Altitude value, milestone lock | Letter-spacing swell + shadow pulse | 420 | 0 | cubic-bezier(0.3, 0.075, 0, 1) | Rendered, desktop + mobile |
| 6 | Spectrum objects, spawn | Fade/lift/fall with drift, rotation, scale 0.52 → 1 → 0.9 | 2400 | per-object, not recorded | cubic-bezier(0.22, 0.75, 0.2, 1) | Stylesheet measured |
| 7 | Spectrum "Drag" cue, idle hint | Side-to-side nudge ±5px, infinite | 2600 | 0 | cubic-bezier(0.3, 0.075, 0, 1) | Rendered, desktop + mobile |
| 8 | Form success state, submit | Fade in, blur 8px → 0, rise 0.75rem | 620 | 0 | cubic-bezier(0.3, 0.075, 0, 1) | Stylesheet measured |
| 9 | Masthead glyph, hover/focus | Colour to red, scale to 0.93 | 260 | 0 | cubic-bezier(0.3, 0.075, 0, 1) | Rendered desktop |
| 10 | Probability candidate label, hover/focus | Scale to 1.045, letter-spacing shift | 260 | 0 | cubic-bezier(0.3, 0.075, 0, 1) | Rendered, desktop + mobile |
| 11 | Cut-paper button fill, hover/focus | Background colour shift | 220 | 0 | cubic-bezier(0.3, 0.075, 0, 1) | Rendered, desktop + mobile |
| 12 | Spectrum end labels, state change | Opacity | 180 | 0 | not recorded | Stylesheet measured |
| 13 | Chart plot / caption / legend, activation | Opacity | 200 | 0 | linear | Rendered, desktop + mobile |
| 14 | Essay words, scroll | Opacity 0 → 1, blur 7px → 0, per word-in-line offset | scroll-linked | — | linear progress mapping | Script measured |
| 15 | Altitude readout, scroll | Value 30,000 → 0 FT, track fill scaleY | scroll-linked | — | linear progress mapping | Script measured |
| 16 | Masthead dek/meta/glyph, load | Fade, un-blur 8–10px, rise/scale | load-progress-linked | — | not recorded | Stylesheet + script |
| 17 | Sticky statement sentences, scroll | Line/word arrival, colour emphasis | scroll-linked | — | not recorded | Observed structure only |
| 18 | Chart lines, scroll | Line draw / reveal | scroll-linked | — | not recorded | Observed structure only |
| 19 | Probability bar + headline, scroll | Segments fill, labels un-blur, word settles | scroll-linked | — | not recorded | Script structure only |
| 20 | Paper sheet crumple, activate | Crumple state toggle | not recorded | 0 | not recorded | Interactive state only |
| 21 | Tool pick-up (pen/scissors), hover/activate | Lift, hover scale about 1.035 | not recorded | 0 | not recorded | Script data only |
| 22 | Cloud layers, scroll | Foreground/background parallax drift | scroll-linked | — | not recorded | Observed structure only |
| 23 | Spectrum spawn rate / object mapping | Objects per value change | not recorded | — | — | Not observed |

Notes: the stepped "cut paper" jitter (1000ms tags, 480ms buttons/props) and the 4800ms scroll-cue roll are the only infinite loops; everything else is either a short 180–620ms signature-easing transition or continuous scroll/load progress. Keep that discipline — do not add entrance animations with invented durations where the reference is progress-driven.

## Responsive

Measured breakpoints: 991px, 899px, 767px, and 479px, plus hover/pointer capability queries and a reduced-motion query.

- **991px and below**: fluid container ideal width steps down (834px ideal); display type steps down (8em → 5em top step); section vertical rhythm tightens.
- **899px and below**: probability candidate shares may rebalance for legibility (script threshold near 900px); keep all four labels readable.
- **767px and below**: horizontal padding drops to about 1.125–2.5em; display steps down again (top step 4.5em, then 3em at the smallest); statement scene lengthens to 220svh; altitude readout moves to bottom-centre horizontal; framework section stacks copy above portrait (portrait at least `clamp(21rem, 51svh, 27rem)` tall); newsletter card stacks below the form with a top border instead of a left border; exercise columns stack.
- **479px and below**: smallest fluid step (390px ideal); body paragraph base 0.875em; label caps near 11px still apply; tags shrink padding and reposition (effort tag lifted above the bottom readout).
- **Pointer capability**: hover jitters, candidate scaling, and glyph shrink apply under hover-capable fine pointers; on touch, the same states trigger on tap/focus, the spectrum thumb remains draggable, and paper/tool buttons remain large tap targets.
- **Reduced motion**: the reference collapses timed animation/transition durations to near-zero under `prefers-reduced-motion`; replicate that, show essay words fully sharp, stop all jitter/roll/nudge loops, and make scroll-linked scenes present their settled state.
- Honest limits: exact behaviour in landscape phones, foldables, and very tall desktop windows was not separately verified; sticky scene lengths in svh should be tested against mobile browser chrome collapsing. The altitude readout must never cover form fields at the ground; if it would, fade it out over the final panel.

## What does not exist

- No navigation menu, no chapter index, no progress bar beyond the altitude readout, no share buttons, no comments, no related-articles rail.
- No cookie/consent banner, no privacy notice popup, no chat widget, no exit-intent modal; the newsletter is a static card, not a popup.
- No pricing, no services list, no testimonials, no client logo wall, no booking calendar.
- No real photography, real portraits, real props, or real contact details — labelled placeholders and fictional copy only.
- No dark mode toggle; the sky-to-ground descent is the only theme change and it follows scroll.
- No autoplay sound, no background music, no sound toggle; 
- No rounded cards or drop-shadow panels; edges are square, hairlined, or jagged cut-paper.
- No pagination; it is one continuous page from altitude to ground.

## Build

Single-page app, any modern framework or vanilla modules. Structure: fixed background/foreground canvas (or layered placeholder divs) for sky and clouds; fixed altitude readout; masthead sticky scene; article blocks with word-split paragraphs driven by a scroll handler computing per-word opacity/blur from line position; sticky statement/finale/probability/closing scenes driven by section scroll progress; an SVG chart with progress-drawn lines; the two-column paper exercise with button sheets and tool buttons; the spectrum section with a native range input spawning absolutely-positioned object placeholders animated with the 2400ms fall keyframes; ground form plus newsletter card; footer. Coordinate through a small state store: `loadProgress`, `scrollProgress`, `altitude`, `crumpled[2]`, `activeTool`, `spectrumValue`, `formState`.

Implementation notes: use the signature easing `cubic-bezier(0.3, 0.075, 0, 1)` for every timed transition in §8A; stepped loops use step-end with the measured clip-path polygons. Fonts: one editorial serif, one neutral grotesque, one mono, all openly licensed or system equivalents, weight 400 display/body and 500 labels. Respect `prefers-reduced-motion` as specified in Responsive. Keyboard: logical tab order through glyph link, probability candidates, paper sheets, tools, spectrum slider (arrow keys native), form fields, submit, subscribe, footer links; visible focus outlines in signal red. Performance: word-reveal updates only for words near the viewport, canvases capped at devicePixelRatio 2 and paused when the tab is hidden, spectrum objects capped and removed after their fall. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: sky gradient and cloud placeholders, glyph top-centre, two-line serif title, dek, mono byline, rolling SCROLL cue bottom-right, altitude readout at left showing 30,000 FT; no banner, no menu.
2. Scroll: altitude counts down smoothly and its track drains; essay words sharpen from 7px blur word by word and re-blur scrolling back up; clouds parallax foreground over background.
3. Statement scenes: each sticky sentence holds for its measured scroll length; corner tags tilt, rise in, and jitter their cut edges at 1000ms stepped; finale overlaps neighbours without gaps.
4. Chart: three lines draw with scroll, grid/axes hairlines correct, prop placeholders jitter misregistered shadows at 480ms, caption present.
5. Probability: bar segments proportioned 45/31/17/7 in red/violet/orange/yellow, labels un-blur and rise, hover/focus scales a label to 1.045 over 260ms, headline settles on the leading word.
6. Exercise: two columns split by a centre hairline, tilted group labels jittering, sheets crumple and un-crumple via button with aria-pressed, pen/scissors pick up and affect a sheet, all keyboard-operable.
7. Spectrum: gradient track violet→sky→yellow→orange→red, "Drag" cue nudges ±5px at 2600ms until dragged, range input 0–100 starting at 50 with accessible label/value text, objects tumble in over 2400ms with the measured easing and are cleaned up.
8. Ground: form and violet newsletter card side by side (stacked on phone), cut-paper buttons jitter at 480ms on hover/focus with 220ms fill shift, submit shows the 620ms un-blur success state without navigating, footer quiet.
9. Responsive: at 390px the readout is bottom-centre horizontal, columns stack, type steps down, nothing overlaps the form; at 1440px the reading column is 40rem and display type uses the large steps.
10. Content audit: no real brand, person, product, or place names anywhere; every email/link is `.example`; every image/prop/portrait is a labelled placeholder; palette contains only the seven measured hexes plus opacity mixes; no consent or popup UI exists.

---
title: Ellis Vane — Cinematographer
sourceUrl: https://www.adambricker.com/
siteType: Portfolio & Agency
author: tole
tags: cinematographer-portfolio, full-screen-reel, camera-hud, clip-path-carousel, monochrome-overlay
---

# Ellis Vane — Cinematographer

## Role

You are a front-end developer building a one-screen portfolio homepage for Ellis Vane, a fictional cinematographer based on the west coast. This is not a scrolling marketing page. It is a single viewport-height stage, exactly one screen tall, that behaves like a camera viewfinder wrapped around a showreel: a full-bleed moving-image placeholder fills the screen, a fixed header floats over it in difference blend mode, thin camera-metadata labels run vertically down both edges, and the bottom of the stage carries the current project's index, title, a ruler-like tick slider, and previous/next controls. Four featured projects cycle on this stage. A menu button in the header opens a full-screen navigation overlay with five oversized numbered links. Before any of that appears, a brief black loader counts from 0% to 100% over a hairline progress bar and then splits open like a shutter.

In live order the page contains: the loader overlay; the fixed difference-blend header (wordmark and live local clock on the left, a View Work link, a running timecode, and a square menu button on the right); the full-screen project stage with four stacked project panels, only one visible at a time; the left and right vertical metadata rails with small crosshair marks; the bottom project caption block; the tick-ruler slider with numbered stops 01 to 04; the previous/next circular buttons and a social link at the bottom right; and the hidden full-screen menu overlay. That is the whole page. There is no footer, no about section, no project grid, no contact form, and nothing below the fold, because there is no fold: the stage is locked to the viewport height.

Add nothing beyond this specification: no hero headline separate from the project titles, no biography paragraph, no awards list, no client logos, no newsletter field, and no second page. Links that would leave the homepage point to in-page anchors or .example addresses and go nowhere. Project imagery is represented by labelled placeholder panels, never by embedded media.

## Goal

One self-contained screen that feels like looking through a professional camera at a reel that is already rolling. The ground is black; the interface text is off-white and white, mostly in difference blend mode so it inverts against whatever frame is behind it. Type is a clean grotesque sans for almost everything, a serif only for the wordmark, a monospace for numbers and timecode, and a dotted, LED-like face for the vertical metadata. Everything is small except two things: the current project title, which is large, and the menu links, which are enormous uppercase words. Each of the four projects carries one measured accent colour, used sparingly for transition washes and small marks, never as a page background. Motion is slow, expo-eased, and cinematic: 1500 ms clip-path wipes between projects, a 1500 ms loader count, 1000 ms menu and caption rises with staggered delays, and small 250 to 500 ms colour and opacity transitions on controls, all detailed in §8A. Where a duration is not recorded, do not invent one. Load nothing external and play no audio; the reel itself is a placeholder panel, and any sound toggle is decorative.

## Rules

- Use only the fictional name, project titles, and copy written in this prompt. Do not substitute real people, real productions, real brands, or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Opacity variations of those colours are allowed; new hues are not.
- Type is described by character only. Do not name or load any proprietary font; use generic sans, serif, and monospace stacks, plus a dotted display treatment for the vertical rails if available, falling back to monospace.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet and script values. Anything not listed is not recorded and must rest settled — no invented fades, slides, parallax, or reveals.
- Respect reduced-motion preferences: when reduced motion is requested, skip the loader count, show the first project settled, and make menu and project changes instant.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@ellis-vane.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: full-screen showreel frame, warm stage interior".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The loader and the menu overlay are the only overlays.
- The stage never scrolls. Wheel, touch-drag, arrow keys, the tick slider, and the previous/next buttons are the only ways to change project; the page height stays exactly one viewport.
- Keep the four project titles, their order, their index numbers, and their accent colours consistent everywhere they repeat: caption, slider stops, and menu-adjacent labels.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Off-white #f0f2f1: the primary interface text colour over imagery, the menu overlay ground in its light state, and light panels.
- Near-black #020202: the stage ground behind the reel, the loader panels, and dark text on light grounds.
- White #ffffff: header text in difference blend mode, the menu button ground in its resting state, hairlines, and tick marks.
- Pale cyan #93c6d0: accent for project 01, used in its transition wash and small marks.
- Ochre #c88215: accent for project 02, used the same way.
- Deep green #00704a: accent for project 03, used the same way.
- Signal red #ff0000: accent for project 04, used the same way.

No other colours appear. Greys are produced only by lowering the opacity of off-white or white over the near-black ground, or by difference blending. The bottom of the stage carries a gradient from transparent to near-black at high opacity so captions stay legible; that gradient uses only the near-black value above. Placeholder panels are near-black or off-white with a centred label, optionally tinted at low opacity with the project's accent.

Typography by character, four voices:

- A clean, neutral grotesque sans carries almost everything: navigation, captions, buttons, and the large project and menu words. Menu words are uppercase, medium weight, very tight leading (about 0.74), and slight negative letter spacing. The project title is sentence case, regular weight, leading about 1.2.
- A quiet serif, regular weight, is used only for the wordmark in the header, at roughly the same small size as the surrounding header text. It is the one soft note in an otherwise technical interface.
- A monospace face carries numerals that must not jitter: the clock, the timecode, the loader percentage, the project index, and the slider stop numbers. Use tabular figures throughout.
- A dotted, LED-matrix style face carries the vertical metadata on the side rails, set sideways. If no dotted face is available, monospace letterspaced capitals are the fallback; the sideways orientation matters more than the dots.

Sizes scale fluidly with viewport width from a small base unit. At desktop width the header and caption text sit around 10 to 14 px, the vertical rail text is similar or slightly smaller, the project title is roughly 54 to 75 px, and the menu words are roughly 140 px and up, filling the width. On a phone the header text stays around 10 to 12 px, the project title drops to roughly 27 px, and the menu words shrink to fit the narrow width while remaining the largest thing on screen. Hierarchy comes from scale contrast alone: tiny technical labels against enormous words.

Layout character: a ten-column grid inside generous fluid padding frames the header and caption rows, but most of the screen is empty image. The header is fixed to the top, full width, above everything except the loader and menu. The side rails are narrow columns pinned to the left and right edges. The caption, slider, and controls stack at the bottom. Nothing is centred except the menu words and the loader percentage.

## Loader overlay

On first load a black overlay covers the screen, split into two stacked near-black panels, top and bottom, meeting at the middle. Across the centre runs a hairline white progress bar that grows from zero to full width. In a corner of the lower half, small monospace text shows a percentage counting from 0% to 100%, with a short label beside it. The count, the bar growth, and the percentage rise together, then the percentage slides up out of its clipped slot, the small loader interface fades, and the two black panels slide apart vertically — top panel up, bottom panel down — revealing the stage beneath, like a shutter opening. Timing is in §8A: the count runs 1500 ms after a 400 ms delay, and the panels part over 2000 ms. The loader appears once, on entry; it does not return when changing projects or opening the menu. Under reduced motion it is skipped entirely and the stage is simply present. If scripting is disabled, the loader must not block the stage: the first project, header, and captions read correctly without it.

## Fixed header

The header is fixed to the top of the viewport, full width, with fluid padding, and sits above the stage in difference blend mode so its white text inverts against bright frames. It is one row, space-between, vertically centred, in small sans text:

- Left cluster: the wordmark "Ellis Vane" in the serif voice, as a link to the top; beside it, a live local clock in monospace showing hours and minutes with a timezone abbreviation, followed by "(West Coast)" in parentheses; a small 4 px square dot separates elements.
- Middle-right cluster: a "View Work" link with an animated underline on hover; a running timecode in monospace, hours, minutes, and seconds, counting up from 00:00:00 while the page is open; and a small square menu button with slightly rounded corners (about 2 to 5 px radius), white ground, near-black icon of two horizontal lines. The button inverts its colours when the menu is open.

A tiny square marker sits centred at the very top edge of the screen, above the header row. Header colour changes when the menu opens or the theme flips are slow and delayed (500 ms duration after a 1000 ms delay, §8A), so the header settles into its new state after the overlay has moved. The wordmark link has a subtle transform transition on hover (300 ms); its exact end state is not recorded, so keep it minimal or omit it. On narrow screens the clock cluster hides, leaving wordmark, View Work, timecode, and menu button.

## Project stage

The stage fills the viewport exactly, height locked to the small-viewport height unit so mobile browser chrome does not resize it, and overflow is hidden. Four project panels are stacked in the same full-screen slot, each a full-bleed placeholder panel labelled for its project, for example "Placeholder: full-screen reel frame for The Understudy, warm theatre interior, widescreen crop". Only the active panel is visible; inactive panels are clipped away entirely. Changing project wipes the incoming panel in with a clip-path inset animation: advancing wipes from the bottom edge upward, going back wipes from the top edge downward, over 1500 ms with an expo in-out ease (§8A). The outgoing panel is clipped away in the opposite direction over the same duration. There is no cross-fade and no slide of the image itself; the frame is revealed by the moving clip edge, like a shutter or a film gate.

A gradient overlay sits above the panels, transparent at the top deepening to near-black at the bottom, fading in over 2500 ms on entry (§8A), so the caption block remains readable over any frame. The whole stage is also a link target to the active project's anchor; clicking the image area, away from controls, follows that inert link. A solid accent-coloured wash panel can sweep over the stage during page-level transitions, clipped in and out over 1500 ms; in this one-page build it is used only as the menu-open backdrop tint if at all, and may be omitted where it would obscure the reel.

The four projects, in exact order, with fictional titles and their measured accents:

1. 01 — The Understudy. A half-hour comedy series. Accent pale cyan #93c6d0. Placeholder label: warm stage interior, single performer under practical lights.
2. 02 — Salt & Smoke. A food documentary series. Accent ochre #c88215. Placeholder label: overhead kitchen pass, steam, copper pans.
3. 03 — Northbean Coffee. A commercial spot. Accent deep green #00704a. Placeholder label: morning café counter, green aprons, window light.
4. 04 — Slice Society. A commercial spot. Accent signal red #ff0000. Placeholder label: pizza oven flame, red signage glow, night street.

## Side metadata rails

Two narrow rails, about 48 px wide, run the full height at the left and right edges, above the stage, in difference blend mode. Their text is the dotted voice, set sideways reading bottom-to-top, in small capitals. The left rail carries, spaced down its length: the city line "West Coast, CA", the aspect ratio "2.39:1", and the role word "Cinematographer". The right rail carries camera metadata: "FPS: 24", "23.98", "ISO 1600", "R3D HQ", "2.39:1", and "AR". Small crosshair marks — four hairline arms meeting at a centre point, about 36 px across — sit on each rail at roughly the vertical middle, desktop only. The crosshair arms draw in and out with the menu and intro sequences (500 to 1000 ms, §8A). The rails are decorative metadata; they are not links or controls, and they must never overlap the caption block or header. On narrow screens the rails compress, the crosshairs hide, and some labels drop, but at least the aspect ratio and role word remain.

## Bottom caption block

Above the slider, at the lower left inside the padded grid, sits the caption for the active project: a small index line showing the current number and total in the form "1 - 4", each digit in its own clipped slot so digits roll vertically when the project changes, and below it the project title in the large sans voice, also inside a clipped slot so the outgoing title rolls up and the incoming title rolls in from below. The digit and title rolls run 1000 ms with an expo-out ease (§8A). On entry, after the loader, the caption lines rise from below their clips with a 250 ms stagger between elements over 1500 ms for split text and 1000 ms for the rising blocks (§8A). At the bottom right, aligned with the caption row, are a social link labelled "Instagram" pointing to a .example address, and a "Get In Touch" mail link to hello@ellis-vane.example; both rise in with the caption on entry. A small book-project link with the label "LA_NJ_CHI_" sits in the lower grid on desktop as a quiet text link to a .example address; keep the label exactly, underscores included, as a piece of found typography.

## Tick-ruler slider

Centred at the bottom, above the caption row's baseline, is the project slider: a horizontal ruler about 192 px wide on mobile and 384 px on desktop, masked with a fade at both ends. It holds four numbered stops, 01, 02, 03, 04, each stop a cluster of short vertical tick marks with one taller central tick. The active stop's central tick is full height; inactive stops' central ticks are scaled to about 0.3 height. When the project changes, the ruler translates horizontally so the active stop centres, and the ticks rescale, over 1500 ms with an expo in-out ease (§8A). The stop numbers sit above their tick clusters in small monospace. Clicking a stop jumps to that project with the same wipe; dragging the ruler horizontally also moves between projects, though the drag physics timing is not recorded, so a simple threshold drag that snaps to the nearest stop is acceptable. The slider is white on difference blend, hairline ticks only, no track line and no thumb.

## Previous and next controls

At the bottom right, beside the social link, are two circular buttons, about 32 px across, labelled for assistive technology "Previous" and "Next", each showing a small arrow glyph. A hairline circle stroke surrounds each button; on hover or focus the stroke's dash offset animates over 300 ms with an expo in-out ease, drawing the circle around (§8A). On press, the inner content scales to 0.9 over 100 ms. Pressing Next advances one project with the upward wipe; Previous goes back with the downward wipe; both wrap around from 04 to 01 and from 01 to 04. Arrow keys left and right do the same. Wheel scrolling down advances and up goes back, with a lock so one gesture changes one project; the lock duration is not recorded. Touch swipe up or down on the stage likewise changes project; its threshold is not recorded.

## Menu overlay

Pressing the header menu button opens a full-screen navigation overlay. The overlay panel wipes in with a clip-path inset from the top over 1500 ms expo in-out, while the stage beneath scales slightly down to 0.95 and fades, over the same 1500 ms (§8A). Inside, five links stack vertically, centred, with generous gaps: "( 01 ) Home", "( 02 ) Projects", "( 03 ) Books", "( 04 ) Photography", "( 05 ) About". The number and parentheses sit small in monospace at the upper left of each word; the word itself is enormous uppercase sans. Each link rises from below its clip with a 125 ms stagger starting 850 ms into the opening, each rise lasting 1500 ms expo-out (§8A). Hovering a link dims its siblings to half opacity over 300 ms while the hovered link stays full, and four corner brackets — small L-shaped hairlines at the link's corners, desktop only — scale in from zero over 700 ms with delays of 100, 150, 200, and 250 ms around the four corners. The menu ground is off-white with near-black text in its light state; the header stays visible above it, its colours transitioning with the delayed 500 ms change, and the menu button icon becomes a close cross. At the overlay's bottom edge, the social link and contact link repeat in small text. Pressing the button again, or pressing Escape, closes the overlay: the panel wipes out downward over 1500 ms, the crosshair arms retract over 500 ms, and the stage scales back. Menu links point to in-page anchors or .example addresses and go nowhere; choosing one closes the menu and returns to the stage.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 each loaded the single-screen page (900 px tall on desktop, 844 px on mobile, exactly one viewport) and recorded 90 started animations on desktop and 88 on mobile. Of those, the internal controls of the embedded video player account for 30 desktop and 23 mobile events and are excluded as player artifacts; the genuine interface motion is 60 started animations on desktop and 65 on mobile, dominated by 1500 ms expo transitions on transform and clip-path, 500 ms colour changes, and 250 ms opacity steps. A few rendered events showed shortened fractional durations where a transition reversed mid-flight; those are interruptions, not separate timings, and are not specified. Script literals agree with the rendered events: expo-out and expo-in-out easings dominate, with 1500 ms as the signature duration. Rows below state only what the rendered events, stylesheet, and scripts support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Loader percentage counts 0% to 100%, progress bar grows | Page load | Percentage text and hairline bar | 1500 ms | 400 ms | expo in-out for the count; expo-out for the bar | Script literals |
| 2 | Loader interface rises in, then fades; percentage slides out of its clip | Page load | Loader text block | 1500 ms rise; 500 ms fade; 1500 ms slide-out | 400 ms rise; fade at 1500 ms; slide-out after a 200 ms gap | expo-out | Script literals |
| 3 | Loader black panels part vertically, revealing the stage | Loader count complete | Top and bottom overlay panels | 2000 ms | starts at 1500 ms in the loader timeline | expo in-out | Script literals; 2000 ms transforms rendered on mobile |
| 4 | Caption and intro text rise from below their clips, split lines staggered | Entry, after loader | Caption lines, social and contact links | 1500 ms split text; 1000 ms rising blocks | 250 ms stagger; rising blocks offset 500 ms | expo-out | Script literals |
| 5 | Project panel wipes in and out by clip-path inset | Next, Previous, slider, wheel, swipe, arrow keys | Stacked full-screen project panels | 1500 ms | 0 ms | expo in-out | Script literals; 1500 ms transforms the largest rendered family on desktop |
| 6 | Caption digits and title roll vertically in clipped slots | Project change | Index digits and project title | 1000 ms | 0 ms | expo-out | Script literals |
| 7 | Tick-ruler slider translates and active tick rescales | Project change | Slider ruler and central ticks | 1500 ms | 0 ms | expo in-out, cubic-bezier(0.87, 0, 0.13, 1) | Rendered capture in both viewports; stylesheet transition |
| 8 | Bottom gradient overlay fades in | Entry | Transparent-to-near-black gradient above panels | 2500 ms | 0 ms | expo in-out | Rendered capture in both viewports; stylesheet transition |
| 9 | Menu overlay wipes in; stage scales to 0.95 and fades | Menu button | Overlay panel and stage container | 1500 ms | 0 ms | expo in-out | Script literals; stylesheet transition on the stage |
| 10 | Menu links rise from below their clips | Menu opening | Five numbered menu links | 1500 ms each | 125 ms stagger, starting at 850 ms | expo-out | Script literals |
| 11 | Menu overlay wipes out; crosshair arms retract | Menu close | Overlay panel and rail crosshairs | 1500 ms wipe; 500 ms arms | 0 ms | expo in-out wipe; expo-out arms | Script literals |
| 12 | Crosshair arms draw in | Menu opening, entry | Left and right rail crosshairs | 1000 ms | starting at 1500 ms in the menu timeline | expo-out | Script literals |
| 13 | Menu sibling links dim on hover | Hover on a menu link | Non-hovered menu links to 50% opacity | 300 ms | 0 ms | not recorded beyond the stylesheet default | Stylesheet opacity transition |
| 14 | Corner brackets scale in around a hovered menu link | Hover on a menu link, desktop | Four L-shaped corner brackets | 700 ms | 100 ms, 150 ms, 200 ms, 250 ms by corner | expo-out | Stylesheet transform transitions with measured delays |
| 15 | Header and wordmark colours flip for menu state | Menu open or close | Header text, wordmark, menu button | 500 ms | 1000 ms | ease-out | Rendered capture in both viewports, including the 1000 ms delay; stylesheet transitions |
| 16 | Previous/next circle stroke draws on hover or focus | Hover or focus | Circular button outline | 300 ms | 0 ms | expo in-out | Stylesheet stroke-dashoffset transition |
| 17 | Previous/next inner content scales to 0.9 on press | Pressing | Arrow glyph container | 100 ms | 0 ms | expo in-out | Stylesheet transform transition |
| 18 | View Work underline sweeps | Hover | Header link underline | 300 ms | 100 ms or 250 ms by direction | not recorded beyond the stylesheet default | Stylesheet transform transition with measured delays |
| 19 | Small control colour and opacity steps | Hover, focus, state change | Buttons and small interface elements | 150 ms to 500 ms | 0 ms, some at 300 ms | ease-out family, cubic-bezier(0.4, 0, 0.2, 1) in the stylesheet base | Rendered capture in both viewports; stylesheet transitions |
| 20 | Stage container transform and opacity settle | Entry and menu state | Main stage wrapper | 500 ms | 0 ms | expo in-out | Rendered capture in both viewports; stylesheet transition |
| 21 | Accent wash panel sweeps over the stage | Page-level transition | Full-screen accent panel | 1500 ms in; 1200 ms to 1500 ms out | 0 ms, some variants delayed 1000 ms | expo in-out, expo-out on the delayed variant | Script literals |
| 22 | Wordmark hover transform | Hover | Header wordmark link | 300 ms | 0 ms | not recorded | Stylesheet transition; end state not recorded |
| 23 | Wheel and swipe project-change lock and thresholds | Wheel, touch swipe | Stage gesture handling | not recorded | not recorded | not recorded | Gesture handling exists; its timing values were not measured |
| 24 | Clock and timecode ticking | Continuous | Header clock and timecode | 1000 ms steps | 0 ms | stepped, no easing | Live text update; not an animation curve |

No other motion exists in this specification. There is no parallax, no marquee, no scroll-triggered reveal, because there is no scroll; no counting statistics beyond the loader percentage; and no auto-advance timer for the projects is specified, since none was recorded — projects change only when the visitor acts. Anything not listed above rests in its final state, and under reduced-motion preferences every transition above must settle at once, with the loader skipped.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 and mobile 390 × 844, both exactly one viewport tall with no page scroll — with stylesheet steps at about 480 px, 640 px, 768 px, 1024 px, and 1280 px; intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the header shows wordmark, clock with "(West Coast)", View Work, timecode, and menu button in one row; both metadata rails show their full label sets with crosshairs; the caption title is large; the slider ruler is about 384 px wide; menu words are enormous with corner brackets on hover; and the small book link appears in the lower grid.

At narrow widths (about 768 px and below): the clock cluster hides from the header; rails compress and crosshairs hide; the caption title drops to roughly 27 px; the slider ruler narrows to about 192 px; menu words shrink to fit, gaps tighten, and corner brackets do not appear; the previous/next buttons and social link restack at the bottom. The stage remains exactly one small-viewport height at every width, and no width may produce horizontal scrolling, overlap between rails and captions, or clipped menu words. The build may choose its own breakpoint values as long as no width breaks, and no intermediate behaviour is claimed as verified.

## What does not exist

- No scrolling page, footer, about section, biography, awards list, client logos, or project grid; the homepage is one locked screen.
- No prices, booking form, newsletter field, or purchase path anywhere; contact is a single mail link.
- No consent or cookie banner of any kind, and no popup, toast, chat widget, or award badge. The loader and menu overlay are the only overlays.
- No embedded video, audio, map, or social feed; the reel is labelled placeholder panels and any sound control is decorative.
- No auto-advancing carousel timer, marquee, parallax, or scroll-triggered reveals beyond §8A.
- No account area, login, search, or saved-items feature.
- No colours beyond the seven measured values; greys come only from opacity and difference blending.
- No real names, real productions, real brands, or real contact details anywhere; every name and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the loader count, the clock and timecode, project changing by buttons, slider, wheel, swipe, and arrow keys, the caption digit and title rolls, and the menu overlay. With scripting disabled, the header, first project placeholder, caption reading "1 - 4" and "The Understudy", rails, slider stops, and menu links must still read correctly, and the loader must not cover the stage. Load no external fonts, images, scripts, or stylesheets. Use generic sans, serif, and monospace stacks, with a dotted treatment for the rails only if available without loading anything. Use only the seven measured hex values; never write any other colour as hex. Render every project frame as a labelled placeholder panel. Keep all copy, project order, index numbers, accents, and addresses exactly as written in this prompt. Honour reduced-motion preferences by skipping the loader and settling everything immediately.

## Verify

Check the finished page against this list before calling it done:

- The page is exactly one viewport tall at desktop and mobile sizes, with no scroll, no footer, and no content below the stage.
- On load the black loader counts 0% to 100% over its hairline bar, then the two panels part vertically to reveal the first project; under reduced motion the stage appears at once.
- The header floats in difference blend with the serif wordmark, live clock and "(West Coast)" on desktop, View Work, a counting timecode, and the square menu button.
- Four projects cycle in order — The Understudy, Salt & Smoke, Northbean Coffee, Slice Society — each a labelled full-screen placeholder with its accent used only for washes and small marks.
- Changing project wipes the incoming panel by clip-path over 1500 ms, direction depending on advance or retreat, while caption digits and title roll over 1000 ms and the tick ruler recentres over 1500 ms.
- The tick slider shows stops 01 to 04 with the active central tick full height and inactive ticks at about 0.3 height, faded at both ends.
- Previous and Next circular buttons wrap around the four projects, draw their circle stroke on hover, and scale their glyph to 0.9 on press; arrow keys, wheel, and swipe also change project, one per gesture.
- Side rails show the sideways dotted metadata and, on desktop, crosshair marks, without overlapping header or captions.
- The menu button opens the full-screen overlay with five enormous numbered links rising in stagger, siblings dimming on hover, corner brackets scaling in on desktop, and the stage scaling to 0.95 beneath; closing reverses it.
- Motion matches §8A exactly: 1500 ms loader count and project wipes, 2000 ms loader parting, 2500 ms gradient fade, 500 ms header colour flips after a 1000 ms delay, 700 ms corner brackets with staggered delays; nothing else moves.
- At wide and narrow widths the layout behaves as described, with no horizontal scrolling, overlap, or clipped text.
- No banner, popup, chat widget, embedded media, or external request exists anywhere on the page, and every address ends in .example.

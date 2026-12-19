---
title: Renzo Talvi Pocket Console Portfolio
sourceUrl: https://sadok.mx/
siteType: Portfolio
author: tole
tags: portfolio, 3d-console, pixel-type, interaction, case-study
---

# Renzo Talvi Pocket Console Portfolio

## Role

You are a front-end developer building a personal portfolio for Renzo Talvi, a fictional product designer, engineer, and founder. The homepage is not a scrolling document: it is one fixed, full-screen scene built around a large teal handheld game console, seen from above at a slight angle and floating over a thin rainbow road on a black, faintly starry ground. Below the console sit a greeting in large blocky letters, a three-word role line, and two short numbered instructions telling the visitor to turn the volume up and click to power on. A visitor counter rests in the bottom-right corner. Behind that scene sits a plain index of seven project links, and one of those projects opens a long case-study view: a full-bleed purple stage hero with a white pixel headline, a white article column with client and year in small capitals, a strip of press-coverage panels, and a game-style continue footer. Build exactly that shape and nothing more: no services grid, no testimonial strip, no pricing, no newsletter form, no client logo wall, and no separate about-page content.

## Goal

One self-contained build that feels like picking up a beloved pocket console in a dark arcade. The first viewport must read instantly: black starfield, the teal console as the single hero object, the rainbow road cutting diagonally across the lower half, the greeting and instructions beneath it, and the counter tucked into the corner. Powering the console on is the central interaction: the screen settles into a dark state carrying a short introduction and a line of keyboard controls, and from there the visitor moves left and right through the work. Every photograph, stage image, press screenshot, and three-dimensional object is a labelled placeholder or a carefully composed layered panel; load nothing external, embed no video, and never play sound before the visitor explicitly powers the console on. The console may be a real-time 3D scene or a layered illustrated panel with the same silhouette, screen, controls, cartridge, and colour balance, but its entrance, gate, and control timings must follow the motion table either way.

## Rules

- Use only the fictional designer, project names, client name, press names, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, glows, and placeholder fills. Hues needed beyond those seven — the yellow and green road stripes, the purple cartridge, the purple stage hero — are described in words and mixed from the seven measured colours only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still or use a plain, immediate state change with no invented timing. In particular, never invent a duration for the camera move toward the console, the screen flash, the boot-logo slide, the star twinkle, or the power-button hover arrow.
- Respect reduced-motion preferences: when reduced motion is requested, skip the preloader and gate sequences, show the console scene fully settled at once, stop the stepped dot and wave loops and the blinking continue cursor, and let powering on be a plain state change to the settled screen.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@renzo-talvi.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: teal handheld console floating over a rainbow road on a starry black ground".
- No banner, popup, newsletter prompt, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Sound, if included at all, starts only after the visitor clicks power or presses a key, is mutable from the keyboard, and is never required to understand or navigate the page. The reference's audio was not verified, so a silent build is fully acceptable.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Arcade black #0a0a0a: the starfield ground, the settled console screen, the side bands flanking the case-study hero, and the continue footer.
- Paper white #fff: the article column, headline text over the purple hero, screen text, and star dots.
- Console turquoise #3aded6: the bright face of the handheld console body and its strongest highlights.
- Deep console teal #1f6a6a: console shading, edges, and the darker planes that give the body its angled, three-dimensional read.
- Pale screen blue #b8d8f8: secondary screen text, the control line, the pale hover arrow, and soft press-panel tints.
- Road red #e23b3b: the red stripe of the rainbow road and rare alert-like accents only.
- Road blue #3890f8: the blue stripe of the rainbow road and small interactive accents.

The remaining road stripes are a plain warm yellow and a plain leaf green described in words; the cartridge and the case-study stage hero are a saturated stage purple described in words; the directional pad, round buttons, and speaker grille are a dark neutral grey described in words; secondary article text is a mid grey described in words. Mix all of these from the seven measured colours rather than introducing new values.

Typography by character only, never by name. The greeting, the screen text, and the case-study hero headline are chunky, blocky, pixel-flavoured display letters with squared corners and tight spacing, set large enough to feel stamped onto the scene rather than captioned under it. The role line, client and year labels, and continue footer are small capitals in a plain sans with wide letter spacing. Instructions, the project index, and article body copy are a calm plain sans at roughly 15 to 18 px with generous line height. The visitor counter and keyboard-control line use a mono-spaced flavour so digits and key names align like a score readout. Corners are gently rounded on the console body and screen bezel, fully round on the two action buttons, and square on the cartridge, road stripes, and press panels. Arrows are plain text glyphs, never icon-font symbols.

## Loading and entry gate

On first load a preloader covers the scene: three small dots stepping in sequence on the black ground, each dot switching in hard steps rather than fading, the three loops offset from one another at quarter, half, and three-quarter points of the shared cycle. When loading completes the preloader fades away at the measured timing and an entry gate takes its place: two stepped wave lines ripple in a shared loop, offset at the one-third and two-thirds points, beside the greeting block and a large pale arrow that points the visitor toward the power control. The gate itself fades at its own measured timing when the visitor powers on or presses a key, revealing the settled console scene beneath. A small header meta line — the designer's name and role words in small capitals — fades in over the scene at its measured timing during this opening. A tiny back marker, where present, bobs in hard steps at its measured loop; its exact visual form was not fully identified in capture, so keep it a small, quiet marker rather than a prominent control. Under reduced motion none of this plays: no dots, no waves, no fades — the settled scene is simply present.

## Homepage console scene

The homepage fills the viewport exactly and does not scroll. The ground is arcade black scattered with small, faint white star dots; the stars are still in this build, because their twinkle was observed only as a subtle impression with no recorded timing. Across the lower half runs a thin rainbow road — four parallel stripes in red, warm yellow, leaf green, and blue — set on a diagonal so it passes beneath the console like a track receding into the dark. The road does not visibly move.

Centred in the upper half floats the console: a large teal handheld unit viewed from above at a slight angle, bright turquoise on its face planes and deep teal on its shaded edges. A purple cartridge sticks out of the top edge. The upper portion is a dark screen inside a rounded bezel. Below the screen, a cross-shaped directional pad sits on the left, two round dark action buttons sit on the right, and a small speaker grille of drilled dots sits low on the body. If the console is built as a layered panel rather than a real-time scene, label it "Placeholder: teal handheld console with dark screen, cross pad, two round buttons, speaker grille, and purple cartridge, floating over a diagonal rainbow road" and keep the screen text, control labels, and power control as real, reachable elements above the panel.

Before power-on, the screen is dark and quiet. Hovering or focusing the power control makes a large pale arrow appear pointing at it; the arrow's appearance is an immediate state change with no recorded timing, so do not fade or slide it in with an invented duration. Clicking power, or pressing any key, powers the console on. In the reference this involved the camera moving toward the console, the screen flashing white, and a boot logo sliding down the screen before settling — none of those steps has a recorded duration, so in this build powering on is a plain transition to the settled screen state, optionally with an instant white frame, and never a timed zoom, flash, or logo slide with invented values. No boot logo text of any kind is shown.

## Console screen and controls

The settled screen is dark arcade black with two blocks of pixel-flavoured text. The introduction reads, in paper white: "RENZO IS A PRODUCT DESIGNER, ENGINEER, AND FOUNDER. HERE IS HIS WORK". Beneath it, in pale screen blue, the control line reads: "MOVE LEFT RIGHT / BUTTONS A P or Enter / B L or Backspace". Those controls are functional, not decorative: left and right arrows move the selection through the project index, the A button, the P key, or Enter confirms and opens the selected project, and the B button, the L key, or Backspace goes back. The on-screen directional pad and round buttons are real buttons mirroring the same actions, each with a clear accessible label, and every keyboard action has a visible focus equivalent. Selection state must be obvious on screen — for example the selected project name shown large on the console screen with a small marker beside it — without inventing extra screens, menus, or settings pages. The exact screen layout beyond the introduction and control line was not fully recorded, so keep additional screen content to the selected project name and marker only.

## Greeting, instructions, and counter

Below the console, centred, sits the greeting "Hi, I'm Renzo" in large black blocky letters on a pale band, so it reads as a stamped title card under the scene; the exact backdrop behind the greeting in the reference was not pinned down, and the pale band is the chosen readable treatment. Directly beneath it, the role line in small spaced capitals: "DESIGNER ENGINEER ENTREPRENEUR". Beneath that, the two numbered instructions in plain sans: "1. Turn up your volume" and "2. Click to power on or press any key", set as one quiet block. In the bottom-right corner of the scene sits the visitor counter in mono type, shown in the style "#48,210" — a fixed display value in this build, not a live count, and never animated. A small copyright line reads "© 2026 RENZO TALVI." There is no visible header navigation, menu, or footer on the homepage beyond the small meta line described in the loading section; the greeting block, instructions, counter, and copyright are the whole furniture of the scene.

## Project index

Seven project links belong to the homepage but sit behind the console scene rather than in a conventional menu: "Aurora Live", "The Globe Room", "Metro Culture Weekly", "Untitled", "Night Sketch Club", "Atlas of Days", and "NOTES". In this build they form a plain, reachable index — presented on the powered-on console screen as the selectable list, and also available as a simple text list below or beside the scene for visitors who cannot use the console controls — with the first item leading to the case-study view below. Their exact placement and hover behaviour in the reference were not recorded, because they were hidden behind the scene, so give them no invented hover animation: a plain colour or marker change on hover and focus is enough. Below the list, one quiet contact line: "For commissions and collaborations — hello@renzo-talvi.example". No thumbnails, dates, tags, or descriptions accompany the index items; the names alone are the index, in keeping with a cartridge menu.

## Project case-study view

The first project opens a long case-study view. Its hero is a full-bleed purple stage image — in this build a labelled placeholder panel, "Placeholder: performer at a microphone under saturated purple stage light" — flanked by black side bands, with the white pixel headline "AURORA LIVESTREAM" set large over the image. Below the hero, the ground turns to a white article column. Near the top, two meta labels in small spaced capitals: "CLIENT Aurora" and "YEAR 2021". The article opens with the line "In October 2021, Aurora arrived for a one-night broadcast that had to feel like standing in the front row." Further body copy beyond that opening was not recorded, so write two or three short, clearly fictional paragraphs in the same spirit — the problem of making a remote audience feel present, the choice to design the stream like a game level with a beginning, a peak, and an encore, and what shipped — and label any imagery as placeholder panels such as "Placeholder: broadcast interface with audience reaction rail" and "Placeholder: stage lighting diagram".

A strip of four press-coverage panels follows, each a flat named-colour panel in pale tints mixed from the measured palette, labelled with a fictional outlet name in plain type: "The Morning Ledger", "Velvet Review", "Amber Sound", and "The Civic Post". A measured marquee rule exists for a figure strip of this kind, but its mapping to this press strip was not verified, so the strip is still by default; if it moves at all, it uses only the measured marquee timing from the motion table and pauses under reduced motion. No lightbox was opened in the reference, so press panels are not enlarged on click; if a lightbox is added, its fade uses only the measured lightbox timing. The view closes with a black continue footer in small spaced capitals: "CONTINUE? SELECT ANOTHER PROJECT — AURORA LIVE — PRESS A TO CONTINUE", with a small cursor block blinking beside it in hard steps at the measured loop. Pressing A, P, or Enter there returns to the project index; pressing B, L, or Backspace returns to the console scene. The footer is a real, focusable control, not only a keyboard hint.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. The rendered capture at desktop 1440 by 900 and mobile 390 by 844 confirmed the preloader dots, preloader fade, gate waves, gate fade, and header meta fade running on both viewports, and added two timings the earlier stylesheet inspection had not assigned to observed elements: the 600 ms header meta fade and the 1000 ms stepped back-marker bob. Hovering the console controls and the gate arrow, and clicking the console's twin control buttons, produced no further CSS animation events, so the camera move, screen flash, boot sequence, star twinkle, and hover arrow remain not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Preloader dots | Three dots step on and off in sequence, offsets at 25%, 50%, and 75% of the shared cycle, looping | 1200 ms loop | steps(1) per keyframe |
| Page load | Preloader overlay | Overlay fades away when loading completes | 240 ms | linear |
| Page load | Header meta line | Name and role line fades in over the scene | 600 ms | linear |
| Auto | Back marker | Small marker bobs in hard steps, keyframe at 50%, looping while present | 1000 ms loop | steps(1) |
| Page load | Entry gate waves | Two wave lines step through their cycle, offsets at 33.333% and 66.667%, looping | 1200 ms loop | steps(1) per keyframe |
| Power on | Entry gate overlay | Gate fades away as the console scene is revealed | 200 ms | linear |
| Auto | Continue footer cursor | Cursor block blinks in hard steps beside the continue text, looping | 1000 ms loop | step-end |
| Click | Lightbox, if built | Lightbox fades in; none was opened in the reference | 150 ms | linear |
| Auto | Press strip, if it moves | Figure lane marquees continuously; mapping to this strip not verified, still by default | 60000 ms loop (default) | linear |
| Click or key | Whole console scene | Camera moves toward the console on power-on | not recorded | not recorded |
| Click or key | Console screen | Screen flashes white, then a boot logo slides down before the settled screen | not recorded | not recorded |
| Auto | Starfield | Tiny stars twinkle very subtly | not recorded | not recorded |
| Auto | Rainbow road | No visible motion observed; keep the road still | not recorded | not recorded |
| Hover or focus | Power control arrow | Large pale arrow appears pointing at the power control, immediately | not recorded | not recorded |
| Hover or focus | Project index items | Hover behaviour not seen; plain marker or colour change only | not recorded | not recorded |
| Click or key | Audio | Whether sound actually plays was not verified; silent by default, never autoplay | not recorded | not recorded |

## Responsive

The scene was rendered and measured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844. On both, the page is exactly one viewport tall with no scrolling homepage, and the preloader, gate, and header meta timings are identical. On the narrow viewport the console controls sit lower and closer to the edges, the gate arrow centres over the console, and the greeting block stacks beneath the scene; exact small-screen spacing, type sizes, and the case-study layout at narrow widths were not recorded and must not be claimed as verified. Make conservative choices that preserve the hierarchy: the console remains the single hero object and never overflows the width, the greeting and instructions stay legible beneath it, the counter stays in its corner without colliding with the instructions, the project index remains reachable by tap as well as by the console controls, the case-study hero keeps its black side bands or drops them cleanly, the article column becomes a single comfortable measure, and the press panels stack or wrap without horizontal scrolling. Hover-only behaviour — above all the power arrow — must degrade to a visible tap target and focus state on touch screens. Avoid horizontal scrolling at 390 px wide and keep every console button comfortably tappable.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, or chat widget anywhere.
- No services grid, testimonial, statistics band, pricing, or client logo wall anywhere.
- No about-page content, blog index, or news section in this build; NOTES is an index label only.
- No contact form, address block, or social row; the single .example address is the whole contact route.
- No boot logo text, no timed camera zoom, screen flash, or boot-logo slide, and no invented duration for any of them.
- No star twinkle animation, rainbow road motion, or hover animation on project index items beyond a plain state change.
- No live visitor counter; the displayed number is fixed text.
- No autoplay audio, and no audio requirement for navigation; a silent build is complete.
- No lightbox enlargement of press panels by default, and no press-strip marquee unless it uses the measured timing.
- No real photography, logos, video, or external media; labelled placeholders only.
- No additional projects, sections, people, or paragraphs beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a main region for the console scene, a project index region, and the case study as a second view or clearly separated region reachable from the first index item and from the powered-on screen. Custom properties for the seven measured colours, fluid clamp sizing for the greeting and hero headline, and transform and opacity for all animation. The console may be a real-time 3D scene or a layered labelled panel; either way the screen text, greeting, instructions, counter, and index are real text, and the directional pad, action buttons, and power control are real buttons with accessible labels. Keyboard control follows the screen's own line — left and right to move, A, P, or Enter to confirm, B, L, or Backspace to go back — without hijacking keys while the visitor is typing or tabbing, and focus is always visible. The preloader and gate are enhancements that never block content: with scripting disabled, or under reduced motion, the settled console scene, greeting, index, and case study are present and readable at once. Every placeholder carries a text alternative, and the continue footer works by click, tap, and keyboard alike.

## Verify

Check the finished page against this prompt: black starfield filling the first viewport with no homepage scrolling; teal console with purple cartridge, dark screen, cross pad, two round buttons, and speaker grille floating over a diagonal red, yellow, green, and blue road; greeting "Hi, I'm Renzo", role line, and the two numbered instructions beneath the console; fixed counter in the bottom-right corner and the copyright line; preloader dots stepping at 1200 ms, preloader fading at 240 ms, header meta fading at 600 ms, gate waves stepping at 1200 ms, and the gate fading at 200 ms on power-on; pale power arrow appearing immediately on hover or focus with no invented timing; settled screen showing the introduction and control line, with left, right, A, P, Enter, B, L, and Backspace all working and mirrored by the on-screen buttons; seven-item project index with no invented hover animation and the .example contact line; case study with purple placeholder hero, black side bands, white pixel headline, client and year in small capitals, four labelled press panels standing still by default, and the continue footer with its cursor blinking at 1000 ms; only the seven measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode showing everything settled with no dots, waves, fades, or blinking; no sound before explicit power-on; and a conservative 390 px layout with no horizontal scrolling and no claim of verified small-screen fidelity beyond the measured single-viewport scene and identical opening timings.

---
title: Orbe Nine Design Studio
sourceUrl: https://k95.it/
siteType: Agency & Studio
author: agot
tags: webgl, portfolio, brand-design, blue, experimental
---

# Orbe Nine Design Studio

## Role

You are a senior creative front-end engineer rebuilding an experimental design-studio homepage as a self-contained web page. Work only from this specification. Every name, project, client and place below is fictional placeholder copy written for the replica; keep it fictional and do not substitute any real studio, client, city or project. Project covers are labelled placeholder media, never hotlinked or invented image addresses, and the wordmark is plain fictional text, never a reproduced logo.

## Goal

Build a single full-viewport homepage for a fictional brand and digital design studio. The entire page is a saturated electric-blue field holding a WebGL scene of thirteen project covers arranged in space. A fixed top navigation carries the wordmark, three uppercase links with rolling character hover, and a language pair. A glass pill switch centred at the top toggles the scene between two layouts, Orbit and Helix. Scrolling, smoothed, travels through the covers; hovering a cover raises a glass label pill that follows the pointer naming the project and its discipline, and a scroll cue pill shows before the first interaction. A fixed bottom footer row carries the studio descriptor, a selected-works counter and the year, its lines rising into place after load. A small difference-blend cursor dot replaces the native pointer on fine-pointer devices. Motion is a precise set of short ease and cubic-bezier transitions for interface chrome around the continuous WebGL scene; reproduce the measured values exactly and do not add generic fade-up reveals.

## Rules

- One page only: boot loader, navigation, layout switch, WebGL canvas, distortion canvas, project label, scroll cue, footer, custom cursor, mobile menu. Navigation labels are inert fragment links such as `#works` and `#studio`, written so a fragment never ends a sentence.
- All copy is the fictional English copy in this specification. No foreign-language copy, no real client names, no real city, no currency symbols, no prices, no telephone numbers. The only mailbox, if shown in the mobile menu, is `hello@orbenine.example` and it must never be the final token of a sentence.
- Project covers are labelled placeholder panels: flat colour fields with a small centred caption naming the fictional project and discipline. In the WebGL scene they are textured planes using generated canvas textures drawn from those captions, so the page stays self-contained.
- The scene must degrade gracefully: if WebGL is unavailable, show the thirteen covers as a static two-column grid on the same blue field with the same navigation, switch hidden, and footer intact.
- Keyboard access: navigation links, language buttons and both layout buttons are real focusable controls; the layout switch exposes pressed state; a visually hidden heading and a visually hidden list of the thirteen projects give screen readers the content the canvas cannot.
- Reduced motion: stop the smoothed scrolling, hold the scene in its Orbit layout without idle drift, make every interface transition instant, and remove the character roll. The reference stylesheets contain five reduced-motion blocks; the exact declarations inside them were counted but not all were triggered, so treat this paragraph as the required behaviour.
- Capture honesty: values below come from the served stylesheets and scripts plus rendered animation events captured in a headless browser session. Boot-loader and cookie-consent transitions fired in that session but are artefacts and are excluded from the genuine count; they are still specified because they are part of the page. Rows not triggered in the session are labelled CSS-measured or JS-measured. There was no live human browsing session and no video element in the served markup. The captured session was redirected to an English version of the page, so navigation copy below follows that English rendering, fictionalised.

## Replica Specification

## §1 Palette and type

- Field blue: `#1500E1`, the page background token, also the body text colour token behind the scene. Deeper blue variants appear in gradients and shadows: `#1100B8` and the same field blue at 50, 40, 72 and 0 percent opacity, written `#1500E180`, `#1500E166`, `#1500E1B8` and `#1500E100`.
- White: `#FFFFFF`, written also as `#FFF`, for navigation, footer, label and cursor. White at reduced opacity for inactive switch text `#FFFFFF8C`, borders `#FFFFFF80` and `#FFFFFF1F`, and secondary text `#FFFFFFB3`.
- Glass: `rgba(28,28,28,.1)` fill with a `hsla(0,0%,100%,.2)` border, backdrop blur 14px on the layout switch and 10px on the project label pill.
- Near-black `#0C0A0C` and `#1A1A1A` appear only inside cover artwork placeholders and the loader; the interface itself is blue and white only.
- Typeface: one variable sans, weight range 100 to 900, `font-display: swap`, falling back to system-ui and sans-serif. In the replica use a system stack with weights 400 to 700 and do not name or load any commercial or studio typeface. Body colour token is the field blue; interface text over the scene is white.
- Type scale tokens: 35px, 28px, 25px, 20px, 18px, 16px and 14px, expressed in the reference as em values 2.188, 1.75, 1.563, 1.25, 1.125, 1 and 0.875. Navigation links are 0.875rem uppercase, dropping to 0.8rem at narrower widths. Layout switch buttons and the footer are 14px. The visually hidden heading computes to 32px.
- Layout tokens: side margin 40px; a twelve-column measure where one column is `calc(8.33333vw - 40px * 2 / 12)` and the gap is a quarter column; vertical spaces 160px, 80px and 60px.
- Radii: pills are fully round at 999px or 100px; covers and panels are square-cornered. No drop shadows on interface chrome; separation comes from glass blur and hairline white borders.

## §2 Boot loader

On first load a white full-screen loader sits above everything, z-index 10000, grid centred, holding a stacked wordmark block and a counter. The stack settles with a transform transition of 2400ms cubic-bezier(0.12, 0.9, 0.22, 1). A patch-preview state fades and blurs the stack with opacity and filter transitions of 420ms ease; a patch-expanding state uses opacity 260ms ease and filter 320ms ease. The loader then leaves with opacity 900ms cubic-bezier(0.22, 1, 0.36, 1) and filter 1100ms with the same easing, blurring as it fades, and is removed from pointer events. In the replica keep the loader under two seconds of perceived time, never block content if scripts fail, and skip it entirely under reduced motion. These loader transitions are specified for fidelity but, as capture artefacts, they are not counted as genuine homepage motion in the table summary.

## §3 Fixed navigation

The navigation is fixed across the top, z-index 100, flex row, space-between, vertically centred, padding 38px vertical and 40px horizontal, pointer events none on the bar and auto on its controls so the scene stays draggable between them. At tablet widths the vertical padding becomes 28px and at small widths 24px, side padding staying 40px until the mobile layout takes over.

Left: the fictional wordmark `ORBE NINE` as bold uppercase text at 28px height, white, inside a home link. Centre-right: three uppercase links, `All works`, `Studio` and `Contact`, each 0.875rem, letterforms split into per-character spans stacked in two rows, top row and bottom row, inside an overflow-hidden mask. A 12px white dot sits before the active link label with an 8px gap, 6px at narrow widths. Right: a language pair `IT / EN` as two small buttons; the inactive language is dimmed and hovering or activating changes opacity over 200ms ease. The language buttons are decorative in the replica and change no copy.

Character roll: on hover of a navigation link, footer link or menu link, every character's top and bottom copies translate up by 100 percent of the character height, so the word appears to roll upward and the duplicate row lands in place. Duration 350ms, easing cubic-bezier(0.4, 0, 0.2, 1), delay per character of its index multiplied by 40ms, producing a left-to-right stagger. Leaving the link reverses the same transition. The roll only arms after the navigation text-ready state is set following load, so characters never roll during the loader.

Link dot: the dot scales from 0 to 1 and fades from opacity 0 to 1 when its link becomes active or hovered, transform 260ms cubic-bezier(0.22, 1, 0.36, 1) and opacity 120ms linear. A dot-hiding state used during page transitions instead animates transform 500ms cubic-bezier(0.4, 0, 0.2, 1) and opacity 500ms ease back to scale 0 and opacity 0.

## §4 Layout switch pill

Centred at the top, fixed, top 31px, left 50 percent, translated back by half its width, z-index 1000, sits the glass layout switch: inline flex, gap 4px, padding 5px, radius 999px, glass fill, hairline border at 18 percent white, backdrop blur 14px. Two buttons, `Orbit` and `Helix`, uppercase 14px, padding 13px by 16px, radius 999px, transparent background, inactive text white at 55 percent, active text full white, colour transition 220ms ease. Behind them a sliding pill, absolute, top and bottom 5px, left 5px, width calc(50 percent - 7px), radius 999px, fill white at 12 percent, transform translateX(0) for Orbit and translateX(calc(100 percent + 4px)) for Helix, transition transform 420ms cubic-bezier(0.22, 1, 0.36, 1).

The switch starts at opacity 0 and is revealed after the loader: the revealed state transitions opacity over 700ms ease with a 150ms delay. A hidden state used while a project opens fades it out over 250ms ease. On small screens the switch moves to the bottom, bottom 24px, left 40px, no centring transform. Clicking Helix rearranges the WebGL covers from concentric rings into a descending spiral and clicking Orbit returns them; the rearrangement itself is scene interpolation described in section 5, while the pill slide is the measured 420ms transition above. In the captured session the switch reveal fired but the buttons could not be clicked because the consent layer intercepted the pointer, so the pill slide is labelled CSS-measured.

## §5 WebGL project scene

A fixed full-viewport canvas, z-index 1, touch-action none, starts at opacity 0 and reveals to opacity 1 over 700ms ease once the scene is ready. Behind it a plain field-blue background layer, z-index 0, pointer events none. A second distortion canvas sits in a blend scope above the scene and fades opacity over 350ms ease when distortion engages or releases; in the replica this can be a subtle pointer-following displacement or, if omitted, a transparent canvas that still honours the 350ms opacity transition, and the omission must be noted in code comments.

Thirteen fictional project covers float as textured planes. In Orbit layout they form concentric rings facing the camera with slight individual tilt; in Helix layout the same planes wind down a vertical spiral. Smoothed scrolling travels the camera or the group through the arrangement, covers passing and rotating with scroll velocity, and the scene eases to rest when scrolling stops. Pointer movement adds a small parallax offset. The reference uses a WebGL library with a model loader and a smooth-scroll library; free alternatives are raw WebGL or a canvas 2D projection for the scene and native scrolling with a lerp on the scroll position for smoothing. No measured duration exists for the scroll travel because it is continuous and velocity-driven; do not invent one, and label it JS-measured continuous motion in the table.

The thirteen fictional projects, each a placeholder cover with caption, in order: `Northwind Ferry — Packaging, Branding`; `City Card — Branding`; `Tapline — Branding`; `Festival Rites — Editorial`; `Comet Bakery — Branding`; `Prevention Talks — Editorial`; `Harbour Invest — Branding`; `Cantata Festival — Branding`; `Alpine Grotesk — Type Design`; `Lagoon Design Week — Branding, Editorial`; `Lodge and Light — Branding`; `South Atlas — Editorial`; `Field Sans — Type Design`. Cover placeholder fields cycle through deep blue, off-white, black, warm grey and muted red so the scene reads as varied artwork against the blue field, each with its caption centred in small uppercase text.

Hovering a cover in the scene marks that project hovered: the project label pill appears at the pointer and the cover lifts slightly toward the camera. Clicking a cover would open the project in the full site; in the replica it triggers the page-transition layer described in section 8 and then returns, since no project page is built. Touch devices tap once to show the label and tap again to trigger the transition.

## §6 Project label and scroll cue

The project label is fixed at the top-left origin, z-index 100, pointer events none, and follows the pointer with its pill offset so the pill sits beside the cursor, vertically centred on it. The pill is glass with 10px backdrop blur, hairline border, radius 100px, padding 10px by 16px, flex row with a 10px gap, white text, maximum width 250px for the project variant. Inside, two stacked lines with a 2px gap: project name, then discipline in smaller dimmed text. The pill starts at opacity 0 and visibility hidden; the visible state fades opacity and visibility over 300ms ease. Hiding reverses the same 300ms ease. On touch devices the label is display none and the project name is shown in the footer counter area instead.

Before any scroll, a scroll cue pill in the same glass style shows the word `Scroll` in uppercase and is visible by default; it hides with the same 300ms ease opacity and visibility transition once scrolling begins or a project is hovered, and the project pill takes its place. In the captured session the cue pill's 300ms ease opacity and visibility transitions fired, so this row is CDP-rendered.

## §7 Footer row

The footer is fixed across the bottom, z-index 100, flex row, baseline aligned, space-between, padding 24px vertical and 40px horizontal, 14px white text, opacity transition 400ms ease for show and hide states. Three items: left, `Brand and digital design studio` in uppercase; centre, `12 / 22 selected works`; right, the year `2026` preceded by a copyright sign. Each item's text sits inside an overflow-hidden mask as a line that starts translated down 110 percent at opacity 0 and rises to translateY(0) at opacity 1, transform 950ms cubic-bezier(0.16, 1, 0.3, 1) and opacity 950ms ease, with a 120ms delay on the first lines and a 220ms delay on the last item's line. Under reduced motion the lines are shown in place with no transition. These footer transitions fired in the captured session with exactly the declared durations, easings and delays, so they are CDP-rendered and rendered easing matched declared easing.

## §8 Page transition layer and cursor

A fixed transition layer covers the viewport for route changes. Its resting transition is transform 1040ms cubic-bezier(0.16, 1, 0.3, 1). The enter state keeps duration 1040ms with 0ms delay; the out state extends to duration 1120ms with a 120ms delay. The inactive state collapses duration and delay to 0s so the layer can reset without animating. A page shade behind content transitions background colour and backdrop filter over 500ms linear. Script constants measured alongside these easings include 1240, 420, 300 and 90 millisecond values and a 0.93 scale factor, consistent with a layered wipe; because no navigation was completed in the captured session, the whole layer is labelled CSS-measured and JS-measured, and the replica implements it as a blue panel wiping up over 1040ms cubic-bezier(0.16, 1, 0.3, 1) on project click, holding briefly, then wiping away over 1120ms with the 120ms delay before returning control.

The custom cursor is a fixed 15px white circle, radius 50 percent, difference blend, pointer events none, z-index above everything, initially translated off-screen at minus 100px. It follows the pointer instantly with a translate3d and a minus 50 percent self offset, no lag. Width, height, background and border colour transition over 300ms ease when it grows over interactive targets. On hover-none devices it is display none. A gradient overlay element elsewhere in the stylesheet transitions opacity over 300ms ease; include it as a soft vignette over the scene edges with the same transition.

## §9 Mobile menu

At widths of 768px and below the centre links and language pair give way to a menu button whose label characters, `MENU`, stack and roll like the navigation characters, 350ms cubic-bezier(0.4, 0, 0.2, 1) with 40ms per character delay, and a dot marker. Opening the menu fades a full-screen blue overlay in over 400ms ease, the mobile menu enter and leave classes both using opacity 400ms ease. Inside, large uppercase links `All works`, `Studio` and `Contact` fade opacity over 250ms ease on press, social links change colour over 200ms ease, and each link's characters animate in with a keyframe rise: transform from below the mask to place, duration 600ms, easing cubic-bezier(0.4, 0, 0.2, 1), fill both, delay 150ms plus character index multiplied by 40ms. The close label characters mirror the same timing. The layout switch sits at the bottom left above the footer, the project label is hidden, and the scene remains scrollable behind the closed menu. These mobile rows are CSS-measured; the captured mobile session did not get past the loader, so none of them is claimed as observed.

## §8A Motion Table

Trust order: rendered animation events captured in a headless browser session first, then CSS-measured declarations, then JS-measured script values. Nineteen transition events fired in the main session; four boot-loader and three cookie-consent events are artefacts and excluded, leaving twelve genuine events across the footer lines, layout switch reveal, WebGL reveal, project label cue and language buttons. Rendered easing matched declared easing in every genuine row. Duplicate stylesheet blocks shipped both inline and as files were counted once.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Load complete | WebGL canvas opacity | 0 to 1 | 700ms, delay 0ms | ease | Scene then responds to smoothed scroll | WebGL library; free alternative raw WebGL or canvas 2D | Shown instantly, static layout | CDP-rendered |
| 2 | Load complete | Layout switch opacity | 0 to 1 | 700ms, delay 150ms | ease | None | None | Instant | CDP-rendered |
| 3 | Load complete | Footer lines transform and opacity | translateY(110 percent) opacity 0 to translateY(0) opacity 1 | 950ms, delays 120ms and 220ms on last item | cubic-bezier(0.16, 1, 0.3, 1) transform, ease opacity | None | None | In place, no transition | CDP-rendered, six events |
| 4 | Scroll begins or project hovered | Scroll cue pill opacity and visibility | 1 visible to 0 hidden | 300ms, delay 0ms | ease | Triggered by first scroll | None | Instant | CDP-rendered |
| 5 | Language hover or activation | Language button opacity | Dimmed to full | 200ms, delay 0ms | ease | None | None | Instant | CDP-rendered, two events |
| 6 | Hover navigation, footer or menu link | Character top and bottom rows transform | translateY(0) to translateY(-100 percent) per character | 350ms, delay index times 40ms | cubic-bezier(0.4, 0, 0.2, 1) | None | None | No roll, colour change only | CSS-measured |
| 7 | Link becomes active or hovered | Link dot transform and opacity | scale(0) opacity 0 to scale(1) opacity 1 | Transform 260ms, opacity 120ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) and linear | None | None | Instant | CSS-measured |
| 8 | Page transition starts | Link dot hiding transform and opacity | scale(1) opacity 1 to scale(0) opacity 0 | 500ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) and ease | Scroll locked during transition | None | Instant | CSS-measured |
| 9 | Click Orbit or Helix | Switch pill transform, button colour | translateX(0) to translateX(calc(100 percent + 4px)), dimmed to white | Pill 420ms, colour 220ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) and ease | Scene rearranges while scroll position holds | WebGL library; free alternative canvas 2D projection | Pill jumps, scene swaps instantly | CSS-measured, click blocked by consent layer in session |
| 10 | Project hovered or unhovered | Project label pill opacity and visibility | 0 hidden to 1 visible and back | 300ms, delay 0ms | ease | Label follows pointer, not scroll | None | Instant, label still shown | CSS-measured, cue variant CDP-rendered |
| 11 | Smoothed scrolling | Scene group rotation and cover positions | Continuous, velocity driven | No fixed duration | Lerp smoothing, no CSS easing | This is the scroll behaviour; page height is virtual | Smooth-scroll library; free alternative native scroll with lerp | Native scroll, static Orbit layout | JS-measured continuous |
| 12 | Pointer over interactive target | Cursor width, height, background, border colour | 15px dot to grown ring | 300ms, delay 0ms | ease | None | None | Instant | CSS-measured |
| 13 | Distortion engages or releases | Distortion canvas opacity | 0 to 1 and back | 350ms, delay 0ms | ease | Follows scroll velocity | WebGL library; free alternative omit with note | Never engages | CSS-measured |
| 14 | Project clicked | Transition layer transform, page shade | Panel wipes in, then out | Enter 1040ms delay 0ms, out 1120ms delay 120ms, shade 500ms | cubic-bezier(0.16, 1, 0.3, 1), shade linear | Scroll locked until return | None | Instant swap | CSS-measured and JS-measured constants 1240, 420, 300, 90 |
| 15 | Menu button below 769px | Mobile overlay opacity, link characters transform | 0 to 1, characters rise into mask | Overlay 400ms, characters 600ms delay 150ms plus index times 40ms | ease, cubic-bezier(0.4, 0, 0.2, 1) | Scene scroll locked while open | None | Instant, characters in place | CSS-measured |
| 16 | Mobile link press, social hover | Link opacity, social colour | Full to dimmed, white to dimmed | 250ms and 200ms, delay 0ms | ease | None | None | Instant | CSS-measured |
| 17 | First load | Boot loader stack transform, loader opacity and filter | Stack settles, loader blurs and fades out | Stack 2400ms, opacity 900ms, filter 1100ms, patch states 420ms, 260ms and 320ms | cubic-bezier(0.12, 0.9, 0.22, 1), cubic-bezier(0.22, 1, 0.36, 1), ease | Scroll locked until loader leaves | None | Loader skipped | CDP-rendered but excluded as loader artefact |
| 18 | Switch hidden while project opens | Layout switch opacity | 1 to 0 | 250ms, delay 0ms | ease | None | None | Instant | CSS-measured |
| 19 | Footer hide state | Footer opacity | 1 to 0 and back | 400ms, delay 0ms | ease | None | None | Instant | CSS-measured |

## Responsive

- Above 1300px: full navigation, centred switch, 40px margins, footer three items spread wide.
- 1025px to 1300px: navigation link size steps down, margins hold, scene rings tighten.
- 769px to 1024px: navigation vertical padding 28px then 24px, switch stays centred, footer padding holds, cover planes scale down.
- 768px and below: menu button replaces centre links, layout switch moves to bottom left at bottom 24px, project label hidden, footer keeps descriptor and counter with the year, scene becomes a single helix-friendly column of covers, character rise animation arms in the mobile menu.
- 767px and below in landscape: reduced vertical padding, switch and footer compress so the scene keeps the centre.
- Hover none at any width: cursor hidden, project label hidden, tap shows project name in the footer area, character roll disabled.

## What does not exist

No hero headline over the scene, no visible heading text, no paragraph copy on the homepage, no services grid, no client logo wall, no testimonials, no pricing, no contact form, no newsletter, no map, no social icon row on desktop, no search, no dark mode toggle, no video, no image carousel with arrows or dots, no scroll progress bar, and no footer beyond the single fixed row. The cookie consent layer seen in capture is a consent artefact, not part of the design to reproduce; do not build a consent banner. Do not invent any of these.

## Build

Build one self-contained page: blue field, WebGL or canvas scene of thirteen labelled placeholder covers in Orbit and Helix layouts, smoothed scroll travel with lerp, pointer parallax, hover raycast or hit-testing that raises the glass project label, scroll cue that yields to the label, fixed navigation with per-character roll and link dots, glass layout switch with sliding pill, footer lines rising with the measured delays, difference cursor, mobile menu with character rise, transition layer on project click, and a WebGL-unavailable grid fallback. Keep every measured duration, delay and easing from the motion table, keep all copy fictional, and expose the hidden heading and project list for assistive technology.

## Verify

Check that the field is `#1500E1` with white uppercase navigation and a 28px wordmark; that characters roll at 350ms cubic-bezier(0.4, 0, 0.2, 1) with 40ms stagger; that the switch reveals at 700ms ease after 150ms and its pill slides at 420ms cubic-bezier(0.22, 1, 0.36, 1); that the canvas reveals at 700ms ease; that footer lines rise at 950ms with 120ms and 220ms delays; that the scroll cue and project label swap at 300ms ease; that language buttons fade at 200ms ease; that scrolling travels the scene smoothly and Orbit and Helix rearrange the same thirteen covers; that the mobile menu fades at 400ms ease with 600ms character rise; that reduced motion stills the scene and every transition; and that no real studio, client, city, project, currency symbol, telephone number, consent banner or unlabelled image appears anywhere.

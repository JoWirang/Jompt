---
title: Mara Rosefield Portfolio
sourceUrl: https://www.danhighbrown.com/
siteType: Portfolio
author: tole
tags: product-designer-portfolio, single-screen, blush-pink, project-dots, preloader-letters
---

# Mara Rosefield Portfolio

## Role

You are a front-end developer building a one-page portfolio for Mara Rosefield, a fictional product designer in the invented city of Port Meridian. The whole experience is a single fixed screen that never scrolls: a brief loading moment with four very large condensed letters, then a pale blush-pink field with a three-line serif identity stack at the bottom left, a row of six tiny project dots at the bottom centre, and a quiet central area reserved for the selected project's visual. There is no navigation bar, no hero headline, no project grid, no about section, no services list, no testimonial, no contact form, and no footer columns. Add nothing beyond this specification.

## Goal

One self-contained page that feels like a held breath: almost empty, warm pink, black serif type low in the corner, and six small dots doing all the work of a portfolio index. The loading letters spell "ROSE", the second half of the fictional surname. The identity stack reads, in order, "Mara Rosefield" with a small superscript index numeral, "Product Designer", and "@northlightmarket" with a second superscript index numeral. The six fictional projects, in order, are "Reel Index", "Reel Player", "Capture", "Welcome Flow", "Songbook 51", and "Live Market". Motion is exact where it was measured in rendered capture — the four loading letters rise in sequence — and otherwise follows measured stylesheet values for the letter exit and the dot hover behaviour. Where no timing was recorded, the change happens plainly with no invented duration. Load nothing external and play no audio.

## Rules

- Use only the fictional name, employer handle, project names, place, and copy written in this prompt. Real names belong nowhere in the page.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, change state plainly and invent no timing — in particular for switching the selected project and for whatever the central visual does when it changes.
- The central project visual was not verified in capture: keep the centre a labelled placeholder on the pink field, or leave it blank pink, and invent no phone mockup, screenshot, or product interface to fill it.
- Respect reduced-motion preferences: when reduced motion is requested, skip the loading letters entirely, show the settled main screen at once, and let the dots change size and label with no transition.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@mara-rosefield.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: selected project visual, held empty on the pink field".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Pale blush pink #F8DEE1: the page ground, the loading field, and the browser theme colour.
- Black #000: the identity text, the resting project dots, and the tooltip label background.
- White #fff: the tooltip label text and any light detail inside the grown dot icon.
- Near-black plum #241f21: a softer dark for secondary marks where pure black would be too hard.
- Muted rose #cf5f82: the selected dot and the accent inside the hovered dot icon.
- Soft pink #ffcddb: a lighter pink accent for quiet details against the blush ground.

Typography by character only, never by name. The identity stack is an elegant serif at about 32 px on a 32 px line-height, with superscript index numerals at about 11.6 px. The loading letters are a heavy condensed sans-serif, very large, centred, filling much of the screen width. The dot tooltips are tiny monospace-style uppercase labels at about 9 px with 4 px by 6 px padding. Nothing else is set in type: there are no headings, paragraphs, or captions visible on the main screen. Corners are round where they exist at all — the dots and their grown circular icons — while the tooltip labels are small rectangles and the screen itself is one flat field.

## Loading letters

On load and on reload, four very large condensed letters spelling "ROSE" stand centred on the blush-pink field. Rendered capture at both captured sizes recorded exactly four started animations, one per letter: each letter rises from below into place over 840 ms with the measured easing cubic-bezier(0.16, 1, 0.3, 1), staggered by delays of 0, 110, 220, and 330 ms, filling forwards so the letters rest in place when the rise ends. In-page sampling caught the letters' vertical offset settling downward toward rest at both sizes, confirming the rise rather than a fade; opacity stays full throughout. After the rise, the letters slide up and out as the loading screen clears, at the stylesheet-measured 680 ms with cubic-bezier(0.7, 0, 0.84, 0) and stagger delays of 0, 90, 180, and 270 ms; this exit was measured in the stylesheet but was not itself caught as a started animation in the rendered capture, so build it as specified and remove the loading layer from the document once the exit finishes. If scripting is unavailable, the loading layer must not cover the page: render the settled main screen instead. The letters are decorative; assistive technology should meet the identity heading, not four spelled-out letters.

## Main screen and identity stack

Beneath the loading layer sits a fixed full-viewport blush-pink field that does not scroll; the document height equals the viewport height at both captured sizes, 1440 by 900 and 390 by 844. At the bottom left, three large serif lines stack tightly: "Mara Rosefield" with a small superscript index numeral, "Product Designer", and "@northlightmarket" with a second superscript index numeral. The name line and the employer line behave as links — point them at .example addresses — while the role line is plain text. There are no visible social icons, email links, or menu controls beside the stack; contact details live in the visually hidden header described below and in the contact address hello@mara-rosefield.example. Stylesheet inspection measured intro transitions for this stack — opacity over 620 ms and transform over 820 ms, with the role line delayed by 70 ms — but only the settled state was observed, so the stack may arrive with those measured values or simply rest in place; never leave it hidden waiting for an intro that does not run.

## Central visual area

The centre of the screen is reserved for the selected project's visual. In the reference this area stayed blank pale pink during observation, and capture recorded no animation for it beyond the loading letters; a central canvas exists in the served markup but is held transparent until a runtime ready state, so its content, if any, could not be verified. Build the centre as a labelled placeholder panel reading "Placeholder: selected project visual, held empty on the pink field", toned only from the measured palette at partial opacity, or leave the centre plain pink with that label available to assistive technology. Do not invent a phone frame, app screenshot, video, or 3D scene. A stylesheet-measured opacity transition of 400 ms exists for the central layer's ready state; if the placeholder fades in, use exactly that value, and when the selected project changes, swap the placeholder label plainly — the switching timing was not recorded, so invent none.

## Project dot pager

At the bottom centre, six tiny dots sit in a row inside 26 px square hit areas. A resting dot is a 4 px dark fill; the selected dot is slightly larger at 8 px and muted rose. The first project, "Reel Index", starts selected. Hovering or focusing a dot grows its fill to a 24 px circle over the stylesheet-measured 420 ms with cubic-bezier(0.22, 1, 0.36, 1), its background colour shifting over 320 ms at the same easing. Inside the grown circle a small 14 px geometric icon appears — a simple shape in white and rose, different in silhouette per project but abstract, since the original per-project icon artwork is runtime-loaded and was not verified — fading in over 180 ms and scaling in over 320 ms with the springy cubic-bezier(0.34, 1.35, 0.64, 1). Above the dot, offset by about 10 px, a small black uppercase tooltip shows the project name in white monospace-style type, its transform settling over 400 ms with the same springy easing and its opacity over 220 ms. The six tooltips read, in order, "REEL INDEX", "REEL PLAYER", "CAPTURE", "WELCOME FLOW", "SONGBOOK 51", and "LIVE MARKET". Clicking or tapping a dot, or activating it from the keyboard, selects that project in place with no navigation: the previously selected dot returns to its small dark rest, the new dot takes the larger rose fill, and the central placeholder label updates to name the newly selected project. No timing was recorded for the switch itself, so make it plain and immediate apart from the measured hover growth. The dots are real buttons with accessible names equal to the project names; the tooltip duplicates that name and carries no unique information. Stylesheet inspection also measured a pulsing ring around the hovered dot and an intro scale for the dot buttons, but neither was observed in capture, so build neither.

## Hidden header and contact

A visually hidden header carries the page's accessible identity: a heading naming Mara Rosefield and her role, a one-sentence summary of the six fictional projects, and two contact links, one of them hello@mara-rosefield.example. None of this is visible on the pink field. Keep it genuinely hidden visually while remaining available to assistive technology, and make sure keyboard focus can still reach the name link, the employer link, and all six dot buttons in a sensible order, with a visible focus indication that uses only the measured palette.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 4 started animations and the mobile capture at 390 by 844 recorded 4, both on a page exactly one viewport tall, with no errors and no infinitely looping animation in either capture. Every recorded animation was the loading-letter rise; the letter exit, the dot hover growth, and the tooltip were measured in the stylesheet but did not appear as started animations in capture, because the capture's hover pass met only the two identity links and the exit belongs to a runtime state. Anything marked not recorded must change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Four loading letters | Letters rise from below into place, staggered 0 / 110 / 220 / 330 ms, filling forwards; the only animation recorded in either capture, 4 started on desktop and 4 on mobile | 840 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load complete | Four loading letters | Letters slide up and out as the loading screen clears, staggered 0 / 90 / 180 / 270 ms; stylesheet-measured, not caught as a started animation in capture | 680 ms | cubic-bezier(0.7, 0, 0.84, 0) |
| Hover / focus | Project dot fill | Dot grows from its small rest to a 24 px circle; background colour shifts alongside over 320 ms; stylesheet-measured | 420 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover / focus | Project dot icon | Geometric icon inside the grown dot scales in, fading in over 180 ms; stylesheet-measured | 320 ms | cubic-bezier(0.34, 1.35, 0.64, 1) |
| Hover / focus | Project dot tooltip | Black uppercase project label appears above the dot, opacity over 220 ms; stylesheet-measured | 400 ms | cubic-bezier(0.34, 1.35, 0.64, 1) |
| Load | Central visual layer | Placeholder layer fades in if it fades at all; stylesheet-measured ready-state transition, content unverified | 400 ms | ease |
| Load | Identity stack | Stack intro, opacity 620 ms and transform 820 ms with the role line delayed 70 ms; stylesheet-measured, only the settled state observed | 620 ms / 820 ms | not recorded |
| Click / tap / key | Project dots and central label | Selected project switches in place with no navigation; no timing recorded in capture or stylesheet | not recorded | not recorded |
| Hover | Name and employer links | No hover change recorded in capture; keep the resting appearance or change it plainly | not recorded | not recorded |
| Scroll | Page itself | The document is one viewport tall at both captured sizes; there is no page scroll | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the screen is exactly one viewport tall at each, with the same four loading-letter animations recorded at both sizes. Stylesheet inspection measured one narrow breakpoint at 720 px that hides the project pager and stacks the identity block; that behaviour was measured in the stylesheet but not separately verified visually, so apply it as measured — below that width the dots leave the layout and the identity stack remains readable at the bottom left — while keeping the six projects reachable through the hidden header summary. The loading letters scale with the viewport so all four stay centred and inside the field on narrow screens. The identity lines keep their tight serif stack and must not collide with the dot row where both are present. Tooltips must not push the fixed screen sideways, and nothing may introduce horizontal scrolling at either captured size. A reduced-motion block in the stylesheet disables the transitions and animations above; honour it as described in the rules.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No navigation bar, menu, hero headline, project grid, case-study pages, about section, services list, testimonials, contact form, or footer columns.
- No verified central project imagery: no phone mockup, app screenshot, video, or 3D scene is to be invented for the blank pink centre.
- No visible social icons or email links beside the identity stack; contact lives in the hidden header only.
- No pulsing ring around the hovered dot and no dot intro scale, although both were measured in the stylesheet, because neither was observed.
- No hidden marquee band and no portrait preview on name hover, although both exist in the reference files, because neither was observed.
- No page scroll, no automatic project advance, and no looping animation of any kind.
- No real person, employer, product, or place names, and no addresses other than .example.

## Build

One self-contained page with semantic landmarks: a visually hidden header with the heading, summary, and contact links; a main fixed stage holding the loading letters, the central placeholder, the identity stack, and the dot pager as a navigation landmark of six buttons. Custom properties for the six measured colours, transform and opacity for animation, and the measured durations from the motion table applied exactly. The loading layer removes itself after the letter exit and never blocks the page without scripting. Selecting a dot updates the selected fill and the central placeholder label in place, with pressed or current state exposed to assistive technology. Every control is keyboard reachable with a visible focus outline, tooltips respond to focus as well as hover, and the page remains fully readable with scripting disabled because the identity stack, the six named dots, and the placeholder label are present in their final state.

## Verify

Check the finished page against this prompt: a fixed blush-pink screen exactly one viewport tall with no page scroll at 1440 by 900 and at 390 by 844; four large condensed "ROSE" letters rising on load over 840 ms with 0 / 110 / 220 / 330 ms stagger and cubic-bezier(0.16, 1, 0.3, 1), then sliding up and out over 680 ms with 0 / 90 / 180 / 270 ms stagger, the layer removing itself afterwards; a bottom-left serif identity stack of three lines at about 32 px with superscript index numerals; six tiny dots at the bottom centre, resting at 4 px dark and selected at 8 px rose, growing to 24 px circles on hover or focus over 420 ms with a geometric icon scaling in over 320 ms and a black uppercase tooltip settling over 400 ms; clicking a dot switching the selection and the central placeholder label plainly, with no invented switching timing; the centre held as a labelled placeholder on pink with no invented product imagery; below 720 px the pager hidden and the identity stacked, as measured; only the six measured hex values anywhere; no external media, no real names, no addresses other than .example, and no consent banner; and reduced-motion mode showing the settled screen immediately with no loading letters and no transitions.

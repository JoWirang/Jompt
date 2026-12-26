---
title: Understory Wall — A Room of Framed Works
sourceUrl: https://quezia.art/
siteType: Art, Culture & Media
author: agot
tags: gallery, framed-art, drag-and-drop, wall-layout, portfolio
---

# Understory Wall — A Room of Framed Works

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a provisional artist gallery page: a single quiet room whose white wall holds thirteen framed works that a visitor can rearrange by dragging, re-hang in three composition shapes, and open one at a time in a full-screen viewer. The artist and every work are fictional. The page belongs to Understory Wall, an invented studio name, and it openly says a new room is being prepared while the wall itself is fully usable. Build the header with its layout controls, the draggable salon wall, the museum labels, the viewer overlay, and the mobile single-column fallback. Every title, caption, handle, and label must be invented. Artwork is labelled placeholder blocks in varied proportions and muted tints; never hotlink or reproduce real artwork, photography, or copy.

## Goal

Recreate the measured layout, palette, typography, framing treatment, and motion system of the reference page as closely as a single static page allows, while keeping all content fictional. The feeling is a bright gallery wall before opening day: white room, near-black ink, hairline rules, a large serif room title, tiny mono labels with wide letter-spacing, silver frames with wide pale mats, soft shadows, and works that fade in one after another and glide to new positions whenever the composition changes. The wall fits one screen height on desktop, pieces never overlap after a drag ends, the chosen layout and the visitor arrangement persist in browser storage, and on phones the wall becomes a calm single column with labels always visible.

Capture caveat, stated honestly: this specification was assembled from raw HTML, CSS, and JavaScript dissection plus a headless Chromium CDP Animation-domain capture (domcontentloaded load, scroll, hover, and click interaction on the layout controls, plus a 390 by 844 mobile pass). No live browser observation was available to the author of this prompt, so states that never rendered in capture, including dormant stylesheet systems for a fuller version of the site, are labelled CSS-measured or JS-measured in section 8A and listed under What does not exist rather than claimed as present on this page.

## Rules

1. One page, no routing, no backend, no account system. The thirteen works are a local invented list with titles, years, mediums, and aspect ratios.
2. All copy is fictional English written for Understory Wall. The reference page mixes two languages in its notices; your build is English only, with the same meaning: a new room is being prepared, and visitors may drag the works.
3. Artwork is labelled placeholders only: flat tinted rectangles inside the frame and mat, each captioned in the label, never external image URLs and never generated pictures of real pieces.
4. Motion values are exact: use the durations, delays, staggers, and easings in section 8A. The single house easing is cubic-bezier(0.2, 0.7, 0.2, 1) unless a row states plain ease.
5. Desktop wall: absolutely positioned pieces inside a relative wall whose height is computed to fit the screen; pieces glide on left and top over 550ms whenever positions are applied. Dragging disables the transition so the piece follows the pointer exactly.
6. Persistence: store the chosen layout and the visitor arrangement in local storage, guarded with try and catch so private-mode failures never break the page. A returning visitor sees their own wall.
7. Accessibility: layout buttons are real buttons with aria-pressed, pieces are focusable and open the viewer with Enter or Space, the viewer closes with its close button, a backdrop click, or Escape, focus moves to the close button on open, and labels appear on focus as well as hover.
8. No prices, no currency symbols, no shop, no minting or collecting actions. Social links point to placeholder anchors with invented handles, and any email-style address uses a reserved example domain inside a sentence, for example writing to studio@understorywall.example, with punctuation after the address, never as the final token of a sentence.
9. Reduced motion: piece, frame, body, and label transitions are removed, the entrance stagger becomes instant, and layout changes snap instead of gliding.
10. The room never scrolls sideways. The wall clips horizontal overflow, and a stable scrollbar gutter prevents layout shift when the viewer opens.

## Replica Specification

## §1 Palette and type

Colour tokens, exact hex values measured from the stylesheet. Light room first:

- Wall background: #ffffff. Ink: #161514.
- Ink soft, for secondary text and labels: rgba(22, 21, 20, 0.52). Ink faint, for hints and inactive controls: rgba(22, 21, 20, 0.26).
- Hairline rule: rgba(22, 21, 20, 0.1). Mat board inside frames: #f7f5f0.
- Piece shadow: rgba(30, 24, 18, 0.22). Soft shadow: rgba(30, 24, 18, 0.08).
- Lamp dot accent, used by the dormant lights control: #f3c86a with a halo of rgba(243, 200, 106, 0.22).

Standard frame, the only frame this page hangs: brushed silver built from layered gradients. Base stops #c4c7ca, #eef0f2 at 30 percent, #b3b7bb at 55 percent, #e2e4e6 at 80 percent, #c9ccd0, with a repeating 90-degree hairline sheen of rgba(255, 255, 255, 0.14) every 3px, an inset 1px edge of rgba(70, 74, 80, 0.35), inset highlights, and a soft drop shadow of 0 10px 22px minus 16px in the piece shadow colour. Frame width is 7px and mat width is 22px for every piece on this page; the mat carries an inset hairline and the artwork an inset 1px edge of rgba(0, 0, 0, 0.06).

Dormant frame styles exist in the stylesheet for a fuller version and are CSS-measured only; do not hang them on this page, but their palettes are recorded here for completeness: thin black #151413 with edge #2c2a27; oak gradient #d9b98a, #c9a171, #dcc096; walnut gradient #5a3a24, #3d2516, #4c3020 with edge #24150c; gilt gradient #9c7a2e, #e7cd7a, #a8842f, #f1dc93, #8f6d24, #d4b25c; floating black #1b1a18 with edge #3a3733 and inner #0b0b0a; box frame #fbfaf7 to #eeebe4; aluminium #b9bcbf, #e6e8ea, #a7abaf, #d6d8db; acrylic translucent white; painted frame default #b54a35 with alternates #2f4a3a, #c9b27a, #3b4660, #8a6f9e.

Lights-off tokens, also dormant on this page because the provisional header has no lamp control, recorded as CSS-measured: wall #0c0c0b, ink #ece8e1, ink soft rgba(236, 232, 225, 0.5), ink faint rgba(236, 232, 225, 0.22), rule rgba(236, 232, 225, 0.08), mat #ebe7df, shadow rgba(0, 0, 0, 0.7), soft shadow rgba(0, 0, 0, 0.4). Body background and colour transition between schemes over 900ms with the house easing.

Typography, three roles. Display serif for the room title and viewer caption title: a light literary serif, ship "Instrument Serif" or Georgia as the free substitute, weight 400 only. Mono for labels, hints, controls, and captions: "DM Mono" at weights 300 and 400, or the system mono stack. Body sans for label titles and general text: "Manrope" at 400 and 500, or system sans. Exact sizes:

- Room title: clamp(34px, 4vw, 54px), line-height 1, weight 400, serif. Mobile capture at 390px wide confirmed 34px with no horizontal overflow.
- Provisional notice and hint text: mono 11px, letter-spacing 0.08em.
- Social links and layout controls: mono 11px, letter-spacing 0.08em; layout icons are 18px by 18px inline SVG glyphs.
- Museum label: mono 10.5px, line-height 1.55, letter-spacing 0.03em; label title inside it is sans 13px weight 500 in full ink.
- Viewer caption: mono 11.5px, line-height 1.7, letter-spacing 0.04em; its title line is serif 18px.
- Wall status line while works load: mono 12px, centred.
- Dormant sizes recorded for completeness: side name serif 27px, side links mono 12px, language buttons mono 10px, root labels mono 9px, year marks mono 8px.

Layout constants: page side gap 48px on desktop, 16px on phones; room top padding 40px, bottom padding 80px; header bottom margin 18px on this provisional page; piece gap on the wall starts at 48px and is computed from wall width, clamped between 36px and 72px before fit scaling, never below 22px after scaling.

## §2 Header

The room is a main element with 40px top padding, 48px side padding, 80px bottom padding, minimum height one viewport, horizontal overflow clipped. Its header is a flex row, baseline aligned in the base stylesheet and centre aligned on this provisional page, space-between, 24px gap, 18px bottom margin. Left: the room title as the single h1, serif, clamp(34px, 4vw, 54px), invented name "Understory Wall" or a similar fictional studio wordmark, weight 400, no decoration. Right: a right-aligned column with 7px gaps holding three rows. First row: the provisional notice in mono 11px letter-spacing 0.08em, soft ink, reading in invented English that a new room is being prepared. Second row: a flex row with 18px gap containing two social links and the layout control group. Social links are mono 11px, ink coloured, no underline, with a 1px bottom border in faint ink and 1px bottom padding; on hover the border darkens to full ink over 200ms plain ease, a transition declared in the page-level style block. Invent the handles, for example a photo-sharing handle and a short-post handle, each followed by an outward arrow glyph. Third row: a hint in faint mono 11px telling visitors they may drag the works; the hint hides on phones.

Layout control group: three buttons in a row, 14px gaps, each an 18px SVG glyph drawn from small squares or circles suggesting the composition: a diamond cluster of nine 2.6px squares, a circle arrangement of twelve dots, and a rows grid of twelve 3px squares. Buttons are mono 11px, faint ink, 2px top and 6px bottom padding, 1px transparent bottom border; hover raises colour to soft ink, and the pressed button is full ink with a full-ink bottom border. Colour and border-colour transition over 200ms plain ease; CDP captured six colour and four border-colour events at 200ms during layout clicks. Each button carries aria-pressed, an aria-label naming the shape (diamond, circle, rows), and a matching title attribute. Diamond is the default composition.

## §3 The wall

Below the header, the wall is a relative container, full width, minimum height 160px before pieces hang, whose height transitions over 500ms with the house easing whenever the computed height changes; CDP captured one such 500ms height event. While works load, a status line sits centred at 20 percent of viewport height in mono 12px soft ink showing an ellipsis; it disappears once pieces hang. Thirteen pieces hang on this page. Each piece is absolutely positioned, starts at opacity 0, and fades to opacity 1 over 800ms with the house easing when its entrance class lands; entrances are staggered by script at 60ms plus index times 70ms, so the last piece starts at 900ms and settles near 1700ms. CDP captured thirteen 800ms opacity events, one per piece. Position changes glide on left and top over 550ms with the house easing; CDP captured twenty-six left and twenty-six top events at 550ms across the initial hang and the layout clicks in capture. Pieces use integer pixel coordinates so a stored arrangement returns exactly on reload.

Piece anatomy: an outer element with grab cursor, touch-action none, and user-select none; inside it the silver frame with 7px padding; inside the frame the mat with 22px padding on this page (the base mat rule is 10px, the standardised frame overrides the effective mat through script sizing); inside the mat the artwork placeholder filling its box with cover fit, a neutral translucent backing of rgba(127, 127, 127, 0.12), and pointer-events none so drags belong to the piece. Frame shadow and transform transition over 300ms with the house easing, and frame filter over 900ms. Piece sizing keeps roughly equal area per work with a stable per-work variance: in diamond and circle compositions the scale factor ranges 0.78 to 1.30, in rows it tightens to 0.90 to 1.10 for a more even wall. Aspect ratios are clamped between 0.4 and 2.5. The whole composition is scaled to fit the available wall height, which is the viewport height minus the wall top offset and the room bottom padding, with a 160px floor.

Compositions: diamond arranges pieces in a centred diamond mass, circle arranges them in a ring-like cluster, rows arranges them in even horizontal rows. Switching composition recomputes every position and size; pieces glide to their new places over the 550ms left and top transitions, the wall height eases over 500ms, and the choice persists in storage. Clicking the already-active composition while the wall is still in its automatic arrangement does nothing.

## §4 Dragging and labels

Pointer interaction, JS-measured: pressing a piece records the start point; movement under 5px is treated as a click, not a drag. Once movement passes 5px the piece gains its dragging state: cursor grabbing, transitions removed so it tracks the pointer with no lag, z-index raised to 40, and the frame shadow deepens to 0 30px 50px minus 12px with a scale of 1.015, easing in over the frame 300ms shadow and transform transitions. The piece is clamped inside the wall bounds on both axes. On release, if the pointer travelled under 8px the viewer opens for that work; otherwise positions are re-applied, overlaps resolve to the nearest free space, coordinates round to integers, the arrangement persists, and the piece glides home over 550ms. Pointer cancel restores the applied positions the same way. Keyboard: a focused piece shows a 1px soft-ink outline offset 6px around its frame, and Enter or Space opens the viewer.

Museum label: absolutely positioned under each piece, 12px below the frame, minimum width 160px, maximum 240px, mono 10.5px soft ink, containing an invented title in sans 13px weight 500 full ink, then year, medium, and dimensions lines. At rest the label is opacity 0 and translated up 4px, pointer-events none. On piece hover or focus the label fades and settles to rest: opacity over 250ms plain ease, transform over 250ms with the house easing; CDP captured two opacity and two transform events at 250ms during hover in capture. While dragging, the label hides. Pieces near the right edge flip their label to right alignment so it never leaves the wall. Hovering or focusing a piece also raises its z-index to 30 so its label reads above neighbours.

## §5 Viewer

Clicking a piece, or pressing Enter or Space on it, opens a fixed full-screen viewer above everything, z-index 100, solid white background #ffffff so the wall never shows through, ink tokens reset to the light values even if a dark scheme were active, vertical scrolling allowed, content centred with grid place-items, padding 56px top, 24px sides, 32px bottom. The viewer fades in from opacity 0 over 350ms with the house easing, a keyframe named for fading in the reference; label this CSS-measured, since capture clicks landed on layout controls rather than opening a piece. Inside, a figure with 20px gap: the artwork placeholder at maximum 86vw wide, 1100px cap, maximum 74vh tall, with a deep soft shadow of 0 30px 60px minus 24px; below it a centred caption in mono 11.5px soft ink, line-height 1.7, with the invented title in serif 18px, then year, medium, dimensions, and optionally one quiet underlined link to an invented post. The close button sits absolute at top 22px, right 28px, mono 11px letter-spacing 0.08em, soft ink darkening on hover, labelled with a multiplication cross glyph and an accessible name meaning close. Opening moves focus to the close button. Closing happens by the close button, clicking the backdrop itself, or pressing Escape; closing hides the viewer instantly with no exit animation and clears its media. Only one work shows at a time; there are no previous or next arrows.

## §6 Loading behaviour

Works arrive asynchronously. The script waits up to 4000ms for aspect-ratio probing before hanging with fallback ratios, a JS-measured constant. Thirteen works are selected for this provisional page as a mix of recent and older pieces, deduplicated by title, with hidden items filtered out; your recreation simply ships thirteen invented works with varied ratios and applies the same entrance stagger. A resize listener debounces at 160ms, ignores changes under 4px in wall width and height, toggles the mobile column at the 760px breakpoint, and re-applies positions with the usual 550ms glide. Storage keys are namespaced strings for arrangement, layout, and lights; guard every read and write. If storage holds an arrangement matching the current wall size within 2px, restore it exactly instead of recomputing the composition.

## §8A Motion Table

Sources are labelled per row. CDP means the event was captured in the headless Chromium Animation domain during domcontentloaded load, scroll, hover, and layout-control clicks (80 animation events total, all genuine; no loader, spinner, skeleton, consent, or challenge artefacts were counted). CSS means measured in the stylesheet but not triggered in capture. JS means measured as literals in the scripts. There is no animation library; everything is hand-written CSS transitions, two CSS keyframes, and vanilla script. The free alternative for every row is therefore the same vanilla CSS and script, or the Web Animations API where a programmatic equivalent is preferred. The house easing is cubic-bezier(0.2, 0.7, 0.2, 1). Scroll behaviour is none throughout: nothing on this page is scroll-triggered, and the wall is designed to fit one screen.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Works finish loading, per piece | Piece entrance | opacity 0 to 1 | 800ms, delay 60ms plus index times 70ms stagger, last start 900ms | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition; free: WAAPI | instant, pieces visible immediately | CDP 13 events; stagger JS-measured |
| 2 | Initial hang and every layout switch | Piece position | left and top from old coordinates to new coordinates | 550ms each, delay 0 | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition; free: WAAPI | snap to new composition | CDP 26 left and 26 top events |
| 3 | Wall height recomputed | Wall container | height old to new | 500ms | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition | instant height | CDP 1 event |
| 4 | Layout button hover and press | Layout control colour and underline | faint ink to soft ink on hover; pressed state full ink with ink underline | 200ms | ease | none | Vanilla CSS transition | unchanged | CDP 6 colour and 4 border events |
| 5 | Social link hover | Link bottom border | faint ink border to full ink border | 200ms | ease | none | Vanilla CSS transition | unchanged | CSS-measured, page-level style |
| 6 | Piece hover or focus | Museum label | opacity 0, translateY minus 4px to opacity 1, translateY 0 | opacity 250ms, transform 250ms | opacity ease; transform cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition | label appears instantly | CDP 2 opacity and 2 transform events |
| 7 | Drag starts past 5px movement | Frame shadow and scale | resting shadow to 0 30px 50px minus 12px, scale 1 to 1.015 | 300ms shadow, 300ms transform, 900ms filter | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition | shadow changes instantly, no scale | CSS-measured; drag not exercised in capture |
| 8 | Dragging | Piece position | follows pointer with transitions removed, clamped to wall | 0ms, direct tracking | none | none | Vanilla pointer events with pointer capture | unchanged, direct tracking is already motion-free | JS-measured |
| 9 | Drag released after moving | Piece settle and overlap resolution | dropped position to nearest free integer coordinates | 550ms glide | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition | snap | JS-measured, same transition as row 2 |
| 10 | Piece click under 8px travel, Enter, or Space | Viewer overlay | opacity 0 to 1, keyframe fade | 350ms | cubic-bezier(0.2, 0.7, 0.2, 1) | viewer scrolls internally if needed | Vanilla CSS keyframes; free: WAAPI | viewer appears instantly | CSS-measured, untriggered in capture |
| 11 | Viewer close button, backdrop click, Escape | Viewer overlay | visible to hidden, media cleared | 0ms, no exit animation | none | none | Vanilla script | unchanged | JS-measured |
| 12 | Window resize | Wall re-hang | positions and height recomputed after debounce | 160ms debounce, then 550ms glide and 500ms height | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla script and CSS | snap after debounce | JS-measured |
| 13 | Aspect probing before hang | Loading status line | ellipsis shown until ratios resolve or timeout | up to 4000ms wait | none | none | Vanilla script timers | unchanged | JS-measured |
| 14 | Dormant: lights toggle in fuller site | Body, side panel, mat colours | light tokens to lights-off tokens | 900ms background and colour | cubic-bezier(0.2, 0.7, 0.2, 1) | none | Vanilla CSS transition | instant scheme swap | CSS-measured, control absent on this page |
| 15 | Dormant: scroll cue in fuller site | Seed-shaped down cue | translate 0 0 to 0 5px to 0 0, infinite bob; opacity fade when dismissed | 2600ms loop ease-in-out; opacity 400ms house easing | ease-in-out loop | cue dismisses on scroll in fuller site | Vanilla CSS keyframes | animation removed by the reduced-motion block | CSS-measured, element absent on this page |
| 16 | Dormant: roots diagram in fuller site | Branch labels, year marks, work thumbnails, tooltip | labels opacity 0 to 1 over 800ms; marks 600ms; thumbnails opacity and scale 0.6 to 1 over 600ms, hover scale 1.35; tooltip opacity 200ms; focus dimming 350ms | as listed per element | cubic-bezier(0.2, 0.7, 0.2, 1), tooltip plain ease | diagram sits below the wall in fuller site | Vanilla CSS transitions | transitions removed for listed elements | CSS-measured, section absent on this page |

Reduced-motion block, exact: under prefers-reduced-motion reduce, transitions are removed from pieces, frames, body, the dormant side panel, dormant root thumbnails, and dormant branch labels, and the dormant scroll-cue animation is removed. Your build must additionally make the entrance stagger and layout glides instant, which follows automatically once piece transitions are removed.

## Responsive

One breakpoint governs the page: 760px maximum width. Mobile capture at 390 by 844 confirmed the title at 34px and no horizontal overflow.

- Above 760px: room side padding 48px, wall pieces absolutely positioned and draggable, labels hidden until hover or focus, header notice column right-aligned, layout controls visible, hint visible.
- At or below 760px: side gap token becomes 16px, room top padding 28px, header stacks into a column aligned left with 14px gap, notice column aligns left, hint hides, layout controls remain available in the header row, and the wall switches to a single column: flex column, centred, 56px gaps, 12px top and 24px bottom padding, height automatic. Each piece becomes relative, full width up to the smaller of 440px and 72vh so a square work fits the screen, cursor pointer, touch-action automatic so the page scrolls naturally, and artwork fit switches from cover to contain on a transparent backing so nothing is cropped. Labels become static, always visible, left aligned, 14px below the frame, full width. Dragging is disabled in column mode; tapping a piece opens the viewer, with the same under-8px travel rule distinguishing tap from scroll.
- The viewer at any width caps artwork at 86vw and 74vh, caption centred below, close button fixed to the viewer corner.
- Dormant responsive rules for the fuller site, CSS-measured only: the side panel becomes a sticky top bar, its rehang control, layout group, and scroll cue hide, and root labels shrink to 8px. Do not build these; the provisional page has no side panel.

## What does not exist

- No side navigation, artist menu, language switcher, or lights toggle on this provisional page, although the shared stylesheet and scripts carry dormant systems for them. The header in section 2 is the whole chrome.
- No roots or family-tree diagram section below the wall on this page, despite its full dormant stylesheet; do not build it.
- No scroll cue, seed ornament, or second screen of content; the wall fits one screen on desktop.
- No shop, prices, currency amounts, editions, minting, collecting, or checkout of any kind.
- No video element in the served page markup; artwork placeholders are still blocks, and the viewer shows one still work at a time with no previous or next navigation. A code check of the served HTML found no video tags.
- No search, filtering, sorting menu, or pagination; thirteen works, three compositions, one viewer.
- No newsletter form, contact form, cookie banner, or footer. The page ends at the wall.
- No animation library, no smooth scrolling, no parallax, no scroll-triggered reveals.
- No real artist name, handle, artwork title, or bilingual notice text; everything is invented English.

## Build

Build as one static page: a main room element containing the header and wall, plus the hidden viewer overlay, with three small vanilla scripts or one combined script covering the works list, frame sizing, and wall behaviour. Frame treatment is pure CSS gradients per section 1 with 7px frame width and 22px mat for every piece. Composition maths: measure the wall, compute the gap clamped 36px to 72px from 4 percent of wall width, size pieces by aspect ratio with the variance ranges in section 3, scale the whole arrangement to fit the available height, resolve overlaps to nearest free positions, round to integer pixels, and persist arrangement and layout in guarded local storage. Diamond, circle, and rows are three placement strategies feeding the same apply-positions step so every change glides over 550ms. Dragging uses pointer events with pointer capture, the 5px drag threshold, the 8px click threshold, wall clamping, and overlap resolution on release. The viewer is a hidden overlay toggled by script with focus management and Escape handling. Entrance stagger is 60ms plus index times 70ms adding the visible class. Resize handling debounces 160ms and ignores sub-4px changes. Invent all thirteen works with titles, years, mediums, dimensions, and aspect ratios between 0.4 and 2.5, rendered as tinted placeholder blocks with the title repeated in the label. No external assets beyond the three font families, which may fall back to system stacks.

## Verify

1. Thirteen framed pieces hang inside the wall with silver 7px frames, 22px pale mats, soft shadows, and no overlaps at desktop size; the wall fits one screen height and the page never scrolls sideways.
2. Pieces fade in over 800ms with a 60ms plus index times 70ms stagger; the last piece settles near 1700ms after hanging begins.
3. Switching between diamond, circle, and rows glides every piece over 550ms cubic-bezier(0.2, 0.7, 0.2, 1), eases wall height over 500ms, updates aria-pressed, and persists across reload.
4. Dragging a piece past 5px lifts it with the deeper shadow and 1.015 scale, tracks the pointer with no lag, clamps inside the wall, and on release glides to the nearest free integer position; the arrangement survives reload.
5. A click travelling under 8px, or Enter or Space on a focused piece, opens the viewer with a 350ms fade, focus on the close button, artwork capped at 86vw and 74vh; close button, backdrop click, and Escape all close it instantly.
6. Labels appear on hover and focus over 250ms, hide while dragging, flip alignment near the right edge, and are always visible in the mobile column.
7. At 390px width the title measures 34px, the header stacks, the hint hides, pieces form a single column with 56px gaps and contain-fit artwork, and tapping opens the viewer while scrolling still works.
8. Layout and social link hovers transition over 200ms plain ease; the pressed layout button carries the ink underline.
9. With reduced motion enabled, pieces appear instantly, layout changes snap, labels toggle without fading, and the viewer opens without its fade.
10. No side panel, roots diagram, scroll cue, shop, prices, video, footer, or real names and titles exist anywhere in the build; every artwork is a labelled placeholder and all copy is invented English.

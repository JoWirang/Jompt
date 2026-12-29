---
title: Squishy Name Canvas — One-Screen Designer Portfolio
sourceUrl: https://joost.design
siteType: Portfolio
author: tole
tags: portfolio, interactive-type, one-screen, dark, playful
---

# Squishy Name Canvas — One-Screen Designer Portfolio

## Role

You are a front-end developer and interaction designer rebuilding a single-screen personal portfolio as a faithful, self-contained web page. The whole experience is one dark viewport that behaves like a design-tool canvas: a huge two-line name made of individually squishable letters, editor-style rulers along the top and left edges, a selection frame with resize handles, one small role line at the top, and three small contact links at the bottom. There is no scrolling content, no project grid, no about section, and no footer beyond those links.

## Goal

Recreate the feeling of opening someone's design file rather than a conventional portfolio. Within one second the visitor should understand three things: whose page this is, what they do, and that the giant name is a toy they can grab, stretch, and squash. Everything else stays quiet so the type interaction carries the page. The build must work at desktop and phone sizes, degrade gracefully with reduced motion, and remain fully usable by keyboard and screen reader even though the visual centrepiece is decorative letterforms.

## Rules

- One screen only. The page height equals the viewport height; there is no vertical scroll in the finished state.
- All names, roles, employers, and links are fictional. Use the fictional identity given in this specification everywhere.
- Contact links use `.example` addresses only, for example `hello@mirasolenne.example` and `https://profile.mirasolenne.example`.
- No cookie banner, consent dialog, newsletter popup, chat widget, or modal of any kind.
- No photographs or external images. The only visuals are type, rulers, ticks, handles, and flat colour.
- Colour values come only from the measured palette in §1. Do not introduce extra hues.
- Type is described by character, not by proprietary family name. Use a variable sans with a width axis for the giant name, a neutral grotesque for ruler numerals and the frame label, and a monospace for the role line and bottom links.
- Motion timings come only from the §8A table. Anything marked "not recorded" must be implemented with a sensible, subtle default and never presented as a measured fact.
- The giant letters are decorative for assistive technology; a real heading with the full name and role must exist for screen readers.
- Dragging must never trap the page: links stay clickable, text selection is suppressed only on the canvas, and touch scrolling gestures are not hijacked outside the letter hit areas.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours allowed:

- Canvas background: `#0d0d0d` — a near-black, very slightly warm dark grey that fills the entire viewport.
- Letter and primary text colour: `#ffffff` — pure white for the giant name, the role line, and the bottom links.
- Editor accent: `#0099ff` — a bright tool-blue used for the selection frame outline, its handle dots, the frame label, the ruler highlight band (at low opacity), and link hover.
- Muted neutral: `#777773` — a mid warm grey available for secondary marks; ruler numerals are white at roughly 42% opacity over the dark canvas, ruler strips are white at roughly 3% opacity, and the ruler hairline is white at roughly 7% opacity. These translucent whites sit on top of `#0d0d0d` and are the only other tones.

Type character:

- Giant name: a bold variable grotesque sans with a wide width-axis range, tight line-height of 1, baseline-aligned letters, no letter-spacing tricks. Letters visibly change width (and, where the chosen face supports it, weight) as they are squished, so a variable font with a `wdth` axis is required; fall back to horizontal scaling per letter if the axis is unavailable.
- Role line and bottom links: a clean monospace at 13px, line-height 1.3, all lowercase, white.
- Ruler numerals: a neutral grotesque at 10px, weight 500, tabular numerals, white at about 42% opacity.
- Frame label: the same neutral grotesque at 13px, weight 600, slight negative letter-spacing, in the editor accent blue.

## §2 Overall layout

The page is a single relatively positioned stage filling 100% of the width and the full dynamic viewport height, on the `#0d0d0d` background, with overflow visible inside the stage but no page scroll. Layers, back to front: background, the clipped giant word, the selection frame and its handles, the role line, the bottom link row, and finally the two rulers pinned to the top and left edges above everything else. The stage suppresses text selection and tap highlight, and uses a grab cursor over the letter hit areas. A visually hidden top-level heading carries the fictional name and role for assistive technology.

There is no header bar, logo, menu button, or navigation beyond the three bottom links. The composition is deliberately empty: dark space, one enormous name near the centre, tiny mono text at the top-centre and bottom-centre, and the thin ruler strips framing two edges like an open design document.

## §3 Rulers

Two editor rulers frame the canvas. The horizontal ruler runs across the full top edge, 20px tall; the vertical ruler runs down the full left edge, 20px wide. Both are strips of white at about 3% opacity with a 1px hairline of white at about 7% opacity along their inner edge. Tick marks and numerals appear every 100 units: 100, 200, 300, and so on up to 4000 along the top, and 100 to 3000 down the side, set in the 10px tabular grotesque at about 42% white. The numerals are decorative and hidden from assistive technology.

A translucent accent-blue band (the blue at roughly 9% opacity) can appear inside each ruler to mark the span currently occupied by the selected frame, sliding as the frame moves or resizes. Ruler tick labels fade in and out with a 100ms ease opacity transition as the band and frame change which ticks are emphasised. Below 600px viewport width both rulers are removed entirely, and the role line moves up to compensate (see Responsive).

## §4 Role line

Centred at the top of the stage, below the ruler, sits one line of 13px lowercase monospace white text: "junior visual designer at Northloop". The studio name is a link; the rest of the line is plain text. The line sits 44px from the top edge (plus any safe-area inset) when rulers are shown, and 24px from the top when they are hidden on small screens. It does not intercept pointer events except on the link itself, so dragging letters underneath it still works. The link has no underline and inherits the white colour; on hover it turns editor blue with a 150ms ease colour transition. It opens in a new tab with safe rel attributes, pointing at a fictional `.example` address.

## §5 The giant squishy name

The centrepiece is a fictional two-line name, "MIRA" over "SOLENNE", set enormous in white variable type, each letter an individual inline element aligned on a shared baseline, line-height 1, white-space preserved. The word block is clipped to the stage so letters can be dragged and stretched without spilling scrollbars into the page. The name is sized relative to the viewport so it dominates the screen on desktop and still fills the width on a phone; exact rendered size was not recorded, so scale it to occupy most of the stage width with comfortable dark margins.

Interaction is the point of the page:

- Hovering or moving across the letters locally squishes them: letters near the pointer narrow or widen along the variable width axis, with weight shifting inversely where supported, then relax back. The effect is continuous and pointer-following, not a one-shot animation; its exact easing and duration are not recorded.
- Pressing and dragging a letter grabs it: the cursor changes from grab to grabbing after a small movement threshold (a few pixels, so plain clicks do not jump), pointer capture is taken, and the letter or word follows the pointer with a springy, slightly lagging motion. Releasing lets it settle back toward its home position. Spring stiffness and damping values are not recorded.
- The whole word can be repositioned inside the stage, and the selection frame (§6) can be resized from its edges and corners, which stretches or compresses the letterforms to fit the new frame — narrower frame, narrower letters; wider frame, wider letters. Modifier keys may constrain or mirror the resize; exact modifier behaviour is not recorded.
- Double-clicking a rotation handle resets rotation, implying the frame can also be rotated from corner zones outside the resize handles. Rotation range and snap behaviour are not recorded.
- Arrow keys nudge the selected frame when it has keyboard focus, so the toy is not pointer-only. Nudge distance is not recorded; use a small step, larger with Shift.
- A couple of small fake collaborator cursors may drift around the canvas and occasionally "grab" a letter, giving the design-file illusion life even when the visitor is idle. Their travel timing is long and randomised; exact values are not recorded. Keep them subtle, small, and absent when reduced motion is preferred.

Letters start at opacity 0 in the raw markup and fade in once the stage is ready; the role line and bottom links likewise fade in, with 150ms ease opacity transitions observed on those text elements. There is no loader, progress bar, or intro gate — the fade is the whole entrance.

## §6 Selection frame and handles

Around the word sits an editor-style selection frame: a 1px solid editor-blue outline, initially hidden, shown when the word is hovered, grabbed, or keyboard-focused. Eight resize handles sit on the frame: four corners and four edge midpoints. Corner handles are 26px hit areas with a visible 9px blue dot, fully rounded, centred on the corner; edge handles are 22px-thick invisible strips along each side with the appropriate directional resize cursors (north-south on top and bottom edges, east-west on left and right, diagonal on corners). A small label reading "Frame" in 13px semibold editor blue sits just outside the frame's top-left, fading in with the frame. The frame, handles, and label never block the bottom links or role link, and the label itself is decorative.

## §7 Bottom link row

Centred at the bottom of the stage, 24px above the bottom edge plus any safe-area inset, is a horizontal row of three lowercase 13px monospace white links separated by 24px gaps: "profile", "email", and "social". Each link has 6px vertical and 2px horizontal padding for a comfortable tap target, no underline, and the same 150ms ease colour transition to editor blue on hover. "email" is a `mailto:` link to a fictional `.example` address; the other two open fictional `.example` pages in a new tab. The row container ignores pointer events except on the links themselves. Like the role line, the row fades in on load with a 150ms ease opacity transition. There are no icons, separators, copyright line, or back-to-top control.

## §8A Motion Table

Evidence priority: rendered capture first, then measured style values, then script literals. "Not recorded" means the behaviour exists or is implied by the structure but no trustworthy timing was observed; do not invent a number for it in code comments or documentation.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / stage ready | Role line and bottom link row | Opacity fade-in from 0 | 150ms | ease | Rendered capture, desktop |
| Page load / frame state change | Ruler tick labels | Opacity fade in/out | 100ms | ease | Rendered capture, desktop |
| Hover on / off | Role-line studio link and the three bottom links | Colour white to editor blue and back | 150ms | ease | Rendered capture, desktop and mobile; measured style |
| Pointer moves across letters | Individual giant letters | Width-axis squish near pointer, relaxing after | not recorded | not recorded | Structure and script behaviour |
| Drag a letter or the word | Letter / word block | Follows pointer with spring lag, settles on release | not recorded | not recorded | Structure and script behaviour |
| Drag frame edge or corner | Selection frame and letterforms | Frame resizes; letters stretch or compress to fit | not recorded | not recorded | Structure and script behaviour |
| Drag outside a corner | Selection frame | Rotation; double-click resets | not recorded | not recorded | Structure and script behaviour |
| Idle | Fake collaborator cursors | Drift around canvas, occasionally grab a letter | not recorded | not recorded | Script behaviour |
| Keyboard arrows with frame focused | Selection frame | Nudge position | not recorded | not recorded | Script behaviour |
| Scroll | — | No scroll-driven motion; page does not scroll | — | — | Rendered capture: page height equals viewport height |

No looping keyframe animation, marquee, parallax, or scroll-triggered reveal exists on this page. The only rendered transitions observed were the short opacity and colour fades above; all letter physics is continuous pointer-driven motion without recorded timings.

## Responsive

Three layout bands were measured in the stylesheet: wide at 1200px and above, medium from 810px to just under 1200px, and small below 810px, with an additional small-screen rule at 600px and below. The composition does not reflow into columns at any size — it is always the same single stage — so responsiveness is about scale and chrome:

- At 600px and below, both rulers are hidden entirely and the role line moves from 44px to 24px from the top edge.
- The giant name scales with the viewport so both lines stay inside the stage on a 390px-wide phone; letters remain individually squishable by touch drag, and coarse pointers get the same grab behaviour without hover squish.
- The bottom link row stays centred with its 24px gaps and safe-area-aware bottom offset; the three short labels fit comfortably at phone width.
- Rendered checks were made at 1440×900 and 390×844. Behaviour at intermediate widths, landscape phones, and very tall or very short viewports was not verified; keep the stage height tied to the dynamic viewport height and let the word scale down rather than clip the role line or links.

## What does not exist

- No project list, case studies, image gallery, or portfolio grid.
- No about, services, pricing, testimonial, or contact-form section.
- No header, logo, hamburger menu, or multi-page navigation.
- No photographs, illustrations, video, canvas artwork, or icon set.
- No cookie or consent banner, popup, newsletter form, or chat widget.
- No footer beyond the three bottom links; no copyright line.
- No scrollable content, scroll indicator, or back-to-top button.
- No light mode or theme toggle; the page is always near-black.
- No visible loading screen or intro gate.

## Build

Build one self-contained page: semantic HTML with a visually hidden heading, the stage, ruler strips generated from a tick list, the letter spans generated from the fictional name, the selection frame with eight handles and its label, the role line, and the bottom link row. Style with the §1 palette and type character only. Implement the interaction in vanilla script or a small framework component: pointer tracking for hover squish via the variable width axis (with per-letter horizontal scale as fallback), pointer capture for dragging with a movement threshold before grabbing, frame resize and rotation from handles, arrow-key nudging, ruler highlight bands following the frame, and optional idle collaborator cursors. Respect `prefers-reduced-motion` by disabling idle cursors and spring overshoot and making fades instant. Keep links reachable and visibly focusable, give the frame a focusable role with an accessible label describing the toy, and mark rulers, letters, handles, and cursors as decorative for assistive technology.

## Verify

- Page fills the viewport exactly at 1440×900 and 390×844 with no scrollbar and no clipped links.
- Background, letters, accent, and muted tones match §1; no other hues appear, including hover and focus states.
- Role line reads as the fictional role at the fictional studio, sits below the ruler on desktop, and moves up when rulers hide at 600px and below.
- Rulers show 100-step numerals on top and left edges on desktop and disappear on small screens; highlight bands track the frame.
- Hovering each of the four links turns it editor blue over about 150ms; email uses a `.example` mailto and external links use `.example` addresses in a new tab.
- Letters squish under the pointer, drag with grab/grabbing cursors, settle on release, and stretch when the frame is resized from edges and corners; double-clicking a rotation zone resets rotation.
- Keyboard focus reaches all links and the frame; arrow keys nudge the frame; screen reader announces the hidden heading and ignores the decorative letters and rulers.
- With reduced motion enabled, fades are instant, idle cursors are absent, and dragging still works without spring overshoot.
- No banner, popup, extra section, image, or scrollable content exists anywhere on the page.

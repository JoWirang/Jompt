---
title: Pellora Wonder in Motion
sourceUrl: https://www.kokuyo.com/en/special/curiosity-is-life/
siteType: Landing Page
author: tole
tags: immersive, anniversary, canvas, typography, interactive
---

# Pellora Wonder in Motion

## Role
You are a front-end developer building a single-screen immersive anniversary microsite for Pellora, a fictional maker of notebooks, desks, and shared workspaces. The experience is a playful, sound-optional, canvas-driven statement piece: huge stacked words, drifting colour-tip particles, and a hidden index of initiatives revealed from a bottom button. Build it as one self-contained page with no backend.

## Goal
Recreate the feeling of a full-viewport interactive poster. A visitor lands on a loading state, sees a short sound recommendation, then a giant three-line title whose letterforms are backed by animated colour fields. Small coloured units stream and settle around the type. A compact logo sits top-left, the title repeats smaller at top-right after entry, and a pill button at the bottom opens a menu of six initiative links. Everything happens without page scroll: the stage is exactly one viewport tall on desktop and mobile.

## Rules
- All brand names, people, products, places, prices, and copy in the build must be the fictional ones given here. Do not copy real-world branding or text.
- Media must be labelled placeholder boxes (for example, a grey box reading "Placeholder: studio desk photo") rather than real photography.
- Links and emails use `.example` addresses only, for example `https://pellora.example/about` and `hello@pellora.example`.
- Never add a cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- Colours come only from the measured palette in §1. Do not invent additional hex values; use opacity variations of those colours if a tint is needed.
- Type is described by character only. Use a clean humanist sans stack for UI text and a refined serif stack for the large display words; do not load proprietary fonts.
- Motion timings must follow §8A exactly where a duration is given. Where §8A says "not recorded", choose a tasteful value but do not claim it was measured.
- Respect `prefers-reduced-motion`: freeze particle drift, show the title immediately, and keep the menu fully usable.
- Sound is optional and off by default. A small toggle may enable gentle ambient tones generated in code; never autoplay audio.

# Replica Specification

## §1 Palette and type
Measured palette (use only these):
- Ink black `#000` — primary text, logo, menu labels.
- Paper white `#fff` — stage background and reversed text.
- Periwinkle `#adc3ff` — colour-tip units and title backing fields.
- Bright cyan `#00cdf9` — colour-tip units and hover accents.
- Fresh green `#01c580` — colour-tip units and the open-state button accent.
- Bubblegum pink `#fbace5` — colour-tip units and title backing fields.
- Coral red `#fa7479` — sparse colour-tip units and the close icon.

Type character: the display words use an elegant, high-contrast serif with tight letter-spacing, set very large (roughly 12–16vw on desktop) and stacked in three lines with overlapping colour fields behind individual words. UI labels, menu descriptions, and buttons use a neutral humanist sans at small sizes (12–16px), regular weight for descriptions and medium weight for link titles. A tiny monospace style is acceptable for the loading percentage and corner annotations. Headings are sentence case; the giant title words are title case.

Layout constants: stage is `100dvh`, overflow hidden, white background. Corner elements sit about 24px from the edges on desktop and 16px on mobile. The bottom initiative button is centred, pill-shaped, black text on white with a thin black outline, roughly 56px tall.

## §2 Loading and sound note
On first paint show a minimal loading state: the Pellora wordmark centred, a thin progress line beneath it, and a short line of small sans text: "For the full effect, turn your sound on." A speaker glyph sits beside the note. The loading state fades out once assets and the canvas are ready; the intro logo and the sound note fade in with the timings in §8A (600ms and 1000ms opacity transitions respectively). Do not block interaction longer than needed: if loading stalls, reveal the stage anyway after a few seconds. The sound note must never be a modal and must never require a click to dismiss.

## §3 Intro title stage
The hero is the title itself. Three stacked serif lines read "Wonder", "in", "Motion", left-aligned as a block slightly left of centre on desktop, each word backed by a soft rectangular colour field (periwinkle, pink, cyan) that slides in as a sheet. The middle word "in" is smaller and indented. Behind and around the type, a canvas layer renders dozens of small rounded colour-tip units — short capsule strokes in the palette colours — that stream in with staggered delays, drift slowly, and react subtly to pointer movement by parting around the cursor. A short tagline under the title reads: "A message from Pellora, celebrating ninety years of making tools for thinking." An "Open" affordance (small circular button with an arrow) invites entry; activating it (or pressing Enter) collapses the giant title toward the top-right corner, where it remains as a compact three-line lockup, and reveals the bottom initiative button.

## §4 Corner furniture
Top-left: the Pellora logo as black text with a small coloured dot, on a white backing field that animates like the title sheets. Top-right after entry: the compact title lockup ("Wonder / in / Motion" in small serif) that can be clicked to return to the giant title state. Bottom-left: a tiny monospace annotation, "Pellora — 90th year". Bottom-right: the sound toggle, a small circular outline button with a speaker icon and an on/off state. All corner furniture stays above the canvas and never overlaps the bottom button on narrow screens.

## §5 Initiatives menu
A centred pill button at the bottom reads "Pellora's many initiatives" with a small plus icon. Clicking it opens a full-stage overlay panel (white, slightly translucent) listing six initiative links in a two-column grid on desktop and one column on mobile. Each item has a small icon placeholder box, a medium-weight title, and a one-line description:
1. "About Pellora" — "Our workshops, people, and ninety-year story." → `https://pellora.example/about`
2. "Fields of work" — "Explore the areas we design for." → `https://pellora.example/fields`
3. "Sustainability" — "How we tread lighter on materials." → `https://pellora.example/sustainability`
4. "Stationery" — "Making learning playful and creation joyful." → `https://pellora.example/stationery`
5. "Furniture" — "Understanding behaviour to honour individuality." → `https://pellora.example/furniture`
6. "Space solutions" — "Raising satisfaction by improving workplaces." → `https://pellora.example/spaces`
Below the grid, two text links: "About our message" and "Return to top", plus a location line "Pellora studio, Bramblewick" and a contact email `hello@pellora.example`. A close button (×) sits top-right of the panel. Menu rows lift slightly and their icon boxes rotate a few degrees on hover. The panel must be keyboard accessible: focus moves into it on open, Escape closes it, and focus returns to the pill button.

## §6 Canvas colour-tip field
The signature visual is the particle field of colour-tip units: short rounded capsules, each a single palette colour, scattered across the stage with a gentle idle drift and slow rotation. On entry they animate in with staggered delays (0–1000ms in 50–150ms steps, 1000ms duration each — see §8A). Pointer movement repels nearby units smoothly; on touch devices, a tap sends a soft ripple through the field. Keep the count modest (roughly 60–120 units) for performance, scale with device pixel ratio capped at 2, and pause rendering when the tab is hidden. The canvas is decorative: `aria-hidden="true"`, and all information is available in text.

## §7 States and interactions summary
- Loading → intro: logo and sound note fade in; title sheets slide in; colour tips stream in staggered.
- Intro → entered: giant title shrinks to the top-right lockup; bottom pill button appears.
- Entered → menu open: overlay panel rises; pill button hides; close button appears.
- Menu open → entered: panel lowers; pill button returns.
- Any state: sound toggle flips ambient audio on/off; top-right lockup returns to the giant title.
Hover states: pill button fills black with white text; menu rows shift their icon; corner buttons gain a palette-coloured ring. Focus states must be visible with a 2px outline in bright cyan `#00cdf9` offset by 2px.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Unobserved behaviour is marked "not recorded" and no duration is invented for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Intro logo | Opacity fade in | 600ms | ease |
| Load | Sound note / remarks | Opacity fade in | 1000ms | ease |
| Load / entry | Title backing sheets | Slide-in sheet reveal | 1200ms | cubic-bezier(0.3, 0, 0.3, 1) |
| Load / entry | Colour-tip units | Stream/settle animation, staggered delays 0–1000ms | 1000ms each | linear (per-keyframe easing not recorded) |
| Entry | Compact title (top-right) | Show animation | 1000ms | not recorded |
| Return to intro | Compact title | Hide animation | 500ms | not recorded |
| Entry | Bottom pill button group | Show animation | 1000ms | not recorded |
| Menu open | Bottom pill button group | Hide animation | 500ms | not recorded |
| Hover | Menu icon / arrow | Transform shift | 225ms | cubic-bezier(0.1, 0, 1, 0.5) |
| Hover | Menu row icon box | Transform + rotate | 200ms transform, 800ms rotate | linear / cubic-bezier(0.5, 1.6, 0, 1) |
| Menu open (mobile) | Overlay panel | Springy open | 200ms | cubic-bezier(0.5, 3, 0, 1) |
| State change | Stage panels | Transform glide | 1102.5ms | cubic-bezier(0, 0.5, 0.5, 1) |
| State change | Generic transforms | Transform | 500ms / 800ms / 300ms / 100ms / 80ms variants | ease-in-out |
| State change | Fades | Opacity | 600ms; 300ms with 1000ms delay; 1000ms variants | not recorded |
| Idle | Colour-tip drift | Continuous slow drift | not recorded | not recorded |
| Pointer move | Colour-tip repulsion | Units part around cursor | not recorded | not recorded |
| Scroll | — | No page scroll; stage is one viewport | not recorded | not recorded |

## Responsive
Two viewports were captured and verified: desktop 1440×900 and mobile 390×844. In both, the stage fills exactly one viewport with no scrolling, the title sheets and colour-tip field animate in, and the bottom pill button is reachable. On mobile the giant title scales down proportionally, the menu grid becomes a single column, corner furniture tightens to 16px insets, and the overlay uses the springy 200ms open noted in §8A. Intermediate widths (tablets, small laptops) were not captured; interpolate fluidly with viewport-relative type and a grid breakpoint around 720px, and treat those sizes as not verified.

## What does not exist
- No page scroll, footer, or long-form article content.
- No cookie or consent banner, newsletter popup, or marketing overlay.
- No shopping cart, pricing table, checkout, or account system.
- No real photography; every image slot is a labelled placeholder box.
- No autoplay audio; sound starts only from the toggle.
- No external fonts, analytics, or third-party embeds.
- No second page is specified; all links are `.example` placeholders.

## Build
Build a single static page (one HTML file with embedded CSS and JavaScript is fine, or a small framework app if preferred). Structure: a full-viewport stage containing a decorative canvas, corner furniture, the intro title block, the compact lockup, the bottom pill button, and the menu overlay. Implement the colour-tip field on canvas with requestAnimationFrame, staggered entry using the §8A timings, pointer repulsion, and reduced-motion support. Implement title sheet reveals and state transitions with CSS animations/transitions matching §8A durations and easings. Keep all copy fictional as specified, palette restricted to §1, and links on `.example`. Ensure the page works with JavaScript disabled to the extent that the title, tagline, and menu links remain readable.

## Verify
- Stage is exactly one viewport tall at 1440×900 and 390×844 with no scrollbars.
- Loading note appears, then logo fades in over 600ms and the sound note over 1000ms.
- Title backing sheets slide in over 1200ms with the specified easing.
- Colour-tip units animate in over 1000ms each with staggered delays up to 1000ms.
- Entry collapses the title to the top-right lockup; the pill button shows over 1000ms.
- Menu opens with all six fictional initiatives, closes with Escape and the × button, and returns focus to the pill.
- Only the seven palette hex values appear in the stylesheet; no other hex colours.
- No cookie banner, no autoplay audio, no real brand names, no non-`.example` links or emails.
- Reduced-motion mode shows a static title and a fully usable menu.

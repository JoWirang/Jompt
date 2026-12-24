---
title: Velour Harbour — Immersive Artist Soundworld
sourceUrl: https://mola-zone.com/
siteType: Portfolio
author: tole
tags: immersive, webgl, music, artist, fullscreen
---

# Velour Harbour — Immersive Artist Soundworld

## Role

You are a senior creative developer and interaction designer building a single-screen, immersive artist microsite. You think in scenes rather than pages: a full-viewport rendered world, a thin layer of precise typographic chrome floating above it, and a small set of discoverable points of interest that open music, film, tour, and shop content without ever leaving the scene. You are comfortable with canvas/WebGL rendering, pointer-driven camera drift, layered overlays, and micro-typography. You keep the interface almost invisible until the visitor acts, and you never let decorative motion compete with legibility.

## Goal

Build a fictional immersive homepage for **Sable Renn**, an invented recording artist, and her invented album world **Velour Harbour**. The experience is one fixed, full-viewport scene — a moody, painterly harbour at dusk rendered behind everything — with:

- an entry/loading overlay with a percentage counter and framed artwork shapes;
- a slim top header with a wordmark, three text navigation items, a play control, and a fullscreen control;
- a bottom bar with a sound toggle (animated waveform), a "now playing" radio readout, language links, and legal links;
- roughly fifteen labelled points of interest scattered through the scene, each opening a content panel (tour dates, shop, a locked "vault" release, vinyl, films, playlist, live session);
- a menu overlay for smaller screens;
- a portrait-orientation advisory on short landscape screens.

All names, titles, dates, prices, and copy in this specification are fictional placeholders. Replace every visual asset with a clearly labelled placeholder box (for example `[Placeholder: dusk harbour scene, wide]`) — do not fetch or embed real photography, artwork, logos, or video. The result should feel like a playable album cover: quiet, dark, cinematic, and navigable by curiosity rather than by scrolling. There is no document scroll; the page height equals the viewport height.

## Rules

- Fictional content only. The artist, album, songs, films, venues, products, and prices named here are invented; keep them invented. Do not substitute any real artist, label, release, or retailer.
- Media are labelled placeholder boxes with descriptive alt text and fixed aspect ratios. No external images, no stock URLs, no embedded third-party video players.
- Links and emails use the `.example` suffix only, for example `https://tickets.velour-harbour.example/` and `hello@velour-harbour.example`. Never link to a real store, streaming service, or social profile; social entries are text labels with placeholder icons.
- No cookie banner, consent dialog, newsletter popup, or marketing modal of any kind. Do not replicate any such element.
- No page scroll. The scene, header, and footer are fixed to the viewport; overflow content lives inside panels that scroll internally.
- Sound never autoplays with audio. The sound toggle starts in an off/muted visual state and only animates its waveform as a visual affordance; any actual audio is out of scope and must be represented by a placeholder note.
- Motion timings must come from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful value but do not present it as measured; keep it consistent with the easing family defined in §1.
- Type is described by character only — a neutral grotesque sans-serif. Do not name or load any proprietary typeface.
- Colour hex values are limited to the measured set in §1 (at most seven). Everything else is described in words.
- The interface must remain fully usable with keyboard alone: every point of interest, nav item, and control is focusable, panels trap focus while open, and `Esc` closes the topmost panel.
- Respect `prefers-reduced-motion`: disable camera drift, waveform looping, and panel slide transforms; keep opacity fades short.

# Replica Specification

## §1 Palette and type

### Palette (measured values only)

The scene is near-black with warm off-white interface text; light panels invert to sand-white with near-black text. Measured hex values, the complete allowed set:

- `#000` — scene background and deepest shadow areas; also light-theme button text.
- `#fff` — primary interface text on dark, hairlines at full strength.
- `#741810` — deep oxblood red accent, used sparingly (a wax-seal-like marker, active point-of-interest dot, error/locked state).
- `#c7d8eb` — pale ice blue, used for cold highlights in the scene placeholders and the focus ring on dark.
- `#7b7a79` — mid warm grey for borders on dark panels and disabled states.
- `#ccc` — light grey for secondary text on dark and placeholder box borders.

Supporting tones described in words (measured as RGB triplets in the source styles, rendered here descriptively): a near-black ink slightly softer than pure black for panel text; a sand-white (warm, faintly cream) for light panel backgrounds and light button fills; white and black at 25/40/50/60/70/80/90 percent opacity for layered text hierarchy, scrims, and hairlines. A 50-percent black scrim sits behind open panels; a 50-percent white wash is used for hover fills on dark ghost buttons.

Theme behaviour: the page runs in a dark theme by default. Content panels may run in a light theme (sand-white background, ink text) — the inversion is total: primary and secondary swap, including the opacity ramps. Buttons follow their container's theme.

### Type

One grotesque sans-serif family throughout, three weights (regular, medium, bold). Character: neutral, slightly condensed grotesque with flat terminals; no serifs anywhere, no display face — hierarchy comes from size, case, and letterspacing, not from a second family.

Measured scale:

- Micro heading / eyebrow: 11px bold, uppercase, letterspacing about 0.44px, line-height 15px; at viewports 768px and wider it steps to 12px with letterspacing about 0.66px.
- Body: 13px medium, line-height 15px. This is also the root size.
- Small body: 12px regular, line-height 14px, no letterspacing; a caps variant at 11px uppercase, line-height 15px.
- Input text: 13px medium, line-height 16px.
- Primary link: 16px, uppercase, letterspacing about 0.96px, line-height 1. Hover drops opacity to 0.8.
- Secondary link: 11px, uppercase, letterspacing about 0.44px; hover opacity 0.8.
- Panel headings may use a medium fluid size around 18–19px; the large wordmark and scene title are artwork (placeholder), not live text.

Numerals in the counter and radio readout are tabular where the family allows. Uppercase is applied with `text-transform`, never typed in caps in the markup, so screen readers and translation stay sane. Text selection is disabled on the scene chrome (it is a game-like surface) but enabled inside content panels.

### Easing family

Four named curves govern almost everything:

- In-out simple: `cubic-bezier(.4, 0, .2, 1)`.
- In-out quart: `cubic-bezier(.77, 0, .175, 1)`.
- Out simple: `cubic-bezier(.165, .84, .44, 1)`.
- In simple: `cubic-bezier(.895, .03, .685, .22)`.
- A fifth, sharper out curve `cubic-bezier(.16, 1, .3, 1)` is the workhorse for panel and modal entrances, and `cubic-bezier(.87, 0, .13, 1)` handles longer opacity crossfades.

## §2 Entry overlay and loader

On first load the visitor sees a full-viewport entry overlay above a black background:

- Four framed artwork shapes anchor the composition — one toward each edge (top, bottom, left, right) — each a labelled placeholder box with a soft, irregular silhouette. Behind them, one of several dusk-harbour background placeholders crossfades in.
- Centre stage: a circular emblem placeholder with a thin ring, the album wordmark placeholder beneath it, and a percentage counter (`0%` rising to `100%`) in small caps type.
- A single call to action appears once loading completes: a pill button labelled "Enter the harbour". Before completion it shows a loading state with a small rotating indicator and the label "Loading"; the button text performs a hover roll (see §8A).
- Clicking enter (or pressing Enter/Space while focused) dismisses the overlay: the loader fades out, the centre shape performs a short scale/settle, the footer and sound control fade in, and the scene becomes interactive. The whole overlay is removed from the accessibility tree after dismissal.

The counter is honest within the fiction: it reflects asset-placeholder readiness in steps, never a fake stall at 99%. If the visitor has reduced motion enabled, the overlay simply fades.

## §3 Scene and points of interest

The scene layer is a fixed, full-viewport canvas (WebGL or 2D canvas; a layered placeholder composition is acceptable if WebGL is unavailable, provided the chrome and interactions are identical). Composition:

- A wide dusk harbour placeholder: low sun, masts and cranes as silhouettes, water reflections, a lighthouse beam, distant hills. Slight parallax between at least three depth layers (sky, midground structures, foreground water/railings) in response to pointer position; on touch devices, gentle idle drift instead. Camera drift timing is not recorded — keep it slow, heavily damped, and stop it entirely under reduced motion.
- Approximately fifteen points of interest are positioned in scene space (percent-based coordinates so they track the composition at any aspect ratio). Each point is a small diamond/dot marker with a micro-caps label that appears on hover/focus; a thin focus icon (crosshair-like placeholder) marks the currently centred point. One point may pulse with the oxblood accent to suggest the newest content.
- Points of interest (fictional labels): "Harbour Tour 2026", "The Shop", "The Vault — Locked EP", "Velour Harbour on Vinyl", "Film: The Glass Cave", "Film: Salt Desert", "Film: Red Forest", "Film: Siren Ocean", "Film: Museum of Tides", "Live Session: Lantern Room", "Making Of: The Shoot", "The Playlist", "The Symbol — Audio Note", "Enter the Shop", "Join the Harbour List".
- Activating a point opens its panel (§6) and dims the scene with the 50-percent black scrim. The active marker stays visible above the scrim so the visitor keeps spatial context.

Hovering a marker brightens its label from 60-percent to full white and nudges the label a few pixels; the exact hover timing follows the generic 200ms ease transition in §8A.

## §4 Header

Fixed to the top, full width, height 80px on small screens and 132px at 1024px and wider. Contents, left to right:

- Play control: a ghost pill button with a play-triangle placeholder icon and the label "Play". Activating it toggles a fictional "game mode" hint state (a tutorial strip, §7) rather than navigating.
- Wordmark: centred or left-of-centre placeholder logo for Sable Renn, height roughly 28–40px, linking back to the scene home state (closes panels).
- Primary navigation (desktop): three uppercase text items — "Tour 2026", "Shop", "The Vault" — at primary-link size, spaced generously, hover opacity 0.8. Each opens the corresponding panel.
- Fullscreen control: an icon-only ghost button at the far right (expand-arrows placeholder), toggling document fullscreen where permitted; it must fail silently where the API is unavailable.
- On small screens the nav collapses to a single "Menu" ghost button at the top right, opening the menu overlay (§7).

Header text is white on the scene; no background bar, no blur — legibility comes from a subtle top gradient scrim in the scene placeholder itself. A hairline may appear under the header only while a panel is open.

## §5 Footer, sound, and radio readout

Fixed to the bottom, full width, small caps type throughout:

- Left: sound toggle — a ghost button containing a five-bar waveform (inline SVG paths) and the label "Sound". The bars animate in a staggered loop while sound is visually "on" (see §8A for the measured 1000ms loop and per-bar delays); toggling off freezes the bars at rest height and dims the label to 50-percent white. The waveform container expands its max-width when the control mounts.
- Centre-left: radio readout — "Now Playing" eyebrow, a track title placeholder ("Lantern Room — Live"), and an on/off state with a percentage-like level readout (`ON · 0%` at rest in the fiction; update the level while "playing"). This is a visual fiction only; no audio is fetched.
- Right: social text links ("Instagram", "TikTok", "YouTube" as labels with placeholder icons, pointing to `.example` URLs), language switch "EN / FR" (switching swaps a small set of chrome strings between English and French placeholder copy), and legal links "Legal notice" and "Privacy" opening simple text panels.
- Copyright line: "Sable Renn © 2026 — All rights reserved", in 50-percent white.

The footer fades in as a whole when the entry overlay dismisses (measured 1000ms opacity, §8A).

## §6 Content panels

Panels are the only place long content lives. Shared behaviour:

- A panel slides/fades in over the dimmed scene, anchored centre on desktop (max-width roughly 560–720px depending on type) and full-height sheet on mobile. Internal scroll only; the scene behind never scrolls.
- Panel header: eyebrow (category), title at panel-heading size, a thin rule with a small arrow/line motif, and a close button (× placeholder icon) at the top right. Close returns focus to the invoking marker or nav item.
- Light panels use the sand-white theme; media panels may stay dark. Buttons inside follow the panel theme: filled pill (primary) and ghost pill (secondary), both with the text-roll hover.
- Entrance choreography: panel container fades/scales, then its primary button rises with a delayed entrance (measured values in §8A).

Panel types to build (all fictional):

1. **Tour panel** — list of six invented dates (city, venue, date, "Tickets" button to a `.example` URL, one date marked "Sold out" in oxblood). Rows separated by hairlines; hover raises row background to a 5-percent wash.
2. **Shop panel** — grid of four product placeholders (hoodie, cap, poster, tote) with invented names and prices in euros, each with an "Add" ghost button that shows a brief "Added" state. No cart, no checkout.
3. **Vault panel** — locked-release teaser: cover placeholder, countdown-like readout, a code input (13px input type) with an "Unlock" button; any code shows a polite fictional "Not yet — the vault opens with the spring tide" message. Never validate against anything real.
4. **Vinyl panel** — large square artwork placeholder, tracklist of eight invented songs with durations, format notes, price, and a pre-order button (`.example`).
5. **Film panels** — 16:9 placeholder player area with a play button; pressing play swaps in a labelled placeholder frame sequence note ("Placeholder: film would play here") — no external video. Title, runtime, and a one-line synopsis beneath.
6. **Playlist panel** — twelve invented track rows with durations and a "Save the playlist" button (`.example`).
7. **Join panel** — email input and submit button for the fictional harbour list; validate format locally, show a success message in-panel, send nothing anywhere. Label the form clearly as a demonstration with a `.example` action.
8. **Legal/privacy panels** — short fictional legal text in small body type.

## §7 Menu overlay, tutorial strip, and orientation advisory

- **Menu overlay** (small screens, also available via keyboard): full-viewport dark overlay listing every destination as large uppercase links (primary-link size or larger), staggered text entrances, close button top right, social and language rows at the bottom. Opening it from the "Menu" button is the primary mobile navigation path.
- **Tutorial strip**: a dismissible hint bar above the footer — "Drag to look around · Tap a diamond to open" on touch, "Move to look around · Click a diamond to open" on pointer devices — with a small scroll/drag icon. It auto-dismisses after the first point of interest is opened. Its fade-out is measured (long delayed fade, §8A).
- **Orientation advisory**: on landscape screens up to 900px wide, show a centred advisory — rotate-device placeholder icon, "Please rotate your device", "This harbour is best viewed in portrait" — above a dark scrim. It is advisory only: a "Continue anyway" ghost button dismisses it for the session. Never block content permanently.
- **Game-mode hint state**: pressing header "Play" toggles a minimal HUD fiction — a small diamond icon, a score-like readout, and tutorial text — demonstrating the playful layer without implementing a real game. Pressing again exits. Keep it clearly labelled as a placeholder state.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the motion exists (or is specified) but no trustworthy duration was observed — do not invent a measured value for it. Loader/spinner artefacts are excluded from the genuine counts and listed separately at the end.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Entry overlay dismissed | Centre shape | Short scale/settle (web animation, fill both) | 300ms, delay 500ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture, both viewports |
| 2 | Entry overlay dismissed | Sound waveform container | max-width expansion on mount | 500ms, delay 500ms | ease | Rendered capture, both viewports |
| 3 | Sound on / mounted | Five waveform bars (SVG paths) | Looping height/opacity pulse, staggered per bar | 1000ms loop, delays 269ms / 272ms / 606ms / 779ms / 784ms | linear overall, ease per keyframe | Rendered capture, both viewports |
| 4 | Entry overlay dismissed | Footer | Opacity fade-in | 1000ms | ease | Rendered capture, both viewports |
| 5 | Hover | Primary/secondary links | Opacity to 0.8 | not recorded (use 200ms) | ease (generic transition below) | Stylesheet hover rule; duration from generic rule |
| 6 | Hover / state change | Ghost buttons, markers, rows | All-property transition | 350ms | ease-in-out | Measured stylesheet (most frequent transition) |
| 7 | Panel / overlay crossfade | Overlay layers | Opacity | 500ms | cubic-bezier(.87, 0, .13, 1) | Measured stylesheet |
| 8 | Micro-interactions | Small controls | All-property transition | 200ms | ease | Measured stylesheet |
| 9 | Fade in/out | Generic fade containers | Opacity | 300ms | ease | Measured stylesheet |
| 10 | View enter/leave | Fade view | Opacity, variable duration defaulting to 1000ms | 1000ms default | ease default | Measured stylesheet |
| 11 | View enter/leave | Fade-scale view | Opacity + scale from 0.7 to 1 | 1000ms default | ease-in-out default | Measured stylesheet |
| 12 | View enter/leave | Slide-up view | Opacity + translateY from 10px to 0 | 1000ms default | ease-in-out default | Measured stylesheet |
| 13 | Panel enter/leave | Slide panel | translateX from calc(100% + 24px) to 0 | 1000ms default | ease default | Measured stylesheet |
| 14 | Hover | Button label | Text roll (duplicate label rises through) | 500ms | ease | Measured stylesheet keyframes |
| 15 | Mount | Button label | Text entrance, backwards fill | 500ms | ease | Measured stylesheet keyframes |
| 16 | Panel open | Primary button in panel | Rise/fade entrance, forwards fill | 1000ms, delay 500ms | cubic-bezier(.33, 1, .68, 1) | Measured stylesheet keyframes |
| 17 | Modal open | Modal button | Rise/fade entrance, forwards fill | 800ms, delay 200ms | cubic-bezier(.16, 1, .3, 1) | Measured stylesheet keyframes |
| 18 | Panel content reveal | Panel blocks | Opacity/transform entrances | 350–800ms, delays 50–350ms | cubic-bezier(.16, 1, .3, 1) / ease-in-out | Measured stylesheet |
| 19 | Tutorial strip | Hint bar | Delayed fade-out, forwards fill | 2000ms, delay 10000ms | linear (opacity keyframes) | Measured stylesheet keyframes |
| 20 | Scene idle / pointer | Camera and parallax layers | Damped drift toward pointer | not recorded | not recorded | Script contains interpolation helpers; no trustworthy duration literal |
| 21 | Point-of-interest pulse | Accent marker | Gentle scale/opacity pulse | not recorded | not recorded | Specified behaviour; no measured value |
| 22 | Menu open | Menu links | Staggered text entrance | not recorded (reuse row 15 per link with small stagger) | ease | Specified; per-link stagger not measured |

Excluded artefacts (observed but not genuine interface motion, do not count or replicate as features): a 60000ms linear reverse rotation on the loader centre ring; a 1000ms opacity fade of the loader overlay itself; a 1000ms opacity transition on the percentage counter; a 1000ms linear spinner rotation inside loading buttons. The entry overlay in §2 may fade, but its spinner/ring timings are loader artefacts, not design motion.

Genuine rendered motion was present in both desktop and mobile captures (waveform loop, footer fade, waveform expansion, centre-shape settle), so the scene chrome motion above is evidence-backed; scene camera motion remains honestly "not recorded".

## Responsive

Breakpoints measured in the stylesheet: 768/769px (type step-up and layout shifts), 1024/1025px (header height 80px → 132px, desktop nav), max-width 1023px and 767px (compact rules), hover-capable devices via `(hover: hover)`, landscape up to 900px (orientation advisory), and very small screens up to 414px.

- **Desktop (1440×900 reference):** full header nav, centred panels, hover labels on markers, footer in one row. Page height equals viewport height; no scroll.
- **Mobile (390×844 reference):** header collapses to wordmark + "Menu" button; footer wraps to two rows (sound + radio, then social/language/legal); panels become full-height sheets sliding from the right (row 13) or bottom; marker labels show on tap/focus rather than hover; tutorial copy switches to touch wording. The mobile capture rendered the same genuine motion set as desktop, including the waveform loop and footer fade.
- **Landscape phones:** orientation advisory (§7) with a dismiss option; scene remains usable behind it.
- **Limits, stated honestly:** intermediate widths between the two reference viewports were not individually rendered; rely on the breakpoint rules above and percent-based marker positioning. Marker positions must be re-checked at extreme aspect ratios (ultrawide and tall) so labels never clip; clamp label position inside the viewport. Panel max-widths are specified ranges, not measured pixel values.

## What does not exist

- No scrolling homepage, hero section, feature grid, testimonial, pricing table, FAQ, or blog index. The scene is the homepage.
- No real audio playback, streaming embeds, or video players — placeholders only.
- No cart, checkout, account, login, or search.
- No cookie/consent banner, newsletter popup, chat widget, or marketing modal.
- No light-mode page theme toggle; light styling exists only inside designated panels.
- No footer sitemap; the footer is the slim chrome in §5 only.
- No second page is specified. Every destination is a panel over the scene; do not invent routes beyond panel states (hash or query state for deep-linking a panel is acceptable).

## Build

Single-page build, framework-agnostic (a component framework with view transitions matching rows 10–13 is a natural fit, but vanilla is acceptable):

1. **Scene layer:** fixed canvas with layered placeholder composition and percent-positioned marker buttons absolutely positioned above it. Pointer parallax with damped interpolation; idle drift on touch; disabled under reduced motion.
2. **Chrome:** header, footer, tutorial strip, orientation advisory as fixed layers with explicit z-order: scene < markers < scrim < panels < menu overlay < entry overlay < orientation advisory.
3. **Panels:** one reusable panel shell (header, close, scroll region, theme variant) with the eight content types in §6. Focus trap, `Esc` to close, focus return, `aria-modal` semantics.
4. **Entry flow:** loader overlay with counter driven by placeholder readiness, enter button enabling at 100%, dismissal choreography per §8A rows 1–4.
5. **State:** sound on/off (visual only), radio readout, language EN/FR string swap for chrome, menu open/closed, active panel, game-mode hint toggle, orientation advisory dismissed flag (session only).
6. **Styling:** CSS custom properties for the palette ramps (primary/secondary with 25–100 percent steps, swapped by theme class), the four easing curves, header height (80px / 132px), and the type scale in §1. No proprietary fonts; system grotesque stack.
7. **Placeholders:** every image/video/logo is a labelled box with aspect-ratio preserved and descriptive text, styled with the grey border and a subtle diagonal pattern so the layout reads correctly without assets.

Keep the bundle honest: no analytics, no third-party embeds, no external requests beyond the page itself.

## Verify

- Load at 1440×900 and 390×844: entry overlay shows counter and framed shapes; enter button enables at 100%; dismissal fades footer in over about one second and starts the staggered waveform loop.
- Confirm no document scrollbar at either size and that panels scroll internally only.
- Open every point of interest and every nav item; each panel opens with the scrim, traps focus, closes with `Esc` and the close button, and returns focus to its invoker.
- Toggle sound: waveform bars loop with visible stagger when on, rest when off; no audio is requested or played.
- Resize through 414px, 767/768px, 1023/1024px: header height, nav collapse, and type step-up switch at the specified breakpoints; landscape at or under 900px wide shows the dismissible orientation advisory.
- Keyboard-only pass: tab order reaches play, nav/menu, markers, footer controls in a logical sequence; focus ring (pale ice blue on dark) is always visible.
- Reduced-motion pass: no camera drift, no waveform loop, panels fade without sliding.
- Content audit: every name, price, and date is fictional; every link/email ends in `.example`; every media slot is a labelled placeholder; no consent or marketing overlay exists anywhere.
- Motion audit against §8A: measured rows match their durations/easings; "not recorded" rows are present but not claimed as measured; loader spinner artefacts are not presented as features.

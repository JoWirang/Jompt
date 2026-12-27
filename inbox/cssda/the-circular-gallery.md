---
title: Rotunda of Painted Rooms — A Circular Gallery You Walk by Scrolling
sourceUrl: https://frantz-lamothe.com/
siteType: Art, Culture & Media
author: agot
tags: circular gallery, webgl room, painter portfolio, lightbox, list fallback
---

# Rotunda of Painted Rooms — A Circular Gallery You Walk by Scrolling

## Role

You are a senior front-end engineer and interaction designer rebuilding, from measured evidence, a painter's homepage whose centrepiece is a circular virtual gallery room. The room is a full-viewport WebGL scene: paintings hang around a round wall, the visitor walks the room by scrolling, swiping, or dragging, and clicking a painting opens a two-column work panel. When WebGL is unavailable, software-rendered, or reduced motion is requested, the same page falls back to a calm editorial list of the same works — that fallback is a first-class state, not an error page, and it is the state most of the measured evidence below was captured in.

## Goal

Build one self-contained homepage for a fictional painter, "Mara Vellin", that reproduces the structure, palette, typography, spacing rhythm, and motion of the reference: sticky translucent header, circular room stage with hint, map, and tool controls, list-view grid of 23 works in three series, a lightbox work panel with previous/next navigation and an enquiry action, a private-enquiry dialog, and a dark footer. Every timing in §8A must be implemented with the exact millisecond values and easings given there, labelled by evidence source (CDP rendered first, then CSS measured, then JS literal). All names, painting titles, and copy are fictional; all artwork is placeholder media generated in code.

## Rules

- Fictional everything: the artist name, work titles, series names, email address, and social handle in this prompt are invented. Never use any real person's name, real painting title, real domain, or real logo anywhere in the build.
- No prices and no currency symbols or currency codes anywhere. Works are "sold on request"; availability is shown only as Sold / Reserved / Available states.
- No external image URLs and no hotlinked media. Every painting is a placeholder panel generated in code (CSS gradients, inline SVG, or canvas texture) with a descriptive `alt` text. There is no video on this page; do not add one.
- The circular room must be real: a WebGL canvas (Three.js or raw WebGL) with paintings placed around a cylinder wall, scroll/swipe/drag to rotate the viewpoint, click a painting to open its panel. A flat carousel renamed "room" does not satisfy the brief.
- The list fallback must render the identical 23 works with identical titles and states when WebGL fails, when only software rendering is available, when the visitor prefers reduced motion, or when the visitor explicitly chooses List view.
- Respect `prefers-reduced-motion: reduce` everywhere: no room rotation animation, no entrance darkening, no view transitions, instant state changes (details per row in §8A).
- Keyboard access is mandatory: every work is a real `<button>`, the lightbox is a modal dialog with focus trap, Escape closes it, arrow keys move between works, and focus returns to the tile that opened it.
- Keep the page a single document with in-page dialogs; navigation items other than the gallery are placeholder links (`#work`, `#shop`, `#artist`, `#projects`, `#contact`) that do not leave the page.

# Replica Specification

## §1 Palette and type

Measured palette (CSS custom properties and computed styles):

- Paper background: `#f7f7f4` (rendered body background); secondary paper `#f9f9f7`.
- Ink: `#18181b` (body text, footer background, wordmark).
- Muted text: `#71717a`; faint text: `#6b6b74`.
- Hairline border: `rgba(24,24,27,.1)`; solid border `#e4e4e7`; secondary surface `#f4f4f5`.
- Gallery wall neutrals: `#e9e8e3`, `#efeee9`, `#ecebe8`, `#f6f5f1` (warm off-whites used for the room, panels, and map).
- Deep neutrals: `#141412`, `#34322e`, `#3f3f46`, `#55555c`, `#060607` (room darkness, captions, secondary text on warm surfaces).
- Accent red, used sparingly for the sold marker and error text only: `#d92d20`, darker variant `#b3261e`.
- Pure white `#ffffff` for the square thumbnail plates in list view; pure black `#000000` only inside artwork placeholders and the room's darkest shading.
- Header surface: `rgba(249,249,247,.85)` with an 8px backdrop blur and a 1px hairline bottom border.
- Footer text: `rgba(249,249,247,.6)`, footer links `rgba(249,249,247,.85)` rising to `#f9f9f7` on hover.

Typography (single family, measured):

- Family: `"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` for display and body alike; there is no serif and no script face anywhere.
- H1: weight 500, `clamp(2.5rem, 6.4vw, 5.5rem)` in the type scale; rendered 88px / line-height 88px / letter-spacing -3.08px at 1920px viewport in list view, 40px at 390px mobile width. A tighter page-head variant uses `clamp(2rem, 7vw, 3rem)`, line-height 1.02, letter-spacing -0.01em.
- H2: `clamp(1.5rem, 2.4vw, 2rem)`, weight 500, rendered 32px / 35.84px / -0.8px tracking at desktop.
- H3: `clamp(1.25rem, 1.7vw, 1.5rem)`; H4: 1rem.
- Lead paragraph: `clamp(1.375rem, 2.6vw, 2.125rem)`.
- Work title: 1.125rem. Body: 1rem. Small body: .9375rem. Small text: .8125rem. Eyebrow/label: .6875rem, uppercase, letter-spaced.
- Layout tokens: container max-width 1536px, side padding 24px, corner radius 2px (nearly square corners everywhere), section padding `clamp(56px, 9vw, 144px)` for large blocks and 56px / 40px for standard / tight sections.

## §2 Header

- Sticky header, `position: sticky; top: 0; z-index: 50`, translucent paper `rgba(249,249,247,.85)`, `backdrop-filter: blur(8px)`, 1px hairline bottom border. Rendered height 65px at desktop; inner row is flex, space-between, 16px gap, vertically centred.
- Left: wordmark "MARA VELLIN" in small-body size (.9375rem), weight 500–600, ink colour, linking to the top of the page. It is text only — no logo image.
- Right: navigation — Gallery (current, marked with a small filled indicator and `aria-current`), Work, Shop, Artist, Projects, Contact — plus a small icon-only item. Nav links transition `color 200ms ease` (see §8A row 1, CDP-confirmed). On narrow screens the nav compresses; labels may drop to icons but targets stay at least 44px.
- A "Skip to content" link is the first focusable element, visually hidden until focused.

## §3 The circular room (primary state)

- When WebGL with hardware rendering is available and reduced motion is not requested, the homepage opens as the room: a full-viewport stage (canvas) showing a round gallery wall with the 23 paintings hung around it in sequence, plus two door slots in the ring. The visitor's viewpoint stands near the centre; scrolling (wheel), swiping (touch), or dragging rotates the viewpoint around the ring so paintings pass like a slow walk. Rotation is damped/lerped in the render loop (JS evidence: `lerp`/`slerp` rig interpolation, wheel and touch handlers, `requestAnimationFrame` loop) — it must feel like inertia, never a stepped slideshow.
- Entrance: on a first visit in a session the room starts dark and the light rises — a dark overlay fades out over 1100ms ease (CSS `.rg-intro` dark layer, §8A row 12) while a loading plate (room plan outline, progress ring, artist name, "Opening the gallery" label) fades away over 900ms ease. The loading label itself fades in over 500ms ease after a 600ms delay; its progress ring stroke animates over 450ms ease and a slow 15000ms linear creep caps the pre-script progress so the ring never stalls at zero. If the room script fails to arrive within 6000ms, the dark layer is removed anyway ("lights on" failsafe) and the list is shown.
- Hints: a centred hint line reads "Scroll to walk the room" with "Click a painting" on fine pointers, and "Swipe to walk" with "Tap a painting" on touch; a short form "Swipe · Tap" appears on very small screens. Hints fade over 800ms (opacity) and retire once the visitor has moved.
- Tools row: "List view" toggle and "Next room →" control, plus an "Imprint" link, overlaid at the stage edge; they fade in with the room chrome over 800ms opacity. The entrance panel (artist name, one-line biography, "Enter gallery" button) slides/fades in with opacity 600ms ease delayed 150ms and transform 800ms cubic-bezier(.2,.7,.2,1) delayed 100ms (§8A row 13).
- Map: a small circular plan of the room with a dot per painting and a viewpoint wedge; hovering or focusing a dot enlarges it (transform 200ms) and shows a label card (`#f6f5f1` background, `#141412` text, soft shadow) that scales in from .3 with opacity over 500ms cubic-bezier(.2,.7,.2,1). The plan itself rotates with a 350ms cubic-bezier(.2,.7,.2,1) transform transition to stay aligned with the viewpoint.
- Portrait phones: a "Turn your phone sideways — the gallery opens wider in landscape" notice with a phone glyph rotating 0deg → -90deg over 1500ms cubic-bezier(.6,0,.3,1), infinite, appears for about 3000ms after the room is ready, then fades out over 450ms. It never blocks the room.
- Clicking/tapping a painting (or pressing Enter on its list tile / map dot) opens the work panel (§5). The clicked artwork visually flies from its tile/position into the panel stage over 480ms cubic-bezier(.2,.7,.2,1) using the Web Animations API (JS literal `duration: 480, easing: 'cubic-bezier(.2,.7,.2,1)'`, §8A row 4); under reduced motion the fly is skipped entirely.

## §4 List view (fallback and toggle state)

- Structure: page head with H1 artist name and an "Enter gallery" button (visible only when the room is available), one muted biography line ("Self-taught painter. Lives and works in a northern port city." — fictional), then the work grid, then the footer. Rendered scroll height was 5728px at 1920×1000 and about 11611px at 390×844, with no horizontal overflow at either width.
- Grid: CSS grid, 2 columns at base width with `gap: 40px 20px`, widening to more columns at larger breakpoints (keep the 40px row rhythm). Each work is a `<button>` containing: a square white plate (`aspect-ratio: 1`, 14px padding, `#ffffff` background, artwork centred and contained), the work title (1.125rem), a small red sold dot with screen-reader text "Sold" when applicable, and the series label in muted small text.
- The 23 fictional works, in order, across three series — "Cartoon Weather" (10), "Paintings" (7), "Paintings · Tangy Rooms" (6) — with 8 marked Sold. Invent titles in that spirit, for example: Wow Signal (Sold, Paintings), The Mallard (Cartoon Weather), Two Friends at the Fair (Cartoon Weather), The Cowboy and the Mapmaker (Cartoon Weather), The Boss with His Umbrella (Cartoon Weather), The Wrestler and Child (Sold, Cartoon Weather), The Mistress of the Arcade (Cartoon Weather), The Rose Cat at the Station (Cartoon Weather), The Sailor and Friends (Cartoon Weather), The Summit and the Sea (Cartoon Weather), Figure Looking at the Sea (Paintings), The Flint Family Picnic (Cartoon Weather), Child of the War Years (Sold, Paintings), The Tavern Hall (Sold, Paintings), Figure in Black (Sold, Paintings), The Southern Border Town (Sold, Paintings), The Night Ferry (Sold, Paintings), Ballroom Dancers (Paintings · Tangy Rooms), Cow at Play (Paintings · Tangy Rooms), Twins (Paintings · Tangy Rooms), The Little Imp (Paintings · Tangy Rooms), Early Human (Paintings · Tangy Rooms), The Skeleton at Rest (Sold, Paintings · Tangy Rooms). Keep the counts exact: 23 works, 10/7/6 series split, 8 sold.
- Thumbnail hover (fine pointers only): artwork scales gently with `transform 500ms cubic-bezier(.2,.7,.2,1)`; the plate itself does not move. Focus-visible shows a clear outline offset from the plate.
- Reveal on scroll for list blocks below the fold: opacity 800ms ease with transform 900ms cubic-bezier(.2,.7,.2,1) from a small upward offset, triggered once by IntersectionObserver. (In the captured list state the grid itself was already present; apply the reveal to section blocks, not to the first row of works.)

## §5 Work panel (lightbox)

- A modal dialog created in code, `role="dialog" aria-modal="true"`, labelled by the work title. Layout: two columns — stage `minmax(0,1fr)` plus info column `clamp(260px, 25vw, 360px)`; on screens up to 899px it stacks to one column with the info first and the stage capped at 46vh.
- On open (CDP-measured, §8A rows 2–3): the stage background and info column transition background-color / opacity over 480ms cubic-bezier(.2,.7,.2,1); info children (close button, title, facts, meta, sold tag, previous/next nav, inquire button) animate in with keyframes from `opacity: 0; transform: translateY(8px)` to rest over 450ms, staggered by delay — close/meta at 0ms, title at 40ms, facts/sold-tag/nav/inquire at 80ms. The hint line inside the panel fades with opacity 300ms ease delayed 300ms. The artwork image itself crossfades opacity 300ms ease and, while animating, transform 320ms cubic-bezier(.2,.7,.2,1).
- Info column content: series eyebrow, work title (H2), facts list (medium, dimensions, year — fictional values such as "Acrylic on canvas", "120 × 90 cm", "2024"), availability state (Sold / Reserved / Available), a short paragraph, "Inquire" button (opens §6), previous/next buttons labelled "← Previous" and "Next →", a "Full screen" action for the artwork, and a close "×" button that receives focus on open.
- Previous/next swaps the work in place: title, facts, meta, and inquire block crossfade with a 300ms ease keyframe (opacity 0 → 1), the info column transitions opacity 480ms cubic-bezier(.2,.7,.2,1), and the stage background transitions 480ms cubic-bezier(.2,.7,.2,1) — all CDP-measured (§8A row 3). Arrow keys and the buttons both work; navigation wraps around the 23 works.
- Closing: Escape, close button, or backdrop click. The panel fades opacity 300ms; focus returns to the originating tile/dot; body scroll is restored. Zoom: clicking the stage artwork toggles a zoomed view with opacity 280–300ms transitions; a separate full-screen layer fades opacity 250ms with its image at 300ms.

## §6 Private enquiry dialog

- Opened from "Inquire" in the work panel or the contact link. Overlay fades opacity 350ms ease; the dialog box translates/fades transform 350ms ease. Heading "Private enquiry".
- Fields: "I am enquiring as" radio group (Private collector / Gallery / Art advisor / Company or institution), First name, Last name, Gallery/company/institution, Email, Phone, Quantity, Country of residence, Message (optional), and a hidden honeypot field labelled "Website" that must stay empty. Role pills transition border-color, background-color, and color over 200ms; inputs transition border-color 200ms on focus; the send button transitions opacity 200ms.
- Supporting copy (fictionalised): "Paintings and works on paper are sold on request." with a "See available works →" link; privacy note "Your details are used only to answer this enquiry and are not shared. Nothing is stored on this website; your enquiry reaches the studio by email." plus a Privacy policy placeholder link.
- Submit is simulated in-page (no network): after a 600ms pause the form is replaced by a thank-you state — "Thank you. Your enquiry has been received. The studio manager will be in touch personally within two working days. A confirmation has been sent to your email address." — with a "Back to the gallery" button. First field receives focus 60ms after opening. Validation errors use the accent red `#b3261e` and are announced politely.

## §7 Footer

- Dark ink `#18181b` background, text `rgba(249,249,247,.6)`, top margin 40px, grid with 40px gaps, rendered height about 400px at desktop.
- Columns: artist name with the same one-line biography; "Enquiries" with a fictional email `studio@maravellin-studio.example` as copy that is never actually mailed; "Social" with handle `@mara_vellin`; "Navigation" with Gallery / Contact / Imprint / Privacy placeholder links.
- Bottom row: "© 2026 Mara Vellin. All rights reserved." and "Design and development: Studio Northlight" (fictional). Footer links underline with a 1px border at 25% paper opacity, transitioning border-color and color over 200ms to full paper on hover.

## §8A Motion Table

Evidence order: CDP rendered events outrank CSS-measured declarations, which outrank JS literals. CDP capture ran six attempts (load, domcontentloaded, commit + long wait, media-blocked, long wait, media-blocked + long wait with hover/click/Escape); the successful interaction attempt recorded 17 genuine events, all in the lightbox, plus 1 genuine nav colour transition in the load attempt. The headless renderer is software-only, so the room itself correctly fell back to list view during capture — room motion below is therefore CSS/JS-labelled, never claimed as CDP. No consent-banner or loader artefacts are counted as genuine events; the loading-plate timings are listed as CSS because they are part of the designed entrance, and are marked as such.

| # | Element / trigger | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Nav link hover/focus | ink → muted colour | 200ms, delay 0 | ease | none | CSS transition; no library needed | instant colour change | CDP (1 event, load attempt) + CSS |
| 2 | Lightbox open: stage + info column | transparent → warm stage bg; info opacity 0 → 1 | 480ms, delay 0 | cubic-bezier(.2,.7,.2,1) | body scroll locked | CSS transition | no transition, panel appears | CDP (stage background-color 480ms ×2 incl. swap, info opacity 480ms) |
| 3 | Lightbox info children on open; swap on prev/next | opacity 0, translateY(8px) → rest; swap opacity 0 → 1 | 450ms, stagger delays 0 / 40 / 80ms; swap 300ms | CSS declares cubic-bezier(.2,.7,.2,1); CDP reported the keyframe easing as linear — implement the CSS curve, keep durations/delays exact | none | CSS keyframes `fl-lbb-in` / `fl-lbb-swap` equivalents | animation none, content at rest | CDP (7 × 450ms with 0/40/80ms delays; 4 × 300ms swap; hint opacity 300ms ease delay 300ms ×2) |
| 4 | Artwork fly tile → panel stage on open | tile rect transform → none | 480ms, delay 0 | cubic-bezier(.2,.7,.2,1) | none | WAAPI `element.animate`; free alternative: FLIP with CSS transition | skipped entirely | JS literal (duration:480) |
| 5 | List thumbnail hover | artwork scale 1 → gentle zoom | 500ms | cubic-bezier(.2,.7,.2,1) | none; fine pointers only | CSS transition | no zoom | CSS |
| 6 | Section reveal on scroll | opacity 0 + rise → rest | opacity 800ms, transform 900ms | ease / cubic-bezier(.2,.7,.2,1) | IntersectionObserver, once | CSS + IO; free alternative: scroll-driven animations | visible immediately | CSS |
| 7 | Room viewpoint walk (scroll/swipe/drag) | ring angle follows input with damped lerp/slerp | continuous, frame-based; no fixed ms | inertia damping | wheel/touch/drag drive rotation; page scroll captured while in room | Three.js; free alternative: raw WebGL or CSS 3D cylinder | room disabled, list view shown | JS (lerp/slerp, wheel/touch handlers, rAF) |
| 8 | Room chrome hints/tools fade | opacity 0 → 1, retire on first move | 800ms | default ease (declared without keyword) | none | CSS transition | shown statically, no fade | CSS |
| 9 | Entrance panel in room | opacity 0 + offset → rest | opacity 600ms delay 150ms; transform 800ms delay 100ms | ease / cubic-bezier(.2,.7,.2,1) | none | CSS transition | at rest immediately | CSS |
| 10 | Map plan rotation + dot label | plan rotate to viewpoint; label scale .3/opacity 0 → rest | plan 350ms; label 500ms; dot 200ms | cubic-bezier(.2,.7,.2,1) | follows room angle | CSS transition/keyframes | map static; labels on focus only | CSS |
| 11 | Portrait-phone rotate notice | phone glyph rotate 0 → -90deg, hold, loop; notice fade out | 1500ms infinite; fade 450ms; shown ~3000ms | cubic-bezier(.6,0,.3,1) | none | CSS keyframes | no rotation; static text or omitted | CSS + JS timing |
| 12 | First-visit entrance darkness + loading plate | dark overlay opacity 1 → 0; loader opacity → 0; label opacity 0 → 1; ring stroke draw | dark 1100ms; loader 900ms; label 500ms delay 600ms; ring 450ms; creep 15000ms linear | ease (creep linear) | none | CSS; JS failsafe removes dark at 6000ms | no darkness, no loader animation | CSS + JS failsafe |
| 13 | Page-to-page view transition (placeholder nav) | old root opacity → 0; new root opacity 0 → 1 | 100ms out; 200ms in delay 100ms; band variant 700ms clip-path | ease-in / ease-out; band cubic-bezier(.7,0,.2,1) | none | View Transitions API; free alternative: instant swap | transitions disabled | CSS |
| 14 | Enquiry dialog open/close; role pills; inputs; send | overlay/box opacity+transform; pill colours; input border; button opacity | dialog 350ms; pills/inputs/send 200ms | ease | body scroll locked | CSS transition | instant | CSS |
| 15 | Footer link hover; ghost/arrow links | border/text colour shift; arrow slide | 200–250ms; arrow 450ms | ease / cubic-bezier(.2,.7,.2,1) | none | CSS transition | instant | CSS |
| 16 | Zoom + full-screen artwork layers | opacity 0 → 1 | zoom 280ms, image 300ms; full 250ms, image 300ms, close 200ms | default ease | none | CSS transition | instant | CSS |
| 17 | Generic button press feedback | colour/border/background + transform | colour 200ms; transform 120ms | ease | none | CSS transition | no transform | CSS |

Notes on honesty: rows 7–13 were not CDP-observed because the capture renderer is software-only and the site correctly served its list fallback; they are specified from the site's own CSS/JS so the replica still builds the room faithfully. Do not claim in code comments that room motion was render-measured.

## Responsive

- Breakpoints measured in CSS include 359px, 380px, 399/400px, 559/599px, 639/640px, 699px, 759px, 899px (lightbox stack), and 1023px, plus landscape/max-height queries (500px, 520px) for the room panel and `hover: none` / `pointer: coarse` variants for hints and targets.
- At 390×844: no horizontal overflow (scrollWidth 390), H1 40px, list scroll height about 11611px, grid stays 2 columns with the 40px/20px gaps, plates remain square. Portrait phones in room mode get the rotate notice (§3); landscape phones get a narrower entrance panel (`min(360px, 44vw)`).
- At 1920×1000: container caps at 1536px with 24px side padding, H1 88px, header 65px, footer about 400px, list scroll height 5728px.
- Lightbox info column is `clamp(260px, 25vw, 360px)`; below 900px it stacks above a stage capped at 46vh. Touch targets minimum 44px; hint copy switches by pointer type, not just width.

## What does not exist

- No video, no audio, no autoplay media anywhere.
- No prices, no cart, no checkout, no currency — enquiry only.
- No search, no filters on the homepage grid, no pagination (all 23 works on one page).
- No cookie/consent banner in the captured page; do not invent one, and never count consent artefacts as motion.
- No serif/display typeface, no logo image, no social feed embed, no newsletter form.
- No dark-mode toggle; the dark footer and dark room entrance are fixed design states.
- The room does not auto-rotate when idle; it moves only from visitor input.

## Build

1. Single-page app or static page with semantic landmarks: header/nav, main (room stage section + list section), footer, two dialogs (work panel, enquiry). Keep all 23 works in one data array (title, series, sold flag, medium, dimensions, year, placeholder seed) shared by room, list, map, and lightbox so counts can never drift.
2. Room: Three.js scene — cylinder wall in warm off-white `#e9e8e3`, paintings as textured planes (canvas-generated placeholder art per work) hung at eye height around the ring with two door gaps, soft ceiling light feel via hemisphere + directional light, camera rig at centre with damped yaw (lerp factor tuned for inertia) driven by wheel/touch/drag; raycast clicks on paintings. Free alternative if Three.js is unavailable: CSS 3D cylinder with `transform-style: preserve-3d` and the same input/damping logic. Detect software rendering (renderer string check) and reduced motion before entering room mode; otherwise render list mode and reveal "Enter gallery" only if the room can start.
3. List, lightbox, enquiry, footer per §4–§7 with the exact tokens of §1. Placeholder artwork: per-work deterministic gradient/SVG composition in a muted painterly palette with the work title in `alt` text; never an external URL.
4. Motion: implement §8A rows exactly; WAAPI for the 480ms fly, CSS for transitions/keyframes, IO for reveals. Gate every animation behind a reduced-motion check matching the table's last column.
5. Accessibility: skip link, focus trap in dialogs, Escape/arrows in lightbox, `aria-current` in nav, sold state in text not colour alone, visible focus rings, hint text available to assistive tech without relying on the canvas.

## Verify

- Counts: 23 works, series split 10/7/6, 8 sold, in room, list, and map alike.
- CDP-row timings: open a work and confirm stage/info 480ms cubic-bezier(.2,.7,.2,1), info children 450ms with 0/40/80ms stagger, hint 300ms after 300ms delay; prev/next swap 300ms; nav hover colour 200ms.
- Fallbacks: disable WebGL, emulate software rendering, and enable reduced motion — each must land in list view with identical content and no entrance darkness; "Enter gallery" appears only when the room can run.
- Responsive: 390×844 and 1920×1000 with zero horizontal overflow; H1 about 40px and 88px respectively; lightbox stacks below 900px.
- Keyboard-only pass: tab to a work, open it, arrow through works, Escape, focus returns to the tile; enquiry dialog traps focus and the thank-you state appears after submit with no network request.
- Grep the build for any real artist name, real domain, currency symbol/code, external image URL, and reserved example domains — all must return zero hits outside this prompt's sourceUrl line.

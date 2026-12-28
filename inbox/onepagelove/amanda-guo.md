---
title: Mara Ellison — Typographic Portfolio with Ink-Bleed Cursor
sourceUrl: https://byamandaguo.com/
siteType: Portfolio
author: tole
tags: portfolio, typography, ink-effect, project-grid, draggable-windows
---

# Mara Ellison — Typographic Portfolio with Ink-Bleed Cursor

## Role

You are a front-end developer building a single-page portfolio for Mara Ellison, a fictional multidisciplinary designer working across brand identity, interactive web, motion, print, and type design. The page is deliberately spare: a short block of biography prose at the top left, a vertical stack of contact links, a last-updated line, and below that a large index of fourteen projects presented either as a three-column card grid or as a compact one-column list. There is no hero image, no navigation bar, no footer band, no pricing, and no marketing copy. The character of the page comes entirely from typography, from a custom crosshair cursor, from an ink-bleed effect that makes the biography text appear to swell and soften as the pointer passes near it, and from the way clicking a project opens a draggable, resizable floating window — like a small desktop operating system — containing that project's gallery.

In live order the page contains: two small fixed controls at the top right (an ink on/off text button and a filled light/dark theme button); a biography column of three short paragraphs; a stacked link list (two social labels and an email address that copies itself when clicked); a mono-spaced last-updated line; a grid/list view toggle; and the fourteen-project index. Project windows, the email tooltip, the crosshair lines, and the ink layers are overlays created by script. That is the whole experience. Add nothing beyond it: no search, no filters, no testimonials, no newsletter form, no shop, no separate project pages, and no cookie or consent banner of any kind.

Every person, client, institution, and project named in this prompt is fictional. Use exactly the invented names given here. All links point to in-page anchors or addresses ending in .example and go nowhere. All project imagery and video are labelled placeholder panels; embed no external media, no external fonts, and no third-party scripts.

## Goal

Recreate the feeling of a quiet, type-led designer's index page that rewards close pointer play. A visitor should first read three calm paragraphs on a near-white ground, notice that the native cursor has been replaced by a thin full-viewport crosshair with a small solid square at its centre, and notice that words near the pointer thicken and blur slightly as if ink were bleeding into paper. Scrolling down, paragraphs and cards should sit slightly faded and scaled down until they enter the viewport, then settle to full opacity and full size. Hovering a project card should invert it to a solid dark block with light text while a floating cover image follows the pointer. Clicking a card should open a floating window with the project's title, tags, and a vertical gallery; several windows can be open at once, dragged by their headers, resized from the corner, expanded to fullscreen, closed individually, or dismissed topmost-first with the Escape key. A theme button flips the whole page between light and dark, and an ink button turns the bleed effect off. On a phone the crosshair and ink toggle disappear, the grid becomes one column, blur replaces the scale-fade reveal, and project windows take over the full screen.

## Rules

- One page only. Project detail lives in floating windows on the same page, never in routed sub-pages.
- Fictional content only: the designer, clients, employers, and all fourteen projects use the invented names in this specification. Never substitute real people, real companies, or real contact details.
- Links go to `#` anchors or `https://…​.example` addresses. The email address shown is fictional and copies to the clipboard; it is never a `mailto:` link.
- Placeholder media only: every cover, gallery image, and gallery video is a labelled panel with the project title or a short caption. No external image, video, font, or script URLs anywhere.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- The native cursor is hidden on fine-pointer devices and replaced by the crosshair; on coarse-pointer devices the native cursor returns and the crosshair is removed entirely.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", use a plain instant change or a generic short ease and do not invent a precise millisecond value in code comments or copy.
- Respect `prefers-reduced-motion` by disabling the ink bleed, the crosshair trailing, and the scale-fade reveals, leaving a fully readable static page. This is an accessibility requirement of the rebuild even where the reference behaviour is unrecorded.
- Keep all interactive controls reachable by keyboard: theme and ink toggles, view toggle, cards (Enter/Space opens the window), window close and fullscreen buttons, and Escape to close the topmost window. Visible focus outlines must survive the hidden-cursor styling.

# Replica Specification

## §1 Palette and type

The palette is a strict two-theme monochrome. Measured values, and the only hex values permitted in the build, are:

- Light theme ink (primary text): `#151515`.
- Dark theme ink (primary text): `#e6e8e0`, a warm off-white.
- Light theme secondary (tags, borders, muted labels): `#747474`.
- Dark theme secondary: `#838880`, a grey-green.
- Light theme background: `#f7f6f6`.
- Dark theme background: a near-black measured as `rgb(28, 28, 28)`; express it in rgb form, not as an additional hex.
- Crosshair lines and centre square: `#ffffff` at low opacity for the lines, solid for the square, composited with `mix-blend-mode: difference` so they invert over both themes and over inverted cards.
- Solid black `#111111` appears only inside a gradient definition; if a gradient is needed, build it from the values above rather than adding new stops.

Theme switching is done with the CSS `light-dark()` function driven by `color-scheme`, not by swapping class-based variable sets. Every colour declaration pairs its light and dark values through `light-dark()`. Text selection inverts: background takes the primary ink, text takes the background colour, per theme.

Typography uses two voices. Body and headings use a characterful text face with a monospace fallback; in the rebuild use a system serif/text stack for the biography and project titles so no proprietary font is embedded. Labels, tags, buttons, the last-updated line, window links, and the email tooltip use a monospace stack. Do not name or load any commercial or hosted typeface.

Type scale is small and restrained. Body copy is `1rem`. Caption copy — tags, buttons, toggles, tooltip-adjacent labels — is `0.7rem` (seven-tenths of body). Heading copy is `1.2rem` on desktop and `1.3rem` below 700px, though in practice the page shows almost no literal headings; project titles sit at body size. The email tooltip is `0.7rem` mono. Biography line-height is 140%. Tags are uppercase mono at caption size, each preceded by a small solid square bullet roughly `0.32rem` across in the current text colour.

Spacing tokens: page margin `2rem` desktop, `1.4rem` below 700px; small gaps `0.4rem` and `0.6rem` (`0.5rem` on small screens); a medium gap of about `1.08rem` (1.8× the `0.6rem` token) used for card padding and section rhythm; a large `4rem` gap between the biography block and the project index, and inside window galleries. Buttons have a barely-there corner radius of `0.1rem` and a hairline border of `0.03rem` in the secondary colour. The resting blur applied to links and, on mobile, to not-yet-revealed text is `0.08rem` — just enough to make text feel printed slightly out of focus.

## §2 Fixed controls — ink toggle and theme toggle

A header is fixed at the top right, inset by the page margin on both axes, above page content but below the crosshair layer. It is a horizontal flex row, vertically centred, with the medium gap between its two controls, set in caption-size mono.

The first control is a plain text button labelled "disable ink" while the effect is on and "enable ink" while it is off. It has no border, no background, and no padding beyond its text. It is hidden entirely below 700px width, because on touch devices the ink effect runs in an automatic drifting mode instead (see §4).

The second control is the theme toggle: a small filled pill-rectangle with `0.15rem` vertical and `0.4rem` horizontal padding, hairline secondary border, `0.1rem` radius. In light theme it is filled with the dark ink and its label is the light background colour; in dark theme those swap. Its label names the destination, not the current state: it reads "dark" in light theme and "light" in dark theme. On hover the fill becomes transparent and the label takes the primary ink colour. The initial theme follows the operating-system colour-scheme preference unless a previous choice was stored; clicking stores the new choice so it persists across visits. The label is empty in markup and filled by script on load, so before script runs the button is a small empty filled box — replicate that progressive-enhancement behaviour rather than hard-coding a label.

## §3 Biography column and contact links

The main column starts at the page margin. The biography block is capped at `50ch` wide, a vertical flex column with the medium gap between children, 140% line-height, body-size text. It contains exactly three paragraphs, a link stack, and a timestamp, in this order:

1. "Mara Ellison is a multidisciplinary designer working across brand, interactive web, motion, print, and type. She is currently based in Northbridge. She is always experimenting, iterating, and pushing the boundaries of what is possible. She is also a coffee addict, a cat lover, and a traveller." The designer's name at the start is a link (to `#`) styled like the other text links.
2. "She is currently working as a freelance designer, and has worked with clients such as a national search company, a coastal university, and a contemporary art museum. Previously, she has worked at a five-person design studio and a city gallery. She is open to work and collaborations." Keep client references generic and fictional in exactly this spirit; never name real organisations.
3. "Resume available upon request." — a single short line, its own paragraph.

Below the paragraphs, a vertical stack of three text links with a very tight gap (about `0.16rem`): "Instagram", "LinkedIn", and the fictional email address `hello@maraellison.example`. The two social labels link to `.example` addresses. The email link points to `#` and behaves as a copy button (see §7). All text links rest with the `0.08rem` blur filter applied and sharpen to zero blur on hover; their colour transitions slowly (see §8A). There is no underline styling beyond the blur treatment.

The last element is a mono, slightly-smaller-than-body timestamp line reading "Last Updated: 08/07/2026" with a matching machine-readable date. Keep the format exactly: the words "Last Updated:", a space, then a zero-padded MM/DD/YYYY date.

## §4 Crosshair cursor and ink-bleed effect

Two pointer effects run simultaneously on fine-pointer devices, and both must be present for the page to feel right.

**Crosshair.** The native cursor is `none` on the body, buttons, and links. In its place, a fixed full-viewport layer with `pointer-events: none`, `touch-action: none`, `mix-blend-mode: difference`, and the highest stacking order on the page (above project windows) carries three elements, each translated to the pointer position on every animation frame: a horizontal hairline `200vw` wide and roughly `0.027rem` tall, a vertical hairline `200vh` tall and roughly `0.04rem` wide, both white at 20% opacity, and a solid white square `1rem` × `1rem` centred on the pointer. Because of difference blending, the square appears black on the light background, light on the dark background, and inverted over hovered dark cards. The elements are centred with a `-50%, -50%` translate and then moved by transform; there is no easing, lag, or trailing — the crosshair tracks the pointer exactly, updated through `requestAnimationFrame` throttling of pointermove events. Below 700px the whole layer is `display: none` and the native cursor returns.

**Ink bleed.** The biography text appears to bleed like wet ink near the pointer. Implementation, in behaviour terms: five stacked copies of the biography block (paragraphs only; links and the timestamp are hidden inside the copies) sit in fixed full-viewport layers above the original, each copy masked by soft-edged circular stamps dropped along the pointer's path, and each copy passed through a progressively stronger SVG filter that dilates and blurs the glyphs — from a barely-there `0.06` dilation with `0.06` blur in the outermost ring to a heavy `1.0` dilation with `0.33` blur at the centre. The five ring radii, outermost to innermost, are 303px, 90px, 48px, 25px, and 13px. A new stamp is dropped only when the pointer has moved at least 18px from the last stamp; each ring keeps at most 35 stamps, discarding the oldest, so the bleed forms a fading trail of thickened text along the recent pointer path rather than a permanent smear. The visual result: words the pointer has just passed over look swollen and soft, strongest exactly under the pointer, relaxing back to normal a few hundred pixels away.

The ink layers hide while the page is actively scrolling and reappear, repositioned to match the biography block, once scrolling has fully settled (the native `scrollend` event where available, otherwise a 150ms quiet-period fallback — see §8A). They are rebuilt when fonts finish loading, when the project list changes, and 100ms after a resize settles. The "disable ink" button stops new stamps and clears existing ones; "enable ink" resumes. On coarse-pointer devices there is no toggle and no pointer trail: instead one stamp per ring drifts automatically along a slow Lissajous path — horizontal centre oscillating ±30% of viewport width, vertical centre at 45% of viewport height oscillating ±22% at a slower rate — so the biography gently bleeds and relaxes on its own. Below 700px the ink layers are not displayed at all. The copies are `aria-hidden` and must never intercept clicks or duplicate links for assistive technology.

## §5 Project index — grid view

Below the biography, separated by the `4rem` gap, sits the project section: a view toggle (see §6) and the project list. The list is a grid: three equal columns at 1100px and above, two columns from 700px to 1099px, one column below 700px. There are fourteen projects, in this fixed order, each with a title and one or two uppercase tags:

1. "Ondine" — Branding, Identity
2. "Hale House" — Branding, Identity
3. "Northlight Museum of Contemporary Art" — Identity, Motion Design
4. "Signal Awards" — Interaction Design, Web Design
5. "Field Systems" — Interaction Design, Web Design
6. "Keynote Stage" — Motion Design, Web Design
7. "Coastal Arts Welcome Brochure" — Print, Editorial
8. "Renew" — Identity, Web Design
9. "Marquee" — Typeface Design
10. "Trapezoid" — Typography, Print
11. "Extension Catalogue" — Editorial, Print
12. "Parallel Contrast" — Typography, Interaction
13. "How Do We See the World" — Editorial, Typography
14. "Autumn Collection" — Fashion, Print

Each card is a list item with medium-token padding on all sides (`1.08rem`), position relative, and a distinctive corner-tick border: instead of full rules, each card draws short 1px strokes extending `3vh` from each corner along the top and left edges, with matching right and bottom corner strokes added only on the outer edges of the grid (rightmost column, last row), so the whole grid reads as a field of registration marks rather than a table. The stroke colour is the secondary colour for the theme. Inside, the card content is a full-height column: at the top, a text block containing the title row (project title at body size, then a "↗" arrow glyph that is invisible at rest) and below it the tag row (uppercase mono caption tags with square bullets, wrapping, medium gap between tags); at the bottom, a static cover placeholder panel, full card width, `8 / 5` aspect ratio, `0.1rem` radius, medium-token margin above it, labelled with the project title.

Hovering a card inverts it: the background becomes the primary ink colour for the theme, title and tags become the background colour, the arrow fades in, the static cover fades out, and a floating cover panel — `20rem` wide, `8 / 5` aspect, `0.1rem` radius, centred on the pointer, above everything except the crosshair — fades and scales in and follows the pointer for as long as the hover lasts. The floating panel is the same placeholder artwork as the static cover, labelled identically. Moving between cards swaps the floating panel without a gap. On touch devices there is no floating panel; the static cover simply stays.

Cards also participate in the scroll reveal: on viewports 700px and wider, a card outside the viewport sits at 40% opacity with its inner content scaled to 0.97; entering the viewport (with a −5% top root margin) brings it to full opacity and scale. Biography paragraphs use the same treatment. Below 700px, or on coarse pointers generally, the reveal is a blur sharpen instead: card content and paragraphs rest at `0.08rem` blur and sharpen when they cross a central band of the viewport (root margins −15% top, −35% bottom).

## §6 View toggle and list view

Above the grid, left-aligned, a mono caption-size toggle row with the small gap: two hairline-bordered buttons labelled "grid" and "list", each with `0.15rem`/`0.4rem` padding and `0.1rem` radius. The active button is filled with primary ink and labelled in background colour; the inactive button is transparent with secondary-coloured text that darkens to primary on hover. "grid" is active on load. The toggle is hidden below 700px, where the single-column layout is used regardless.

List view collapses the index to one column of compact rows. Each row loses its corner ticks and instead takes a full hairline border; vertical padding shrinks to the `0.6rem` token; the card content becomes a horizontal row — title block left (title and tags on one baseline row, spread apart, tags not wrapping), static cover hidden, arrow permanently visible. Hover inversion still applies. Switching back to grid restores cards exactly, including covers and corner ticks. The switch is instant apart from the colour/background transitions already on the cards; no layout animation is recorded.

## §7 Email copy interaction and tooltip

Hovering the email link shows a small mono tooltip reading "click to copy", fixed-positioned 14px right and 14px below the pointer, following it while hovered, fading in and out (see §8A). Clicking the link prevents navigation, copies the fictional address to the clipboard (with a textarea fallback for older clipboard APIs), and swaps the link text to "copied!" for 1500ms before restoring the address. The tooltip never appears on touch devices, where a tap simply copies and shows "copied!".

## §8 Project windows

Clicking a card opens that project's window; clicking a card whose window is already open brings the existing window to the front instead of duplicating it. Windows are fixed-position panels, width `clamp(20rem, 50vw, 44rem)`, height `35rem`, minimum `18rem` × `14rem`, background and text in theme colours, hairline secondary border, no radius, internally scrollable with the scrollbar hidden, and resizable from the corner via native CSS resize. Each new window opens offset by 24px down-right from the previous one, starting near viewport centre (left `calc(50% - 11rem)`, top `calc(50% - 17.5rem)`, plus the cascade offset). Stacking starts at z-index 100 and increments on open and on any pointer press inside a window.

A window contains, top to bottom: a sticky header with a bottom hairline, medium-token vertical padding, holding on the left two icon buttons and on the right an optional "visit ↗" mono caption link (present only for projects with an external destination; in this fictional build it points to a `.example` address and only some projects have it — give it to Field Systems, Keynote Stage, and Parallel Contrast). The close button is a square outline icon with an × inside, drawn as inline SVG at `1rem`; at rest the square is filled with the text colour and the × is knocked out in background colour, and on hover the fill empties and the × takes the text colour. The fullscreen button is a `1rem` expand icon (masked SVG, current-colour) that toggles a fullscreen class: the window fills the viewport exactly, resize is disabled, and the icon swaps to a shrink glyph. Below the header, an info block: project title at body size, then the tag row in the same uppercase mono style as the cards. Below that, the gallery: a vertical stack with `4rem` gaps and medium-token top padding.

Gallery items are placeholder panels, full window width, `0.1rem` radius, each optionally captioned below in caption-size secondary text at 1.5 line-height. Five layouts exist and a faithful build should support all of them, even though most projects use the first: "full" (media full width, caption below); "beside-right" (caption left column, media right, columns `1fr / 1.4fr`); "beside-left" (media left `1.4fr`, caption right `1fr`); "offset" (caption top-left in a `1fr` column, media in a `1.8fr` column); "double" (two media panels plus caption in three equal columns); and "overlay" (caption absolutely positioned over the media's bottom edge on a transparent-to-black gradient, text in the dark-theme off-white). Video items are placeholder panels labelled as looping muted video; in a real-media build they would autoplay muted, looped, inline. Each project gallery holds roughly eight to thirteen items, mixing stills, animated panels, and video placeholders, mostly uncaptioned. Below 700px every multi-column gallery layout collapses to one column, and the window itself becomes a full-screen sheet: inset 0, 100% width and height, no minimum size, no resize, no cascade offset.

Windows open with a scale-and-fade: from 0.97 scale and 0 opacity to full size and opacity, triggered on the next animation frame after insertion. Closing is instant removal with no exit animation recorded. Dragging works by the header on fine-pointer devices: pressing the header (but not its buttons or link) pins the window to pixel coordinates, disables its transition during the drag, and moves it with the pointer; releasing restores the transition. Escape closes only the topmost window. There is no backdrop, no focus trap, and the page behind remains scrollable and clickable — windows are a desktop metaphor, not modal dialogs.

## §8A Motion Table

Timings below reconcile three evidence layers in priority order: live animation capture first (480 genuine desktop and 423 genuine mobile animation starts; three zero-duration desktop artifacts discarded), then stylesheet declarations, then script literals. Capture confirmed the reveal, inversion, cover, link-colour, mobile-blur, tooltip, view-toggle, and theme timings below. "Not recorded" means no timing was observed in any layer; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll into view (≥700px) | Biography paragraphs | Opacity 0.4→1, scale 0.97→1 | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Capture + stylesheet |
| Scroll into view (≥700px) | Project cards | Opacity 0.4→1 | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Capture + stylesheet |
| Scroll into view (≥700px) | Card inner content | Scale 0.97→1 | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Capture + stylesheet |
| Scroll into view (<700px / coarse) | Paragraphs, card content, links | Blur 0.08rem→0 | 500ms | ease | Capture + stylesheet |
| Hover | Text links | Blur 0.08rem→0; colour shift | Colour 1200ms; blur duration not recorded on desktop, 500ms ease on mobile | cubic-bezier(0.165, 0.84, 0.44, 1) for colour | Stylesheet |
| Hover | Project card | Background inversion | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet |
| Hover | Card title / tags text | Colour inversion | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet |
| Hover | Tag square bullet container | Border-radius shift | 1200ms | ease | Stylesheet |
| Hover | Card arrow "↗" | Opacity 0→1 | 1200ms | ease | Stylesheet |
| Hover | Floating cover panel | Opacity 0→1, scale 0.9→1 | 300ms | ease-in-out | Capture + stylesheet |
| Hover | Static cover panel | Opacity 1→0 | 300ms | ease-in-out | Capture + stylesheet |
| Hover | Theme toggle | Fill empties, label colour swaps, blur clears | 400ms | ease | Stylesheet |
| Hover | View-toggle inactive button | Label colour secondary→primary; active fill swap | 300ms | ease | Stylesheet |
| Hover | Window "visit ↗" link | Blur 0.08rem→0 | 400ms | ease | Stylesheet |
| Hover | Window close icon | Square fill empties; × stroke colour swaps | 300ms | ease | Stylesheet |
| Fullscreen toggle | Fullscreen icon | Rotate transition declared | 300ms | ease | Stylesheet |
| Click card | Project window | Opacity 0→1, scale 0.97→1 | Opacity 300ms; scale 400ms | ease; cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet + script (next-frame class add) |
| Click close / Escape | Project window | Removal | Instant; exit animation not recorded | — | Script |
| Drag window header | Project window | Follows pointer; transition disabled during drag | Instant per pointermove | — | Script |
| Pointer move | Crosshair lines + square; floating covers | Translate to pointer via animation frame | Instant; no lag recorded | — | Script |
| Pointer move | Ink stamps | Stamp dropped every ≥18px; max 35 per ring, oldest discarded | Continuous; no timed fade recorded | — | Script |
| Coarse pointer idle | Ink drift stamps | Lissajous drift, phase step 0.008/frame | Continuous loop; period not recorded | Sine/cosine path | Script |
| Scroll | Ink layers | Hidden during scroll, revealed on scroll settle | Reveal delay 150ms in fallback path only | — | Script |
| Resize | Ink clones | Rebuilt after settle | 100ms debounce | — | Script |
| Hover email link | "click to copy" tooltip | Opacity 0→1, follows pointer at +14px/+14px | 150ms | ease | Stylesheet + script |
| Click email link | Link text | "copied!" then address restored | 1500ms hold | — | Script |
| Click theme toggle | Whole page | Colour-scheme flip; per-element colour transitions as above | As per element | As per element | Script + stylesheet |
| Click ink toggle | Ink layers | Stamps cleared / resumed | Instant | — | Script |
| Click view toggle | Project index | Grid ⇄ list layout swap | Layout swap instant; card colours 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Script + stylesheet |
| Load | Biography, cards, controls | No entrance keyframe animation recorded; reveal states apply via intersection observer | Not recorded | — | Capture + stylesheet |
| Hover (unused call-to-action style) | Gradient border rotation | Rotating gradient angle 0→360deg | 2500ms | linear, infinite | Stylesheet; element not present on page — do not add |

The single keyframe animation in the stylesheet is the rotating-gradient spin above, attached to a call-to-action style that does not appear in the page markup; it is listed for completeness and must not be introduced into the build. Everything else is transitions and script-driven transforms.

## Responsive

- **≥1100px:** Three-column project grid; corner ticks on outer right column and last row; page margin `2rem`; biography capped at `50ch`; fixed header top right; crosshair and ink trail active on fine pointers; scale-fade scroll reveal.
- **700px–1099px:** Two-column grid with corner ticks adjusted to the two-column outer edges; everything else as desktop. Body height becomes content-sized below 1100px.
- **<700px:** One-column grid; every card carries right-side corner ticks and the last card carries bottom ticks; card horizontal padding removed, vertical padding grows to about `2.4rem`; page margin `1.4rem`; header becomes static, in flow at the top with page-margin spacing; ink toggle and view toggle hidden; crosshair layer removed and native cursor restored; ink layers not displayed; floating cover panels never shown, static covers always visible, arrows always visible; heading token rises to `1.3rem`; blur-sharpen scroll reveal with the central viewport band; project windows become full-screen sheets and multi-column gallery layouts stack.
- **<500px:** A footer rule exists in the stylesheet (stacked block layout) but no footer element exists in the markup; do not add one.
- **Coarse pointers at any width:** No ink toggle; ink runs in automatic Lissajous drift mode (where displayed); blur reveal replaces scale-fade; window dragging disabled.
- Fluid behaviour between breakpoints is simple column reflow; no fluid type scaling is recorded — body copy stays `1rem` at every width.

## What does not exist

- No navigation menu, logo, wordmark header, or hero section; the biography paragraph is the opening.
- No footer, despite footer styles existing in the stylesheet.
- No call-to-action button, despite a fully styled rotating-gradient CTA existing in the stylesheet.
- No search, filtering, sorting, or category navigation for the fourteen projects.
- No separate project detail pages, URLs, or routing; windows are the only detail view.
- No backdrop or modal behaviour for windows; no focus trap; no close-on-outside-click.
- No exit animation for windows, cards, or tooltips beyond the fades listed in §8A.
- No loading spinner, skeleton screen, or preloader; projects render when their data arrives.
- No cookie banner, consent dialog, privacy notice, newsletter form, chat widget, or social feed embed.
- No images of the designer, no portrait, no studio photography; all media is project placeholder panels.
- No testimonials, client logos, awards list, pricing, services list, or contact form.
- No keyboard shortcut other than Escape closing the topmost window.
- No sound, no autoplaying audio, no background music.
- No analytics-visible counters, view counts, or like buttons.

## Build

Build as a single static page with one stylesheet and one script; no framework is required, though a component framework is acceptable if the rendered behaviour matches exactly. Structure: hidden SVG filter definitions for the ink effect; crosshair layer; fixed header with the two toggles; main column with biography section and project section; project data as an in-page array of fourteen objects (title, tags, optional external `.example` URL, gallery items with layout and optional caption) rendered into the list by script, mirroring the data-driven rendering of the reference. Windows, tooltip, and ink layers are created by script.

Implementation notes: use `color-scheme` plus `light-dark()` for theming and persist the theme choice in local storage; drive scroll reveals with two intersection observers (fine-pointer scale-fade with −5% top margin; coarse-pointer blur with −15%/−35% margins) and observe dynamically added cards; throttle crosshair and floating-cover positioning through `requestAnimationFrame`; implement ink as five masked, filtered biography clones with stamp rings at radii 303/90/48/25/13px, 18px minimum stamp spacing, 35-stamp cap, scroll-hide with `scrollend` reveal and 150ms fallback, 100ms resize debounce, and the coarse-pointer Lissajous drift (phase step 0.008 per frame, x = 50% ± 30% width sine, y = 45% ± 22% height cosine at 0.7× rate); cascade windows by 24px with an incrementing z-index from 100; disable window transition while dragging; copy email with the async clipboard API plus textarea fallback and the 1500ms "copied!" hold. All placeholder panels are labelled divs with the project title; video placeholders are labelled panels, not real video elements, unless real muted looping media is deliberately substituted. Keep total hex usage to the seven values in §1, with the dark background in rgb form.

## Verify

- Load in light theme: background near-white, biography readable at `50ch`, native cursor hidden, crosshair square inverts over text, ink bleed thickens biography words along the pointer trail and relaxes away from it.
- Click "disable ink": stamps clear and no new bleed forms; label flips to "enable ink"; re-enable and confirm the trail resumes.
- Click the theme toggle: whole page flips to near-black with warm off-white text, toggle label names the opposite theme, choice survives reload, and a first visit with no stored choice follows the system preference.
- Hover each text link: blur sharpens; hover the email link: "click to copy" tooltip follows at +14px offset; click it: clipboard holds the fictional address and the label reads "copied!" for about 1.5 seconds.
- Scroll slowly: paragraphs and cards below the fold sit at 40% opacity and 0.97 scale, settling to full as they enter; ink layers vanish during scroll and return once scrolling settles.
- Hover a card: card inverts, arrow appears, static cover fades out, floating cover follows the pointer; move across cards and confirm the floating panel swaps cleanly.
- Click three cards: three windows cascade by 24px, each opening with the scale-fade; drag each by its header; resize one; fullscreen one and restore it; re-click an open project's card and confirm it raises instead of duplicating; press Escape repeatedly and confirm windows close topmost-first; close one with its × button and confirm hover empties the square.
- Switch grid → list → grid: rows compact with full borders and visible arrows in list view, cards restore with covers and corner ticks in grid view, active toggle fill follows.
- Resize through 1100px and 700px: grid goes three → two → one columns with correct corner ticks at each step; below 700px the header is static, toggles and crosshair disappear, native cursor returns, covers and arrows are always visible, and windows open full-screen.
- Emulate a coarse pointer: ink drifts on its own in a slow Lissajous path, blur reveal replaces scale-fade, windows cannot be dragged.
- Keyboard only: tab through toggles, links, view toggle, and cards with visible focus; open a window with Enter; close it with Escape.
- Search the build output: no real names, no non-`.example` external links, no external media or font URLs, no cookie banner markup, and no hex values beyond the seven permitted.

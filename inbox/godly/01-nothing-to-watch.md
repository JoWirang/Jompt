---
title: Blank Screen Cinema Atlas
sourceUrl: https://nothing-to-watch.port80.ch
siteType: Landing Page
author: tole
tags: interactive, canvas, film-discovery, dark-ui, data-visualisation
---

# Blank Screen Cinema Atlas

## Role
You are a front-end developer building a single-page interactive film-discovery experience. The whole viewport is the product: a living mosaic of tens of thousands of fictional movie posters that the visitor explores by moving a pointer, rather than by scrolling a conventional page.

## Goal
Recreate the feel of an experimental cinema atlas. A short intro overlay presents the premise and a few display choices; confirming it reveals a full-screen canvas where poster cells swell, part and settle around the pointer like a force-directed Voronoi diagram (with an alternative flexible-mesh geometry). Selecting a poster opens a detail panel; small icon controls open settings, favourites and an about sheet. Everything is dark, quiet and typographic, so the poster artwork carries all the colour.

## Rules
- One screen only: no page scroll, no marketing sections, no footer. The canvas fills the dynamic viewport height at all times.
- All film titles, people, posters and copy are fictional. Poster artwork is shown as labelled placeholder boxes (for example "Poster placeholder — fictional film 1,204") with varied muted colour fills, never real artwork.
- External links and any contact address use `.example` destinations only, e.g. `https://films.example/title/1` and `hello@atlas.example`.
- Do not add a cookie banner, newsletter popup, pricing, accounts, search results page or checkout.
- Motion values come only from the Motion Table below; where it says "not recorded", choose a tasteful equivalent without claiming a measured duration.
- Keep controls keyboard reachable, honour reduced-motion preferences for looping pulses, and keep text legible over the mosaic with translucent dark backings.

# Replica Specification

## §1 Palette and type
Measured palette (seven values maximum): near-black background `#0a0a0a`, off-white text `#fafafa`, raised panel and border grey `#262626`, muted secondary text `#a3a3a3`, and a lime accent `#cbf887` used sparingly on the side-project card, whose deep-green gradient runs from `#0b2020` to `#184739`. Poster cells supply the remaining colour. Type is a humanist geometric sans in the character of a friendly grotesque: black weight (900) italic for the giant intro headline, semibold for labels and buttons, regular for body copy, and a monospace for tiny uppercase eyebrows with wide letter-spacing (about 0.18em). Headline sizes step from roughly 36px on phones to 48px on desktop, always with line-height 1. Corner radius is a consistent soft 0.6rem; buttons and cards use 8–16px radii.

## §2 Intro overlay
On first load a fixed full-height overlay in the background colour covers the canvas. At the top sits a wide, low side-project card (max about 760px): deep-green gradient, hairline lime border at low opacity, a monospace lime eyebrow reading "Latest project", a bold fictional product name, one line of description, and a lime pill button with dark-green text. Below, centred in a column no wider than about 42rem, is the headline: two italic black-weight lines in quotation marks — a wry fictional phrase such as "There is never anything on" — with an animated ellipsis after the closing quote that cycles through zero to three dots. Under it, a settings summary block (preset choices as selectable bordered tiles with a small badge on the active one), then a full-width large primary button labelled "Continue" in off-white with near-black text, gently pulsing with an expanding outline ring. On narrow screens a warning block appears above the button: an amber warning icon, the word "Warning" in semibold, and a line advising that the page is best viewed on a larger device. The overlay scrolls internally if content exceeds the viewport; the page behind it never scrolls.

## §3 Poster mosaic canvas
Behind the overlay, a fixed canvas spans the full width and dynamic viewport height. It renders thousands of poster cells packed edge to edge with thin dark seams. In the default geometry each cell is an organic polygon from a force-directed Voronoi layout; in the alternative geometry a regular grid is distorted into a flexible mesh. Cells near the pointer grow and push neighbours aside with springy physics, so a readable poster-sized region forms under the cursor while distant cells shrink to tiny coloured tiles (the smallest only a few pixels across). Popular titles cluster near the centre. The canvas itself ignores pointer events at the DOM level; pointer position is tracked globally. Scrolling (wheel or pinch) zooms between roughly 1x and 1.5x. A quick shake of the mouse freezes the current focus; returning the pointer to the focused poster resumes browsing.

## §4 Focus title and toolbar
When a poster is focused, its fictional title appears in a fixed block at the top-left (generous padding, larger on desktop), in large semibold type over a translucent dark backing, fading in and out as focus changes; on mobile it sits above the mosaic and fades fully. A compact row of small circular icon buttons is fixed at the top-right on desktop (about 30px each, spaced a few pixels apart) for settings, favourites, about and an external link. On phones the controls collapse to two icon buttons pinned to the bottom-left and bottom-right corners. Icons are simple line glyphs (sliders, heart, info, arrow-up-right) in off-white.

## §5 Detail panel
Clicking a poster selects it and slides in a detail sheet: from the right as a tall panel (about two-fifths of the width on landscape desktops, with sensible minimum and maximum widths) and from the bottom as a sheet in portrait. A translucent dark backdrop (background colour at about 80% opacity) fades in behind it. Inside: a large poster placeholder box, the fictional title in bold, a one-line tagline clamped to one line on desktop, and a row of small pill actions (favourite toggle, add custom link, external database links to `.example` URLs). Meta information — year, genres, audience rating as a percentage — appears as small muted text and chips. A small round close button and a "jump to this poster" button sit at the panel's top-right. Clicking the selected poster again, pressing Escape, or using the close control dismisses the panel.

## §6 Settings, favourites and about sheets
Settings opens as a similar sliding sheet with grouped controls. Preset tiles offer named display moods with one-line descriptions ("Clean edges and subtle shading keep posters in focus", "Curved rims and shadows give each poster a recessed look", "A looser layout with more dramatic movement"), plus geometry choices (organic cells versus flexible grid) and rendering-engine choices with "State of the art" and "Fallback" captions. Below, a three-column fieldset groups toggles: View (bright mode — switch to a light background; fullscreen on desktop only), Rendering (fast depth — simplify depth effects for smoother motion; full resolution — keep full detail during motion), and Tools (developer statistics, show cell seeds). A mesh-rounding slider with a numeric input appears when the mesh geometry is active. The sheet footer holds "Close" on the left and "Reset" plus "Replay Intro" outline buttons on the right. The favourites sheet lists saved films as rows (small poster placeholder, title, tagline, pill actions, remove and jump buttons) or an empty state reading "No favourites", with "Close" and "Clear favorites" in the footer. The about sheet is an accordion of short essays: the premise (a century of cinema, 50,000 popular fictional films, most popular near the centre), controls (click to select, scroll to zoom, keyboard arrows move focus, a key switches preview/select modes, Escape goes back — shown with a small keyboard diagram), and a technical summary of the force simulation, geometries, GPU rendering and poster texture atlases, ending with data credits and a non-commercial note.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / idle | Ellipsis after intro headline | Cycles "", ".", "..", "..." via stepped content keyframes, infinite | 1000 | steps(1, end), linear |
| Idle, intro visible | Continue button outline ring | Expanding pulse: opacity 0 → peak at 30% → 0 by 90%, scaling to about 1.026 × 1.4, infinite; disabled under reduced-motion | 2400 | ease-in-out |
| Intro confirm / dismiss | Intro overlay and its top card and bottom block | Opacity fade (overlay container itself uses a 700ms transition; card and button block fade over 500ms) | 500–700 | cubic-bezier(0.4, 0, 0.2, 1) |
| Focus change | Focus title block (mobile) | Opacity fade | 700 | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / selection | Preset tiles, buttons, links | Colour, background and border colour transitions | 150 | cubic-bezier(0.4, 0, 0.2, 1) |
| Toggle switch | Switch thumb | Horizontal translate between off and on positions | 150 | cubic-bezier(0.4, 0, 0.2, 1) |
| Badge appear / clear | Small corner badge on preset tile | Opacity fade | 300 | cubic-bezier(0.4, 0, 0.2, 1) |
| Accordion / expanding region | Height-animated container | Height transition with will-change hint | 300 | cubic-bezier(0, 0, 0.2, 1) |
| Open sheet | Detail / settings / favourites / about panel | Slides in from the right (landscape) with backdrop fading in | 500 | cubic-bezier(0.32, 0.72, 0, 1) per script literal |
| Close sheet | Panel and backdrop | Slides back out to the right, backdrop fades out | 500 | cubic-bezier(0.32, 0.72, 0, 1) per script literal |
| Switch settings tab/panel | Settings sheet body | Height animates between panel heights while opacity dips to 0.45 and returns | 200 | cubic-bezier(0.22, 0.75, 0.35, 1) |
| Pointer move | Poster cells around cursor | Force-simulation growth, displacement and settling of neighbouring cells | not recorded | not recorded |
| Wheel / pinch | Whole mosaic | Zoom in and out | not recorded | not recorded |
| Mouse shake | Focused poster | Focus freezes; resumes when pointer returns | not recorded | not recorded |
| Poster click | Selected cell and camera | Focus moves to the chosen poster | not recorded | not recorded |

## Responsive
Desktop (1440×900): intro column centred at about 42rem, side-project card up to 760px, icon toolbar top-right, detail sheet docked right at roughly 40% width in landscape. Breakpoints follow a standard scale (40rem, 48rem, 64rem, 80rem, 96rem) plus orientation queries: portrait and narrow layouts turn sheets into bottom sheets, hide the fullscreen toggle and the mesh-rounding slider, and drop the quotation marks around the intro headline. Mobile (390×844): the warning block appears in the intro, controls move to the bottom corners, the focus title fades over the mosaic, and larger posters with simpler effects are the default preset. The mosaic always fills the dynamic viewport height; only the intro overlay and sheet interiors scroll.

## What does not exist
There is no conventional homepage, hero marketing copy, navigation menu, search box, genre filter bar, pricing, sign-up, account area, comments, reviews section, blog, or footer with sitemap links. There is no cookie banner and no newsletter capture. Posters never link straight out to a shop; external references live only inside the detail panel as `.example` links. If a feature is not described above, do not invent it.

## Build
Build a single-page app with a full-screen canvas layer and DOM overlays above it. Generate a few thousand fictional poster records (title, year, genres, rating, tagline, placeholder hue) and lay them out with a force simulation driving Voronoi cells, or a distorted-grid mesh as the alternative geometry; render poster placeholders as coloured cells with the title drawn only when a cell is large enough. Implement pointer tracking with a focus radius, wheel/pinch zoom clamped near 1–1.5x, click-to-select with Escape to deselect, arrow-key focus movement, and a preview/select mode toggle. Persist settings and favourites in local storage. Sheets are fixed panels with a fading backdrop; toggles, tiles and sliders are native-feeling controls with the transitions in the Motion Table. Provide a graceful error state (centred message, reload button, copy-details and report actions) if graphics initialisation fails.

## Verify
Check at 1440×900 and 390×844: the intro overlay covers the canvas, the ellipsis cycles every second, the Continue button pulses and dismisses the overlay with a fade, the mosaic fills the viewport with no page scroll, moving the pointer swells nearby posters, clicking one opens the detail sheet from the correct edge, settings/favourites/about sheets open and close with the backdrop fade, toggles slide in 150ms, the mobile warning and bottom-corner controls appear only on narrow screens, and reduced-motion disables the pulse. Confirm no real film titles, artwork, brand names or non-`.example` links appear anywhere.

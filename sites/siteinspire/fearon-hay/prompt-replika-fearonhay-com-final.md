# Forma Studio 47 — Architecture Practice Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, photo-led architecture portfolios exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Forma Studio 47 (formastudio47.example), a fictional architecture practice, as one `index.html` with two views: the homepage (one full-screen house photograph) and the menu page (hash route `#/menu`), which opens when the visitor scrolls down from the homepage. English copy verbatim. Tab title "Forma Studio 47".

## Rules
- Copy text verbatim. Only four project titles were observed — do not add a fifth.
- Add nothing: no headline, body copy, cookie banner, newsletter, badges, arrows or decoration. Do not build pages for the navigation links.
- The menu is a page of its own, not an overlay.
- Hover on the logo and menu icon shows no change; keep hover inert.
- Motion durations only as measured: hero fade 0.4s, white curtain 0.6s, project fade/slide-in 0.5s. Everything else "not recorded".
- Photographs become CSS-gradient placeholders; the two unobserved project photos stay generic placeholders.
- Colours: white background, dark grey text (#4c4c4c), pale grey (#999) secondary. Generic serif for titles and navigation, generic sans-serif for UI.
- No audio, no video. Only desktop was observed.

---

# Replica Specification

## §1 Identity
Name "Forma Studio 47" (Forma Studio 47 Architects); architecture practice portfolio. No H1 in the homepage HTML.

## §2 Homepage hero
A single full-bleed photograph filling the screen: dark modern house with a flat roof, green yard, trees and a pale sky. The only text is "Forma Studio 47" in white, plain lettering, at centre-left. A three-line menu icon at top right. The photograph fades in from blank white on load. Scrolling down opens the menu page.

## §3 Menu page — header and navigation
"Forma Studio 47" at top left. Navigation down the left side in plain dark serif (22–25px): "Work", "Residential", "Commercial", "In progress", "The Practice", "Contact", "Search".

## §4 Menu page — project tiles
In the main area, in order:
1. "Mosslake Ridge" — photo of a green hill.
2. "Cloistered House" — photo of a palm-tree terrace.
3. "Kingsfield Warehouse" — photo content not observed.
4. "Matarua Inlet House" — photo content not observed.
Tiles start as pale grey-white blocks with only a thin strip of photo; the photographs fade and slide in (translateY 10px → 0) once the visitor scrolls. Project titles 22px.

## §5 Menu page — bottom left
"hello@formastudio47.example" and "social", pale grey.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Hero photo fades in from blank white | load, homepage | Verified | 0.4s opacity; curtain 0.6s |
| 2 | Project photos fade/slide in from grey-white blocks | scroll, menu page | Verified | 0.5s opacity/transform |
| 3 | Hover on logo and menu icon | hover | Not observed (no change) | not recorded |

## Responsive
Only desktop observed. Under 769px the navigation sits above the tiles and tiles go to one column; project titles 18px.

## What Does Not Exist
Homepage headline or body copy, cookie banner, more than four projects, pages behind the navigation links, forms, login, hover effects.

## Build
One `index.html`, inline CSS and JS. A white curtain fades out on load (0.6s) and the hero fades in (0.4s). Wheel/scroll down on the homepage switches to `#/menu`; the menu icon also opens it. IntersectionObserver triggers the tile reveal.

## Verify
- Homepage shows only the photograph, "Forma Studio 47" and the menu icon.
- Menu page shows seven navigation links, four tiles, email and "social".
- No external requests; reduced motion shows everything at once.

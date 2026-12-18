# Tomasz Novak — 3D Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds immersive one-canvas portfolios: a loading screen, a sound gate, a full-screen 3D-style scene framed by torn paper edges, and fixed header and footer strips.

## Goal
Build a 1:1 replica of the Tomasz Novak home page (fictional, https://tomasznovak.example): the portfolio of a creative developer ("FROM BRAZIL TO JAPAN") presented as a single full-screen scene. One `index.html`, home page only. Copy verbatim, including the Japanese strings.

## Rules
- Palette (estimates): black #000000 scene, torn cream paper edges #E8DCC8, red #E30613 (3D character, brush underline), white #FFFFFF text.
- Type: brush-script style display heading (large outlined "Tomasz Novak"), small monospace labels, logo "Tomasz Novak" with "トマシュ". Generic font stacks.
- No WebGL, no `<video>`, no `<audio>`: the 3D character is a CSS/SVG red figure; floating project screens are CSS panels. The sound gate only dismisses (both buttons enter silently). No cookie banner, no external resources.

---

# Replica Specification

## §1 Identity
Tomasz Novak, creative developer portfolio (web design, no-code, 3D). Desktop observed. Every reload returns to "Loading" and the sound gate.

## §2 Loading
Black screen "Loading" with a red brush underline.

## §3 Sound gate
"CLICK TO ENABLE SOUND" with "Enter with sound" / "Enter without sound" (speaker icon).

## §4 Fixed header strip
Logo "Tomasz Novak" + "トマシュ"; nav "CASES", "ABOUT", "お問い合わせ"; live clock labelled "JP" (Asia/Tokyo, e.g. "02:54"); "SOUND ON"; button "MENU".

## §5 Hero scene
Black with torn cream paper edges top and bottom. Large outlined "Tomasz Novak", "トマシュ", "Creative Developer", "WEB DESIGN / NO-CODE / 3D", "SCROLL TO EXPLORE" with a scroll arrow, a red 3D character at the centre. Side label "Honors — SOTD 3x".

## §6 Scroll: ring of project screens
Scrolling adds no new sections: the camera zooms out, the character shrinks inside a ring of floating project screens "HARBOUR CITY", "KODAMA", "AMBER ALLEY", "Sushi Sakura".

## §7 Fixed footer strip
"CONTACT", "©2025 Tomasz Novak", "FROM BRAZIL TO JAPAN", "hello@tomasznovak.example", "X — @TOMASZ_WEB", "INSTAGRAM — @TOMASZNOVAK.WEB", "HONORS — TOMASZ-NVK".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | "Loading" with red brush line | Shows before the sound gate | Verified | not recorded; stand-in 1.2 s |
| 2 | Load | Sound gate | Waits for a choice | Verified | — |
| 3 | Scroll | Scene | Zoom out, character shrinks into a ring of project screens | Verified | scroll-linked |
| 4 | Time | "JP" clock | Ticks live | Verified | every second |
| 5 | Click | "MENU" | Overlay | Not verified | not recorded |
| 6 | Hover | Links | Colour / opacity | Not verified | 0.2 s / 0.3 s |

## Responsive
Not verified; keep strips fixed and scale the scene with vmin units.

## What Does Not Exist
No prices, no video, no carousel, no marquee, no pop-up, no cookie banner.

## Build
Single self-contained `index.html`, inline CSS/JS; a tall scroll track with a sticky scene driving the zoom; `prefers-reduced-motion` skips the loading screen and keeps the scene static.

## Verify
Copy verbatim; no external requests; gate dismisses; scroll zooms the scene; clock ticks.

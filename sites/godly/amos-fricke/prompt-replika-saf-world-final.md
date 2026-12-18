# Forma Studio Plus — Studio Portfolio Entry Gate (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a minimal, monochrome studio portfolio exactly as a visitor's browser rendered it: a black screen with a single entry gate.

## Goal
Build a 1:1 replica of what was visible at https://formastudioplus.example (studio / portfolio, English). The site never opened past its entry gate during observation, so the build is the gate itself. One self-contained `index.html`.

## Rules
- Build only what was visible on screen; content found only in page code is listed below for reference and is not rendered.
- Colours in words: pure black background, white text, a thin white outline and a thin white progress line. No other colours.
- Plain spaced-out sans-serif, small and light. Generic font stacks only, no external fonts, no `<video>`/`<audio>`, no external requests.
- No visible ENTER button. No cookie banner (the small notice under the gate is part of the gate itself). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Forma Studio Plus. Studio / portfolio. Observed 27 Nov 2026 on a desktop viewport (1919×998). Homepage loaded twice; the gate never opened.

## §2 Entry gate (whole viewport)
- Full-screen solid black, nothing scrolls.
- Centred horizontal rectangle with a thin white outline.
- Inside, left: "Forma Studio Plus" in small spaced capitals.
- Centre of the rectangle: a small outlined circle, static.
- Along the bottom edge of the rectangle: a thin progress line.
- Below the gate, very small: "By entering you agree to the use of cookies and third-party services."

## §3 Second page
A project page ("MERIDIAN MOTORS MODEL NEUTRAL III MOTION — Forma Studio Plus") reached by direct address showed the identical gate with only "Forma Studio Plus" visible.

## §4 Page-code only (not rendered)
Buttons "ENTER", "PLAY PAUSE", "More", "Next", "Prev"; links "Back", "NEXT PROJECT"; headings "PROJECTS", "Forma Studio Plus"; 29 project lines such as "MERIDIAN MOTORS MODEL NEUTRAL III MOTION", "GLOSSWELL YOU", "NOWHERE — 2025", "SQUAREPLOT — A TALE OF TWO CITIES", "NIKO — WINNERS STAY", "YELLOW DOT — BRAND IDENTITY", "XERO COPY — SET THE PAGE FREE", "LUFTWING — DISCOVER A NEW WORLD".

## §5 Measured CSS (reference only)
Black and white tokens only; dominant font size 12px; transitions .35s and .55s with cubic-bezier(.22, 1, .36, 1); keyframes blink, blinkSubtle, progress, pulse (.8s linear infinite); breakpoints 640px and 480px. None of these could be mapped to a visible motion.

## §8A Motion Table
| # | Element | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Thin progress line grows from about one third to nearly full width, then stops | Load, entry gate | Not observed as animation (loading indicator) | not recorded |
| 2 | Small circle in the gate | Load | Not observed (static) | not recorded |

Documented: 0 animations. Not observed: 2.

## Responsive
Only desktop was checked. Keep the rectangle centred and shrink it to about 82% of the viewport width on narrow screens.

## What Does Not Exist
Visible header, menu, footer, hero, project grid, prices, loader graphic, cookie banner, pop-ups.

## Build
Inline CSS and a small JS simulation of the loading line (one third to about 97%, then stop). Under reduced motion, show the line at its final width.

## Verify
Black screen, outlined rectangle, title left, circle centre, progress line, notice below; no ENTER visible; no external requests.

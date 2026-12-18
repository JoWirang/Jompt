# FORMAT — Interactive Lesson on Format as a Design Tool (RelayFlow North × LSS)

## Role
You are a senior creative front-end developer who specialises in scroll-driven editorial sites with pinned, stacked cards and strict black-and-white typography.

## Goal
Build a 1:1 replica of "FORMAT", a single-page interactive lesson by the fictional studio RelayFlow North for its Layout Study Series (LSS). The page teaches how shape, proportion and boundary change a design. It is both the lesson and the demonstration: four formats (Vertical, Horizontal, Circle, Triangle) and one Complex combination are revealed as a scroll sequence of cards that slide over one another.

## Rules
- Reproduce only what is specified here. Do not add navigation menus, clickable format explorers, aspect-ratio controls, episode lists, season lists or a percentage loader. None of those exist.
- Strictly monochrome: black, near-black, white and light grey. There is NO saturated accent colour anywhere.
- One sans-serif family for the whole page (no serif, no mono). The font name is not known; use a heavy grotesque such as Inter / Archivo at weight 900 for display and 400 for body.
- No hex codes were published; the values in §3 are faithful approximations.
- All motion is driven by scroll position and must be fully reversible when scrolling back up. Nothing loops on a timer.
- Photographs are muted grey, grainy, abstract (cloud / smoke textures). Use CSS gradients / noise placeholders, never real images.
- Respect `prefers-reduced-motion`: disable pinning transforms and parallax and show the sections stacked statically.

---

# Replica Specification

## §1 Identity
- Project name: **FORMAT** (giant wordmark).
- Credit line: "Format —" / "RelayFlow North and LSS" / "Special Project" / "This project is a part of Grids Season by Layout Study Series".
- Footer credit: "©2026. Format — RelayFlow North and LSS" / "Designed by RelayFlow North".
- Concept line (meta description only, not shown as a headline): "FORMAT is an interactive RelayFlow North × LSS Special Project exploring format as a design tool. Discover how different shapes, proportions, and boundaries can change the way we design."
- Tone: experimental, didactic, gallery-like.

## §2 Site Map
Single page, no routes. Sections in scroll order: Header (persistent) → Hero → Format 1 Vertical → Format 2 Horizontal (+ Rounded, + Special variants) → Format 3 Circle → Format 4 Triangle → Complex Formats strip → Big Idea / Advice → Footer wordmark.

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--black` | `#000000` | Hero, disc field, advice and footer grounds |
| `--ink` | `#0A0A0A` | Text on white cards, black shapes |
| `--white` | `#FFFFFF` | Format cards, wordmark on black |
| `--grey` | `#9A9A9A` | Secondary labels, numbering, credits |
| `--photo` | `#6E6E6E → #C9C9C9` | Muted abstract photo placeholders (grainy gradient) |
Backgrounds alternate: black hero → white cards → black disc → white cards → black advice / footer.

## §4 Typography
- One sans-serif family throughout.
- Wordmark "FORMAT": weight 900, uppercase, fills the full page width, roughly one third of viewport height (`font-size: ~26vw; line-height: .8; letter-spacing: -0.04em`).
- Format names ("Vertical", "Horizontal", "Circle", "TRIANGLE"): very large display, weight 800–900, `clamp(64px, 10vw, 180px)`.
- Numbered sub-headings ("1.1 Usage"): 28–36px, weight 700.
- List items and body: 15–17px, weight 400.
- Labels / credits: 11–12px, uppercase, light grey, tracking 0.04em.
- Spaced display lines in §7.7 are set with letter-spacing ~0.35em.

## §5 General Layout
- Full-bleed sections, each at least 100vh, most pinned (`position: sticky; top: 0`) so the next card slides over it.
- Inner gutters 24–32px; a 12-column grid inside cards.
- Persistent header: small credit block top-left, two pill buttons top-right ("Notes Mode", "My 6 y.o. Daughter's Version"), 1px outline pills, 11px uppercase.
- Persistent bottom strip with the footer credit, 11px grey.
- Header text uses `mix-blend-mode: difference` so it stays readable over both black and white grounds.

## §6 Section Order
1. Header (fixed) 2. Hero 3. Vertical 4. Horizontal 5. Horizontal (Rounded) 6. Horizontal (Special) 7. Circle 8. Triangle 9. Complex strip 10. Big Idea / Advice 11. Footer wordmark.

## §7 Per-Section Spec
### 7.1 Hero
Black ground. Giant white "FORMAT" across the full width near the top. A thin vertical white bar (about 6px × 40vh) and a small three-dot dial (dots small / medium / large on a circular track, ~64px) at bottom right. Large empty black space below the wordmark. No other headline.

### 7.2 Format 1 — Vertical
White card that rises from below to cover the hero. Heading "1 (Format) Vertical". Left: tall narrow grey abstract photo (about 4:9). Right: text column with four blocks:
- 1.1 Usage — Mobile Design / Poster Design / Editorial Design
- 1.2 Geometry — Vertical Ratio / Linear Edges / Defined Corners
- 1.3 Perception — Visually Taller / Narrow Focus / Tight Tension
- 1.4 Balance — Central Gravity / Stable Layout / Strong Axis
Small three-dot dial on the right. No prose paragraph.

### 7.3 Format 2 — Horizontal
White card. Heading "2 (Format) Horizontal". Body: "A horizontal format feels stable and grounded, built on a long axis with four clear 90-degree corners." Above the text, a very wide empty black box (about 21:6) with a small grey photo at its left edge. Large outlined "HRZNTL" treatment, scattered markers "(P) (B) (G) (U)", index "2.1 / 2.2 / 2.3 / 2.4". Blocks:
- 2.1 Usage — Desktop Design / Poster Design / TV & Films
- 2.2 Geometry — Strong Horizontals / Defined Corners / Wide Ratio / Desktop / Screens
- 2.3 Perception — Visually Wider / Broad Focus / Calm Feel
- 2.4 Balance — Stable Layout / Strong Baseline / Grounded Feel
Then two variant cards: "2.1 (Format) Horizontal (Rounded)" with body "A horizontal format with rounded corners keeps the same stability, but softens the edges, making the layout feel friendlier." and a wide black box with large radius; and "2.3 (Format) Horizontal (Special)" with the same 2.1–2.4 structure and a black box with one clipped corner. Keep the 2.1 → 2.3 numbering gap exactly.

### 7.4 Format 3 — Circle
Black field. Heading "3 (Format) Circle". A large white disc in the centre (~60vw) with "(Format)" repeated around its perimeter as ring text; a small square grey photo overlaps its bottom-left edge. Two facing panels: "SIDE A — CIRCLE FORMAT IS CENTERED / CALM AND SMOOTH / CURVED EDGES / NO SHARPNESS" and "SIDE B — CIRCLE FORMAT IS CENTERED / CALM AND SMOOTH / CURVED EDGES / NO SHARPNESS". Word column: "TRANSFORMATIVE / PROGRESSIVE / DIRECTIONAL / UNSTABLE / COMPLEX / ANGLES (3)".

### 7.5 Format 4 — Triangle
White card. Heading "4 (Format) TRIANGLE". A large black downward-pointing triangle with a white outline; copy inside/below: "Triangle is a format that creates direction and movement, adds visual tension, and brings a dynamic, energetic structure to any composition." Word column: "TRANSFORMATIVE / PROGRESSIVE / DIRECTIONAL / UNSTABLE / COMPLEX / ANGLED (4)".

### 7.6 Complex Formats
Horizontal strip repeating "(Format) (Vertical) (Horizontal) (Circle) (Triangle) (Complex)" many times, then "4 (Triangle)" and a large black composite shape (circle + square + triangle) below. No prose.

### 7.7 Big Idea / Advice
Black ground. Giant spaced white line "THE FORMAT IS PART OF THE BIGGER IDEA (0)". Then "(Advice)" twice with "(1) SPLIT FORMAT INTO SMALLER" and "(2) MAKE THE EDGES WORK", all set with wide letter-spacing. Two tall white cards below. A small line: "Click... / Clack... / click,clack,click... / click,clack,click...".

### 7.8 Footer
Credit strip, then the giant white "FORMAT" wordmark across the full width on black (same as the hero).

## §8 Components & Interactions
- Sticky card stack: each section is `position: sticky; top: 0` inside a tall wrapper, so the next card slides up over the previous one.
- Parallax: photos move at about 0.8× and text columns at 1× scroll speed inside each card.
- Dot dial rotates with scroll progress (about 360° over the whole page).
- Circle disc scales from ~0.6 to ~2.2 of the viewport width while its section is pinned, then the Triangle card covers it.
- "(Format)" ring rotates with scroll.
- Marquee strips translate on X in proportion to scroll (the advice line moves the opposite way).
- Pill buttons are visual only; their behaviour is unknown, so give them a hover invert and nothing else.

### §8A Interaction table
| ID | Element | Trigger | Effect | Reversible |
|---|---|---|---|---|
| A1 | Hero / Vertical | scroll | Hero pinned, white Vertical card rises over it | yes |
| A2 | Dot dial | scroll | Dots rotate around a centre | yes |
| A3 | Format cards | scroll | Each card covers the previous one; photos parallax | yes |
| A4 | Circle disc | scroll | Disc grows to beyond the viewport; ring rotates | yes |
| A5 | Text strips | scroll | Strips translate sideways | yes |
| A6 | Triangle | scroll | Triangle scales / slides into view | yes |

## Responsive
Only desktop (1920 wide) was observed. Below 900px: disable pinning, stack photo above text, reduce the wordmark to `30vw`, set the disc to 90vw, and wrap the advice lines.

## What Does Not Exist
No nav menu, no loader or percentage counter, no cookie banner, no format explorer controls, no season or episode list, no forms, no colour accent, no video.

## Build
A single self-contained `index.html` with inline CSS and vanilla JS (one `requestAnimationFrame` scroll handler writing CSS custom properties). No external images or libraries.

## Verify
- Scrolling down and back up restores every state exactly.
- No colour other than black, white and greys appears.
- All quoted copy above appears verbatim, including the 2.1 → 2.3 gap.
- `prefers-reduced-motion` shows a static stacked page.

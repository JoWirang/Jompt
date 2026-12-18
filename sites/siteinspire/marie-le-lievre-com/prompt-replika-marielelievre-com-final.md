# Lina Bergstrom Co — Painter Portfolio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, white, gallery-style artist portfolios exactly as observed.

## Goal
Build a 1:1 replica of Lina Bergstrom Co (linabergstromco.example), a fictional painter's portfolio. One `index.html` with two views: the painting grid (home) and one artwork view "stake-holder-packed" (hash route `#/stake-holder-packed`), opened by clicking that painting. English copy verbatim.

## Rules
- Only three texts were legible: "Lina Bergstrom Co", "Filter" and one caption. All other body/caption text showed as blurred grey blocks: render them as empty grey bars, never invent text.
- White page; "Lina Bergstrom Co" and "Filter" in blue (#25408F); captions near-black (#1e1e1e), partly italic. Paintings in muted colours: pale paper, dark blue, pink accents (CSS gradient placeholders). Generic sans stack.
- No cookie banner, no loader in the build. The Filter menu never opened: no hover effect, no menu.
- Caption on hover appears as an instant swap, only on the painting whose caption was observed.
- Motion is otherwise unverified; build the settled state. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Lina Bergstrom Co", painter / gallery portfolio. Language English.

## §2 Header (fixed)
"Filter" small, top left; "Lina Bergstrom Co" large capital sans with a lower-case feel, top right. Both stay put while scrolling.

## §3 Painting grid
Grid of paintings filling the page under the header, muted colours. Under each painting, blurred grey caption blocks. Hovering the observed painting shows: "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" (italic title), which disappears when the cursor leaves.

## §4 Artwork view
The painting large and centred on white; caption bottom left: "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm". Header stays. Return to the grid via the brand.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Whole page | Blank white then painted page | not verified | not recorded |
| 2 | Hover | Grid painting | Caption appears below | not verified (instant swap) | not recorded |
| 3 | Hover | "Filter" | No change, no menu | not verified | — |
| 4 | Scroll | Brand + Filter | Stay fixed / sticky | not verified | — |
| 5 | Click | Artwork view | Image appears after blank state | not verified | not recorded |

## Responsive
Desktop only observed. Brand shrinks to about half size and the grid to two columns under 768px.

## What Does Not Exist
Cookie banner, filter menu, other captions or titles, footer copy, forms, login.

## Build
One `index.html`, inline CSS/JS, hash routing, gradient painting placeholders, grey bars for unreadable text.

## Verify
Only the three legible texts appear; hover caption only on the observed painting; artwork view shows the same caption bottom left; no external requests.

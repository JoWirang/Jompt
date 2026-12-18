# Sable Goods — Architectural Furniture as a Panning Grid (1:1 Replica Prompt)

## Role
You are a front-end developer who builds gallery-like furniture stores: a thin elegant serif, a pale gridded canvas of product tiles that pans, and a quiet bar of controls.

## Goal
Rebuild Sable Goods (sablegoods.example), a fictional furniture and interior design shop in the fictional city of Port Solano, as one `index.html` with two hash-routed views: Home and Products.

## Rules
1. Copy text verbatim. The homepage has no headline, section or footer; scrolling only pans the grid, and products repeat.
2. Product photos are labelled placeholders (solid brown tile before they arrive).
3. No menu panel, cookie banner, form or login.
4. The loading screen appears on every load and closes without an exit animation.

---

# Replica Specification

## §1 Palette and type
Cream #F7F4EF with a faint grid, dark brown #4A2214, browns #6F402D / #88583C, tans #BC9B7C / #D7C6B3; near-black brown loader with a cream wordmark. Thin serif for wordmark and product names; italic serif for the "Home" pill and filters; small plain text for clock and percentage. Radius 0.5rem.

## §2 Loading screen
"An architectural approach to design", "Port Solano", "(Loading)", "( 1 0 )".

## §3 Home
Header: "Sable Goods", centred "Home" pill (and a "Products" link), live clock and "Port Solano". Full-viewport product grid on the pale ground. Hovering a chair shows "Grove Armless Chaise" under the cursor. Bottom bar: "All / Sleep / Live / Eat / Work", "[ + | - ]", "50%".

## §4 Products
"Products", "Filter +", "(w.) (r.)", "Feed | Grid", "(34)" clipped at the top edge, "All Products": "(01) Rowan Cocktail Tables", "(02) Grove Lounge Chair", "(03) Grove Armless Sofa", "(04) Grove Armless Chaise", "(05) Lark Lounge Chair", "(06) Morland Dining Table", "(07) Morland Dining Chair", "(08) Morland Dining Side Chair", "(09) Halden Coffee Table", "(10) Halden Console Table", "(11) Grove Bench", "(12) Grove Bed", "(13) Grove Bedside Table", "(14) Grove Dresser", "(15) Morland Console Table".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Clock updates (6:59 → 7:02 observed) | time | re-read every 5s | verified |
| 2 | Tiles blur in | load | transitions .25–.8s | not verified |
| 3 | Grid pans | scroll | follows scroll | not verified |
| 4 | Name label follows the pointer | hover | instant | not verified |

## Responsive
Only desktop observed; on phones the grid pans with fewer columns and the bar wraps.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loader delay, no blur.

## Verify
- Scrolling pans the grid; filters dim other tiles; "+" and "-" change the percentage.

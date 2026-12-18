# Final Prompt — 1:1 Replica of Solstice Works Press

## Role
You are a senior creative developer rebuilding **Solstice Works Press** — a one-page DeFi protocol site built as a fly-through of a painted mountain landscape — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the single scroll journey 1:1 in copy, colours, layout, components and scroll motion — without adding, removing or "improving" anything. Copy text verbatim with normal spacing. Do not build the sticky percentage loader. There is no second page, no login and no form. Replace the painted landscape with layered CSS/SVG mountain planes (NO `<video>`, NO WebGL, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`.

## Rules
- Brand identity uses ONLY `Solstice Works Press` and its white diamond mark.
- `Launch App` is not a link: on hover its label becomes `Coming soon`.
- Preserve every hex value and §8A row verbatim.

---

# Replica Specification — Solstice Works Press

- **URL:** `https://solsticeworkspress.example`
- **Site type:** DeFi protocol — trading, lending, zero-interest borrowing from single-sided pools
- **Language:** English
- **Observation:** 27 Nov 2026, desktop, two loads, full scroll, diamond nav tested on sections 3–5.

## 1. Identity
- Site name: Solstice Works Press (white diamond logo)

## 2. Site Map
| Page | Status |
|---|---|
| Home (one scroll journey) | Loaded |
| Telegram / Twitter (X) | External, not opened — inert |

## 3. Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--color-dark-green` | `#203727` | Loader, closing background |
| `--color-light-green` | `#E0FFAB` | `Launch App` pill, active diamond |
| `--color-light-green2` | `#BCCCA2` | Muted green |
| `--color-dark-link` | `#516E5A` | Link green |
| `--color-dark-link-2` | `#62866D` | Link green hover |
| `--color-white` | `#FBFFF4` | Text |
| `--color-black` | `#333338` | Text on pills |
| Pale blue sky / lavender | `#CFE3F2` / `#D9D3F0` (estimates) | Rotating section backdrops |

## 4. Typography
- Display: `"Feature Display", "Playfair Display", Georgia, serif` — giant white OUTLINED letters (stroke only).
- Body: `"Britti Sans", "Helvetica Neue", Arial, sans-serif`, plain white.
- `--h1: max(80px, calc(var(--content-unit) * 200))`.

## 5. General Layout
- Five small diamond outlines on the left edge (active one filled light green); thin white vertical progress line on the right edge.
- `Launch App` pill top-right.
- Sections stacked along a pinned landscape fly-through; headings fade/blur in and out.
- Closing: landscape inside a big diamond frame on dark green; `Launch App` fades in at the centre.

## 6. Section Order
1. Hero · 2. One Pool — Swap. Lend. Borrow. · 3. Where liquidity Flows · 4. Made for everyone + 4 cards · 5. One Pool — Every Function · 6. Closing diamond · 7. Footer

## 7. Per-Section Spec

### Hero
Painted green mountains, pale blue sky; outlined `DeFi at Peak.`; `Scroll to start`; `Launch App` pill top-right.

### One Pool — Swap. Lend. Borrow.
`One Pool` — `Swap. Lend.` / `Borrow.` — `Solstice Works Press unifies trading, lending, and borrowing through single-sided liquidity pools.`

### Where liquidity Flows
`Where liquidity` — `Flows` — `Smoother execution, more efficient markets, and better capital use across the system.`

### Made for everyone
`Made` — `for everyone` — cards:
- `LPs` — `Deposit one asset and earn from swaps, borrowing, and internal arbitrage.`
- `Borrowers` — `Access capital through single-asset collateral and a borrowing model built for changing markets.`
- `Traders` — `Get better execution with direct swaps, cleaner routing, and more efficient markets.`
- `ReDeFined` — `A new model for deeper, cleaner, and more efficient liquidity.`

### One Pool — Every Function
`One Pool` — `Every Function` — `Building a more capital-efficient foundation for on-chain markets.`

### Closing + footer
- Landscape enters a big diamond frame on `#203727`; `Launch App` fades in at the centre.
- `Stay close to the summit` · `Climb with Solstice Works Press` · `Telegram` · `Twitter (X)`. No copyright line.

## 8. Components & Interactions
- `.button { transition: color .25s ease-in-out }`; label span swap `250ms ease-out`.
- Diamond nav click flies to that section (smooth scroll).

### §8A. Motion — Per-Animation Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Loader % 0 → 100, sticks until scroll | Load | Verified — NOT built | not recorded |
| 2 | Landscape fly-through, blur while moving, right progress line | Scroll | Verified | not recorded; scroll-driven |
| 3 | Headings fade + blur in/out between sections | Scroll | Verified | not recorded; stand-in 600ms |
| 4 | Landscape into diamond frame, `Launch App` fades in | Scroll to end | Verified | not recorded; scroll-driven |
| 5 | `Launch App` → `Coming soon` | Hover | Not verified | 250ms ease-out (CSS) |
| 6 | Diamond nav jumps/flies to section | Click | Verified | not recorded; smooth scroll |

## Responsive
- Breakpoint `992px`: under it hide the diamond nav labels and shrink headings to `14vw`.

## What Does Not Exist
- No loader in the build, no second page, no login, no forms, no copyright line.

## Build
- One `index.html`, inline CSS/JS; respect `prefers-reduced-motion`.

## Verify
- Active diamond tracks the current section; progress line grows; hover swaps the label.

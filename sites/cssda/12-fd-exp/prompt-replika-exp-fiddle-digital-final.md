# Halcyon Co Works — Experimental Portfolio Hub (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and creative front-end developer. You rebuild the Halcyon Co Works experiment hub (halcyoncoworks.example) 1:1: layout, copy, colours, card carousel, view toggle, theme switcher and continuous motion — without adding or "fixing" anything.

## Goal
One self-contained single-page app: a fixed top bar, a large "Halcyon Co Works" heading, a horizontally drifting row of dark experiment cards that can be toggled into a scattered drifting grid, an in-page ABOUT panel, and a fixed footer with a rotating "… HUB" word and a BLACK / RED / GREEN / YELLOW / BLUE theme strip. All hex values are visual estimates.

## Rules
- Copy text verbatim, including card codes ("TT GRD", "GRL FLX"…) and the Japanese label "エクス".
- Do not invent short card descriptions, cookie banner copy, ABOUT copy beyond the recorded quote, or a scramble string.
- No preloader: the live site loads straight into the pastel gradient (the old "glitch loader" claim was disproven).
- The page is never still: cards drift, a small cube tumbles, the gradient hue shifts, the footer word rotates.
- LIST / GRID rearranges the same cards on the same page — it is not navigation.
- Card artwork is copyrighted: use the closest CSS stand-ins and note it as a difference.

---

# Replica Specification

## §1 Identity
Halcyon Co Works — halcyoncoworks.example — portfolio / experiment hub of a creative studio. Gallery award: Website of the Day, 10 Nov 2026; final jury score 8.31 (UI 8.24, UX 8.33, innovation 8.34, 14 votes). Category: Experimental. Tags: Animated, Fullscreen, WebGL. Gallery "About" quote (truncated, quote only this far): "This is where ideas take shape through code and design. Meant to be seen. It's about experimentation"

## §2 Palette and Type
- Background: soft pastel wash — mint ~#D8F0E4, pink ~#FAD9E8, lavender ~#E4DCF5, pale blue ~#D6E6F5 — hue drifts continuously.
- Cards: near-black ~#0A0A0A–#111111. Footer strip black ~#000000 with white words.
- Card art stand-ins: blurred blue portrait ~#3B6FE0; pink car ~#FF7AB8 on blue ~#2E63E7; red/black pixel cube ~#E03131; green pixel landscape ~#3FA34D; dark card with white line figure.
- Two families (names unpublished): heavy, tightly tracked grotesque display; small uppercase mono-style labels. Vertical Japanese text on card edges.

## §3 Top Bar (fixed)
Left: "halcyoncoworks.example — Halcyon Co Works". Right: "LIST / GRID", "ABOUT", "LET'S TALK", sound toggle "SFX". Hovering LIST / GRID shows no change. Active LIST / GRID gets a full blue background.

## §4 Main Stage
- Big heading "Halcyon Co Works", label "EXPRSSN03 HUB".
- Card titles in order: "TT GRD", "GRL FLX", "PXD VTD", "CNVS BLR", "HP VLCT", "3D FLLS", "GSS BLR", "KŌBŌ". The centred card's title shows underneath (observed: "MTN CPTR", then "H1 3" for the red "3D FLLS" card).
- Default: horizontal carousel that auto-drifts left (~one card width per 5 s); vertical scroll pushes it sideways with a 3D perspective tilt (side cards bend).
- GRID: cards scatter at varied positions/rotations and keep drifting.
- On first load cards appear as plain black squares; artwork appears after scrolling.
- A small cube below the row tumbles continuously.

## §5 ABOUT Panel
In-page panel opened by "ABOUT". Only recorded copy: the truncated gallery quote in §1. Closing behaviour not recorded — use a simple close control.

## §6 Footer (fixed)
- Big row "3D FLLS" / rotating word: "EXPERIMENTSHUB" → "EXPLORATION HUB" → "EXPRESSION HUB".
- "↓ KŌBŌ", "©2026".
- Strip: BLACK / RED / GREEN / YELLOW / BLUE. Hover underlines a word; "→ BLUE" arrow marks the active theme; clicking BLUE instantly recolours the gradient blue/lavender (other colours: apply analogous tints, unverified).
- Cookie banner offers "Reject all" (rest of copy unrecorded).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Instant pastel load | load | No preloader | Verified |
| 2 | Card row drift | idle | Row moves left continuously | Verified |
| 3 | Tumbling cube | idle | Small cube rotates forever | Verified |
| 4 | Gradient hue shift | idle | Background hue cycles | Verified |
| 5 | Footer word rotation | idle | EXPERIMENTSHUB → EXPLORATION HUB → EXPRESSION HUB | Verified |
| 6 | Scroll-driven carousel | scroll | Cards slide left with perspective tilt | Verified |
| 7 | Fixed chrome | scroll | Header/footer stay fixed | Verified |
| 8 | Theme click | click | BLUE recolours gradient instantly | Verified |
| 9 | LIST / GRID | click | Row → scattered drifting grid; control turns blue | Verified |
| 10 | Card hover, card click, SFX, LET'S TALK target | — | Not observed — keep minimal | Unobserved |

## Responsive
Desktop observed only. On small screens keep the fixed bars, wrap the right-hand controls, and shrink cards to ~60vw.

## What Does Not Exist
No experiment detail pages, no forms, no video/map/3D models, no login, no filter/sort/search, no pagination, no prices or cart, no preloader.

## Build
Single `index.html`, inline CSS/JS, generic font stacks, CSS-gradient card art, no audio (SFX is a visual toggle only), `prefers-reduced-motion` stops drift, cube and hue animation.

## Verify
Strings present: "Halcyon Co Works", "EXPRSSN03 HUB", all eight card codes, "LET'S TALK", "SFX", "↓ KŌBŌ", "©2026", the five theme words, "Reject all"; no external requests.

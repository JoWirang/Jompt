# Kestrel Works 51 — Creative Agency Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a creative agency homepage exactly as specified.

## Goal
Build one self-contained index.html replicating Kestrel Works 51 (kestrelworks51.example): thin red top bar, sticky header, city ticker hero with a glitching definition, three statement sections, a seven-item Work grid and a link footer.

## Rules
- Use only the text below. Philosophy and talent prose are summaries; do not expand them.
- Inline CSS/JS only; no external fonts, images or libraries. Condensed display sans for ticker/logo, generic sans for body.
- Images are labelled dark panels; the "DEFINED BY THE UNCOMFORTABLE" image is a solid red block.
- No cookie banner, no testimonials, no video.
- Respect prefers-reduced-motion (stop ticker and glitch).

---

# Replica Specification

## §1 Identity
- Brand: Kestrel Works 51, creative agency. English.
- Palette: white #fff, black #000, dark #272727, grey #3e3e3e, light #f6f6f6, red #f0523d, mid grey #A9A9A9.

## §2 Header (sticky)
Thin red bar above. Logo "Kestrel Works 51"; nav "Philosophy", "Work", "People", "Network"; language selector "English".

## §3 Hero
- H1 city ticker, looping: "LOS ANGELES | NEW YORK | TORONTO | LONDON | PARIS | SHANGHAI |".
- Definition text with a glitch/scramble effect: "DEVIATION OR DEPARTURE FROM THE COMMON ORDER, FORM OR RULE. SYN: ABNORMALITY, DEVIATION, ECCENTRICITY, EXCEPTION, IRREGULARITY, RARITY".
- Photo-collage strip below.

## §4 Statements
- H2 "A DEVIATION FROM THE NORM" — "Traditional models were not built to win, being driven by fear and survival — so Kestrel Works 51 built something different: a deviation from the norm."
- H2 "WE EMBRACE CREATIVITY WITHOUT LIMITS." — "Kestrel Works 51 hires for perspective, not comfort: progressive, diverse thinkers who challenge assumptions."
- H2 "DEFINED BY THE UNCOMFORTABLE" with a solid red block.

## §5 Work (H2 "Work")
Don Aurelio — Activation; Starbrew — Integrated Campaigns; Brewmeister — Innovation; Swiftfin — Design; Johnny Rambler — Integrated Campaigns; Brew Light — Long-form Content; Dosewell — IP. Images are large black panels.

## §6 Footer
"Privacy Policy", "Terms of Use", "DE&I", "Home", "Philosophy", "People", "Work", "Network", "LinkedIn", "Instagram", "© 2026 Kestrel Works 51 - All rights reserved".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| City ticker | load | continuous horizontal marquee | JS-driven, not in CSS (build 30s) | linear |
| Definition text | load | glitch / scramble | not recorded (build 2s loop) | steps |
| Images | load | fade in | 600ms | cubic-bezier(.4,0,.2,1) |
| Gallery items | enter/exit | fade | .5s | ease-in-out |
| Link underline | hover | slide in/out | .6s | cubic-bezier(.19,1,.22,1) |

## Responsive
Breakpoints 767px and 575px: nav collapses to a wrap row; Work grid becomes one column.

## What Does Not Exist
No cookie banner, no pricing, no testimonials, no video.

## Build
Single index.html, inline CSS/JS.

## Verify
Red bar, sticky header, moving ticker, glitch text, three H2 statements, seven work items, footer links.

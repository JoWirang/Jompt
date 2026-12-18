# Kopi Senja 25 — Type Foundry Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud, poster-like type-foundry homepages: a red top bar, a grey canvas and oversized, overlapping type specimens in mixed styles.

## Goal
Build a 1:1 replica of the Kopi Senja 25 homepage (kopisenja25.example), a fictional type foundry and font shop. Only the first load was observed; the observation stopped at the cookie dialog (no second load, no scroll, no hover, no second page). Build only the homepage, as one view, using only the text captured on that load.

## Rules
- Copy text verbatim. Do not complete cut-off fragments: "SHI" stays "SHI".
- Areas that were hidden behind the cookie panel and the newsletter envelope are honest labelled placeholder panels, never invented content.
- The cookie dialog and the newsletter envelope are NOT built (their text is listed under What Does Not Exist only).
- No second page, no loader, no `<video>`.
- Fonts: a grotesk sans for UI, a condensed display face for specimens, a monospace for labels. Generic font stacks only; never name real font files.
- Colours (terminal inspection): red #fc260e / #ff2610, black #000, white #fff, blue #00b2ff, amber #ffc107; grey page background; specimen cards in yellow, green, orange, blue and light tan.
- Breakpoints (terminal): 576 / 768 / 992 / 1024 / 1440 / 1920 px.

---

# Replica Specification

## §1 Identity
- Brand: Kopi Senja 25, a type foundry and font catalogue. Language: English.
- Tab title: "Kopi Senja 25 — TRANSFORM YOUR LIFE BUY".

## §2 Top bar
- A thin full-width red bar at the very top of the page.

## §3 Header and navigation
- Left: "DOWNLOAD TEST FONTS".
- Links: "Fonts", "WIP", "Test Fonts", "Projects", "About", "Account".

## §4 Specimen collage
- A grey canvas with very large black type in mixed styles (regular, italic, bold, decorative) and brightly coloured specimen cards that overlap each other.
- Captured text, in order: "TRANSFORM YOUR LIFE BUY", "Strata Grotesk", "Ember HEAT 2021", "SHI" (a cut-off fragment of a yellow/black label), "aa aaa aal m" (large specimen, partly hidden), "Ember".

## §5 Hidden areas
- Two labelled placeholder panels: "[IMAGE] type specimen — covered by the cookie panel during observation" and "[IMAGE] type specimen — covered by the newsletter envelope during observation".

## §8A Motion Table
| No | Trigger | Element | Motion | Status | Duration | Notes |
|---|---|---|---|---|---|---|
| 1 | Load | Cookie dialog and newsletter envelope | Empty boxes on the first capture, then the panel and red envelope appear | NOT verified | not recorded | Terminal: newsletter appears via a timeout after 8 s with an instant display swap, no transition. Not built. |
| 2 | Hover, scroll | Any homepage element | Not tested | NOT verified | not recorded | Terminal-only: a fixed red badge rotates 2 s linear infinite on hover; a sticker spins 2 s linear infinite; neither element was observed. |

Verified: 0. Not verified: 2. Terminal keyframes also include `fade-in` 0.3 s ease-out and `opacityPulse` 1 s ease-out (unmapped).

## Responsive
Only desktop was checked, and only the first load without scrolling. Other sizes are not verified; let the collage wrap and scale type down on narrow screens.

## What Does Not Exist
- No second page (never opened).
- Cookie dialog (full-height black panel on the left, about a quarter of the width) is not built. Its verbatim text: "This site uses cookies to store information on your computer.", "Some of these cookies are essential, while others help us to improve your experience by providing insights into how the site is being used.", "I Accept Cookies", "I Do Not Accept Cookies", "Necessary Cookies", "Analytics", "Marketing", "Preferences", "Off".
- Newsletter envelope (tilted red envelope in the centre) is not built. Its verbatim text: "SUBSCRIBE TO EMBER LETTERS", "Your email", "Submit".
- No scroll, hover, second-load or reload behaviour was observed.

## Build
One self-contained `index.html` with inline CSS and JS only, no external requests or URLs. Specimen cards as CSS blocks, placeholders as labelled panels. Any motion must be disabled under prefers-reduced-motion.

## Verify
Order is red bar → header → specimen collage → placeholders; navigation labels match §3 exactly; "SHI" is not completed; no cookie dialog or newsletter is rendered; the page makes no network request.

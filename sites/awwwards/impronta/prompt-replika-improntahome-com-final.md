# Freja Lind — Residential Projects Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained architecture and interiors portfolios: heavy upright sans, a white information panel, a black side rail and one large dusk photograph.

## Goal
Rebuild what was observed of Freja Lind, a fictional residential design studio (frejalind.example): a loading screen and the first view of the home page for the project "Villa MR". One `index.html`, English.

## Rules
- Copy text verbatim. "Space" appears both on the loading screen and in the project area; keep both.
- Do not build the cookie modal, a second page, content below the hero, a footer or hover effects.
- The house photograph is a labelled placeholder box; do not draw or fake it.
- "MENU", "WRITE", "ALL PROJECTS" and "DISCOVER MORE" have unobserved destinations and do nothing.

---

# Replica Specification

## §1 Identity
Studio portfolio; desktop observation of the first screen only.

## §2 Colours and type
Loading screen: deep dark blue, small white text, one enormous white word. Home: white left panel with large bold black text; black side panel with white text; photograph of a modern glass house at dusk with warm yellow light inside. Pale blue token #C1D3E1. A plain upright grotesque (generic stack), display sizes up to about 14–25rem.

## §3 Loading screen
"EST. 2002" / "Loading", then the huge word "Space". Two static states, then home (about 2s in the build; the original duration was not measured).

## §4 Home
- White panel: wordmark "Freja Lind"; "01.03"; "Project"; "ALL PROJECTS"; large stacked "Living" / "Space" / "Future"; "N°001"; "Villa MR"; "Italy"; "DISCOVER MORE".
- Narrow black vertical rail: "MENU" and "WRITE".
- Right side: full-height photograph placeholder "modern glass house at dusk, warm yellow light inside".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | "Loading" then "Space" | page load | not observed in motion (state swap) |
| 2 | Cookie modal | page load | not built |

## Responsive
Only desktop was checked. Below 768px the photograph moves under the text and the black rail becomes a top bar.

## What Does Not Exist
Footer, scroll content, hover effects, second page, forms, cookie modal, `<h1>`-driven animation.

## Build
One `index.html`, inline CSS/JS. Reduced motion: skip the loading screen.

## Verify
- The loading screen shows both states and then the home view.
- All thirteen home strings are present.

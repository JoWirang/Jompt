# Henrik Solberg West — Interactive Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative developer who builds atmospheric, scroll-staged portfolio experiences where the scene itself is the content.

## Goal
Build a 1:1 replica of the portfolio of Henrik Solberg West, a fictional freelance interactive developer. The homepage is one fixed full-viewport scene with three scroll states (intro oval → 3D "world" of project 01 → index list of 12 projects), plus an About view and a project view, all in a single-page app with slow cross-fade transitions.

## Rules
- Build only what is specified. No footer, no contact section, no hero text block, no card grid, no carousel, no fluid mouse effect, no idle animation.
- The world → list transition is one-way: scrolling up, ArrowUp or Home do not bring the world back. The only way back is opening a project and pressing "Close".
- The original is WebGL; for the replica, build the world as a layered CSS scene (gradients, clip-path dunes, a glowing monolith, floating faceted stones) with no external images and no `<video>`.
- Keep all project names as real DOM links even when hidden behind the scene.
- Respect `prefers-reduced-motion`: replace camera moves and line-draw with simple fades.

---

# Replica Specification

## §1 Identity
- Name: **Henrik Solberg West**, freelance interactive developer.
- Hidden H1 (in DOM, never visible): "Henrik Solberg West, freelance interactive developer".
- Personal brand / project 01: **AUBE** — "a brand born from illness: stay close to yourself".
- Document titles: "Henrik Solberg West — Freelance Interactive Developer"; project view "AUBE — Henrik Solberg West".

## §2 Site Map
- `/` homepage with three states (intro, world, list).
- `/about` About view.
- `/projects/aube` project view (pattern for all 12).
- Fixed header on every view: top-left "Henrik Solberg West" (logo link), top-right "About"; bottom-right a speaker button labelled "Mute sound".

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--black` | `#0A0908` | Every ground, with film grain |
| `--white` | `#FFFFFF` | Text, icons, active list item |
| `--dim` | `#6B6864` | Inactive list items, outline titles, "© Henrik Solberg West" |
| `--tan` | `#CDB89A` | Intro oval outline |
| `--sky` | `#1B120C → #9A6528` | World sky to amber horizon |
| `--dune` | `#2A1A10` / `#3B2516` | Dunes |
| `--mono` | `#E8433A` / `#F39BB0` / `#FF9A3C` | Monolith cloud texture (red / pink / orange) with a white-hot centre |
| `--stone` | `#B5603A` | Terracotta faceted stones with black sides |
Values are approximations; no hex codes were published.

## §4 Typography
- One grotesque sans-serif (stand-in "Inter" / "Neue Haas"-style, fallback Arial).
- Header and list: ~13px, weight 500; logo bold; active list item bold white.
- World title "AUBE" / "WORLD": weight 800–900, slightly condensed (`font-stretch: 85%` or `scaleX(.88)`), uppercase, ~100px at 1920×1000, with a slight arch on both lines (SVG `textPath` on a shallow curve or per-letter rotation).
- No serif, no mono.

## §5 General Layout
- Header fixed: 24px padding, name left, "About" right. Sound button fixed bottom-right (speaker icon + visually hidden label).
- The homepage content is one fixed full-viewport stage; scroll input (wheel / ArrowDown) advances its state instead of scrolling a document.
- Fine film-grain overlay over everything (SVG `feTurbulence` noise at ~8% opacity).

## §6 Section Order
Intro state → World state → List state; About view; Project view.

## §7 Per-Section Spec
### 7.1 Intro
Black screen with one thin irregular vertical oval outline (~22vw × 64vh) in tan at the centre. It draws itself from top centre, both ends travelling down both sides and meeting at the bottom, over several seconds (stand-in 3.2s). A short bright-white segment stays at top centre. The header fades in afterwards. No headline, no scroll cue.

### 7.2 World (project 01)
Misty desert: dark brown-black sky grading to amber at the horizon, layered dark-brown dunes, mist bands. A tall glowing monolith at centre with a swirling red / pink / orange marble texture and a bright core. Floating faceted terracotta stones around it. Giant two-line arched title at centre bottom overlapping the monolith base: "AUBE" over "WORLD". Neighbouring projects peek as hollow outline type at the bottom edges: left "MV" / "LA PRÉFÉRÉE", right "BLACK" / "INGOT". Screen-reader caption: "AUBE, 1 of 12".
Reveal: a first wheel step zooms the camera (monolith scales up, stones drift outwards); a second step completes the move (~1.5s).

### 7.3 List
The world cross-fades to black and a right-aligned, vertically centred list fades in:
"01 AUBE", "02 Maison Vireo — La Préférée", "03 Theo Marlin", "04 Golden Ball Night", "05 Axel Varnier", "06 Kaizen", "07 Magical Pantry", "08 Portfolio 2024", "09 Adrien Lorne", "10 June Dawes", "11 Salomo Lightholm", "12 Rubane — Black Ingot".
Active item bold white, others dim grey; hover brightens an inactive item to white.

### 7.4 About
Heading "About", then:
"Henrik Solberg West, freelance interactive developer."
"With a designer's keen eye for detail and movement, I bring a heightened sensitivity to every aspect of the creative process. From concept to delivery, I create digital experiences that are engaging, precise and meaningful."
"Founder of AUBE, a brand born from illness: stay close to yourself."
"Previously at two independent studios. Gallery jury member since 2019."
Awards: "16x Site of the Day", "16x Developer Award", "3x Nominated Independent of the Year", "3x Nominated Developer of the Year", "11x Gallery Pick of the Day", "1x Gallery Pick of the Month", "13x Web Craft WOTD", "1x Web Craft WOTM", "2x Web Honours".
Links "Instagram", "LinkedIn", "Twitter", a "Copy email" button, and the back link "Close".

### 7.5 Project view (AUBE)
The world scene behind; bottom-left description: "AUBE was born from a personal experience with illness, then became a state of mind: staying close to yourself, taking care of what matters and moving forward without losing yourself." Then "© Henrik Solberg West" (grey) and "Visit website ↗". Top-right becomes "Close". Prev / next arrows at mid left / right edges (to "Rubane — Black Ingot" / "Maison Vireo — La Préférée"). Close returns to the homepage world state.

## §8 Components & Interactions
- Intro line-draw (SVG `stroke-dasharray` from both sides of the top centre).
- State machine driven by wheel / ArrowDown with a lock during transitions.
- Multi-second view transitions: the departing view stays visible while the new one fades in (~1.2–4s; use 1.6s).
- Sound toggle swaps "Mute sound" ↔ "Enable sound" immediately and adds a muted mark to the icon (no actual audio needed).
- "About" shows a thin square outline on hover / focus.

### §8A Interaction table
| ID | Element | Trigger | Effect | Reversible |
|---|---|---|---|---|
| 1 | Intro oval | load | Line draws from top centre down both sides; header fades in | no |
| 2 | World | wheel / ArrowDown | Camera dolly, void → desert, title appears | no (forward only) |
| 3 | List | wheel / ArrowDown | World fades to black, list fades in at right | no |
| 4 | List item | hover | Dim grey → white | yes |
| 5 | Any navigation | click | Slow cross-fade view transition | — |
| 6 | Sound button | click | Label swap + muted mark | yes |

## Responsive
Only desktop was observed. Below 768px: title ~48px, list left-aligned with 24px padding, monolith 40vw tall.

## What Does Not Exist
No footer, no contact form, no carousel, no fluid cursor effect, no capsule over water, no shatter finale, no car, no loader percentage, no idle loop.

## Build
One self-contained `index.html` with inline CSS / JS; CSS-only scene and SVG noise; hash routing for /about and /projects/aube.

## Verify
- Load shows only the drawing oval; one or two wheel steps reveal the world; a further step shows the list; scrolling up does nothing.
- Opening AUBE then "Close" returns to the world.
- All copy matches §7 exactly.

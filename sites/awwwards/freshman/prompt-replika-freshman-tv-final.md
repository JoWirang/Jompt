# Broadsheet East — Production Company Homepage (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds cinematic, full-screen agency homepages with handwritten accents and horizontally drifting project strips.

## Goal
Build a 1:1 replica of the homepage of Broadsheet East, a fictional award-winning production company for commercials and branded video. The homepage is a single full-screen dark view: a moody looping background "film", huge white type, a short white statement, red handwritten accents and a horizontal strip of project thumbnails drifting to the left. Clicking the first project opens a second, pale-cream case-study view in the same file.

## Rules
- Reproduce only what is specified. The homepage does not scroll vertically; motion comes from the background film and the drifting strip.
- Do not build the red preloader screen or the cookie strip.
- Do not complete text marked "(cut)": it ends exactly where shown.
- No `<video>` tags and no external images. The background film is a CSS scene placeholder (dark road / mountain road / tail-light close-up) that cross-fades on a 12 s stand-in cycle.
- No border-radius anywhere (0 in the source CSS).
- Respect `prefers-reduced-motion`: freeze the film on scene one and stop the strip.

---

# Replica Specification

## §1 Identity
- Name: **Broadsheet East** (wordmark, top left).
- Type: award-winning production company, video and advertising content. English language.
- Statement: "Broadsheet East is an award-winning production company that creates high-impact content that's impossible to ignore."
- Handwritten accent: "[ReaL aLWAYS WINS]" (mixed case exactly as written).
- No login or age gate.

## §2 Site Map
- `/` homepage: header + full-screen hero film + project strip.
- `/work/vanta-all-you-are`: second view (pale cream case study), built as a second view inside the same `index.html`, opened by clicking "VANTA" and closed with a back control.

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--black` | `#101010` | Hero ground, strip ground |
| `--red` | `#FF2936` | Handwritten accents, menu oval, "drag" |
| `--white` | `#FFFFFF` | Big type, statement, strip labels |
| `--gray` | `#A4A49C` | Secondary labels |
| `--sand` | `#F3F1E7` | Case-study page ground |
| `--salmon` | `#F5E1E2` | Reserved (cookie strip, not built) |
| `--green` | `#264B48` | Reserved accent |
| `--blue` | `#004FE4` | Reserved accent |
The film sits under a dark overlay at opacity 0.8.

## §4 Typography
- Primary sans: a geometric grotesque (stand-in "Space Grotesk" / "Archivo", fallback sans-serif) for the wordmark, statement and strip labels.
- Secondary display: a light editorial serif-like sans (stand-in "Fraunces" at weight 300) for the case-study title.
- Handwritten accent: a marker-style script (stand-in "Caveat" / "Permanent Marker", fallback cursive), always in `--red`.
- Fluid scale unit: `--s: min(calc(100vw / 1440), calc(100svh / 810))`. Hero giant type ≈ `calc(var(--s) * 170)`; statement ≈ `calc(var(--s) * 20)`; strip labels ≈ 12px uppercase.
- No `<h1>`: the name appears only as a logo / text.

## §5 General Layout
- 12-column grid on desktop (`--gcs: 12`), 4 on mobile.
- Hero is exactly 100svh: wordmark "Broadsheet East" top-left, "+ MENU" top-right, giant white type across the middle, the statement in a narrow column, "[ReaL aLWAYS WINS]" in red handwriting beside it, "2026©" and "Drag" small, and the project strip along the bottom edge.
- Project thumbnails are 16:9 with their two-line uppercase label under each.

## §6 Section Order
1. Header 2. Hero film + giant type + statement 3. Project strip (bottom of hero) — then the second view (case study) on demand.

## §7 Per-Section Spec
### 7.1 Header
"Broadsheet East" left, "+ MENU" right, both white, 14–16px. On hover over "+ MENU", a hand-drawn red oval (SVG ellipse with a rough stroke) appears around it instantly, with no transition.

### 7.2 Hero
Full-bleed CSS film: three scenes (night road with moving light streaks, mountain road with ridge silhouettes, tail-light close-up glow) cross-fading every 12 s (stand-in), with a slow drift of the light streaks so the "car" appears in different positions. Giant white type "BROADSHEET EAST" across the middle. The statement sits lower left; "[ReaL aLWAYS WINS]" in red handwriting rotated about -4°; "2026©" bottom left; "Drag" near the strip.

### 7.3 Project strip
Infinite horizontal strip drifting left (20 s stand-in per loop, duplicated content for a seamless loop). Items, in order (label line 1 / line 2):
VANTA / ALL YOU ARE · STRIDE & PALMA / 10 YEARS · ROYAL FLUSH / NUMBER TEN · LEDGERLY / SIDE HUSTLES · CANARY MOBILE / WE ARE (cut) · KORU / LIGHTNING BUGS · THE TUMBLERS / THE TUMBLERS & SEAGLASS · OPEN FIELD CORPS / BOLD (cut).
Each thumbnail is a dark CSS gradient scene. Hovering the VANTA thumbnail shows the red handwritten word "drag" over it instantly. The strip can also be dragged.

### 7.4 Second view — case study
Pale sand ground, dark text. "VANTA" / "ALL YOU ARE" as a big title, "By Ines Marlow", "(OVERView)", a "Play" control over a 16:9 dark film placeholder, and the paragraph: "Sculpted silhouettes, quiet reflections, and powerful stillness. This piece for Vanta explores identity through light, motion, and design. Ines Marlow crafts a moody portrait of introspection and" (cut — stop there).

## §8 Components & Interactions
- Film cross-fade loop (auto, 12 s stand-in).
- Strip drift (auto, 20 s stand-in, linear, infinite) plus pointer drag.
- Menu oval and "drag" label: instant show on hover, no transition.
- Transitions present in the source and allowed: `color .6s ease`, `opacity .3s`, `transform .3s ease`, `background-position .3s cubic-bezier(.165,.84,.44,1)`.

### §8A Interaction table
| ID | Trigger | Element | Effect | Timing |
|---|---|---|---|---|
| 1 | auto | Hero film | Scenes change, light streaks move | 12 s stand-in |
| 2 | auto | Project strip | Drifts left, loops | 20 s stand-in |
| 3 | hover | "+ MENU" | Red hand-drawn oval appears | instant |
| 4 | hover | VANTA thumbnail | Red handwritten "drag" appears | instant |
| 5 | click | VANTA | Opens the case-study view | opacity .3s |

## Responsive
Only desktop was observed. Below 767px: giant type wraps to two lines, the statement goes full width, thumbnails shrink to 60vw.

## What Does Not Exist
No vertical scrolling sections, no preloader, no cookie strip, no newsletter popup, no chat widget, no rounded corners, no `<h1>`.

## Build
One self-contained `index.html`, inline CSS and vanilla JS, CSS-only film scenes, no `<video>`, no external images.

## Verify
- The homepage fits exactly one viewport and does not scroll.
- All quoted copy appears exactly, including mixed-case "[ReaL aLWAYS WINS]" and the cut endings.
- Hover states appear instantly; reduced motion freezes the film and strip.

# Final Prompt — 1:1 Replica of Atelier Nord House

## Role
You are a senior design engineer rebuilding **Atelier Nord House** — the personal portfolio of a design engineer, styled like a desktop operating system — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the **Atelier Nord House** homepage and its Works view so they match this specification 1:1 in hierarchy, copy, colours, layout, components and behaviour — without adding, removing or "improving" anything. Build ONLY from this specification. Copy text verbatim (including the sentence cut off in the Featured Article window). Do not add pages, footers, pop-ups or cookie banners. Replace the halftone portrait and all thumbnails with CSS/SVG composition panels (NO `<video>`, NO external image URLs). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; the Works page is a second view inside the same file.

## Rules
- Brand identity uses ONLY `Atelier Nord House` and `https://ateliernordhouse.example`.
- Client names, project names and the side-product name below are fictional stand-ins. Use them exactly as written.
- Preserve every hex value and the §8A clock behaviour verbatim.

---

# Replica Specification — Atelier Nord House

- **URL:** `https://ateliernordhouse.example`
- **Site type:** personal portfolio of a Design Engineer, desktop-OS window metaphor
- **Language:** English
- **Observation:** 29 Nov 2026, live desktop browser; homepage loaded twice, full scroll, hover ×2, second page Works, final reload. No cookie banner anywhere.

## 1. Identity
- Site name: Atelier Nord House
- Screen-reader H1: `<h1 class="sr-only">Atelier Nord House — Creative Web Engineer</h1>`
- No login or age gate.

## 2. Site Map
| Page | Status |
|---|---|
| Home `/` | Loaded — desktop of overlapping windows |
| Works `/works` | Loaded — top view only; build as second view in the same file |

## 3. Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--color-background` | `#232323` | Window panels, page base |
| `--color-foreground` | `#FFFFFF` | Text |
| `--color-black` | `#000000` | Desktop backdrop, bottom strip |
| `--color-error` | `#FF5F57` | Window close dot |
| `--color-crash-blue` | `#0000A8` | Crash/system accent |
| `--color-crash-cyan` | `#54FCFC` | Crash/system accent |
| `--color-crash-gray` | `#A8A8A8` | Muted text, borders |
| `--color-crash-light` | `#D4D4D4` | Pale window borders |
| Halftone green | `#3FA34D` (visual estimate) | Large-dot halftone portrait behind the windows |
- Syntax tokens (for code snippets): `#E06C75`, `#98C379`, `#61AFEF`, `#56B6C2`, `#E5C07B`, `#ABB2BF`, `#C678DD`.

## 4. Typography
- Sans: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- Mono: `"Ubuntu Mono", ui-monospace, monospace` — header labels, clock, counters.
- Small, plain, mostly uppercase labels; light, small body copy.

## 5. General Layout
- One-row header: name left, nav centre, `AVAILABLE` + clock + `[VIE]` right.
- Left vertical list of window launchers.
- Overlapping, draggable-looking windows stacked over a near-black desktop with a big-dot halftone portrait.
- `Work Gallery` strip pinned to the bottom of the viewport (black, thin pale border, empty).
- Breakpoints `40rem`, `48rem`, `64rem`, `80rem`, `96rem`.

## 6. Section Order
**Home:** header → left list + stacked windows (About, Featured Article, Featured Experiment) + notification → bottom `Work Gallery` strip.
**Works:** header → `[20]` counter + `Work` title → project list → `Open source` list → closing sentence.

## 7. Per-Section Spec

### Header
`Atelier Nord House` · `Home` `Works` `Blog` `Lab` `Awards` · `E` `M` `K` · `AVAILABLE` · clock (`--:--` until first tick, then `HH:MM` Europe/Vienna) · `[VIE]`.

### Left list
`About`, `Work Gallery`, `Featured Article`, `Featured Experiment`, `Showreel`, `Build Notes`. Clicking an item brings its window to the front.

### Window — About
- `Design Engineer with nearly a decade of experience. An award-winning builder, Sanity Pioneer 2026, and design-award jury member with a strong eye for detail, combining design sensibility with technical skill. Worked with companies including Fathom Motion, Lumen Pictures, Kessler Automobile, Volt Energy, Maison Ardoise, and Archive North. Based in Vienna and working worldwide, building with obsessive care for craft and quality.`
- `Available for freelance collaborations. Find me on Instagram, Linkedin, X or get in touch directly.`
- Link `Learn more`.
- Partly covered by the Featured Article window.

### Window — Featured Article
- Title: `Growing any SVG into a full-screen video with a signed distance field`
- Body (cut off at the window edge, do not complete): `The reel mask on a client site was 61 PNGs. Each frame was one distance field at a different threshold, so the frames went and any SVG works.`

### Window — Featured Experiment
- Only the title bar is legible; a small blurred thumbnail sits below it (build as a blurred CSS panel).

### Notification (top-right toast)
- `Schema Field Guide` — `Now live: a structured approach to Sanity schemas, document roles, and CMS stability →` — `schemafieldguide.example`

### Bottom strip
- `Work Gallery` label, black bar, thin pale border, empty (as in the final reload).

### Works view
- `[20]` · `Work`
- Projects (17): `Prism`, `Schema Field Guide`, `Alder Search`, `Gallery Exhibit 2026`, `blink`, `House of Clover`, `Rover Robotics`, `Omni Home`, `Creative Lives Journal`, `Muralis`, `Cairn`, `Red Dune Simulation`, `Terra`, `Kelp Cooking Club`, `Overheard`, `Le Carnet Society`, `Dario Vance`
- `Open source`: `mkdir`, `Sanity Video Ladder`, `kugiri (区切り)`
- `A selection of projects from nearly a decade of work, spanning different industries, formats, and scopes.`
- `Home` in the header returns to the desktop.

## 8. Components & Interactions
- Windows: `#232323` panels, 1px `#D4D4D4`-ish pale border, title bar with three dots (first `#FF5F57`), title text uppercase mono.
- Clicking a window raises its z-index. Hover on nav and list rows: background shade change only, `transition-duration: .15s`, `cubic-bezier(.4,0,.2,1)`.
- Clock: `setInterval(tick, 1000)`; reads `new Date().toLocaleString("en",{timeZone:"Europe/Vienna"})`; hours and minutes `padStart(2,"0")`.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / time | Header clock next to `AVAILABLE [VIE]` | Value changes `--:--` → `15:59` → `16:00`; digits update, no visual tween | Verified | 1s tick |
| 2 | Hover | Nav `Works`, list rows | Background shade only | Not verified | `.15s` terminal value |
| 3 | Scroll | Home | Windows do not move | Not verified | — |
| 4 | Load | Gallery / experiment thumbnails | Stay blurred | Not verified | — |
| 5 | Between loads | Window arrangement | Positions differ per load; build one fixed arrangement | Not verified | — |

## Responsive
- Desktop verified only. Under `48rem` stack the windows vertically in reading order and hide the left list.

## What Does Not Exist
- No footer text, no cookie banner, no filled Work Gallery thumbnails, no Blog/Lab/Awards views.

## Build
- One `index.html`, inline CSS/JS, Home and Works as two views toggled by the `Home` / `Works` nav.

## Verify
- Clock shows `--:--` then real Vienna time and updates each second; `Works` opens the list view; the Featured Article sentence stays cut off.

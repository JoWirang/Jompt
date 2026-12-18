# Final Prompt — 1:1 Replica of Iris Lindholm Lab

## Role
You are a senior frontend engineer rebuilding **Iris Lindholm Lab** — a one-screen film editor portfolio — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage (one full screen, no scroll) and the About view 1:1 in copy, colours, layout and behaviour — without adding, removing or "improving" anything. Copy text verbatim, including the bio sentence that is cut off. Do not build the LOADING percentage screen. Replace the hero video with three CSS/SVG composition scenes (NO `<video>`, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; About is a second view in the same file.

## Rules
- Brand identity uses ONLY `Iris Lindholm Lab`, `hello@irislindholmlab.example` and `IG: @irislindholmlab`.
- Every client, artist, director, award and project name below is a fictional stand-in. Use them exactly as written.
- Preserve every hex value and §8A row verbatim.

---

# Replica Specification — Iris Lindholm Lab

- **URL:** `https://irislindholmlab.example`
- **Site type:** film editor portfolio, single full screen
- **Language:** English
- **Observation:** 29 Nov 2026, desktop; loaded twice, no scroll possible, hover ×2, second page `/about`. No cookie modal.

## 1. Identity
- Site name: Iris Lindholm Lab · Iris (editor first name `Iris`)

## 2. Site Map
| Page | Status |
|---|---|
| Home `/` | One viewport, no scroll |
| About `/about` | Loaded — build as second view |

## 3. Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--white` | `#FFFFFF` | Text over the hero, About background |
| `--black` | `#000000` | About text, base |
| Pill base | `rgba(0,0,0,.3)` (`--transparent-black`) | Nav pills |
| Pill hover | `hsla(0,0%,100%,.3)` | Pill hover on home |
| Slide overlay | `rgba(0,0,0,.3)` | Darkens the hero scene |

## 4. Typography
- Sans: `"PP Neue Montreal", "Helvetica Neue", Arial, sans-serif`, weight 500, small uppercase for nav and project list.
- Serif: `"Riccione-Serial", "Cormorant Garamond", Georgia, serif`, Light 300 + Light Italic — About bio and large lists.
- Small rem scale: `.18rem`–`.32rem` of a scaled root; build as `11px`–`28px`.

## 5. General Layout
- Home: full-bleed hero scene fills `100svh`; small pale pills at the top; four numbered projects in a row at the bottom.
- About: white page — `BIO` paragraph, `CLIENTS` list, `AWARDS` list, contact footer.

## 6. Section Order
**Home:** pill header → full-screen hero scene → bottom project list.
**About:** pill header → BIO → CLIENTS → AWARDS → footer.

## 7. Per-Section Spec

### Header pills
`WORK` · `ABOUT` · `Iris Lindholm Lab · Iris` · `PLAY` — `.pill-btn`, background `rgba(0,0,0,.3)`, radius `.35rem`, white text.

### Hero (home)
- Three auto-advancing scenes (see §8A row 1): (1) a man on a yellow chair on a rooftop, (2) a woman in a bathroom looking into a mirror, (3) a jungle scene. Overlay `rgba(0,0,0,.3)`.

### Project list (bottom)
- `01 Halden Studio — Marco Lund / Directed by Rae+Jun`
- `02 The House Next Door — Nadia Ortiz / Directed by Daniel Soren`
- `03 Nowhere Journal — Makoa / Directed by Louis Ravel`
- `04 Wavelength — Today's Top Hits / Directed by Warren Fai`

### About view
- `BIO` — `Iris is a French, queer film editor.` — `She moved to Paris where she was an Editor at Division before moving to the US. She is a partner & e` (cut off — do not complete).
- `CLIENTS`: `Orchard`, `Metaform`, `Solsung`, `Stride`, `Gallop`, `Fizz Cola`, `Starlight Pictures`, `Halden Studio`, `Golden Arch Diner`, `Puma Grey`, `Tri-Stripe`, `Crispy Coop`, `Wavelength`, `Maison Clair`, `Atlas Card`, `YSN`, `Pinboard`, `Remi Cognac`, `Dolce Vela`, `Rideshare One`, `Clearwater`, `Lyfto`, `Rhea`, `Cardi Belle`, `Megan Storm`, `Selene Gray`, `Drayke`, `Post Malone Jr.`
- `AWARDS`: `CANNETTE`, `D&ADE`, `MVX`, `CLIA`, `SHARKS`, `WEBBIES`, `TELLIES`, `CICLO`, `AICX`, `EMMIES`, `THE ONE PRIZE`, `UKMVX`
- Footer: `hello@irislindholmlab.example` · `hello@irislindholmlab.example` · `IG: @irislindholmlab` · `© 2026 Iris Lindholm Lab · IRIS`

## 8. Components & Interactions
- Pill hover: `background-color .3s ease-in-out, color .3s ease-in-out` → `hsla(0,0%,100%,.3)` (barely visible).
- `ABOUT` opens the About view; `WORK` returns home. `PLAY` is a label.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Auto on load | Full-screen hero | Scenes advance: rooftop yellow chair → bathroom mirror → jungle | Verified | not recorded; build stand-in 12s cycle (3 × 4s) |
| 2 | Load | `LOADING` % screen | Counter rises | Not verified — NOT built | — |
| 3 | Hover | `WORK` / `CONTACT` | No visible change | Not verified | `.3s` terminal value |

## Responsive
- Desktop verified only. On narrow screens keep the hero full-screen and stack the project list into two columns.

## What Does Not Exist
- No loader, no cookie modal, no fourth hero scene, no scroll on home.

## Build
- One `index.html`, inline CSS/JS, Home/About views.

## Verify
- Home does not scroll; scenes change every 4s; About bio stays cut off; `prefers-reduced-motion` stops the cycle.

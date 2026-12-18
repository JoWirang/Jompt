# Final Prompt — 1:1 Replica of Atelier Nord Digital

## Role
You are a senior creative developer rebuilding **Atelier Nord Digital** — the personal portfolio of a studio founder and technical director — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and its in-page Awards view 1:1 in hierarchy, copy, numbers, colours, layout, components, motion and behaviour — without adding, removing or "improving" anything. Copy text verbatim. Do not add pages, pop-ups or cookie banners. Do not build the percentage loader. Project and award media are CSS/SVG composition panels (NO `<video>`, NO external images). Technology: one self-contained HTML5 document, inline `<style>` and `<script>`.

## Rules
- Brand identity uses ONLY `Atelier Nord Digital`, its studio `Northbeam Studio®` and `https://ateliernorddigital.example`.
- Every client, brand, award body and project name below is a fictional stand-in. Use them exactly as written.
- Preserve every hex value, number and §8A row verbatim.

---

# Replica Specification — Atelier Nord Digital

- **URL:** `https://ateliernorddigital.example`
- **Site type:** personal portfolio — Founder & Technical Director of Northbeam Studio®
- **Language:** English
- **Observation:** 29 Nov 2026, desktop; loaded twice, scrolled down and back, hover ×2, Awards view opened via the in-page toggle. No cookie banner.

## 1. Identity
- Site name: Atelier Nord Digital
- Mobile H1: `<h1 class="mobile-header__name">Atelier Nord Digital</h1>`; on desktop the name sits in the INTRO column.

## 2. Site Map
| View | Status |
|---|---|
| Home (Projects) | Loaded |
| Awards (same page, toggle) | Loaded — build as in-page view |

## 3. Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--base-background-color` | `#121212` | Page background |
| `--base-color` | `#FFFFFF` | Main text |
| `--accent-color` | `#5E2BFF` | Small purple accents, superscripts, active toggle |
| White 60% | `#FFFFFF99` | Secondary text |
| White 40% | `#FFFFFF66` | Labels |
| White 20% | `#FFFFFF33` | Hairlines |
| Grey | `#888888` | Meta text |

## 4. Typography
- Sans: `"Neue Montreal", "Helvetica Neue", Arial, sans-serif` (weight 400/500) — statement, column text.
- Mono: `"Roobert Mono", ui-monospace, monospace` — column headings, clock, codes, buttons.
- Sizes: `11px` and `13px` labels (`.u-btn--1` = 13px), `14px`/`16px` body, statement `clamp(28px, 3.4vw, 56px)`.

## 5. General Layout
- Top: five narrow columns, `grid-template-columns: repeat(5, 1fr)`, gap `40px`, padding `20px` desktop / `12px` mobile.
- Middle: very large statement, revealed line by line on scroll.
- Bottom: horizontal strip of project cards that shifts on scroll; `Projects ① Awards ②` toggle above it.
- Breakpoints: `1024px`, `1280px`; radii `4px`, `2px`, `50em` (pills).

## 6. Section Order
1. Five columns (INTRO, POSITION, RECOGNITION, BRANDS, CONNECT)
2. Statement + `SCROLL`
3. Toggle `Projects ① Awards ②`
4. Project strip (or Awards view)

## 7. Per-Section Spec

### INTRO
`INTRO` — `Atelier Nord Digital` — `Founder & Technical Director` — `1995` — `England — UK time [05:58].` (live clock) — `Built for Global Collabs.`

### POSITION
`POSITION` — `Client Portfolio` — `$180M+ Client Funding Raised.` — `$315B+ Client Combined Market Cap.` — `Figures describe our clients, not value created. Nov 2026.` — `Northbeam Studio®` — `Founder & Technical Director 2013–26` — `Avg. project costs` — `Typically £30–150K (≈$40–200K)` — `Previous` — `Signal + Story Agency` — `Crestline Agency` — `In-House Brands`

### RECOGNITION
`RECOGNITION` — `Pixelhall /CSS Guild /FWX /MotionLab` — `24x Site Of The Day` — `10x Developer Award /Mobile Excellence` — `31x Honors /Special Kudos` — `Highlights` — `Web Prize Winner (People's Choice)` — `Pixelhall Independent Of The Year Nominee` — `Pixelhall Mobile Site Of The Year Nominee` — `Pixelhall eCom Site Of The Year Nominee`

### BRANDS
`BRANDS` — `Starlight Pictures` — `Harmonic Music Group` — `Westbrook Records` — `Moreau Automobiles` — `Atelier Vesper` — `Live Arena` — `The Weekly Ledger` — `Copperstill Gin` — `Roadline` — `Morning Courier` — `AnyHour Fitness` — `Bellafiore Pizza` — `Harbour Fish Co.`

### CONNECT
`CONNECT` — `LinkedIn` — `Email` — `Github` — `WhatsApp` — `Booking from January 2027` — `Book 30-Min Discovery Call` — button `SCHEDULE CALL`

### Statement
- `I founded Northbeam Studio®, an engineering-led studio for WordPress, web apps and AI agents. I work directly and for agencies²⁰.`
- `I lead the engineering and the launches, with a studio collective on design. Built for press and polish.`
- `I'm rooted in England, close to the legendary home of Robin Hood`
- `I'm a devoted father of two and a husband. I ride a vintage motorcycle`
- `SCROLL` label.

### Toggle + Project strip
- Toggle: `Projects ①` `Awards ②`.
- Cards (static labels, no links): `288 Harbor`, `Bayview Towers`, `Bedford Row`, `BOLD Growth Partners`, `IntegraLab`, `Eight90`, `Society Studios`, `WA Systems`, `Northbeam Studio`, `Molecular Futures Initiative`, `Prospera`, `Distro Nova`, `Energy & Life Institute`, `PULSE Intel`, `Numera Molecular`, `Rey Del Mar`, `cipher`, `It's Better Loud`.

### Awards view
- `Awards ②` — `Exit awards view` — `VIEW SITE` — `RETURN KEY [ENTER]` — `SPECIAL KUDOS AWARD` — `Margate House Films`
- Rows: `Honors. Oct 23, 2025 Wickside Landing Page. By SOCIETY STUDIOS©` · `Site of the Day. Jan 09, 2019 Whitetail Gin. By Impression` · `Mobile Excellence. Sep 29, 2017 Northbeam Studio. By Northbeam Studio` · `Honors. Oct 03, 2025 Spence. By SOCIETY STUDIOS©` · `Site of the Day. Dec 02, 2025 Atelier Nord Digital. By Atelier Nord Digital` · `Site of the Day. Jan 10, 2026 IntegraLab. By Atelier Nord Digital`
- `Exit awards view` (or Enter) returns to the project strip.

## 8. Components & Interactions
- Live UK clock: `<time class="london-time"><span class="js-london-hours">--</span><span class="london-time__colon">:</span><span class="js-london-minutes">--</span></time>` filled from `Europe/London`; colon blinks `london-time-blink 1s step-start infinite` (`50% { opacity: 0 }`).
- Statement words: `.word-mask .word { transform: translateY(100%) }` → `translateY(0); opacity: 1` when in view.
- `SCHEDULE CALL` hover: thin light square border appears, no movement.
- Title highlight: `.opaque-title:before { transform: scaleX(0); transition: transform .6s cubic-bezier(.25,.46,.45,.94) }`.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Time | UK clock in INTRO | `[05:58]` → `[05:59]` → `[06:00]`, colon blinks | Verified | 1s step-start infinite |
| 2 | Scroll | Columns, statement, project strip | Columns expand, statement lines rise, cards shift | Verified | not recorded; build stand-in 0.6s |
| 3 | Load | Loader `0%`–`80%` | Percentage loader ~10s | Not verified — NOT built | — |
| 4 | Hover | `SCHEDULE CALL` | Border swap only | Not verified | — |

## Responsive
- Desktop verified only. Under `1024px`: columns stack to 2 then 1, padding `12px`, H1 shown in a mobile header.

## What Does Not Exist
- No loader, no cookie banner, no external project pages.

## Build
- One `index.html`, inline CSS/JS; Projects/Awards toggle in-page.

## Verify
- Clock shows real London time with blinking colon; statement lines reveal on scroll; toggle switches views and `Exit awards view` returns.

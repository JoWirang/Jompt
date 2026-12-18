# Final Prompt — 1:1 Replica of Northbound Works

## Role
You are a senior creative developer rebuilding **Northbound Works** — a boutique Mediterranean residential development site with a pinned, scene-changing hero — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and the Apartments page 1:1 in hierarchy, copy, numbers, colours, layout, components and scroll behaviour — without adding, removing or "improving" anything. Copy text verbatim, including the observed inconsistencies (repeated `STORAGE ROOM`, `privacy,wellbeing` without a space, cut-off intro blocks). Do not add prices, forms or a menu panel. Do not build the cookie card. Replace all photography and renders with CSS/SVG composition scenes (NO `<video>`, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; Apartments is a second view.

## Rules
- Brand identity uses ONLY `Northbound Works` (script word + display word), the project word `NORTH`, and `https://northboundworks.example`.
- Architect names, agency credit, phone, street address and towns below are fictional stand-ins. Use them exactly as written.
- Only 8 of the 25 apartment cards were observed — build exactly those 8 and keep the `0 / 25` counter.

---

# Replica Specification — Northbound Works

- **URL:** `https://northboundworks.example`
- **Site type:** real estate / residential development, 25 residences, completion 4Q 2026
- **Language:** English
- **Observation:** 26 Nov 2026, desktop, reloaded twice; homepage fully scrolled; Apartments opened from the header.

## 1. Identity
- Site name: Northbound Works · tab titles `Northbound Works` and `Apartments — Northbound Works`
- Logo: circular wordmark `Northbound Works` around a flower-like mark.

## 2. Site Map
| Page | Status |
|---|---|
| Home | Loaded, full scroll |
| Apartments | Loaded via `Select an Apartment` — second view |
| Hamburger menu | Not opened — icon only |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#340C24` | Velvet plum — first-paint screen, hero side panel, footer |
| `#F3EDE3` | Cream page background (estimate) |
| `#1C2340` | Dark navy text and panels (estimate) |
| `#B5CEDB` | Sky blue accent |
| `#F8BBCB` | Soft pink accent |
| `#C2187A` | Bougainvillea magenta in scenes (estimate) |
| `#FFFFFF` | White building facades, text on plum |

## 4. Typography
- Display + body: `"Maison Neue Extended", "Helvetica Neue", Arial, sans-serif`, uppercase, wide spacing for headings and long body statements.
- Script: a large flowing script (`"Pinyon Script", "Snell Roundhand", cursive`) for the `Northbound Works` script word.
- Small spaced uppercase labels; `14px` / `18px` small text.

## 5. General Layout
- Header: circular logo top-left; `Select an Apartment` and `Book a call` (underlined) top-right + hamburger icon.
- Vertical scroll counter + `Scroll` bottom-left, counting `01` → `100` across the page.
- Long pinned hero (≈5 screens) changing scenes; plum side panel.
- Radius `40px` for image cards, `2px`/`3px` small.

## 6. Section Order
**Home:** plum first paint → pinned hero → THREE REASONS TO CHOOSE NORTH → THE CONCEPT → THE SPACE TO LIVE IN → THE ARCHITECTURE → THE DETAILS → THE LOCATION → THE DEVELOPER → BOOK A CALL → PERFECT SEA VIEWS → plum footer.
**Apartments:** heading + breadcrumb + counter → filters → intro blocks → 8 listing cards → footer.

## 7. Per-Section Spec

### Hero (pinned)
- Giant `Northbound Works` with the script `Northbound Works` beside it; lines `A PLACE TO RETURN TO.` / `A place by day by night to return to`.
- Scenes on scroll: (1) pool with pergola at dusk, (2) bright daytime white building with palms and magenta bougainvillea, (3) pool with people and loungers + three circular `+` hotspots, (4) living-room interior, (5) close-up white facade with small balconies. One scene shows a large `By Day` heading bottom-left.
- Toggle `By Day / By Night`.

### THREE REASONS TO CHOOSE NORTH
- Sub-heading `A home designed around the way you live`
- `01 Location` — `Five minutes from the beach and the promenade`
- `02 Design` — `Light-filled homes with timeless Mediterranean elegance`
- `03 Lifestyle` — `Private terraces and shared spaces shaped for everyday rituals`

### THE CONCEPT
`NORTH IS A BOUTIQUE GATED COMMUNITY OF ONLY 25 RESIDENCES, DESIGNED AROUND PRIVACY, WELLBEING AND TIMELESS MEDITERRANEAN LIVING`

### THE SPACE TO LIVE IN
- Heading shown as `The space to` over `Live in`.
- `RESIDENCES RANGE FROM 104 TO 244 SQ.M., OFFERING SPACIOUS SINGLE LEVEL AND DUPLEX LAYOUTS WITH GENEROUS TERRACES AND ROOFTOP SOLARIUMS.`
- Two image cards `The architecture` and `Interiors`, each with a small circular arrow button `NORTH`.
- Gallery with pagination `< 2 ——— 3 >` / `4 — 5`.

### THE ARCHITECTURE
- `THE ARCHITECTURE OF NORTH BALANCES CLEAN MODERN LINES WITH MEDITERRANEAN WARMTH AND TEXTURE`
- `ARCHITECTURE BY HALVERSEN WEYL ARCHITECTS OKRA ARCHITECTS` (names run together)
- `GROUND FLOOR RESIDENCES 178–202 M²` with plan label `2 Bed/178 M²`
- `PENTHOUSE DUPLEXES 200–244 M²`

### THE DETAILS
`EVERY APARTMENT INCLUDES: PARKING SPACE AND STORAGE ROOM / PRIVATE TERRACES / STORAGE ROOM / UNDERFLOOR HEATING AND AIR CONDITIONING / PRIVATE TERRACE`

### THE LOCATION
- `NORTH. ONE OF THE MOST ATTRACTIVE PLACES TO LIVE ON THE COSTA DEL SOL.` (map panel + two images)
- `NORTH. A QUIET TOWN WITH A MEDITERRANEAN SOUL.`
- `BEACH 400 M / 5 MIN` · `OLD TOWN 500 M / 7 MIN` · `CITY CENTRE 1.3 KM / 5 MIN` · `PORT SOLANA 25 KM / 25 MIN` · `STRAIT AIRPORT 45 KM / 45 MIN` · `COAST AIRPORT 80 KM / 1H 10 MIN`

### THE DEVELOPER
- `NORTH IS DEVELOPED BY A TEAM WITH A SHARED OBSESSION: A PLACE THAT WILL OUTLIVE TRENDS.`
- `DEVELOPER / SALES & MARKETING / LICENSE OBTAINED / 2026` each with a small `+`.

### BOOK A CALL
- `Let’s find your north.`
- `A short conversation is enough to understand which apartment fits your use case — whether it is a family home, a long stay, or a place that keeps its value over time.`
- Button `Book a call`.

### PERFECT SEA VIEWS
`Perfect sea views` / `From rooftop terraces` · button `View available apartments` (twice).

### Footer (plum)
- Giant phone `+34 (600) 000-125`
- `SALES OFFICE` — `AVENIDA DEL MAR 12, 29000 NORTH, SPAIN`
- `Northbound Works.` · `©2026 ALL RIGHTS RESERVED` · `PRIVACY POLICY` · `TERMS OF USE` · `MADE BY STUDIOFIRSTLIGHT` · `TO TOP`; counter reads `100`.

### Apartments view
- Giant `Apartments`; breadcrumb `Home / Select an Apartment`; counter `0 / 25`.
- Filters: `TYPOLOGY — All / GROUND FLOOR + BASEMENT / GROUND FLOOR / PENTHOUSE DUPLEX`; `BEDROOMS — All / 2 / 3`; `SORT BY — Relevant / RELEVANT / SMALLEST AREA / LARGEST AREA`; `Reset`.
- Intro blocks (cut off as shown): `Boutique concept` — `A boutique gated community of 25 residences on Costa del Sol, designed around privacy,wellbeing and ` · `Built to stay` — `Drawing on the spirit of the coast's golden age, the design blends modern architecture withnatural ma` · `Industrial finishing` — `Instead of corridors, walking paths connect the apartments — making North feel closer to a g`
- Cards (floor-plan drawing labelled `Planta Baja / GROUND FLOOR`, `Planta Sótano / BASEMENT FLOOR`):
  `GROUND FLOOR + BASEMENT, COMPLETION: 4Q 2026, №011, BLOCK B1, 0 FLOOR, 3BED / 132 M² + 29 M² TERRACE` · `№012, BLOCK B1, 0 FLOOR, 3BED / 132 M² + 29 M² TERRACE` · `№031, BLOCK B3, 0 FLOOR, 3BED / 134 M² + 44 M² TERRACE` · `№034, BLOCK B3, 0 FLOOR, 3BED / 134 M² + 45 M² TERRACE` · `№111, BLOCK B1, 1 FLOOR, 2BED / 75 M² + 29 M² TERRACE` · `№114, BLOCK B1, 1 FLOOR, PENTHOUSE DUPLEX, 3BED / 89 M² + 151 M² TERRACE` · `№131, BLOCK B3, 1 FLOOR, PENTHOUSE DUPLEX, 2BED / 60 M² + 64 M² TERRACE` · `№134, BLOCK B3, 1 FLOOR, PENTHOUSE DUPLEX, 2BED / 67 M² + 71 M² TERRACE`
- No prices anywhere.

## 8. Components & Interactions
- `Select an Apartment` and `View available apartments` open the Apartments view; `Home` in the breadcrumb returns.
- Unobserved clicks (`By Day / By Night`, `Book a call`, hamburger, filters, `TO TOP`) are inert except `TO TOP`, which scrolls to the top.

### §8A. Motion — Per-Animation Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Plum first paint → pool render → daytime exterior | Load | Verified | not recorded; stand-in 1.2s fade |
| 2 | Hero scenes change (5 scenes) | Scroll | Verified | not recorded; stand-in 700ms crossfade |
| 3 | Scroll counter `01` → `100` | Scroll | Verified | live with scroll |
| 4 | `+` hotspots appear on the pool scene | Scroll | Verified | not recorded |
| 5 | Gallery pagination changes | Scroll/click | Verified | not recorded |
| 6 | Reload restores scroll position | Reload | Verified | browser default |
| 7 | `Select an Apartment` opens Apartments | Click | Verified | instant |
| 8–15 | Day/Night, Book a call, menu, filters, cookie, To top | Click | Not observed | — |

## Responsive
- Desktop only observed. Under `767px` stack all two-column blocks, shrink the phone to `12vw`.

## What Does Not Exist
- No prices, no forms, no cart, no menu contents, no cookie card in the build, no cards beyond the 8 observed.

## Build
- One `index.html`, inline CSS/JS, Home/Apartments views; respect `prefers-reduced-motion`.

## Verify
- Counter reaches `100` at the footer; 5 hero scenes; Apartments shows `0 / 25` and 8 cards.

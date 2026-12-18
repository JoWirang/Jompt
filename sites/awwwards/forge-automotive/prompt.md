# Final Prompt — 1:1 Replica of Stackline North

## Role
You are a senior creative developer rebuilding **Stackline North** — a luxury bespoke-vehicle atelier site, built as a dark editorial showroom walk — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the single-page homepage and its Navigate overlay 1:1 in hierarchy, copy, layout, components and scroll behaviour — without adding, removing or "improving" anything. Copy text verbatim. There is NO footer below the final CTA. Do not build the cookie gate. Replace all car photography with CSS/SVG studio compositions (NO `<video>`, NO external images, NO real car-maker logos). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`.

## Rules
- Brand identity uses ONLY `Stackline North` and its angular `A` mark.
- Car makes and models below are fictional stand-ins. The logo marquee shows 14 neutral fictional marque marks.
- No hex values were published; the estimates below are labelled as estimates.

---

# Replica Specification — Stackline North

- **URL:** `https://stacklinenorth.example`
- **Site type:** bespoke vehicle atelier — bodywork, interiors, wheels, lighting, exhaust, PPF
- **Language:** English
- **Observation:** 22–23 Nov 2026, desktop 1919×998, scrolled in half-page steps and back; Navigate menu opened and closed.

## 1. Identity
- Site name: Stackline North — angular white `A` mark above the wordmark.

## 2. Site Map
| View | Status |
|---|---|
| Home (single page) | Loaded |
| Navigate overlay | Opened/closed |
| Builds / Stock / Contact / Legal | Not opened — menu labels only |

## 3. Colour Palette (estimates)
| Hex | Usage |
|---|---|
| `#0B0B0B` | Near-black forged-carbon ground (speckled texture) |
| `#FFFFFF` | Headlines, body, outlined buttons |
| `#B5B5B5` | Pale grey secondary text, progress track |
| `#5A0F18` | Deep maroon Navigate overlay |
| `#7A1520` | Darker red angular `A` pattern in the overlay |
| `#C4161C` | Red accents in photography (stitching, calipers, red car) |

## 4. Typography
- Headlines: high-contrast thin serif (`"Canela", "Cormorant Garamond", Georgia, serif`), light weight, very large (5–7× body).
- Body: clean sans (`"Helvetica Neue", Arial, sans-serif`), 16–20px, white / pale grey.
- Eyebrows, buttons, counters: small sans, all caps, wide letter-spacing; slide counter `01 / 03` in light serif.
- Buttons: transparent with a thin white outline.

## 5. General Layout
- Fixed header: social icons (LinkedIn, Instagram, Facebook) left, logo centre, `NAVIGATE` + hamburger right. Logo shows only the `A` mark in the marquee/approach section.
- Thin progress line along the bottom edge: grey track, white segment growing left → right with scroll; hidden on the final CTA.

## 6. Section Order
1. Hero · 2. Manifesto · 3. Logo marquee + approach statement · 4. Our Approach pinned carousel (3) · 5. Services intro · 6. Six service panels · 7. Gallery `Ordinary` → `Ends Here` · 8. Previous Builds · 9. Available Stock · 10. Final CTA (end of page)

## 7. Per-Section Spec

### 1. Hero
Speckled black texture. `For Those Who Refuse Ordinary` (two lines, centred). Bottom: `A luxury Stackline North atelier for bespoke styling, performance and craftsmanship.`

### 2. Manifesto
`We Don't Modify Vehicles` / `We Build Them For You`

### 3. Logo marquee + statement
Full-screen black leather with red stitching; one row of 14 grey marque marks clipped at both edges, scrolling; right text `Every decision is intentional, every detail has purpose based on your taste, your lifestyle, and your standards.`; button `START YOUR PROJECT`.

### 4. Our Approach To Every Build (pinned, 3 slides)
Square photo left, serif title + body right, counter top-right, blurred photo background, `START YOUR PROJECT`.
- `01 / 03` `Identity` (silver bonnet mascot) — `Every build begins with the person behind the wheel, shaped around their individual taste, lifestyle, presence and personal sense of identity on the road.`
- `02 / 03` `Insight` (hand on carbon trim) — `Exterior, interior and performance are brought together through a considered, detail-led approach, creating one complete and fully resolved vision.`
- `03 / 03` `Cohesion` (rear of a black supercar, red caliper) — `Every modification is chosen with precision, ensuring each detail adds purpose, balance and distinction to the final bespoke Stackline North build.`

### 5. Services intro
Left: `A vehicle should say something before it moves. Every line, material, and finish is considered.` + `Our services are shaped with intent, from exterior styling and interior refinement to performance upgrades, detailing and bespoke finishes; each detail sharpens the vehicle's character without overpowering it.` + `START YOUR PROJECT`. Right: tall close-up of a black wheel with red `GT RS` lettering.

### 6. Services (eyebrow `SERVICE`, name, copy, `START YOUR PROJECT`, photo right)
- `Bodystyling` — `From aero styling to carbon details and exterior refinement, bodywork is designed to change the vehicle's presence without compromising its original character.`
- `Interior` — `Material, stitching, trim and finish are selected to create an interior that feels personal, tactile and composed. We turn the cabin into a space of identity, comfort and control.`
- `Wheels` — `Bespoke wheel upgrades designed to enhance stance, proportion and road presence, with fitments selected to complement the vehicle's character and performance.`
- `Lighting` — `Lighting gives a vehicle its expression. From subtle tinting to signature illumination and refined visual details, we use light to sharpen character, presence and atmosphere.`
- `Exhaust` — `Exhaust upgrades are chosen for tone, response and presence. Not noise for the sake of noise, but a sound profile that gives the vehicle more character and depth.`
- `Protection` — `Paint protective film solutions that preserve the finish of the vehicle while allowing for satin finishes, coloured films and full visual transformation.`

### 7. Gallery
`Ordinary` → three car front-ends rise from the bottom (black off-roader left, red sports coupé centre, black utility 4x4 right) and expand into a top-down trio → black panel `Ends Here` + `Complete expressions of taste, intent and individuality, shaped through detail, restraint and presence.`

### 8. Previous Builds
Full-bleed red coupé headlight; `Previous Builds`; `A collection of previous bespoke builds, shaped by craft, character and the people behind the wheel.`; `EXPLORE BUILDS`.

### 9. Available Stock
Five cars in a smoky studio on a wet floor; `Available Stock`; `Builds available for purchase, refined with intent, engineered with purpose, and ready to make a statement.`; `BROWSE STOCK`.

### 10. Final CTA
`ARE YOU READY TO` · `Refuse` / `Ordinary` · `START YOUR PROJECT` · dimmed three cars from behind · `BACK TO TOP`. Nothing below.

### Navigate overlay
Deep maroon, giant darker-red `A` pattern; serif links `BUILDS` `STOCK` `CONTACT`, smaller `LEGAL` `COOKIE SETTINGS`; header `CLOSE` + X; bottom line `COPYRIGHT © 2026` · `POWERED BY NORTHWIRE.` · `MADE BY STUDIO TWELVE`. Close returns to the same scroll position.

## 8. Components & Interactions
- `EXPLORE BUILDS` scrolls to Previous Builds; `BROWSE STOCK` to Available Stock; `BACK TO TOP` scrolls to top.
- Carousel slides advance with scroll while pinned.

### §8A. Motion — Per-Animation Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Bottom progress line grows | Scroll | Verified | scroll-driven |
| 2 | Logo marquee scrolls horizontally | Auto | Verified | not recorded; stand-in 30s linear loop |
| 3 | Approach carousel 01 → 03 while pinned | Scroll | Verified | not recorded; stand-in 600ms |
| 4 | Gallery cars rise and expand | Scroll | Verified | scroll-driven |
| 5 | Header hides mid-scroll, shows on settle | Scroll | Not verified as rule | — |
| 6 | Navigate overlay open/close | Click | Verified | not recorded; stand-in 500ms |

## Responsive
- Desktop only observed. Under `767px` stack carousel and service panels, photo above copy.

## What Does Not Exist
- No footer, no cookie gate in the build, no phone number, no contact form, no intro video.

## Build
- One `index.html`, inline CSS/JS; respect `prefers-reduced-motion`.

## Verify
- Page ends at the final CTA; progress line hidden there; overlay returns to the same position.

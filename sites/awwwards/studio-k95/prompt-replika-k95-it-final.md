# Forma Lab — Brand & Digital Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, gallery-like studio portfolios where one saturated blue carries the brand.

## Goal
Build a 1:1 replica of the Forma Lab homepage (https://formalab.example), a fictional brand and digital design studio with an Italian/English site. One self-contained `index.html` with inline CSS and JS, no external assets and no `<video>`.

## Rules
- Colours: white `#ffffff` hero, electric blue `#1500e1` for the lower section and the loader, deep blue `#1100b8` for hover, near-black `#0c0a0c` for text, glass panels `rgba(28,28,28,.1)` with a `rgba(255,255,255,.2)` border.
- Type: one variable grotesque (generic `system-ui, sans-serif` stack), uppercase bold for nav and headings; type scale 14 / 16 / 18 / 20 / 25 / 28 / 35 px.
- Grid: 12 columns, outer margin 58px (110px on wide blocks); vertical rhythm 160 / 80 / 60px.
- All imagery is CSS gradient or inline SVG placeholders (tote bag, business cards, festival posters).
- A short boot loader exists in the source (white screen, blue image card with a tabular counter that blurs out). Keep it short and non-blocking.
- Durations not verified in motion; the CSS values listed below were measured from the stylesheet. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Forma Lab". Language switch "IT / EN". Type of site: brand & digital design studio portfolio.

## §2 Navigation
One row: logo "Forma Lab" on the left; links "ALL WORKS", "STUDIO", "CONTACT" and the switch "IT / EN" on the right.

## §3 Boot loader
Fixed white layer (z-index 10000) with a centred 3:4 blue image card (`width: min(40vw,420px)`) and a 14px blue tabular counter next to it. On finish the layer fades (`opacity .9s`, `filter: blur(28px)` over 1.1s, `cubic-bezier(.22,1,.36,1)`) while the card scales 1 → 1.06 over 2.4s.

## §4 Hero
White background, one large centred project image (a tote bag tagged "[68]"; on another load a blue-and-white business card tagged "[23]" — the image is chosen per load). Below it "BRAND & DIGITAL DESIGN STUDIO" and the counter "12 / 20 selected Works".

## §5 Blue section
Full-width electric blue band with a ring / spiral of small tilted project images. Copy: "International Festival", "CANTORIA FESTIVAL", "CROSSING BORDERS", "RINGS", "SPIRAL". Words reveal word-by-word when scrolled into view.

## §8A Motion Table
| # | Trigger | Element | Motion | Status |
|---|---|---|---|---|
| 1 | Load | Hero image | Different project image per load | content, not motion |
| 2 | Load | Boot loader | Fade + blur out, card scale 1→1.06 | from CSS, not observed |
| 3 | Scroll | Blue section | Word reveal, slow spin of the ring | not verified |
| 4 | Mobile menu | Menu letters | `mobileCharIn` translateY 1em→0, .6s, 40ms stagger | from CSS |

## Responsive
Desktop observed only. Breakpoints in the CSS: 1300, 1024, 768 px. Under 768px the nav collapses to a menu button and the ring shrinks.

## What Does Not Exist
No cookie panel in the build (the source showed one; text: "Cookies", "Accept", "Reject", "Manage preferences"). Second pages were not opened. No hover states were tested. The visually hidden SEO H1 is not built.

## Build
Single `index.html`, semantic sections, inline SVG/CSS imagery, small vanilla JS for the loader, the per-load hero image and the scroll reveal.

## Verify
Nav reads exactly as above; hero shows the image, the line and "12 / 20 selected Works"; the blue section holds the tilted ring and the five copy lines; reduced motion removes loader and spin.

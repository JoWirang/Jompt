# Final Prompt — 1:1 Replica of Clearway Collective

## Role
You are a senior frontend engineer rebuilding the **Clearway Collective** landing view — an MVNE (mobile virtual network enabler) company site — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild ONLY what was observed — the header and the hero — 1:1 in copy, colours, layout and behaviour. Do not invent sections below the hero, second pages, hover states or a cookie panel. Copy text verbatim. Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; no `<video>`, no external images.

## Rules
- Brand identity uses ONLY `Clearway Collective` and `https://clearwaycollective.example`.
- Preserve every hex value and measurement below.
- All header links are dead labels (no second page was visited).

---

# Replica Specification — Clearway Collective

- **URL:** `https://clearwaycollective.example`
- **Site type:** MVNE / virtual operator services company
- **Language:** English
- **Observation:** 29 Nov 2026, desktop, load 1 only. A cookie panel appeared later and covered part of the hero, so the session stopped: no scroll, no hover, no second page. Status: PARTIAL.

## 1. Identity
- Site name: Clearway Collective
- H1: `<h1 class="section__heading text-balance">Streamline Operations, Skyrocket Revenue, and Delight Customers</h1>`

## 2. Site Map
| Page | Status |
|---|---|
| Home `/` | Header + hero observed |
| Everything else | Not observed — do not build |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#000000` | Near-black page background |
| `#22282A` | Dark button / surface |
| `#D5E1E7` | Pale blue-white headline, logo mark, light buttons |
| `#E4EDF1` | Light button hover tint |
| `#5F6F77` | Grey-blue header link text |
| `#FFFFFF` | Light text |
| `#9BF7FF` / `#66E8FA` | Cyan accents (token only) |
| `#FEE09F` | Pale yellow accent (token only) |

## 4. Typography
- Display and body: `"Satoshi Variable", "Satoshi", "Helvetica Neue", Arial, sans-serif`.
- Monospace labels: `"Et Mono", ui-monospace, monospace` — header links, eyebrow, button labels; uppercase, wide tracking.
- H1 size `4em` desktop, `56px` tablet, `36px` mobile; very bold, upright, `text-wrap: balance`.

## 5. General Layout
- One-row header: logo + square mark left, links centre, `GET IN TOUCH` button right.
- Hero: eyebrow on top, very large centred headline, two buttons below.
- Breakpoints: `991px`, `767px`, `479px`. Radii: `.5em`–`1.5em` (buttons `.5em`).

## 6. Section Order
1. Header
2. Hero

## 7. Per-Section Spec

### Header
- Logo: pale blue square mark + `Clearway Collective`.
- Links: `PRODUCTS +`, `SOLUTIONS +`, `RESOURCES +`, `SERVICES` (small, uppercase, spaced, `#5F6F77`).
- Button: `GET IN TOUCH` — pale blue `#D5E1E7` background, dark text.

### Hero
- Eyebrow: `[ RECOGNIZED AS THE BEST MVNE GLOBALLY ]`
- Headline (H1): `Streamline Operations, Skyrocket Revenue, and Delight Customers`
- Buttons: `SERVICES →` (dark `#22282A`, pale text), `PRODUCT →` (pale blue `#D5E1E7`, dark text).

## 8. Components & Interactions
- Buttons: `background-color .2s, border-color .2s`; arrow nudges `transform .5s cubic-bezier(.439,.012,0,1.001)` (terminal value, hover not observed live).
- Header links are labels only.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Page load | Cookie panel bottom-right | Panel appears over the hero | Not verified — NOT built | not recorded |

Verified: 0. Not verified: 1.

## Responsive
- Desktop verified only. Use H1 `56px` under `991px` and `36px` under `479px`; collapse header links under `767px`.

## What Does Not Exist
- No cookie panel (`We use cookies!`, `ACCEPT & ENTER`, `LEAVE`), no content below the hero, no second page.

## Build
- One `index.html`, inline CSS/JS.

## Verify
- Only header + hero render; copy verbatim; headline balanced and centred.

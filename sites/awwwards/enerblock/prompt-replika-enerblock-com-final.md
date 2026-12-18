# Final Prompt — 1:1 Replica of Halcyon Co

## Role
You are a senior frontend developer rebuilding **Halcyon Co** — an older, static distributed-energy / blockchain company site made with a hosted website builder — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and the About page 1:1 in copy, numbers, colours, layout and behaviour — without adding, removing or "improving" anything. Keep the dated 2019 copyright and the builder footer. Copy text verbatim; text that is all capitals is written in capitals in the HTML (no `text-transform`); navigation stays lowercase. The site is static: do not invent motion. Images are labelled CSS/SVG placeholders with the caption `Picture` (NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; About is a second view.

## Rules
- Brand identity uses ONLY `Halcyon Co`, `Halcyon Co LLC` and `https://halcyonco.example`.
- Preserve every hex value and the copy below verbatim. The intro paragraph is shown ONCE.
- The `contact` destination was never observed — keep it as a dead link.

---

# Replica Specification — Halcyon Co

- **URL:** `https://halcyonco.example`
- **Site type:** distributed energy / blockchain company, static website-builder site
- **Language:** English
- **Observation:** 27 Nov 2026, desktop, reloaded twice. No loader, no login wall, no cookie banner.

## 1. Identity
- Site name: Halcyon Co
- About tab title: `About - Halcyon Co`

## 2. Site Map
| Page | Status |
|---|---|
| Home | Loaded |
| About (`/about.html`) | Loaded via nav `about` — build as second view |
| contact | Not clicked — dead link |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#FFFFFF` | Background |
| `#000000` | Main text |
| `#333333` | Dark grey-green italic serif headings |
| `#999999` | Grey body copy |
| `#00FF8E` | Bright green accent: logo underline, nav hover underline |
| `#CCCCCC` / `#EEEEEE` | Hairlines, footer rule, placeholders |

## 4. Typography
- Headings: `"Roboto Slab", Georgia, serif`, italic, dark grey-green.
- Body and nav: `"Montserrat", "Helvetica Neue", Arial, sans-serif`; nav small, plain, lowercase.
- Common sizes: `16px` body, `12px`/`13px`/`14px` small text, `24px` sub-headings. Do not make anything extra-bold.

## 5. General Layout
- Simple single-column builder layout; top bar with `Halcyon Co` logo (green underline) left and `home` `about` `contact` right.
- Breakpoints `480px`, `768px`, `1024px`; radius `3px`.

## 6. Section Order
**Home:** top bar → hero → `The Halcyon Co Solution` → `Blockchain Enabled` → `Harmonizing Grid Infrastructure` + paragraph → footer.
**About:** top bar → intro paragraph → `HARDWARE EFFICIENCY` → `BLOCKCHAIN FLEXIBILITY` → `NETWORK TRANSPARENCY` → footer.

## 7. Per-Section Spec

### Top bar
- Logo text `Halcyon Co` with a green underline; nav `home`, `about`, `contact`.

### Home — Hero
- `UNLOCKING DISTRIBUTED POTENTIAL`
- `Put More Energy In Your Hands`
- `Halcyon Co's patented Power Electronics architecture delivers the highest operating efficiencies for distributed energy storage systems. Our plug-and-play solution easily installs in existing energy systems, without the need for system re-design.`

### Home — Sections
- `The Halcyon Co Solution`
- `BLOCKCHAIN Enabled` heading reads `Blockchain Enabled` (the all-caps `BLOCKCHAIN` variant appears in a heading; keep both spellings as observed).
- `Harmonizing Grid Infrastructure`
- `Halcyon Co offers simple integration, secure control, and complete transparency in the management of distributed energy systems.`

### Footer (both pages)
- `© Copyright Halcyon Co LLC 2019. All Rights Reserved.`
- Home only: `POWERED BY Create your own unique website with customizable templates. Get Started`

### About
- `Halcyon Co is building the premier distributed energy network using proven technology, an innovative business model, and the world's leading blockchain platform.`
- `HARDWARE EFFICIENCY`: `Advanced Power Electronics`, `Behind-the-Meter Grid Services`, `Off-Grid Backup Power`, `Simple Integration with Installed Systems`
- `BLOCKCHAIN FLEXIBILITY`: `Secure Transactive Energy Platform`, `IoT Device Interoperability`, `Maintains Anonymity and Privacy`, `Simple, User-Defined Rules`
- `NETWORK TRANSPARENCY`: `Autonomous Modernized Grid Ecosystem`, `Reduces Utility Costs and Increases ROI`, `Delivering Value without Disruption`
- Images: (1) wind turbines and solar panels resting on an open hand, (2) green network illustration — labelled placeholders, caption `Picture`.

## 8. Components & Interactions
- Nav hover: green `#00FF8E` underline appears; text colour does not change; no motion.
- `home` / `about` switch views; `contact` is inert.

### §8A. Motion — Per-Animation Table
| # | Motion / Element | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Nav hover underline appears, no motion | Hover `about`, `contact` | Not verified | not recorded |
| 2 | Whole homepage static on scroll | Scroll | Not verified | not recorded |

Verified: 0.

## Responsive
- Desktop only observed. At `767px` and below stack the About blocks and centre the nav under the logo.

## What Does Not Exist
- No loader, no login, no cookie banner, no newsletter, no search, no contact page, no animations.

## Build
- One `index.html`, inline CSS/JS, Home/About views.

## Verify
- 2019 copyright on both views; intro paragraph shown once; nav lowercase; no motion.

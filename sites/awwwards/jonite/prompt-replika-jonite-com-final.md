# Velora Two — Decorative Stone Grating Maker (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds architectural product sites: a black announcement bar, a heavy upright wordmark, spaced small capitals and stone-coloured product photography.

## Goal
Rebuild the observed first screen of Velora Two, a fictional maker of decorative stone grating (veloratwo.example), as one `index.html`: announcement, header and hero with two live world clocks.

## Rules
- Only the first screen was observed. Do not add sections below the hero, a second page, hover effects or the cookie panel.
- Copy text verbatim.
- Navigation links and buttons do nothing.
- The product photograph is a labelled placeholder.
- Colours and type are described; use a generic grotesque and monospace.

---

# Replica Specification

## §1 Colours and type
Black announcement bar; light grey page #E6E7E8; ink #0E0E0E; stone and cream product imagery. Heavy upright wordmark, spaced small capitals for navigation, monospace for clocks. Square corners, pill buttons.

## §2 Announcement
"Lattice Breeze Blocks wins the Form Design Award 2026 and Vermilion Dot Award 2026" and "EXPLORE LATTICE".

## §3 Header
"Velora Two"; "PRODUCTS", "SPECS", "CASE STUDIES", "ABOUT", "CONTACT", "SHOP".

## §4 Hero
- "Decorative stone grating for modern urban living."
- Clock "UNITED STATES", "HH : MM : SS" (US Eastern), "+1 000 000 0000".
- Clock "PORT SELAT", "HH : MM : SS" (UTC+8), "+65 0000 0000".
- "EST. 1994".
- Buttons "Our projects", "Shop", "Explore products".
- Photograph: stone and cream grating blocks.

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Both clocks tick | time | every 1 second | verified |
| 2 | Hero appears dimmed | load | not recorded | unverified (not built) |
| 3 | Page did not scroll | scroll | — | caused by the cookie panel |

## Responsive
Breakpoint 62rem: clocks stack below the tagline and the nav wraps.

## What Does Not Exist
Cookie panel, content below the hero, second page, forms.

## Build
One `index.html`, inline CSS/JS.

## Verify
- Both clocks advance each second with spaced colons.

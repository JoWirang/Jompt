# Harbor Craft Works — Terracotta Rainscreen Manufacturer (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an architectural-cladding manufacturer homepage as a faithful, self-contained static replica.

## Goal
Recreate the Harbor Craft Works homepage: dark hero with header and terracotta facade strip, "Selected Projects", "Introducing Formwork+", two pinned horizontal scroll sections, "Our People", "Our Process" and a dark footer with two headquarters.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests; no `<video>` (the source's muted loop videos become drawn panels).
- Copy verbatim. No prices and no testimonials (the site has none).
- Vertical scroll inside the two pinned sections moves content sideways (sticky, top 0).
- Respect `prefers-reduced-motion` (the source has no rule; the replica adds one).

---

# Replica Specification

## §1 Identity
- Name: Harbor Craft Works — https://harborcraftworks.example. Title "Terracotta Rainscreens - Curtain Walls | Harbor Craft Works".
- Type: leading maker of architectural terracotta rainscreen and curtain-wall systems.
- Palette: #1d1d1d, #1a1a1a, grey #959595, terracotta #bd2b06, green #039121, red #f01818, white.
- Type: neutral grotesk sans (generic stack). Content width 94.44vw (90.67vw at ≤431px).

## §2 Header (not sticky in observation)
- "Harbor Craft Works"; nav "Design & Innovation", "Our Products", "Featured Projects", "Get In Touch", "Blog", "Download Center".

## §3 Hero (black)
- H1 "Purpose | Passion | Legacy" (seen only as animated fragments).
- Strip of orange terracotta and blue facade photography.
- First load and reload show a fully white top (white fixed loader, 100vh).

## §4 Selected Projects
- H2 "Selected Projects"; H3 "Ridgeview Tech", "Garden Loggia", "105 Tide Street", "60 Ganton St". Card titles animate by characters on hover (1.2s ease, per-character delay).

## §5 Introducing Formwork+
- H2 "Introducing Formwork+"; large dark image area (1746 × 1219).

## §6 Where art meets technology (pinned horizontal)
- H2 "Where art meets technology"; panels "01 Materials", "02 Systems", "03 Services".
- Sub-items: "Aesthetic Options", "Customization", "Environmental Sustainability", "Design Versatility", "Cladding Systems", "Custom Building Solutions", "Engineering Support", "Project Management".

## §7 Our People
- H2 "Our People".

## §8 Our Architectural Terracotta Projects (pinned horizontal)
- H3 "Marlowe University", "Beacon House", "555 Greenfield St", "The Harbor Life Building", "The Marker", "10 Jasper Street", "P.S. 47 The Civic Sign Museum".

## §9 Our Process
- H2 "Our Process"; H3 "Our Design Approach"; H4 "Innovate"; a looping video panel.

## §10 Footer
- H2 "Sitemap", "Corporate Headquarters", "Australian Headquarters", "Connect With Us".
- "2047 Kiln Road", "Laurel Hill, XX 00000", "T (555) 014-4510", "hello@harborcraftworks.example".
- "Harbor Craft Works Australia", "294 Cliffside Road", "Bayview, XX 0000", "Phone: 02-5550 8386".
- "Copyright 2026 Harbor Craft Works, Inc. All rights reserved."

## §11 Other pages (documented)
- /pricing, /about, /careers: 404 H1 "Oh no!", "We can't seem to find the page you're looking for.", title "Not found".
- /blog: H1 "Harbor Craft Works in the Media: Publications & Editorial Features", "Categories: Editorials, Awards, Blog, Videos".
- /contact → /get_in_touch/: H1 "Get In Touch", "Contact Us", form panel "Tell us about your project".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header (not seen sticky) | not recorded | not recorded | Not verified |
| 2 | Pinned "Where art meets technology" | scroll-linked | n/a | Verified |
| 3 | Pinned "Our Architectural Terracotta Projects" | scroll-linked | n/a | Verified |
| 4 | Project elements fade in | 1.5s | cubic-bezier(.165,.84,.44,1) | Verified |
| 5 | Card title hover (by characters) | 1.2s | ease | Verified |
| 6 | White loader | not recorded | not recorded | Not verified |
| 7 | Progressive image load | not recorded | not recorded | Not verified |

## Responsive
- Desktop observed. Below 800px the pinned sections fall back to normal vertical stacks.

## What Does Not Exist
- No prices, no testimonials, no cookie banner, no blocking panel. The loader duration is unknown and not rebuilt as a timed animation.

## Build
- Single `index.html`; JS maps scroll progress inside each tall section to a horizontal translate of its sticky track.

## Verify
- Copy verbatim; horizontal sections follow scroll; hover char animation works; no network requests; reduced motion removes the fades.

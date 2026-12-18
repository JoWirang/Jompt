# Arjun Mehta 47 — Design & Illustration Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an image-led illustration studio portfolio exactly as specified.

## Goal
Build one self-contained index.html replicating Arjun Mehta 47 (arjunmehta47.example): a fixed one-line header with a centered logo, eight full-width project image panels, a minimal footer, and a "STUDIO INFO" view.

## Rules
- Copy text verbatim. Nearly all homepage content lives inside images; render them as labelled full-width panels.
- Inline CSS/JS only; no external fonts, images, video or libraries. Generic sans-serif stack.
- No h1 text on the homepage hero, no cookie banner, no newsletter, no added sections.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Arjun Mehta 47, a creative studio run by Mara & Theo Lind, based in Greenvale, USA.
- Palette: cream #F6F1E7 page, charcoal #1A1A1A text; inside images only: mustard #D9A441, eclipse blue #2E4A6B, pale yellow #F2E3A1.
- Type: uppercase sans-serif for nav/logo; sentence-case sans for Studio copy; small footer. Radius 0, no shadows or rules.

## §2 Header (fixed)
In order: "DESIGN" (home), "ARTWORK" (external), "Arjun Mehta 47" (centered logo), "STUDIO INFO", "SHOP". Spread horizontally.

## §3 Homepage panels (full-bleed, linked, no headings between)
1. Cobalt Artist Series — coffee bag and cross-stitch "COBALT" / "Arjun Mehta 47" (also the hero; no text overlay).
2. Stanmore Landscapes — three tumblers on a bench.
3. Pathfinder — mustard panel, "pathfinder", pelican, palms and sun.
4. Great Northern Eclipse — blue eclipse with pale-yellow sun.
5. NPS Stamps — "USA", "2015", "Kingfisher", "POSTCARD".
6. Mill B Cider — large "A" with butterflies spelling "MILL", "FOR ALL TO ENJOY".
7. Driftcove — "Gearwick", "\"A Pearl of a Place\"", "THEDRIFTCOVE.EXAMPLE".
8. Steady Runs — "STEADY RUNS", "ISSUE NO. 15.1", "WINTER 2022".

## §4 Footer
Four-dot mark and "© Arjun Mehta 47 LLC 2026" centered. Nothing else.

## §5 STUDIO INFO view
- "a creative studio guided by a deep love of community and a respect for the natural world"
- "For over 17 years we (Mara & Theo Lind) have collaborated with our clients to create work that is warm, optimistic and has a thoughtful impact on the communities it serves"
- "Branding, illustration, iconography, packaging for digital & print."
- Selected clients: "Roomly, Riverstore, Bento Bowl, Cobalt Creamery, Searchly, Macrosoft, Nimbus, Westmere Bird Society, Pathfinder, Shackley Cider, Stanmore, Tillbrook Creamery, Timberline Press, National Postal Service."
- "Based in Greenvale, USA" / "Photo: Petra Holmvik"
- "REACH OUT", "hello@arjunmehta47.example", "FOLLOW" with a simple camera icon.

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Header | scroll | stays fixed | — | — |
| Image panels | load | progressive appearance (cream first) | not recorded | — |
| Nav / panels | hover | not tested | not recorded | — |

## Responsive
Only desktop observed. On narrow screens the nav wraps around the centered logo; panels stay full width.

## What Does Not Exist
No loader, no hero headline or button, no cookie banner, no video, no testimonials.

## Build
Single index.html, inline CSS/JS.

## Verify
Fixed header in order; eight panels in order; footer line; STUDIO INFO view toggles and returns via DESIGN or the logo.

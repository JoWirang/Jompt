# Velora 793 — Studio typographic one-pager (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://velora793.example 1:1: a multidisciplinary design and engineering studio page (26 years; packaging, product, brand) made of three giant black typographic statements on white, with small 3D product objects set inline as glyphs.

## Rules
- Copy text verbatim, including em dashes and "© 2025" (not 2026).
- Add nothing: no header, nav, buttons, cards, shadows, rounded corners or accent colours.
- The only colour comes from the inline 3D objects (red, orange, green, teal, white); render them as CSS/SVG stand-ins.
- Terms and Privacy pages get placeholders only; never invent legal copy.

---

# Replica Specification

## §1 Identity
Velora 793 — https://velora793.example — studio landing page. Gallery listing published 19 Nov 2026; one neutral sans family ("Neutral Sans G"); style 3D, Bold, Typographic; black and white.

## §2 Site map
One page + Terms (/terms) + Privacy (/privacy). Contact → mailto:hello@velora793.example. No social links. Static; no video, audio, maps, embeds. Light only.

## §3 Palette (visual estimates)
Background #ffffff; ink #000000; thin vertical rules #000000. No UI accent colour.

## §4 Typography
One sans family. Very heavy/black weight for the three giant statements; small regular for the footer. Radius 0, no shadows. Thin vertical rules between statements.

## §5 Statement 1
"We [3D object] build brands, websites and products — in every dimension" — a 3D object glyph sits between "We" and "build" (typical objects: spray bottle, can, pouch, carton, phone).

## §6 Divider
Thin vertical line, no text.

## §7 Statement 2
"We are Velora 793, an award-winning studio in San Francisco with 26 years of experience designing and engineering for Orchard, Searchly, Streamflix, Sonora, Macrosoft, Pinboard, Staybnb, and many others." Keep the client order and "26 years".

## §8 Divider + Statement 3
Thin vertical line, then: "Our work spans product design, identity, websites and 3D — always with a focus on design and technology working together."

## §9 Footer
One small line, in order: "© 2025 Velora 793 LLC", "Terms" (/terms), "Privacy Policy" (/privacy), "Contact" (mailto:hello@velora793.example). Nothing else.

## §10 Terms and Privacy pages
Separate pages that reuse the same footer. Their titles, paragraphs and lists were not captured, so each shows only a placeholder such as "[Terms content not captured verbatim]".

## §11 3D object stand-ins
The original renders are copyrighted product shots. Replace each with a small flat-shaded SVG object of similar silhouette and colour (red spray bottle, orange can, green pouch, teal carton, white phone), sized to the cap height of the statement text and vertically centred on the line, so it reads as a glyph inside the sentence. Object positions inside statements 2 and 3 were not captured; place them between words without changing any word.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Nothing moves at rest | idle | 0 pixels change over ~7 s | verified |
| 2 | No preloader | load | Statements visible immediately | verified |
| 3 | Plain scroll | scroll | No fade-in, parallax or pinning; objects stay inline | verified |
| 4 | Hover on an object | hover | No visible change | verified |
| 5 | No menus, carousels, accordions, modals or tabs | — | Only footer links are clickable | verified |

## Responsive
Not recorded. Let the statements scale with viewport width (clamp) and wrap naturally; keep objects inline.

## What Does Not Exist
No header, nav, hero buttons, cards, shadows, rounded elements, accent colours, animations, cookie banner, social links or forms.

## Build
One self-contained HTML file, inline CSS; objects drawn with inline SVG. Respect prefers-reduced-motion.

## Open questions
- Exact object at each inline position, divider length and thickness, and footer link behaviour were not captured.
- An older note said objects appeared only after scrolling; this was not reproduced live and is not built.

## Verify
Compare side by side; log No. | Section | Source | Replica | Fix | Priority, worst first.

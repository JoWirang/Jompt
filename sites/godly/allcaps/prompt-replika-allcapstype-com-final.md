# Lumen Craft One — Independent Type Foundry (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds stark type-foundry sites: white page, black geometric sans, huge specimens, a full-width typeface menu and an interactive type tester.

## Goal
Build a 1:1 replica of the Lumen Craft One homepage (fictional type foundry, https://lumencraftone.example) and its second view, the Cargotype type tester. One `index.html`, English copy verbatim.

## Rules
- Copy verbatim, including capitals as written (do not use CSS text-transform).
- Colours in words: white background, black text, very large black display specimens, a bright green hero photo (glowing pharmacy-style cross at night), a pink "OUT NOW" pill, a magenta "Buy" pill on the second view. Plain bold geometric sans throughout; specimens use generic stacks with varied weight/width as stand-ins.
- Photos are labelled colour blocks; no `<video>`, no external resources, no cookie banner.
- No moving animation was observed: menus open instantly, specimens are static. No prices on the homepage.

---

# Replica Specification

## §1 Identity
Lumen Craft One, type foundry. English. Desktop observed.

## §2 Header
"Lumen Craft One" left; "Typefaces", "Trials", "Licensing", "Information" centre; "Invert" and "Cart (0)" right ("Your cart is currently empty."). Hovering "Typefaces" opens a full-width three-column menu: "Cargotype" (marked "new"), "Polymer", "Neo Gothic Poster", "Civic", "Stamp", "Optic", "Outlaw", "Oratio Sans", "Oratio Serif", "Neo Gothic Mono", "Neo Gothic", "Juvenile", plus "Overview", "EULA", "Engineered", "About", "Documentation". "Invert" swaps black and white.

## §3 Hero
A very large photo block (glowing green cross at night), no headline. Pink pill bottom right "OUT NOW Cargotype".

## §4 Specimen grid
One large specimen per typeface with its line:
- "CARGOTYPE Cargotype is no longer under construction, it is now in service."
- "POLYMER A modern grotesque with a contemporary techno flavor."
- "NEO GOTHIC POSTER A Condensed High Contrast Display Typeface."
- "CIVIC A contemporary humanist sans, designed for a globalized world."
- "STAMP In an era of digital type, Stamp embraces a handmade imperfection."
- "OPTIC Optic is a neo grotesque with a strong personality."
- "OUTLAW Outlaw is the typeface for design with attitude. Designed for the bold, the loud and the rebellious."
- "ORATIO SANS A contemporary Sans for editorial and digital design."
- "ORATIO SERIF A contemporary Serif for editorial and digital design."
- "NEO GOTHIC MONO Typewriter inspired Mono for functional design."
- "NEO GOTHIC A modern gothic for editorial and digital design."
- "JUVENILE Juvenile is a geometric sans with a friendly and playful character."

## §5 Footer
"Newsletter", field "Enter email for updates", "→", "Instagram", "Privacy policy", "hello@lumencraftone.example", "© 2026 Lumen Craft One".

## §6 Second view: Cargotype
Header "Lumen Craft One", "Cargotype", "new", "Documentation", "Overview", "Trial", magenta "Buy", "Invert", "Cart (0)". Large green-striped tester "Keep On Truckin!" with controls "Font size 646px", "Line height 0.85", "Letter Spacing -0.02", then "Honk! Vroom Drift?" (310px) and "Acid (-_-) Raver". "Documentation", "Cargotype is no longer under construction, it is now in service. Inspired by contrasting Y2K aestheti…", "Read more →", "Technical Information:", "Design: Mads Bergen", "Design assistance: Jonas Brun, Jun Feng", "Classification: Geometric Display".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Hover | "Typefaces" | Full menu appears instantly | Not observed as motion | not recorded |
| 2 | Click | "Invert" | Colours swap (no change captured on hover) | Not observed | not recorded |
| 3 | Scroll | Specimens | Lazy-load, no fade | Not observed | not recorded |
| 4 | Input | Tester sliders | Live size/leading/tracking | Interaction | instant |

## Responsive
Desktop only checked; specimens scale with viewport width.

## What Does Not Exist
Cookie banner, prices on the homepage, observed animations, video playback.

## Build
One `index.html`, inline CSS and JS: hover menu, Invert toggle, hash view for the tester with working sliders. `prefers-reduced-motion` needs no changes beyond disabling smooth scroll.

## Verify
Copy matches; no `<video>`, no external requests.

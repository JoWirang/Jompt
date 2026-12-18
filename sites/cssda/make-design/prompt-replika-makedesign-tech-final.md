# Cairn Provisions North — Real-Estate 3D Tool Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold product landing pages: giant uppercase words on white, a yellow H1 block, black sections with horizontal panels and dotted pixel labels.

## Goal
Build a 1:1 replica of the Cairn Provisions North site (cairnprovisionsnorth.example), a fictional 3-in-1 design / estimate / shop tool for real estate developers. One `index.html`, a long home page plus a DESIGN view (`#/design`). English copy verbatim.

## Rules
- Copy text verbatim, including the typo "Privacy Policy and and allow us to contact you". Truncated text stays truncated ("3-IN-1 SOLUTION FOR [truncated]", "Made by studio vell with [truncated]").
- Colours: yellow #f9c518 (hover #deb52c), white #fff, near-blacks #0c0a0b / #1e1c1d / #282828, greys #868686 / #bfbfbf, dimmed white #fff9.
- Type: a neo-grotesk sans for H1 (2.3em, line-height 110%) and body; an LED-style mono for buttons; a dotted display face for small labels (generic stacks). Giant words 4.69em, line-height 120%. Buttons radius .25em.
- Text reveal: each letter fades in 0.4s, ease-out (power2.out), 0.02s random stagger, when the block reaches 60% of the viewport.
- The source loader (grey counter for 4s) is not built; the hero shows settled. Hover on BOOK A DEMO / WATCH A VIDEO showed no visible change.
- No video; the demo form is static.

---

# Replica Specification

## §1 Identity
CAIRN NORTH — "A NEXT-GEN DIGITAL TOOL FOR REAL ESTATE DEVELOPERS." Design, estimate and shop in one tool.

## §2 Top bar
"CAIRN NORTH", "EN/ES", yellow pill "BOOK A DEMO", yellow square menu button.

## §3 Hero (white)
Giant words "DESIGN" (left), "ESTIMATE" (centre, low), "SHOP" (right). Yellow block bottom-right with H1 "A NEXT-GEN DIGITAL TOOL FOR REAL ESTATE DEVELOPERS." List "■ CREATE HIGH-FIDELITY 3D INTERIORS", "■ CALCULATE REAL PRICES", "■ ORDER REAL PRODUCTS"; link "▶ WATCH A VIDEO"; button "BOOK A DEMO". Bottom edge "3-IN-1 SOLUTION FOR [truncated]".

## §4 Real World, Real Data (black, horizontal panels)
"REAL WORLD, REAL DATA".
- "GLOBAL MAPS INTEGRATION" — "The building is placed directly onto real-world terrain using live satellite data from a satellite map service — allowing your clients to explore the location in its actual urban context."
- "PHOTOREALISTIC VISUALIZATION" — "Create realistic renders in real time to see your design come to life instantly."
- "FULL CAMERA CONTROL" — "Fly, walk, focus, and adjust depth of field with intuitive camera settings — explore the space from any angle, just like in a real-time walkthrough." Icons "FLYTHROUGH", "WALKTHROUGH", "FOCUS", "ORBITAL MODE".

## §5 Interiors
"LIMITLESS INTERIOR CUSTOMIZATION", "INTERACTIVE INFRASTRUCTURE", "FULL CUSTOMIZATION".

## §6 Benefits strip (partial)
"KEY BENEFITS" / "FOR REAL ESTATE DEVELOPERS" — the rest was not readable; do not complete it.

## §7 Demo form
"MAXIMIZE THE POTENTIAL OF YOUR REAL ESTATE PROJECTS", "SCHEDULE A DEMO", fields "NAME", "COMPANY", "E-MAIL", button "SUBMIT", note "By submitting this form, you agree to our Privacy Policy and and allow us to contact you."

## §8 Footer (black, dotted map)
"3-IN-1 TOOL FOR REAL ESTATE DEVELOPERS.", links "DESIGN ESTIMATE SHOP BENEFITS", "EN/ES", "hello@cairnprovisionsnorth.example", "PORTVELL, CATALARA", "CAIRN NORTH", "Made by studio vell with [truncated]".

## §9 DESIGN view
The Real World, Real Data section shown clearly: gold sphere "DESIGN" on the left with "ESTIMATE" and "SHOP" below, a wireframe building with coloured pins, a photoreal tower placeholder and camera-control icons.

## §8A Motion Table
| # | Motion | Trigger | Value | Status |
|---|---|---|---|---|
| 1 | Grey loading counter | load | 4s (source script) | unverified, not built |
| 2 | Letter reveal | scroll, top 60% | 0.4s power2.out, stagger 0.02s | verified |
| 3 | BOOK A DEMO hover | hover | none observed (CSS has .2s to #deb52c) | unverified |
| 4 | Hero words appear after loader | load | not recorded | unverified |

## Responsive
Only desktop observed. Below 992px the giant words shrink, panels stack vertically and the H1 block goes full width.

## What Does Not Exist
Cookie modal, chat widget, working form, video, prices (skipped by the horizontal scroll), full benefits strip.

## Build
One `index.html`, inline CSS/JS, hash route `#/design`, horizontal panel strip (scroll-snap), per-letter reveal with IntersectionObserver, prefers-reduced-motion support.

## Verify
- Giant DESIGN / ESTIMATE / SHOP and the yellow H1 block are present.
- Typo "and and" and truncation markers are preserved.
- No external requests or media tags.

# Northstack Studio — Creative Tech Studio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who rebuilds immersive WebGL studio sites with plain HTML, CSS and a little JS.

## Goal
Build a 1:1 replica of the Northstack Studio homepage (https://northstackstudio.example), a fictional creative tech studio based in Paris and Dubai that crafts immersive 3D web experiences. The homepage is a full-screen, looping 3D carousel of ten projects. One self-contained `index.html` with inline CSS and JS, no external assets, no `<video>`, no real WebGL.

## Rules
- Copy text verbatim; do not invent sections. The lower homepage sections (approach, services, awards, testimonials, blog) were never reached and must not be built.
- Colours (visual estimates): black `#000000` background, white `#ffffff` text, grey `#8a8a8a` secondary, warm orange glow `#ff6200` / `#ffdc72` around the "Contact us" pill. Scene colours: light blue `#b8d4e8`, blue-violet `#4a4a8a`, green `#2a5a3a`, teal `#2a6a7a`, dark blue `#1a2a4a`, gold `#c9a227`, pale blue-grey `#b8c4d0`.
- Type: a heavy geometric grotesque (generic sans-serif stack), uppercase bold for the wordmark, very large bold white project names.
- 3D scenes become labelled CSS/SVG panels with simple motion: a curved panel with wavy edges over dark undulating dunes.
- No loader, no cookie dialog, no prices. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Northstack Studio", creative tech studio, Paris & Dubai. Observed on desktop 1919×998.

## §2 Header
Fixed on black: uppercase white wordmark "Northstack Studio" top left, a "Toggle sound" control drawn as a short line, links "Our works" and "About us", and a white pill "Contact us" with a warm orange glow (gradient glow loops over 15–20s; hover glow travel .8s `cubic-bezier(.25,.6,.3,1)`).

## §3 Hero
Full-screen black canvas with a rippling grey smoke / fluid texture and the large "Northstack Studio" wordmark in the centre. "Paris" bottom left, "Dubai" bottom right, a centred "Scroll" indicator with a small vertical bar (bounce 1.6s ease-in-out infinite). Intro (from page structure): "Northstack Studio is a creative tech studio crafting immersive 3D web experiences, motion design, and interactive digital campaigns for luxury and global brands."

## §4 Works carousel
Scroll advances a full-screen, 3D-warped carousel one project per wheel step. Project name huge, bold, white and centred; "PREV" bottom left, "NEXT" bottom right; a centred pill "Visit this Northstack Studio". Ten projects in order, then it loops back to the first:
1. Aqualis — a white pump bottle floating on light blue.
2. Harbour District - 4th edition — a blue-violet night arch over a city.
3. Maison Vellum — a lush green garden arch.
4. Voltaire Motors — an aerial teal 3D city.
5. Medline Explorer — a dark blue network of hospital machines.
6. Ironquill Games — a golden warrior statue on a dark starry sky.
7. Rasm — a dark green Arabic / Latin logo.
8. Ledger Banking — a 3D digital city with neon light.
9. Caisse Civique — a pale blue-grey 3D district render.
10. Djinni Soda — a dark green billboard with three drink cans.

## §5 Featured projects
A grid of the same ten projects as image links (present in the page structure, not seen visually).

## §6 Footer (seen on the 404 pages)
"Paris — France", "Dubai — United Arab Emirates", "Ready to start your project?", links "Get the deck" / "Drop us a line" / "Let's talk", Instagram / LinkedIn, "© 2026 Northstack Studio. All rights reserved.", "Legal notice", "hello@northstackstudio.example", "back to top", "NEXT PAGE — Know more about Northstack Studio / You are one click away". A grey marquee repeats "LET'S TALK" alternating with "يلا نتكلم".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero smoke | Load | Grey fluid ripples on black | verified |
| 2 | Carousel | Wheel | One project per step, loops after ten | verified |
| 3 | PREV / NEXT | Click | Visible, not clicked | verified (visible) |
| 4 | Warped panel | Scroll | Curved panel, wavy edges, dunes below | verified |
| 5 | Bottle | Idle | Bottle floats between frames | verified |
| 6 | Visit pill | Click | Not clicked | not verified |
| 7 | Loader | Load | None | does not exist |

## Responsive
Only desktop observed. Source breakpoints 1024 / 768 / 480 px; on narrow screens the project name shrinks (2.06rem → 1.6rem) and the controls stay at the bottom.

## What Does Not Exist
No pricing, no approach / services / awards / testimonials / blog sections, no homepage footer (the footer was only seen on the 404 pages), no loader, video or cookie dialog. Nav targets were never clicked.

## Build
Single `index.html`; scenes as CSS gradients + inline SVG; JS for wheel/keyboard/button stepping with loop, smoke animation and the glow.

## Verify
Wheel steps through the ten names in order and loops; PREV / NEXT work; the pill and the header match; reduced motion stops the smoke and float.

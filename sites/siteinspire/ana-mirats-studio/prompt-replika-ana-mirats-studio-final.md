# Cinder Press 83 — Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a design studio portfolio exactly as specified.

## Goal
Build one self-contained index.html replicating the homepage of Cinder Press 83 (cinderpress83.example): a one-row header, a full-screen 3-slide hero carousel with a huge red wordmark, counter and progress bar, and a full-width red footer; plus a Studio view.

## Rules
- Copy text verbatim; keep capitals as written.
- Inline CSS/JS only; no external fonts, images, video or libraries. Bold grotesque generic sans-serif.
- Carousel media are labelled panels (no video elements).
- No cookie banner, no extra sections, no hero subtext or button.
- Respect prefers-reduced-motion (no auto-advance, no fades).

---

# Replica Specification

## §1 Identity
- Brand: Cinder Press 83 ("Cinder Press 83 Estudio"), a design studio "working since 2003" in Costamar.
- Palette: red #E30613 (wordmark, footer background), white #FFFFFF, near-black #111111, faded grey #9A9A9A, light grey #D9D9D9 (progress track).
- Radius 0, no shadows.

## §2 Header (all views)
Logo "Cinder Press 83" left, "ESTUDIO" right. Centered nav: "PROJECTS", "STUDIO", "OBJECTS", "CONTACT", "INSTAGRAM", "ES / EN" (ES faded, EN active). CONTACT scrolls to the footer.

## §3 Hero carousel (full screen)
- H1 "Cinder Press 83 Estudio" in very large red bold capitals spanning the width; fades in.
- Slides: 1/3 "BARRIERS" — "Branding, Packaging, Art Direction & Website Design"; 2/3 — no heading, image labels "Grapho(Social)" and "Grapho(Talents)"; 3/3 "MARLEN BAUM CATALOGUE" — "Editorial", spread "Across the Coast".
- Counter "1/3" and a thin progress bar bottom right.

## §4 Footer (red, all views)
"hello@cinderpress83.example", "(+00) 555 010 249", "LLAMBRES, 12", "00000 COSTAMAR", "INSTAGRAM".

## §5 Studio view
- H1 "ABOUT THE STUDIO"; "working since 2003".
- "STRATEGY AND LANGUAGE" — "Positioning", "Naming", "Taglines", "Tone of Voice", "Copywriting"
- "IDENTITY AND ART DIRECTION" — "Visual Identity", "Corporate Image", "Packaging", "Editorial Design", "Signage", "2D/3D motion"
- "DIGITAL ENVIRONMENT AND CONTENT" — "Web Design", "Ecommerce", "Social Media", "Digital Communication", "Content Creation", "Photography", "Vídeo"
- Clients include "Bellora", "Bimbo Cosas", "Scalpel & Co", "Zelia Home".
- "Subscribe to our Newsletter": field "Your email", button "Send" (not submitted).

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Slide title | slide becomes active | opacity 0 → 1 | 500ms | ease |
| Pagination | slide change | opacity | 300ms | default |
| Carousel | auto / click | horizontal slide (transform) | set by JS (build 800ms) | ease |
| H1 | load | fade in | not recorded | — |

## Responsive
Only desktop observed. On narrow screens the nav wraps under the logo and the H1 scales with viewport width.

## What Does Not Exist
No contact page or form, no blog, no pricing, no cookie banner, no hero CTA.

## Build
Single index.html, inline CSS/JS.

## Verify
Header order; three slides with counter and progress; red footer lines; Studio view toggles.

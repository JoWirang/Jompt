# Vespera 340 — Creative Digital Studio "Unsupported Browser" Page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the only page that could be observed for a creative digital experiences studio: its full-screen "browser not supported" page.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets, no images) reproducing the unsupported page below, plus a small note panel explaining the redirect.

## Rules
1. Use only the copy listed here. Do not invent navigation, sections, prices or testimonials; none exist.
2. Generic font families only (monospace for the heading).
3. The scene is CSS gradients and shapes; no `<img>`, no `<video>`, no canvas image files.
4. No cookie banner, loader or pop-up. Single viewport, no scrollbar.
5. Respect prefers-reduced-motion (no fade, no drift).

---

# Replica Specification

## §1 Identity
- Name: Vespera 340 — https://vespera340.example
- Type: creative digital experiences studio. Every requested URL redirected to /unsupported in both test browsers.
- Tab title: "Not Supported" (the homepage briefly showed "Vespera 340 · Creative Digital Experiences" before the redirect).

## §2 Palette and Type
- Pure black base with a very dark navy, underwater-like scene.
- Heading in small white monospace capitals at 0.8 opacity, 18px, centred, padding-top 25vh.

## §3 Scene
- Centre: a large iridescent, glass-like ring / teardrop outline containing a stylised "a" mark.
- Left of the ring: a small dark jellyfish shape.
- Lower left: scattered glowing blue dots / particles. Lower right: gold-green specks.
- Between screenshots the particles, the jellyfish position and the ring's iridescent highlight shifted slightly; the central mark itself did not move.

## §4 Heading
- H1 "YOUR BROWSER IS NOT SUPPORTED" (only heading, no H2), fading in from very dim.

## §5 Note Panel (replica only)
- "Note: this URL redirected immediately to /unsupported in both browser environments, so no page content could be observed. The homepage title was briefly shown as "Vespera 340 · Creative Digital Experiences" before the redirect. No other text, navigation, links, buttons, forms, prices, testimonials or footer were visible, and none were present in the page structure."

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | H1 fade-in (fadeInOpacity) | 2 s, 1 iteration | ease-in | Verified |
| 2 | Particle drift | not recorded (replica slow drift) | not recorded | Verified |
| 3 | Jellyfish shifts position | not recorded | not recorded | Verified |
| 4 | Ring iridescent highlight shifts | not recorded | not recorded | Verified |
| 5 | Central mark does not move | — | — | Verified |
| 6 | Brief black viewport before redirect | not recorded | not recorded | Verified |

## Responsive
One viewport at every size; scale the ring with vmin units.

## What Does Not Exist
- No navigation, links, buttons, forms, footer, prices, testimonials, cookie banner, video or iframe.
- No normal site content was observed; this build is a placeholder until a live observation succeeds.

## Build
Single `index.html`; fixed full-screen scene with radial gradients; conic-gradient ring; CSS jellyfish and particles with slow drift; H1 fade-in 2 s ease-in; small note panel at the bottom.

## Verify
Heading text exact; no scrollbar; no external URLs; motion stops under reduced motion.

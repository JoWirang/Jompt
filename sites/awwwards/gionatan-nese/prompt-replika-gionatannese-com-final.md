# Lucan Reeve Studio — Multi-Disciplinary Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds airy, collage-driven designer portfolios with scroll-scrubbed hero compositions and quiet typography.

## Goal
Build a 1:1 replica of the portfolio of Lucan Reeve Studio, a fictional multi-disciplinary designer. The homepage is a very long scroll-driven hero: a loose spiral collage of photos and graphics that spreads out, rotates, tilts and re-converges. Below it sit an intro paragraph, five selected projects and seven explorations. A second page, Projects, lists the same five projects plus two "Coming soon" entries.

## Rules
- Copy text verbatim, keeping quirks: "3D Design Explroation" (misspelled), repeated "Let's work together" is NOT built (footer text is not part of the build).
- The hero has NO visible large heading. The title "Lucan Reeve Studio — Multi-Disciplinary Designer" exists only as hidden page text.
- Do not build a cookie banner, newsletter, marquee or extra pages. "Turn on sound" and "About 3" have no known behaviour: render them, do nothing.
- "Creative Space 1" jumps to the top of the hero (no animation).
- Photos are CSS / SVG placeholders (black card with silver cylinder, red car, garden, portrait, flower and so on); no external images, no `<video>`.
- Respect `prefers-reduced-motion`: static collage, no scrubbing, no reveals.

---

# Replica Specification

## §1 Identity
- Name: **Lucan Reeve Studio**; mark "LR.D" (small, bold).
- Tab titles: homepage "Lucan Reeve Studio — Multi-Disciplinary Designer"; projects "Projects — Lucan Reeve Studio".

## §2 Site Map
- `/` homepage: preloader, header, hero collage, intro paragraph, Selected work, Explorations.
- `/projects`: Projects page (header, heading, 5 projects, Coming soon, centred footer). Build as a hash view `#/projects`.
- Header: left "LR.D"; centre "Creative Space 1", "Projects 2", "About 3" (the numbers are part of the labels); right "Turn on sound".

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--bg` | `#EFEEEA` | Very pale grey-cream ground |
| `--ink` | `#111111` | Text, black collage card |
| `--pill` | `#DAD8D2` | Nav hover pill |
| `--mute` | `#7A7871` | Secondary labels |
Collage images bring their own colour (red, green, pastel).

## §4 Typography
Nav and labels: thin small caps-style sans-serif (stand-in "Inter" 400, uppercase 11–12px, tracking .06em). Section headings: large dark serif (stand-in "Cormorant Garamond" / "Fraunces"). Mark "LR.D": small, bold.

## §5 General Layout
- Fixed header, transparent; generous whitespace; hero is a sticky full-viewport stage inside a ~50-screen-tall scroll track.
- Project rows: full-width image with title, category and description beside it.

## §6 Section Order
Preloader → Header → Hero collage → Intro paragraph → Selected work → Explorations. Projects page: Header → heading → five projects → Coming soon → footer.

## §7 Per-Section Spec
### 7.1 Preloader
Pale ground. "Lucan Reeve Studio" left, "LR .D" centre, "Multi-Disciplinary Designer" right. A large counter bottom centre counts up (…056 → …070) while small images assemble into a spiral; then the hero appears. (Keep to ~2.5s in the build.)
### 7.2 Hero
Loose spiral of ~30 small cards (black card with silver cylinder, red car, garden, portrait, flower, etc.) on the pale ground. Scrolling spreads them outward, rotates the whole spiral, changes tilt, then re-converges tighter; scrolling up reverses it. Hovering the central black card shows the caption "Modercromo 3D Design Exploration" bottom centre.
### 7.3 Intro paragraph
"I design, develop and direct digital experiences that live between art and technology — where every pixel has a purpose, and every interaction tells a story. From award-winning websites and bold brand identities to immersive WebGL scenes and interactive 3D worlds, my work is a playground of creativity, precision and experimentation. Take a look around, explore, and get lost in the details."
### 7.4 Selected work (5)
1. "Tengile MalaMala Collection" / "Website Design" / "A new digital home for the Tengile MalaMala Collection, bringing together two distinctive names in South African luxury safari. We created a refined, immersive website that balances MalaMala's rich heritage with Tengile's contemporary spirit, using considered typography, subtle motion and high-quality imagery."
2. "Lucan Reeve Studio, Website & Identity" / "Website Design, Visual Identity" / "The personal branding and portfolio website explore the relationship between identity, design, and digital expression."
3. "Anchor" / "Website & Identity" / "A brand identity for Anchor Apparel, from visual language to tone of voice, translated into a t-shirt line and a playful website." (cut)
4. "Prancer 330 P4 Concept" / "Design Exploration" / "An immersive digital tribute to the Prancer 330 P4, reimagining the iconic racing car's heritage through..." (cut)
5. "Erina Basto" / "Creative Direction" / "Luc and Erina have known each other for years. When she asked him to design her new website, he couldn't say no. So he created something as elegant and..." (cut)
### 7.5 Explorations (7)
"Modercromo" / "3D Design Exploration"; "Studio Lucan Reeve" / "Brand Strategy, Visual Identity, Website"; "Curtis" / "Visual Identity, 3D Design Exploration"; "Minerals—" / "3D Design Explroation"; "4" / "Design Exploration"; "Timeless PRX" / "Design Exploration"; "Ciao" / "Design Exploration".
### 7.6 Projects page
Heading "Projects", subheading "Selected work by Lucan Reeve Studio — art direction, visual identity, websites and interactive experience". The same five projects (images reveal one by one from below on scroll). Then "Coming soon": "Verniciatura Rosa— Brand Strategy, Website Design, Visual Identity" and "Neshamah— Brand Strategy, Visual Identity" (image: smoky beige-grey with the word "NESHAMAH" in thin spaced white capitals). Footer centred: "Lucan Reeve Studio ©2026 All Rights Reserved". Hovering a project image shows a small "View" label following the cursor near an arrow.

## §8 Components & Interactions
Preloader counter, scroll-scrubbed collage, hover caption, nav hover pill (pale grey), project image reveal from below, cursor "View" label.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Counter + spiral | load | Counts up, collage assembles | ~2.5 s (stand-in) |
| 2 | Hero collage | scroll | Spread, rotate, tilt, re-converge (reversible) | scroll-linked |
| 3 | Black card | hover | Caption appears | .3s |
| 4 | Nav links | hover | Pale grey pill behind link | .25s |
| 5 | Project images | scroll (Projects) | Reveal one by one from below | .8s |
| 6 | Project image | hover | "View" label follows cursor | rAF |
| 7 | Creative Space 1 | click | Jump to top | instant |

## Responsive
Only desktop was observed. Below 768px the collage shrinks to 60% and project rows stack.

## What Does Not Exist
No hero heading, no cookie banner, no footer on the homepage, no newsletter, no marquee, no behaviour for sound / About.

## Build
One self-contained `index.html`, inline CSS / JS, CSS-only collage cards, hash routing.

## Verify
- Collage spreads then re-converges while scrolling and reverses upward.
- All copy matches §7, including "Explroation".
- Projects page reveals images one by one and shows "View" on hover.

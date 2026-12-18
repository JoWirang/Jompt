# Tamarind House — Global Creative CGI Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold, black-and-white studio sites where full-colour CGI product imagery carries the page, exactly as observed.

## Goal
Build a 1:1 replica of the Tamarind House homepage, a fictional global creative CGI studio (VFX, motion, product + brand, food + drink) founded in 2010 and based in a former brewery. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Do not write three-letter currency codes and show no prices.

## Rules
- Colours: white `#FFFFFF`, black `#111111`, grey `#888888`. Colour only comes from product imagery: red/orange running shoes, Zesto green, Fizzwell pink, Froya purple, dark teal.
- Type: large black sans headings; small uppercase section labels ("RECENT WORK", "OUR EXPERTISE", "OUR SERVICES", "PHOTOGRAM"). H1 36px on phones up to 100px on very wide screens. Generic font stacks only.
- Replace the showreel video and all photos with gradient panels plus a CSS frame-change animation.
- No loader, no cookie banner, no popups, no chat. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Tamarind House" (lowercase text logo), tamarindhouse.example. Long scrolling homepage. Footer copyright "© Tamarind House 2010-2026".

## §2 Header
White, black text. Left "Tamarind House"; right "Work", "About", "Expertise", "TamarindLab®", "More +". Hides when scrolling down and returns at the top (max-height/opacity 500ms).

## §3 Hero
Three-line headline "A global creative CGI studio for future-facing brands and agencies." (fade-in 1500ms). Full-width autoplaying showreel: frames of a bright red/orange running shoe close-up; chrome motorbike frame on black; purple/pink/green shoe on orange-red with CGI tracking marks "x: 530 y: 169", "x: 955 y: 223"; lime-green fabric close-up; white/green "FlowSupport" shoe on blue-grey. White "Play Showreel" button with a play triangle bottom left; thin down arrow bottom right.

## §4 Intro
Giant black "PUSH BEYOND REALITY®" filling the viewport and growing on scroll. Then "Driven by design and obsessed with detail, we turn product innovation into distinctive visual stories." and "Bringing together creative direction, CGI and technology, we push the craft, solve complex production challenges and build visual worlds beyond reality – with outcomes that are very real."

## §5 Recent Work
"RECENT WORK" + "View all work". Two-column cards: "STRIDA SKYBOUND™ 6" (neon-green shoe on dark teal); "ZESTO Global Rebrand CGI Toolkit" (green can with condensation and lemon); "STRIDA VELOCITA™" (red/orange shoe); "FROYA Asset Toolkit" (chocolate-coated frozen-yoghurt pieces falling into melted chocolate on purple). The layout shifts between the grid and stacked full-width images with small white label boxes.

## §6 Our Expertise
"CGI Production" — "PRODUCT + BRAND" (pale shoe with yellow/orange sole on orange bubble shapes); "FIZZWELL Drink CGI VFX Hero Visual" — "FOOD + DRINK" (pink background, "FIZZWELL Crisp Apple" can balancing on a red apple).

## §7 Our Services
Black square bullets, 2×2 list without descriptions: "Creative Direction", "CGI + Motion", "Content Systems", "Creative Technology".

## §8 Showreel 2026 & CTA
"Showreel" / "2026" over a blurred pale pink/purple still with a second "Play Showreel" button. Right-aligned CTA "Have a project in mind?" (black) "Get in touch." (grey).

## §9 Photogram
"PHOTOGRAM" / "A glimpse into our world" — 11 tiles (underwater wine preserver, seal mascot, Zesto, running shoes, Fizzwell x Dollhouse, a design-award gold post, a cola brand post).

## §10 Footer
Black. "UK" with a live ticking clock. "LONDON — 1 Example Road, London, EX1 0AA, +44 (0) 0000 000 000"; "RIVERSIDE — 2 Brewery Lane, Riverside, EX2 0AA, +44 (0)0000 000 000"; hello@tamarindhouse.example; "Design-led CGI to craft otherwise impossible stories."; "Linkline", "Photogram". Marquee "PUSH BEYOND REALITY®" ×3 (20s linear). Bottom bar "↑ Back to top", "© Tamarind House 2010-2026", "Cookies", "Privacy Policy", "Terms".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Showreel frame changes | load / scroll | CSS stand-in | Verified |
| 2 | Giant intro text grows | scroll | fade-in 1500ms, JS scale | Verified |
| 3 | Recent Work grid ↔ full-width | scroll | not timed | Verified (mechanism unknown) |
| 4 | Live footer clock | load | 1s interval | Verified |
| 5 | Footer marquee | auto | 20s linear infinite | From CSS |
| 6 | Header hide/show | scroll | 500ms | From markup |
| 7 | Link underline hover | hover | 500ms width | Not tested |

## Responsive
Desktop 1919×998 observed. Breakpoints 640/768/1024/1200/1440/1920px; collapse grids to one column on phones.

## What Does Not Exist
No prices, no loader, no cookie banner, no popups, no chat widget, no hero subheadline. The "Latest" carousel and the "More" menu exist in markup but were never seen; do not build them.

## Build
Single `index.html` in the order above. Links to "#".

## Verify
Compare section by section; list differences as No. | Section | Source | Replica | Fix | Priority.

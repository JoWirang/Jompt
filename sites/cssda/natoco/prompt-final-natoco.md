# Kestrel Works Systems — Coatings & Fine Chemicals Corporate Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds airy Japanese-style corporate sites: pale gradients, large white headlines, generous empty space and quiet scroll-driven motion.

## Goal
Build a 1:1 replica of the Kestrel Works Systems homepage, a fictional paint, coatings and fine-chemicals manufacturer whose message is "evolution of the surface". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>` — the hero film and texture clips become labelled gradient panels). Japanese copy from the source is given here in English translation; keep it verbatim as written below.

## Rules
- Colours: logo red `#B80315`, light grey `#C8C8CF`, mid grey `#848789`, pink `#D68F96`, peach `#FCAC98`, blue-grey `#434D5D`, white, pale grey/blue hero gradient.
- Type: a clean sans stack for English headings, a Japanese-friendly system sans stack for body ("Hiragino Sans", "Yu Gothic", sans-serif). Generic stacks only.
- Fixed header (logo left, "Language JP / EN" and "Menu" right), fixed dark-grey "Contact" button at the bottom right, fixed small circle indicator at the bottom left (1s linear loop) and vertical "Scroll down" text at the left edge.
- Common transitions: color .3s ease-out, transform .3s ease-out.
- No cookie banner, modal, pop-up or loader. No prices, no testimonials.
- Respect `prefers-reduced-motion` (stop the circle loop, arrow nudge and the striped sphere rotation).

---

# Replica Specification

## §1 Identity
Brand "Kestrel Works Systems" (company "Kestrel Works Systems Co., Ltd."), tagline "A company building a better society through the evolution of the surface". Tab title "Kestrel Works Systems - A company building a better society through the evolution of the surface".

## §2 Header and Menu
Fixed header with a red wordmark "Kestrel Works Systems", "Language JP / EN", "Menu". The menu overlay lists: "Future Action", "About Us", "Our Service", "Research & Development", "Design", "Products", "News", "IR News", "Recruit", "Contact Us".

## §3 Hero
Pale grey-blue gradient with a thin white horizontal line, a labelled film panel ("[Hero film — factory and lab footage, autoplay loop muted on source]"), H1 in two lines "Cover the world" / "with unique ideas." in large white type, subtitle "A company building a better society through the evolution of the surface".

## §4 Intro
A large multicoloured striped sphere (inline SVG) that rotates with scroll beside H2 "Paint goes beyond paint". Copy: "Paint supports society and people in every place. Through the surface, we want to create new value and a new future." Button "View Full Movie" with a red play icon over a factory photo placeholder (not clicked on the source; opens nothing).

## §5 Future Action / About Us
H2 "Future Action" with sub "Our efforts for the future"; H2 "About Us" with sub "Company information"; each with an arrow link (arrow nudges, 1s loop).

## §6 Our Service
H2 "Our Service" with three cards: "Fine Chemicals Business", "Coatings Business", "Distillation Business".

## §7 Development and Design
H2 "Development" (striped sphere again) and H2 "Design", each a short block with a large empty white field above it.

## §8 Products
A large red panel slides in horizontally as you scroll. H2 "Products" with six categories: "For Mobility", "For Film", "For Information Devices", "For Metal", "For Exterior Building Materials", "For Interior Building Materials".

## §9 News, IR News, Contact
"News" dates 2026.11.25, 2026.11.14, 2026.11.14; "IR News" dates 2026.11.14, 2026.10.30 (headlines were listing-only; show "—" placeholders). "Contact Us" block and three bottom cards ("Recruit", "Sustainability", "Contact"), the recruit card with a 70s linear image strip.

## §10 Footer
"Kestrel Works Systems Head Office", "18 Example Hill, Harbourton 000-0000", "Map", "Privacy Policy", "EDI", "©︎ 2022 Kestrel Works Systems Co., Ltd.", "JP" / "EN". No phone or email.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Fixed header | Scroll | Stays on top | — (verified) |
| 2 | Fixed Contact button | — | Bottom right | — (verified) |
| 3 | Circle indicator | Auto | Rotating loop | 1s linear infinite (verified) |
| 4 | Striped sphere | Scroll | Stripes rotate / shift | not measured |
| 5 | Red Products panel | Scroll | Slides in horizontally | not measured |
| 6 | Hero film | Auto | Labelled panel instead of video | — |
| 7 | Recruit strip | Auto | Horizontal slideshow | 70s linear infinite (verified) |
| 8 | Arrow icon | Auto | Nudge right | 1s infinite ease (verified) |
| 9 | Link colour | Hover | Colour change | .3s ease-out (verified) |

## Responsive
Breakpoints 829px and 1000px; header height 18rem on mobile, 12rem from 829px. Cards stack under 829px.

## What Does Not Exist
No cookie banner, modal, pop-up or sign-in wall; no prices; no testimonials; no phone or email in the footer; no `<video>` or iframe in the build.

## Build
One `index.html`; JS toggles the menu, rotates the sphere and slides the red panel from scroll position.

## Verify
- H1 "Cover the world / with unique ideas.", three service cards, six product categories.
- Fixed header, Contact button and circle indicator stay in place while scrolling.
- No external requests or media tags; reduced motion stops loops.

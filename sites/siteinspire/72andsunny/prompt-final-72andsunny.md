# Vespera 925 — Creative Advertising Agency Homepage (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the homepage of a global creative advertising agency.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) reproducing the homepage below, with verbatim English copy.

## Rules
1. Copy text verbatim. No testimonials were observed; do not write any.
2. Generic font families only (a wide geometric sans-serif look via sans-serif stacks).
3. Hero media is drawn with CSS gradients; no `<video>`, no images.
4. The carousel interval was not recorded; the replica advances every 5 seconds (replica value, not measured).
5. No cookie banner, loader or pop-up. Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Name: Vespera 925 — https://vespera925.example
- Type: global creative advertising agency (React single-page homepage).
- Hidden H1 (visually hidden): "Vespera 925 - a global creative advertising agency".

## §2 Palette and Type
- Clean white page, black text, black footer.
- Accents: orange-red gradient and bright mint green.
- Large wide sans headings (about 6vw on desktop), body 16-24px.

## §3 Header
- Brand "Vespera 925" at left, menu icon (☰) at right.

## §4 Hero Carousel
- Full-screen carousel with moving, video-like imagery and three slide progress bars at the bottom (first active).
- Slides: "Layla’s — Jump On, America"; "e.v.e. — Melisa" with quote "THE CHASE IS ABOUT TO PAY OFF. / LET’S BLEEPING GO"; "Gridiron League — The Season Is Your Stage".
- First view is mostly pale with only the slide caption; reload returns to the top on the "e.v.e. — Melisa" slide.

## §5 Intro Statements
- H2 "At Vespera 925, we unlock possibilities for the most ambitious brands in the world."
- H2 "Creativity is our superpower."
- H2 "We are strategic and creative thinkers who set the course for what your brand should do, and not just could do."

## §6 Work We Make
Twelve tiles: "Pixelia Phone — Meet The Neighbors", "Gridiron League — The Season Is Your Stage", "Paymoo — Paymoo Me", "e.v.e. — Melisa", "Tazeli — Brew Yourself", "Layla’s — Jump On, America", "Pixelia Fiber", "Stridea — Why We Strive", "Samsara — Savor the Now", "Pinboard — Don’t Go Through Life Without A Plan", "Pixelia Phone — The Pixel Experience", "GoDomain".

## §7 Our Culture
- H2 "Our Culture"
- H2 "We Are Obsessively Committed to Radical Diversity, Optimism, and the Pursuit of Possibility."

## §8 Partners
31 names (marquee): Adeline, Amberly, Bramble Doll, Birch & Juniper’s, Bud Lumen, Call of Valor, Coachline, Diet Fizz, DashDoor, Etsel, Expedio, Pixelia, Hondo, JBX, KFG, Kohlby’s, Levan’s, Lulumora, Matchly, Metro, Gridiron League, Pinboard, Red Stag, Samsara, Spotlite, Stridea, Tazeli, Eats Express, Unifold, Paymoo, Yahu.

## §9 Footer (black)
- H2 "Curious about working together?"
- New Business: ny@, la@, eu@, syd@, sg@, hello@vespera925.example
- PR/Comms: hello@vespera925.example
- Job Inquiries: hello@vespera925.example
- "© Vespera 925 2026 · Terms · Privacy · Photogram · LinkLine · Blog"

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel auto-advance | interval not recorded (replica 5 s) | not recorded | Verified |
| 2 | Slide progress bars | grow over the slide | linear | Verified |
| 3 | growRight | 3 s forwards | linear | Verified |
| 4 | fadeIn | 1 s forwards | ease-in | Verified |
| 5 | Partner marquee | 8 s infinite | linear | Verified |
| 6 | bubble | 1 s | not recorded | Verified |
| 7 | Opacity transitions | 1 s | ease-out | Verified |

## Responsive
Breakpoints: 970px (desktop up), 1300px, 1800px. Below 970px the work grid becomes one column and headings scale down.

## What Does Not Exist
- No testimonials, prices, cookie banner, iframe or form on the homepage.
- Sub-pages (/about, /contact, blank /pricing, /blog, /careers) are out of scope here.

## Build
Single `index.html`; CSS-gradient slides that cross-fade every 5 s with progress bars; CSS marquee for partners; hidden H1; reduced-motion stops carousel and marquee.

## Verify
All copy verbatim; three progress bars; 12 work tiles; 31 partners; no external URLs.

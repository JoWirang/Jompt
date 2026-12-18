# Camber Design Systems — Web Design Agency Profile (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (agency sites, scroll storytelling, 3D-style motion, accessibility). You rebuild the Camber Design Systems homepage (camberdesignsystems.example) 1:1 from the specification below.

## Goal
One self-contained homepage for an award-winning web design agency: yellow preloader, fixed yellow header pill with a "Menu" drop-down, golden pampas-grass hero, founder manifesto, a pinned 3D-style scene with stats, "SELECTED WORKS" with tilted laptop cards, Services and a footer. All hex values are visual estimates.

## Rules
- Copy text verbatim. Keep the bracketed form in the founder quote: "Every project at [Camber Design Systems] should move something forward…".
- Do not change numbers: "More Than +350 Projects in 15 years", "45+", "350+", "7 Nov 2026".
- Add nothing: no extra sections, forms, popups, cookie banner, newsletter, eyebrows or marquees.
- "Scroll to explore" is an anchor to `#section-ceo`; "View All Cases" links to the Works page (`/projects/`).
- The site is multi-page (Home, Works, Studio, Blog, Contact us); this build is the homepage only — keep the links.
- Services list lives in the footer. Headings are huge and heavy; "SELECTED WORKS" is a small spaced mono-style label.
- Replace all photos and work images with CSS/SVG stand-ins of the same composition (golden grass, laptops).

---

# Replica Specification

## §1 Identity
Camber Design Systems — camberdesignsystems.example — company profile and portfolio of an award-winning web design agency. Gallery award: Website of the Day, 7 Nov 2026; final score 8.10. Category: Agency. Gallery "About": "Camber Design Systems is an award-winning web design agency in Kestovia, creating strategic digital experiences for ambitious brands worldwide." English only, light theme.

## §2 Palette and Type
Bright yellow/gold ~#FFD400 (loader, header pill, menu panel); white ~#FFFFFF; black ~#111111; golden grass ~#D9A441; pale blue-grey sky ~#A8B8C8; misty beach greys for the 3D scene. Huge heavy black grotesque headings; small spaced uppercase mono labels; bold black wordmark; regular sans body.

## §3 Preloader and Header
- Preloader: solid yellow, centred logo "Camber Design Systems / CREATIVE WEB DESIGN AGENCY", thin progress line (about one third when first seen); total ~5–8 s.
- Fixed yellow pill header: wordmark + black "Menu" button. Bottom-left award laurels ("Honorable Mention"); bottom-right "Scroll to explore ↓". Black vertical tab "W. Honors" on the right edge.
- Menu: yellow drop-down panel — Home, Works, Studio, Contact us, Blog; "Ask AI About Us" (Ask Assistant A / B / C / D / E about Camber Design Systems); phone "+00 21 0000 0000"; "hello@camberdesignsystems.example"; Persian version (فارسی); Photogram, ProLink.

## §4 Hero
Full-screen golden pampas grass swaying against blue sky (CSS stand-in). Copy: "We design change-making website experiences that finally match the business behind them." Link "Scroll to explore" → `#section-ceo`.

## §5 Why Camber Design Systems? (#section-ceo)
Founder portrait (stand-in) + "Darian Vale, Founder, CEO". Quote: "Every project at [Camber Design Systems] should move something forward: strengthen the brand, accelerate the business, create new opportunities for growth, and even set a standard others respond to. We work with founders and brands who aren't simply looking for a better presence." Block "45+" — "Globally recognized awards (Web Awards Gallery, Design Gallery, Web Showcase)".

## §6 Pinned Scene and Stats
Long pinned scene: a gold chevron logo splits into two rotating gold bars while the camera flies over a misty beach. Stats fade in: "45+ Globally recognized awards", "350+ Projects delivered".

## §7 Selected Works, Services, Footer
- Label "SELECTED WORKS"; heading "More Than +350 Projects in 15 years" whose letters rise/rotate into place; tilted 3D laptop cards rise into view ("Quarry One / Stoneharbor", "Citywave Mobility"); link "View All Cases".
- Services: "What we do?" / "Websites".
- Footer: pages (Home, Works, Studio, Blog, Contact us); Services: Web Design, Web Development, Brand Identity, Motion Design, E-Commerce, SEO, AI Solutions; social: Photogram, X, ProLink, Portfolio Hub, ShotBoard, Web Awards Gallery.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Yellow preloader | load | Logo + progress line, ~5–8 s total | Verified |
| 2 | Hero grass | continuous | Pampas grass sways | Verified |
| 3 | Fixed header pill | scroll | Stays fixed | Verified |
| 4 | Pinned 3D scene | scroll | Chevron splits into two rotating bars, camera glides | Verified |
| 5 | Stats fade-in | scroll | 45+ / 350+ fade in | Verified |
| 6 | Heading letters | scroll | Letters rise/rotate into place | Verified |
| 7 | Laptop cards | scroll | Tilted cards rise into view | Verified |
| 8 | Menu | click | Yellow drop-down panel | Verified |
| 9 | Scroll to explore | click | Jumps to #section-ceo | Verified |
| 10 | Hover on cards/Menu | hover | No visible change | Verified |
| 11 | W. Honors tab, footer motion, Persian page | — | Not observed — keep static | Unobserved |

## Responsive
Desktop observed only. On small screens shrink headings with clamp(), stack the founder block, keep the header pill full width.

## What Does Not Exist
No forms, popups, cookie banner, newsletter, login, cart, prices, pagination, filter/sort/search, map or dark-mode toggle.

## Build
Single `index.html`, inline CSS/JS, generic font stacks, CSS-drawn grass, chevron, beach and laptops; no `<video>`; `prefers-reduced-motion` skips the preloader and scroll animations.

## Verify
Strings present: "Camber Design Systems", hero line, "Scroll to explore", "More Than +350 Projects in 15 years", "SELECTED WORKS", "View All Cases", "45+", "hello@camberdesignsystems.example", "Ask AI About Us", "W. Honors"; no external requests.

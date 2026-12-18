# FINAL PROMPT — REPLICA OF Currents Media North

Rebuild the Currents Media North website (https://currentsmedianorth.example) to match the original 1:1 — appearance, copy, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything. Build ONLY from this specification. Copy text verbatim. Do not change numbers or dates. Do not add sections, pages, copy, buttons, forms, pop-ups, cookie banners, newsletters, or extra decorations not in the specification. Implement rotating typewriter phrases and carousels using CSS/JS animations rather than HTML `<video>` tags. Do not write three-letter currency codes in the build.

# REPLICA SPECIFICATION — Currents Media North

- URL: https://currentsmedianorth.example
- Site type: company profile / landing page — Currents Media North
- Observation date: 26 Nov 2026
- Note: hex values are visual estimates complemented by measured stylesheet tokens below.

## §1. IDENTITY

- Site name: Currents Media North
- URL: https://currentsmedianorth.example
- Site type: company profile / web design & SEO growth agency — Currents Media North
- Observation date: 26 Nov 2026 ~21:29–21:40 +03; homepage reloaded once and scrolled top to bottom section by section
- Page title: `"Currents Media North | Web Experience & SEO Growth"`

## §2. SITE MAP

Long-scroll homepage plus `/contact/` view and custom dark architectural 404 view for `/pricing`, `/about`, `/blog`, `/careers` (no redirects across 404 routes).

| Page | URL | Observation Status |
|---|---|---|
| Homepage | / | Loaded — single long-scroll page |
| Pricing | /pricing | 404 (custom dark 404 screen) |
| About | /about | 404 (same custom template) |
| Blog | /blog | 404 (same custom template) |
| Contact | /contact/ | Loaded (`"Contact Currents Media North"`) |
| Careers | /careers | 404 (same custom template) |

- No cookie consent banner observed.

## §3. COLOR PALETTE

Hex values are visual estimates complemented by measured tokens below.

| Color | Estimated Hex | Used In |
|---|---|---|
| Charcoal black | #0A0A0A | Primary background |
| Off-white | #F2F2F2 | Primary ink, white action buttons |
| Dark slate gray | #2A2A2A | Floating pill header, inactive service headings |
| Light card gray | #E8E8E8 | Contact page cards |

## §4. TYPOGRAPHY

- Bold geometric sans-serif for display headlines (`Build Your / Web Experience`, `404`, dotted halftone footer wordmark).
- Clean regular grotesque sans-serif (`Inter`, `Manrope`) for body copy.
- Small tracked uppercase labels (`WHAT WE DO`, `SELECTED PROJECTS`, `2026 // GALLERY`).
- Monospace typewriter font (`Fira Code` / `IBM Plex Mono`) for the floating pill rotating phrases.

## §5. GENERAL LAYOUT

- Full-width minimalist dark layout (`#0A0A0A`): bottom-left hero display headline, centered top floating pill header sticky on scroll, two-column service switcher, stacked project showcases each with 3-slide carousel (`1 / 3`–`3 / 3`), and halftone canvas-textured footer wordmark.

## §6. SECTION ORDER PER PAGE

Homepage (top to bottom):
1. Floating dark pill header (`#2A2A2A`): left white `CMN` monogram mark (`CMN Logo Icon`); center monospace typewriter phrase (`"BE NOTICED"`, `"BE VISIBLE"`, `"BE REMEMBERED"` with blinking solid block caret); right three-line hamburger menu toggle.
2. Hero (dark background `#000000` / `#0A0A0A`): bottom-left large headline `"Build Your / Web Experience"` + white `"Start a Project"` button; top-left copy `"We build and grow interactive websites for brands that refuse to blend in."`; mid-right compact founder portrait card with `"Book a Call"`.
3. Intro / Founder: `"C. Mercer"` (`Founder & Web Partner`); `"We bridge the gap between your brand and the experience people have online."` and `"Think of us as your website partner, shaping how it looks, keeping it sharp, and helping it grow."`
4. Client Gallery Carousel (`Image Carousel`, `1 / 7`..`7 / 7`): angled website showcase cards labeled `"Client 1"` through `"Client 7"` over dark backdrop.
5. Kinetic Interlude Heading: `"Web, in motion"` with label `"2026 // GALLERY"`.
6. Services (`WHAT WE DO`): four large stacked titles (`"Web Experience"`, `"Web Development"`, `"Web Management"`, `"SEO Growth"`), subtitle `"Design. Develop. Grow."` and `"We design the experience, develop the website, and grow its visibility through search."` Active heading switches cleanly to white (`#FFFFFF`) while inactive titles dim (`#2A2A2A`) and update the right-hand visual collage (website mockup collage for Web Experience, percentage growth charts for SEO Growth).
7. Selected Projects (`SELECTED PROJECTS`): `"We don’t treat launch as the finish line. Some projects start with the website. Others keep growing through search, content, and continuous optimization."` Three projects each with an interactive 3-frame carousel (`1 / 3`, `2 / 3`, `3 / 3`):
   - `"Apex Ortho Clinic"` (`WEBSITE`, `SEO`) — search ranking strategy achieving `#1` across search & AI recommendations.
   - `"Posture Care Network"` (`WEBSITE`) — digital presence across multi-center healthcare clinics.
   - `"Kinetic Rehab"` (`WEBSITE`, `SEO`) — `"192% increase in search visibility across high-intent clinic and treatment queries."`
   Followed by `"More Projects"`.
8. Full-bleed Visual Interlude: monolithic rock & screen art displaying `"Brands for what’s next"` (`Strategy`, `Branding`, `Digital Experience`, `Motion`) with etched `CMN` mark.
9. Closing CTA: `"Let’s build your digital experience"`, `"Your business deserves more than an average digital presence"`, and second white `"Start a Project"` button.
10. FAQ (`FAQ`): 5 closed questions by default (`Why choose Currents Media North?`, `What makes a digital experience different from standard web design?`, `What if your brand is already established and already have a website?`, `What makes an SEO partnership with Currents Media North different?`, `What support can you expect after launch?`).
11. Footer: giant dotted halftone `"Currents Media North"` canvas/typographic wordmark; columns `NAVIGATION` (`Work`, `Studio`, `Contact`) and `PART OF US` (`Nordic Pulse`, `Visual Ledger`, `Social Feed`, `Showcase`, `Portfolio`, `Network`); bottom row `"©2026 Currents Media North"` and `"Back to top"`.

Contact view (`/contact/`): `"Let’s talk ideas"`, `"Tell us where your brand is now and where you want it to go. We’ll figure out what it takes to get you there."`, light gray `#E8E8E8` left card (`E-MAIL — hello@currentsmedianorth.example`), center founder card with `"Book a Call"`, right card (`SOCIALS`), header typewriter phrases `"STRAIGHT TO THE GOOD STUFF"` / `"BIG IDEA? WE’RE LISTENING"`.
404 view: large `"404"`, `"OOPS!"`, `"Even the best explorers take a wrong turn sometimes."`, white `"Back to Home"` button over stepped architectural block art, header typewriter `"YOU TOOK A WRONG TURN"` / `"SOMEWHERE OFF THE GRID"`.

## §7. PER SECTION

- Numeric figures shown: `#1` ranking, `192%` search visibility gain, `2026`, `7` client gallery cards, `3` projects × `3` frames, and `5` FAQ questions. Zero prices or currencies anywhere.

## §8. COMPONENTS & INTERACTIONS

- Monospace typewriter header loops across routes with blinking solid block caret (`0.55s steps(1) infinite`).
- Fullscreen navigation drawer opens via hamburger icon (`1s cubic-bezier(.075,.82,.1645,1)`).
- Services interactive switcher updates active display panel cleanly without raw `<video>` elements.

## §9. FLOWS

- Homepage → Floating nav → Services switcher → Project carousels → Contact view (`/contact/`) and 404 showcase.

## §10. RESPONSIVE

- Breakpoints at `max-width: 1024px` and `max-width: 767px`, container `1140px`/`1200px`, radii `4px`/`0px`/`50%`, `9 prefers-reduced-motion` rules.

## §11. WHAT DOES NOT EXIST

- No prices, currencies, billing rates, cookie banners, preloaders, or contact form submissions on `/contact/`.

## §12. NOT YET CERTAIN

- Unopened FAQ answers and full hidden offscreen gallery client names remain marked unverified cleanly inside toggles.

### §8A. MOVEMENTS (ANIMATION) — PER-MOVEMENT TABLE

| # | Movement | Trigger | Behavior | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Header typewriter phrase cycle | Page load | Types and swaps phrases (`BE NOTICED`, `BE VISIBLE`, `BE REMEMBERED`) with blinking block cursor | 0.55s steps(1) infinite | V |
| 2 | Active Service heading & right visual swap | Scroll / Click | Active item lights up `#FFFFFF` while inactive titles dim `#2A2A2A` and swap illustration panel | smooth CSS transition | V |
| 3 | Client gallery horizontal carousel | Click | Advances `1 / 7` through `7 / 7` angled cards | 300ms ease | V |
| 4 | Selected project 3-slide carousels | Click | Advances `1 / 3` through `3 / 3` frames per project | 300ms ease | V |
| 5 | Dotted halftone footer wordmark | Page load | Large dotted halftone treatment fading into dot texture | 0.25s ease | V |
| 6 | Fullscreen hamburger drawer | Click | Expands fullscreen nav menu | 1s cubic-bezier(.075,.82,.1645,1) | B |
| 7 | `Start a Project` / `Book a Call` links | Click | Routes smoothly to `/contact/` view | 0.3s ease | B |
| 8 | FAQ toggles | Click | Closed by default; toggles display state | 0.3s ease | B |
| 9 | Hover states on buttons/cards | Hover | Smooth opacity/transform transitions | 0.3s ease | B |
| 10 | Preloader | Page load | None present | none | X |
| 11 | HTML video / autoplay | Page load | None rendered (pure CSS/SVG visual panels) | none | X |
| 12 | Pop-up modals | Page load | None present | none | X |

## TERMINAL INSPECTION — MEASURED CSS VALUES

- **Fonts:** `Inter`, `Inter Tight`, `Figtree`, `Fira Code`, `IBM Plex Mono`, `Oswald`, `Manrope`.
- **Color tokens:** `#FFFFFF` (163×), `#000000` (72×), `#EAEAEA` (56×), `#1A1C1B`, purple accents `#605BE5` / `#4A45D2`, teal accent `#5eead4`, plus `#0A0A0A`, `#F2F2F2`, `#2A2A2A`, `#E8E8E8`.
- **Durations & easing:** `.gm-caret.active` `0.55s steps(1) infinite`; halftone fallback `0.25s ease`; fullscreen hamburger `1s cubic-bezier(.075,.82,.1645,1)`; FAQ `.elementor-toggle` `0.3s ease`; testimonial strip `30s linear infinite`; global `0.3s ease`; `9 prefers-reduced-motion: reduce` rules.

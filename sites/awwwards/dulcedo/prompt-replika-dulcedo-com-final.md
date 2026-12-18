# Final Prompt — 1:1 Replica of ArcadeNine

## Role
You are a senior frontend engineer and editorial art director rebuilding **ArcadeNine** — a culture-first talent management agency site — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the **ArcadeNine** homepage so it matches this specification 1:1 in visual hierarchy, copy, numbers, colours, layout, components, motion and behaviour — without adding, removing or "improving" anything. Build ONLY from this specification. Copy text verbatim. Do not change numbers. Do not add sections, pages, pop-ups, cookie banners, chat widgets or decorations that are not specified. Replace the hero video and all photography with composition-only CSS/SVG panels (NO `<video>` tags, NO external image URLs). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`.

## Rules
- Brand identity uses ONLY `ArcadeNine`, `ArcadeNine®` and `https://arcadenine.example`.
- Every talent name, article headline and office address below is a fictional stand-in. Use them exactly as written.
- Preserve every hex value, measurement, section order and §8A motion row verbatim.
- No cookie dialog, no newsletter pop-up, no loader percentage counter, no second page view.

---

# Replica Specification — ArcadeNine

- **URL:** `https://arcadenine.example`
- **Site type:** talent management agency (models, influencers, athletes, entertainers, gamers) — casting tool, articles, contact
- **Language:** English
- **Observation:** 29 Nov 2026, live desktop browser; homepage loaded twice plus one reload, scrolled top → bottom → top. Hover attempts and the second page were blocked by a cookie dialog. Status: PARTIAL.

## 1. Identity
- Site name: ArcadeNine
- URL: `https://arcadenine.example`
- Screen-reader H1: `<h1 class="sr-only">ArcadeNine</h1>`
- No login gate or age gate.

## 2. Site Map
| Page | Status |
|---|---|
| Homepage `/` | Loaded — single long scroll |
| Blog | Not visited (click blocked) — build the header label only, no navigation |

## 3. Colour Palette
| Token | Hex | Usage |
|---|---|---|
| Black | `#0A0A0A` | Hero, manifesto and footer background |
| Pure black | `#000000` | Article bar, pills |
| White | `#FFFFFF` | Body text on dark, pill text |
| Gold | `#C5AE79` | Wordmark, hero headline, orbit curves, manifesto card |
| Light grey | `#F4F4F4` | Categories, featured profiles, casting, contact, articles background |
| Cool grey | `#D4DAE0` | Hairlines, image placeholders |
| Slate | `#242C31` | Deep panel tone |

## 4. Typography
- Display sans: `"Helvetica Now Display", "Helvetica Neue", Arial, sans-serif` — uppercase giant headings, nav, labels.
- Display serif: `"Saol Display", "Playfair Display", Georgia, serif` — italic flowing word `Featured`, `Latest`, `One / Two / Three`.
- Mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`.
- Size tokens: `--text-heading-3xl: clamp(2.375rem, -1.038rem + 17.0652vw, 12.1875rem)`, `--text-heading-2xl: clamp(2.25rem, .2065rem + 10.2174vw, 8.125rem)`, `--text-heading-xl: clamp(2rem, .5217rem + 7.3913vw, 6.25rem)`, `--text-heading-lg: clamp(2rem, 1.6087rem + 1.9565vw, 3.125rem)`, `--text-heading-md: clamp(1.625rem, 1.4946rem + .6522vw, 2rem)`, `--text-heading-sm: clamp(1.125rem, 1.038rem + .4348vw, 1.375rem)`, `--text-heading-xs: 1.125rem`, `--text-heading-2xs: .875rem`.

## 5. General Layout
- 12-column grid (`repeat(12, minmax(0, 1fr))`), full-bleed sections, breakpoints `700px`, `1000px`, `1200px`, `1400px`.
- Radii: `2px` (images, `--radius-sm`), `1000px` (pills), `50%` (orbit rings), `2rem` (large cards).
- Dark top (hero + manifesto), light grey middle (categories → articles), dark footer.

## 6. Section Order (Homepage)
1. Header
2. Hero
3. Manifesto
4. Categories
5. Featured profiles
6. Casting
7. Get in touch
8. Latest articles
9. Footer

## 7. Per-Section Spec

### Header
- Gold `ArcadeNine` wordmark centered. Left nav: `Talents`, `Models`, `Blog`, `Agency`. Right: `Contact`, `My Cast (0)`, `EN`. Small uppercase labels, white on dark.

### Hero
- Black background. Centered portrait media panel, aspect ratio `204/362`, grayscale, radius `2px`, cycling three composition frames (see §8A row 1): (1) freestyle skier mid-flip at night, (2) young woman smiling in a striped sweater, (3) young man in a suit with his hand to his mouth.
- `WE ARE` left of the panel, gold `ArcadeNine®` right of it. Thin gold elliptical orbit curves sweep across the page.
- Giant gold headline below: `WE ELEVATE VOICES / THAT SHAPE CULTURE: / BUILDING INFLUENCE, / IMPACT, AND LASTING / LEGACY.`
- Media fades on scroll: `opacity: calc(1 - (var(--progress) * 1.25))`.

### Manifesto
- Giant gold headline: `ArcadeNine® IS A CULTURE-FIRST TALENT MANAGEMENT AGENCY ELEVATING TALENT THROUGH BRAND PARTNERSHIPS, CREATIVE GROWTH, AND GLOBAL INFLUENCE.`
- Below: tall vertical gold/olive card with large black `ArcadeNine`, then a black line-art orbit-ring logo and three pills: `Manifesto ›`, `History ›`, `Our Vision ›`.

### Categories (light grey)
- Giant stacked black words: `MODELS (+)`, `INFLUENCERS`, `ATHLETES`, `ENTERTAINERS`, `GAMERS`.
- Paragraph: `ArcadeNine® IS A FULL-SERVICE TALENT MANAGEMENT AGENCY WITH TEAMS AND OFFICES IN LOS ANGELES, NEW YORK CITY, MIAMI, TORONTO AND MONTREAL.`
- Heading `Featured / PROFILES` — `Featured` in flowing italic serif.

### Featured Profiles (light grey)
- Two rows of four portrait cards, each with name and `SOCIAL REACH` figure; one centered line between rows.
- Row 1: `NOVA ELLERY / SOCIAL REACH 374.6K`, `JUDE MARLOWE / SOCIAL REACH 450.7K`, `ISLA VARGA / SOCIAL REACH 3.8K`, `CELINE DUVAL / SOCIAL REACH 310.3K`
- Middle line: `ArcadeNine® crafts career-defining strategies that turn individuality into sustained success.`
- Row 2: `MIRA SOLENNE / SOCIAL REACH 6.7M`, `HARLOW QUINN / SOCIAL REACH 5.1M`, `AVA LINDQVIST / SOCIAL REACH 1.4M`, `LUCIE ROCHEFORT / SOCIAL REACH 558.3K`

### Casting
- `CAST YOUR PROFILES`
- `Use our casting tool to build your dream cast. Browse talent profiles to create a lineup that reflects your campaign's voice, values, and vision.`
- Black pill `Go to My Cast`.
- Three numbered step cards:
  - `One` / `CHOOSE YOUR PROFILES` / `Browse our curated talent roster and handpick the right profiles for your campaign.`
  - `Two` / `SEND A REQUEST` / `Submit your cast and share a few details, and our team will review and tailor next steps.`
  - `Three` / `CAST THE TALENT` / `Get looped in with the team of the talent you selected and start shaping the collaboration together.`

### Get in Touch
- Black line-art orbit-ring logo, `GET IN TOUCH`, `Looking to connect? Help us direct your inquiry by answering a few quick questions to get started.`, black pill `Contact us`.

### Latest Articles
- `Latest / ARTICLES`. Four cards (image panel, headline, tag labels, black `Read` pill):
  1. `ArcadeNine Model Iris Okafor: Spoken-Word Poet Featured in a Leading Fashion Monthly` — `ANNOUNCEMENTS & MILESTONES`, `MODELS`, `PRESS, MEDIA & AWARDS`, `TALENT SPOTLIGHTS`, `CELEBRITY`
  2. `Inside ArcadeNine's First LA Mixer: A Sit-Down with Event Producer Margaux Lenoir` — `INDUSTRY TRENDS & INSIGHTS`, `BEHIND THE SCENES`
  3. `ArcadeNine's LA Mixer: Elevating In-Person Creator Partnerships` — `INFLUENCERS`, `ENTERTAINERS`, `EVENTS & ACTIVATIONS`
  4. `Monsters Took Over Montreal: Inside ArcadeNine's Electrifying Halloween Takeover at Nightjar` — `CAMPAIGNS & PARTNERSHIPS`, `EVENTS & ACTIVATIONS`
- Full-width black bar `MORE ARTICLES`.

### Footer (black)
- Giant olive-gold `ArcadeNine` wordmark.
- Five link columns: `MODELS` (`Montreal`, `Toronto`), `TALENTS` (`Influencers`, `Athletes`), `BLOG` (`All Articles`, `Announcement & Milestones`), `AGENCY` (`Manifesto`, `History`), `CONTACT` (`My Cast`, `Contact an Agent`).
- Large empty black area with the orbit-ring logo.
- `NEWSLETTER` — `Stay in the loop: sign up for our newsletter and get the latest industry news, talent highlights, campaign wins, and exclusive insights straight to your inbox.` — `Subscribe`.
- Offices: `LOS ANGELES / 1200 Orbit Ave, Los Angeles, CA, USA`; `TORONTO / 45 Meridian St, Toronto, ON, Canada / +1 (555) 010-0729`.
- Bottom bar: `©2026`, `LinkedIn`, `Instagram`, `EN`.

## 8. Components & Interactions
- Header nav links: 1px underline sweep, `scaleX(0)` → `scaleX(1)`, origin right → left, `.4s cubic-bezier(.38,.005,.215,1)` (terminal value; hover not observed live).
- Pills radius `1000px`; `Read` pills black with white text.
- Reveal: `.is-inview` adds `clip-path: inset(0)` from `inset(0 0 100%)` (`showImage`, `.4s`).

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Auto (time) + load | Hero media panel | Frames change: skier mid-flip → woman in striped sweater → man in suit | Verified | not recorded; build stand-in 12s cycle (3 × 4s) |
| 2 | Page load | Black loader with gold % | Loading indicator only (63%, 49%, 46% seen) | Not built | — |
| 3 | Unknown | Whole page background | Page dims to dark grey; change not caught in motion | Not built | — |
| 4 | Scroll | Footer content | Wordmark, columns, addresses revealed | Built static | — |
| 5 | Hover | Header `Models`, `MODELS (+)` | Not observed (blocked) | Terminal value only | `.4s` |

## Responsive
- Desktop verified only. Use the measured breakpoints: stack the 12-col grid to one column under `700px`, profiles 2 per row under `1000px`, footer columns wrap.

## What Does Not Exist
- No cookie dialog (`We use cookies`), no loader counter, no page dimming, no Blog page, no Montreal office address, no hover effects beyond the underline sweep.

## Build
- One `index.html`, inline CSS/JS, no external assets, no `<video>`.

## Verify
- Section order matches §6; all copy matches §7 verbatim; hero frames cycle every 4s; `prefers-reduced-motion` stops the cycle.

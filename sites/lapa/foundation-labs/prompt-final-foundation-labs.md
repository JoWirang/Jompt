# Lumen Craft 97 — Company Archive / Farewell Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds minimal, typographic one-page archive sites 1:1: a flat electric-green field, black text, bracketed mono section labels and black-and-white artwork cards.

## Goal
Rebuild Lumen Craft 97 (https://lumencraft97.example), the archive / farewell page of a technology company (2020–2026) that built software for creativity, culture and commerce, as one `index.html`. All five observed sub-pages are the same plain hosting-provider 404 and are documented for reference only.

## Rules
1. Copy text verbatim from this specification; invent nothing, never invent quotes or testimonials.
2. Background is flat bright green #0f1 (= #00ff11), text #000. Other tokens in the CSS (#0048ff, #00ff37, #31ff5b, #91ff31, #ffdd1e, #e44ce7, #7631ff, #1b1b1b, #242424, #d9d9d9) are not used on the observed homepage.
3. Fonts: generic stacks only — a neutral grotesk sans for headings/body and a monospace for the "[ LABEL ]" markers.
4. The header is NOT sticky. No prices, cookie dialog, loader or video exist. Artwork is built as labelled black-and-white CSS/SVG panels.
5. The H1 is one long lower-case-led sentence: "Lumen Craft 97, inc was a technology company building software for creativity, culture and commerce." — 36px mobile / 48px ≥640px / 60px ≥768px / 72px ≥1280px, max-width 1170px, tight tracking, normal weight, balanced wrapping.
6. The only measured motion is the nav-link hover: opacity 1 → 0.6 with `transition: opacity .15s`.

---

# Replica Specification

## §1 Identity
Lumen Craft 97, inc — technology company, 2020–2026. Tab title "Lumen Craft 97". No meta description in the raw HTML.

## §2 Header
Top left: logo made of four black geometric shapes (a triangle, a notched circle, an arc, a plus) with no text wordmark. Top right: label "[ NAV ]" above a vertical list "story", "team", "press", "investors" (all link to "#"). No buttons. Not sticky.

## §3 [ ABOUT ]
Label "[ ABOUT ]". H1: "Lumen Craft 97, inc was a technology company building software for creativity, culture and commerce."

## §4 [ OUR APPS ]
Label "[ OUR APPS ]". Two-column grid on desktop (one column below 1024px), cards with black-and-white artwork panels (radius 32–40px):
- "Plinth" — "(2021)" — "The premier destination for onchain digital art."
- "Lasso" — "(2024)" — "Your social sketchbook. Create. Share. Collect. Own."

## §5 [ EXPERIMENTS ]
Label "[ EXPERIMENTS ]". One card: "Halo" — "(2025)" — "A prediction game for TV fanatics."

## §6 Footer
Only a very large H2 "Lumen Craft 97, inc. 2020-2026" on the green field (about 125px at ≥1280px). No links, copyright, address, email or social links.

## §7 Sub-pages (reference)
/pricing, /about, /blog, /contact, /careers all show the same plain hosting 404: tab "404: NOT_FOUND", H1 "This page doesn’t exist", "It may have been moved, removed, or never existed.", button "Go back" (history back, fallback to the homepage), "404 NOT_FOUND", "VIEW DOCUMENTATION / COPY DEBUG PROMPT". No header, footer, nav or brand content. The per-visit request ID is not site content and is not built.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Loader | none (0 "loader" in raw HTML) | — | not verified |
| 2 | Header | not sticky (observed) | — | verified |
| 3 | Nav link hover (opacity) | 150ms | not recorded | verified |
| 4 | H1 reveal | not recorded | not recorded | not verified |
| 5 | App cards | not recorded | not recorded | not verified |
| 6 | Footer H2 | not recorded | not recorded | not verified |
| 7 | Pending images (2, decoded on scroll) | loading, not animation | — | verified |
| 8 | Hosting 404 page | not recorded | not recorded | not verified |
| 9 | Cookie dialog | none (0 "cookie" in raw HTML) | — | not verified |
| 10 | Video | none (0 video in raw HTML) | — | not verified |

Source CSS also lists transition durations .15s / .2s / .3s / .5s with `ease` and `cubic-bezier(.4,0,.2,1)`, and no keyframes.

## Responsive
Breakpoints (min-width) 640 / 768 / 1024 / 1280 / 1536px; hover styles only under `(hover: hover)`. Apps grid: one column, two columns from 1024px. H1 sizes as in Rules §5.

## What Does Not Exist
Prices, a cookie dialog, a loader, video, forms, hero buttons, testimonials, footer links, a sticky header, real sub-pages.

## Build
One self-contained `index.html`, inline CSS (and a minimal JS-free page), generic font stacks, SVG logo and artwork panels, no external requests.

## Verify
Green #0f1 background with black text; H1 sentence exact with responsive sizes; nav list story / team / press / investors under "[ NAV ]"; two app cards and one experiment card with exact years and taglines; footer H2 exact; hover opacity .15s; no cookie dialog, loader or video; no external URLs.

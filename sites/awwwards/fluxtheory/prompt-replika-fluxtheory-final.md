# Final Prompt — 1:1 Replica of Kanso Objects House

## Role
You are a senior frontend engineer and visual systems architect rebuilding **Kanso Objects House** as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the **Kanso Objects House** website so that it matches the specification 1:1 in visual hierarchy, copy, numbers, colours, layout, components, animations, and interactive behaviour—without adding, removing, or altering sections or fabricating unverified pages. Build ONLY from this specification. Preserve copy and numbers verbatim. Do not add extra sections, popups, cookie banners, newsletter forms, or embellishments not specified here. Replace video / motion photography / WebGL / 3D scenes with composition-only CSS/SVG visual panels and CSS animations (NO `<video>` tags). Technology: single self-contained HTML5 document (`<!doctype html> ... </html>`) with inline `<style>` and `<script>` (NO external non-font URLs, NO three-letter currency codes—use `₹` with `MRP`).

## Rules
- Brand identity MUST use ONLY `Kanso Objects House`, `https://kansoobjectshouse.example`, and `hello@kansoobjectshouse.example`.
- Preserve 100% of every hex colour code, measurement, typography rule, section order, product detail, price, and §8A motion behaviour verbatim.
- Do not include any `<video>` tags, external image URLs, cookie dialogs, or unverified bundle sections on the main storefront page.
- All photographic/cinematic scenes must be implemented as composition-only bespoke inline SVG / CSS layered visual panels (without captions underneath).

---

# Replica Specification — Kanso Objects House

- **URL:** `https://kansoobjectshouse.example`
- **Site Type:** Online storefront / e-commerce (body wash boutique)
- **Observation Date:** 27 Nov 2026 (01:21–01:36 +03); homepage opened, reloaded once, and scrolled top-to-bottom; five secondary paths opened in separate tabs via live desktop browser observation.
- **Note:** Hex values are visual estimates.

## 1. Identity
- **Site Name:** Kanso Objects House
- **URL:** `https://kansoobjectshouse.example`
- **Email:** `hello@kansoobjectshouse.example`
- **Site Type:** Online storefront / e-commerce — five single body wash SKUs (plus four catalog-only bundles not rendered on the homepage)
- **Observed Viewport:** Desktop `1919×998`
- **Page Titles:** Five secondary paths had blank page titles; homepage title uses `Kanso Objects House`

## 2. Site Map
Homepage + five secondary paths returning the same 404 state in page data (dark screen):

| Page | Path | Observed Status |
|---|---|---|
| Homepage | `/` | Loaded |
| Pricing | `/pricing` | 404 (`"Oops"` / `"404"` / `"Something went wrong. Please refresh the page."` — page data only) |
| About | `/about` | 404 (identical to `/pricing`) |
| Blog | `/blog` | 404 (identical to `/pricing`) |
| Contact | `/contact` | 404 (identical to `/pricing`) |
| Careers | `/careers` | 404 (identical to `/pricing`) |

- No cookie consent dialog was visible at any point.

## 3. Colour Palette
Hex codes are visual approximations from observation:

| Colour | Approximate Hex | Usage |
|---|---|---|
| Black | `#0A0A0A` | Loader background, primary dark canvas |
| White | `#FFFFFF` | Primary typography, `"ADD TO CART"` buttons |
| Misty Blue-Grey | `#8FA3B0` | Frosted/condensation glass, water droplets, product cards |
| Teal / Turquoise | `#3FA7A0` | The Sport showcase scene |
| Pastel Pink / Lavender | `#E8C8D8` | The Dreamer showcase scene |
| Pale Blue | `#A8C8E8` | `"Kanso Objects House"` wordmark in footer |

## 4. Typography
- Large, bold, white, condensed/uppercase sans-serif for display headings (`"EVERY SHOWER SHAPES A NEW YOU."`, `"THE DREAMER"`, `"EMBRACE YOUR Kanso Objects House"`), paired with smaller regular white sans-serif for body descriptions, MRP prices, and footer links.
- Font stacks: condensed/grotesk display sans-serif (`Space Grotesk` / `Oswald` / `Arial Narrow` fallback) for uppercase display headlines, and clean geometric sans-serif (`Inter` / `Plus Jakarta Sans` / system sans-serif fallback) for body copy, product metadata, and navigation.

## 5. General Layout
- Full-screen, edge-to-edge, single-column vertical flow with a fixed persistent header, large centered or bottom-left display headings, scroll-driven full-bleed product showcase scenes, a five-card horizontal product row, a full-bleed closing band, and a 5-column condensation-glass footer.
- **Persistent Header (Fixed):**
  - Top-left: white outlined monogram badge (`KO` for Kanso Objects House).
  - Top-right: translucent grey-tinted glass pill containing `"SHOP ALL"`, `"ABOUT US"`, a person/sign-in icon, and a shopping bag icon (with live item count badge on interaction).

## 6. Section Order
**Homepage:**
1. **Persistent Header** (fixed top bar: outlined monogram left, translucent pill right with `"SHOP ALL"`, `"ABOUT US"`, account icon, bag icon)
2. **Preloader / First Paint** (`"Loading 36.36%"` → `"63.64%"` → `"100%"` over `#0A0A0A` canvas with top water-droplet condensation strip before hero reveal)
3. **Hero** (full-screen steamed bathroom glass scene with blurred silhouette behind condensation droplets + rotating/layered display heading `"EVERY SHOWER / SHAPES A NEW YOU."` + bottom-right `"EXPLORE PRODUCTS"` translucent pill button + scroll mouse icon)
4. **Scroll-Driven Product Showcase** (full-screen scenes switching one product at a time on scroll: **THE SPORT** → **THE DREAMER** observed; The Lover, The Rebel, and The Sage were not observed as individual full-screen showcase scenes and appear in the 5-card product grid below)
5. **Product Grid** (`"Who Do You Want To Be Today?"` over misty condensation glass background + 5 aligned `#8FA3B0`-tinted product cards: The Dreamer, The Lover, The Rebel, The Sage, The Sport, each with dark bottle visual panel, title, fragrance line, `MRP ₹...`, and white `"ADD TO CART"` button)
6. **Closing Band** (`"EMBRACE YOUR Kanso Objects House"` in oversized white display lettering split left/right over a dark blurred crowd-walking composition with a centered figure in focus)
7. **Footer** (over blue water-droplet glass background, 5 columns: `SHOP ALL`, `SUPPORT`, centered pale-blue `#A8C8E8` `"Kanso Objects House"` logo, `KNOW MORE`, `GET IN TOUCH`; bottom-left `"© 2026 Kanso Objects House. All Rights Reserved."`; bottom-right `"Pay Using:"` with Visa, Mastercard, American Express, PayPal, Diners Club, and Discover marks)

## 7. Per-Section Spec

### Preloader / First Paint
- On initial load, screen is `#0A0A0A` black with a subtle water-droplet condensation strip across the top edge and centered loader text stepping through `"Loading 36.36%"`, `"63.64%"`, and completing into the hero reveal.

### Hero
- Full-screen (`100vh`) steamed bathroom glass composition with condensation droplets and a blurred silhouette behind the glass (rendered as a layered CSS/SVG atmospheric composition panel—NO `<video>` tag).
- Supporting copy / subtitle cycle observed across loads: `"Feel the fragrance uplift you. Every shower shapes a new you."` and `"Feel the water caress you."`
- Bottom-left primary display headline in large white uppercase condensed type: `"EVERY SHOWER"` / `"SHAPES A NEW YOU."`
- Bottom-right controls: translucent glass pill button `"EXPLORE PRODUCTS"` (scrolls smoothly to showcase/grid) and a minimal scroll-mouse icon indicator.

### Showcase — THE SPORT
- Sunlit white marble bathroom composition with a turquoise-blue (`#3FA7A0`) translucent bottle centered in the scene.
- Eyebrow: `"FOR THE SPORT IN YOU"`
- Display Headline: `"TONE UP."`
- Description: Detanning body wash with 5% Niacinamide and a refreshing sporty mint fragrance that cleanses, hydrates, and leaves skin feeling fresh.
- Bottle label detail: `"THE SPORT / Kanso Objects House / DETANNING BODY WASH / 5% NIACINAMIDE / 250 ml • 8.45 fl. oz."`
- Action button: `"SKIP TO BUY PRODUCTS"` (jumps directly to the 5-card product grid).

### Showcase — THE DREAMER
- Pastel pink/lavender (`#E8C8D8`) bathroom atmosphere with a starry ceiling glow, sunrise light through a tall window, and a pastel pink foam bottle centered in the scene.
- Eyebrow: `"FOR THE DREAMER IN YOU"`
- Display Headline: `"WANDER FREELY"` / `"WONDER OFTEN"`
- Description: Gentle infusion of deep hydration and nourishment in a signature Mysterious Bergamot fragrance uplifted with 4 Hyaluronic Acid variants.
- Bottle label detail: `"THE DREAMER / Kanso Objects House / HYDRATING FOAM BODY WASH / MYSTERIOUS BERGAMOT / UPLIFTED WITH 4 HYALURONIC ACID VARIANTS / 300 ml • 10.14 fl. oz."`
- Action button: `"SKIP TO BUY PRODUCTS"`.
- Note: Full-screen showcase scenes for The Lover, The Rebel, and The Sage were NOT observed individually (scroll moved from The Dreamer directly to the product grid). They are presented in the 5-card product grid with full product detail.

### Product Grid — "Who Do You Want To Be Today?"
- Centered/top heading `"Who Do You Want To Be Today?"` over a misty condensation-glass background.
- Five aligned `#8FA3B0`-tinted glassmorphic cards in a single desktop row, each containing: a dark studio bottle visual panel (custom layered inline SVG bottle silhouette with variant colour accent & label), truncated + full title tooltip/subtitle, fragrance note line, `"MRP"` + price, and a crisp `#FFFFFF` `"ADD TO CART"` button:
  1. **The Dreamer** — `"Hydrating Foam Body Wash with Quad Hyaluronic Acid for Women & Men | The Dreamer - 300 ml"` — `"Mysterious Bergamot Fragrance"` — `MRP ₹499`
  2. **The Lover** — `"Glow & Brightening Body Wash with Vitamin B5 & Argan Oil | The Lover for Women & Men - 250 ml"` — `"Sensual Santal Fragrance"` — `MRP ₹399`
  3. **The Rebel** — `"Exfoliating Body Wash with 2% Salicylic Acid for Women & Men | The Rebel - 250 ml"` — `"Spicy Leather Fragrance"` — `MRP ₹359`
  4. **The Sage** — `"Deep Cleansing Body Wash with Blue Clay for Women & Men | The Sage - 250 ml"` — `"Earthy Oud Fragrance"` — `MRP ₹329`
  5. **The Sport** — `"Detanning Body Wash with 5% Niacinamide | The Sport for Women & Men - 250 ml"` — `"Sporty Mint Fragrance"` — `MRP ₹269`
- Clicking `"ADD TO CART"` updates the bag drawer state (`"Your bag is empty."` when empty, or live line items + subtotal when items are added) and opens/updates the slide-over bag drawer so visitors can review or adjust quantities cleanly without leaving the page.

### Closing Band
- Oversized white uppercase display text `"EMBRACE YOUR"` (left) and `"Kanso Objects House"` (right) spanning across a dark blurred atmospheric composition of walking figures with one centered figure in sharp silhouette focus.

### Footer
- Positioned over a deep blue-tinted water-droplet condensation glass backdrop.
- Five-column top layout:
  - **SHOP ALL:** `The Dreamer`, `The Lover`, `The Rebel`, `The Sage`, `The Sport`
  - **SUPPORT:** `Terms of Service`, `Privacy Policy`, `Shipping Policy`, `Returns & Refunds`
  - **CENTER:** Pale blue (`#A8C8E8`) `"Kanso Objects House"` wordmark
  - **KNOW MORE:** `About Us`
  - **GET IN TOUCH:** `Instagram`, `Facebook`, `Linkedin`, `hello@kansoobjectshouse.example`
- Bottom bar:
  - Left: `"© 2026 Kanso Objects House. All Rights Reserved."`
  - Right: `"Pay Using:"` followed by inline SVG payment badges for **Visa**, **Mastercard**, **American Express**, **PayPal**, **Diners Club**, and **Discover**.

## 8. Components & Interactions
- **Percentage Preloader:** Steps through `"Loading 36.36%"` → `"63.64%"` → fade out over `#0A0A0A` black canvas with top water-droplet strip.
- **Steamed Glass Hero:** Animated CSS condensation droplets and subtle atmospheric shimmer over a blurred shower silhouette (no `<video>`).
- **Scroll-Driven Showcase:** Sticky/segmented showcase switching smoothly between **THE SPORT** (`#3FA7A0` sunlit marble palette) and **THE DREAMER** (`#E8C8D8` pastel sunrise palette) as the user scrolls, with step indicators and `"SKIP TO BUY PRODUCTS"` escape button.
- **Heavy / Weighted Scroll Feel:** Smooth weighted transitions between showcase scenes (`cubic-bezier(0.22, 1, 0.36, 1)`), respecting `@media (prefers-reduced-motion: reduce)`.
- **Interactive Bag & Account/Info Drawers:** Clicking the header bag icon or `"ADD TO CART"` opens a clean dark glass slide-over bag drawer (showing `"Your bag is empty."` + `"SHOP ALL"` when empty, or added SKUs with quantity controls and `MRP` subtotal); clicking `"ABOUT US"` or support links scrolls/opens lightweight in-page policy/story info modals without broken 404 dead ends (while keeping an optional hash route preview `#/404` if tested, or clean in-page navigation).
- **No cookie banner, no autoplay video, no carousel controls.**

### §8A. Motion (Animation) — Per-Motion Specification
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Percentage loader `'Loading 36.36%'` → `'63.64%'` | Page load | Percentage loader on black `#0A0A0A` intro canvas stepping upward before hero appears | `~900ms` stepped ease | V |
| 2 | Showcase scene transition Sport → Dreamer on scroll | Scroll | Scroll-driven sticky showcase switches full-screen product scenes (The Sport → The Dreamer) | `650ms cubic-bezier(0.22, 1, 0.36, 1)` | V |
| 3 | Hero steamed glass atmospheric motion | Page load | Condensation droplets drift slowly over frosted glass and blurred silhouette via CSS keyframes | `12s–18s linear infinite` | V |
| 4 | Weighted / sticky scroll transitions | Scroll | Deliberate, weighted cross-fade and scale settle between hero, showcase, and product grid | `700ms cubic-bezier(0.16, 1, 0.3, 1)` | V |
| 5 | Full-screen showcase scenes for Lover, Rebel, Sage | Scroll | Not observed as individual full-screen scenes; presented in the 5-card grid | — | B |
| 6 | Autoplay video | Page load | NOT present (NO `<video>` tags) | — | X |
| 7 | Carousel / carousel controls | Page load | NOT present | — | X |
| 8 | Cookie consent dialog | Page load | NOT present | — | X |

*(All motion respects `@media (prefers-reduced-motion: reduce)` by disabling continuous droplet animations and shortening transitions.)*

## Responsive
- **Desktop (`1440px`+):** Full-screen edge-to-edge layout with fixed top bar, split/corner hero typography, sticky two-scene scroll showcase, 5-column horizontal product card row (`grid-template-columns: repeat(5, 1fr)`), split closing band, and 5-column footer.
- **Tablet (`768px`):** Equal container gutters (`24px`), 2-to-3 column responsive product grid, stacked showcase bottle + copy layout, compact header pill.
- **Mobile (`390px`):** Equal container gutters (`18px`), single-column stacked product cards, compact outlined monogram and condensed mobile header pill, readable scaled `clamp()` display typography (`EVERY SHOWER / SHAPES A NEW YOU.`), and 2-column wrapped footer links.

## What Does Not Exist
- No separate `/pricing`, `/about`, `/blog`, `/contact`, or `/careers` live pages (observed as 404 in the original map).
- No bundle product cards rendered on the homepage (catalog API listed 4 bundles—Transformation Trio ₹999/₹1087, All Versions Of You ₹1499/₹1855, Many Versions Of You ₹1299/₹1356, Duality Duo ₹699/₹728—kept out of the homepage grid per 1:1 visual spec).
- No individual full-screen showcase scenes for The Lover, The Rebel, or The Sage.
- No cookie banner, no autoplay `<video>`, and no carousel controls.

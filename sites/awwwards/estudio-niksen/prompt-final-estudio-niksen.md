# Final Prompt — 1:1 Replica of Morrow Objects

## Role
You are a senior frontend engineer and design systems architect tasked with building an exact, high-craft 1:1 replica of **Morrow Objects** directly from the verified specification below.

## Goal
Rebuild the **Morrow Objects** fashion e-commerce website so that it matches the verified specification in layout, visual hierarchy, typography, colour palette, copy, numbers, components, interactions, and page structure — without inventing unverified content, sections, prices, captions, or features.

## Rules
- Build ONLY from this specification. Copy verified text verbatim.
- Do not change verified numbers or dates.
- Do not add sections, pages, buttons, forms, popups, or decorative elements that are not in the specification.
- Replace any video, moving imagery, WebGL, or 3D canvas with composed graphic/illustration panels and subtle CSS animations — NEVER use `<video>` tags.
- Use ONLY `Morrow Objects`, `https://morrowobjects.example`, and `hello@morrowobjects.example`.
- Do NOT write three-letter currency codes in the build; write descriptive `"US dollar"` where specified.
- Use generated inline SVG and CSS visual compositions for product imagery, editorial hero visuals, category tiles, project lookbook panels, and footwear showcases. Never use external image URLs.

## 1. Identity
- **Site name**: Morrow Objects
- **URL**: `https://morrowobjects.example`
- **Contact email**: `hello@morrowobjects.example`
- **Site type**: Fashion e-commerce store (apparel & accessories) with real pricing
- **Observation date**: 27 Nov 2026 (02:45–02:48 +03), desktop viewport `1919×998`; homepage reloaded once and scrolled to the bottom; `/pricing`, `/about`, `/blog`, `/contact`, and `/careers` each opened directly in separate tabs via live desktop browser observation
- **Page titles**:
  - Homepage (`/`): `"Morrow Objects — Fashion E-commerce"`
  - Branded 404 (`/pricing`, `/about`, `/blog`, `/careers`): `"Sorry, we couldn't find the page you were looking for."`
  - Plain 404 (`/contact`): `"Something went wrong."`

## 2. Site Map
The homepage and store sections load normally; all five tested secondary paths return 404 states.

| Page | Path | Observed Status |
|---|---|---|
| Homepage | `/` | Loaded |
| Pricing | `/pricing` | 404 (branded) |
| About | `/about` | 404 (branded) |
| Blog | `/blog` | 404 (branded) |
| Contact | `/contact` | 404 plain (different template) |
| Careers | `/careers` | 404 (branded) |

- A cookie consent dialog appears in the bottom-right corner on every page (left untouched during observation).

## 3. Colour Palette
Note: Hex values are visual approximations, not extracted stylesheet tokens.

| Colour | Approximate Hex | Usage |
|---|---|---|
| White | `#FFFFFF` | Page background |
| Black | `#111111` | Primary text, header, announcement bar |
| Light gray | `#F2F2F2` | Section backgrounds, product/category card surfaces |
| Red | `#C0392B` | Sale price / badge |
| Blue | `#2E6FB7` | Links |

## 4. Typography
- Clean sans-serif for product names and prices.
- Large sans-serif headings for section titles.
- Regular sans-serif for body copy.
- No specific font family names or raw token values are exposed visually on the page.

## 5. General Layout
- Full-width announcement bar at the very top.
- Sticky/top header with brand logo, store navigation, and utility icons.
- 3–4 column product/category grids with balanced outer container edges.
- Horizontal looping product carousels.
- Multi-column footer.

## 6. Section Order
- **Homepage (`/`)**:
  1. Announcement bar
  2. Header (logo + navigation + utility icons)
  3. Hero (large editorial visual composition + store headline)
  4. `"New In"` horizontal product carousel
  5. `"Shop by Category"` grid section
  6. `"Best Sellers"` horizontal product carousel
  7. `"Projects"` editorial visual section
  8. `"Trainer 80s"` showcase section
  9. Newsletter section
  10. Multi-column footer
  *(Plus bottom-right cookie dialog overlay)*
- **Branded 404 (`/pricing`, `/about`, `/blog`, `/careers`)**:
  `"Sorry, we couldn't find the page you were looking for."` + `"GO BACK TO HOMEPAGE"` + newsletter + footer.
- **Plain 404 (`/contact`)**:
  `"Something went wrong."` + `"What happened?"` + `"404 Not Found"` + `"What can I do?"` + `"Return to the previous page."` — without header, footer, or branding.

## 7. Per-Section Spec
- **Announcement bar**: `"Free shipping on orders over $250 US dollar"` (rendered with descriptive `"US dollar"` per the build rule against three-letter currency codes).
- **Header**: Logo `"Morrow Objects"`, store navigation (`Shop`, `Categories`, `Projects`), and utility icons (search, cart, account).
- **Hero**: Large editorial fashion showcase composition + store headline (the full original headline copy was not legible in the capture; use restrained, authentic store headline copy).
- **Carousel `"New In"`**: Product cards with garment names and verified prices: `"$375.00"`, `"$295.00"`, `"$245.00"` (display only verified prices without inventing unverified price tiers). Repeating cards in the live carousel represent a loop of the same products — display each product once per carousel with loop wrapping behavior rather than duplicating identical items as separate products. Include `#C0392B` sale/badge indicator.
- **`"Shop by Category"`**: Store category grid (category labels were not fully legible in capture; represent standard fashion apparel & accessory categories cleanly in a 3–4 column layout).
- **`"Best Sellers"`**: Horizontal looping product carousel with verified pricing (`"$375.00"`, `"$295.00"`, `"$245.00"`) and `#C0392B` sale/badge accent.
- **`"Projects"`**: Section heading `"Projects"` with composed lookbook/editorial visual panels. Project titles and captions were NOT legible in capture — do NOT fabricate project titles or captions.
- **`"Trainer 80s"`**: Section heading `"Trainer 80s"` with a composed footwear visual showcase. Prices and action buttons were NOT visible in this section — do NOT fabricate prices or buttons inside it.
- **Newsletter**: Form visible with email input and `"Subscribe"` submit control (exact button label was not fully verified).
- **Footer**: Multi-column (`Shop`, `Help`, `About`, `Social`) — detailed link list was not fully read; populate cleanly with verified site map links, `Morrow Objects`, and `hello@morrowobjects.example`.
- **Branded 404 (`×4`: `/pricing`, `/about`, `/blog`, `/careers`)**: `"Sorry, we couldn't find the page you were looking for."` + `"GO BACK TO HOMEPAGE"` + newsletter + footer.
- **Plain 404 (`×1`: `/contact`)**: `"Something went wrong."` + `"What happened?"` + `"404 Not Found"` + `"What can I do?"` + `"Return to the previous page."` — no header, footer, or branding.
- **Cookie dialog**: Positioned in the bottom-right corner on every page, left untouched during observation.
- **Price formatting**: Product prices formatted with leading dollar sign and two decimals (e.g., `"$375.00"`, `"$295.00"`, `"$245.00"`).

## 8. Components & Interactions
- **Horizontal product carousels (`New In`, `Best Sellers`)**: Looping carousel track with manual navigation controls; no automatic advance observed.
- **Bottom-right cookie dialog**: Present on load; rendered non-intrusively in the bottom-right corner.
- **Newsletter form**: Email input and submit trigger visible; handled cleanly client-side without external requests.
- **Navigation / utility controls**: Header navigation links scroll to sections; interactive search/cart drawer or filter/carousel controls operate smoothly without page reloads.
- **Reduced motion**: Support `@media (prefers-reduced-motion: reduce)` so transitions and animations respect user accessibility preferences.
- **No autoplay video**: No video elements or autoplay media.
- **No preloader/spinner**: No blocking preloader on page load.

## 9. User Flows
- **Newsletter**: Form visible in footer/newsletter band; accepts an email address and provides subtle inline confirmation without submitting to an external server.
- **404 route inspection**: Secondary paths (`/pricing`, `/about`, `/blog`, `/careers`, `/contact`) correspond to the branded and plain 404 templates defined in §6.

## Responsive
- Only desktop viewport `1919×998` was observed live; tablet (`768px`) and mobile (`390px`) layouts were not verified in capture.
- Implement clean responsive adaptation across desktop (`1440px`+), tablet (`768px`), and mobile (`390px`) with equal outer container padding, collapsible mobile header navigation, 2-column or 1-column grids on smaller viewports, and horizontal scroll/snap support for carousels.

## What Does Not Exist
- No live `/pricing`, `/about`, `/blog`, `/contact`, or `/careers` content pages (all return 404).
- No prices or CTA buttons inside the `"Trainer 80s"` section.
- No project titles or captions inside the `"Projects"` section.
- No autoplay video.
- No page-load preloader/spinner.

## Unverified / Uncertain Items
- Original announcement bar literally showed the three-letter currency code after `$250`; the replica writes descriptive `"Free shipping on orders over $250 US dollar"` per the build rule.
- Complete product list and additional prices were not fully legible — use only verified prices (`$375.00`, `$295.00`, `$245.00`).
- `"Projects"` titles/captions were not legible — do not invent project titles.
- `"Trainer 80s"` prices/buttons were not visible — do not invent them.
- Newsletter submit button label was not fully verified (`"Subscribe"` used as standard label).
- Link destinations were not all clicked during capture.
- Full hero headline text was not fully legible in capture.

## §8A. Motion (Animations) — Per-Motion Table

| # | Motion | Trigger | Behavior | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | `'New In'` product carousel (loop) | Page load | Looping carousel visible; repeated items represent the same products looping — display each product once per carousel with loop behavior; no auto-advance observed | Not recorded | Verified |
| 2 | `'Best Sellers'` product carousel (loop) | Page load | Looping carousel visible; no auto-advance observed | Not recorded | Verified |
| 3 | Cookie dialog (bottom-right) | Page load | Dialog visible in bottom-right corner on every page; left untouched | Not recorded | Verified |
| 4 | Autoplay video | Page load | NO video observed playing during observation | Not recorded | Absent |
| 5 | Loader / spinner | Page load | NO loader observed during observation | Not recorded | Absent |
| 6 | Scroll fade/slide animation | Scroll | Scroll fade/slide animations were not clearly observed or timed | Not recorded | Unverified |
| 7 | Header navigation menu | Click | Header menu was not opened during observation | Not recorded | Unverified |
| 8 | Newsletter form (submit) | Submit | Form visible; not filled or submitted during observation | Not recorded | Unverified |
| 9 | Product card hover effect | Hover | Product card hover behavior was not tested in detail during observation | Not recorded | Unverified |

Summary §8A: Documented: 3 motions. Unverified: 4 motions. Absent: 2 motions.

## Terminal Inspection — Measured CSS Values
- Source: `https://morrowobjects.example` — terminal check on 27 Nov 2026 returned `10,511` bytes (first attempt) and `7,761` bytes (1 permitted retry), both HTTP `403`.
- Unverified — terminal request was blocked (`403` / edge verification challenge), so stylesheet CSS values could not be extracted. All §8A timings remain `"Not recorded"`.
- Fonts: Not recorded
- Colour tokens: Not recorded
- Primary elements: Not recorded
- Durations & easing: Not recorded
- Layout & mobile rules: Not recorded

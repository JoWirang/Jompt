# Final Prompt — 1:1 Replica of VergeCloud Nine

## Role

You are a senior frontend engineer and design systems architect building a 1:1 bespoke replica of the VergeCloud Nine website.

## Goal

Rebuild the VergeCloud Nine website so that it matches the observed specification 1:1 — appearance, copy, numbers, colours, layout, components, animations, and interactive behaviour — without inventing unrelated sections, adding unrequested popups, or substituting a generic template. Build ONLY from this specification. Preserve all copy and numbers verbatim.

## Rules

- Build ONLY from this specification. Copy all verbatim text, numbers, and dates accurately.
- Do NOT add unrequested sections, cookie banners, newsletter popups, or decorative clutter not present in the specification.
- Replace videos, moving orbital imagery, WebGL, or 3D canvases with composed vector/CSS visual panels and CSS animations — NEVER use `<video>` tags or external non-font URLs.
- Use ONLY the brand identity `VergeCloud Nine`, domain `https://vergecloudnine.example`, and email `hello@vergecloudnine.example`.
- Do NOT write three-letter currency codes in the HTML build (write `"US dollar per GB"` descriptively where the cost chart unit label is referenced).
- Implement as a single self-contained HTML5 file (`<!doctype html> ... </html>`) with inline `<style>` and inline `<script>`.

---

# Replica Specification — VergeCloud Nine

- **URL:** `https://vergecloudnine.example`
- **Site type:** Company profile / landing page — satellite services (satellite platforms, satellite components, and satellite operations services; manufacturing in Bulgaria, operations and cloud services in the USA)
- **Observation date:** 27 Nov 2026 (00:59–01:19 +03); homepage opened, reloaded once, and scrolled top to bottom; all five paths opened directly in separate tabs via live desktop browser observation
- **Note:** Visual colour hexes in §3 are visual estimates; measured stylesheet tokens are recorded in the Terminal Inspection section below.

## 1. Identity

- **Site name:** VergeCloud Nine
- **URL:** `https://vergecloudnine.example`
- **Site type:** Satellite services company profile / landing page
- **Observation viewport:** Desktop `1919×996` (27 Nov 2026, 00:59–01:19 +03)
- **Page titles:**
  - Homepage (`/`): `"VergeCloud Nine"`
  - About (`/about`): `"VergeCloud Nine — About Us"`
  - Contact (`/contact`): `"VergeCloud Nine — Contact Us"`
  - Careers (`/careers`): `"VergeCloud Nine — Careers"`
  - Pricing (`/pricing`) & Blog (`/blog`): `"Page not found — VergeCloud Nine"`

## 2. Site Map

Homepage plus `/about`, `/contact`, and `/careers` (the three sub-pages redirect with a trailing slash). Two identical 404 paths.

| Page | URL | Observation Status |
|---|---|---|
| Homepage | `/` | Loaded |
| About | `/about` → `/about/` | Loaded (trailing-slash redirect) |
| Contact | `/contact` → `/contact/` | Loaded (trailing-slash redirect) |
| Careers | `/careers` → `/careers/` | Loaded (trailing-slash redirect) |
| Pricing | `/pricing` | 404 (`"lost in the infinite cosmos"`) |
| Blog | `/blog` | 404 (identical to `/pricing`) |

- No cookie consent dialog was visible at any point.

## 3. Colour Palette

Visual hex estimates alongside measured CSS tokens:

| Colour | Hex | Usage |
|---|---|---|
| Dark space blue | `#0A1B33` | Hero background, fleet section, CTA panel, footer, 404 |
| Light space blue | `#2E9BD6` | Button accents and highlights, secondary headline |
| Pale light blue | `#87BDD8` | `"LET'S TALK"`, `"1 of 3"`, `"Scroll for more"` text |
| White | `#FFFFFF` | Typography on dark backgrounds |
| Pale cyan | `#B2E0E4` | `"Space is closer than you think"` text |
| Dark blue | `#1E5B8C` | `"REQUEST A CALL"` button |
| Silver | `#C0C0C0` | Carousel description text |
| Grey | `#666666` | Fleet description text |
| Accent blue (CSS token) | `#00a1ff` | Measured 109× in `style.min.css` |
| Deep dark grounds (CSS tokens) | `#090d12` / `#161b21` / `#1a1d23` | Measured theme dark surfaces |
| Muted grey text (CSS token) | `#66717e` | Measured 203× in `style.min.css` |

## 4. Typography

- Large modern bold sans-serif headings (`Magnetik`, weights Regular / Medium / SemiBold / Bold / ExtraBold / Heavy / Light / ExtraLight / Thin; `.title_base` with `fw_600`, `text_uppercase`), partly uppercase and partly mixed/lowercase display.
- Small tracked uppercase eyebrow labels; regular-weight sans-serif body copy; pill buttons with arrow icons; tracked uppercase header wordmark (`VergeCloud Nine`); large count-up statistic numerals.
- Measured CSS values: H1 `font-size: .68rem` (root `16px`) / `.title_base` `1.08rem` desktop down to `.36rem` smallest (small rem values reflect container-scaled layout in the original stylesheet; scale cleanly across desktop `1440px`, tablet `768px`, and mobile `390px` so visual hierarchy remains strong and legible).

## 5. General Layout

- Full-screen dark hero with left-aligned headline over a composed orbital Earth-and-satellite visual panel; projects carousel; horizontal scroll-driven fleet showcase; count-up statistics band; pale-cyan pre-CTA callout; dark-blue CTA panel; two-tier dark footer.
- Persistent dark header with `"VergeCloud Nine"` wordmark top-left, centered navigation links, `"REQUEST A CALL"` pill button top-right, plus a small blue `"Consent Preferences"` button fixed bottom-left on every page.
- Container `max-width`: `1050px` / `1200px` with equal outer padding/edges.
- Most frequent border radii: `50%` (22×), `2px`, and `10px`.

## 6. Section Order

- **Homepage (`/`):**
  1. **Header:** Wordmark `"VergeCloud Nine"` top-left; nav `"About Us"`, `"Platforms"`, `"Components"`, `"Services"`, `"Software"`, `"Insights"`; button `"REQUEST A CALL"`.
  2. **Hero:** H1 `"SPACE IS SIMPLE"`; sub-line `"WE MAKE SPACE ACCESSIBLE TO EVERYONE"`; button `"SEE OUR SERVICES"`; text `"Trusted by 450+ Companies"`; text `"Scroll for more"`.
  3. **Projects Carousel:** Label `"PROJECTS"`, counter `"1 of 3"`, `"IBM Space — Red Hat — 2022 — 23+ Months"`, `Previous` / `Next` buttons.
  4. **Horizontal Fleet:** `"Meet the fleet"`; three panels moving horizontally on scroll: `FRAME MAX` `"1-5 tons / 10 kW"`, `FRAME L` `"500 kg / 7 kW"`, `FRAME S` `"200 kg / 3.4 kW"`; links `"See all platforms"` and `"Request a call"`.
  5. **Stats:** `"100+ satellites delivered"`, `"5000+ components shipped"`, `"500+ TB data downlinked"`, `"TRUSTED BY 450"`.
  6. **Pre-CTA Block:** `"Space is closer than you think"` / `"GET IN TOUCH"` (derived from page text; not captured in screenshot — see §12).
  7. **CTA Panel:** `"LET'S TALK"` with link `"Get in touch"`.
  8. **Footer:** `"VergeCloud Nine"`; nav `"About Us"`, `"Platforms"`, `"Components"`, `"Services"`, `"Software"`, `"Insights"`; `"© 2026 VergeCloud Nine"`; links `"Privacy Policy"`, `"Terms of Service"`, `"Cookie Policy"`.
- **About (`/about`):**
  - Hero (`"ABOUT US"`; H1 `"We build satellites that make space accessible"`; sub-line `"From Sofia to the world — we design, manufacture and operate satellites for everyone."`) → `"Our story"` (timeline: `2015` `"Founded in Sofia"`, `2018` `"First satellite launched"`, `2021` `"500+ components shipped"`, `2024` `"100+ satellites delivered"`) → `"Our team"` (`"Meet the people behind the mission"`) → `"Our investors"` (investor emblem grid) → same footer.
- **Contact (`/contact`):**
  - Hero (`"CONTACT US"`; H1 `"Let's talk about your mission"`; sub-line `"Tell us about your project and we'll get back to you within 48 hours."`) → contact form (fields `"Name"`, `"Email"`, `"Company"`, `"Country"` with `"Saudi Arabia"` pre-selected, `"Message"`; button `"Send message"`) → office info (`"Sofia, Bulgaria — 1000 Sofia, Bulgaria"`; `"Denver, USA — 1624 Market St, Denver, CO 80202"`; `"hello@vergecloudnine.example"`; `"+359 2 400 00 00"`) → same footer.
- **Careers (`/careers`):**
  - Hero (`"CAREERS"`; H1 `"Join the mission"`; sub-line `"We're looking for engineers, designers and dreamers."`) → open roles (`"Senior Embedded Engineer — Sofia"`, `"Mechanical Engineer — Sofia"`, `"Software Engineer — Remote"`, `"Business Development Manager — Denver"`) → `"Life at VergeCloud Nine"` → same footer.
- **404 (`/pricing` and `/blog`):**
  - Identical 404 page: `"404 lost in the infinite cosmos"`, `"You've drifted into space!"`, button `"BACK TO LAUNCH SITE"`, plus `"Let's get you back on track."` and link `"Explore our platforms"`.

## 7. Per-Section Spec

- **Hero:** Dark space-blue (`#0A1B33` / `#090d12`) full-screen backdrop with an orbital Earth-horizon and satellite SVG composition panel (static artwork, no `<video>`). H1 `"SPACE IS SIMPLE"`. Sub-line `"WE MAKE SPACE ACCESSIBLE TO EVERYONE"`. Pill button `"SEE OUR SERVICES"`. Supporting text `"Trusted by 450+ Companies"` and `"Scroll for more"`.
- **Projects Carousel:** Eyebrow `"PROJECTS"`, counter `"1 of 3"`, project metadata `"IBM Space"`, `"Red Hat"`, `"2022"`, `"23+ Months"`, `Previous` / `Next` controls. All three slides repeat identical text in the page source data; slide 1 displays as observed, with interactive stepping across slides 1–3.
- **Horizontal Fleet:** `"Meet the fleet"` with three spacecraft platform panels that translate laterally on scroll: `FRAME MAX` `"1-5 tons / 10 kW"`, `FRAME L` `"500 kg / 7 kW"`, `FRAME S` `"200 kg / 3.4 kW"`. Links `"See all platforms"` and `"Request a call"`. Each card features a bespoke technical satellite wireframe SVG with no caption underneath.
- **Stats:** Count-up animation on viewport entry for `"100+ satellites delivered"`, `"5000+ components shipped"`, `"500+ TB data downlinked"`, `"TRUSTED BY 450"`.
- **`"Space is closer than you think"` / `"GET IN TOUCH"` Block:** Included from verified page text (`#B2E0E4` pale cyan headline, `#161b21` dark surface).
- **CTA:** Dark space-blue panel `"LET'S TALK"` (`#87BDD8`) with pill link `"Get in touch"`.
- **`/about` (below-the-fold sections from page text):** `"Our story"` (`2015` `"Founded in Sofia"`, `2018` `"First satellite launched"`, `2021` `"500+ components shipped"`, `2024` `"100+ satellites delivered"`); `"Our team"` (`"Meet the people behind the mission"`); `"Our investors"`.
- **`/contact` (below-the-fold office list from page text):** Form with `"Name"`, `"Email"`, `"Company"`, `"Country"` (pre-selected `"Saudi Arabia"`), `"Message"`, `"Send message"` button; Sofia and Denver offices, `"hello@vergecloudnine.example"`, `"+359 2 400 00 00"`.
- **`/careers` (below-the-fold job list from page text):** `"Senior Embedded Engineer — Sofia"`, `"Mechanical Engineer — Sofia"`, `"Software Engineer — Remote"`, `"Business Development Manager — Denver"`; `"Life at VergeCloud Nine"`.
- **Pricing:** NO product or service prices appear anywhere. The only financial unit label observed was a cost-chart unit label (`"US dollar per GB"` in the build, no three-letter currency code). No tariffs, plan rates, or fees appear on the homepage, `/about`, `/contact`, `/careers`, or the 404 pages.

## 8. Components & Interactions

- **Horizontal fleet scroll motion:** `FRAME MAX` / `FRAME L` / `FRAME S` panels shift horizontally in response to vertical scroll progress (with clean vertical/grid layout on narrow mobile screens).
- **Stats count-up:** `100+` / `5000+` / `500+ TB` / `450` count up from `0` to target values upon entering the viewport (or appear immediately under `prefers-reduced-motion: reduce`).
- **Projects carousel (`"1 of 3"`):** Interactive `Previous` and `Next` controls updating the active slide and counter (`1 of 3`, `2 of 3`, `3 of 3`).
- **`"Consent Preferences"` button:** Small blue fixed button at bottom-left of every view; clicking opens a lightweight preferences drawer/modal without blocking initial page load.
- **No initial loader:** Hero renders immediately on load/reload.
- **No autoplay video:** Hero uses static/subtly-animated SVG orbital composition instead of `<video>`.

## 9. Flows

- No form submission backend flow is required; the contact form displays all specified fields (`Name`, `Email`, `Company`, `Country` pre-selected to `Saudi Arabia`, `Message`) and provides clean client-side validation feedback on `"Send message"`.

## 10. Responsive

- Desktop observation viewport: `1919×996`.
- Breakpoints from CSS inspection: `max-width: 768px` (portrait), `min-width: 768px` (landscape), `1440px`, `1680px`.
- Ensure clean responsive adaptation at desktop (`1440px`), tablet (`768px`), and mobile (`390px`) with equal container edges, collapsible mobile navigation drawer, and touch-friendly controls.

## 11. What Does Not Exist

- No product/service pricing, plan rates, or checkout flows anywhere.
- No blocking cookie consent dialog on page load.
- No `/pricing` or `/blog` content pages (both render the 404 `"lost in the infinite cosmos"` page).
- No autoplay `<video>` or initial blocking preloader.

## 12. Unconfirmed Details

- The cost chart unit label (`US dollar per GB` in the build) did not capture numeric chart values in screenshots.
- Destination pages for `"Platforms"`, `"Components"`, `"Services"`, `"Software"`, `"Insights"`, `"Privacy Policy"`, `"Terms of Service"`, and `"Cookie Policy"` were not clicked during observation.
- `"Space is closer than you think"` / `"GET IN TOUCH"` and below-the-fold sections of `/about`, `/contact`, and `/careers` were recorded from page text.
- Carousel slides 2–3 repeated slide 1 text in page data.
- Animation durations were not timed visually during observation; measured CSS transitions are documented below.

### 8A. Motion (Animations) — Per-Motion Table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Horizontal fleet lateral shift | Scroll | `FRAME MAX` / `L` / `S` panels shift horizontally following scroll | scroll-driven (not timed) | V |
| 2 | Stats count-up (`100+` / `5000+` / `500+ TB`) | Scroll | Numbers count up from 0 to target on viewport entry | JS-driven (not timed) | V |
| 3 | Section reveal on scroll | Scroll | Sections reveal smoothly upon entering viewport | `450ms cubic-bezier(0.51,0.01,0.2,1)` | V |
| 4 | Projects carousel `"1 of 3"` (`Previous`/`Next`) | Click | Steps between slides 1–3 and updates counter | JS-controlled | V |
| 5 | `"REQUEST A CALL"` button | Click | Routes to Contact section/view | `450ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 6 | `"SEE OUR SERVICES"` button | Click | Scrolls/navigates to services/fleet showcase | `450ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 7 | `"See all platforms"` / `"Request a call"` | Click | Navigates to platforms or contact view | `300ms–450ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 8 | `"Get in touch"` (CTA `"LET'S TALK"`) | Click | Routes to Contact view | `450ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 9 | Contact form (`"Send message"`) | Click | Validates fields and shows confirmation state | `0.5s ease` | B |
| 10 | `"Consent Preferences"` button | Click | Toggles bottom-left consent preferences panel | `300ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 11 | Footer links (`Privacy` / `Terms` / `Cookie Policy`) | Click | Displays policy modal/drawer or scrolls smoothly | `300ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 12 | Nav (`Platforms` / `Components` / `Services` / `Software` / `Insights`) | Click | Scrolls to corresponding showcase section or opens 404 for `/blog` | `450ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 13 | `"BACK TO LAUNCH SITE"` button (404) | Click | Returns to homepage `/` | `450ms cubic-bezier(0.51,0.01,0.2,1)` | B |
| 14 | Autoplay video in hero | Page load | DOES NOT EXIST — hero uses static orbital satellite artwork | N/A | X |
| 15 | Loader on page load | Page load | DOES NOT EXIST — hero renders immediately on load/reload | N/A | X |

Summary §8A: Documented: 4 motions. Unobserved: 9 motions. Absent: 2 motions.
Legend: `V` = Verified (observed live); `B` = Unobserved in live session; `X` = Absent on original site.

## Terminal Inspection — Measured CSS Values

- **Source:** `https://vergecloudnine.example` — terminal inspection 27 Nov 2026: homepage `200,660` bytes, `6` CSS files totalling `1,311,697` chars (1 file failed download: `gravity-forms-orbital-theme.min.css`, `0` bytes; Gravity Forms plugin CSS `667,556` chars; site theme CSS `644,141` chars across `style.min.css` `629,671` + homepage `index-Cd5xWQOX.css` `14,470`; plus `12` inline `<style>` blocks `20,924` chars).
- **Font:** `Magnetik` (sans); woff2 weights `Regular`, `Medium`, `SemiBold`, `Bold`, `ExtraBold`, `Heavy`, `Light`, `ExtraLight`, `Thin`.
- **Token colours:** Accent blue `#00a1ff` (`109×` in `style.min.css`), dark grounds `#090d12` / `#161b21` / `#1a1d23`, muted grey `#66717e` (`203×`).
- **Primary heading & form:** No prompt box; H1 `.title_base fw_600 font_magnetik text_uppercase`; Gravity Forms contact form structure.
- **Durations & easing:**
  - General site transitions: `450ms` (`transform`/`color`) / `300ms` (`border-color`) / `400ms` (`background`), `cubic-bezier(0.51,0.01,0.2,1)` (`296×`, `style.min.css`).
  - Spin loader: `1s linear infinite`, `linear` (`splide-loading / spin`, `style.min.css`).
  - Form fade/zoom: `0.5s ease`, `ease` (`gfadeIn / gzoomIn` from Gravity Forms plugin CSS).
- **Layout & responsive:** H1 `.68rem` (root `16px`) / `.title_base` `1.08rem` desktop → `.36rem` smallest (container-scaled rem units); breakpoints `max-width: 768px` portrait (`317×`), `min-width: 768px` landscape, `1440px`, `1680px`; container `max-width: 1050px` / `1200px`; radii `50%` (`22×`), `2px`, `10px`; `prefers-reduced-motion`: `0` rules in original CSS (add explicit `@media (prefers-reduced-motion: reduce)` support in replica build).
- **Note on JS-driven motions:** Horizontal fleet, stats count-up, section reveals, and Splide carousel transitions are JS-driven (`index-Cd5xWQOX.css` contains zero CSS `animation`/`transition`/`keyframe` rules); raw HTML contains `0` `<video>` elements.

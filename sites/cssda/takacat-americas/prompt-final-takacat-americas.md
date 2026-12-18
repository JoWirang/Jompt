# Clearway East — Inflatable Boat Store Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean e-commerce storefronts: white header, blue announcement bar and buttons, big outdoor photography, product cards with prices.

## Goal
Build a 1:1 replica of the Clearway East store homepage, a fictional US seller of portable inflatable catamaran boats and dinghies. One `index.html` for the homepage, plus hash views for the sub-pages observed: `#/blog` (real news list), `#/pricing`, `#/about`, `#/careers` (store 404 page) and `#/contact` (a different, plain error page). English copy verbatim.

## Rules
- Copy text verbatim. Prices only appeared in screenshots; keep them exactly ("$2,299.00" … "$3,599.00").
- Where the source copy was only summarised (hero intro, "One Boat. Endless Adventures." intro, package intro, "Direct from Clearway East"), write a short neutral paraphrase of the summary — never invent facts beyond it.
- The testimonial shows a name only ("Jonas R. Vale"); its quote text was not verified — show a placeholder line, not a fabricated quote. No section heading above it.
- Award logos were unreadable: render neutral logo panels without text.
- Colours: white page and header, blue announcement bar and buttons (`#1f5fa8`), near-black text `#121212`, light grey surfaces `#f3f4f6`, muted `#6b7280`. Font: a humanist sans (generic stack).
- Header is sticky (`position: sticky; top: 0`). Breakpoints 750px and 990px.
- Motion tokens: short 100ms, default 200ms, long 500ms, fade 600ms; transform/opacity transitions 150ms ease; menu open 200ms ease. Respect `prefers-reduced-motion`.
- The source had one autoplaying muted hero video in raw HTML (0 in the listing); build the hero as a still CSS scene of two people in an inflatable boat on the sea — no `<video>`.

---

# Replica Specification

## §1 Identity
- Name: Clearway East — https://clearwayeast.example. Tab title "Clearway East | Premium Inflatable Catamaran Boats & Dinghies".
- Type: e-commerce store for inflatable boats, parts and accessories.

## §2 Announcement bar (blue)
"Black Friday Deals On Now! 10% off all boats and accessories purchased Now through December 2nd!" + "| Free Shipping to Lower 48 States".

## §3 Header (white, sticky)
Logo "Clearway East"; nav "Our Boats", "Parts & Accessories", "Deals", "Uses & Activities", "Resources", "Contact Us"; icons "Search", "Log in", "Cart".

## §4 Hero
Wide photo of an inflatable boat at sea (two people aboard); blue button "Shop All Boats"; then a company introduction (summary: US-owned and operated, based in the Mid-Atlantic, run by boating enthusiasts, shipping from the Harborview warehouse, knowledgeable and responsive customer support). No heading inside the hero image.

## §5 Intro + uses
H1 "Clearway East: The Ultimate Portable Watercraft". H2 "One Boat. Endless Adventures." (summary: one boat works for many activities on the water) with six H3 use tiles: "Boat Tender / Dinghy", "Fishing", "Family Fun", "Sailing", "Hunting", "Exploration".

## §6 Products
H2 "Find Your Perfect Clearway East" with six cards: CW260X $2,299.00; CW300X $2,499.00; CW340X $2,799.00; CW380X $2,999.00; CW420X $3,299.00; CW460X $3,599.00. Button "Shop Now".

## §7 Motor packages
H2 "One Boat. Your Power. Complete Package." (summary: boat plus motor as a complete package); button "Explore Boat + Motor Packages".

## §8 Awards
H2 "Awards & Recognition" — a row of award logo panels (text unreadable).

## §9 Why buy direct
H2 "Why Buy Direct from Clearway East?"; H3 "Fast & Free Shipping" — "Free shipping to the lower 48 US states."; H3 "Direct from Clearway East" (summary: benefits of buying direct, including shipping and support straight from Clearway East).

## §10 Testimonial + contact line
Name only: "Jonas R. Vale". Directly above the footer: "For sales inquiries, give us a call at 555-010-0148 or email us at hello@clearwayeast.example."

## §11 Footer
H2 "Sign up for our newsletter!" + "Email" field + "Subscribe" button + "Follow on Shop" + social icons (Facebook, Instagram, YouTube); H2 "Country/region" + "US dollar $ | United States"; "Payment methods"; "© 2026, Clearway East"; "Powered by Storefront". The footer itself has no email, phone or address.

## §12 Sub-pages
- `#/blog`: H1 "News"; articles "Comparing Clearway East and Keelstone" (AUGUST 5, 2026, "Everything You Need to Know Before You Buy"), "Why Catamaran Dinghies Outperform Flat Bottom a...", "Ontario’s Top Boat Fishing Destinations", "Choosing the Right Inflatable Boat: A Complete Guide", "5 Reasons to Buy a Rigid Inflatable Boat Over a Fiberglass Boat", "Boating In Canada: Best Lakes & Waterways You Can Boat On In A Weekend".
- `#/pricing`, `#/about`, `#/careers`: store 404 with site header and footer — "404", H1 "Page not found", "Continue shopping".
- `#/contact`: plain error page without header/footer — "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", link "Return to the previous page." No H1.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Ambient animation (animateAmbient) | 30s | linear, infinite | verified |
| 2 | Menu open (animateMenuOpen) | 0.2s | ease | verified |
| 3 | Spinner dash | 1.4s | ease-in-out, infinite | verified |
| 4 | Loader spin | 1s | linear, infinite | verified |
| 5 | Transform/opacity transitions | 0.15s | ease | verified |
| 6 | Other transitions | 0.35s | ease | verified |
| 7 | Review-widget loader element present in raw HTML | not recorded | not recorded | verified |
| 8 | 1 hero `<video>` in raw HTML (autoplay loop muted) | — | — | verified (built as a still) |
| 9 | `prefers-reduced-motion` present in CSS (5 rules) | — | — | verified |
| 10 | Header `position: sticky` | — | not applicable | verified |

## Responsive
Mobile below 750px: hamburger, stacked hero, 2-column product grid; desktop from 990px: full nav, 3-column product grid.

## What Does Not Exist
Testimonial quote text, readable award names, product carousel timing, hero media swap timing, cart/checkout, login. No cookie banner was observed.

## Build
One self-contained `index.html`: inline CSS and JS, hash routing for the sub-views, sticky header, CSS scenes for hero/products/blog thumbnails, no external requests, no `<video>`.

## Verify
- Blue announcement bar text, 6 nav items, H1 and six use tiles, six products with exact prices.
- Name-only testimonial, contact line above the footer, footer with newsletter and Country/region.
- `#/contact` shows the plain error page without header/footer; other missing pages show the store 404.

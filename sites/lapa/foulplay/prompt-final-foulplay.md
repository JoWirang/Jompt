# Velora 61 — Performance Nutrition / Creatine E-commerce Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds bold sports-nutrition storefronts 1:1: dark film-led hero, off-white product sections, red and electric-blue accents, very rounded (40px) cards and pill buttons, with every film rendered as a labelled placeholder panel.

## Goal
Rebuild Velora 61 (https://velora61.example), a Singapore performance-nutrition company built on taste (creatine gummies and powder), as one `index.html` for the homepage. Sub-pages are documented for reference: /pricing, /about, /blog and /careers are an identical branded 404; /contact is a plain unbranded error page.

## Rules
1. Write all copy from this specification; invent no text. Long product and science paragraphs were only summarised in the source report, so write short descriptive copy that follows the summary and mark nothing as a quote.
2. Prices exactly as shown, with "$" only (Singapore, SGD): "$49.90", "From $34.90", "$77.90" (shown with "$84.80"), "$82.90".
3. No `<video>`: the 16 raw-HTML films (hero background, story, benefits, flavour films, dissolution test, hover clips) become dark labelled panels. The purest-creatine film keeps a "Pause film" control in its pressed state.
4. The homepage H1 is "A new vision for performance nutrition". No cookie dialog exists anywhere.
5. The blue newsletter dialog appears bottom-right on first load (it is part of the source) with a working "Close" button.
6. Colours (measured): darks #110c0c, #08131a, #161b1e, #1b1b1b; lights #f3f0e9, #f2f2f2, #f4f4f4, #efefef; reds #a12620, #992a24, #b00020; blues #1f35c5, #202fcc. Fonts: generic stacks only (a tight display grotesk feel for headings, system sans for body). Common radii 40px, 50%, 30px, 24px; common text sizes 12 / 11 / 13 / 10 / 16 / 28 / 32px.
7. Motion values come from the measured CSS (see §8A); everything respects `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Velora 61 — performance nutrition (creatine), Singapore. Tab title: "PERFORMANCE YOU CAN TASTE. – Velora 61 PERFORMANCE NUTRITION". Meta description: "Velora 61 is a performance nutrition company built on taste."

## §2 Announcement bar and header
Rotating bar (two messages alternate): "GET 15% OFF YOUR FIRST ORDER WITH CODE: NEW16" / "FREE SHIPPING ON ALL ORDERS IN SINGAPORE".
Sticky header: logo "Velora 61"; "Shop", "Science", "Journal", "Country / region: Singapore (SGD)", "Account", "Cart" with "0". Skip link "Skip to content".

## §3 Hero
Full-width dark film panel (a man running on a treadmill in a gym; the film moves in the source). H1 "A new vision for performance nutrition" | "IN FOCUS: Jonah Teo, Velora 61 athlete." | button "Explore All Products". No visible play/pause control in the hero.

## §4 Newsletter dialog (first load)
Blue dialog bottom-right: "GET 15% OFF YOUR FIRST ORDER" | "Sign up for the newsletter and stay up to date on drops, events, and athlete stories." | field "Email address" | "By subscribing, you agree to our Privacy Policy." | "Submit" | "Close" | checkbox "Don't show again".

## §5 THE LINE UP
H2 "THE LINE UP".
- H2 "The Creatine That Actually Tastes Good." — H3 "hi-creatine" | "$49.90" | "1800mg CREATINE PER 2 GUMMIES" | "30 servings (60 gummies)" | options "Buy it once" / "Subscribe & Save" | "Coming soon" | flavours "Muscat Grape", "Hakuto Peach", "Unflavoured" | buttons "Pre-Order", "Add to cart". Flavour-profile bars.
- H2 "Pure strength, nothing added" — H3 "purest-creatine" | "From $34.90" | H3s "99.9% pure creatine monohydrate", "0g Sugar, 0g Fat, 0g Carbs", "Every batch is lab-tested for purity and safety." | "3g Creatine" | "30 sachets" | "100g" | buttons "Add to cart", "View Product". Film panel (powder bursting, sachets) with "Pause film" (pressed).

## §6 Sticky product bar
Appears after scrolling past purest-creatine: "purest-creatine" | "From $34.90" | "Add to cart" | "View Product".

## §7 THE KIT
H2 "THE KIT": H3 "The duo" — "$77.90" with "$84.80"; H3 "The unfair advantage kit" — "$82.90". Button "Shop Now".

## §8 The Science Behind the Scoop
H2 "The Science Behind the Scoop" — short descriptive copy only (summary: creatine supports strength and power output; every batch is lab-tested; the dissolution test film shows how fast it mixes).

## §9 The Roster
H2 "The Roster": "Jonah Teo", "Mika Lau", "Wen Jia Hui", "Lin Pei Shan", "Tan Yu Ling", "Priya Nair".

## §10 Journal
H2 "Journal": "The First 1,000 Days" — "01 OCT 2026"; "Running on Empty: Are You Really Fuelling Enough?" — "14 NOV 2025"; "Creatine for Endurance: The Overlooked Edge" — "12 NOV 2025"; "Creatine for Women: Science, Not Stigma" — "24 OCT 2025".

## §11 Footer
H2 "NEWSLETTER" — "Sign up to discover more about Velora 61." | "Email address" | "Submit". H2 "CUSTOMER CARE" — "Contact Us", "Shipping & Delivery", "Returns & Exchanges", "Refer a friend". H2 "LEGAL" — "Privacy Policy", "Terms & Conditions". H2 "SOCIAL" — "Instagram". Very large logo "Velora 61". Disclaimer: "All of our products are sold as food supplements and not intended to diagnose, cure, prevent or treat any disease. Consult your physician before use if you are pregnant, nursing, taking medication, or have a medical condition. Keep out of reach of children." Selector "Country / region" set to "Singapore (SGD)" with button "Update". "© 2026 Velora 61. All rights reserved."

## §12 Sub-pages (reference)
- /pricing, /about, /blog, /careers: identical branded 404. Tab "404 Not Found – Velora 61 PERFORMANCE NUTRITION". H1 "Page Not Found" | "404 Error" | "We can’t seem to find the page you’re looking for. Try going back to the previous page or navigate to the homepage." | button "Shop All". Same header and footer. /pricing shows a purest-creatine product panel under the header.
- /contact: plain unbranded error. Tab "404 Not Found". No H1. White page, warning symbol, "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", link "Return to the previous page." No header, footer, logo, image, button or form.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero film (treadmill) | film moves in source; built as a static labelled panel | not recorded | verified |
| 2 | Loader | no visual loader | — | not verified |
| 3 | Sticky header | sticky, observed | not recorded | verified |
| 4 | Buttons / hover | background .18s, color .18s, border-color .18s; transform .2s; opacity .16s | ease | verified (CSS) |
| 5 | Page transition | page fade-in/out 400ms | ease | verified (CSS) |
| 6 | Cart slide / dim / undim | .15s | cubic-bezier(0,0,.58,1) | verified (CSS) |
| 7 | Cart pending | 1s infinite alternate | ease-in-out | verified (CSS) |
| 8 | Localization popup open | .18s | ease-out | verified (CSS) |
| 9 | Newsletter dialog | not recorded | not recorded | not verified |
| 10 | Sticky product bar | not recorded | not recorded | not verified |
| 11 | Footer | not recorded | not recorded | not verified |

Build: announcement bar alternates its two messages; header stays sticky; buttons use the .18s ease transitions; sticky product bar slides in (.15s cubic-bezier(0,0,.58,1)); page fades in over 400ms ease. All disabled under `prefers-reduced-motion`.

## Responsive
Source breakpoints: max-width 989px / pointer coarse, min-width 990px, plus 549 / 749 / 750 / 899 / 999 / 1199px. Under 990px: nav collapses to logo + Cart, product rows stack, roster and journal become two columns; under 750px one column and the dialog spans the width.

## What Does Not Exist
Cookie dialog, visual loader, playing video, audio, verbatim long product/science paragraphs, pricing/about/blog/careers content, an H1 on /contact.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks, gradient/SVG panels for every film and photo, no external requests.

## Verify
H1 text exact; prices exact; flavours and serving texts exact; six roster names; four journal items with dates; newsletter dialog closes; sticky product bar appears after purest-creatine; footer disclaimer exact; no cookie banner; no external URLs.

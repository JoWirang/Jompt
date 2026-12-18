# Halcyon Co 723 — Design Lighting & Objects Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds luxury design-store homepages: dark editorial hero, product grid with struck-through sale prices, serif display headings and a fixed region selector.

## Goal
Build a 1:1 replica of the Halcyon Co 723 homepage (halcyonco723.example), a fictional British maker of lighting, furniture and accessories, as one self-contained `index.html`. Tab title "Extraordinary Objects | Halcyon Co 723 GB". English copy verbatim.

## Rules
- On the source a fixed "Select your shipping destination" panel sits in the centre of every page, with the page behind heavily blurred and no close button. Reproduce this: the page renders blurred behind the panel; pressing "Submit" closes the panel and removes the blur.
- All other copy comes from the page listing only (never visible un-blurred). Copy it verbatim; prices in "£" exactly. The country option reads "United States (US dollar)".
- Seven category H1s exist: Portable Lights, Pendant Lights, Wall & Surface Lights, Rugs, Table Lights, Glassware, Cushions. No hero H1.
- The hero was a video player that showed "Unable to play media." — build it as a dark labelled panel, no video tag.
- Two "Chime Portable Light V2" entries are two different variants (Indigo and Burgundy) with different discounts.
- No testimonials ("Community Gallery" is a photo gallery), no cookie banner, no email/address/phone in the footer.
- Fonts: a plain sans for body and a classic old-style serif for display (generic stacks). Colours: white, black, warm grey.

---

# Replica Specification

## §1 Identity
Halcyon Co 723 — extraordinary objects; Black Friday sale state.

## §2 Shipping destination panel
H3 "Select your shipping destination"; "Pricing, delivery options, and availability vary based on your selected destination."; "Select Region" — "United States"; "Select Country" — "United States (US dollar)"; button "Submit". No close button.

## §3 Top banner
Marquee: "Save up to 50% on lighting, furniture, and accessories in our Black Friday Sale."

## §4 Hero
Video panel labelled "Unable to play media."; "EXTRAORDINARY OBJECTS"; "Shop exclusive, award-winning creations by Halcyon Co 723."

## §5 Service promises
EXTENDED COVERAGE — "Only at Halcyon Co 723. An extra 1-year* product warranty."; CONVENIENT DELIVERY — "Standard, express and white glove** delivery available."; QUICK & EASY RETURNS — "Not satisfied? Enjoy hassle-free returns within 14 days."

## §6 Categories
H1 row: Portable Lights, Pendant Lights, Wall & Surface Lights, Rugs, Table Lights, Glassware, Cushions.

## §7 Trending & Bestsellers (label, not heading)
H2 product cards (was → now, badge, finish):
Knot Large Portable Light £425 → £297.50 -30% (White); Thaw Floor Light £1,910 → £764 -60% (Copper Polished Polycarbonate); Pebble Cushion £85 → £42.50 -50% (Blue Wool-Mix Boucle); Stamp Large Surface Light £510 → £306 -40% (Frosted Pressed Glass); Chime Portable Light V2 £210 → £126 -40% (High-Gloss Indigo); Thaw Medium Pendant £1,060 → £848 -20% (Cased Opalescent Glass); Glint Bead Pendant £315 → £252 -20% (Cased Opalescent Glass); Chime Portable Light V2 £210 → £168 -20% (High-Gloss Burgundy); Thaw Mini Pendant £750 → £600 -20% (Nickel Polished Polycarbonate); Knot Object £60 → £48 -20% (Hand Carved Forest Green Marble); Breeze Medium Candle £55 (250g Ceramic Vessel, no discount); Forge Shoe Doorstop £125 → £100 -20% (Black Cast Iron).

## §8 Labels, help and newsletter
Labels "125+ New Arrivals", "Community Gallery". H2 "Can we help?". H2 "Join our community and enjoy 10% off your first Halcyon Co 723 order." with "By subscribing, you confirm you have read and understood our privacy policy."

## §9 Footer
Contact Us, Visit Us, Store Locator, Delivery & Returns, Help Center & FAQs, Terms & Conditions, Privacy Policy; Instagram, YouTube, Pinterest, LinkedIn. "Halcyon Co 723 2026. All rights reserved."

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero video | "Unable to play media." | not recorded | verified |
| 2 | Shipping panel fixed, page blurred | not a timing fact | not recorded | verified |
| 3 | Banner marquee | duration not recorded in CSS | linear (CSS) | verified |
| 4 | Shimmer / spin | 1s infinite | linear (CSS) | verified |
| 5 | fadeIn / fadeOut | 0.2s forwards | ease-in (CSS) | verified |
| 6 | Transitions (most common) | 0.15s / 0.2s | cubic-bezier(.4,0,.2,1) | verified |
| 7 | Other motion | none observed | not recorded | verified |

## Responsive
Only desktop observed. Product grid 4 columns, 2 under 800px; panel stays centred.

## What Does Not Exist
No testimonials, no cookie banner, no separate sub-page content, no footer contact details, no close button on the panel.

## Build
One `index.html`, inline CSS/JS, gradient panels, generic fonts, reduced-motion respected (marquee stops).

## Verify
Seven H1s; 12 products with exact £ prices; panel blocks the blurred page until Submit; no external URLs.

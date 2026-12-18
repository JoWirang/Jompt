# Vitalis Clinic 59 — Athleisure E-commerce Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an apparel store homepage exactly as specified.

## Goal
Build one self-contained index.html replicating the Vitalis Clinic 59 storefront homepage (vitalis.example) during a "BLACK FRIDAY" sale: rotating promo bar, header, full-bleed hero, product carousel, category tiles, color swatches, "NEW TO VITALIS?" block, social image grid, newsletter and footer.

## Rules
- Use only the text listed below, verbatim. No invented products, prices, reviews or testimonials.
- No h1 on the homepage; hero text is display text.
- Inline CSS/JS only; no external fonts, images, video or libraries. Images are labelled neutral panels.
- No cookie banner (only footer links "Cookie Policy" / "Cookie Preferences").
- Respect prefers-reduced-motion (stop the promo rotation).

---

# Replica Specification

## §1 Identity
- Brand: Vitalis Clinic 59 (wordmark "VITALIS"), premium athleisure. English, US store.
- Palette: white #ffffff, black #000000, light grey #f2f2f2, mid grey #767676, sale red #c8102e.
- Type: clean sans-serif, uppercase headings with wide tracking.

## §2 Promo bar
Rotates between "ENDS SOON ⏳30% OFF SITEWIDE" and "SAME-DAY DELIVERY ON US ENDS SOON 🤍", with a pause control.

## §3 Header
Wordmark "VITALIS"; nav "WOMEN", "MEN", "SHOES", "GIFT GUIDE" (with "NEW" tag); "SIGN IN TO GET REWARDS".

## §4 Hero
Full-bleed image panel with display text "BLACK FRIDAY", "30% Off sitewide", button "SHOP NOW", small "No Exclusions Apply*".

## §5 TRENDING NOW (h3) — product carousel
| Product | Price | Sale |
|---|---|---|
| Aerolift Intrigue Bra | $88.00 | $61.60 |
| Aerolift High-Waist 7/8 Legging | $128.00 | $89.60 |
| Aerolift Intrigue Long Sleeve | $118.00 | $82.60 |
| Double Scoop Aerolift Longline Bra | $108.00 | $75.60 |
| Aerolift High-Waist All Access 7/8 Legging | $148.00 | $103.60 |
Original price struck through, sale price in red.

## §6 Category tiles (h6)
"NEW ARRIVALS", "SWEATSHIRTS", "OUTERWEAR", "TROUSERS". Then h3 headings "LAST FEW PIECES" and "HOLIDAY PICKS".

## §7 SHOP BY COLOR (h3)
"BLACK", "BROWN", "GREY", "WHITE", "RED", "GREEN", "BLUE", "PINK".

## §8 NEW TO VITALIS? (h2)
Button "START HERE".

## §9 AS SEEN ON YOU (h3)
Grid of social image panels, no testimonials.

## §10 Newsletter
"Get the latest news, drops, and more, straight to your inbox.", "JOIN THE LIST", "SIGN UP FOR 15% OFF YOUR FIRST ORDER", "By signing up you agree to Vitalis's Terms of Use and Privacy Policy.", "FOLLOW US".

## §11 Footer
Columns "Customer Service", "My Account", "Information", "Get the App" with links: "Find A Store", "Track My Order", "FAQs", "Shipping & Delivery", "Returns & Exchanges", "Privacy Policy", "Terms of Use", "Accessibility", "Student Discount", "My Account", "My Orders", "My Rewards", "My Wishlist", "About Us", "Vitalis Moves", "Vitalis Gives", "Vitalis Atelier", "Sustainability", "Careers", "Vitalis in the Community", "Vitalis Sanctuary", "Investors", "Get the App". Bottom: "Language & Ship To — United States", "Cookie Policy", "Cookie Preferences", "©2026 VITALIS, LLC. All Rights Reserved." No email, address or phone.

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Promo bar | auto | swap message | interval not recorded (build 4s) | — |
| Product carousel | arrow click | horizontal scroll | not recorded | smooth |
| Images | scroll | pending then appear | not recorded | — |

## Responsive
Only desktop observed. On mobile, nav collapses to a row that scrolls; product cards 2 per row.

## What Does Not Exist
No h1, no video, no cookie banner, no testimonials, no store contact details.

## Build
Single index.html, inline CSS/JS.

## Verify
Promo rotates and pauses; 5 products with both prices; 8 color chips; newsletter and footer text present.

# Meridian Studio Digital — Teamwear & Football Clothing Store (1:1 Replica Prompt)

- **URL:** https://meridianstudiodigital.example
- **Site type:** sportswear e-commerce store (teamwear, retro kits, lifestyle, training)
- **Observed:** 29 Nov 2026 (visual + terminal inspection). Tab title: "Meridian Studio Digital Sports | Teamwear and Meridian Studio Digital Clothing".

## Role
You are a senior UI/UX designer and front-end developer who rebuilds online stores 1:1 — copy, prices, layout and behaviour — without adding, changing or "improving" anything.

## Goal
Rebuild the Meridian Studio Digital homepage in order: top bar, non-fixed header, Black November hero carousel, team, elite club, kit builder, testimonials, retro, collabs, lifestyle, performance, new in training, journal, reviews panel and footer.

## Rules
1. Copy text and prices verbatim with the "$" sign (e.g. "$67.00"), including the grammar "Become An Meridian Studio Digital Elite Club".
2. The header is NOT fixed in the browser (CSS says sticky — follow the browser).
3. No H1 at the top; the only H1s are "New In Training" and "Journal".
4. Testimonials show names only — quote text was not verified.
5. No cookie banner, modal, popup or sign-in wall was seen; do not add one.
6. Replace product photography with flat colour tiles and note it in the report.

---

# Replica Specification

## §1 Identity
- Light theme, black top bar, blue logo "Meridian Studio Digital", blue "SHOP NOW" button. Font variables were not resolvable — use a generic sans.

## §2 Top bar and header
- Top bar: "Contact", "Account", "United States (US dollar $)".
- Header: logo; nav "ELITE CLUBS", "PERFORMANCE", "KIT BUILDER", "LIFESTYLE", "RETRO", "COLLABS", "BLACK FRIDAY"; "Search our store"; cart "0".

## §3 Hero carousel (6s autoplay)
"BLACK FRIDAY NOVEMBER" / "SALE: Black November" / "SHOP NOW", vertical text "BLACK NOVEMBER SALE"; next slide "Meridian Studio Digital PERFORMANCE".

## §4 Club sections
- H2 "Join the Meridian Studio Digital Team" — complete teamwear solutions.
- H2 "Become An Meridian Studio Digital Elite Club" — programme for grassroots football clubs.
- H2 "Meridian Studio Digital Kit Builder".
- H2 "Latest Testimonials": Dan Lowry, Callum Mercer, Joe Shaw.

## §5 Retro (8 shirts)
"Charnwood Athletic 1991-92 Retro Home Shirt" $67.00 · "Charnwood Athletic 1991-92 Retro Away Shirt" $67.00 · "Brickford City 1993-94 Retro Yellow Away Shirt" $62.00 · "Brickford City 1994-95 Retro Home Shirt" $62.00 · "Northam County 1983-86 Retro Home Shirt" $61.00 · "Barnfield 1998-99 Retro Away Shirt" $61.00 · "Barnfield 1999-00 Retro Home Shirt" $67.00 · "Barnfield 1999-00 Retro Away Shirt" $67.00.

## §6 Collabs and Lifestyle
- H3 "Static Riot x Meridian Studio Digital", H3 "Harbor Comets x Meridian Studio Digital".
- Lifestyle (sale/regular): "Meridian Studio Digital 1914 Knit Shirt - Off-White" $14.00/$61.00 · "Panel Short - Black" $14.00/$47.00 · "Meridian Studio Digital Football Shirt" $14.00/$67.00 · "Panel T-Shirt - White" $7.00/$47.00 · "Panel T-Shirt - Black" $7.00/$47.00 · "Panel Hoodie - Black" $21.00/$87.00 · "Panel Sweatshirt - Green" $14.00/$81.00 · "Meridian Studio Digital x Static Riot Football Shirt" $81.00 ("SELLING FAST" / "SOLD OUT").

## §7 Performance, New In Training, Journal
- H2 "Performance" with H3 "Matchday" and H3 "Training".
- H1 "New In Training": "Meridian Studio Digital Backpack" $21.00/$27.00 · "Meridian Studio Digital Beanie Hat - Black" $21.00 · "Meridian Studio Digital Beanie Hat - Navy" $21.00 · "Meridian Studio Digital Holdall" $25.00/$33.00 · "Edge Training 1/4 Zip Adults" $39.00/$51.00 · "Edge Training 1/4 Zip Juniors" $30.00/$39.00.
- H1 "Journal": "Saltport FC x Meridian Studio Digital 1976-80 Retro Football Collection" · "Charnwood Athletic 1991-92 Meridian Studio Digital Retro Kit Release" · "Meridian Studio Digital Club: Beckwood Town FC" · "Meridian Studio Digital Club: Wingfield & Finmoor FC".
- Reviews panel: "Customer reviews powered by ReviewStar".

## §8 Footer
"Join the team and get 10% off" / "Become part of the Meridian Studio Digital team and receive 10% OFF your first order plus get all our latest news and deals" / "Email address" / "SIGN UP"; "Follow us"; "Shop Safely" / "Safe & secure payments."; "5 Star Reviews" / "Across hundreds of reviews"; links Information, Company (About Us, Journal, Meridian Studio Digital History, Contact Us), Quick Links (Club Shops, ELITE Club, Kit Builder, Teamwear Catalogue, Testimonials); generic payment marks; "© 2005 - 2026, Meridian Studio Digital Sports"; "Registered in England with company number 00000000 and VAT registration number GB000000000".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel autoplay | 6s | not recorded | measured |
| 2 | Swiper preloader spin | 1s infinite | linear | verified |
| 3 | Width transition (--duration) | .4s | linear | verified |
| 4 | General transitions | .12s–.3s | ease-in-out / linear | measured |
| 5 | Header | — | — | not fixed in browser |

## Responsive
Only desktop observed. Product grids collapse to two columns on mobile. The source has no prefers-reduced-motion rules; the replica adds them.

## What Does Not Exist
No video, no cookie banner, modal or sign-in wall seen, no top-of-page H1. /pricing, /about, /blog and /careers are 404 ("Page not found" / "Sorry, we couldn't find that page." / "Click here").

## Build
Self-contained index.html, inline CSS/JS, colour tiles for products, generic font stack, no external requests or iframes.

## Verify
Check every price, heading level and section order against this spec.

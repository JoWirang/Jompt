# Nori Pantry West — Curtain & Upholstery Fabric Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds e-commerce homepages: announcement bar with countdown, white header, promo hero, newsletter modal and long product grids.

## Goal
Build a 1:1 replica of the Nori Pantry West homepage (noripantrywest.example), a curtain and upholstery fabric shop during its Black Friday sale. One `index.html`, one scrolling page.

## Rules
- Copy text verbatim, including the source typo "Recieve".
- The newsletter modal shows on load and covers the right third of the viewport with a dark backdrop; it can be closed. A "Chat" button sits bottom-right. No cookie banner.
- Prices are in GBP and shown as "From £x" per metre. No testimonials with names.
- Colours: white #fff, text #000 / #333, greys #eee / #ddd / #ccc / #555 / #666, sage-green announcement bar, light purple #a89cc8. Font: a rounded sans (generic stack).
- No video, no iframe. Product imagery is drawn with CSS gradients.

---

# Replica Specification

## §1 Identity
Nori Pantry West — "Nori Pantry West Curtain and Upholstery Fabrics" (H1 as logo text). Family fabric business selling curtain fabric, upholstery fabric, made-to-measure and sundries.

## §2 Announcement bar
Sage green: "Black Friday 15% Off", "Ends November 30, 2026 at 11:59 pm", live countdown "1 DAY 16 HOUR 25 MIN", "United Kingdom (GBP£)".

## §3 Header
Logo "Nori Pantry West", 8-item nav (Curtain Fabric, Upholstery Fabric, Made To Measure, Sundries, Sale Fabrics, By Colour, By Style, Blog), icons "Search", "Account", "Cart".

## §4 Hero
Photo panel, "EXCLUDING LINEN UPHOLSTERY & M2M", H2 "Black Friday Sale 15% off Site Wide", "USE CODE - BLACKFRIDAY15", buttons "UPHOLSTERY FABRICS" / "CURTAIN FABRICS". Carousel counter "1 of 3".

## §5 Newsletter modal
H2 "CODE NEWSLETTER10", "Sign Up To Our Newsletter To Stay Up To Date With All The Latest Discounts And Designs & Recieve 10% Off Your First Order", "*Excluding made to measure orders*", field "Your email", "SUBSCRIBE", "Close".

## §6 Category blocks
H2 "Curtain Fabric", "Upholstery Fabric", "Made To Measure Fabrics", "Curtains, Blind and Upholstery Sundries"; "4 WEEK LEAD TIME"; "CONTACT US FOR A QUOTE".

## §7 Our Best Sellers
H2 "Our Best Sellers", 20 cards priced "From £4.95" to "From £21.95"; "BUY CURTAIN WEIGHT" / "BUY UPHOLSTERY WEIGHT".

## §8 Popular Fabric Categories + inspiration
"Green Fabric", "Blue Fabric", "Multicoloured Fabric", "Pink Fabric" (£16.95–£19.95); H2 "Need some Inspiration?" "Watercolour Leaves" "SHOP THE DESIGN"; H2 "Designs Printed For Upholstery and Curtain Projects": "Zebra Print Velvet Fabric", "Hares Curtain Fabric", "Snowbell Linen Curtain Fabric".

## §9 Blog posts
"Soil and Stain Resistant Fabric Treatment Explained" (August 4, 2026), "Best Curtain Fabric Patterns: Floral, Stripe, Leaf and Art Deco" (July 28, 2026), "Linen Curtain Fabric vs Cotton Fabric: Which Is Best?" (July 21, 2026), each "READ MORE".

## §10 Footer
Groups Information / Customer Service / Get Help; hello@noripantrywest.example; 0300 000 0002; "Nori Pantry West Chat App: 07000000003"; "VAT Number: GB 000000000"; payment marks; "© 2026".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Spinner rotator | 1.4s infinite | linear | verified |
| 2 | Spinner dash | 1.4s infinite | ease-in-out | verified |
| 3 | Countdown clock-pulse | 2s infinite | ease-out | verified |
| 4 | Loading spinner | 1s | linear | verified |
| 5 | Hotspot pulse | 3.5s infinite | cubic-bezier(.21,.16,.48,1) | verified |
| 6 | General transitions | 0.3s | ease | verified |
| 7 | prefers-reduced-motion present (3 rules) | — | — | verified |

## Responsive
Breakpoints 768px / 1000px / 1300px: product grid 4 → 3 → 2 columns, nav collapses below 768px, modal becomes a bottom sheet.

## What Does Not Exist
Video, iframe on the homepage, named reviews, postal address, cookie banner, loader.

## Build
One `index.html`, inline CSS/JS, live countdown to 30 Nov 2026 23:59, closable newsletter modal, product grid generated from data. Respect prefers-reduced-motion.

## Verify
- Countdown ticks; modal shows and closes; 20 best sellers with "From £" prices.
- No external requests, no media tags.

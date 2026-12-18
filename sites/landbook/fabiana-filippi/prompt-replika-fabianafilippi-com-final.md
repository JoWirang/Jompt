# Rivulet Ceramics Press — Luxury Fashion E-Commerce Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial luxury-fashion storefronts exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Rivulet Ceramics Press (rivuletceramicspress.example), a fictional women's fashion and knitwear store. One self-contained `index.html` holding the homepage (announcement bar, header, sale hero, four product carousels, dress-finder widget, footer) plus the second page "Brand" as a hash view (`#/brand`). English copy verbatim.

## Rules
- Copy text verbatim, including capitals as written; never use CSS text-transform to change case. Do not complete truncated text.
- Colours are described in words only: white, pale grey, rust-brown and grey-brown. Thin, elegant, widely tracked capitals. Use generic font stacks only.
- Only the motion marked "verified" in §8A moves; everything else stays static. Durations were not recorded for that motion; use a gentle placeholder interval and respect `prefers-reduced-motion`.
- Never build the cookie dialog, the newsletter pop-up or the chat widget (see "What Does Not Exist").
- Photos become labelled CSS-gradient placeholders. No audio, no video, no external assets.

---

# Replica Specification

## §1 Identity
- Name: "Rivulet Ceramics Press"; domain rivuletceramicspress.example.
- Site type: fashion e-commerce (womenswear, knitwear); homepage plus a second page "Brand".
- Language: English. No login or age gate.
- Hidden page heading: "Rivulet Ceramics Press". Section headings: "Sale", "New In", "Gift Guide", "Thread of Mastery".

## §2 Announcement Bar
- Rotating bar with chevrons and a close X. Messages in sequence: "ENJOY FREE STANDARD SHIPPING AND EXCHANGE" and "DISCOVER THE NEW COLLECTION" (underlined).

## §3 Header and Navigation
- Wordmark "Rivulet Ceramics Press" in thin, widely spaced capitals.
- Nav: "SALE" / "NEW IN" / "READY TO WEAR" / "BAGS" / "SHOES" / "ACCESSORIES" / "SHOP BY LOOK" / "THE EDIT" / "BRAND".
- Icons: search, chat, login, wishlist, bag.

## §4 Hero
- Full-width photo: a woman in a grey-brown funnel-neck coat against a rust-brown wood-panelled wall. Large thin white text "SALE" / "Fall Winter 2026".

## §5 Product Carousels
Each carousel has previous/next arrows and "VIEW ALL".
1. "SALE (1)" — 40% off: "Long wool and cashmere double coat $2,055.00 / $3,425.00" with "40%"; "Platinum and mohair sweater $687.00 / $1,145.00".
2. "NEW IN (260)" — "Cotton and sequin cardigan $1,145.00", "Amelia wide satin trousers $1,075.00", "Chasseur tweed jacket $2,075.00", "Tweed dress $1,495.00".
3. "GIFT GUIDE (64)" — "Mohair beanie $375.00", "Triangular scarf $525.00" ("2 colors"), "Oversized mohair vest $925.00".
4. "THREAD OF MASTERY (47)" — "Platinum jacquard turtleneck $1,725.00", "Virgin wool herringbone blanket $825.00", "Wide leg cady trousers $1,525.00".

## §6 Dress-Finder Widget
- "FIND YOUR PERFECT DRESS IN SECONDS" / "What is the main occasion you are purchasing the dress for?" / "Casual wear" / "Office wear" / "Evening wear" / "Party or cocktail" / "0%" / "SKIP →". Static (not used during observation).

## §7 Footer
- "Step into the world of Rivulet Ceramics Press" / "Sign up to get information about the collections, fashion shows and receive other exclusive updates." / "Your Email".
- "Country: USA" / "Language: EN".
- "CUSTOMER CARE" / "LEGAL AREA" / "STORES" / "PRIVACY POLICY" / "COOKIE POLICY" / "EXCHANGES AND RETURNS" / "SITE MAP".
- "© 2026 Rivulet Ceramics Press S.p.A. con sede legale in Valle Serena (VS), via dei Tessitori n. 12, Zon..." (truncated as seen; do not complete).

## §8 Brand Page (`#/brand`)
- "THE ORIGINS OF AN ITALIAN EXCELLENCE".
- "Rivulet Ceramics Press has never been just a collection, but rather an attitude of care toward the world and a form of protection for its territory. Each garment is a way to celebrate the beauty of everyday life, through fabrics such as linen and cashmere. It is also an invitation to rediscover the value of things "well made," the result of a deep and continuous sensory education. It is a gesture of gratitude toward a land and its people who, since 1985, have offered daily inspiration, expertise, and passion. Rivulet Ceramics Press follows a clear moral compass: no compromises, only essentiality. An aesthetic that combines beauty with utility—and, ultimately, becomes necessary."
- "In the wardrobe as in life."
- Following sections: "THE TERRITORY AS A CREATIVE IDENTITY"; "FROM THE PAST, THE VALUE OF THE PRESENT" — "In the post-war period, in the valley, almost every family had someone who knew how to knit. That is th..." (truncated) / "TOMASO Rivulet Ceramics Press BELLANDI"; "KNITWEAR AS LANGUAGE"; "FALL WINTER 2026 COLLECTION".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Announcement bar rotates between its two messages | automatic / chevrons | verified | not recorded (placeholder interval) |
| 2 | Newsletter pop-up appears and page dims | scroll down | not observed as motion; never built | not recorded |
| 3 | Hero and product images fade/blur in | load / scroll | loading effect only; static | not recorded |
| 4 | Product carousels slide | arrow click | not observed; static | not recorded |
| 5 | Nav hover menus SALE / NEW IN / BRAND | hover | blocked by cookie overlay; not observed | not recorded |
| 6 | Dress-finder progress "0%" | widget use | not observed | not recorded |

Measured CSS reference (generic): common transitions .3s ease and .2s ease; dominant desktop breakpoint 1069px, others 768px, 1200px, 576px; border-radius mostly 0; small type 11–14px.

## Responsive
Only desktop was checked. Collapse the nav to a single row of icons below 1069px, carousels to two cards below 768px and one card below 576px.

## What Does Not Exist
- Cookie dialog ("ACCEPT ALL COOKIES" / "DECLINE ALL" / "COOKIE SETTINGS"), the newsletter pop-up ("Subscribe to our newsletter", 10% off offer) and the "Chat" widget: documented only, never built.
- No video, no audio, no loader, no extra sections.

## Build
One `index.html`, inline CSS and JS, generic fonts, gradient photo placeholders, hash routing for `#/brand`, announcement rotation as the only motion.

## Verify
- All copy above appears verbatim; truncated lines stay truncated.
- No external requests, no cookie banner, no pop-up, no chat.
- Rotation stops under `prefers-reduced-motion`.

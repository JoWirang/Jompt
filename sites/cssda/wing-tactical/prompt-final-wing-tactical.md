# Cinder Works Nine — Firearm Parts E-commerce Home Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean retail storefronts: white surfaces, black utility bars, red accents, dense product grids.

## Goal
Build a 1:1 replica of the Cinder Works Nine home page, a fictional US online store for gun parts and accessories. One `index.html`, English copy verbatim, with the age-verification modal that covers every page on load.

## Rules
- Copy text verbatim, including "SHOW NOW" (sic) on the hero button.
- The age modal ("We need to verify your age") was never clicked during observation and blocked scrolling; everything below the hero is listing-only (structure known from the page listing). In the build the modal shows on load; either button closes it (no real verification, no storage).
- Testimonial quote texts were not recorded — show name + "Verified Customer" only. "POPULAR ARTICLES" titles were not recorded — show the heading with empty article cards.
- Images (products, categories, brand logos, hero) are CSS/SVG placeholders.
- Measured palette: background #fff, text #111 / #222, red accent. Fonts: generic humanist sans + geometric display stacks.
- No phone number appears anywhere. No video. No loader.

---

# Replica Specification

## §1 Identity
Cinder Works Nine — tab title "Gun Parts And Accessories | Get The Best From Cinder Works Nine". Contact: hello@cinderworksnine.example.

## §2 Top bar + header
- Black bar: "ORDER BY 1 PM PST FOR SAME DAY SHIPPING! (MON-FRI, EXCLUDES HOLIDAYS)" left; right "hello@cinderworksnine.example", "Help", "Contact", "About", "Resources", "Blog".
- White header: logo "Cinder Works Nine"; nav "ALL PRODUCTS", "BRANDS", "JUST ADDED", "SALE", "ABOUT"; search "Search by keyword or part #"; account icon; cart "Cart with 0 items" badge "0".
- Red strip: "Premium Gun Parts & Accessories, Ready to Ship".

## §3 Hero
H1 "GET THE BEST FROM Cinder Works Nine"; H2 "BLACK FRIDAY SALE"; "20% OFF ON ALL BLACK RIDGE COFFEE"; copy "We carry one of the largest inventories of top-quality gun parts, components, and accessories in the US. No need to shop anywhere else - you can find it all here at Cinder Works Nine."; red button "SHOW NOW".

## §4 Age modal
Centred white card over a dark overlay, position fixed: "We need to verify your age"; H2 "ARE YOU 18 OR OLDER?"; checkbox "Remember Me"; buttons "I'M OVER 18" (red) and "NO, I'M NOT" (outline). Page scroll locked while open.

## §5 Shop by category
H2 "SHOP BY CATEGORY": "AR-15 Parts", "Striker-Pistol Parts", "1911 Parts", "Other Firearm Parts & Accessories", "Accessories", each with "EXPLORE".

## §6 Shop by brand
H2 "SHOP BY BRAND": Ridgeline Defense Works, Apex Field Specialties, Kestrel Triggers, Brannock Firearms, Velden Automatics, Torvane USA, Corvane, Ashpoint Industries, Lumen Ridge Optics, Halvard Arms.

## §7 Best sellers
H2 "BEST SELLERS", 12 cards: Halvard Arms 1911 Hammer, Stainless Steel $49.95; Flat Wire Recoil Spring Kit – 14lb | 1911-FWK-14 $19.95; Hardline® Thumb Safety, Single Side, Blue $59.95; Ambidextrous Thumb Safety, Blue $69.95; Flat Wire Recoil Spring, 17 lb | 1911-FWS-17 $9.95; Extended Magazine Release, Stainless Steel $39.95; Hardline® Sear, Blue $24.95; Extended Slide Stop, Stainless Steel $39.95; Flat Wire Recoil Spring, 22 lb | 1911-FWS-22 $9.95; Flat Wire Recoil Spring Kit – 22lb | 1911-FWK-22 $19.95; Flat Wire Recoil Spring, 14 lb | 1911-FWS-14 $9.95; Flat Wire Recoil Spring, 16 lb | 1911-FWS-16 $9.95 (all prefixed "Halvard Arms 1911").

## §8 New arrivals
H2 "NEW ARRIVALS", 12 Torvane USA cards: 15" Lance Handguard, M-LOK, Black $349.99; 12.5" Lance Handguard $329.99; 7.25" Lance Handguard $259.99; ECT1 Enhanced Carrier Group - .223/5.56 $499.99; Enhanced Bolt Carrier Group, .308 $379.99; Enhanced Bolt Carrier Group, 6.5 Creedmoor / .308 $379.99; Enhanced Bolt Carrier Group, 9mm $279.99; Wyvern Muzzle Brake DGN556B $109.99; Wyvern Muzzle Brake DGN762B $124.99; 9mm Wyvern Muzzle Brake $99.99; .223/5.56 Wyvern Muzzle Brake DGN762B $124.99; .308/7.62 Wyvern Muzzle Brake DGN762B $124.99.

## §9 Reviews
H2 "WHAT OUR CUSTOMERS SAY": 15 names, each "Verified Customer": Joel Tarrant, Parker Mulvane, Jasper Mcallen, Kieran Ashby, Milo Harwell, Arlo Pennick, Anton Welby, Marco Redvers, Brennan Lowe, Dorian Brack, Rowan Dace, Sadie Merrow, Elsa Corwin, Juno Tarrow, Jessa Arden.

## §10 Why choose + leader + articles
H2 "WHY CHOOSE Cinder Works Nine?": "FAST SHIPPING", "QUALITY PARTS", "GREAT PRICES", "EXPERT SUPPORT" (one short sentence each, summarised). H2 "A LEADER IN FIREARMS PARTS & ACCESSORIES" (summary paragraph: wide inventory, quality, customer support). H2 "POPULAR ARTICLES" (titles not recorded).

## §11 Footer
H3 "JOIN TEAM Cinder Works Nine" + "Receive exclusive deals, new product announcements and need to know information." + "Email Address" + "SUBMIT"; columns "COMMUNITY", "SUPPORT", "ACCOUNT", "COMPANY"; hello@cinderworksnine.example; "© 2026 Cinder Works Nine", "All Rights Reserved", "Privacy Policy", "Terms & Conditions", "Sitemap".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | smoothScroll keyframe | 1s | forwards | verified (CSS) |
| 2 | spin | 2s | linear infinite | verified (CSS) |
| 3 | spin fast | .5s | cubic-bezier(.69,.31,.56,.83) | verified (CSS) |
| 4 | modal show | .3s | not recorded | verified (CSS) |
| 5 | link/button transitions | .2s | ease | verified (CSS) |
No loader; no reduced-motion rules in the source (the build adds them).

## Responsive
Product grids 4 → 2 → 1 columns; nav collapses under 900px; top bar text wraps.

## What Does Not Exist
Quote texts, article titles, phone number, video, loader, subpages (about/blog/contact/404 are separate pages, not built here).

## Build
Single self-contained `index.html`, inline CSS/JS, no external resources, generic fonts, `prefers-reduced-motion` respected.

## Verify
Modal appears on load and closes; all sections and prices present; no external URLs.

# Meridian Studio 69 — Pen Retailer E-commerce Home Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds classic independent-retailer storefronts: navy utility bar, centred logo, two-row category nav, dark promo hero, product grids in pounds sterling.

## Goal
Build a 1:1 replica of the Meridian Studio 69 home page — a fictional UK pen shop ("quality pen retailers") in the fictional town of Fernchester. One `index.html`, English copy verbatim, including the centred cookie banner that the source shows on every page.

## Rules
- Copy text verbatim, including the typo "Privacy Pollcy" in the footer.
- H1 "FOUNTAIN PEN SHOP" and its sub-copy were listing-only and summarised; keep them short and do not invent detail. "Why Choose Meridian Studio 69?" has no paragraph.
- One product has no price (TWINBLADE ECO STRAWBERRY CREAM WITH ROSE GOLD FOUNTAIN PEN) — leave the price empty.
- The video panel ("Meridian Studio 69, Fernchester 2014") was an embedded player: draw a poster with a play button, no `<iframe>`/`<video>`.
- The cookie banner sits fixed in the centre of the viewport; "Accept All" and "Cookie Settings" both close it in the build.
- Colours (observed, not measured): white page, dark navy top bar, dark Black Friday hero. Fonts: geometric sans + humanist sans, generic stacks.
- No testimonials, no postal address.

---

# Replica Specification

## §1 Identity
Logo "meridian studio 69" with a fountain-pen nib mark and strapline "quality pen retailers". Contact: +44 1000 000 950, hello@meridianstudio69.example.

## §2 Top bar (navy) + sticky header
Top bar: "+44 1000 000 950", "hello@meridianstudio69.example", "Videos", "Blog", "Contact", "My account", "0 Items". Header (fixed, 0.4s ease-in-out transition): centred logo; search "Search for products..." + "Search"; two nav rows: "BLACK FRIDAY", "FOUNTAIN PENS", "BALLPOINT PENS", "ROLLERBALL PENS", "MECHANICAL PENCILS", "INKS & REFILLS", "PEN CASES", "NOTEBOOKS & PAPER", "ART", "CALLIGRAPHY", "NIBS & CONVERTERS", "BRANDS".

## §3 Hero
Dark Black Friday banner panel (hand holding a fountain pen, wavy green ink line, "26TH - 1ST"), H2 "Black Friday", carousel dots 1–5. Below: four brand tiles (H4) "Meridian 2000", "Esterfield", "Scrivo", "Conwell".

## §4 Fountain pen shop
H1 "FOUNTAIN PEN SHOP" + short summary: fountain pens from a first affordable pen to luxury models; choose by brand, price, style and nib; free UK delivery over £30.

## §5 Featured pens
H2 "FEATURED PENS", 12 cards: KAMISHO EMPEROR VERMEIL FOUNTAIN PEN £3,500.00 (excluding VAT - £2,916.67); CORSAIR KING OF PEN EMMANUEL & AURORA FOUNTAIN PEN £1,647.00; CORSAIR KING OF PEN BLACK MICARTA FOUNTAIN PEN £1,430.00; TWINBLADE ECO STRAWBERRY CREAM WITH ROSE GOLD FOUNTAIN PEN (no price); TAMSIN'S STUDIO WREN BLACK & GOLD FOUNTAIN PEN £35.00 (excluding VAT - £29.17); TAMSIN'S STUDIO WREN COLOUR BLOCK FOUNTAIN PEN £35.00; PELICOR M800 STRESEMANN BROWN FOUNTAIN PEN £1,024.00; DIAMOND INK CO INKVENT CALENDAR 2025 £99.00 → £89.00 (excluding VAT - £74.17); PELICOR M1000 STRESEMANN BROWN FOUNTAIN PEN £5,110.00 (excluding VAT - £4,258.33); TWINBLADE ECO JADE FOUNTAIN PEN £49.95; ESTERFIELD ESTIE PASTEL HALLOWEEN FOUNTAIN PEN £225.00 → £202.50; ESTERFIELD ESTIE SWEETLY HAUNTED FOUNTAIN PEN £225.00 → £202.50.

## §6 About blocks
H2 "Who We Are" — summary: a small pen shop in Fernchester offering advice, a pen repair service and free UK delivery over £30. H2 "What We Sell" — fountain pens, ballpoint and rollerball pens, mechanical pencils, inks and refills, pen cases, notebooks and paper, art, calligraphy, nibs and converters. H2 "Why Choose Meridian Studio 69?" (no paragraph).

## §7 Delivery + video
H4 "FREE STANDARD UK DELIVERY ON ALL ORDERS OVER £30" + "FIND OUT MORE >". Video poster "Meridian Studio 69, Fernchester 2014" with "Play video" button (does not play).

## §8 Footer
H3 "HELP & CUSTOMER SERVICES": "Contact us", "Delivery Information", "Terms & Conditions", "Returns Information", "Privacy Pollcy", "About", "Blog", "Videos", "My Account", "FAQs.". H3 "QUICK LINKS". H3 "SUBSCRIBE TO OUR NEWSLETTER" + first name / email fields + "Subscribe". Bottom: "© Meridian Studio 69 2025 | VAT No: 000000000 – Company Reg: 0000000", "Web design by Studio Nettle", payment-method strip.

## §9 Cookie banner
Fixed centred panel, short consent text, buttons "Cookie Settings" and "Accept All".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Grow | 0.4s | ease-in-out | verified |
| 2 | fadeInBottom / fadeInTop | 1s | cubic-bezier(0.77, 0, 0.175, 1) | verified |
| 3 | flipInX / flipInY | 0.6s | ease-in-out | verified |
| 4 | multi-view-image-fade | 0.5s | ease | verified |
| 5 | #main-header transition | 0.4s | ease-in-out | verified |
| 6 | General hover transitions | 0.3s | ease | verified |
Hero carousel: 5 dots, no slide change observed. Respect `prefers-reduced-motion` in the build.

## Responsive
Below 900px the nav rows wrap/scroll horizontally, the product grid drops to 2 columns, then 1 below 520px.

## What Does Not Exist
Testimonials, postal address, page loader, autoplaying media. Sub-pages (/pricing, /about, /blog, /contact, /careers) are all the same 404 "No Results Found" — not built.

## Build
Single self-contained `index.html`, inline CSS/JS, gradients/SVG for imagery, no external resources, generic font stacks.

## Verify
All 12 products with exact prices, cookie banner closes, header stays fixed, no external URLs.

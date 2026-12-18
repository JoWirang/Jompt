# Specification — Meridian Studio 69 (batch 231, #1151)

Site: https://meridianstudio69.example. Visual observation 29 Nov 2026; terminal inspection 29 Nov 2026.

## §1 Summary
- Home page: dark navy top bar "+44 1000 000 950", "hello@meridianstudio69.example", links "Videos", "Blog", "Contact", "My account", "0 Items". Centred logo "meridian studio 69" + strapline "quality pen retailers" + fountain-pen nib. Search box "Search for products..." + "Search". Two nav rows (12 items).
- Hero: dark Black Friday banner — hand holding a fountain pen, wavy green ink line, "26TH - 1ST", five carousel dots (1–5). Four brand tiles below.
- Cookie banner on every page, centred, covering mid-page content at every scroll position, with "Cookie Settings" and "Accept All".
- Sticky header — top bar, logo and nav stay visible even at the footer.
- Listing-only H1 "FOUNTAIN PEN SHOP" + summarised sub-copy.
- 12 featured products with exact £ prices (see §11); one item has no price.
- No testimonials. Email + phone only in the top bar; no postal address — only the town name Fernchester.
- 1 embedded player "Meridian Studio 69, Fernchester 2014" + "Play video" (not played). 0 videos. No hero slide change observed.

## §2 Page structure
- `index.html` — home page.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — the same 404 (H1 "No Results Found" + sidebar "Useful Links" / "Recent Posts").

## §3 Home page
- Hero H2 "Black Friday"; brand tiles H4 Meridian 2000, Esterfield, Scrivo, Conwell.
- H2 "FEATURED PENS" + 12 product cards.
- H2 "Who We Are" (small shop in Fernchester; advice, pen repair service, free UK delivery over £30).
- H2 "What We Sell" (fountain, ballpoint and rollerball pens, mechanical pencils, inks and refills, pen cases, notebooks and paper, art, calligraphy, nibs and converters).
- H2 "Why Choose Meridian Studio 69?" — no paragraph.
- H4 "FREE STANDARD UK DELIVERY ON ALL ORDERS OVER £30" + "FIND OUT MORE >".
- Footer: "HELP & CUSTOMER SERVICES" links (incl. "Privacy Pollcy" [sic]); "QUICK LINKS"; "SUBSCRIBE TO OUR NEWSLETTER" + form; "© Meridian Studio 69 2025 | VAT No: 000000000 – Company Reg: 0000000"; "Web design by Studio Nettle".

## §4 Sub-pages
- All five return a 404: H1 "No Results Found"; "The page you requested could not be found. Try refining your search, or use the navigation above to locate the post."; sidebar "Useful Links" ("Meridian Studio 69", "Officina Lorenzo", "Corsair Pens") + "Recent Posts". Tab title "Page not found -".

## §5 Media and motion
- 0 videos; 1 embedded player; 19 images.
- Grow .4s ease-in-out; fadeInBottom/fadeInTop 1s cubic-bezier(0.77, 0, 0.175, 1); fadeLeft .4s; flipInX/flipInY .6s; multi-view-image-fade .5s; transitions .2–.7s.
- Component preloaders only (search, lightbox, subscribe); no page loader.
- Fonts: geometric sans + humanist sans. No `prefers-reduced-motion` rules in source CSS.

## §8A Motion durations and easing

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Grow | 0.4s | ease-in-out | Verified |
| 2 | fadeInBottom / fadeInTop | 1s | cubic-bezier(0.77, 0, 0.175, 1) | Verified |
| 3 | flipInX / flipInY | 0.6s | ease-in-out | Verified |
| 4 | multi-view-image-fade | 0.5s | ease | Verified |
| 5 | #main-header transition | 0.4s | ease-in-out | Verified |
| 6 | General transitions | 0.3s | ease | Verified |

## §11 Prices
- KAMISHO EMPEROR VERMEIL FOUNTAIN PEN £3,500.00 (excluding VAT - £2,916.67); CORSAIR KING OF PEN EMMANUEL & AURORA FOUNTAIN PEN £1,647.00; CORSAIR KING OF PEN BLACK MICARTA FOUNTAIN PEN £1,430.00; TWINBLADE ECO STRAWBERRY CREAM WITH ROSE GOLD FOUNTAIN PEN — no price; TAMSIN'S STUDIO WREN BLACK & GOLD FOUNTAIN PEN £35.00 (excluding VAT - £29.17); TAMSIN'S STUDIO WREN COLOUR BLOCK FOUNTAIN PEN £35.00; PELICOR M800 STRESEMANN BROWN FOUNTAIN PEN £1,024.00; DIAMOND INK CO INKVENT CALENDAR 2025 £99.00 £89.00 (excluding VAT - £74.17); PELICOR M1000 STRESEMANN BROWN FOUNTAIN PEN £5,110.00 (excluding VAT - £4,258.33); TWINBLADE ECO JADE FOUNTAIN PEN £49.95; ESTERFIELD ESTIE PASTEL HALLOWEEN FOUNTAIN PEN £225.00 £202.50; ESTERFIELD ESTIE SWEETLY HAUNTED FOUNTAIN PEN £225.00 £202.50.

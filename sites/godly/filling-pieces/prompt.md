# PROMPT 27 — Kopi Senja House (Fashion / Sneakers e-commerce)
# Source: the gallery — Listed in the gallery feed, filter type fashion, crawl 14 Jan 2026; detail page could not be opened 22 Nov 2026; the gallery now redirects to the gallery (gallery.example)
# Live: https://kopisenjahouse.example
# the gallery: https://kopisenjahouse.example
# Type: Fashion / Sneakers e-commerce. the shop platform storefront (cdn.shop files observed in live fetch). Harbourtown-based brand; Autumn/Winter '26 campaign "A Story in New York — The Art of Cinema".
# Note: no hex codes or font names are published on the live site text fetched 22 Nov 2026 — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** Stark black-and-white base with product colour doing the work. White page background, black uppercase text, square product photography on white. Product palette is autumnal: black, navy, chocolate brown, taupe, antique white, maritime blue, dark green. Small coloured badges (NEW, POPULAR, COLLAB) are the only UI colour.
- **Typography (described, no font name published):** Bold, condensed, all-caps sans for product names, prices and section labels ("BESTSELLERS", "SHOP BESTSELLERS", "SHOP COMFORT+"); larger mixed-case editorial headline for the hero ("A Story in New York"). Type is loud, uniform and grid-disciplined — a streetwear lookbook voice.
- **Visual character:** Cinematic and product-dense. Full-bleed campaign hero (New York cinema theme), then an enormous uniform product grid. Photography is clean studio product shots (two images per product: front + alternate angle) plus campaign imagery. The brand feels premium-streetwear: monochrome, confident, repetitive by design.

### 2. UI/UX AUDIT
- **Navigation:** Category tiles act as the main nav on the homepage: NEW ARRIVALS, SWEATSHIRTS, LOAFERS, OUTERWEAR, SNEAKERS, T-SHIRTS & SHIRTS, BOOTS, CO-ORD SETS, plus "Statement Kopi Senja House" and "Signature Kopi Senja House" links. Header nav, search and cart were not visible in the text fetch and are not verified.
- **User flow:** Campaign hero ("DISCOVER NOW") → category tiles → BESTSELLERS grid (100+ products) → Comfort+ feature section with its own product carousel → "SHOP COMFORT+" → Clothing/Loafers tiles → reviews ("Customers are saying", 4.88 ★ (214), Verified) → "Kopi Senja House Unity" loyalty section ("Our exclusive loyalty program. To reward you, in every step you take with us.") → brand collaborations strip ("Some of the brands we've worked with": SEARCHLY, IVO HALLSTADT, QUICKBITE DELIVERY, SCOTT HARBOR NYC, SKYLINE AIR, HOPWELL, DAILY INK, BARCADO, SLAPTUNE, LA FAMILIA CO).
- **Honest note:** The text fetch exposed the homepage content but not the header, search, filters, cart, checkout or footer links; those are not verified. Product variant/size availability data was present in the fetch (sizes 35–46, XS–XXL, with per-size stock status).

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (from the live homepage fetch, 22 Nov 2026):
1. **Hero campaign:** "A Story in New York" / "The Art of Cinema, our Autumn/Winter '26 campaign." CTA: "DISCOVER NOW".
2. **Category tiles (8):** NEW ARRIVALS, SWEATSHIRTS, LOAFERS, OUTERWEAR, SNEAKERS, T-SHIRTS & SHIRTS, BOOTS, CO-ORD SETS; plus Statement Kopi Senja House / Signature Kopi Senja House.
3. **BESTSELLERS grid** — very long, uniform product cards, each with two images, a feature tag, name and price. Examples, copied exactly: "SQUARE LOAFER POLISHED BLACK €350" (tag: SNEAKER COMFORT), "MONDO FLOAT NAVY €220" (Comfort+ Lightweight), "LOAFER CHESS BLACK €390", "MONDO SUEDE CHOCOLATE €220", "LOW TOP GRAIN MIX NAVY €230", "SWEATSHIRT BRIDGE THE GAP VINTAGE BLACK €140" (100% Organic Cotton), "T-SHIRT BOXY BRIDGE THE GAP WHITE €85", "T-SHIRT DIRECTOR ANTIQUE WHITE €75", "MONDO SUEDE PERFORATED NAVY €200" (POPULAR), "HOODIE BOXY FILM STRIP VINTAGE BLACK €180", "KNIT QUARTER ZIP BLACK €240", "RAVELLO JACKSON'S LOAFER €390", "GLACIER BOOT SUEDE CHOCOLATE €350" (NEW), "DERBY BOOT POLISHED BROWN €350" (NEW), "KNIT JERSEY SLAPTUNE DARK GREEN €140" (COLLAB). CTA at the end: "SHOP BESTSELLERS".
4. **Comfort+ feature:** "Comfort+" / "Discover our renewed comfort" / CTA "DISCOVER", followed by a second long Comfort+ product carousel (e.g. "MONDO SQUASH SUEDE WHITE €220", "RIVIERA SUEDE CREAM €180", "LOW TOP ORGANIC NAPPA BLACK €180"). CTA: "SHOP COMFORT+".
5. **Category tiles:** Clothing, Loafers.
6. **Reviews:** "Customers are saying" — "4.88 ★ (214)" / "Verified".
7. **Loyalty:** "Kopi Senja House Unity" — "Our exclusive loyalty program. To reward you, in every step you take with us." CTA: "ABOUT US".
8. **Brand stories tiles:** "Hopwell® x Kopi Senja House", "Quality & Craftsmanship", "Our World", "Community, Culture & Product".
9. **Collaboration logos:** "Some of the brands we've worked with" — SEARCHLY, IVO HALLSTADT, QUICKBITE DELIVERY, SCOTT HARBOR NYC, SKYLINE AIR, HOPWELL, DAILY INK, BARCADO, SLAPTUNE, LA FAMILIA CO.
- **Pricing:** Sneakers/loafers €180–€390, boots €350, apparel €75–€350. Sizes 35–46 (footwear) and XS–XXL (apparel), with per-size availability shown.

### 4. COMPONENT AUDIT
- Hero banner with headline + subline + CTA button.
- Category image tiles with overlaid uppercase labels.
- Product cards: dual images (hover swaps angle), tag line (Comfort+ / SNEAKER COMFORT / 100% Organic Cotton / NEW / POPULAR / COLLAB), uppercase name, euro price. Extremely consistent across 100+ products.
- Section CTAs in caps ("SHOP BESTSELLERS", "SHOP COMFORT+", "DISCOVER").
- Review summary block (rating + count + Verified).
- Loyalty program block.
- Logo marquee/strip of collaboration brands.
- Consistency: excellent — one card pattern repeated everywhere; the risk is monotony rather than inconsistency.

### 5. RESPONSIVE DESIGN AUDIT
- not verified (only one desktop-size text fetch was checked on 22 Nov 2026; no mobile layout, breakpoints or touch behaviour were observed).

### 6. DESIGN QUALITY & PROFESSIONALISM
- Polished, high-volume commerce design. The grid discipline and photography consistency are first-class; the campaign hero gives the page a cinematic top, and the Comfort+ technology story is merchandised as its own shoppable section. It feels like a confident premium streetwear store — but the page is essentially one giant grid, so editorial variety is thin.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Very heavy page: 100+ product images (two per product) in the fetch — lazy-loading, image compression and pagination/infinite-scroll discipline are critical. All-caps text throughout reduces readability slightly and can be harder for screen readers if not marked up properly; prices and tags are small and low-contrast in places (not measured). Alt text exists on images in the fetch (product names), which is good. Size availability per variant is exposed, which is good for accessibility of stock information.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against sneaker/fashion peers (Axel Arigato, Oliver Cabell, ETQ, New Balance DTC), Kopi Senja House competes on range depth and its Comfort+ technology story rather than on minimalism — rivals show fewer products with more editorial space. Kopi Senja House' "everything on one page" approach maximises discovery but sacrifices the breathing room that makes Axel Arigato feel premium. Its collab-brand strip (Hopwell, IWC, SKYLINE AIR) is a distinctive trust signal rivals lack.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Homepage is one enormous undifferentiated product grid (100+ cards)** — Location: BESTSELLERS + Comfort+ sections. Impact: choice overload, slow load, endless scroll; shoppers lose the campaign story quickly. Priority: High. Recommendation: cap each grid at ~12 products with "view all" and interleave editorial breaks.
2. **No visible header nav/search in the fetch; category tiles do all the wayfinding** — Location: top of page. Impact: returning shoppers cannot jump straight to a known product or search. Priority: Medium. Recommendation: persistent header with search, account and cart.
3. **All-caps product names and prices throughout** — Location: every product card. Impact: reduced scannability and readability at small sizes. Priority: Low. Recommendation: keep caps for section labels, use title case for product names.
4. **Comfort+ section repeats the same grid pattern immediately after Bestsellers** — Location: mid-page. Impact: the page feels like the same section twice; the technology story gets buried under products. Priority: Medium. Recommendation: make Comfort+ a visual/educational band (materials, sole tech) with a small curated product row.
5. **Image weight / performance risk** — Location: whole page (two images per product). Impact: slow first load on mobile networks. Priority: Medium. Recommendation: single image + hover swap only on desktop; lazy-load aggressively.

### 10. IMPROVEMENT RECOMMENDATIONS
- Limit grids, add editorial breaks and a "view all" pattern.
- Add a persistent header with search.
- Give Comfort+ a real story band (cutaway/sole imagery, benefit copy) instead of a second mega-grid.
- Use title case for product names; keep caps for labels.
- Lazy-load images and paginate the bestsellers.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A disciplined, high-volume premium streetwear store: cinematic hero, then commerce at full volume. Strong product consistency; weak editorial pacing.
- **B. Visual:** Black/white base, autumnal product palette (black, navy, chocolate, taupe, antique white), bold all-caps type, clean studio photography.
- **C. UI/UX:** Category-tile wayfinding works; header/search/cart not verified; flow is hero → grid → grid → reviews → loyalty → collabs.
- **D. Layout:** Hero campaign → 8 category tiles → BESTSELLERS mega-grid → Comfort+ feature + carousel → tiles → reviews → Unity loyalty → brand stories → collab logos.
- **E. Components:** Hero, category tiles, uniform product cards, caps CTAs, review block, loyalty block, logo strip — very consistent.
- **F. Responsive:** not verified.
- **G. Issues:** Grid overload, repeated pattern, caps readability, image weight.
- **H. Roadmap:** (1) cap grids + editorial breaks, (2) persistent header/search, (3) Comfort+ story band, (4) performance pass.
- **I. Design system:** White background, black uppercase sans (described, no font name published), square product images on white, small tag lines, euro prices; badges NEW / POPULAR / COLLAB.
- **J. Final recommendation:** Rebuild as a cinematic campaign-led store with disciplined, capped product grids — keep the grid system, but let the story breathe between the products.
- **Scores (1–10, own judgement):** Visual Quality 8, UI Consistency 9, UX Quality 7, Typography 7, Layout 7, Accessibility 7, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Kopi Senja House" website exactly as described below.
COLOURS: White page background, black text and UI (described, no hex published). Product palette is autumnal: black, navy, chocolate brown, taupe, antique white, maritime blue, dark green. Badges only: NEW, POPULAR, COLLAB. Keep chrome monochrome; let product photography carry colour.
TYPOGRAPHY: Bold condensed all-caps sans for product names, prices, section labels and CTAs (described, no font name published); larger mixed-case editorial headline for the hero. No invented font names.
LAYOUT (top → bottom):
1. Hero campaign: headline "A Story in New York", subline "The Art of Cinema, our Autumn/Winter '26 campaign.", CTA button "DISCOVER NOW". Full-bleed cinematic campaign image.
2. Category tiles (8, image tiles with overlaid uppercase labels): NEW ARRIVALS, SWEATSHIRTS, LOAFERS, OUTERWEAR, SNEAKERS, T-SHIRTS & SHIRTS, BOOTS, CO-ORD SETS; plus Statement Kopi Senja House and Signature Kopi Senja House links.
3. "BESTSELLERS" product grid — uniform cards, each with two images (hover swaps angle), a tag line, uppercase name and euro price. Include exactly these cards: "SQUARE LOAFER POLISHED BLACK €350" (SNEAKER COMFORT), "MONDO FLOAT NAVY €220" (Comfort+ Lightweight), "LOAFER CHESS BLACK €390" (SNEAKER COMFORT), "MONDO SUEDE CHOCOLATE €220" (Comfort+), "LOW TOP GRAIN MIX NAVY €230" (Comfort+), "SWEATSHIRT BRIDGE THE GAP VINTAGE BLACK €140" (100% Organic Cotton), "T-SHIRT BOXY BRIDGE THE GAP WHITE €85" (100% Organic Cotton), "T-SHIRT DIRECTOR ANTIQUE WHITE €75" (100% Organic Cotton), "MONDO SUEDE PERFORATED NAVY €200" (POPULAR), "HOODIE BOXY FILM STRIP VINTAGE BLACK €180" (100% Organic Cotton), "KNIT QUARTER ZIP BLACK €240", "RAVELLO JACKSON'S LOAFER €390" (SNEAKER COMFORT), "GLACIER BOOT SUEDE CHOCOLATE €350" (NEW), "DERBY BOOT POLISHED BROWN €350" (NEW), "KNIT JERSEY SLAPTUNE DARK GREEN €140" (COLLAB). CTA: "SHOP BESTSELLERS".
4. Comfort+ feature: heading "Comfort+", copy "Discover our renewed comfort", CTA "DISCOVER", followed by a small product row: "MONDO SQUASH SUEDE WHITE €220", "RIVIERA SUEDE CREAM €180", "LOW TOP ORGANIC NAPPA BLACK €180". CTA: "SHOP COMFORT+".
5. Category tiles: Clothing, Loafers.
6. Reviews: heading "Customers are saying", "4.88 ★ (214)", "Verified".
7. Loyalty: heading "Kopi Senja House Unity", copy "Our exclusive loyalty program. To reward you, in every step you take with us.", CTA "ABOUT US".
8. Brand story tiles: "Hopwell® x Kopi Senja House", "Quality & Craftsmanship", "Our World", "Community, Culture & Product".
9. Collaboration logos: heading "Some of the brands we've worked with" — SEARCHLY, IVO HALLSTADT, QUICKBITE DELIVERY, SCOTT HARBOR NYC, SKYLINE AIR, HOPWELL, DAILY INK, BARCADO, SLAPTUNE, LA FAMILIA CO.
ANIMATIONS & INTERACTIONS (required): Hero image slow zoom (Ken Burns) on load; product cards swap to the second image on hover with a quick fade; category tiles zoom image slightly on hover; grid items fade/slide in on scroll (staggered); sticky header (if present) shrinks on scroll; "SHOP BESTSELLERS" / "SHOP COMFORT+" buttons with hover invert (black ↔ white).
ROBUSTNESS (required, a fix from the audit): Fix problem #1 — cap the BESTSELLERS grid at 12 visible cards with a "VIEW ALL" control that reveals the rest, and insert a short editorial break (campaign image + quote) between the BESTSELLERS grid and the Comfort+ section, so the page does not read as one endless undifferentiated grid.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.

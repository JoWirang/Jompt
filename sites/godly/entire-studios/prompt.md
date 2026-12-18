# PROMPT 28 — Bramble & Oak Group (Fashion / Apparel e-commerce)
# Source: Godly — Listed in Godly feed, filter type fashion, crawl 14 Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://brambleoakgroup.example
# Godly: https://brambleoakgroup.example
# Type: Fashion / Apparel e-commerce. Shopify-based store (a Shopify community thread asks for a theme similar to brambleoakgroup.example). Founded 2020 in Los Angeles by former celebrity stylists Sebastian Hunt and Dylan Richards; "accessible luxury", oversized/boxy silhouettes, muted monochrome palette.
# Note: no hex codes or font names are published — colours and type are described, never invented. LIVE SITE NOT VERIFIED: on 22 Nov 2026 the homepage and a collection page returned only the wordmark "Bramble & Oak Group" and the banner "archive now open - limited time only"; no products, navigation, colours or typography rendered in the text fetch. This audit is therefore built from search-result records of the live site (product names, prices, categories) plus reputable brand profiles, and every unverified claim is labelled as such.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** NOT VERIFIED from the live site — the page did not render. Secondary sources consistently describe a mostly muted, monochromatic palette: black, white, grey, charcoal and tonal neutrals, with occasional colour (e.g. "FOX RED" leggings in the Adidas x Bramble & Oak Group line). Product photography in search records is tonal and minimal.
- **Typography (described, no font name published):** NOT VERIFIED from the live site. The brand wordmark as rendered in the fetch is lowercase: "Bramble & Oak Group". Product and category names in search records are uppercase ("ADIDAS x Bramble & Oak Group", "FW26", "FIELD SHORT BLACK"). No font family name is published anywhere found, so none is stated.
- **Visual character (from secondary sources, not verified live):** Minimalist, brutalist-leaning streetwear — sculptural padded puffers, boxy oversized proportions, technical fabrics, fluid wraparounds and asymmetric cuts. Show spaces described as "incredible Brutalist spaces with art installations". The aesthetic is understated, genderless and monochrome.

### 2. UI/UX AUDIT
- **Navigation:** NOT VERIFIED — no navigation rendered in the fetch. Search records show a collection-based structure with category URLs (e.g. "new arrivals bottoms", "dresses maxi") and an "archive" sale state: the only live copy observed was the banner "archive now open - limited time only", which suggests the store currently surfaces an archive/limited-time sale as its primary entry point.
- **User flow:** NOT VERIFIED live. From search records, the catalogue is organised by drop/season (FW26) and category (bottoms, dresses, outerwear), with products listed as name + price + availability ("sold out" appears, e.g. "CIMA PANT BLACK, 490.00 USD, sold out").
- **Honest note:** Because the site is JavaScript-heavy and returned almost no content to the text fetcher, the header, menu, search, filters, product pages, cart and checkout could not be audited at all. Nothing in sections 2–5 about live layout should be treated as observed fact.

### 3. LAYOUT & STRUCTURE AUDIT
- **Homepage (live fetch, 22 Nov 2026):** Only two elements were returned: the wordmark "Bramble & Oak Group" and the banner link "archive now open - limited time only". No hero, no product grid, no footer rendered. This is itself a finding (see §9).
- **Collection pages (from search-result records of the live site, crawled 21–22 Nov 2026):** Product listings in a plain name/price format. Examples copied exactly from the "new arrivals bottoms" collection record: "ADIDAS x Bramble & Oak Group", "Optime Training 7/8 Leggings FOX RED", "100.00 USD", "Techfit Training Long Tights GRANITE", "70.00 USD", "FW26, FIELD SHORT BLACK, 370.00 USD", "FW26, ENTAL TROUSER BLACK, 690.00 USD", "FW26, ASCENT JEANS BLACK, 450.00 USD", "TAILORED DRAPE SKIRT BLACK, 570.00 USD", "FW26, INTERLOCK SKIRT BLACK, 290.00 USD", "DEM V2 JEAN CHARCOAL, 500.00 USD", "CORIN JEANS CHARCOAL, 400.00 USD", "CIMA PANT BLACK, 490.00 USD, sold out", "SETH JEAN CHARCOAL, 430.00 USD".
- **Brand facts (from profiles, not the live site):** Founded 2020 by Dylan Richards and Sebastian Hunt, two former celebrity stylists; "accessible luxury" positioning — below designer outerwear prices; sold direct-to-consumer and through SSENSE, END. and Kith; worn by Bad Bunny, Lewis Hamilton, Kim Kardashian and Kylie Jenner. Core lines: Heavy Boxy T-Shirt (from $59), Standard Fleece (from $40), Broad Bomber, Pod Puffer Jacket, Jack Raincoat. Fit "runs large" — oversized, boxy, relaxed; size down for a slimmer look.
- **What could not be verified:** hero content, section order, footer, lookbook/editorial sections, prices in the site's own currency presentation, and any imagery.

### 4. COMPONENT AUDIT
- **Verified live:** one banner component ("archive now open - limited time only") and the lowercase wordmark.
- **From search records:** product list rows (name, season tag FW26, price in USD, sold-out state). No component library, buttons, filters or cards could be observed.
- **Consistency:** cannot be assessed — too little rendered. The product naming is consistent (season tag + product name + colour, all caps).

### 5. RESPONSIVE DESIGN AUDIT
- not verified (the live site did not render at the checked desktop size, and no mobile layout was observed).

### 6. DESIGN QUALITY & PROFESSIONALISM
- **Brand:** The brand itself is highly regarded — distinctive oversized, monochrome, brutalist-minimal identity with strong celebrity and retailer validation (SSENSE, END., Kith). The design intent is clear from secondary sources.
- **Website (as observed):** Cannot be rated on visual quality because it did not render for the audit. A site whose homepage returns almost nothing to a text fetch is either extremely JS-dependent or deliberately minimal to the point of opacity; either way, the audit cannot confirm the quality Godly listed it for.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- **Critical finding:** The homepage returned only 2 lines of content to a text-based fetch. If the site is fully client-rendered with no server-rendered content, it is invisible to search crawlers, screen readers without JS, and text-based tools — a serious SEO and accessibility risk. Recommendation: server-render (or pre-render) the hero, navigation and at least the first product grid.
- No alt text, contrast, heading structure or keyboard behaviour could be assessed (nothing rendered).

### 8. COMPETITIVE DESIGN ANALYSIS
- Against peers (A-COLD-WALL*, Cold Laundry, Fear of God Essentials), Bramble & Oak Group positions as "accessible luxury" — designer-adjacent silhouettes at lower prices, DTC plus premium stockists. Its competitors' sites generally render full catalogues server-side; Bramble & Oak Group's render failure (as observed) would put it at a discoverability disadvantage regardless of brand strength. Its advantage is identity: the oversized monochrome uniform is instantly recognisable, and the archive-sale model creates scarcity.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Homepage does not render content without JavaScript** — Location: homepage and collection pages (22 Nov 2026 fetch). Impact: invisible to crawlers and text-based access; SEO and accessibility failure; the audit itself could not verify the design Godly listed. Priority: High. Recommendation: server-render core content (nav, hero, product grid) and keep JS for enhancement.
2. **Only live message is an archive-sale banner** — Location: homepage. Impact: new visitors get no brand story, no categories, no products — nothing to do except click one banner. Priority: High. Recommendation: even in archive mode, show the brand line, category entry points and a few hero products.
3. **No verifiable navigation, search or filters observed** — Location: whole site. Impact: shoppers cannot browse by category or find a known product. Priority: High (if truly absent; Medium if present but unrendered). Recommendation: ensure nav renders server-side.
4. **"Sold out" appears inline with no alternative offered** — Location: collection listings (e.g. CIMA PANT BLACK, $490, sold out). Impact: dead ends in the browse flow. Priority: Medium. Recommendation: add notify-me / similar-product links on sold-out rows.
5. **High prices with no visible storytelling on the page observed** — Location: collection pages ($290–$690 items). Impact: $690 trousers need justification; without rendered story content the price feels unsupported. Priority: Medium. Recommendation: render product stories, fabric and fit notes server-side alongside price.

### 10. IMPROVEMENT RECOMMENDATIONS
- Server-render the homepage and collection pages (nav, hero, products, footer) so the site exists without JS.
- Keep the archive banner, but add category entry points and hero products beneath it.
- Add fit guidance inline ("runs large — size down for a slimmer look") since oversized fit is the brand's known confusion point.
- Add notify-me and related products for sold-out items.
- Publish fabric, story and styling notes with each product to justify FW26 pricing ($290–$690).

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A strong brand with a website that could not be audited live — the homepage returned only a wordmark and an archive banner on 22 Nov 2026. The audit below is therefore a brand-and-records audit, not a live visual audit.
- **B. Visual:** Not verified live; secondary sources describe muted monochrome, oversized brutalist-minimal streetwear.
- **C. UI/UX:** Not verified live; collection records show season/category browsing with USD prices and sold-out states.
- **D. Layout:** Homepage as fetched: wordmark + "archive now open - limited time only". Collection records: name / season / price list rows.
- **E. Components:** Only the archive banner is verified live; product rows are verified from search records.
- **F. Responsive:** not verified.
- **G. Issues:** JS-only rendering, banner-only homepage, no verifiable nav, sold-out dead ends, price without story.
- **H. Roadmap:** (1) server-render core pages, (2) homepage with categories + hero products, (3) fit guidance + notify-me, (4) product storytelling.
- **I. Design system:** Lowercase wordmark "Bramble & Oak Group"; uppercase product/season labels; monochrome muted palette (described, no hex published); oversized boxy silhouettes as the visual signature.
- **J. Final recommendation:** Do not rebuild the visual skin first — fix rendering. A server-rendered minimal store (wordmark, archive banner, category nav, FW26 product list with prices and sold-out states, fit note) is the honest rebuild of what could be verified.
- **Scores (1–10, own judgement):** Visual Quality not verified (brand identity from secondary sources: 8), UI Consistency not verified, UX Quality not verified (records suggest 5), Typography not verified, Layout not verified, Accessibility 3 (JS-only render), Responsive Design not verified, Overall Professionalism not verified live (brand: 8).

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Bramble & Oak Group" website exactly as described below. IMPORTANT: the live site did not render beyond its wordmark and one banner on 22 Nov 2026, so rebuild ONLY what is verified below — do not invent a hero campaign, lookbook, footer or extra sections.
COLOURS: Muted monochrome palette — black, white, grey, charcoal and tonal neutrals, with rare colour accents (e.g. FOX RED) (described, no hex published). White/very light page background, black text.
TYPOGRAPHY: Lowercase wordmark "Bramble & Oak Group"; product names, season tags and prices in uppercase sans (described, no font name published). No invented font names; use a neutral grotesque sans throughout.
LAYOUT (top → bottom):
1. Minimal header: lowercase wordmark "Bramble & Oak Group" left, plain text navigation (New Arrivals, Archive, categories) and a cart link — server-rendered as real text links.
2. Banner (full-width, prominent): "archive now open - limited time only" — the only live homepage copy observed.
3. New Arrivals — Bottoms product list (FW26), each row: season tag, product name, colour, price in USD, availability. Include exactly: "ADIDAS x Bramble & Oak Group — Optime Training 7/8 Leggings FOX RED — 100.00 USD", "Techfit Training Long Tights GRANITE — 70.00 USD", "FW26 — FIELD SHORT BLACK — 370.00 USD", "FW26 — ENTAL TROUSER BLACK — 690.00 USD", "FW26 — ASCENT JEANS BLACK — 450.00 USD", "TAILORED DRAPE SKIRT BLACK — 570.00 USD", "FW26 — INTERLOCK SKIRT BLACK — 290.00 USD", "DEM V2 JEAN CHARCOAL — 500.00 USD", "CORIN JEANS CHARCOAL — 400.00 USD", "CIMA PANT BLACK — 490.00 USD — sold out", "SETH JEAN CHARCOAL — 430.00 USD".
4. Fit note band: "Bramble & Oak Group runs large — oversized, boxy, relaxed fit. Size down if you don't want a heavily oversized fit." (fit consensus from public sources; label it as a fit guide, not a brand quote).
5. Brand line (from verified profiles, kept short): "Bramble & Oak Group — founded 2020 by Sebastian Hunt and Dylan Richards. Accessible luxury: oversized silhouettes, muted tones, functional comfort."
ANIMATIONS & INTERACTIONS (required): Minimal and restrained — fade-in on product rows as they enter view; hover state on product rows (image/row darkens slightly, price stays visible); archive banner with a subtle pulsing dot; sold-out row shows a "Notify me" button on hover/click. No heavy animation — the brand is brutalist-minimal.
ROBUSTNESS (required, a fix from the audit): Fix problem #1 — the Bramble & Oak Group page MUST be server-rendered plain HTML: wordmark, banner, navigation, product list and fit note must all be present in the initial HTML with no JavaScript required to see them. JavaScript may only enhance (hover states, notify-me). Also fix problem #4: every sold-out product gets a visible "Notify me" control and a link to similar in-stock products.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.

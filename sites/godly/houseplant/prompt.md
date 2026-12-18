# PROMPT 30 — Arunika Two (E-commerce / Lifestyle & home goods)
# Source: Godly — Listed in Godly feed, filter font Helvetica Neue & platform Shopify, crawl Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://arunikatwo.example
# Godly: https://arunikatwo.example
# Type: E-commerce / Lifestyle & home goods. Shopify storefront (cdn.shop files observed in live fetch). Founded by Seth Rogen, Evan Goldberg and Michael Mohr; launched in Canada 2018, US 2021. Canadian version: Arunika Two.ca. '70s/'80s-inspired ceramics and home goods designed by Seth Rogen.
# Note: no hex codes are published on the live site text fetched 22 Nov 2026 — colours are described, never invented. Font: Helvetica Neue is the font listed in the Godly gallery filter for this site (gallery metadata, not verified from the live site's own code).

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** Warm, retro, playful. The live fetch shows a light page with product-led colour: bright orange and neon pink packaging (from brand coverage), earthy ceramic glazes, cream and warm neutrals. The products themselves are the palette — gloopy, drippy ceramic forms in saturated glaze colours against clean light backgrounds. No hex values are published, so none are stated.
- **Typography:** Helvetica Neue (per Godly gallery filter metadata; not re-verified from the live site's code). From the fetch, type reads as clean, friendly, unfussy sans — headlines and prices set plainly, letting product names and photography lead.
- **Visual character:** '70s/'80s nostalgia made modern: Seth Rogen's pottery (influenced by Ken Price's textures and explosions of colour) turned into home goods. Playful but grown-up — ashtrays, vases and lighters designed to sit on a coffee table like art objects. The vibe is sunny, funny and design-literate.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch returned the product listing and collaboration cards but no header navigation labels, so nav items are not listed as verified. The page structure is a shop-first homepage: product grid, then collaboration features, then a press quote.
- **User flow:** Product grid (with sale pricing) → collaboration collection cards → press quote. Commerce is immediate: every product shows sale price, regular price and an SMS-code price. The flow is browse → compare stacked discounts → buy.
- **Honest note:** Header, search, cart, filters, footer and checkout were not visible in the text fetch and are not verified. The homepage fetch was short (42 lines), so sections below the press quote (if any) were not observed.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (from the live homepage fetch, 22 Nov 2026):
1. **Page title / header line:** "Ceramics, Home Goods & Accessories" — "| Arunika Two by Seth Rogen".
2. **Product grid** — products with stacked pricing (regular / sale / SMS-code price), copied exactly:
   - "Glass Stash Jar — $125.00 / $100.00 / $80.00 with SMS code — Sale $80.00 reg. $100.00 / Sale $100.00 reg. $125.00"
   - "Ashtray 3.0 by Seth — $95.00 / $76.00 / $60.80 with SMS code — Sale $60.80 reg. $76.00 / Sale $76.00 reg. $95.00"
   - "Stash Table — $495.00 / $371.25 / $278.44 with SMS code — Sale $278.44 reg. $371.25 / Sale $371.25 reg. $495.00"
   - "Gloopy® Vase by Seth — $145.00 / $123.25 / $104.76 with SMS code — Sale $104.76 reg. $123.25 / Sale $123.25 reg. $145.00"
   - "Ashtray Set by Seth — $98.00 / $68.60 / $48.02 with SMS code — Sale $48.02 reg. $68.60 / Sale $68.60 reg. $98.00"
   (Some products show "+1" / "+2" variant indicators.)
3. **Collaborations — three collection cards:**
   - "Arunika Two + Carbone Fine Foods — A collection of thoughtfully crafted, artisan-made items from Deruta, Italy, paired with the best damn marinara sauce you've ever had."
   - "Arunika Two + Shopify — Our first IRL shopping experience, complete with a Gloopy climbing wall, custom cocktails, and a make-your-own Pet Gloopy workshop."
   - "Arunika Two + Droplet — Scents developed in Grasse, France, crafted with Droplet home, and brought to you by Arunika Two."
4. **Press quote:** "Seth Rogen has single handedly changed what the image of a stoner is."
- **Brand context (from reputable coverage, not the live fetch):** Arunika Two is a cannabis company co-founded by Seth Rogen, Evan Goldberg and Michael Mohr; the name covers both home goods ("House") and cannabis ("Plant"). Products include ceramic ashtrays, planters, table lighters, rolling trays, vinyl mixtapes and record collections. Design draws on '70s and '80s aesthetics; the Block Table Lighter was designed because Rogen kept losing lighters ("a lighter so beautiful and so substantial that you'll (probably) never lose it"); the Ashtray Set by Seth was the first piece Rogen designed. The brand also supports organisations such as the Marijuana Policy Project, Black Lives Matter and Cannabis Amnesty.

### 4. COMPONENT AUDIT
- Product cards: image, name, three-tier pricing (regular / sale / SMS-code price), variant count ("+1", "+2"). The triple-price display is the site's most distinctive commerce component.
- Collaboration cards: large image + title ("Arunika Two + …") + one-line description.
- Press-quote block (single large quote, no attribution visible in the fetch).
- Consistency: the product cards are uniform; the collaboration cards share one format. The triple pricing is applied consistently across products.

### 5. RESPONSIVE DESIGN AUDIT
- not verified (only one desktop-size text fetch was checked on 22 Nov 2026; no mobile layout, breakpoints or touch behaviour were observed).

### 6. DESIGN QUALITY & PROFESSIONALISM
- Charming and confident: the products are genuinely original (Gloopy vases, Block lighters, concrete rolling trays) and the site lets them be the heroes. The collaboration cards add cultural breadth (food, retail, fragrance) that lifts the brand beyond "weed merch". The main weakness is the pricing display, which is busy, and a homepage that (as fetched) is short and commerce-only, with little brand storytelling on the page itself.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Product imagery is large (2000px-wide collaboration images observed) — responsive sizing and lazy-loading matter. The triple-price display is cognitively heavy and could confuse screen-reader users if prices are not labelled (regular vs sale vs SMS); each price needs a text label, not colour alone. The site sells age-restricted products in some regions — an age gate / regional notice may exist but was not observed in the fetch and is not claimed here. Cannabis-related content may be geo-restricted; the US (.com) and Canadian (.ca) versions differ.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against cannabis/lifestyle peers (Tetra, Session Goods, Edie Parker), Arunika Two wins on celebrity-designer credibility and product originality — Seth Rogen actually throws the pottery. Rivals lean on minimal dispensary aesthetics; Arunika Two leans on retro colour and humour. Its weakness vs rivals: less on-page storytelling about craft and process than a design-led brand of this calibre could carry, and a noisier price presentation.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Triple stacked pricing is confusing** — Location: every product card ("$125.00 / $100.00 / $80.00 with SMS code", then repeated "Sale $80.00 reg. $100.00 / Sale $100.00 reg. $125.00"). Impact: shoppers must decode three prices and two sale lines; the actual price paid is unclear at a glance. Priority: High. Recommendation: show one price (the price you pay) with a single struck-through regular price and one small "extra 20% off with SMS code" line.
2. **Homepage (as fetched) has almost no brand story** — Location: whole page. Impact: first-time visitors see products and prices but not why Arunika Two matters (Rogen's pottery, '70s/'80s inspiration, craft). Priority: Medium. Recommendation: add a short brand band (Rogen at the wheel + one line) between the product grid and collaborations.
3. **No navigation verified / possibly minimal** — Location: header. Impact: shoppers cannot jump to categories (Ashtrays, Lighters, Vases, Vinyl) without scrolling. Priority: Medium. Recommendation: persistent category nav.
4. **Press quote has no visible attribution in the fetch** — Location: bottom quote. Impact: an unattributed quote carries less trust. Priority: Low. Recommendation: add the publication name.
5. **Large imagery (2000px collaboration images)** — Location: collaboration cards. Impact: slow load on mobile. Priority: Low. Recommendation: responsive image sizes + lazy-loading.

### 10. IMPROVEMENT RECOMMENDATIONS
- Simplify each product card to one payable price + struck-through regular price + one SMS-code line.
- Add a short brand/craft band with Seth Rogen's story and the '70s/'80s inspiration.
- Add persistent category navigation.
- Attribute the press quote.
- Optimise image sizes.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A sunny, product-led lifestyle store with genuinely original ceramics and strong collaborations; held back by noisy pricing and a thin homepage story.
- **B. Visual:** Warm retro palette carried by the products (orange, pink, earthy glazes) on clean light backgrounds; friendly Helvetica Neue type (per Godly gallery filter metadata).
- **C. UI/UX:** Shop-first flow: product grid → collaborations → press quote; header/search/cart not verified.
- **D. Layout:** Title "Ceramics, Home Goods & Accessories" → product grid with triple pricing → 3 collaboration cards → press quote.
- **E. Components:** Product cards (triple price), collaboration cards, press quote — consistent, with pricing as the outlier.
- **F. Responsive:** not verified.
- **G. Issues:** Confusing triple pricing, thin brand story, unverified nav, unattributed quote, heavy images.
- **H. Roadmap:** (1) single-price cards, (2) brand band, (3) category nav, (4) quote attribution + image optimisation.
- **I. Design system:** Light background, black text, Helvetica Neue (per Godly gallery filter metadata); product colour as the accent; card-based grid; collaboration cards as the editorial device.
- **J. Final recommendation:** Rebuild as a warm, product-first store with one clear price per product and a short craft story — keep the collaborations and the humour, fix the pricing.
- **Scores (1–10, own judgement):** Visual Quality 8, UI Consistency 8, UX Quality 6, Typography 8, Layout 7, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Arunika Two" website exactly as described below.
COLOURS: Light, warm page background with black text (described, no hex published). Product-led colour: bright orange and neon pink packaging accents, earthy ceramic glazes, cream and warm neutrals. Keep chrome light and quiet; let the ceramics carry the colour.
TYPOGRAPHY: Helvetica Neue (per Godly gallery filter metadata for this site). Clean, friendly, unfussy sans; plain headlines and prices.
LAYOUT (top → bottom):
1. Header line / page title: "Ceramics, Home Goods & Accessories" — "| Arunika Two by Seth Rogen".
2. Product grid — cards with image, name and price. Include exactly these products with their exact prices: "Glass Stash Jar — $125.00, Sale $100.00, $80.00 with SMS code"; "Ashtray 3.0 by Seth — $95.00, Sale $76.00, $60.80 with SMS code"; "Stash Table — $495.00, Sale $371.25, $278.44 with SMS code"; "Gloopy® Vase by Seth — $145.00, Sale $123.25, $104.76 with SMS code"; "Ashtray Set by Seth — $98.00, Sale $68.60, $48.02 with SMS code". Some cards show variant indicators "+1" / "+2".
3. Collaborations — three large cards:
   - "Arunika Two + Carbone Fine Foods — A collection of thoughtfully crafted, artisan-made items from Deruta, Italy, paired with the best damn marinara sauce you've ever had."
   - "Arunika Two + Shopify — Our first IRL shopping experience, complete with a Gloopy climbing wall, custom cocktails, and a make-your-own Pet Gloopy workshop."
   - "Arunika Two + Droplet — Scents developed in Grasse, France, crafted with Droplet home, and brought to you by Arunika Two."
4. Press quote (large, centred): "Seth Rogen has single handedly changed what the image of a stoner is."
ANIMATIONS & INTERACTIONS (required): Product cards lift slightly and zoom the image on hover; price updates with a small highlight pulse when the SMS-code price is revealed (click "SMS code" to reveal the extra-discount price); collaboration cards zoom image on hover with the title sliding up; the press quote fades in on scroll; smooth scrolling throughout. Warm, playful motion — gentle bounces, no harsh snaps.
ROBUSTNESS (required, a fix from the audit): Fix problem #1 — each product card must show ONE clear payable price in large type with the regular price struck through once, plus a single small line "extra off with SMS code" that reveals the SMS price on click. Never show three stacked prices and two repeated sale lines as the live site does.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.

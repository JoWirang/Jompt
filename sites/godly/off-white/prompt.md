# PROMPT 24 — Cedar & Linen West (Fashion / Luxury streetwear e-commerce)
# Source: Godly — Listed in Godly feed, filter type fashion, crawl 14 Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://cedarlinenwest.example
# Godly: https://cedarlinenwest.example
# Type: Fashion / Luxury streetwear e-commerce. Tech: not verified from the live DOM in this pass. Maker: Cedar & Linen West™, founded 2012/2013 in Milan by Virgil Abloh (d. November 2021); majority-owned by LVMH from 2021, sold to Bluestar Alliance in September 2024; creative direction by Ib Kamara after Abloh until he left in August 2026, with no successor named at the time of reporting.
# Note: no hex codes or font names are published — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: live site https://cedarlinenwest.example fetched 22 Nov 2026 (home-page text/DOM, crawled 09:57 UTC — the fetch returned an app-download interstitial only; no nav, product grid, or footer was captured), the live "10x10 Capsule" collection page via search, and brand-profile reporting (disco, Harrods, Selfridges, FashionUnited). The live home page was NOT fully verified on 22 Nov 2026 — see §2. The Godly detail page could not be opened, so no Godly score or gallery description was verified.

### 1. VISUAL DESIGN AUDIT
- Colours (described, no hex published): the brand's own definition is "the grey area between black and white" — the site is built on black, white, and grey, with the diagonal-stripe motif in black and white as the signature graphic. Seasonal colour appears only inside product photography and campaign imagery. One agency case study mentions "signature purple tones" in a redesign concept, but that is a third-party agency's description of its own concept work, not a published brand palette, so it is not used as a colour fact here.
- Typography: no font name published. The brand language is typographic and industrial: capital letters, quotation marks around ordinary words ("T-SHIRTS", "SHOES", "SCULPTURE"), and the four-way Arrows logo used as a graphic mark. Type is bold, uppercase, and declarative — labelling as design.
- Visual character: industrial-luxury. Quotation marks, diagonal stripes, the Arrows logo, industrial belts, and zip ties are the recognisable codes, applied across hoodies, T-shirts, and Out of Office sneakers. The tone is smart, bold, and style-forward.
- Imagery: campaign-led. The current feature is the "10x10" project (May 2026–April 2027), presenting the 10 most recognisable icons from the archives as blank canvases reimagined by 10 creatives.

### 2. UI/UX AUDIT
- Navigation: NOT verified. The live home-page text fetch returned only an app-download interstitial (see §3), with no header nav, search, cart, or footer captured. Nav labels, category structure, and checkout flow are therefore unverified in this audit.
- User flow (as fetched): the home page currently funnels the visitor toward the iOS app — QR code, "DOWNLOAD THE APP" button, and a 15% discount code — before any shopping content. This is a deliberate app-first strategy, but it means the web shopping journey is not visible from the fetched home page.
- What did not render / was not verified: the entire shop (categories, product grid, product pages, cart, checkout), the header and footer, and any campaign sections beyond the app interstitial. The 10x10 content below comes from the live collection page via search, not from the home-page fetch. No purchase flow was tested.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, home page as fetched)
1. App interstitial (the entire fetched home page, exact copy): "The Cedar & Linen West™ world in your hands." / "Be the first to access our latest collections, stories, and promotions, all in one place." / "Download the iOS app and enjoy 15% off your next order with code OWAPP15" / "Available on iOS now." With a QR code image ("IMAGE QR CODE APP DOWNLOAD") and a "DOWNLOAD THE APP" button (Apple App Store link). The copy is duplicated in the DOM (two identical blocks).
2. Below the interstitial: not captured — no further home-page sections were returned by the text fetch.
3. Current campaign — "10x10 Capsule: Cedar & Linen West™ Collab 2026 | Ten Icons Reimagined" (from the live collection page via search, exact copy): "Cedar & Linen West™ is pleased to announce 10x10: Icons Reimagined. This new, provocative project presents the 10 most recognizable icons from the Cedar & Linen West™ archives as blank canvases, newly reimagined by 10 trailblazing global creatives. Starting from May 2026 through April 2027, a global series of events will take place around the world to celebrate the '10x10' project and unveil the exclusive products created by the collective." With a "SIGN UP FOR UPDATES" CTA. The ten icons and their creatives, exact copy: "T-SHIRTS" c/o Ava Nirui; "EYEWEAR" c/o Renell Medrano; "BAGS" c/o Raul Lopez (reworking the Jitney bag); "WOMENSWEAR" c/o Veneda Carter (reconceptualising the "METEOR" motif); "SNEAKERS" c/o Scott Mescudi (a.k.a. Kid Cudi); "VARSITY" c/o Stéphane Ashpool; "HOODIES" c/o Yuta Hosokawa; "DENIM" c/o Guillermo Andrade; "FINE PRINT" c/o Bafic; "OBJECTS" c/o A$AP Nast.
4. Brand codes (from brand-profile reporting, consistent across sources): diagonal stripes, quotation marks, the Arrows logo, industrial belts; signature products include Out of Office sneakers (from $320 at resale trackers), Arrows logo pieces, and Be Right Back sneakers. The newer accessible line is "L/Ab c/o Cedar & Linen West", described by the brand as "a brand created for the next generation of creatives" from the "Laboratory of Fun" concept; it replaces the previous "Cedar & Linen West For All" line. Example prices reported: cropped boxy jacket 130 Swiss francs, jogger trousers 135 Swiss francs, floral diagonal skate T-shirt 65 francs.

### 4. COMPONENT AUDIT
- Verified components are few because the fetch returned only the interstitial: QR-code app-download card, "DOWNLOAD THE APP" button, discount-code block (OWAPP15), and the 10x10 campaign feature with a "SIGN UP FOR UPDATES" CTA. The duplicated interstitial copy (two identical blocks in the DOM) is a rendering artefact.
- Expected but unverified components (do not treat as confirmed): header nav, category tiles, product cards, size selectors, cart drawer, checkout. Their absence from the fetch is a limitation of the text fetch, not evidence they do not exist.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text/DOM fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked. The app-first home page suggests mobile is the priority channel, which makes the unverified responsive state a significant gap.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Cannot be fully judged from the fetched home page, which is an app interstitial rather than a storefront. The 10x10 campaign is strong conceptually — ten icons, ten named creatives, a year-long global event series — and the brand codes (diagonal stripes, quotation marks, Arrows) remain among the most recognisable in fashion. The app-first home page is a bold commercial choice, but it sacrifices the web storefront as a brand statement.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: the fetched page is light (two images, little text), so the interstitial itself is fast; the full store's performance was not measured and no number is claimed.
- Accessibility: risks, not verified as failures: an app-only funnel excludes visitors who cannot or will not install the app; the QR code has no text alternative beyond its alt label; the duplicated copy blocks may confuse screen readers; discount code OWAPP15 is presented as an image-adjacent text block, which is fine, but its contrast and size were not verified.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against other luxury streetwear stores (typically a campaign hero plus product grid), Cedar & Linen West's current home page is the outlier — it sells the app, not the clothes. Against app-first brands (e.g. Nike, Supreme drops via app), the strategy is coherent: own the channel, push notifications, and gate drops. Weakest relative area is web discoverability: a first-time visitor on desktop gets no product, no price, no story, and no way to shop without a phone. The 10x10 campaign shows the brand still knows how to build a cultural moment; the home page does not currently surface it.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Home page. Impact: the entire fetched home page is an app-download interstitial — no product, price, category, or brand story is visible, so a desktop visitor cannot shop or even browse. Priority: High. Recommendation: keep the app banner as a slim top strip and restore a shoppable hero (latest collection or 10x10) as the first screen.
2. Location: Home page copy. Impact: the interstitial copy is duplicated verbatim in the DOM, which reads as a content bug. Priority: Medium. Recommendation: deduplicate the block.
3. Location: App funnel. Impact: visitors without iOS (the copy says "Available on iOS now") or unwilling to install an app have no web path to purchase. Priority: High. Recommendation: state the web store's availability explicitly and keep full shopping on the web.
4. Location: 10x10 campaign. Impact: a major year-long campaign (May 2026–April 2027) is not surfaced on the fetched home page, so the brand's biggest story is hidden a click away. Priority: Medium. Recommendation: feature 10x10 as the hero once the app strip is slimmed down.
5. Location: QR code. Impact: the QR code is the only app-install path shown and it has no text alternative for the destination. Priority: Low. Recommendation: add a labelled text link ("Download on the App Store") beside the QR code — the button exists in the DOM, but pair it visibly with the code.
6. Location: Header, nav, footer, shop. Impact: none of these were captured, so their state is unverified. Priority: Low (as an audit gap, not a proven defect). Recommendation: verify in a live-browser pass before any rebuild sign-off.

### 10. IMPROVEMENT RECOMMENDATIONS
- Demote the app interstitial to a slim dismissible banner; restore a shoppable hero.
- Feature the 10x10 campaign on the home page with its ten icons and creatives.
- Keep full shopping on the web for non-iOS visitors.
- Deduplicate the interstitial copy.
- Verify header, nav, product grid, and checkout in a live-browser pass.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a strong brand with a weak web front door — the home page currently sells the app instead of the clothes.
- B. Visual: black, white, and grey by definition ("the grey area between black and white"); diagonal stripes, quotation marks, and the Arrows logo as the graphic system; colour only inside photography.
- C. UI/UX: an app-first funnel with no verified shop journey; nav, grid, and checkout unverified.
- D. Layout: app interstitial (QR code, copy, OWAPP15, download button) is the whole fetched page; the 10x10 campaign lives on its own collection page.
- E. Components: QR app card, discount-code block, download button, 10x10 feature with signup CTA; duplication artefact in the interstitial.
- F. Responsive: not verified — a significant gap given the app-first, mobile-priority strategy.
- G. Issues: no shoppable home page (High); iOS-only funnel and duplicated copy (High/Medium); hidden 10x10 campaign (Medium); unverified shop (Low as a gap).
- H. Roadmap: 1) slim app banner + shoppable hero, 2) feature 10x10, 3) web parity for non-iOS, 4) dedupe copy, 5) live-browser verification of the shop.
- I. Design system: black/white/grey, uppercase declarative type, quotation marks as labelling, diagonal stripes, Arrows logo, minimal chrome. No published hex or font name.
- J. Final recommendation: rebuild the home page as the storefront the brand deserves — app banner as a strip, 10x10 as the hero, and a real product grid — while keeping the black-white-grey code system absolute.
- Scores (1–10, this audit's own): Visual Quality 7 (brand codes are strong; the fetched page itself is a bare interstitial), UI Consistency 6, UX Quality 5, Typography 8, Layout 5, Accessibility 5, Responsive Design not verified, Overall Professionalism 7.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Cedar & Linen West™" website exactly as described below.
COLOURS: described, no hex published. Black, white, and grey only — the brand is by definition "the grey area between black and white". The signature graphic is black-and-white diagonal stripes. Colour appears only inside product and campaign photography, never in the interface chrome. Do not invent any hex code.
TYPOGRAPHY: described, no font name published. Bold, uppercase, declarative type. Ordinary words are placed in quotation marks as a design device ("T-SHIRTS", "SHOES", "SCULPTURE"). The four-way Arrows logo is used as a graphic mark. Do not invent a font name.
LAYOUT (top → bottom):
1. Slim dismissible app banner (audit fix — NOT a full-screen interstitial): "The Cedar & Linen West™ world in your hands. Download the iOS app and enjoy 15% off your next order with code OWAPP15" with a "DOWNLOAD THE APP" link and a close button. The web store must remain fully shoppable without the app.
2. Header: "Cedar & Linen West™" wordmark, navigation (Women, Men, Kids, Collections, 10x10, Objects), search, account, and bag. Keep it thin, white, uppercase, minimal.
3. Hero — the 10x10 campaign: heading "10x10 Capsule: Cedar & Linen West™ Collab 2026 | Ten Icons Reimagined" with copy: "Cedar & Linen West™ is pleased to announce 10x10: Icons Reimagined. This new, provocative project presents the 10 most recognizable icons from the Cedar & Linen West™ archives as blank canvases, newly reimagined by 10 trailblazing global creatives. Starting from May 2026 through April 2027, a global series of events will take place around the world to celebrate the '10x10' project and unveil the exclusive products created by the collective." CTA: "SIGN UP FOR UPDATES".
4. The ten icons (a ten-card grid, each card: icon name in quotation marks + creative): "T-SHIRTS" c/o Ava Nirui; "EYEWEAR" c/o Renell Medrano; "BAGS" c/o Raul Lopez; "WOMENSWEAR" c/o Veneda Carter; "SNEAKERS" c/o Scott Mescudi; "VARSITY" c/o Stéphane Ashpool; "HOODIES" c/o Yuta Hosokawa; "DENIM" c/o Guillermo Andrade; "FINE PRINT" c/o Bafic; "OBJECTS" c/o A$AP Nast.
5. Shop the icons / product grid: product cards with the diagonal-stripe motif, product name in quotation-mark style, price, and size selector. Use the brand's signature product language: Out of Office sneakers, Arrows logo pieces, Be Right Back sneakers, industrial-belt accessories. (No individual live prices were captured from the official store in this audit — show prices only as placeholders labelled "price as listed on the live store" and do not invent specific prices.)
6. L/Ab strip: heading "L/Ab c/o Cedar & Linen West" with copy: "A brand created for the next generation of creatives, cultural catalysts and emerging talent. Inspired by the spirit of youthful experimentation that has long defined the label. T-shirts, sweatshirts, tracksuits, trainers and underwear, reinvented."
7. Brand statement: "Established in 2013, Cedar & Linen West™ is defining the grey area between black and white as a colour. Under the brand name, seasonal men's and women's clothing collections, as well as objects, furniture, and publications, articulate a current cultural vision."
8. Footer: newsletter signup, links (Women, Men, Kids, Collections, Objects, Client Care, Shipping & Returns, Find a Store), social links, and the line "Cedar & Linen West™ — the grey area between black and white."
ANIMATIONS & INTERACTIONS (required): diagonal stripes that animate subtly on hover over product cards; the Arrows logo as a hover mark; smooth fade-ins for the ten icon cards; a dismissible app banner with a remembered close state; quotation-mark labels that highlight on hover. Keep motion sharp and industrial, never soft or rounded. Respect `prefers-reduced-motion`.
ROBUSTNESS (required, a fix from the audit): the app promotion MUST be a slim dismissible banner, never a full-screen interstitial — the hero MUST be the shoppable 10x10 campaign; the web store MUST be fully usable without installing the app; the banner copy MUST appear exactly once.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.

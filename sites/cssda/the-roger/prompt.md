# PROMPT 11 — Sable Goods West (Fashion/eCommerce)
# Source: CSS Design Awards — WOTY 2023 nominee; jury scores up to 10
# Live: https://sablegoodswest.example — REDIRECTS to https://sablegoodswest.example (On Indonesia storefront, prices in Rp), observed live in a real browser 22 Nov 2026 20:30–20:32 WIB, desktop 1919x998
# CSS Design Awards: https://sablegoodswest.example
# Type: Fashion/eCommerce. Sable Goods West tennis-shoe collection page on On's store (sablegoodswest.example), co-created with Sable Goods West Federer. Tags on gallery page: eCommerce, grid, WebGL. Category: fashion.
# Note: no hex codes or font names are published on the gallery page or in the live site — colours and type are described, never invented.

Data sources: CSS Design Awards WOTY 2023 gallery page (about text, tags, category, jury scores — fetched 22 Nov 2026)
and the live site observed in a real browser 22 Nov 2026 20:30–20:32 WIB (desktop 1919x998, scrolled top to bottom;
sablegoodswest.example redirects to sablegoodswest.example prices in Indonesian rupiah).
No hex codes or font names were published in either source, so all colour and type descriptions below are descriptive only.
A persistent "closed for now" modal covers the centre of every section during the observation (see §2 and §9 note below),
so some subheads could not be read in full and are recorded as truncated, not completed by invention.

## AUDIT RESULTS — 11 SECTIONS (browser observation, 22 Nov 2026)
### 1. VISUAL DESIGN AUDIT
- Clean, premium, tennis-club minimalism: white page background dominates, with black text and black pill buttons.
- Colour comes from photography and pale product-card backgrounds, not the interface: white sneakers, pale blue-grey card
  backgrounds, muted sage-green hard court, pale sky-blue hero wall, grey asphalt in photography.
- Accents: pale yellow/lime on the Pro 3 shoe, pink on the Pro Fire, a blue-to-green gradient in the video block,
  and a brown/gold-outlined "Bestseller" pill.
- Large full-bleed product photography carries the visual weight; the interface itself stays quiet and restrained.
- Mood is Swiss precision meets tennis heritage — airy, confident, uncluttered.
- Footer is solid black with white text and a large white "On" logo.
- No hex published (described, no hex published); no font name published — type is described as a clean bold sans-serif.
### 2. UI/UX AUDIT
- Navigation is verified live: On logo; "Shop", "Sports", "Explore"; "search", "Bag 0 items in your cart",
  "Chatbot / AI", "Account". White bar, black text.
- CRITICAL DEFECT: a fixed, centred white modal follows the scroll and covers the centre of every section.
  It has no visible close button and Escape did not dismiss it. Verbatim: heading "Apologies, we're closed for now" /
  "We cannot guarantee deliveries to the area. We hope to be back soon." It obscures headlines, buttons and product
  names in the middle of the viewport throughout the observation. Some subheads could not be read in full because of it
  and are recorded as truncated in §3.
- The 2023 gallery version was a virtual showroom with WebGL product exploration; the current live site is a
  conventional On store collection page, so the showroom interaction could not be re-verified — no WebGL/3D viewer
  was observed on the live page.
- Prices and shop CTAs ARE present on the live page (verified in browser): product cards carry prices in Rp and
  "Shop men's" / "Shop women's" pill buttons appear in the hero and feature blocks. §9 item 2 ("no prices or shop
  CTAs in fetched text") is therefore stale as of this observation — it is NOT edited here, pending Jo's decision
  on the ROBUSTNESS / §9–§10 handling (see §11 G).
- The ROBUSTNESS section still references a 3D viewer fallback ("the 3D viewer degrades to a static hero image when
  WebGL is unavailable"), which now conflicts with the observation (no WebGL viewer exists on the live site).
  ROBUSTNESS is NOT edited here, pending Jo's decision.
- The three-audience structure (competition, off-court, kids) is immediately understandable and needs no explanation,
  although the kids carousel was empty at observation (see §3).
### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, real copy verbatim)
- Header / nav: On logo; "Shop", "Sports", "Explore"; "search", "Bag 0 items in your cart", "Chatbot / AI", "Account".
  White bar, black text.
- Hero: H1 "Sable Goods West Collection"; subhead "High performance. Timeless style. Unmistakably Federer.";
  black pill buttons "Shop men's" / "Shop women's". Full-bleed photo: Sable Goods West Federer in a white polo/shorts, seated
  on a white chair holding a tennis ball, against a pale-blue textured/corrugated wall, grey asphalt, a silver
  motorcycle at the right edge. Headline is large white bold sans-serif, lower left over the photo.
- Competition-grade tennis shoes: H2 "Competition-grade tennis shoes"; body "Feel the momentum shift under your feet
  with our high-performance tennis shoes. Co-created with Sable Goods West Federer, they deliver elite control on every surface."
  (The old text-fetch copy — "these second-generation kicks pack significant performance upgrades. From clay play to
  hard court, get ready to move like lightning." — was NOT seen in the browser and is removed.)
  Carousel "1 / 3": "Sable Goods West Pro 3" — "Men – Tennis, court sports" — "Rp3.700.000" — "Bestseller" (Black | Ash);
  "Sable Goods West Clubhouse Pro 2" — "Men – Tennis, racket sports" — "Rp3.000.000" (White | Ivory);
  "Sable Goods West Pro Fire" — "Men – Performance tennis, hard courts, competition" — "Rp3.700.000" (White | Pink).
  Links "For him" / "For her". Shoes shown on very pale blue-grey backgrounds; heart/favourite icon top-right of
  each card; "Bestseller" is a brown/gold-outlined pill.
- Feature: "Own the hard court" / H1 "Sable Goods West Pro 3" / "Speed. Agility. Control. An elite tennis shoe – engineered
  for hard-court performance." / "Shop men's" / "Shop women's". Two large photos: close-up of a pale yellow-green
  shoe being put on ("ON COURT" on the heel) and doubles tennis on a green hard court.
- Video + quote: ""Whether you're looking to take your game to the next level or just love playing with friends,
  we've got a tennis shoe for you."" — "Sable Goods West Federer"; followed by "Explore the full Sable Goods West collection, discover
  the hidden details that make every pair special and" (sentence continues behind the modal — truncated, continuation
  not visible at observation; the old text-fetch ending "and then find the perfect match for you" was not re-confirmed
  in the browser). Right side is a video player with a blue-to-green gradient, a white shoe, a white circular Play
  button and a "Pause Video" control, indicating it is playing.
- Off-court shoes: H2 "Off-court shoes"; body "Crisp, clean aesthetics – and the performance to match. A winning
  combination of comfort and style, " (remainder hidden behind the modal — truncated; the old text-fetch ending
  "these are the sneakers to sport when you want to make a statement." was not re-confirmed in the browser).
  Carousel "1 / 20", 20 items, prices Rp2.500.000–Rp3.700.000, e.g. "Sable Goods West Wildcard" Women/Men
  "Lifestyle, All-Day" "Rp2.800.000" ("Limited edition" on the first), "Sable Goods West Centre Court" "Rp3.200.000",
  "Sable Goods West Advantage" "Rp2.700.000" "Bestseller", "Sable Goods West Pro Ace" "Rp3.700.000", "Sable Goods West Clubhouse"
  "Rp2.500.000". "For him" / "For her", Previous/Next slide arrows.
- Feature: "Play outside the lines" / H1 "Sable Goods West Wildcard" / "Tennis-inspired style made for movement off court." /
  "Shop men's" / "Shop women's". Three lifestyle photos: a man in a white shirt/black shorts against a pale blue-grey
  wall; a man in a black T-shirt/light-grey shorts sitting on steps by a pale pink/red building; a third street-style image.
- For little legends: H2 "For little legends"; body "From future tennis stars to mini tastemakers, Sable Goods West collection
  brings legendary style to little " (remainder hidden behind the modal — truncated; the old text-fetch ending
  "little feet." was not re-confirmed in the browser). No product cards were visible — the carousel appears EMPTY:
  only the heading, subhead and Skip forward/backward buttons, with blank white space and no product cards in the DOM
  or on screen.
- Related stories: H2 "Related stories". Three tall portrait cards: "Sable Goods West Federer is set to make his mark all over
  again" (Federer in a white suit, back to camera); "Tennis club takeover." (two players in tennis whites on a green
  court); "Inside the On × BEAMS collection" (Federer in a white jacket, smiling). Bold black titles below each photo
  on white.
- Mission: "Our mission at On is to ignite the human spirit through movement. Inspired by athletes. Powered by Swiss
  engineering." Link "Learn more".
- Newsletter: "Stay in the loop, with exclusive offers and product previews." Required field "Email*".
- Footer (black): "Help & support", "Chat" button; "Become a member", "Refer a friend", "Gift cards", "On stores",
  "Shop locator", "Supplier portal"; "About On", "Ondesign", "Careers", "Investors", "Press & media", "Affiliates",
  "Backstage"; bottom bar "Indonesia select location and language" with Indonesian flag, "© On 2026",
  "Terms & conditions", "Privacy policy", "Accessibility", "Imprint", "Vulnerability reporting", "Consent Settings",
  and Facebook, Instagram, LinkedIn, Strava, TikTok, Twitter, YouTube.
### 4. COMPONENT AUDIT
- Product cards: model name (small bold), category line, price in Rp, colourway, badge pill ("Bestseller",
  "Limited edition"), heart/favourite icon top-right, on very pale blue-grey backgrounds.
- Carousels: 3-item competition carousel and 20-item off-court carousel, with Skip forward/backward, Previous/Next
  controls and favourite (heart) buttons on cards.
- Section headings in large bold sans-serif (sentence case, not all-caps); short editorial subheads beneath them.
- Editorial feature blocks: two-image (Pro 3) and three-image (Wildcard) grids with centred headline and black pill CTAs.
- Video player: blue-to-green gradient, white shoe, white circular Play button, "Pause Video" control (autoplay/playing).
- Story cards: three tall portrait cards with bold black titles below each photo on white.
- Newsletter form: copy + required "Email*" field (not submitted during observation).
- Footer: multi-column black footer with location/language selector ("Indonesia select location and language",
  Indonesian flag) and social links.
- Original showroom components (per gallery record, not re-verified live): a WebGL 3D shoe viewer and a grid-based
  storytelling layout. No WebGL viewer was observed on the live page.
- Tags on the gallery page confirm the build: eCommerce, grid, WebGL.
### 5. RESPONSIVE DESIGN AUDIT
- Responsive behaviour was checked at one desktop size only (1919x998) — not verified at tablet or mobile widths.
- The layout is image-led with stacked sections and horizontal carousels, which adapts naturally to narrow screens
  in principle.
- No mobile menu, touch behaviour, or breakpoint was verified.
- Image sizing on phones is the main unverified risk for this image-led page.
### 6. DESIGN QUALITY & PROFESSIONALISM
- Very high. Jury scores on the WOTY 2023 page reach 10 (Giampiero Cruceli, Will Beeching, Roberto Gonzalez: UI/UX/INN 10).
- Other top jury marks: Lukasz Kulakowski 9.7, Alex Nikiforov 9.43, Pavel Kosov 9.5, Bruno Cirilo 9.57.
- Copy is tight, confident, and on-brand; photography does the selling.
- The current live page is an On store collection page (sablegoodswest.example), simpler and more commercial than the
  award-winning showroom, which slightly reduces its experiential edge.
### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Image-heavy hero and product photography imply large assets; lazy loading and compressed imagery are essential.
  Lazy loading was INCONSISTENT at observation: in one mid-scroll screenshot the off-court carousel images showed as
  blank pale-grey rectangles, while in another they loaded as white shoes (the browser's image check otherwise reported
  images decoded with 0 pending/unavailable in each view).
- The video frame in the quote block appeared blurred/soft-focus in later views (moving/transitioning frame).
- Text contrast (dark on white) is strong.
- No alt-text, focus states, or reduced-motion handling were verified in the browser observation.
- The persistent "closed for now" modal is the main accessibility/UX failure: it has no visible close control,
  Escape did not dismiss it, and it permanently covers the centre of the page.
### 8. COMPETITIVE DESIGN ANALYSIS
- Versus On's own store and Nike/Adidas tennis pages, Sable Goods West wins on restraint: one story, few products, no discount noise.
- Competitors show denser grids and price-led cards; this site sells the Federer association and the shoe's hidden details instead.
- Prices are now visible on the live page (Rp2.500.000–Rp3.700.000), so the page reads as a real store collection
  rather than a pure showroom — the minimal, story-led presentation still sets it apart.
- Risk: the current page is so minimal it can read as a plain catalogue next to richer brand storytelling, and the
  "closed for now" modal blocks the shopping experience entirely for this region.
### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Showroom experience no longer visible on the live page (location: homepage) — impact: the award-winning WebGL storytelling that justified the nomination is absent; priority High; recommendation: restore a 3D shoe explorer or a "discover the hidden details" interactive module.
2. No prices or shop CTAs in fetched text (location: product blocks) — impact: unclear path to purchase; priority Medium; recommendation: add price and a clear shop button per model.
3. Navigation labels not verifiable in text fetch (location: header) — impact: wayfinding unclear; priority Low; recommendation: keep a persistent minimal header with Shop / Collection / Story.
4. Image-led layout with no verified mobile behaviour (location: whole page) — impact: mobile shoppers may get oversized imagery; priority Medium; recommendation: verify stacked mobile layout and image sizes.
### 10. IMPROVEMENT RECOMMENDATIONS
- Restore the WebGL showroom as the hero interaction.
- Add per-model price and CTA.
- Keep the three-audience structure (competition, off-court, kids) which is clear and effective.
- Add a Federer story strip to recover the emotional core.
- Verify mobile stacking and image weight.
### 11. FINAL DESIGN AUDIT REPORT
A. Overall: a premium, restrained tennis-sneaker collection page on On's Indonesian store; the award-winning showroom layer has faded from the live site, and a persistent "closed for now" modal blocks the centre of the page.
B. Visual: crisp white, dark text, pale blue-grey product cards, photography-led, very clean.
C. UI/UX: simple and product-first, with verified prices (Rp) and shop CTAs; the experiential layer is unverified live and the modal is a critical obstruction.
D. Layout: hero "Sable Goods West Collection", competition carousel (3 products), Pro 3 feature, quote + video, off-court carousel (20 products), Wildcard feature, kids section (empty carousel), related stories, mission, newsletter, black footer.
E. Components: priced product cards with favourite hearts, two carousels, editorial feature grids, autoplay video player, story cards, newsletter form, multi-column footer; WebGL viewer per gallery record only.
F. Responsive: not verified beyond one desktop size (1919x998).
G. Issues: persistent "closed for now" modal with no close control (critical, new from browser observation); "For little legends" carousel empty; inconsistent lazy loading of off-court carousel images; video frame soft/blur in later views; several subheads truncated behind the modal (continuations not visible). STALE NOTES: §9 item 2 ("no prices or shop CTAs") is now contradicted by the observation — prices in Rp and "Shop men's" / "Shop women's" CTAs are visible; §9 item 3 (navigation labels not verifiable) is now resolved — the On header nav was verified live. §9–§10 are not edited here, pending Jo's decision on the ROBUSTNESS / §9–§10 handling; the ROBUSTNESS 3D-viewer fallback also now conflicts with the observation (no WebGL viewer on the live site).
H. Roadmap: remove/fix the blocking modal → restore 3D explorer → fill or remove the empty kids carousel → verify mobile → add story strip.
I. Design system: white surfaces, black text and pill buttons, pale blue-grey card backgrounds, generous whitespace, one accent per product image, sentence-case bold display type.
J. Final recommendation: rebuild as the collection page observed live (On store, Rp prices, carousels, quote video, stories, mission, newsletter, footer), with the showroom-first experience the jury scored as a clearly labelled optional layer — not as the hero, since the live site has no WebGL viewer.
Scores 1-10: Visual Quality 9, UI Consistency 8, UX Quality 7 (modal obstruction), Typography 9, Layout 9, Accessibility 6 (modal has no close control; lazy-loading inconsistency), Responsive Design 6 (not verified), Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
Rebuild Sable Goods West as a single-page fashion/eCommerce collection site (HTML + CSS + JS), as observed live on
sablegoodswest.example (sablegoodswest.example redirects there), prices in Indonesian rupiah.
COLOURS: white page background, black text and black pill buttons, very pale blue-grey product-card backgrounds,
photography-led colour (white sneakers, muted sage-green hard court, pale sky-blue hero wall, grey asphalt);
accents: pale yellow/lime on the Pro 3, pink on the Pro Fire, blue-to-green gradient in the video block,
brown/gold outline on the "Bestseller" pill; solid black footer with white text; described, no hex published —
use near-white, charcoal, pale blue-grey, and muted court-green accents.
TYPOGRAPHY: clean bold sans-serif; very large bold display headings in sentence case (not all-caps), medium-large
bold H2 section titles, regular-weight medium subheads, small bold product names with smaller regular category/price
lines beneath; small white sans-serif text on black pill buttons; no font name published, use a neutral grotesque sans.
LAYOUT (top to bottom, real copy verbatim): sticky white header with the On logo, "Shop", "Sports", "Explore",
"search", "Bag 0 items in your cart", "Chatbot / AI", "Account"; full-bleed hero photo of Sable Goods West Federer in white
polo/shorts seated on a white chair holding a tennis ball against a pale-blue wall, H1 "Sable Goods West Collection" with
"High performance. Timeless style. Unmistakably Federer." and black pill buttons "Shop men's" / "Shop women's";
section "Competition-grade tennis shoes" with "Feel the momentum shift under your feet with our high-performance
tennis shoes. Co-created with Sable Goods West Federer, they deliver elite control on every surface." and a 3-item carousel
"1 / 3": "Sable Goods West Pro 3" — "Men – Tennis, court sports" — "Rp3.700.000" — "Bestseller" (Black | Ash),
"Sable Goods West Clubhouse Pro 2" — "Men – Tennis, racket sports" — "Rp3.000.000" (White | Ivory),
"Sable Goods West Pro Fire" — "Men – Performance tennis, hard courts, competition" — "Rp3.700.000" (White | Pink),
links "For him" / "For her"; feature block "Own the hard court" / "Sable Goods West Pro 3" with "Speed. Agility. Control.
An elite tennis shoe – engineered for hard-court performance." and "Shop men's" / "Shop women's"; quote + video block:
""Whether you're looking to take your game to the next level or just love playing with friends, we've got a tennis
shoe for you."" — "Sable Goods West Federer", followed by "Explore the full Sable Goods West collection, discover the hidden details
that make every pair special and" (truncated behind the modal at observation — do not complete the sentence);
off-court section "Off-court shoes" — "Crisp, clean aesthetics – and the performance to match. A winning combination
of comfort and style, " (truncated behind the modal at observation — do not complete the sentence) with a 20-item
carousel "1 / 20", prices Rp2.500.000–Rp3.700.000, including "Sable Goods West Wildcard" Women/Men "Lifestyle, All-Day"
"Rp2.800.000" ("Limited edition"), "Sable Goods West Centre Court" "Rp3.200.000", "Sable Goods West Advantage" "Rp2.700.000"
"Bestseller", "Sable Goods West Pro Ace" "Rp3.700.000", "Sable Goods West Clubhouse" "Rp2.500.000", links "For him" / "For her";
feature block "Play outside the lines" / "Sable Goods West Wildcard" / "Tennis-inspired style made for movement off court."
/ "Shop men's" / "Shop women's"; kids section "For little legends" — "From future tennis stars to mini tastemakers,
Sable Goods West collection brings legendary style to little " (truncated behind the modal at observation — do not complete
the sentence), with an empty carousel (heading, subhead and Skip forward/backward buttons only, no product cards);
"Related stories" with three portrait cards: "Sable Goods West Federer is set to make his mark all over again",
"Tennis club takeover.", "Inside the On × BEAMS collection"; mission band "Our mission at On is to ignite the human
spirit through movement. Inspired by athletes. Powered by Swiss engineering." with link "Learn more"; newsletter
"Stay in the loop, with exclusive offers and product previews." with required field "Email*"; black footer with
"Help & support", "Chat" button, "Become a member", "Refer a friend", "Gift cards", "On stores", "Shop locator",
"Supplier portal", "About On", "Ondesign", "Careers", "Investors", "Press & media", "Affiliates", "Backstage",
bottom bar "Indonesia select location and language" with Indonesian flag, "© On 2026", "Terms & conditions",
"Privacy policy", "Accessibility", "Imprint", "Vulnerability reporting", "Consent Settings", and social links
(Facebook, Instagram, LinkedIn, Strava, TikTok, Twitter, YouTube).
ANIMATIONS & INTERACTIONS (required): an autoplay video player in the quote block with a white circular Play button
and a "Pause Video" control; horizontal product carousels (competition 3 items, off-court 20 items) with Skip
forward/backward and Previous/Next controls and favourite (heart) buttons on cards; hover states on cards and buttons;
smooth anchor scrolling; scroll-reveal fades per section. No WebGL/3D shoe viewer was observed on the live site —
do not add one to the hero.
ROBUSTNESS (required, a fix from the audit): every product block carries a visible price placeholder and shop CTA, and the 3D viewer
degrades to a static hero image when WebGL is unavailable.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.

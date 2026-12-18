# Ridgeline 96 — Nature-based Supplements Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds calm, white-space-heavy wellness brand sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of the Ridgeline 96 site (fictional nature-based supplement company, ridgeline96.example): a homepage plus a Products view, in one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Copy text, numbers, layout, components and behaviour exactly as specified below; add nothing.

## Rules
- Copy all text verbatim: no paraphrasing, no case changes, no punctuation changes; keep any original typos. All-caps text is written as literal uppercase (no CSS text-transform).
- Do not add sections, pages, buttons, forms, popups, cookie banners, newsletters, badges, eyebrow labels, tickers or prices. The site shows NO prices.
- Two views: homepage and Products. "VIEW COMPLETE PRODUCT RANGE" switches to the Products view; "PRODUCTS" in the homepage header is an on-page anchor only.
- Colours (described only): white background, very dark green text and header, mid-green product tiles with white text, pale cream/beige band on the Products search bar, dark blue-green jellyfish video area, dark green marquee band with pale text, black footer with white text.
- Type: one generic sans-serif stack. Very large light-weight hero headline; small uppercase dark-green labels; smaller body copy. Do not make anything heavier than observed.
- The "Ridgeline 96®" marquee is a static repeating strip (motion not verified). The dark green screen seen on first load was a loading wait: do not build it as an intro.
- The jellyfish video is an animated CSS stand-in with working PLAY / PAUSE controls. All photos are CSS gradient placeholders with the same composition.
- Durations and easings were not verified in the browser: use natural values and do not claim them as measured. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Ridgeline 96" (logo "Ridgeline 96®"). Site type: company profile / landing page for nature-based supplements. Observed on desktop only (homepage loaded twice, Products page opened).

## §2 Site Map
Homepage and Products (reached via "VIEW COMPLETE PRODUCT RANGE"). "LOCATE" in the header is a dropdown whose contents were not observed. The "JOURNEY AND PURPOSE", "REGENERATION" and "CONTACT" pages were not opened.

## §3 Header
White header with a thin dark rule underneath. Left: "Ridgeline 96®". Right: "PRODUCTS" / "JOURNEY AND PURPOSE" / "REGENERATION" / "CONTACT" / "LOCATE" (with a down arrow).

## §4 Hero
Very large dark green light-weight text, centre-left: "We are here to deliver you the best available nature-based therapeutics the world’s leading experts have to offer." At the bottom edge: "Scroll to view more".

## §5 Jellyfish Video Area
Full-width area: jellyfish drifting in dark blue-green water, moving continuously. Small control at bottom left: "PLAY" / "PAUSE".

## §6 Discover Our Products
Small dark green label "DISCOVER OUR PRODUCTS". A row of three mid-green tiles (links) with white text and a product bottle:
- "MAGNESIUM COMPLEX" / "Magnesium Glycinate + Liposomal Magnesium"
- "CREATINE BIOACTIVE" / "Certified Creavitalis®"
- "ACTIVATED B-COMPLEX ADVANCED" / "Reduction of Tiredness + Fatigue"
Button below: "VIEW COMPLETE PRODUCT RANGE".

## §7 Our Journey and Purpose
Label "OUR JOURNEY AND PURPOSE". Large text "Rooted in nature, guided by science, and driven by results." Body: "At Ridgeline 96, we believe that achieving optimal health should be both simple and effective. Our journey began with a clear purpose: to offer the purest, most effective supplements on the market." / "Our products are developed using nature-based ingredients, backed by science, and formulated to deliver visible, meaningful results." Button "LEARN MORE". Two large photos: a field of trees / green forest, and a person in white standing outdoors.

## §8 Our Regeneration Promise
Label "OUR REGENERATION PROMISE". Large text "Our environment is our most precious resource, and we are committed to protecting it." Dark green band with large pale repeating "Ridgeline 96®" across the page width.

## §9 Footer (black)
"Scroll to view more" above the footer. Links: "CONTACT" / "JOURNEY AND PURPOSE" / "PRODUCTS" / "REGENERATION" / "INSTAGRAM" / "FACEBOOK" / "LINKEDIN". Numbered product links "Activated B-Complex Advanced 01" through "Zinc Bioactive 30" (same order as §11). Regeneration list: "Environmental regeneration through tree planting 01", "Packaging that’s fully recyclable 02", "Removal of single-use forever items 03", "Working with environmentally responsible partners 04", "Education and awareness programs 05", "Constant state of self-improvement and assessment 06". Bottom: "© 2026. All Rights Reserved." / "Privacy Policy" / "Terms and Conditions" / "Website by Fernhollow".

## §10 Products View — Heading and Categories
Same header. Large dark green heading: "We are here to deliver you the best available nature-based therapeutics the world’s leading experts have to offer." Pale cream bar: "Search" (left) / "Categories" (right). Category labels: "All", "Botanicals", "Minerals", "Vitamins", "Omega", "Amino acids and Peptides", "Cellular Enhancement".

## §11 Products View — Product List (30)
1 "ACTIVATED B-COMPLEX ADVANCED — Reduction of Tiredness + Fatigue"; 2 "ALPHA LIPOIC ACID BIOACTIVE — Bio-Boosted® Na-ALA"; 3 "APIMILE — Enhanced Bioavailability"; 4 "ASHWAGANDHA BIOACTIVE — High Bioavailability & Leading Potency"; 5 "BERBERINE COMPLEX — Increased Bioavailability"; 6 "BERGAMOT-HT — Enhanced Delivery System"; 7 "CO-ENZYME Q10 ADVANCED — Enhances the absorption of CoQ10"; 8 "COQ10 + PQQ ADVANCED — Bioactive CoQ10 with PQQ"; 9 "CREATINE BIOACTIVE — Certified Creavitalis®"; 10 "CURCUMIN COMPLETE — Delivers over 700 % more BioActive Curcumin"; 11 "CURCUMIN FORTIFIED — CurcuRoot-95™ & BosweMax™ & Gingerol"; 12 "GLUTATHIONE SOD ADVANCED — Protected Superoxide Dismutase (SOD)"; 13 "GREEN TEA — Supports Metabolic Health"; 14 "LION’S MANE BIOACTIVE — Potentised Bioactives"; 15 "L-THEANINE BIOACTIVE — Manage Stress + Excess Cortisol"; 16 "MAGNESIUM COMPLEX — Magnesium Glycinate + Liposomal Magnesium"; 17 "MAGNESIUM TRACE MINERAL COMPLEX — Full Spectrum Ionic Trace Minerals"; 18 "MILK THISTLE — Liver Health and Detoxification"; 19 "NAD+ COMPLEX — Cellular energy metabolism"; 20 "NMN ADVANCED — Increase Intracellular NAD+"; 21 "NRF2 COMPLEX — Detoxification + Cellular defence"; 22 "OMEGA 3 FORTIFIED — Sustainable Wild Alaskan Pollock"; 23 "OMEGA 3 PURE AND WILD — Cognitive Health and Performance"; 24 "OPTI-VITA COMPLEX — Improve Mental + Physical Performance"; 25 "QUERCETIN BIOACTIVE — Enhanced Delivery System"; 26 "RHODIOLA BIOACTIVE — Reduce the impact of stress"; 27 "SAFFRON BIOACTIVE — Tested Purity"; 28 "SALVESTROL — Restores cellular health"; 29 "VITAMIN C COMPLETE — Citrus Bioflavonoids"; 30 "ZINC BIOACTIVE — Bio-Boosted® Na-ALA".

## §12 Products View — Pillars
Heading "Developed to deliver superior results with the following pillars:" then "ASSURED RESULTS 01", "QUALITY 02", "CLEAN 03", "CONSTANT EVOLUTION 04", "SCIENCE + EVIDENCE 05", "OUR STANDARD 06", "NATURE BASED 07".

## §8A Motion Table
| No. | Motion / Element | Trigger / Location | Status | Duration / Easing |
| --- | --- | --- | --- | --- |
| 1 | Dark green screen on first load, white homepage after about 5 s | First load | Not observed as animation | not recorded |
| 2 | Jellyfish video moving continuously | Autoplay — video area | Verified | not recorded (video, not CSS) |
| 3 | "Ridgeline 96®" marquee in the green band | Band | Not observed | not recorded — build static |
| 4 | Products heading appears as a fragment, then the full sentence | Products view | Not observed | not recorded |
| 5 | Homepage reload | Second load | Not observed | not recorded |

## Responsive
Only desktop was observed. Use a sensible fallback: product tiles and journey photos stack to one column under 900px.

## What Does Not Exist
No prices, no cookie banner, no login prompt, no popup or newsletter, no intro animation. The tagline that only appeared in page data ("Enhancing your experience of health through nature-based therapeutics and nutrition.") is not built.

## Build
One `index.html`: header, hero, jellyfish stand-in with PLAY / PAUSE, product tiles, journey, regeneration band, footer; a Products view toggled by JS with search bar, category labels (static), 30 products and 7 pillars. "LOCATE" shows its arrow only.

## Verify
- All copy above appears verbatim, all-caps written literally.
- PLAY / PAUSE stops and resumes the jellyfish motion; "VIEW COMPLETE PRODUCT RANGE" opens the Products view.
- Marquee is static; no prices; no external requests, no `<video>`.

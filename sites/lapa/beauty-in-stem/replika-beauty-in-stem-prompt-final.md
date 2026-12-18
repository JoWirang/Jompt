# Final Replica Prompt — Arunika Craft (1:1)

- Site URL: https://arunikacraft.example
- Site name: Arunika Craft
- Site type: Online store / e-commerce (Korean skincare — catalogue + product detail pages)
- Observation date: Thursday, 26 November 2026, 12:10–12:16 +03 (Asia/Riyadh), desktop, viewport 1919×998
- Source: visual observation report `~/workspace/replika-website-270/inspeksi-visual-batch25-2026-11-26.md`, section "Arunika Craft"
- Note: hex colour values are visual estimates, not values from the original stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to be exactly 1:1 with the original.

## Goal

Rebuild the website Arunika Craft (https://arunikacraft.example) to be EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Ground rules

- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
- Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is finished and the specification is written.
- Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX THE ORIGINAL'S TYPOS/SPELLING. The site writes "A NEW PHILISOPHY OF SKINCARE" [sic] and "© 2026. All right reserved. Arunika Craft" [sic] — keep both exactly as written.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES. Prices are "$35.00", "$65.00", "$75.00", "$225.00" — written with "$" only, no currency code.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. The "THE SKIN FITNESS SYSTEM" section is scroll-pinned — do not turn it into a clickable carousel. The /shop hero carousel advances automatically — do not turn it into a click-only slider.
- DO NOT CHANGE THE PAGE ARCHITECTURE. This is a multi-page site: homepage + Science + US + Shop + product detail pages + a plain Next.js 404 page. Do not collapse it into one page.
- DO NOT MOVE ELEMENTS. Do not freeze transient animations: the preloader bubble and percentage counter end by fading away; the hero visual changes but is NOT confirmed to be a <video> element, so build it as labelled panels, never a <video> element.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it in the "NOT YET CERTAIN" section.

## 1. IDENTITY

- Site name: Arunika Craft
- URL: https://arunikacraft.example
- Homepage page title: "Arunika Craft — Korean Skincare"
- Site type: online store / e-commerce — Korean skincare (5 products, Shop page, product detail pages, cart, account)
- Concept: "KOREAN FORMULAS engineered for ultimate skin fitness" / "SKIN FITNESS"
- Observation date: Thursday, 26 November 2026, 12:10–12:16 +03
- No sign-in, purchase, form filling/submission, or cookie/consent button click happened during observation.

## 2. SITEMAP

- A MULTI-PAGE site.
- Main pages:
  - Homepage — https://arunikacraft.example (title "Arunika Craft — Korean Skincare")
  - Science — https://arunikacraft.example (title "The science of skin fitness — Arunika Craft")
  - US (the About substitute) — https://arunikacraft.example (title "About us — Arunika Craft")
  - Shop — https://arunikacraft.example (title "Shop — Arunika Craft")
  - PDP Hydra-Foam Cleanser — https://arunikacraft.example
  - PDP Reset Serum — https://arunikacraft.example
  - PDP Hydra-Nutrition Essence — https://arunikacraft.example (not opened during observation; price from the listing only)
  - PDP Lash and Eye Conditioner — https://arunikacraft.example (not opened; price from the listing only)
  - PDP Skin Fitness Collection — https://arunikacraft.example (not opened; price from the listing only)
- Plain Next.js 404 pages (header only, no footer, no redirect): /pricing, /about, /blog, /contact, /careers — all return "404: This page could not be found." / "This page could not be found."
- Hierarchy: header (SCIENCE / US / SHOP / ACCOUNT / SHOPPING CART) → homepage / science / us / shop → product detail pages. Footer (SCIENCE / ABOUT US / SHOP / FAQ, FOLLOW US, newsletter, SHOP IN selector, legal links).
- Pages behind sign-in: ACCOUNT and SHOPPING CART were not opened/clicked during observation; their contents are unverified.
- NO Blog/Journal. NO pricing page. NO contact form.

## 3. COLOUR PALETTE

Visual estimates from screenshots (not stylesheet values):

| Colour | Estimated hex | Used for |
|---|---|---|
| White / off-white | #FFFFFF / #FAF8F5 | Main page background |
| Black / charcoal | #111111 | Main text, header, footer |
| Light grey | #E8E6E1 | Divider lines, panel backgrounds |
| Soft beige / cream | #EFE9E2 | Section backgrounds, product cards |
| Soft accent (pale pink) | #F3E3DE | Hero panels / visual accents |
| Soft olive green | #8A8F7A | Small accents (not recorded with certainty) |

## 4. TYPOGRAPHY

- Display font: grotesque sans-serif, all capitals on large headings (as observed).
- Body font: sans-serif, regular, left-aligned.
- Weight: medium (as observed) for headings; regular for body. Exact weights are not recorded from the stylesheet.
- Large headings use all capitals, e.g. "KOREAN FORMULAS engineered for ultimate skin fitness" (mixed capitals + lowercase exactly as written).
- Exact font names are not recorded — the replica uses a neutral system sans-serif.

## 5. GENERAL LAYOUT

- Full-bleed hero (full-screen photo/video), content below in a wide container with side padding.
- One-row header: left menu (SCIENCE, US, SHOP), centre logo "Arunika Craft", right ACCOUNT and SHOPPING CART.
- Product cards in a grid (homepage "THE COLLECTION" shows four product cards).
- Corner radius: small / near 0 (as observed, clean minimal look).
- Thin divider lines between sections.
- Footer with several link columns, a newsletter form, and a country selector.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (https://arunikacraft.example)

1. Header (SCIENCE / US / SHOP — logo Arunika Craft — ACCOUNT / SHOPPING CART)
2. Hero — full-screen photo/video of a woman applying product; H1 "KOREAN FORMULAS engineered for ultimate skin fitness". No hero subtext and no hero button are shown.
3. "THE COLLECTION" — four product cards
4. "OUR PHILOSOPHY" / "OUR PRODUCTS ARE DESIGNED AS SKIN FITNESS TOOLS" — "SUPPORTING the skin's ability to withstand stress", "RECOVER faster", "MAINTAIN optimal performance over time"; link "EXPLORE OUR SCIENCE"
5. "THE SKIN FITNESS SYSTEM" — "4 ESSENTIAL STEPS" / "that support recovery, strength, and long-term skin performance." — steps 1 CLEANSE → 2 ACTIVATE → 3 RECOVERY → 4 MAINTAIN; link "SHOP"
6. Footer — logo, links SCIENCE / ABOUT US / SHOP / FAQ; "FOLLOW US: INSTAGRAM", "TIKTOK"; "SUBSCRIBE TO OUR NEWSLETTERS", textbox "Enter your email address", button "SUBMIT"; selector "SHOP IN:" default "Canada (CAD)"; "© 2026. All right reserved. Arunika Craft" [sic]; links "Return Policy", "Terms & Conditions", "Privacy policy", "Created by: O.LA"

### 6.2 Shop (/shop)

1. Header
2. Breadcrumb "HOME / SHOP"
3. Hero carousel numbered "01 02 03 04 05" (slide 01 Hydra-Foam Cleanser, slide 02 Hydra-Nutrition Essence; slides 03–05 contents not recorded)
4. "OUR PRODUCTS" — "Korean formulation science emphasises how skin behaves, not how it appears." / "This is why Korean formulas lead in barrier-first design, advanced delivery systems, and recovery-focused skincare."
5. "A NEW PHILISOPHY OF SKINCARE" [sic] with link "DISCOVER THE SCIENCE"
6. List of all five products, each with the tagline "OPTIMIZE YOUR SKIN'S FITNESS."
7. Footer (same as homepage)

### 6.3 Science (/science)

1. Header
2. H1 "THE SCIENCE OF SKIN FITNESS"
3. "Training, Not Treatment."
4. "KOREAN FORMULAS ENGINEERED FOR ULTIMATE SKIN FITNESS"
5. "SKIN FITNESS BEGINS HERE."
6. "OUR FOCUS" ("+ Faster skin recovery - cellular turnover", "+ Hydration - replenish moisture at a cellular level", "+ Calm & reduce inflammation", "+ Stronger skin barrier")
7. "WHY CELLULAR DELIVERY MATTERS"
8. "CORE TECHNOLOGIES" — "MICROSPHERIZED PDRN FORMULATED FOR ENHANCED DERMAL ABSORPTION & CELLULAR UPTAKE" ("5,000 - 30,000 ppm (0.5-3%)"), plus Ectoin/Betaine, Hyaluronic Acid ("Maintains hydration up to 72 hours") and Bio-Ceramide Complex, with "Previous slide" / "Next slide" controls
9. Footer

### 6.4 US (/us — the About substitute)

1. Header
2. H1 "ABOUT US"
3. H2 "OUR LEGACY"
4. H3 beginning "DR. AI LING JEAVONS is a clinician by training, with decades of experience in facial aesthetics and skin health."
5. "KOREAN FORMULAS ENGINEERED FOR ULTIMATE SKIN FITNESS."
6. "SCIENCE THAT WORKS IN HARMONY WITH SKIN."
7. "THIS IS SKINCARE DEVELOPED WITH BIOLOGICAL RESPECT: EFFECTIVE, MEASURED, AND BUILT FOR LONGEVITY."
8. Footer

### 6.5 PDP Hydra-Foam Cleanser (/products/hydra-foam-cleanser)

1. Header
2. Product name "Hydra-Foam Cleanser", price "$35.00"
3. "Volume: 3.38 Fl.Oz / 100 mL", "+ 0.5% PDRN & HYALURONIC ACID"
4. "AGE-DEFYING. GENTLE HYDRATION SUPPORT."
5. "With 0.5% Microspherized PDRN, hyaluronic acid, and natural plant based ingredients, it lifts sweat," [truncated in the browser view]
6. "HOW TO USE" — "Apply to damp skin. Massage gently, rinse with warm water. Use AM & PM."
7. Benefits including "Removes impurities without compromising comfort", "Maintains hydration and barrier readiness for up to 72 hours."
8. Quantity "− 1 +" and "ADD TO CART" button (not clicked)
9. Footer

### 6.6 PDP Reset Serum (/products/reset-serum)

1. Header
2. Product name "Reset Serum", price "$75.00"
3. "Volume: 1.01 Fl.Oz / 30 mL", "+ 3% PDRN & EXOSOMES"
4. "SKIN RADIANCE. SKIN VITALITY. GLOW."
5. "A professional-grade recovery serum powered by 3% Microspherized PDRN and bioengineered exosomes. It" [truncated in the browser view]
6. "HOW TO USE" — "Apply to clean skin. Gently press into face and neck. Use AM & PM for best results."
7. Quantity and "ADD TO CART" button (not clicked; quantity detail not separately recorded)
8. "SEE ALSO" — link to Hydra-Nutrition Essence (see anomaly in §12)
9. Footer

### 6.7 PDPs Hydra-Nutrition Essence, Lash and Eye Conditioner, Skin Fitness Collection

- Their PDPs were not opened during observation; only the prices from the Shop/homepage listing: Hydra-Nutrition Essence $65.00, Lash and Eye Conditioner $65.00, Skin Fitness Collection $225.00.
- Size/description from their own PDPs: not recorded.
- The Hydra-Nutrition Essence pack shot in the Shop carousel reads "1.01 FLOZ" and "Moisture. Nourish. + PDRN (Salmon DNA) & Multi-Peptide".

### 6.8 404 pages (/pricing, /about, /blog, /contact, /careers)

- Title "404: This page could not be found.", heading "404" and "This page could not be found."
- Only the site header (SCIENCE / US / SHOP / ACCOUNT / SHOPPING CART), no footer, no other content, no redirect.

## 7. PER SECTION

### 7.1 Header (all pages)

- Left: "SCIENCE", "US", "SHOP". Centre: logo "Arunika Craft" (image alt "Arunika Craft"). Right: "ACCOUNT", "SHOPPING CART".
- The header also appears on the 404 pages (without footer).

### 7.2 Homepage hero

- Full-screen photo/video of a woman applying product.
- H1: "KOREAN FORMULAS engineered for ultimate skin fitness"
- No hero subtext and no hero button are shown on the page.
- The hero visual changed between consecutive observations (different woman/pose applying product, same H1) without scrolling or clicking — consistent with a moving hero video or rotating hero images, but NOT confirmed to be a <video> element.

### 7.3 THE COLLECTION (homepage)

- Four product cards (the fifth product, Skin Fitness Collection, only in the Shop listing — see §12).
- Card pattern: product image, product name, price, tagline.
- Products on the homepage: Hydra-Foam Cleanser $35.00, Reset Serum $75.00, Hydra-Nutrition Essence $65.00, Lash and Eye Conditioner $65.00.

### 7.4 OUR PHILOSOPHY (homepage)

- Title: "OUR PHILOSOPHY"
- H2: "OUR PRODUCTS ARE DESIGNED AS SKIN FITNESS TOOLS"
- Three points: "SUPPORTING the skin's ability to withstand stress", "RECOVER faster", "MAINTAIN optimal performance over time"
- Link: "EXPLORE OUR SCIENCE" (not clicked)

### 7.5 THE SKIN FITNESS SYSTEM (homepage)

- Title: "THE SKIN FITNESS SYSTEM"
- Subtitle: "4 ESSENTIAL STEPS" / "that support recovery, strength, and long-term skin performance."
- Step 1/ CLEANSE — HYDRA-FOAM CLEANSER: "A recovery-first cleansing step that purifies while preserving the skin barrier from the very first" [truncated]
- Step 2/ ACTIVATE — RESET SERUM: "A targeted activation serum that stimulates the skin cells in regaining strength, density, and balan…" [truncated]
- Step 3/ RECOVERY — HYDRA-NUTRITION ESSENCE: "A barrier-training moisturiser designed to strengthen the skin's tolerance over time, reinforcing hy…" [truncated]
- Step 4/ MAINTAIN — EYE & LASH CONDITIONER: "A multi-tasking eye fitness serum formulated to support the skin around the eyes and lashes, where i…" [truncated]
- Link: "SHOP"
- This section is pinned/scroll-driven: the step content changes as the page is scrolled.

### 7.6 Footer (all pages except 404)

- Logo "Arunika Craft".
- Links: "SCIENCE", "ABOUT US", "SHOP", "FAQ".
- "FOLLOW US: INSTAGRAM", "TIKTOK".
- Heading: "SUBSCRIBE TO OUR NEWSLETTERS".
- Textbox placeholder "Enter your email address", button "SUBMIT" (not filled in or submitted).
- Selector "SHOP IN:", default "Canada (CAD)", options "India (INR)", "Malaysia (MYR)", "United Kingdom (GBP)", "United States (USD)".
- Copyright: "© 2026. All right reserved. Arunika Craft" [sic — original spelling kept].
- Links: "Return Policy", "Terms & Conditions", "Privacy policy", "Created by: O.LA".
- No email address, phone number, or postal address in the footer or anywhere on the homepage.

### 7.7 Shop — hero carousel and product list

- Breadcrumb: "HOME / SHOP".
- Hero carousel numbered "01 02 03 04 05"; slide "01" Hydra-Foam Cleanser, slide "02" Hydra-Nutrition Essence; slides 03–05 contents not recorded.
- "OUR PRODUCTS" — "Korean formulation science emphasises how skin behaves, not how it appears." / "This is why Korean formulas lead in barrier-first design, advanced delivery systems, and recovery-focused skincare."
- "A NEW PHILISOPHY OF SKINCARE" [sic — original spelling kept] with link "DISCOVER THE SCIENCE" (not clicked).
- All five products (name — price exactly as shown):
  - Hydra-Foam Cleanser — $35.00
  - Reset Serum — $75.00
  - Hydra-Nutrition Essence — $65.00
  - Lash and Eye Conditioner — $65.00
  - Skin Fitness Collection — $225.00
- Listing tagline: "OPTIMIZE YOUR SKIN'S FITNESS."

### 7.8 Science — content

- H1: "THE SCIENCE OF SKIN FITNESS"
- "Training, Not Treatment."
- "KOREAN FORMULAS ENGINEERED FOR ULTIMATE SKIN FITNESS"
- "SKIN FITNESS BEGINS HERE."
- "OUR FOCUS": "+ Faster skin recovery - cellular turnover", "+ Hydration - replenish moisture at a cellular level", "+ Calm & reduce inflammation", "+ Stronger skin barrier"
- "WHY CELLULAR DELIVERY MATTERS"
- "CORE TECHNOLOGIES": "MICROSPHERIZED PDRN FORMULATED FOR ENHANCED DERMAL ABSORPTION & CELLULAR UPTAKE" ("5,000 - 30,000 ppm (0.5-3%)"), Ectoin/Betaine, Hyaluronic Acid ("Maintains hydration up to 72 hours"), Bio-Ceramide Complex.
- Controls: "Previous slide" / "Next slide" (not clicked).

### 7.9 Prices / currency

- All prices exactly as shown, currency only "$" (no currency code on the prices themselves): $35.00, $65.00, $65.00, $75.00, $225.00.
- The footer "SHOP IN" selector default "Canada (CAD)" is a country/store selector, NOT a price currency label — in the build, prices stay "$" only.
- No monthly/annual figures, subscriptions, sales, discounts, shipping, or tax are shown.
- Non-price numbers seen: "5,000 - 30,000 ppm (0.5-3%)", "5,000 ppm/0.5%", "30,000 ppm/3%", "0.5% PDRN", "3% PDRN", "72 hours" (hydration).

## 8. COMPONENTS & INTERACTIONS

- Loader/preloader: translucent bubble + percentage counter (see §8A).
- /shop hero carousel: advances automatically, numbered controls 01–05.
- "THE SKIN FITNESS SYSTEM" section: pinned/scroll-driven.
- PDRN slider on /science: "Previous slide" / "Next slide" buttons (not clicked).
- PDP: quantity selector "− 1 +" and "ADD TO CART" button (not clicked).
- Footer: newsletter form (textbox + "SUBMIT", not filled in/submitted), "SHOP IN" selector (left at Canada (CAD), not changed).
- NO cookie banner, pop-up, or modal.
- NO marquee, rotating words, or animated counter other than the preloader percentage.
- Hover effects not tested.

## §8A — Animation Movements Table

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Bubble preloader membesar dan bergerak | Pemuatan halaman | Gelembung/bubble translusen mulai kecil di kiri bawah, membesar ke tengah layar, dengan "Arunika Craft" di dalamnya | tidak tercatat | V |
| 2 | Counter persentase preloader berputar | Pemuatan halaman | Counter persentase besar di kanan bawah, digit 9–0 berulang diakhiri "%", mis. "100%"; masih menampilkan "100%" dengan bubble besar di tengah setelah menunggu 8 detik di /shop; hilang setelah menunggu 10 detik di homepage | tidak tercatat | V |
| 3 | Visual hero homepage berubah antar observasi | Otomatis (tanpa scroll atau klik) | Foto/video hero menampilkan wanita/pose berbeda yang mengaplikasikan produk antar observasi berurutan, H1 sama; tidak dikonfirmasi sebagai elemen video | tidak tercatat | V |
| 4 | Carousel hero /shop maju otomatis | Otomatis | Slide "01" (Hydra-Foam Cleanser) berubah menjadi "02" (Hydra-Nutrition Essence) tanpa klik, dengan kontrol bernomor "01 02 03 04 05" | tidak tercatat | V |
| 5 | Section "THE SKIN FITNESS SYSTEM" pinned / scroll-driven | Scroll | Section pinned; konten langkah berubah saat halaman di-scroll: 1 CLEANSE → 2 ACTIVATE → 3 RECOVERY → 4 MAINTAIN | 2.5s ease-in-out infinite (steps-scroll-arrow, CSS — panah scroll di section langkah) | V |
| 6 | Slider PDRN di /science ("Previous slide" / "Next slide") | Klik tombol "Previous slide" / "Next slide" | Tombol ada di halaman; tidak diklik saat observasi; apakah slider bergerak otomatis | 3.8s ease-in-out infinite (science-pdrn-connector-pulse, CSS — denyut konektor PDRN, bukan transisi slide) | B |
| 7 | Marquee / teks berjalan | Otomatis / scroll | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 8 | Kata berputar / teks berganti | Otomatis | Tidak ada kata berputar atau teks berganti yang teramati | tidak tercatat | X |
| 9 | Animated counter / angka menghitung naik (selain % preloader) | Scroll / tampil di viewport | Tidak ada animated counter lain yang teramati di halaman mana pun | tidak tercatat | X |
| 10 | Reveal saat scroll (section muncul saat masuk viewport) | Scroll | Reveal saat scroll tidak diverifikasi secara terpisah sebagai gerakan — konten hanya muncul saat scroll | 200–900ms cubic-bezier(.11,.82,.39,.92) (transform .2–.8s; clip-path .9s, CSS) | B |
| 11 | Efek hover (tombol, kartu, link) | Hover | Efek hover tidak diuji; perilaku hover pada tombol, kartu, dan link | 200–400ms (color .2–.3s; opacity .3–.4s; transform .2s, CSS) | B |
| 12 | Cookie banner / pop-up / modal | Pemuatan halaman | Tidak ada cookie banner, pemberitahuan consent, pop-up, atau modal yang muncul di halaman mana pun yang dibuka | tidak tercatat | X |
| 13 | Video hero / autoplay sebagai elemen video | Pemuatan halaman | Tidak ada elemen video, tombol play, kontrol video, label autoplay, atau durasi yang tercantum di tampilan halaman mana pun; apakah hero adalah elemen video | tidak tercatat | B |

§8A summary: Documented: 5 movement(s). Not observed: 8 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arunikacraft.example — dicek terminal 27 Nov 2026, homepage 29.157 byte, CSS 2 file, total 138.756 karakter.
- Font: Degular Demo (sans), Metropolis, Helvetica. File woff2 tidak tercatat di HTML mentah.
- Warna token: #331b0f (coklat gelap, 68x), #202020, #d08c81 (rose, 28x), #f0e9e9, #e8c5c1, #fff, #000.
- Prompt box / elemen utama: hero memakai elemen `<video src="https://arunikacraft.example" muted loop playsInline>`; H1 "KOREAN FORMULAS engineered for ultimate skin fitness" tidak ada di HTML mentah (di-render JS) — ukuran H1 tidak tercatat di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Cart close wipe | 800ms (delay 130ms) | cubic-bezier(.11,.82,.39,.92) | CSS (`animation:cart-close-wipe .8s cubic-bezier(.11,.82,.39,.92) .13s forwards`) |
  | PDRN connector pulse (/science) | 3.8s | ease-in-out infinite | CSS (`animation:science-pdrn-connector-pulse 3.8s ease-in-out infinite`) |
  | Steps scroll arrow | 2.5s | ease-in-out infinite | CSS (`animation:steps-scroll-arrow 2.5s ease-in-out infinite`) |
  | Swiper preloader spin | 1s | linear infinite | CSS |
  | Clip-path (reveal) | 900ms | cubic-bezier(.11,.82,.39,.92) | CSS (`transition:clip-path .9s cubic-bezier(.11,.82,.39,.92)`) |
  | Transisi umum (all) | 300ms / 500ms / 600ms / 800ms | ease / cubic-bezier(.11,.82,.39,.92) | CSS |
  | Transform | 200–800ms | cubic-bezier(.11,.82,.39,.92) / ease-in-out | CSS |
  | Opacity | 250–500ms | ease / cubic-bezier(.11,.82,.39,.92) | CSS |
  | Warna (color) | 200–300ms | ease | CSS |
  | Lebar (width) | 150–800ms | ease / cubic-bezier(.11,.82,.39,.92) | CSS |
  | Max-height + opacity | 300ms / 250ms | ease | CSS |
  | Easing tersering | — | cubic-bezier(.11,.82,.39,.92) (26x), lalu ease (11x) | CSS |
- Layout & mobile: breakpoint max-width 1100px (334x) / 768px (107x) / 850 / 500 / 600px, min-width 640/768/1024/1280/1536px; radius tersering 50% (8x); H1, container, dan grid tidak tercatat di HTML mentah (di-render JS); `prefers-reduced-motion` tidak ada di CSS.
- Yang BELUM TERAMATI: durasi bubble preloader dan counter % (tidak ada keyframes preloader di CSS); interval maju otomatis carousel /shop (swiper-preloader-spin 1s adalah spinner, bukan interval slide); durasi video hero (elemen video ada, durasi file tidak ada di HTML/CSS); durasi transisi slide PDRN (science-pdrn-connector-pulse 3.8s adalah denyut konektor, bukan transisi slide).
- Catatan: HTML mentah homepage mengandung elemen `<video>` hero (muted, loop, playsInline, sumber Shopify CDN) — berbeda dengan laporan observasi browser batch 25 yang mencatat "tidak ada elemen <video>" dan hanya menduga hero bergerak. Dicatat di sini; perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini.


## 9. FLOWS

- Footer newsletter: enter email in the "Enter your email address" textbox → click "SUBMIT". Not filled in or submitted during observation; behaviour after submit not recorded.
- PDP: change quantity "− 1 +" → click "ADD TO CART". Not clicked during observation; cart contents and checkout flow not observed.
- NO contact form. NO sign-in, purchase, or checkout flow observed.
- ACCOUNT and SHOPPING CART not opened/clicked; the flows behind them are unverified.

## 10. RESPONSIVE

- Observation desktop only (viewport 1919×998). Mobile/tablet layout unverified — not recorded, do not guess.
- The replica uses a layout that narrows on small viewports (container max-width + padding), as generic responsive behaviour, not as an observed result.

## 11. WHAT DOES NOT EXIST

- NO pricing page (/pricing is a 404).
- NO About page at /about (404); its substitute is /us.
- NO Blog/Journal (/blog is a 404).
- NO contact form (/contact is a 404); no email, phone, or address is shown anywhere on the site.
- NO careers page (/careers is a 404); no job list and no salaries.
- NO cookie banner, pop-up, or modal.
- NO testimonial, statistics, marquee, or blog/journal section on the homepage.
- NO hero subtext and NO hero button on the homepage.
- NO confirmed video element, play button, or video controls.
- NO sale, discount, shipping, tax, monthly/annual price, or subscription.

## 12. NOT YET CERTAIN

- ANOMALY — the "SEE ALSO" link to Hydra-Nutrition Essence from the Reset Serum PDP points to https://arunikacraft.example (with a .html suffix) and returns a 404. Replicate this link as-is in the build (pointing to products/hydra-nutrition-essence.html, which does not exist) and document it here; the correct Hydra-Nutrition Essence PDP is at /products/hydra-nutrition-essence.
- Exact preloader duration not recorded (not measured with a stopwatch); it disappeared after ~10 seconds on the homepage and was still at "100%" after 8 seconds on /shop. Whether the .html "SEE ALSO" links for other products also 404 is not recorded.
- Whether the homepage hero is a <video> element is not confirmed; duration, autoplay, and format not recorded.
- /shop hero carousel interval not recorded; slides 03–05 contents not recorded.
- The Hydra-Nutrition Essence, Lash and Eye Conditioner, and Skin Fitness Collection PDPs were not opened — size/description from their own PDPs not recorded; prices taken only from the Shop/homepage listing.
- Long paragraphs truncated in the browser view (marked "[truncated]" above).
- Any content below the fold on /science and /us beyond the headings/text recorded above is unverified.
- Destinations of links not opened: footer "FAQ", "Return Policy", "Terms & Conditions", "Privacy policy", "Created by: O.LA", "INSTAGRAM", "TIKTOK"; buttons "EXPLORE OUR SCIENCE", "DISCOVER THE SCIENCE", "SUBMIT" (newsletter), "ADD TO CART", quantity "+ / −", "Previous slide" / "Next slide", the "SHOP IN" selector; the ACCOUNT and SHOPPING CART pages.
- Exact hex colours, font names, and font weights are not recorded from the stylesheet; the values in the replica are visual estimates.
- Mobile/tablet layout unverified.

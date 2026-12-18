# FINAL PROMPT — REPLICA 1:1 Haven Supply

- **Site URL:** https://havensupply.example
- **Site type:** Online store / e-commerce — watches (catalogue, product page, About, Contact)
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 06:41–06:52 +03, desktop 1919×998)
- **Source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch6-2026-11-26.md`, section "## 28. Haven Supply" + closing notes. Text fetch is only a supplement; where it conflicts, the inspection report WINS. Do not invent facts that are not in the report — anything unverified must be written honestly as unverified / not recorded.
- **Note:** hex values are visual estimates. No preview image is generated for this replica.

---

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to match the original exactly 1:1.

## GOAL

Rebuild the Haven Supply website (https://havensupply.example) so it is EXACTLY 1:1 with the original — look, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## GROUND RULES

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Your job is to RECORD FACTS and then REBUILD from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). This replica is for learning and design reference only, not for publication as another product.

---

## PHASE 0 — SITE TYPE & SITEMAP

- **Site type:** Online store / e-commerce — watches, based in Milan, Italy.
- **Sitemap:** MULTI-PAGE site. Main pages to replicate first: homepage + New In (listing) + product page UT5-G-DS + About + Contact.

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| New In (listing) | /collections/new-in | Nav "NEW IN" |
| Product page | /products/uwk-ut5-g-ds | Product card "Modello Cinque UT5-G-DS" |
| About Us | /pages/about | Footer "About Us" |
| Contact | /pages/contact | Footer "Contact us" |

- No page behind login/paywall was observed. Cart, account, wishlist, and search results were not opened during observation.
- Dynamic content: live Milan clock (ticks every second); prices are a snapshot from observation, not live.
- Video: NOT confirmed — the homepage hero is an iframe labelled "Haven Supply watches" and the product page has an iframe labelled "Modello Cinque UT5-G-DS"; both appear as still watch photos. No play/pause/seek controls and no duration were visible. Autoplay is unverified.
- No other language / multi-language version was observed. A day/night view switch exists on the product page.

## PHASE 1 — OBSERVATION (facts only)

### 1.1 Loader / preloader
- NO confirmed loader. On first open, the first view returned showed a dark/black hero area; moments later in observation the hero watch image was present. No logo, text, percent, spinner, or "loading" wording was captured in any view. The homepage was reloaded twice: on both reloads the returned view already showed the loaded hero, with no loader visible. Loader duration: not recorded — not measured, and no loader was confirmed at all. The dark first frame may be the hero media loading, not a loader. DO NOT build a loader; note this honestly in the specification.

### 1.2 Header / navigation
- Floating white pill bar, present on every page seen. Left: "Haven Supply".
- Main navigation, in order: "NEW IN", "WATCHES" (collapsed dropdown button), "STRAPS" (collapsed), "BRACELETS", "ACCESSORIES" (collapsed), "OUR WORLD" (collapsed), "FIND US" (collapsed). Dropdown contents were not observed (never opened).
- Utilities, top right: "SEARCH", "ACCOUNT", "WISHLIST", "CART" (with a small green dot).

### 1.3 Hero (homepage)
- Full-bleed close-up watch photo, dark blue/navy. In the page text the hero is an iframe labelled "Haven Supply watches" — not confirmed whether it is a video or not; in every screenshot it appears as a still watch photo.
- Text visible, top left in the hero, verbatim:
  - "Balancing visibility and concealment through colour, surface and form."
  - "MODELLO CINQUE"
  - "TOOLWATCH"
  - "Haven Supply and Massena LAB introduce"
  - Heading: "New Ghost Collection"
- Buttons/links: "Meet The Collection", "Explore Our Lines".
- No other headline besides "New Ghost Collection" and no other sub-paragraph visible in the hero.
- Live clock line visible in/near the hero: example "04:41:18", "MILAN, ITALY", "MOON IS FULL". The clock ticks every second.

### 1.4 Sections, top to bottom

**Homepage:**
1. Header (floating white pill bar)
2. Hero — full-bleed dark blue/navy close-up watch photo + text + live Milan clock
3. "New arrivals" — product carousel, counter "4/10", "VIEW ALL", "PREV" / "NEXT"
4. Four large category tiles: Classic, Toolwatches, Collaborations, Limited Edition
5. Model explorer — "CLASSIC WATCHES" and "TOOLWATCHES" + specification block
6. Three quality articles: "Waterproof checked", "Accuracy regulated & tested", "Quality checked and certified"
7. Footer band image ("footer banda")
8. Newsletter footer
9. Footer (Watches / Brand / Service / Social columns + bottom bar)

**"New arrivals" — first four products visible (each card shows size, movement, two images, name, price, type, and edition):**
- "Modello Cinque UT5-G-DS" — "36MM", "QUARTZ", "$785", "Collab - Time Only", "Edition of 200", "Desert Sand", link "Navy Blue"
- "Modello Cinque UT5-G-NV" — "36MM", "QUARTZ", "$785", "Collab - Time Only", "Edition of 200", "Navy Blue", link "Desert Sand"
- "Modello Uno U1S-NPT" — "41.5MM", "AUTOMATIC", "$1,450", "Limited Edition - Diver", "Edition of 200", "Satin Truffle", links "Satin Moss", "Satin Fog"
- "Modello Uno U1S-NPB" — "41.5MM", "AUTOMATIC", "$1,450", "Limited Edition - Diver", "Edition of 200", "Satin Moss"
- Further cards in the same carousel (visible in page text): "Modello Uno U1S-NPF" $1,450; "Modello Due U2S-NPT / U2S-NPB / U2S-NPF" $1,280 each; "Modello Quattro U4S-NPT / U4S-NPB / U4S-NPF" $1,280 each.
- Other prices seen on the site: $2,130 ("Modello Uno U1S-T-ICON", "Edition of 99"), $2,340 ("Modello Uno U1S-T-ICON-B", "Edition of 99"); "YOU MAY ALSO LIKE": $2,000 ("Modello Cinque U5S-T-ICON"), $2,200 ("Modello Cinque U5S-T-ICON-B"). Also seen: "$0.00" for "Add the Accessory — No one Selected".
- All product prices are shown with "$" only, no currency code on the page. The free-shipping threshold is written "120€" (euro even though prices are dollars) — write it exactly as seen: "Free Shipping from 120€" / "free shipping on all orders over 120€".

**Four category tiles (homepage, in order):**
- "Classic — Explore our most iconic permanent line."
- "Toolwatches — Explore our purpose-built toolwatches."
- "Collaborations — Explore our latest collaborations."
- "Limited Edition — Explore our most exclusive releases."

**Model explorer (homepage):**
- Two button groups. "CLASSIC WATCHES": "Modello Uno UC1", "Modello Due UC2", "Modello Tre UC3", "Modello Quattro UC4". "TOOLWATCHES": "Modello Uno UT1", "Modello Uno UT1-GMT", "Modello Quattro UT4", "Modello Quattro UT4-GMT".
- Below, a detailed specification block for that model (headings "MOVEMENT", "CASE", "DIAL", "DURABILITY & PROTECTION", "DESIGN", "WHAT'S INCLUDED"), example for UC1, verbatim:
  - "Automatic caliber NH35A 21600BPH"
  - "Accuracy -20~+40s/ day"
  - "More than 41h power reserve"
  - "Diameter 40mm / 41.5mm with the bezel"
  - "300m ≈ 1000ft ≈ 30atm WR Individually tested"
- Link: "Explore Modello Uno UC1".
- Specification contents for the other models (UC2, UC3, UC4, UT1, UT1-GMT, UT4, UT4-GMT) are not recorded in the report — only UC1 is recorded in full.

**Three quality articles (homepage):**
- "Waterproof checked" — "All watches are water resistance checked to at least 300m to ensure reliability and durability in al[l]…" (body cut off in the page view)
- "Accuracy regulated & tested" — "Haven Supply watches feature accuracy-tested movements, ensuring reliable and precise timekeeping across…" (cut off)
- "Quality checked and certified" — "Haven Supply watches are quality checked by our experts, reflecting our commitment and pride in deliveri[ng]…" (cut off)
- The full body text of all three articles is NOT verified — write it briefly and note that it was cut off.

**Footer band image + newsletter (every page):**
- Footer band image ("footer banda") above the newsletter — its contents are not recorded in detail in the report.
- Newsletter: heading "NEWSLETTER", text "Join the Haven Supply community and receive a 6-day guide to discovering our world." Fields: "NAME", "SURNAME", "EMAIL" (required), button "Join the newsletter and get the guide". Not filled in or submitted.

**Footer (every page):**
- "Watches": "Classic", "Toolwatch", "Limited Editions", "Accessories"
- "Brand": "About Us", "Milan Flagship Store", "Our Lines", "News", "Contact us", "Collectors’ Voices"
- "Service": "Design Your Watch", "Bespoke Engraving", "Find us", "Manuals", "Register Your Watch", "Repair Requests", "Exchange Requests", "Return Products"
- "Social": "Instagram", "Facebook"
- Bottom bar: live time, "MILAN, ITALY", "MOON IS FULL"; legal: "SALES TERMS", "IMPRINT", "DISCLAIMER", "COOKIE POLICY", "PRIVACY STATEMENT", "YOUR PRIVACY CHOICES"; "SHIPPING TO" — "UNITED STATES" (country dropdown) and "Update country" button; "DESIGN & DEV BY: EVOLVE"; payment icons: American Express, Apple Pay, Google Pay, Klarna, Maestro, Mastercard, MB WAY, PayPal, Satispay, Scalapay, Shop Pay, Union Pay, Visa; link "Haven Supply watches — home".

**New In listing page (/collections/new-in):**
- Title: "New Arrivals | Latest Watches & Straps | Haven Supply". Breadcrumb "HOME / NEW IN".
- H1: "Crafting modern timepieces that merge iconic design, advanced technical solutions, and Italian craft".
- "04:43:58", "MILAN, ITALY", "43 PRODUCTS".
- Buttons: "Filter by", "Sort by". Model filter: "MODELLO 1 17 Products", "MODELLO 2 5 Products", "MODELLO 3 2 Products", "MODELLO 4 10 Products", "MODELLO 5 8 Products" (with lined case outline).
- First 16 products shown, prices $785–$2,340; link "Show more".
- Lower headings: "New in: the latest Haven Supply watches", "How to choose your new watch" (points: "1. Start with size. Modello Cinque is 36mm, Modello Due 38mm, Modello Quattro 40mm and Modello Uno 41[mm]…", "2. Choose the function…", "3. Choose the finish…"), "Made to the Haven Supply standard" (visible bullets: "Individually numbered pieces in limited editions", "Two-year warranty against manufacturing or conformity defects", "Easy exchanges and returns"), button "Read more", heading "FAQ" with collapsed questions "What is new at Haven Supply right now?", "Are the new Haven Supply watches limited editions?", "Do new releases include a warranty and free shipping?".
- Service strip: "24 Months Warranty", "Easy Exchanges & Returns", "Free Shipping from 120€".

**Product page UT5-G-DS (/products/uwk-ut5-g-ds):**
- Title: "Modello Cinque UT5-G-DS Collab". H1: "Modello Cinque UT5-G-DS Collab - Time Only".
- "36MM", "QUARTZ", "$785", "Tax & duties included".
- Bullets: "Professional all-round toolwatch", "Quartz movement, 360° protection system, MIL-STD-810H certified*", "Cerakote® H-199 Desert Sand finish".
- "REF. UWK-UT5-G-DS", "Edition of 200", "COLORS: DESERT SAND" (swatches Desert Sand / Navy Blue).
- "Add the Accessory No one Selected $0.00 +3" (collapsed).
- Button: "Add to cart $785" (not clicked). Below it two empty grey squares (payment buttons did not render with text in the screenshot).
- Text: "BUY NOW, PAY LATER. 3 PAYMENTS AT 0% INTEREST.", "ESTIMATED SHIPPING WITHIN 2/4 BUSINESS DAYS.", "YOU MAY RETURN THE PRODUCT WITHIN 14 DAYS.", "24 MONTHS WARRANTY."
- Tabs/links: "Specs", "Gallery", "Focus", "Download Tech Specs".
- Visible specifications:
  - "Movement — Quartz VH31A movement", "360° protection system", "Sweeping second hand", "Accuracy ±15s/ month", "Power reserve ≈2years"
  - "Case — Diameter 36mm", "22mm lugs", "316L stainless steel Cerakote® H-199 Desert Sand"
  - "Dial — Desert Sand dial", "Super-LumiNova® GL Old Radium"
  - "Durability & Protection — 300m ≈ 1000ft ≈ 30atm WR Individually tested", "2.2mm thick double domed sapphire"
  - "What's included — Desert Sand suede leather two-piece quick-release strap", "Haven Supply tough pouch, Ghost Project warranty card with unique ID seal"
- Buttons "Shock Resistant", "Everyday-ready watch".
- Heading "FAQ" with questions "Why is every Haven Supply watch individually numbered?", "How durable are Haven Supply watches for daily wear?", "What kind of lume is used for low-light visibility?", "Are Haven Supply watches water resistant?", "What is a reference number?".
- Press section "What they say about us" with buttons "HODINKEE", "THE NEW YORK TIMES", "WORN & WOUND", "A BLOG TO WATCH", "FRATELLO WATCHES", and the quote "Haven Supply has been able to generate this flagship appeal that goes beyond the look of their watches."
- Heading "YOU MAY ALSO LIKE", "4/5", link "VIEW ALL", "PREV" (disabled) / "NEXT".
- A "Day / night view" switch exists.
- The product page also contains an iframe labelled "Modello Cinque UT5-G-DS" below the specification area; its contents/controls/duration were not visible in the top view and were not scrolled to — not confirmed whether it is a video or not.

**About page (/pages/about):**
- Title: "About Us". Breadcrumb "HOME / ABOUT US".
- H1 identical to the listing page: "Crafting modern timepieces that merge iconic design, advanced technical solutions, and Italian craft".
- Heading "Our Timeline":
  - 2015 "The Birth of Haven Supply™." — "Two friends and industrial designers, Giovanni Moro and Simone Nunziato, dreamed of watches that cel[ebrate both heritage and modernity]…"
  - "The Launch of Modello Uno." — "Our first watch, Modello Uno (U1-A), was released in a limited edition of 300 pieces — a diver's wat[ch]…"
  - 2016 "First Collaboration with Colette." / "Modello Due Comes to Life."
  - 2017 "Reinventing Through Collabs."
  - 2018 "Modello Tre is Launched."
  - 2020 "Modello Quattro Debut."
  - 2021 "Internal Assembly Line." / "First Iconic Permanent Line: Classic."
  - 2023 "Expanding Partnership." / "Modello Cinque Launch."
  - 2024 "Advanced Anti-Shock Tech."
  - One timeline image was still loading when sampled.
- Then "OUR MANIFEST", "Iconic Design and Technical Innovation", "Haven Supply is more than a watch brand – it was born as a continuous watchmaking research lab to offer…", and in capitals: "LIMITED AND NUMBERED, EACH DESIGN IS UNIQUE", "ONCE IT'S GONE, IT WON'T BE REPRODUCED", "SO EVERY OWNER HOLDS SOMETHING TRULY SPECIAL."
- Link: "Discover our world".
- "The Haven Supply Core" — "A SIX-DAY DEEP DIVE INTO THE PHILOSOPHY, DESIGN DISCIPLINE, AND ITALIAN SPIRIT THAT SITS UNDERNEATH…", with six days: "DAY 01 The Years Before the Brand.", "DAY 02 Design by Removal.", "DAY 03 Beyond the Spec Sheet.", "DAY 04 Made in Italy by Belief.", "DAY 05 The Quiet Collector's Club", "DAY 06 The First Time you Wear it.", and a Name/Surname/Email/Country form with "Next" (not filled in). Country default "Afghanistan" in the page text.
- No prices on this page.

**Contact page (/pages/contact):**
- Title: "Contact". Breadcrumb "HOME / CONTACT US".
- H1: "Haven Supply was born as a continuous watchmaking research lab to offer watches able to combine good des[ign, iconic elements and the latest technical solutions blending a perfect balance between quality and price.]"
- Body: "Design attitude blends with the passion for vintage and contemporary watches, aiming to provide the best aspects of both worlds with our products." / "Production is Made in Italy in collaboration with the leading suppliers available to ensure the best [quality]… Our designs are strictly numbered and limited in quantities since once a design is sold it won't be reproduced in order to give our customers a unique product."
- Right column: "CONTACT US", "If you need help with your watch, please head over to the Video manual or our Support page."
- Form (Page 1, not filled in/submitted): "FIRST NAME" (required), "LAST NAME" (required), "EMAIL" (required), "SELECT YOUR ENQUIRE" — "What's Your Enquire About?" with options "Assistance Enquire", "B2B Enquire", "Press Enquire", "Careers Enquire" (descriptions: "ASSISTANCE ENQUIRY: SUPPORT WITH ORDERS, RETURNS, SHIPPING, OR PRODUCT INFORMATION. B2B ENQUIRY: WHOLESALE, RETAIL, OR BUSINESS COLLABORATION ENQUIRIES. PRESS ENQUIRY: PRESS, MEDIA, EDITORIAL, OR CONTENT-RELATED ENQUIRIES."), "YOUR MESSAGE..." (required), "ATTACHMENTS — Upload an image, presentation, CV or other relevant document. Supported format: JPG, JPEG, PNG, GIF, SVG.", "Browse file" button, "Send" button.
- Below: the same strip "24 Months Warranty", "Easy Exchanges & Returns", "Free Shipping from 120€" and the newsletter form.
- NO email address, phone number, or postal/street address was visible in the page text or screenshots of the Contact page — record this honestly, do not invent one.

### 1.5 Components & interactions
- Live Milan clock: ticks every second (examples 04:41:18, 04:41:32, 04:43:58, 04:44:12, 04:44:49, 04:45:23) with "MILAN, ITALY" and "MOON IS FULL" beside it. Visible in/near the hero and in the footer.
- "New arrivals" carousel: clicking "NEXT" changes the counter from "4/10" to "5/10" and changes the visible products. The carousel did not advance by itself while on the homepage before that click.
- "YOU MAY ALSO LIKE" carousel: counter "4/5", "PREV" (disabled) / "NEXT".
- Each product card holds two images (front/alternative view), consistent with hover-swap, but hover was not tested.
- Model explorer: two groups of model buttons + specification block below; the switching of contents between models was not explicitly observed.
- Nav dropdowns (WATCHES, STRAPS, ACCESSORIES, OUR WORLD, FIND US): collapsed state; contents were not opened during observation.
- "Day / night view" switch on the product page: exists; its behaviour was not observed.
- Hero iframe ("Haven Supply watches") and product iframe ("Modello Cinque UT5-G-DS"): appear as still images; not confirmed whether video or not, no play/pause/seek controls and no duration visible. Autoplay unverified.
- NO confirmed loader. NO cookie banner, pop-up, or modal. NO auto-rotating banner or marquee.
- Newsletter and contact forms: shown as elements only, not filled in or submitted.

### 1.6 Forms, cart, checkout, flows
- Purchase: the "Add to cart $785" button is visible on the product page, not clicked. Checkout, payment, cart behaviour, account/sign-in, and wishlist were not tried — their flows are unverified.
- Newsletter: footer form (NAME / SURNAME / EMAIL + "Join the newsletter and get the guide") shown as an element only; not filled in or submitted.
- 6-day guide form (About): Name / Surname / Email / Country + "Next"; not filled in.
- Contact form: FIRST NAME / LAST NAME / EMAIL / SELECT YOUR ENQUIRE / YOUR MESSAGE / ATTACHMENTS + "Send"; not filled in or submitted.
- Search (SEARCH), ACCOUNT, WISHLIST, CART: not opened during observation.

### 1.7 Footer / contact
- All footer texts, links, and contacts are listed verbatim in 1.4 above. No email, phone, or street address was visible on the Contact page.

### 1.8 Colours & typography
- Palette (all hex values are VISUAL ESTIMATES, not values from the stylesheet):
  - Dark blue / navy #0E1B2E — hero (full-bleed close-up watch photo), dark backgrounds
  - White #FFFFFF — floating pill header bar, main page background, text over dark hero
  - Black / charcoal #111111 — main text, bottom footer
  - Light grey #F2F2F0 — section backgrounds, empty grey payment-button squares
  - Desert Sand #C2A878 — product colour variant UT5-G-DS
  - Small green (cart dot) #2E9E5B — small green dot beside "CART"
  - Navy blue (variant) #1F2A44 — "Navy Blue" variant UT5-G-NV
- Typography: grotesque sans-serif display font, capitals for headings and labels ("New Ghost Collection", "MODELLO CINQUE"). Body sans-serif regular, medium size, left-aligned. Small labels all capitals with wide tracking ("TOOLWATCH", "MILAN, ITALY", "MOON IS FULL"). Font weight: medium (observed); do not make it extra-bold.
- Corner radius: small on the pill header bar; product cards almost no radius.

### 1.9 E-commerce checklist
- Catalogue grid: cards with two images, name, price, size, movement, type, edition, colour-variant links.
- Product detail page: photo area, variants, specifications, FAQ, press quotes, related products ("YOU MAY ALSO LIKE").
- Filters & sort: "Filter by", "Sort by", MODELLO 1–5 filters with product counts.
- Cart & checkout: "Add to cart $785" visible, not clicked; checkout not tested.

### 1.10 Responsive
- Only the desktop viewport (1919×998) was observed. Mobile layout, tablet layout, and any responsive behaviour: not verified — write "not verified", do not guess.

### 1.11 What does NOT exist
- No confirmed loader/preloader.
- No cookie banner, pop-up, or modal on any of the five pages visited.
- No confirmed playing video, play/pause/seek controls, or video duration.
- No carousel auto-advance, no auto-rotating banner, no marquee.
- No currency selector; the only related control is the footer country selector "SHIPPING TO: UNITED STATES" with the "Update country" button; prices stay in "$".
- No email, phone number, or postal/street address visible on the Contact page.
- No "in stock / sold out" status beyond the "Edition of 200 / 99" labels.

## PHASE 2 — SPECIFICATION

Write the observation into a specification document with these headings, always the same ones so results from thousands of sites can be compared: 1. IDENTITY — 2. SITEMAP — 3. COLOUR PALETTE — 4. TYPOGRAPHY — 5. GENERAL LAYOUT — 6. SECTION ORDER PER PAGE — 7. PER SECTION — 8. COMPONENTS & INTERACTIONS (including §8A below) — 9. FLOWS — 10. RESPONSIVE — 11. WHAT DOES NOT EXIST — 12. WHAT IS STILL UNCERTAIN.

### §8A Animation per individual movement

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Jam live Milan berdetik | Otomatis, tiap detik | Angka jam (HH:MM:SS) bertambah tiap detik, dengan "MILAN, ITALY" dan "MOON IS FULL" di sampingnya | 1 detik (tick) | V |
| 2 | Carousel "New arrivals" — klik NEXT | Klik "NEXT" | Counter berubah "4/10" menjadi "5/10" dan produk yang terlihat berganti | tidak tercatat | V |
| 3 | Carousel "New arrivals" — klik PREV | Klik "PREV" | Tombol terlihat; counter/produk berganti ke arah sebelumnya (perubahan counter teramati pada NEXT) | tidak tercatat | V |
| 4 | Carousel "YOU MAY ALSO LIKE" — PREV/NEXT | Klik "PREV" / "NEXT" | Counter "4/5"; "PREV" dalam keadaan disabled di view yang teramati | tidak tercatat | V |
| 5 | Switch "Day / night view" (halaman produk) | Klik switch | Switch ada di halaman produk; perubahan tampilannya tidak teramati | tidak tercatat | B |
| 6 | Model explorer ganti model (UC1/UC2/UC3/UC4, UT1, UT1-GMT, UT4, UT4-GMT) | Klik tombol model | Blok spesifikasi di bawah berubah mengikuti model yang dipilih; pergantiannya tidak teramati secara eksplisit | tidak tercatat | B |
| 7 | Dropdown nav (WATCHES, STRAPS, ACCESSORIES, OUR WORLD, FIND US) | Klik tombol dropdown | Dropdown berstatus collapsed; isi menu tidak dibuka selama observasi | 220ms ease (menu-scrim + opacity/visibility megamenu — styles.css, var --transition di homepage.html) | B |
| 8 | Hover-swap gambar kartu produk | Hover kartu produk | Setiap kartu berisi dua gambar (view depan/alternatif), konsisten dengan hover-swap; hover tidak dites | tidak tercatat | B |
| 9 | Scroll-reveal | Scroll, saat masuk viewport | Tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 10 | Iframe hero / iframe produk — video atau bukan | Otomatis (load) | Iframe tampil sebagai foto jam diam; belum dipastikan apakah video, autoplay, atau durasinya | tidak tercatat | B |
| 11 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang teramati; frame gelap pertama bisa jadi media hero yang sedang load, bukan loader | tidak tercatat | X |
| 12 | Cookie banner / pop-up / modal | Load halaman | Tidak ada yang muncul di kelima halaman yang dikunjungi | tidak tercatat | X |
| 13 | Auto-advance carousel "New arrivals" | Otomatis | Carousel tidak maju sendiri saat observasi sebelum klik | tidak tercatat | X |
| 14 | Banner auto-rotate / marquee scroll | Otomatis | Tidak ada banner auto-rotate, marquee scroll, atau animasi berwaktu lain yang teramati | tidak tercatat | X |

Documented: 4 movements. Not observed: 6 movements/elements. Not on the site: 4 elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://havensupply.example — dicek terminal 27 Nov 2026, homepage 422.728 byte, CSS 4 file, total 215.029 karakter. File tema: base.css 8.858 byte + compiled styles.css 179.337 byte; sisanya widget pihak ketiga (wishlist-engine 13.018 byte, Shopify portable-wallets 13.812 byte).
- Font: --font-sans "Helvetica Neue", "Helvetica", Arial, sans-serif (helvetica-neue-400/700.woff2); --font-mono "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace (jetbrains-mono-400/700.woff2). Variabel font & durasi didefinisikan inline di homepage.html (bukan di file CSS).
- Warna token: --color-ink #000000, --color-accent #AFFF00; hex di CSS tema hampir tidak ada (#e5e5e5, #f5f5f5 masing-masing 1x — warna memakai variabel).
- Prompt box / elemen utama: tidak ada form prompt di homepage; tidak ada inline style transition di HTML mentah (0 ditemukan). H1 hero: `<h1 class="hero__card-title t-title-l">New Ghost Collection</h1>` — `.t-title-l` font-size var(--fs-title-l) 2,4rem / 1,8rem, weight 700, line-height 1,221.
- Durasi & easing (variabel di homepage.html; pemakaian di compiled styles.css):
  | Elemen | Durasi | Easing | Sumber |
  | Transisi default (--transition) | 220ms | ease | homepage.html |
  | Menu scrim (menu-scrim) + slide promo megamenu (opacity/visibility) | 220ms | ease (both) | styles.css + homepage.html |
  | Reveal (--reveal-speed / --ease-reveal) | 450ms | cubic-bezier(0.64,0,0.78,0) | homepage.html (dipakai transisi form notify, bukan scroll-reveal umum) |
  | Blink dot (--blink-speed, .accent-dot) | 0,8s infinite | ease-in-out | homepage.html + styles.css |
  | Ticker produk (--ticker-speed, .pdp-ticker__track) | 28s linear infinite | linear | homepage.html + styles.css |
  | Filmstrip (--filmstrip-speed) | 1000ms | var(--ease-scroll) | homepage.html |
  | Hover kategori (--cat-hover-speed) | 300ms | ease-in | homepage.html |
  | Filter gambar | 900ms | cubic-bezier(.4,0,.2,1) | styles.css |
  | Opacity generik | 150ms / 160ms | linear / ease | styles.css |
  | Border-color | 200ms | ease | styles.css |
  | Easing tersering | — | ease (10x); cubic-bezier(.4,0,.2,1) (2x) | styles.css |
- Layout & mobile: container class `page-width`, --page-content-width 1920px, --gutter 24px; breakpoint tersering max-width 767px (71x), max-width 1099px (17x), min-width 768px (5x); carousel `.slider__track` scroll-snap x mandatory, `scroll-behavior:smooth` lalu `scroll-behavior:auto` (aturan terakhir menang — scroll instan, tanpa durasi terukur); font-size tersering 1,8rem (13x), 1,4rem (7x); radius tersering 50% (18x), lalu 1rem, .5rem; `prefers-reduced-motion: reduce` ada (13 aturan).
- Yang BELUM TERAMATI: durasi geser carousel New arrivals / YOU MAY ALSO LIKE (scroll-snap, scroll-behavior auto — tanpa durasi di CSS); durasi switch Day/night (tanpa properti transition di CSS); durasi ganti model di model explorer; durasi hover-swap gambar kartu produk; durasi scroll-reveal umum (variabel --reveal-speed ada tapi pemakainya yang terlacak hanya form notify); durasi/isi iframe hero & produk (video atau bukan); durasi loader (tidak ada loader; frame gelap pertama bukan loader terkonfirmasi); nilai px pasti H1 (font-size memakai rem, root tidak tercatat di file yang diambil).


## PHASE 3 — BUILD 1:1 (from the specification only)

Build the site ONLY from the Phase 2 specification. Do not open the original site again to "add" anything beyond the specification.
- The original is a MULTI-PAGE site: build each main page according to the sitemap, with working navigation between pages. Do NOT turn a multi-page site into one page, or vice versa.
- Dynamic content (live prices, stock, feeds): build with the data observed during observation, and note in the verification report that the values are a snapshot from observation, not live.
- Copyrighted photos/images: if they cannot be reused, describe them and use the mockup atau gambar generated dengan komposisi dan mood warna yang setara.
- Free choice of technology (HTML + CSS + JS; any framework).

### Most important rules
- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT "FIX" ORIGINAL TYPOS/SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, DATES.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel. If the original is pagination, do not make infinite scroll.
- DO NOT CHANGE THE PAGE ARCHITECTURE.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- DO NOT REPLACE PHOTOS CARELESSLY. Describe the original photo in as much detail as possible; if a replacement must be used, note it as a difference in the verification report.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to copy, not to redesign.
- If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it under WHAT IS STILL UNCERTAIN.
- The live Milan clock is MANDATORY: a clock ticking every second via JS, plus "MILAN, ITALY" and "MOON IS FULL" (visible in/near the hero and in the footer). This is the only measured duration (1-second tick).
- NO loader: the dark first frame on first load is NOT a confirmed loader — do not build one; note it honestly in the specification.
- The hero/product iframes are NOT confirmed to be video: show them as still images with an honest note.
- Do NOT write the currency code "USD" in the build files. Prices use "$" only; the free-shipping threshold is "120€" exactly as seen.

## PHASE 4 — VERIFY (compare replica vs original)

Open the replica and the original side by side. For a multi-page site, verify page by page. Scroll both from top to bottom, section by section. Write a differences report in this format per item:
- No. | Page | Section | What is on the original site | What is in the replica | Fix required | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word-breaking, wrong interaction model.
2. Missing elements (photo, preloader, paragraph, meta line, page) and invented elements that must be removed.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, overused accent colour.

The verification report is written separately from the specification, so the specification stays clean as the build reference.

## HONEST LIMITS (write these in the verification report if they occur)
- Content behind login/paywall cannot be fully replicated — only its outside appearance.
- Live data (prices, stock, feeds) can only be a snapshot from observation.
- Copyrighted photos cannot be copied raw for commercial use — this replica is for learning.
- Mobile/tablet behaviour that was not observed is written "unverified", not guessed.

---

*For every new URL, run the same five phases with the same format. Do not skip phases, do not shorten observation, and do not build from memory — always from the written specification.*

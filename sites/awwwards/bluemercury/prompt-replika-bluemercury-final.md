# FINAL PROMPT — 1:1 REPLICA OF Verdant Market 47

- **Site URL:** https://verdantmarket47.example
- **SITE TYPE:** Online store / e-commerce — luxury beauty, US
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 06:13–06:33 +03, batch 5 of the 2145-template project)
- **Source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch5-2026-11-26.md`, section "25. Verdant Market 47"
- **Note:** hex values are visual estimates. No preview image was generated for this replica.

---

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the Verdant Market 47 website (https://verdantmarket47.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. If a point does not exist on the site, write "not present on this site" — do not invent it.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not to be published as another product.
5. HARD RULES for this replica: do NOT generate any preview image; do NOT write the three-letter currency code anywhere in any file (prices are shown with "$" only, e.g. "$185", "$36 - $122", "$649.99", "$98", "$390"). Do NOT invent a headline for hero slide 4 — it is shown as a polaroid-style slide without an invented headline, with an honest note. Do NOT claim a total brand count. Do NOT invent store-locator results. Do NOT use sign-in, checkout, or sign-up forms.

---

## 1. IDENTITY

- **Site name:** Verdant Market 47
- **URL:** https://verdantmarket47.example
- **Site type:** Online store / e-commerce — luxury beauty, US.
- **Observation date:** 26 Nov 2026

## 2. SITE MAP

- **Multi-page site.** Main pages to replicate: homepage + Brands, Bestsellers, Our Company, Contact Us (Help & FAQ).
- **Hierarchy / URLs:**
  - Homepage — `/`
  - Brands — `/pages/brands`
  - Bestsellers — `/collections/best-sellers`
  - Our Company — `/pages/our-company`
  - Contact Us — `/pages/help-faq?hcUrl=%2Fen-US%2Farticles%2Fcontact-us-169408` (Help & FAQ help centre page)
- **Navigation:** all pages are reached from the main nav and the footer.
- **Pages behind sign-in / checkout:** the content behind sign-in and checkout was not used during observation, so it is not verified.

## 3. COLOUR PALETTE

All hex values are VISUAL ESTIMATES from observation screenshots, not values from the stylesheet.

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main page background |
| Light grey | #E8E8E8 | Hero area while the hero image has not yet appeared |
| Dark navy | #0A2342 | Footer, Our Company intro |
| Black | #111111 | Main text, headings |
| Dark grey | #555555 | Secondary text |
| Grey lines | #DDDDDD | Dividers, card borders |
| Blue accent | #1B4F72 | Links, accents |

## 4. TYPOGRAPHY

- **Display font:** clean sans-serif, all caps for large headlines, medium–bold weight (observed).
- **Body font:** clean sans-serif for body text, prices, and labels, regular weight; small labels all caps.
- **Alignment:** hero headlines left-aligned; section titles left-aligned; product cards left-aligned.
- **Relative sizes:** hero H1 large; section titles large; product names and prices body size.
- **Font weights were not measured from the stylesheet — the above is what was observed.**

## 5. GENERAL LAYOUT

- Centred container with side padding; sections stacked vertically from top to bottom.
- Top promo bar, then header, then main nav.
- Product carousels in a horizontal row with Previous/Next controls.
- Bestsellers product grid with cards containing photo, name, price, rating, and badge.
- Dark navy footer with several link columns.
- Small corner radius; minimal shadows.

## 6. SECTION ORDER PER PAGE

### Homepage (`/`)
1. Top promo bar (rotating)
2. Header (wordmark, Sign in, BlueRewards, Locations, search, Wishlist, Bag)
3. Main nav
4. Hero carousel (4 slides)
5. "Bestsellers" product carousel
6. Full-width banner "LA MER" / "Holiday Miracles"
7. "Value Propositions" / "SHOP ALL GIFT SETS"
8. "Trending Gift Sets" carousel
9. Banner "OGEE" / "Rosy All Day"
10. "There's (Even) More in Store" + store locator
11. "Featured Brands" carousel
12. "LOYALTY PROGRAM" / "Enroll in BlueRewards for Free Shipping"
13. Footer (dark navy)
14. Dialog "Claim Your BlueRewards" (appears on every fresh page load)
15. Persistent bottom-left teaser "SAVE UP TO 30%"

### Brands (`/pages/brands`)
1. "All Brands"
2. "Holiday Faves" carousel
3. "Filter By Category"
4. Brand search and A–Z index
5. Long A–Z brand list
6. "Bestsellers"

### Bestsellers (`/collections/best-sellers`)
1. "Bestsellers (491)"
2. Category links, "FILTER +", "SORT BY: FEATURED"
3. Filters Brand/Type/Benefit/Concern/Price/HSA & FSA Eligible/Ingredient Preference/Sales and Offers
4. Product grid ("0-47 of 491 items", page 1 of 11)

### Our Company (`/pages/our-company`)
1. Dark navy intro
2. Three cards (Diversity, Equity & Inclusion / Our Beauty Experts / Our Brands)
3. "Have questions? Please reach out" / "CONTACT US"

### Contact Us — Help & FAQ (`/pages/help-faq`)
1. Card "How do I contact Customer Service?"
2. Card "What is my order status?"
3. Card "I have a product or vendor submission."
4. Card "I have a press inquiry."
5. Card "How do I contact my local store?"
6. Card "What is the Verdant Market 47 corporate address?"

## 7. PER SECTION

### 7.1 Top promo bar (homepage)
- Rotates between three messages, verbatim:
  - "UP TO 30% OFF ALMOST EVERYTHING!"
  - "FREE SHIPPING AND RETURNS FOR BLUEREWARDS MEMBERS SIGN UP"
  - "FREE GIFTS WITH PURCHASE BROWSE NOW"

### 7.2 Header (homepage)
- Wordmark: "Verdant Market 47".
- Links: "Sign in", "BlueRewards", "Locations".
- Search box with placeholder "What can we help you find?".
- Wishlist and Bag icons.
- Main nav, exact order: "Gift Guide", "HSA/FSA", "Bestsellers", "New", "Brands", "Skincare", "Makeup", "Hair", "Bath & Body", "Fragrance", "Travel", "Sale & Bundles".

### 7.3 Hero carousel (homepage)
- 4-slide image carousel, auto-advancing, with "Previous slide" / "Next slide", slide dots "Go to slide 1 of 4" etc., and a "Pause" button.
- Slide 1 (verified): "HOLIDAY SHOPPING PARTY" — "30% OFF $1500", "25% OFF $800", "20% OFF $200", button "SHOP NOW".
- Slide 2 (verified): "NEW FROM SKINCEUTICALS" / "TNXA-Shot".
- Slide 3 (verified): "LUNE+ASTER" / "Gifting, Uncomplicated" / "SHOP NOW".
- Slide 4: polaroid-style, visible in a screenshot. The slide-4 headline was NOT fully confirmed during observation — do not present a slide-4 headline as a verified fact.
- The "Pause" button controls the image carousel, NOT a video.

### 7.4 "Bestsellers" product carousel (homepage)
- Product cards with name, price, and badge. Prices are shown with "$" only, with no currency label or currency picker visible. Verified examples:
  - "SKINCEUTICALS C E Ferulic" — "$185"
  - "M-61 PowerGlow Peel" — "$36 - $122"
  - "DYSON Airwrap I.D. Multi-Styler And Dryer Straight+Wavy" — "$649.99"
  - "LUNE+ASTER Twelve Days Of Beauty (Limited Edition)" — "$98" — "Worth $220"
  - "LA MER The Moisturizing Soft Cream Duet (Limited Edition)" — "$390"
- Offers shown as "15% off $200+", "Up to 30% off", "20% off $200+".
- Hovering a Bestsellers product card reveals a "QUICK VIEW" button and blurs the card image.

### 7.5 Full-width banners (homepage)
- "LA MER" / "Holiday Miracles" / "SHOP NOW".
- "Value Propositions" / "SHOP ALL GIFT SETS".
- "Trending Gift Sets" carousel.
- "OGEE" / "Rosy All Day" / "SHOP NOW".

### 7.6 "There's (Even) More in Store" + store locator (homepage)
- Store-locator iframe with field "Zip code or City, State", "Search" button, and text "Please enter an address."
- Store-locator results were NOT verified — no location was searched during observation.
- "Featured Brands" carousel: SkinCeuticals, Oribe, Victoria Beckham Beauty, La Mer.
- "LOYALTY PROGRAM" / "Enroll in BlueRewards for Free Shipping" with "SIGN UP" button and text "ALREADY A MEMBER? SIGN IN".

### 7.7 Footer (homepage, dark navy)
- Column "Customer Support": "Contact Us", "Help & FAQ", "Shipping, Returns & Exchanges", "Track Your Order", "Gift Cards", "Offers & Promotions", "Klarna".
- Column "My Account": "My Account", "BlueRewards", "Gift Card Balance Checker".
- Column "Verdant Market 47": "Our Company", "Store Locator", "In-Store Events", "Spa", "Careers", "Vendor Submissions", "Diversity, Equity & Inclusion", "Our Blog".
- "15% Off Your Order" / "When you sign up to receive email or text" with email field and "SIGN UP" button. This form was not filled in during observation.
- Social links: Instagram, Facebook, TikTok, Pinterest.
- Legal links: "Privacy Notice", "Cookie Preferences", "Terms & Conditions", "Do Not Sell or Share My Personal Information", "CA Privacy Rights", "Interest-Based Ads", "Accessibility", "Affiliate Program", "Product Recalls", "Product Collections".
- "© 2026 Verdant Market 47. All Rights Reserved."
- The "Cookie Preferences" button in the footer was NOT clicked during observation, so its panel is not verified.

### 7.8 Dialog "Claim Your BlueRewards"
- Appears on every fresh page load.
- Title: "Claim Your BlueRewards".
- Body: "Being a member also allows you to receive: Free shipping on every order / Birthday Gift / Member-only offers".
- Buttons: "SIGN IN" and "CREATE AN ACCOUNT", plus close (×).
- Closed with × on the homepage; no sign-in happened during observation.

### 7.9 Teaser "SAVE UP TO 30%"
- Persistent bottom-left teaser with text "SAVE UP TO 30%" and dismiss (×).
- Not clicked during observation, so what it opens is not verified.

### 7.10 Brands (`/pages/brands`)
- Title: "All Brands".
- "Holiday Faves" carousel: "All Gifts", "SkinCeuticals", "Sisley Paris", "Oribe", "M-61", "Lune+Aster", each with "SHOP NOW".
- "Filter By Category": Skincare, Tools & Accessories, Bath & Body, Fragrance, Hair, Makeup, Sun Care.
- Brand search and A–Z index, long A–Z brand list (examples "Acqua di Parma", "Aesop", "Augustinus Bader", "La Mer", "111SKIN").
- The total brand count was NOT counted during observation — do not claim a total.
- Then a "Bestsellers" section.

### 7.11 Bestsellers (`/collections/best-sellers`)
- Title: "Bestsellers (491)".
- Category links, "FILTER +", "SORT BY: FEATURED".
- Filters: Brand, Type, Benefit, Concern, Price, HSA & FSA Eligible, Ingredient Preference, Sales and Offers.
- Grid shows "0-47 of 491 items" on page 1 of 11, with star ratings and review counts (example C E Ferulic "4.4 out of 5 stars. 8294 reviews") and badges "BESTSELLER", "EXCLUSIVE", "IN DEMAND 100+ bought in the last week", "OUT OF STOCK" on one item.

### 7.12 Our Company (`/pages/our-company`)
- Dark navy intro: "Verdant Market 47 was founded to help people discover their uniqueness…" and "We take beauty personally."
- Three cards: "DIVERSITY, EQUITY & INCLUSION LEARN MORE", "OUR BEAUTY EXPERTS EXPLORE CAREERS", "OUR BRANDS SHOP NOW".
- "Have questions? Please reach out" / "CONTACT US".

### 7.13 Contact Us — Help & FAQ (`/pages/help-faq`)
- Help & FAQ help centre page; content loads after a delay (initially blank white).
- Card: "How do I contact Customer Service?" — "Our team is available 7 days a week, Mon-Fri 9am-8pm EST and Sat-Sun 10am-7pm EST. You can reach us at hello@verdantmarket47.example, call 1-800-355-6000, text 332-262-6944, or chat with us online."
- Card: "What is my order status?"
- Card: "I have a product or vendor submission."
- Card: "I have a press inquiry." ("hello@verdantmarket47.example")
- Card: "How do I contact my local store?"
- Card: "What is the Verdant Market 47 corporate address?" — "28-07 Jackson Avenue Long Island City, NY, 11101".

## 8. COMPONENTS & INTERACTIONS

- **Top promo bar:** rotates between three messages.
- **Hero carousel:** 4 slides, auto-advancing, Previous/Next controls, dot "Go to slide N of 4", "Pause" button (controls the image carousel, not a video).
- **Product/brand carousels:** Previous/Next controls.
- **Bestsellers product card hover:** reveals a "QUICK VIEW" button and blurs the card image.
- **Dialog "Claim Your BlueRewards":** appears on every fresh page load; closed with ×; "SIGN IN" and "CREATE AN ACCOUNT" buttons not used.
- **Teaser "SAVE UP TO 30%":** persistent bottom-left with dismiss (×); not clicked.
- **Store locator:** field "Zip code or City, State" + "Search" button; results not verified.
- **Footer newsletter:** email field + "SIGN UP" button; not filled in.
- **"Cookie Preferences" button:** present in the footer; its panel was not opened.
- **Loader:** NONE observed. The first load briefly showed a plain grey hero area, then the hero image; reload 1 and reload 2 rendered straight to the loaded homepage with no logo, text, percentage, or spinner visible. Duration cannot be measured from still screenshots — not verified.
- **Video:** NONE observed on the homepage or any other page opened.
- **Cookie banner:** NONE appeared during the session on any page opened.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Bar promo atas berputar pesan | Otomatis, berulang | Pesan berganti di antara "UP TO 30% OFF ALMOST EVERYTHING!", "FREE SHIPPING AND RETURNS FOR BLUEREWARDS MEMBERS SIGN UP", dan "FREE GIFTS WITH PURCHASE BROWSE NOW" | tidak tercatat | V |
| 2 | Hero carousel auto-advance | Otomatis, berulang | Slide hero maju sendiri dari slide 1 ke slide berikutnya | tidak tercatat | V |
| 3 | Hero carousel Previous / Next | Klik "Previous slide" / "Next slide" | Slide berpindah ke slide sebelumnya / berikutnya | tidak tercatat | V |
| 4 | Hero carousel dot slide | Klik dot "Go to slide N of 4" | Slide berpindah ke slide yang dipilih (1–4) | tidak tercatat | V |
| 5 | Tombol "Pause" hero | Klik "Pause" | Carousel gambar dijeda; tombol ini mengontrol carousel gambar, bukan video | tidak tercatat | V |
| 6 | Carousel produk / brand Previous / Next | Klik kontrol Previous / Next | Carousel produk "Bestsellers", "Trending Gift Sets", dan "Featured Brands" bergeser | tidak tercatat | V |
| 7 | Hover kartu produk Bestsellers | Hover kartu produk | Tombol "QUICK VIEW" muncul dan gambar kartu blur | tidak tercatat | V |
| 8 | Dialog "Claim Your BlueRewards" muncul | Setiap fresh page load | Dialog muncul dengan "SIGN IN", "CREATE AN ACCOUNT", dan close (×); ditutup dengan × | tidak tercatat | V |
| 9 | Teaser "SAVE UP TO 30%" persisten | Selalu tampil, kiri bawah | Teaser tampil dengan dismiss (×); tidak diklik selama observasi | tidak tercatat | V |
| 10 | Gambar di bawah fold sempat abu-abu saat lompat cepat | Lompat cepat ke bawah halaman (tombol End) | Beberapa gambar di bawah fold sempat tampil tidak tersedia/abu-abu di screenshot, lalu teks footer render normal; artefak loading di view itu, bukan dikonfirmasi sebagai kesalahan situs | tidak tercatat | V |
| 11 | Timing scroll-reveal / fade | Scroll, saat masuk viewport | Timing scroll-reveal/fade tidak tercatat selama observasi | tidak tercatat | B |
| 12 | Interval auto-advance hero | Otomatis | Berapa detik antar slide tidak diukur | tidak tercatat | B |
| 13 | Interval rotasi bar promo atas | Otomatis | Berapa detik antar pesan tidak diukur | tidak tercatat | B |
| 14 | Hasil pencarian store-locator | Klik "Search" di store-locator | Tidak ada lokasi yang dicari; hasil tidak terverifikasi | tidak tercatat | B |
| 15 | Panel "Cookie Preferences" | Klik tombol "Cookie Preferences" di footer | Tombol tidak diklik; isi panel tidak terverifikasi | tidak tercatat | B |
| 16 | Tujuan klik teaser "SAVE UP TO 30%" | Klik teaser | Teaser tidak diklik; apa yang dibukanya tidak terverifikasi | tidak tercatat | B |
| 17 | Perilaku sign-in, checkout, dan form sign-up email/teks | Klik "SIGN IN" / "CREATE AN ACCOUNT" / "SIGN UP" | Tidak ada yang dipakai selama observasi | tidak tercatat | B |
| 18 | Hover state elemen lain | Hover | Selain hover kartu produk Bestsellers, hover tidak dites | tidak tercatat | B |
| 19 | Headline hero slide-4 | Slide 4 tampil | Slide keempat bergaya polaroid terlihat, tapi headline pastinya tidak sepenuhnya dikonfirmasi | tidak tercatat | B |
| 20 | Loader awal | Load halaman / reload | Tidak ada loader yang teramati; load pertama menampilkan area hero abu-abu polos sebentar lalu gambar hero; reload render langsung | tidak tercatat | X |
| 21 | Pemutaran video | — | Tidak ada video di situs; tombol "Pause" hero mengontrol carousel gambar | tidak tercatat | X |
| 22 | Cookie banner | — | Tidak ada cookie banner yang muncul di halaman mana pun selama sesi | tidak tercatat | X |

Terdokumentasi: 10 gerakan. Belum teramati: 9 gerakan/elemen. Tidak ada: 3 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://verdantmarket47.example — dicek terminal 27 Nov 2026, homepage 425.842 byte, CSS 3 file, total 218.532 karakter (global.output.css 147.957, global.async.output.css 56.760, accelerated-checkout-backwards-compat.css 13.812).
- Font: Juana (serif display, file juanaforbluemercury-lt.woff2 / juanaforbluemercury-ltIt.woff2), Neue Haas Unica (sans, file neuehaasunicaforblue-bold.woff2 dst.), Quickbrush (file Quickbrush.woff2)
- Warna token: navy gelap footer #1c262e, slate #2f394b, abu #6d7275, abu muda #f5f5f5, merah sale #c64a4f / #ef888c, biru #4285f4 / #0b51c1, hitam #000, putih #fff (hex terbanyak di CSS)
- Prompt box / elemen utama: tidak ada prompt box; transisi umum: color .2s ease, all .3s ease-in-out, visibility .2s ease-in-out + opacity .2s ease-in-out, transform .2s ease-in-out
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | transition-duration di CSS | 300ms (16x) | ease-out (21x), ease-in-out (12x), ease (8x), ease-in (1x); tanpa cubic-bezier | CSS |
  | fade-in | 300ms | ease-out | CSS (animation: fade-in .3s ease-out) |
  | fadeIn | 200ms | ease-in | CSS (animation: fadeIn .2s ease-in) |
  | fadeInText | 300ms | ease-out, delay 500ms, forwards | CSS (animation: fadeInText .3s ease-out .5s forwards) |
  | slideInFromLeft | 800ms | ease-out, forwards | CSS (animation: slideInFromLeft .8s ease-out forwards) |
  | Bar promo atas, hero carousel (auto-advance / prev-next / dot), hover kartu produk, dialog BlueRewards, scroll-reveal/fade | tidak tercatat | tidak tercatat | interval dan durasi khusus gerakan itu tidak ada di CSS/HTML |
- Layout & mobile: H1 hero class hero__heading text-h1 / text-h2 (nilai px persis class tidak sempat dibaca dari CSS — tidak tercatat); breakpoint 769px (tablet/desktop), 1025px, 1440px, max-width 768px; tidak ada grid-cols / max-w-* di HTML mentah (tema Shopify memakai class sendiri)
- Yang BELUM TERAMATI: interval rotasi bar promo, interval auto-advance hero, durasi transisi slide carousel, durasi hover kartu produk (QUICK VIEW + blur), durasi kemunculan dialog BlueRewards, dan timing scroll-reveal/fade — semuanya tidak ada di CSS/HTML; teks hero slide ("HOLIDAY SHOPPING PARTY" dst.) tidak ada di HTML mentah (di-render JS); ukuran px persis class text-h1/text-h2 tidak tercatat.

## 9. FLOWS

- **Store locator:** enter "Zip code or City, State" → click "Search" → results not verified (no location was searched).
- **Sign-in / BlueRewards:** dialog "Claim Your BlueRewards" appears on every fresh page load → click "SIGN IN" or "CREATE AN ACCOUNT" (not used) or close with ×.
- **Footer newsletter:** enter email → click "SIGN UP" (not filled in during observation).
- **Checkout / bag:** not used during observation; flow not verified.
- **Header search:** box "What can we help you find?" — not used during observation.

## 10. RESPONSIVE

- Observation was done on desktop. Mobile/tablet layout is not verified — do not guess it.

## 11. WHAT IS NOT THERE

- No loader observed.
- No video on the homepage or any other page opened.
- No cookie banner appeared.
- No sign-up form filled in, no sign-in, no checkout used.
- No verified slide-4 headline (the polaroid slide is shown without an invented headline).

## 12. WHAT IS STILL UNCERTAIN

- Loader text/percentage/duration (nothing was seen); loader duration not verified.
- No video; no cookie-banner text (none appeared, preferences panel not opened).
- The exact total brand count (long A–Z list, not counted).
- The exact hero slide-4 headline (the heading "CARE TO INDULGE?" appeared in an early full-text extraction, but the DOM view while stepping through the carousel lagged one slide behind the screenshot, so it is not fully confirmed).
- Scroll-reveal duration.
- Store-locator results (no location was searched).
- Anything behind sign-in, checkout, or the email/text sign-up form, none of which was used.
- Mobile/tablet layout.
- Hex values are visual estimates, not values from the stylesheet.

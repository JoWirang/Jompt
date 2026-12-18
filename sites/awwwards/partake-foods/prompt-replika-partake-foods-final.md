# FINAL PROMPT — Replica of Nori Pantry Press (1:1)

- Website: https://noripantrypress.example
- Site type: Online store / e-commerce (allergen-free cookies)
- Observation date: Thursday 26 Nov 2026, ~06:59–07:09 +03 (Asia/Riyadh), desktop browser 1919×998, live observation by Agot
- Single source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch7-2026-11-26.md`, section "1. Nori Pantry Press"
- Site number: #31, batch 7, 2145-template project
- Note: hex values are visual estimates, not values from the stylesheet. All animation durations are "tidak tercatat" (not recorded) unless stated otherwise. Anything unverified is written honestly as unverified / not recorded — never invented.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to be exactly 1:1 with the original.

## GOAL

Rebuild Nori Pantry Press (https://noripantrypress.example) so it is EXACTLY 1:1 with the original site — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "fixing" anything.

## GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Do not fix typos in the original.
4. Do not change numbers, prices, or dates. "$34.99" stays "$34.99".
5. Do not add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
6. Do not change the interaction model. If the original shows all rows at once, do not make it an accordion. If the original is a click carousel, do not make it scroll-pinned.
7. Do not move elements. A date that belongs to one section stays in that section, not in the footer.
8. If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it in the UNCERTAIN section.

## 1. IDENTITY

- Site name: Nori Pantry Press
- URL: https://noripantrypress.example
- Site type: Online store / e-commerce — allergen-free cookies (top 9 allergen-free)
- Observation date: 26 Nov 2026
- No purchase, sign-in, or form submission happened during observation. No consent/cookie button was clicked.

## 2. SITEMAP

Multi-page site. Pages to replicate: homepage + Crunchy Chocolate Chip product page + About + Contact.

- Homepage — https://noripantrypress.example
- Shop / product listing — https://noripantrypress.example — "Full LineUp – Nori Pantry Press" (same 15 products as the homepage slider)
- Product page — https://noripantrypress.example — "Crunchy Chocolate Chip – Nori Pantry Press"
- About / Our Story — https://noripantrypress.example — "About Nori Pantry Press – Nori Pantry Press" (from menu "ABOUT US")
- Contact — https://noripantrypress.example — "Contact Us – Nori Pantry Press" (from footer "CONTACT US")
- Pages named in the menu/footer but NOT opened during observation: FAQ, BLOG. Do not invent their content; only their names are recorded in §12.

## 3. COLOUR PALETTE

Visual estimates from screenshots:

- Magenta (announcement bar): approx. #D63384 — announcement bar at the top of every page.
- Blue (logo "Nori Pantry Press", accents): approx. #1E4FD8 — header logo, blue Crunchy Chocolate Chip product box.
- Dark blue (footer): approx. #0B2A5B — footer background.
- Yellow (hero): approx. #F5C518 — yellow tiled surface in the hero image.
- White: main page background.
- Dark / black: body text.
- Fixed "GET 30% OFF" button: white button at bottom-left of every page.

## 4. TYPOGRAPHY

- Display font: bold sans-serif, large capital headings ("Nori Pantry Press in Daily Sweetness", section titles, large "Nori Pantry Press" in the footer). Weight: bold (observed).
- Body font: regular sans-serif for paragraph and product description text.
- Headings copy the exact capitalisation of the verbatim text in §7 — do not change it.
- Alignment: hero and section headings left-aligned (observed).

## 5. GENERAL LAYOUT

- Full-width with a content container; one-row header (logo left, hamburger "Menu", "SHOP", "FIND IN STORE", Search, "CART" right).
- Magenta announcement bar above every page.
- Sections in the order given in §6; a long e-commerce page.
- Corner radius: small / slightly rounded on buttons and cards (observed); no exact value claimed.
- Product and hero images are still images; in this replica they are replaced by labelled CSS/gradient placeholders (no images at all — per Jo's order of 25 Nov 2026, previews are no longer generated; all visuals use labelled placeholders, not images).

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (top to bottom)

1. Magenta announcement bar
2. Header (logo "Nori Pantry Press", "Menu", "SHOP", "FIND IN STORE", Search, "CART")
3. Hero — "Nori Pantry Press in Daily Sweetness" + "EXPLORE FLAVORS"
4. Marquee strip — "DELICIOUS • WHOLESOME • INCLUSIVE •" (repeating)
5. "All the Tasties, None of the FOMO" — product slider + "SHOP YOUR DAILY SNACK ROTATION"
6. "11,000+ Retailers Are Totally Sweet On Us" + "FIND US IN STORE"
7. "Leave No Taste Buds Behind" — "NOW MORE MOUTHS THAN EVER CAN Nori Pantry Press"
8. "A Recipe For Inclusivity" + "LEARN MORE"
9. "Certified Tasty" — review carousel (3 slides)
10. "Daily Dimple-Popping Joy" + "FOLLOW US @Nori Pantry Press" + social links
11. Repeating strip — "SWEET TREAT • SWEETER MISSION •" (repeating)
12. Dark blue footer + newsletter "ARE YOU READY TO Nori Pantry Press?" + credits
13. Fixed "GET 30% OFF" button (bottom-left, every page)
14. Black Friday pop-up (appears after reload, over the homepage)

### 6.2 Shop / listing — /collections/full-lineup

1. Headings "The Superstar of The Snack Shelf", "The Full Lineup"
2. Category menu "FULL LINEUP", "COOKIES", "MINI COOKIES", "GRAHAMS", "VANILLA WAFERS", "TEENY TINY"
3. Link text "TOP 9 ALLERGEN-FREE COOKIES THAT BRING EVERYONE TO THE TABLE"
4. The same 15 products as the homepage slider (no prices)
5. Closing heading "With Baked-In Scrumptiousness + Allergy-Consciousness"

### 6.3 Product page — Crunchy Chocolate Chip

1. Heading "Crunchy Chocolate Chip"
2. Static product photo (blue box, "NOW EVEN TASTIER!", "NET WT. 5.5 OZ (156g)") + side badges "WHOLESOME INGREDIENTS", "THOUGHTFULLY DELICIOUS", "NON GMO"
3. Price: "Regular price $34.99 USD" for 6 Boxes (selected by default); "$65.99 USD" after selecting "12 Boxes" — in the build, write prices as "$34.99" / "$65.99" (without the word "USD", per the ban on "USD" in the build)
4. "Size: 6 Boxes / 12 Boxes"; "QUANTITY" 1 with − / + buttons; "ADD TO CART" button
5. Accordion: "DESCRIPTION", "INGREDIENTS", "NUTRITION FACTS", "CERTIFICATIONS" (only DESCRIPTION was opened during observation)
6. Description (verbatim, see §7.3), "Taste Bud Inclusive", "ALL Nori Pantry Press PRODUCTS ARE FREE OF THE TOP 9 ALLERGENS."
7. Review quote "AUNT SUSIE" (verbatim, see §7.3)
8. Section "Snacktime Starts Here" showing the same product

### 6.4 About — /pages/about

1. Heading "It Was Never Just About Cookies"
2. Opening text (verbatim, see §7.4)
3. Photo of Denise and her daughter Vivi baking in the kitchen (labelled placeholder in the replica)
4. Timeline 2016–TODAY (verbatim, see §7.4)
5. Closing heading "A for Allergy Friendly. OMG for Flavor." + closing text

### 6.5 Contact — /pages/contact

1. Heading "Contact Us"
2. "Questions? Concerns? We'd love to hear from you!"
3. Form heading "Contact form", fields "NAME", "EMAIL *", "PHONE NUMBER", "COMMENT", button "Send"
4. No email address, phone number, or postal address on this page.

## 7. PER SECTION

### 7.1 Announcement bar

- Verbatim text: "ANNOUNCING GIRL SCOUT SPARKABLES™ - AVAILABLE JAN 2027"
- Magenta background, at the top of every page.

### 7.2 Header and menu

- Blue logo "Nori Pantry Press" (left); hamburger button "Menu"; "SHOP", "FIND IN STORE", Search (magnifier icon), "CART" (shopping bag icon). No other menu items before the menu is opened.
- Open menu: "PRODUCTS", "ABOUT US", "FAQ", "BLOG", plus category tiles "COOKIES", "MINI COOKIES", "VANILLA WAFERS", "GRAHAMS", "TEENY TINY".

### 7.3 Homepage — section detail

**Hero:** large heading "Nori Pantry Press in Daily Sweetness"; button/link "EXPLORE FLAVORS". No hero subtext in the page text. Hero image: two chocolate chip cookies and crumbs on a yellow tiled surface, with badges "ALWAYS GLUTEN FREE" and "SAFE FOR SCHOOL". Still image, not a video.

**Marquee 1:** "DELICIOUS • WHOLESOME • INCLUSIVE •" (repeating).

**"All the Tasties, None of the FOMO":** product slider with "Slide left" (disabled at the start) and "Slide right" buttons, link "SHOP YOUR DAILY SNACK ROTATION". Products, in order:

1. "Teeny Tiny Crunchy Chocolate Chip"
2. "Soft Baked Lemon"
3. "Classic Grahams"
4. "Crunchy Chocolate Chip"
5. "Vanilla Wafers"
6. "Soft Baked Snickerdoodle"
7. "Soft Baked Chocolate Chip"
8. "Crunchy Ginger Snap"
9. "Mini Confetti Crunchy Cookies"
10. "Mini Wafers & Grahams — Sold out" (label "10 SNACK PACKS")
11. "Mini Crunchy Chocolate Chip" ("10 SNACK PACKS")
12. "Teeny Tiny Chocolate Chip" ("5 SNACK PACKS")
13. "Mini Chocolate Chip & Mini Confetti" ("12 SNACK PACKS")
14. "Mini Chocolate Chip & Grahams" ("12 SNACK PACKS")
15. "Girl Scout Sparkables™"

Every card shows "Vendor:" with no vendor name and NO price. Honest anomaly: product cards show an empty "Vendor:" + no price in the listing/slider — replica: the same, no price in the listing, price only on the product page ($34.99 / $65.99 for Crunchy Chocolate Chip 6/12 Boxes).

**"11,000+ Retailers Are Totally Sweet On Us":** retailer logos/images "Kroger", "Target", "Whole Nori Pantry Press", "Walmart", "Thrive Market"; link "FIND US IN STORE".

**"Leave No Taste Buds Behind":** text "NOW MORE MOUTHS THAN EVER CAN Nori Pantry Press". Images labelled "Top Cookie", "Middle Cookie", "Bottom Cookie", "Crumbs", "Crumb 1/2/3", "Badge 1–4".

**"A Recipe For Inclusivity":** text starting "Nori Pantry Press was founded by a mom on a mission to give her sweet daughter a FOMO-free treat that's allerg…" (truncated in the captured page text); link "LEARN MORE".

**"Certified Tasty":** review carousel with "Previous slide" / "Next slide" buttons and "Slide 1", "Slide 2", "Slide 3" buttons. Visible quotes (truncated in the captured page text, copied as-is):

- "These are so good it's insane. The perfect crunch, the right amount of sweetness, and the chocolate…" — ASHLEY M.
- "I happened to come across these while shopping and now we're obsessed! my husband has every allergy…" — EMILY K.
- "These are a great allergy free version of the stuff I grew up with. Perfect for my son's school lun…" — SARAH M.

**"Daily Dimple-Popping Joy":** link "FOLLOW US @Nori Pantry Press" (Nori Pantry Press Instagram); social links "Instagram", "TikTok", "Facebook", "Pinterest".

**Repeating strip:** "SWEET TREAT • SWEETER MISSION •" (repeating).

**Footer (dark blue, large "Nori Pantry Press" heading):** links "SHOP ALL", "FIND IN STORE", "CONTACT US", "BLOG", "TERMS & CONDITIONS", "PRIVACY", "AUTHORIZED RESELLER POLICY", "SHIPPING & RETURNS"; newsletter heading "ARE YOU READY TO Nori Pantry Press?" with text "Be the first to know about new flavors, special offers, and all things delicious - straight to your inbox.", textbox "EMAIL" (required) and button "Subscribe"; six footer icons labelled "Footer icon 1–6" (social/certification icons, no visible text label). Bottom credits: "DESIGN: WONDERKIND", "DEVELOPMENT: HAS MERIT STUDIO". Fixed white "GET 30% OFF" button at bottom-left of every page; not clicked during observation.

**Product page — description verbatim (DESCRIPTION, the only accordion opened):**

"NEW RECIPE! Now Seed Oil Free" — "A classic, reimagined. Nori Pantry Press's Crunchy Chocolate Chip Cookies deliver everything you love about the iconic treat—rich, dairy-free chocolate chips and a crave-worthy crisp in every bite. Perfect for dunking in milk, topping your favorite dairy-free ice cream, or sneaking straight from the box (we won't judge). As always, they're gluten-free, vegan, non-GMO, and free of the top 9 allergens—so you can join in the cookie joy, worry-free."

Also: "Taste Bud Inclusive" and "ALL Nori Pantry Press PRODUCTS ARE FREE OF THE TOP 9 ALLERGENS."

Product page review quote (verbatim): "I TRIED THIS PRODUCT WITH MY FAMILY AND THEY ATE THE WHOLE BOX IN LESS THAN 3 MINUTES. I HONESTLY DIDN'T EXPECT THEM TO BE THAT GOOD. EVERY KID GAVE THEM A THUMBS UP AND EVEN MY PICKY FATHER LIKED THEM! — AUNT SUSIE"

Section "Snacktime Starts Here" shows the same product.

### 7.4 About — text and timeline (verbatim)

- Heading: "It Was Never Just About Cookies"
- "Nori Pantry Press was born from love, necessity, and a big idea: SAFE SNACKS FOR ALL. The journey? Equal parts sweet, scrappy, and game-changing."
- Photo of Denise and her daughter Vivi baking in the kitchen.
- Timeline:
  - 2016 — Denise's daughter Vivi was diagnosed with a life-threatening food allergy; Denise started Nori Pantry Press while working full-time.
  - 2017 — left her corporate job, launched a Kickstarter, three crunchy cookie flavours, selling from her car to NYC grocers.
  - 2018 — bootstrapped (maxed credit cards, emptied 401(k), sold engagement ring); cookies entered Whole Nori Pantry Press Market.
  - 2019 — after 86 rejections, Marcy Venture Partners (co-founded by Jay-Z) invested $1M and led the seed round; Denise became the first Black woman to raise more than $1M for a packaged food company.
  - 2020–2022 — Black Futures Fellowship for HBCU students in CPG; certified B Corp.
  - 2023–2024 — Classic Grahams, "the first top 9 allergen-free graham cracker"; full-size and mini Vanilla Wafers.
  - TODAY — "Nori Pantry Press is now in 11,000+ stores".
- Closing heading: "A for Allergy Friendly. OMG for Flavor." — "Now more mouths than ever before can Nori Pantry Press in daily sweetness… Nori Pantry Press is irresistibly delicious and FREE from the top 9 allergens."

### 7.5 Price / currency

- The only real prices seen on this visit are on the product page: "$34.99 USD" for 6 Boxes and "$65.99 USD" for 12 Boxes of Crunchy Chocolate Chip. In the build, write prices as "$34.99" / "$65.99" (without the word "USD", per the ban on "USD" in the build).
- No other $ prices. The homepage product slider and the Full Lineup listing show NO price — only product name, empty "Vendor:", and snack-pack count.
- No currency selector anywhere, and no subscription price: the product page only offers "Size" (6 Boxes / 12 Boxes), "QUANTITY", and "ADD TO CART".

## 8. COMPONENTS & INTERACTIONS

### §8A — Individual movements

§8A summary: Documented: 14 movements. Not observed: 18 movements/elements. Not on the site: 7 elements.

| No. | Gerakan / Elemen | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Product slider — tombol "Slide right" | Klik "Slide right" | Slider produk bergeser ke produk berikutnya | tidak tercatat | V |
| V2 | Product slider — tombol "Slide left" | Klik "Slide left" | Slider bergeser ke produk sebelumnya; disabled di awal | tidak tercatat | V |
| V3 | Review carousel — tombol "Next slide" | Klik "Next slide" | Carousel review maju ke slide berikutnya | tidak tercatat | V |
| V4 | Review carousel — tombol "Previous slide" | Klik "Previous slide" | Carousel review mundur ke slide sebelumnya | tidak tercatat | V |
| V5 | Review carousel — tombol "Slide 1" / "Slide 2" / "Slide 3" | Klik tombol slide | Carousel melompat ke slide yang dipilih | tidak tercatat | V |
| V6 | Marquee "DELICIOUS • WHOLESOME • INCLUSIVE •" | Muat halaman | Teks berulang bergerak horizontal | 24s linear infinite (marquee normal) | V |
| V7 | Marquee "SWEET TREAT • SWEETER MISSION •" | Muat halaman | Teks berulang bergerak horizontal | 24s linear infinite (marquee normal) | V |
| V8 | Menu — tombol hamburger "Menu" | Klik "Menu" | Menu terbuka: "PRODUCTS", "ABOUT US", "FAQ", "BLOG" + tile "COOKIES", "MINI COOKIES", "VANILLA WAFERS", "GRAHAMS", "TEENY TINY" | 200ms ease (transform + visibility, --duration-default) | V |
| V9 | Pop-up Black Friday — tombol close X | Klik X | Pop-up "BLACK FRIDAY IS HERE" tertutup | tidak tercatat | V |
| V10 | Halaman produk — pilihan Size "6 Boxes" / "12 Boxes" | Klik "6 Boxes" / "12 Boxes" | Harga tampil berubah: 6 Boxes $34.99, 12 Boxes $65.99 | tidak tercatat | V |
| V11 | Halaman produk — QUANTITY − / + | Klik − / + | Jumlah berubah dari 1 | tidak tercatat | V |
| V12 | Halaman produk — accordion "DESCRIPTION" | Klik "DESCRIPTION" | Panel deskripsi terbuka (satu-satunya accordion yang dibuka saat observasi) | tidak tercatat | V |
| V13 | Gambar termuat progresif | Load pertama | Gambar termuat progresif | tidak tercatat | V |
| V14 | Tombol tetap "GET 30% OFF" | Terlihat di kiri bawah setiap halaman | Tombol putih tetap tampil di kiri bawah (tujuan tidak terverifikasi; replika: membuka pop-up yang sama) | tidak tercatat | V |
| B1 | Accordion "INGREDIENTS" | Klik "INGREDIENTS" | Membuka/menutup panel — tidak dibuka saat observasi | tidak tercatat | B |
| B2 | Accordion "NUTRITION FACTS" | Klik "NUTRITION FACTS" | Membuka/menutup panel — tidak dibuka saat observasi | tidak tercatat | B |
| B3 | Accordion "CERTIFICATIONS" | Klik "CERTIFICATIONS" | Membuka/menutup panel — tidak dibuka saat observasi | tidak tercatat | B |
| B4 | Form newsletter footer — tombol "Subscribe" | Klik "Subscribe" | Perilaku submit — tidak diisi/dikirim saat observasi | tidak tercatat | B |
| B5 | Pop-up Black Friday — tombol "SAVE 30%" | Klik "SAVE 30%" | Perilaku submit email — tidak diisi/dikirim saat observasi | tidak tercatat | B |
| B6 | Pop-up Black Friday — pemicu muncul | Load / reload halaman | Apakah muncul di setiap kunjungan pertama atau hanya setelah delay/reload — tidak terverifikasi | tidak tercatat | B |
| B7 | Tombol tetap "GET 30% OFF" — tujuan | Klik tombol | Tujuan/form yang dibuka — tidak diklik, tidak terverifikasi | tidak tercatat | B |
| B8 | Tombol "ADD TO CART" | Klik "ADD TO CART" | Perilaku cart — tidak diklik saat observasi | tidak tercatat | B |
| B9 | Ikon Search | Klik ikon Search | Perilaku pencarian — tidak diuji | tidak tercatat | B |
| B10 | "CART" (ikon tas) | Klik "CART" | Perilaku cart — tidak diuji | tidak tercatat | B |
| B11 | Link "EXPLORE FLAVORS" | Klik "EXPLORE FLAVORS" | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B12 | Link "SHOP YOUR DAILY SNACK ROTATION" | Klik link | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B13 | Link "LEARN MORE" (A Recipe For Inclusivity) | Klik "LEARN MORE" | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B14 | Link "FIND IN STORE" / "FIND US IN STORE" | Klik link | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B15 | Link sosial / "FOLLOW US @Nori Pantry Press" | Klik link | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B16 | Auto-rotation product slider / review carousel | Waktu berlalu | Apakah berputar otomatis — tidak teramati selama kunjungan singkat | tidak tercatat | B |
| B17 | Hover effect | Hover | Efek hover — tidak diuji | tidak tercatat | B |
| B18 | Perilaku header saat scroll / scroll-reveal | Scroll | Apakah header fixed/menyusut; timing reveal — tidak diukur | 600ms cubic-bezier(0, 0, .3, 1) (scroll-trigger --animation-fade-in/slide-in) | B |
| X1 | Loader / preloader | — | Tidak ada loader di load pertama maupun 2 reload | — | X |
| X2 | Elemen video / autoplay / kontrol play | — | Tidak ada video di homepage, listing, produk, About, Contact | — | X |
| X3 | Banner cookie / consent | — | Tidak ada banner cookie di halaman mana pun yang dikunjungi | — | X |
| X4 | Currency selector | — | Tidak ada currency selector di halaman mana pun | — | X |
| X5 | Opsi subscription / harga subscription | — | Halaman produk hanya Size, QUANTITY, ADD TO CART — tanpa subscription | — | X |
| X6 | Harga di kartu produk listing / slider homepage | — | Kartu hanya nama, "Vendor:" kosong, jumlah snack-pack — tanpa harga | — | X |
| X7 | Email / telepon / alamat pos di halaman Contact | — | Tidak ada email, telepon, atau alamat pos di halaman Contact | — | X |

Note on §8A: V = documented (observed in the inspection report), B = not observed, X = not on the site. All durations are "tidak tercatat" because no carousel, reveal, or rotation duration was measured during observation.

## 9. FLOWS

- Black Friday pop-up: appears after reload → heading "BLACK FRIDAY IS HERE", text "Get 30% off sitewide* and stock up on all your favorites before they sell out. Use code BFCM30 at checkout.", textbox "EMAIL", button "SAVE 30%", close X button (clicked only to close it). Small print: "*Code applies to full-price products only. Excludes Gift Cards, Girl Scout Sparkables™, Mini Wafers & Grahams, and Snack Pack Bundles. Can't be combined with other offers. Valid 11/25 – 12/1."
- Product page: choose Size 6/12 Boxes → price changes → adjust QUANTITY −/+ → click "ADD TO CART" (not clicked during observation; cart behaviour unverified).
- Footer newsletter: enter "EMAIL" (required) → click "Subscribe" (not filled/sent during observation).
- Contact form: enter "NAME", "EMAIL *", "PHONE NUMBER", "COMMENT" → click "Send" (not filled/sent during observation).
- Checkout, cart, payment, shipping cost, delivery time, subscription options: unverified.

## 10. RESPONSIVE

- Only the desktop viewport 1919×998 was observed.
- Mobile and tablet layout and responsive behaviour: unverified — do not guess, do not fill in with assumptions.

## 11. WHAT IS NOT THERE

- No loader/preloader on the first load or on 2 reloads.
- No video on the homepage, shop listing, product page, About, or Contact. Hero and product visuals are still images.
- No cookie/consent banner on any page.
- No currency selector; no subscription price.
- No price on homepage slider / listing product cards — only name, empty "Vendor:", snack-pack count.
- No email/phone/postal address on the Contact page.
- No separate homepage-only footer (the reported footer is the same site-wide footer).

## 12. WHAT IS UNCERTAIN

- Loader duration: not recorded; no loader was visible at all, so its existence, appearance, and duration can only be confirmed through its absence in post-load screenshots.
- Whether the Black Friday pop-up appears on every first visit or only after a delay/reload, and what the "GET 30% OFF" button opens: unverified (the button was not clicked). Replica: the "GET 30% OFF" button opens the same pop-up — honestly recorded as a replica choice, not a verified fact.
- Mobile, tablet, and responsive behaviour: unverified (desktop viewport only).
- Checkout, cart, payment, shipping cost, delivery time, and subscription options: unverified (nothing was added to the cart; no checkout was visited).
- Anything behind sign-in or an account: unverified (no sign-in was attempted).
- Video: no video was visible, but video elsewhere on the site (e.g. Blog, FAQ) cannot be ruled out — those pages were not opened.
- The bottom copyright line of the homepage footer and the identity of the six footer icons: not fully verified in screenshots; footer link text as listed in §7.
- Prices of products other than Crunchy Chocolate Chip (6/12 Boxes): unverified — the listing and homepage show no prices.
- Carousel auto-rotation, scroll-reveal timing, and hover effects: durations not recorded; not measured.
- FAQ and Blog pages (named in the menu/footer) were not opened.
- The "A Recipe For Inclusivity" text and the "Certified Tasty" review quotes are truncated in the captured page text (marked "…" in the report) — copied as-is with the same truncation.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://noripantrypress.example — dicek terminal 27 Nov 2026, homepage 356.684 byte, CSS 36 file, total 237.340 karakter.
- Font: heading "Bunch-Bold", body "Gilroy-Medium", accent/subheading "Toroka-CondensedBold", plus "Toroka-Black". File woff2: Bunch-Bold.woff2, Gilroy-Medium.woff2, Toroka-CondensedBold.woff2, Toroka-Black.woff2.
- Warna token: --color-beige rgb(255, 246, 235); --color-blue-1 rgb(0, 85, 155); --color-blue-2 rgb(130, 216, 231); --color-magenta-1 rgb(190, 0, 139).
- Elemen utama: menu drawer `transition: transform var(--duration-default) ease, visibility var(--duration-default) ease` (200ms); hero heading `h2.banner__heading.hxxl` font-size min(6vw, 106px) desktop, 10vw HP; H1 di HTML mentah adalah logo header (`<h1 class="header__heading">`); tidak ada inline style transition di HTML.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Menu drawer buka/tutup (transform + visibility) | 200ms | ease | CSS component-menu-drawer.css, --duration-default: .2s |
  | Submenu buka (animateMenuOpen) | 200ms | ease | CSS base.css, --duration-default: .2s |
  | Announcement bar slide | 250ms | ease | CSS base.css, --duration-announcement-bar: .25s |
  | Marquee normal (strip "DELICIOUS…" dan "SWEET TREAT…") | 24s | linear infinite | CSS section-marquee.css, animation: marquee 24s linear infinite |
  | Marquee slow (strip logo) | 60s | linear infinite | CSS section-marquee.css, .marquee--slow animation-duration: 60s |
  | Scroll-trigger fade-in / slide-in | 600ms | cubic-bezier(0, 0, .3, 1) (--ease-out-slow) | CSS base.css, --animation-fade-in / --animation-slide-in, --duration-extra-long: .6s |
  | slideIn keyframe | 800ms | cubic-bezier(.25,.46,.45,.94) | CSS base.css |
  | slideDown keyframe | 600ms | cubic-bezier(.25,.46,.45,.94) | CSS base.css |
  | fadeIn / drawerTabFadeIn | 300ms | ease | CSS base.css |
  | categoryFadeIn | 420ms | ease-out | CSS base.css |
  | slideInFromBottom / slideInFromTop | 300ms | ease-out | CSS base.css |
  | animateAmbient | 30s | linear infinite | CSS base.css |
  | Token durasi: short 100ms, default 200ms, announcement 250ms, medium 300ms, long 500ms, extra-long 600ms, extra-longer 750ms, extended 3s | — | — | CSS base.css |
  | Easing tersering: ease (93x), cubic-bezier(.4,0,.2,1) (8x), cubic-bezier(.25,.46,.45,.94) (5x) | — | — | CSS (semua file) |
- Layout & mobile: page-width --page-width: 190rem (= 1900px); breakpoint 750px / 990px; hero heading .hxxl font-size min(6vw, 106px) desktop, 10vw HP, line-height 1; radius tersering 8px; prefers-reduced-motion ada (8 aturan).
- Yang BELUM TERAMATI: durasi transition product slider / review carousel (scroll-snap + scroll-behavior:smooth, tanpa durasi transition di CSS); durasi accordion (tidak ada transition di CSS untuk konten accordion); durasi pop-up Black Friday (tidak ada aturan CSS popup di file yang didownload); durasi cart drawer / ADD TO CART (tidak ada transition di CSS); durasi auto-rotation carousel (tidak ada interval autoplay di CSS); durasi hover per elemen (transition generik .2s/.3s ease ada di CSS tapi tidak terikat ke elemen tertentu).

## BUILD

Build the site ONLY from this specification. Do not open the original site again to add anything beyond the specification. Build the homepage + product page + About + Contact as separate HTML files sharing one external stylesheet and one external JavaScript file. No inline scripts. No `<video>` element. No preview images — all visuals are labelled CSS/gradient placeholders. In the build, write prices as "$34.99" / "$65.99" (do not write "USD" in the build).

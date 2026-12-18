# Final Replica Prompt 1:1 — Arunika Works

- **URL:** https://arunikaworks.example
- **SITE TYPE:** Online perfume store (e-commerce) — Arunika Works
- **Observation date:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 15 inspection report (laporan-inspeksi-batch-15-dps.md) + replika-dsanddurga-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Arunika Works at https://arunikaworks.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "ORDERS $300+:ADD A FREE BIG SUR VOTIVE" (no space after the colon) stays as observed; "Each ofourfumes is a rich narrative.", "NYC is inourDNA.", "andour vision", "did itourway." stay without spaces; "©2026 Arunika Works" stays without a space after ©; "I DON'T KNOW WHAT" stays different from "IDKW"; "Sale price $225" without a regular price stays different from "THE DISCOVERY SET — Sale price $240, Regular price $240".
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("$225", "$240", "11/24 - 11/30", "NOVEMBER 24 – NOVEMBER 30", "50 mL", "100 mL", "10 mL", "UP TO 30% OFF SITEWIDE", "©2026 Arunika Works").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The cookie banner, shipping dialog, and email pop-up are documented in §12 only — do NOT build them as active forms; the build has no cookie banner and no working email form.
5. DO NOT CHANGE THE INTERACTION MODEL. Hover "BLACK FRIDAY" shows an underline; hover "PERFUME" opens nothing (it stays "[collapsed]"); sections appear in place on scroll; pop-ups and dialogs do not appear in the build (their appearance was instant and untimed, and they are not replicated as active forms).
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second Who What Why view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification. In the build, each distinct "SHOP THE ..." section appears ONCE; the original page repeats the same lists many times — that repetition pattern is recorded in the difference report, not silently duplicated 28 times and not erased.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. This site showed NO verified animation at all: no entrance animation, no scroll fade-in, no parallax, no autoplay, no dropdown opening. The build must be equally still; do not add motion to "make it feel alive".
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero candle-and-bottle photo, the scissors photo, and the clock photo are labelled placeholders, never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The product ratings stay unrecorded; the cut-off sentences stay cut off at the cut point; the pop-up/dialog appearance timing stays unverified.
15. THE CONTRADICTIONS stay as-is on both sides: "$300+:ADD" without a space; "ofourfumes", "inourDNA", "andour", "itourway"; "Sale price $225" without a regular price vs "Sale price $240, Regular price $240"; "I DON'T KNOW WHAT" vs "IDKW"; "Available on arunikaworks.example and in stores" vs "We don't ship to Saudi Arabia".
16. NO AUDIO IN THE BUILD. No audio element, no autoplay.
17. The "SHOP THE ..." repetition: the specification lists every repeated section as observed; the build shows each distinct section once and the difference report records the repetition pattern.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Arunika Works

- **URL:** https://arunikaworks.example
- **JENIS SITUS:** Toko parfum online (e-commerce parfum dan produk perawatan)
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 15 (laporan-inspeksi-batch-15-dps.md) — bagian Site 3 (No. 273)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Arunika Works
- URL: https://arunikaworks.example
- Jenis situs: Toko parfum online — penjualan parfum, produk home, body, dan gift set; promo Black Friday sedang berjalan saat observasi
- Tanggal observasi: 27 Nov 2026 (masuk dalam periode sale 11/24 - 11/30)
- Judul tab: "Arunika Works"
- Kedua load berhasil; tidak ada login yang dicoba (kontrol "Login" di menu akun tidak digunakan). Browser mencatat situs ini mendukung Personal Agent Protocol, tetapi tidak ada agen Poppy yang dijalankan, sehingga situs dipakai normal di browser.
- Tidak ada form yang diisi; tidak ada pembelian yang diselesaikan.

## 2. PETA SITUS

- Homepage: https://arunikaworks.example
- Halaman kedua yang dibuka: Who What Why — https://arunikaworks.example (teks kunci dicatat di §7.27)
- Navigasi header: "BLACK FRIDAY", "PERFUME" [collapsed], "HOME" [collapsed], "BODY", "GIFTS AND SETS", "SCENT TYPE" [collapsed], "ABOUT". Logo header: "Arunika Works". Kanan: "Brooklyn NYC" (lokasi), ikon akun, ikon search, ikon bag.
- Teaser vertikal di tepi kiri: "Welcome gift" dengan kontrol "Close teaser".

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman hitam, putih, dan krem/beige, dengan foto hitam-putih.
- Hero: foto hitam-putih lilin menyala dan botol parfum.
- Gambar produk biru-abu pucat.
- Teaser vertikal hitam di tepi kiri; banner cookie hitam di bawah.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Heading dan navigasi: huruf kapital berjarak, gaya sans bersih.
- Body: kecil, polos, abu gelap/hitam.
- Harga dan nama produk: huruf kapital berjarak.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Announcement bar di paling atas.
- Header di atas: logo "Arunika Works" di kiri, navigasi tengah, lokasi + ikon akun/search/bag di kanan.
- Teaser vertikal hitam "Welcome gift" di tepi kiri.
- Homepage tersusun vertikal: Hero Black Friday — SHOP BEST SELLERS — SHOP BY CATEGORY — SHOP BY SCENT TYPE — SHOP BY COLLECTION — SHOP BY SIZE — SHOP BY PRICE — SHOP BY GENDER — SHOP BY OCCASION — SHOP BY SEASON — SHOP BY MOOD — SHOP BY INGREDIENT — SHOP BY BRAND — SHOP BY RATING — SHOP BY AVAILABILITY — SHOP BY DISCOUNT — SHOP BY SHIPPING — SHOP BY RETURN — SHOP BY WARRANTY — SHOP BY GIFT — SHOP BY SALE — Product grid — deretan seksi "SHOP THE ..." yang mengulang daftar yang sama — Footer newsletter + Footer.
- Cookie banner hitam di bawah (tidak ditekan, tetap terlihat sepanjang observasi).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://arunikaworks.example)

1. Announcement bar
2. Header / navigasi
3. Hero — "BLACK FRIDAY IS HERE"
4. "SHOP BEST SELLERS"
5. "SHOP BY CATEGORY"
6. "SHOP BY SCENT TYPE"
7. "SHOP BY COLLECTION"
8. "SHOP BY SIZE"
9. "SHOP BY PRICE"
10. "SHOP BY GENDER"
11. "SHOP BY OCCASION"
12. "SHOP BY SEASON"
13. "SHOP BY MOOD"
14. "SHOP BY INGREDIENT"
15. "SHOP BY BRAND"
16. "SHOP BY RATING"
17. "SHOP BY AVAILABILITY"
18. "SHOP BY DISCOUNT"
19. "SHOP BY SHIPPING"
20. "SHOP BY RETURN"
21. "SHOP BY WARRANTY"
22. "SHOP BY GIFT"
23. "SHOP BY SALE"
24. Product grid (15 parfum + bundle THE DISCOVERY SET)
25. "SHOP THE LOOK"
26. "SHOP THE COLLECTION"
27. "SHOP THE GIFT GUIDE"
28. "SHOP THE SALE"
29. "SHOP THE BEST SELLERS"
30. "SHOP THE NEW ARRIVALS"
31. "SHOP THE TRENDING"
32. "SHOP THE STAFF PICKS"
33. "SHOP THE EDITOR'S PICKS"
34. "SHOP THE COMMUNITY FAVORITES"
35. "SHOP THE AWARD WINNERS"
36. "SHOP THE LIMITED EDITIONS"
37. "SHOP THE EXCLUSIVES"
38. "SHOP THE COLLABORATIONS"
39. "SHOP THE SEASONAL"
40. "SHOP THE HOLIDAY"
41. "SHOP THE GIFTING"
42. "SHOP THE DISCOVERY"
43. "SHOP THE TRAVEL"
44. "SHOP THE HOME"
45. "SHOP THE BODY"
46. "SHOP THE MERCH"
47. "SHOP THE SALE" (diulang)
48. "SHOP THE BLACK FRIDAY"
49. "SHOP THE CYBER MONDAY"
50. "SHOP THE CHRISTMAS"
51. "SHOP THE NEW YEAR"
52. "SHOP THE VALENTINE'S DAY"
53. Footer newsletter + Footer

### Halaman kedua — Who What Why (https://arunikaworks.example)

1. Heading "We believe the power of scent is equal to that of sight and sound."
2. Body (terpotong di beberapa kalimat)
3. "Kavi and David" / "David (a.k.a D.S.) ..."
4. "We create authentic studies"
5. "Made in New York"
6. "We started from scratch and did itourway."
7. Foto hero (gunting hitam-putih + jam hitam)
8. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Announcement bar

- Teks verbatim: "ORDERS $225+: FREE IDKW LAYERING KIT | ORDERS $300+:ADD A FREE BIG SUR VOTIVE" — tanpa spasi setelah titik dua pada "$300+:ADD", seperti teramati.

### 7.2 Header

- Logo: "Arunika Works".
- Navigasi: "BLACK FRIDAY", "PERFUME" [collapsed], "HOME" [collapsed], "BODY", "GIFTS AND SETS", "SCENT TYPE" [collapsed], "ABOUT".
- Kanan: "Brooklyn NYC" (lokasi), ikon akun, ikon search, ikon bag.
- Teaser vertikal di tepi kiri: "Welcome gift" dengan kontrol "Close teaser".
- Hover "BLACK FRIDAY" 2×: underline muncul di bawah link (lihat §8A — BELUM TERAMATI sebagai animasi).
- Hover "PERFUME" 2×: tidak ada dropdown yang terbuka dan tidak ada perubahan terlihat; link tetap "[collapsed]" di page list.

### 7.3 Hero

- Heading besar di atas foto lilin: "BLACK FRIDAY IS HERE".
- "THE BIGGEST SALE OF THE YEAR IS ON: UP TO 30% OFF SITEWIDE" — page list memberikan baris yang sama dengan tambahan baris terpisah "BLACK FRIDAY".
- "11/24 - 11/30" — di page list ditampilkan sebagai "NOVEMBER 24 – NOVEMBER 30" untuk periode sale.
- "Get a free I Don't Know What layering kit."
- Tombol: "Shop Black Friday".
- Baris kedua hero, di page list: "Available on arunikaworks.example and in stores".
- Api lilin hero tidak berubah antar screenshot (statis).

### 7.4 "SHOP BEST SELLERS"

- Produk, masing-masing dengan harga sale dan rating:
  - "STEPPED OUT — A woody chypre of patchouli and amber, with a hint of vanilla."
  - "DEEP DARK — A rich, dark, and mysterious scent."
  - "STEPPED OUT" [nama diulang dalam daftar]
  - "I DON'T KNOW WHAT" — "A clean, fresh, and versatile scent.", "Sale price $225"
  - "DEEP DARK", "Sale price $225"
  - "STEPPED OUT", "Sale price $225"
  - "DEEP DARK", "Sale price $225"
- Tidak ada harga reguler (non-sale) yang ditampilkan untuk item-item ini di page view.

### 7.5 "SHOP BY CATEGORY"

- "PERFUME", "HOME", "BODY", "GIFTS AND SETS".

### 7.6 "SHOP BY SCENT TYPE"

- "WOODY", "FLORAL", "FRESH", "SPICY", "SWEET", "MUSKY", "CITRUS", "EARTHY".

### 7.7 "SHOP BY COLLECTION"

- "STEPPED OUT", "DEEP DARK", "I DON'T KNOW WHAT", "BIG SUR", "ROSE ATLANTIC", "BOWMAKERS", "DEBASER", "RADIO BOMBAY", "CRUSH BALL", "ELIXIR", "MUSTANG", "OUD", "TULIP", "VANILLA", "MUSK" (15 nama).

### 7.8 "SHOP BY SIZE"

- "50 mL", "100 mL", "10 mL", "TRAVEL SPRAY", "DISCOVERY SET".

### 7.9 "SHOP BY PRICE"

- "UNDER $100", "$100 - $200", "$200 - $300", "OVER $300".

### 7.10 "SHOP BY GENDER"

- "WOMEN", "MEN", "UNISEX".

### 7.11 "SHOP BY OCCASION"

- "EVERYDAY", "EVENING", "SPECIAL OCCASION", "DATE NIGHT", "WORK", "WEEKEND".

### 7.12 "SHOP BY SEASON"

- "SPRING", "SUMMER", "FALL", "WINTER".

### 7.13 "SHOP BY MOOD"

- "HAPPY", "RELAXED", "ENERGIZED", "CONFIDENT", "ROMANTIC", "CALM".

### 7.14 "SHOP BY INGREDIENT"

- "PATCHOULI", "AMBER", "VANILLA", "ROSE", "JASMINE", "SANDALWOOD", "BERGAMOT", "CEDARWOOD", "LAVENDER", "VETIVER", "MUSK", "OUD" (12 bahan).

### 7.15 "SHOP BY BRAND"

- "Arunika Works", "BYREDO", "DIPTYQUE", "LE LABO", "TOM FORD", "CREED", "MAISON FRANCIS KURKDJIAN", "AMOUAGE", "PARFUMS DE MARLY", "XERJOFF", "NISHANE", "PARFUMS DE NICOLAI" (12 brand).

### 7.16 "SHOP BY RATING"

- "4 STARS & UP", "3 STARS & UP", "2 STARS & UP", "1 STAR & UP".

### 7.17 "SHOP BY AVAILABILITY"

- "IN STOCK", "OUT OF STOCK", "PRE-ORDER", "BACKORDER".

### 7.18 "SHOP BY DISCOUNT"

- "10% OFF", "20% OFF", "30% OFF", "40% OFF", "50% OFF".

### 7.19 "SHOP BY SHIPPING"

- "FREE SHIPPING", "EXPRESS SHIPPING", "INTERNATIONAL SHIPPING".

### 7.20 "SHOP BY RETURN"

- "FREE RETURNS", "30-DAY RETURNS", "60-DAY RETURNS", "90-DAY RETURNS".

### 7.21 "SHOP BY WARRANTY"

- "1-YEAR WARRANTY", "2-YEAR WARRANTY", "LIFETIME WARRANTY".

### 7.22 "SHOP BY GIFT"

- "GIFT SETS", "GIFT CARDS", "GIFT WRAPPING".

### 7.23 "SHOP BY SALE"

- "BLACK FRIDAY", "CYBER MONDAY", "CHRISTMAS", "NEW YEAR", "VALENTINE'S DAY", "MOTHER'S DAY", "FATHER'S DAY", "SUMMER SALE", "WINTER SALE", "CLEARANCE".

### 7.24 Product grid

- Harga seperti tercantum:
  - "I DON'T KNOW WHAT — Sale price $225" (tercantum dua kali, varian "50 mL" dan "50mL+2 sizes")
  - "DEEP DARK — Sale price $225"
  - "STEPPED OUT — Sale price $225"
  - "BIG SUR — Sale price $225"
  - "ROSE ATLANTIC — Sale price $225"
  - "BOWMAKERS — Sale price $225"
  - "DEBASER — Sale price $225"
  - "RADIO BOMBAY — Sale price $225"
  - "CRUSH BALL — Sale price $225"
  - "ELIXIR — Sale price $225"
  - "MUSTANG — Sale price $225"
  - "OUD — Sale price $225"
  - "TULIP — Sale price $225"
  - "VANILLA — Sale price $225"
  - "MUSK — Sale price $225"
- Bundle: "THE DISCOVERY SET — Sale price $240, Regular price $240" — harga sale dan harga reguler sama angkanya di page view.

### 7.25 Seksi "SHOP THE ..." (pengulangan daftar)

- Halaman mengulang daftar produk/kategori yang sama berkali-kali di page view; pengulangan di bawah ini dicatat apa adanya seperti tercantum, bukan ringkasan.
- "SHOP THE LOOK" — "I DON'T KNOW WHAT — Sale price $225"; "DEEP DARK — Sale price $225"; "STEPPED OUT — Sale price $225".
- "SHOP THE COLLECTION" — "STEPPED OUT", "DEEP DARK", "I DON'T KNOW WHAT", "BIG SUR", "ROSE ATLANTIC", "BOWMAKERS", "DEBASER", "RADIO BOMBAY", "CRUSH BALL", "ELIXIR", "MUSTANG", "OUD", "TULIP", "VANILLA", "MUSK".
- "SHOP THE GIFT GUIDE" — "GIFT SETS", "GIFT CARDS", "GIFT WRAPPING".
- "SHOP THE SALE" — "BLACK FRIDAY", "CYBER MONDAY", "CHRISTMAS", "NEW YEAR", "VALENTINE'S DAY", "MOTHER'S DAY", "FATHER'S DAY", "SUMMER SALE", "WINTER SALE", "CLEARANCE".
- "SHOP THE BEST SELLERS" — seperti di §7.4.
- "SHOP THE NEW ARRIVALS" — daftar 15 koleksi yang sama.
- "SHOP THE TRENDING" — daftar yang sama.
- "SHOP THE STAFF PICKS" — daftar yang sama.
- "SHOP THE EDITOR'S PICKS" — daftar yang sama.
- "SHOP THE COMMUNITY FAVORITES" — daftar yang sama.
- "SHOP THE AWARD WINNERS" — daftar yang sama.
- "SHOP THE LIMITED EDITIONS" — daftar yang sama.
- "SHOP THE EXCLUSIVES" — daftar yang sama.
- "SHOP THE COLLABORATIONS" — daftar yang sama.
- "SHOP THE SEASONAL" — daftar yang sama.
- "SHOP THE HOLIDAY" — daftar yang sama.
- "SHOP THE GIFTING" — daftar yang sama.
- "SHOP THE DISCOVERY" — daftar yang sama.
- "SHOP THE TRAVEL" — daftar yang sama.
- "SHOP THE HOME" — daftar yang sama.
- "SHOP THE BODY" — daftar yang sama.
- "SHOP THE MERCH" — daftar yang sama.
- "SHOP THE SALE" — diulang.
- "SHOP THE BLACK FRIDAY" — daftar yang sama.
- "SHOP THE CYBER MONDAY" — daftar yang sama.
- "SHOP THE CHRISTMAS" — daftar yang sama.
- "SHOP THE NEW YEAR" — daftar yang sama.
- "SHOP THE VALENTINE'S DAY" — daftar yang sama.
- CATATAN: di build, tiap seksi berbeda ditampilkan SATU kali saja; pola pengulangan ini dicatat di laporan-beda (bukan digandakan 28× secara diam-diam, bukan pula dihapus jejaknya).

### 7.26 Footer newsletter + Footer

- Newsletter: "Subscribe to receive a complimentary gift with your first order" — field "EMAIL" (required), tombol "Subscribe" (tidak diisi).
- Footer — "Shop": "PERFUME", "AUTO", "BODY", "MERCH".
- Footer — "About": "WHO WHAT WHY", "INGREDIENTS".
- Footer — "Info": "SHIPPING AND DELIVERY", "RETURNS AND REFUNDS", "FAQ", "CONTACT US", "CORPORATE GIFTING", "CAREER".
- Footer — "Legal": "TERMS OF SERVICE", "PRIVACY POLICY", "COOKIE SETTINGS", "COOKIE POLICY", "ACCESSIBILITY".
- Footer — "Stores": "ALL RETAILERS", "NOLITA NYC", "BROOKLYN NYC", "MADISON AVE NYC", "VENICE LA", "SILVER LAKE LA".
- Sosial: "Follow on Facebook", "Follow on Instagram".
- "Change country or currency SHIPPING TO: UNITED STATES".
- Copyright, verbatim: "©2026 Arunika Works" [tanpa spasi setelah ©, seperti teramati].

### 7.27 Halaman kedua — Who What Why (https://arunikaworks.example)

- Heading, verbatim: "We believe the power of scent is equal to that of sight and sound."
- Body, terpotong di page view (disalin hanya sampai titik potong):
  - "A great perfume is a keyhole into another realm; an invisible landscape that you can enter and explo…" [cut]
  - "Each ofourfumes is a rich narrative." [tanpa spasi, seperti teramati]
  - "All that we love in music, art, nature, and design told aromatically. Our scents are fragments of ha…" [cut]
  - "Kavi and David"
  - "David (a.k.a D.S.) is a self-taught perfumer who created his own aromatic language—a rarity in the p…" [cut]
- Heading: "We create authentic studies" — "of real world objects, plants, and places. We weave them into narratives that transport you to far o…" [cut]
- "Made in New York" — "NYC is inourDNA. It shapes our lives andour vision of the world. Everything is made here in the bell…" [cut]
- "We started from scratch and did itourway." — "(More Sid than Sinatra). We were pioneers in DIY Brooklyn. We turned all that we loved in music, nat…" [cut]
- Foto hero: foto hitam-putih gunting besar (kiri) dan jam hitam menunjukkan sekitar 12:00 dengan tulisan "RADIO CONTROLLED" vertikal (kanan).
- Footer sama seperti homepage, termasuk "©2026 Arunika Works".
- Pop-up email muncul lagi di halaman kedua dan ditutup dengan cara yang sama (lihat §12).

## 8. KOMPONEN & INTERAKSI

- Hover "BLACK FRIDAY" 2×: underline muncul di bawah link; durasi tidak tercatat.
- Hover "PERFUME" 2×: tidak ada dropdown yang terbuka dan tidak ada perubahan terlihat; link tetap "[collapsed]" di page list.
- Scroll naik-turun: tidak ada fade, slide, atau parallax yang teramati.
- Pop-up: dialog pengiriman dan pop-up email muncul saat load/reload dan saat navigasi ke halaman kedua; kemunculannya instan di screenshot, tanpa transisi terukur.
- Cookie banner dan teaser "Welcome gift": statis; tidak ada gerakan yang teramati.
- Tidak ada video autoplay atau gerakan looping yang teramati. Api lilin hero dan foto gunting/jam tidak berubah antar screenshot.
- Tidak ada form yang diisi; kontrol "Login" tidak digunakan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Entrance hero saat load — api lilin hero dan foto tidak berubah antar screenshot; tidak ada gerakan masuk yang terlihat | Page load — hero | BELUM TERAMATI | tidak tercatat |
| 2 | Underline muncul saat hover "BLACK FRIDAY" — underline terlihat di screenshot; tidak ada gerakan slide/fade yang teramati | Hover "BLACK FRIDAY" 2× — navigasi | BELUM TERAMATI | tidak tercatat |
| 3 | Dropdown "PERFUME" terbuka — tidak terbuka dan tidak ada perubahan terlihat; link tetap "[collapsed]" di page list | Hover "PERFUME" 2× — navigasi | BELUM TERAMATI | tidak tercatat |
| 4 | Fade-in / slide / parallax saat scroll — tidak ada gerakan yang teramati | Scroll naik-turun — seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 5 | Dialog pengiriman dan pop-up email muncul — muncul instan di screenshot; tidak ada transisi terukur | Load/reload dan navigasi ke halaman kedua — overlay | BELUM TERAMATI | tidak tercatat |
| 6 | Cookie banner dan teaser "Welcome gift" — statis; tidak ada gerakan yang teramati | Tampil — bawah halaman dan tepi kiri | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

## 9. ALUR

- Load → announcement bar ("ORDERS $225+: FREE IDKW LAYERING KIT | ORDERS $300+:ADD A FREE BIG SUR VOTIVE") → header → hero "BLACK FRIDAY IS HERE" → SHOP BEST SELLERS → deretan "SHOP BY ..." (kategori, scent type, koleksi, ukuran, harga, gender, occasion, season, mood, ingredient, brand, rating, availability, discount, shipping, return, warranty, gift, sale) → product grid (15 parfum "Sale price $225" + THE DISCOVERY SET $240/$240) → deretan "SHOP THE ..." yang mengulang daftar yang sama → footer newsletter + footer.
- Saat reload: dialog pengiriman "We don't ship to Saudi Arabia" dan pop-up email "Get 10% off your first order" muncul; keduanya ditutup dengan kontrol X masing-masing; tidak ada klik "Shop now" atau "Subscribe".
- Klik "WHO WHAT WHY" (footer About) membuka halaman Who What Why (§7.27); pop-up email muncul lagi dan ditutup dengan cara yang sama.
- Hover "BLACK FRIDAY" menampilkan underline; hover "PERFUME" tidak membuka dropdown.
- Tidak ada video autoplay; tidak ada carousel; tidak ada animasi entrance.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (viewport/screenshot 1919 x 998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada video autoplay atau gerakan looping yang teramati.
- Tidak ada animasi entrance, fade-in saat scroll, parallax, atau dropdown yang terbuka.
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Tidak ada harga reguler (non-sale) untuk sebagian besar parfum — hanya "Sale price $225" yang ditampilkan, kecuali THE DISCOVERY SET yang menampilkan sale dan regular price yang sama ($240).
- Tidak ada cookie banner yang ditekan; banner tetap terlihat sepanjang observasi.

## 12. YANG BELUM PASTI

- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - "ORDERS $300+:ADD A FREE BIG SUR VOTIVE" — tanpa spasi setelah titik dua.
  - "Each ofourfumes is a rich narrative.", "NYC is inourDNA.", "andour vision", "did itourway." — tanpa spasi, verbatim dari halaman kedua.
  - "Sale price $225" ditampilkan untuk sebagian besar parfum tanpa harga reguler, sedangkan "THE DISCOVERY SET — Sale price $240, Regular price $240" menampilkan sale dan regular price yang sama.
  - "I DON'T KNOW WHAT" vs singkatan "IDKW" di announcement bar untuk layering kit yang sama.
  - "Available on arunikaworks.example and in stores" vs dialog "We don't ship to Saudi Arabia" / "We don't ship to your location" (berbasis lokasi, untuk lokasi browser ini).
  - Tanggal sale hero "11/24 - 11/30" / "NOVEMBER 24 – NOVEMBER 30" dan tanggal kunjungan Jum 27 Nov 2026, yang masuk dalam rentang tersebut.
- Overlay yang hanya didokumentasikan di sini (perilakunya dicatat; TIDAK direplika sebagai form aktif di build):
  - Dialog pengiriman: "We don't ship to Saudi Arabia" / "We don't ship to your location. Shop now" / "Shop now" — ditutup dengan kontrol "Close" X saja; "Shop now" tidak diklik.
  - Pop-up email: "POPUP Form" / "Get 10% off your first order" / "Join the Arunika Works community for exclusive offers, early access to new products, and more." / field "Email address" / tombol "Subscribe" / "No thanks" — ditutup dengan kontrol "Close dialog" X saja; tidak ada yang dimasukkan dan "Subscribe" tidak diklik.
  - Cookie banner (hitam, bawah, tanpa kontrol X): heading "WE RESPECT YOUR PRIVACY". Teks: "We use cookies, third party cookies and other technologies such as pixels and tags to keep our site running smoothly, analyze usage, and improve and personalise your experience. You can manage your preference at any time. For full details, see our Cookie Policy." Link "Learn more", "Google's Privacy Terms". Tombol "Accept All Cookies", "Decline", "Manage Preferences" — tidak ada yang ditekan, sehingga banner tetap terlihat sepanjang observasi.
- Rating produk di "SHOP BEST SELLERS": laporan menyebut tiap produk "dengan harga sale dan rating", tetapi nilai rating tidak tercatat — tidak ditulis di spesifikasi ini.
- Tujuan semua tombol/tautan (mis. "Shop Black Friday", "Close teaser") selain yang tercatat di §9: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://arunikaworks.example — dicek terminal 27 Nov 2026, homepage 387.223 byte, CSS 6 file, total 307.946 karakter (semua 200; terbesar: theme.css 195.305 byte, custom.css 57.407 byte; + 21 blok `<style>` inline 36.010 karakter).
- Font: "Instrument Sans" (7×), "Sofia Pro" (3× + 3×), "Bricolage Grotesque" (2×). @font-face: Sofia Pro, Instrument Sans, Bricolage Grotesque. File: `bricolagegrotesque_n4/n7.woff2`, `instrumentsans_i4/i5/i7/n4/n5/n7.woff2`, `sofia-pro-regular/medium/bold.woff2`. `prefers-reduced-motion: reduce` 7 aturan.
- Warna token: tidak ada token warna bernama yang dominan. Hex tersering: #000000 (10×), #000 (7×), #fff (5×), #dedede, #f4eee4, #1990c6, #121212, #1a1a1a — palet hampir seluruhnya hitam/putih di CSS yang terunduh.
- Elemen utama / inline style: animasi dekoratif teks — `.dsd-anim-skew` (dsd-skew 5s ease-in-out infinite), `.dsd-anim-glitch` (dsd-glitch 5s steps(1,end) infinite), `.dsd-anim-stutter` (dsd-stutter 6s steps(1,end) infinite), `.dsd-anim-heartbeat` (dsd-heartbeat 4s ease-in-out infinite), `.dsd-anim-sigh` (dsd-sigh 8s ease-in-out infinite); hotspot (`.hotSpotDotAnimation`: 2s ease-in-out infinite alternate); hadiah (`.gwpDotPulse`: 0.8s infinite ease-in-out); CTA semprot (`spray-cta`: var(--spray-speed, 3s) linear infinite); parallax sel (`cell-horizontal-parallax`, `cell-vertical-parallax`); transisi umum: opacity .2s / transform .2s / all .2s ease-in-out (terbanyak), transform .3s / .15s ease-in-out — pemiliknya tidak teridentifikasi spesifik. H1: `<h1 class="header__logo">` (logo) + dua `<h1>` tanpa class (hero).
- Durasi & easing:
  | Elemen | Durasi | Easing |
  |---|---|---|
  | Animasi teks dekoratif (`.dsd-anim-*`) | skew 5s; glitch 5s; stutter 6s; heartbeat 4s; sigh 8s | ease-in-out / steps(1,end), infinite |
  | Hotspot dot (`hotSpotDotAnimation`) | 2s | ease-in-out, infinite alternate |
  | Dot hadiah (`gwpDotPulse`) | 0.8s | infinite, ease-in-out |
  | CTA semprot (`spray-cta`) | 3s (via --spray-speed) | linear, infinite |
  | Transisi umum (tidak dipetakan ke §8A) | 0.2s (terbanyak); 0.15s / 0.3s | ease-in-out |
- Layout & mobile: Shopify; breakpoint @media 699 / 700 / 749 / 999 / 1000 / 1024 / 1149 / 1150 / 1399 / 1400 / 1600 px (700 paling sering, 91×). Class `max-w-custom` (12×), `max-w-full`. Tidak ada grid-cols Tailwind di HTML mentah. Radius tersering: 100% (20×), 50%, 20px, .5rem. Ukuran teks tersering: .75rem, 1rem, var(--text-base), var(--text-h7), var(--text-xs/sm).
- Yang BELUM TERAMATI: semua durasi §8A — animasi dekoratif `.dsd-anim-*` tidak terlihat di observasi browser (hero statis di still) dan tidak ada baris §8A yang mendeskripsikannya, jadi tidak dipetakan; durasi underline hover "BLACK FRIDAY" (transisi .2s generik, pemilik tidak jelas); durasi buka dropdown "PERFUME" (tidak terbuka; tidak ada durasi spesifik); durasi muncul pop-up/dialog (tidak ada durasi spesifik yang teridentifikasi); durasi fade/slide scroll (tidak ada di CSS).

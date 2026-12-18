# SPESIFIKASI REPLIKA 1:1 — Verdant Market 47

- **URL situs:** https://verdantmarket47.example
- **JENIS SITUS:** Toko online / e-commerce — kecantikan mewah, AS
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live langsung oleh Agot, 06:13–06:33 +03, bagian dari batch 5 proyek 2145 template)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch5-2026-11-26.md`, BAGIAN 25 (Verdant Market 47)
- **Catatan:** hex adalah perkiraan visual. Tidak ada preview image yang digenerate untuk replika ini.

---

## 1. IDENTITAS

- **Nama situs:** Verdant Market 47
- **URL:** https://verdantmarket47.example
- **Jenis situs:** Toko online / e-commerce — kecantikan mewah, AS.
- **Tanggal observasi:** 26 Nov 2026

## 2. PETA SITUS

- **Banyak halaman.** Halaman utama yang ditiru: homepage + Brands, Bestsellers, Our Company, Contact Us (Help & FAQ).
- **Hierarki / URL:**
  - Homepage — `/`
  - Brands — `/pages/brands`
  - Bestsellers — `/collections/best-sellers`
  - Our Company — `/pages/our-company`
  - Contact Us — `/pages/help-faq?hcUrl=%2Fen-US%2Farticles%2Fcontact-us-169408` (halaman pusat bantuan Help & FAQ)
- **Navigasi:** semua halaman dicapai dari nav utama dan footer.
- **Halaman di balik sign-in / checkout:** isi di balik sign-in dan checkout tidak dipakai selama observasi, jadi tidak terverifikasi.

## 3. PALET WARNA

Semua hex adalah PERKIRAAN VISUAL dari screenshot observasi, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman |
| Abu-abu muda | #E8E8E8 | Area hero saat gambar belum tampil |
| Navy gelap | #0A2342 | Footer, intro Our Company |
| Hitam | #111111 | Teks utama, heading |
| Abu-abu gelap | #555555 | Teks sekunder |
| Abu-abu garis | #DDDDDD | Garis pemisah, border kartu |
| Biru aksen | #1B4F72 | Tautan, aksen |

## 4. TIPOGRAFI

- **Font display:** sans-serif bersih, huruf kapital semua untuk headline besar, berat medium–bold (teramati).
- **Font isi:** sans-serif bersih untuk teks isi, harga, dan label, berat regular; label kecil huruf kapital semua.
- **Alignment:** headline hero rata kiri; judul section rata kiri; kartu produk rata kiri.
- **Ukuran relatif:** H1 hero besar; judul section besar; harga dan nama produk ukuran isi.
- **Berat font tidak diukur dari stylesheet — yang tercatat di atas adalah yang teramati.**

## 5. LAYOUT UMUM

- Container tengah dengan padding sisi; section bertumpuk vertikal dari atas ke bawah.
- Bar promo atas, lalu header, lalu nav utama.
- Carousel produk dalam baris horizontal dengan kontrol Previous/Next.
- Grid produk Bestsellers dengan kartu berisi foto, nama, harga, rating, dan badge.
- Footer navy gelap dengan beberapa kolom tautan.
- Radius sudut kecil; bayangan minimal.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`/`)
1. Bar promo atas (berputar)
2. Header (wordmark, Sign in, BlueRewards, Locations, pencarian, Wishlist, Bag)
3. Nav utama
4. Hero carousel (4 slide)
5. Carousel produk "Bestsellers"
6. Banner full-width "LA MER" / "Holiday Miracles"
7. "Value Propositions" / "SHOP ALL GIFT SETS"
8. Carousel "Trending Gift Sets"
9. Banner "OGEE" / "Rosy All Day"
10. "There's (Even) More in Store" + store-locator
11. Carousel "Featured Brands"
12. "LOYALTY PROGRAM" / "Enroll in BlueRewards for Free Shipping"
13. Footer (navy gelap)
14. Dialog "Claim Your BlueRewards" (muncul di setiap fresh page load)
15. Teaser persisten kiri bawah "SAVE UP TO 30%"

### Brands (`/pages/brands`)
1. "All Brands"
2. Carousel "Holiday Faves"
3. "Filter By Category"
4. Pencarian brand dan indeks A–Z
5. Daftar brand A–Z
6. "Bestsellers"

### Bestsellers (`/collections/best-sellers`)
1. "Bestsellers (491)"
2. Tautan kategori, "FILTER +", "SORT BY: FEATURED"
3. Filter Brand/Type/Benefit/Concern/Price/HSA & FSA Eligible/Ingredient Preference/Sales and Offers
4. Grid produk ("0-47 of 491 items", halaman 1 dari 11)

### Our Company (`/pages/our-company`)
1. Intro navy gelap
2. Tiga kartu (Diversity, Equity & Inclusion / Our Beauty Experts / Our Brands)
3. "Have questions? Please reach out" / "CONTACT US"

### Contact Us — Help & FAQ (`/pages/help-faq`)
1. Kartu "How do I contact Customer Service?"
2. Kartu "What is my order status?"
3. Kartu "I have a product or vendor submission."
4. Kartu "I have a press inquiry."
5. Kartu "How do I contact my local store?"
6. Kartu "What is the Verdant Market 47 corporate address?"

## 7. PER SECTION

### 7.1 Bar promo atas (homepage)
- Berputar di antara tiga pesan, verbatim:
  - "UP TO 30% OFF ALMOST EVERYTHING!"
  - "FREE SHIPPING AND RETURNS FOR BLUEREWARDS MEMBERS SIGN UP"
  - "FREE GIFTS WITH PURCHASE BROWSE NOW"

### 7.2 Header (homepage)
- Wordmark: "Verdant Market 47".
- Tautan: "Sign in", "BlueRewards", "Locations".
- Kotak pencarian dengan placeholder "What can we help you find?".
- Ikon Wishlist dan Bag.
- Nav utama, urutan persis: "Gift Guide", "HSA/FSA", "Bestsellers", "New", "Brands", "Skincare", "Makeup", "Hair", "Bath & Body", "Fragrance", "Travel", "Sale & Bundles".

### 7.3 Hero carousel (homepage)
- Carousel gambar 4 slide, auto-advance, dengan "Previous slide" / "Next slide", dot slide "Go to slide 1 of 4" dst., dan tombol "Pause".
- Slide 1 (terverifikasi): "HOLIDAY SHOPPING PARTY" — "30% OFF $1500", "25% OFF $800", "20% OFF $200", tombol "SHOP NOW".
- Slide 2 (terverifikasi): "NEW FROM SKINCEUTICALS" / "TNXA-Shot".
- Slide 3 (terverifikasi): "LUNE+ASTER" / "Gifting, Uncomplicated" / "SHOP NOW".
- Slide 4: bergaya polaroid, terlihat di screenshot. Headline slide-4 TIDAK sepenuhnya dikonfirmasi selama observasi — jangan tulis headline slide-4 sebagai fakta terverifikasi.
- Tombol "Pause" mengontrol carousel gambar, BUKAN video.

### 7.4 Carousel produk "Bestsellers" (homepage)
- Kartu produk dengan nama, harga, dan badge. Harga ditampilkan dengan "$" saja, tanpa label atau pemilih mata uang yang terlihat. Contoh terverifikasi:
  - "SKINCEUTICALS C E Ferulic" — "$185"
  - "M-61 PowerGlow Peel" — "$36 - $122"
  - "DYSON Airwrap I.D. Multi-Styler And Dryer Straight+Wavy" — "$649.99"
  - "LUNE+ASTER Twelve Days Of Beauty (Limited Edition)" — "$98" — "Worth $220"
  - "LA MER The Moisturizing Soft Cream Duet (Limited Edition)" — "$390"
- Penawaran ditampilkan sebagai "15% off $200+", "Up to 30% off", "20% off $200+".
- Hover kartu produk di Bestsellers memunculkan tombol "QUICK VIEW" dan blur gambar kartu.

### 7.5 Banner full-width (homepage)
- "LA MER" / "Holiday Miracles" / "SHOP NOW".
- "Value Propositions" / "SHOP ALL GIFT SETS".
- Carousel "Trending Gift Sets".
- "OGEE" / "Rosy All Day" / "SHOP NOW".

### 7.6 "There's (Even) More in Store" + store-locator (homepage)
- Iframe store-locator dengan field "Zip code or City, State", tombol "Search", dan teks "Please enter an address."
- Hasil store-locator TIDAK terverifikasi — tidak ada lokasi yang dicari selama observasi.
- Carousel "Featured Brands": SkinCeuticals, Oribe, Victoria Beckham Beauty, La Mer.
- "LOYALTY PROGRAM" / "Enroll in BlueRewards for Free Shipping" dengan tombol "SIGN UP" dan teks "ALREADY A MEMBER? SIGN IN".

### 7.7 Footer (homepage, navy gelap)
- Kolom "Customer Support": "Contact Us", "Help & FAQ", "Shipping, Returns & Exchanges", "Track Your Order", "Gift Cards", "Offers & Promotions", "Klarna".
- Kolom "My Account": "My Account", "BlueRewards", "Gift Card Balance Checker".
- Kolom "Verdant Market 47": "Our Company", "Store Locator", "In-Store Events", "Spa", "Careers", "Vendor Submissions", "Diversity, Equity & Inclusion", "Our Blog".
- "15% Off Your Order" / "When you sign up to receive email or text" dengan field email dan tombol "SIGN UP". Form ini tidak diisi selama observasi.
- Tautan sosial: Instagram, Facebook, TikTok, Pinterest.
- Tautan legal: "Privacy Notice", "Cookie Preferences", "Terms & Conditions", "Do Not Sell or Share My Personal Information", "CA Privacy Rights", "Interest-Based Ads", "Accessibility", "Affiliate Program", "Product Recalls", "Product Collections".
- "© 2026 Verdant Market 47. All Rights Reserved."
- Tombol "Cookie Preferences" di footer TIDAK diklik selama observasi, jadi panelnya tidak terverifikasi.

### 7.8 Dialog "Claim Your BlueRewards"
- Muncul di setiap fresh page load.
- Judul: "Claim Your BlueRewards".
- Isi: "Being a member also allows you to receive: Free shipping on every order / Birthday Gift / Member-only offers".
- Tombol: "SIGN IN" dan "CREATE AN ACCOUNT", plus tombol close (×).
- Ditutup dengan × di homepage; tidak sign in selama observasi.

### 7.9 Teaser "SAVE UP TO 30%"
- Teaser persisten kiri bawah dengan teks "SAVE UP TO 30%" dan dismiss (×).
- Tidak diklik selama observasi, jadi apa yang dibukanya tidak terverifikasi.

### 7.10 Brands (`/pages/brands`)
- Judul: "All Brands".
- Carousel "Holiday Faves": "All Gifts", "SkinCeuticals", "Sisley Paris", "Oribe", "M-61", "Lune+Aster", masing-masing dengan "SHOP NOW".
- "Filter By Category": Skincare, Tools & Accessories, Bath & Body, Fragrance, Hair, Makeup, Sun Care.
- Pencarian brand dan indeks A–Z, daftar brand A–Z panjang (contoh "Acqua di Parma", "Aesop", "Augustinus Bader", "La Mer", "111SKIN").
- Jumlah total brand TIDAK dihitung selama observasi — jangan klaim jumlah total.
- Lalu section "Bestsellers".

### 7.11 Bestsellers (`/collections/best-sellers`)
- Judul: "Bestsellers (491)".
- Tautan kategori, "FILTER +", "SORT BY: FEATURED".
- Filter: Brand, Type, Benefit, Concern, Price, HSA & FSA Eligible, Ingredient Preference, Sales and Offers.
- Grid menampilkan "0-47 of 491 items" di halaman 1 dari 11, dengan rating bintang dan jumlah review (contoh C E Ferulic "4.4 out of 5 stars. 8294 reviews") dan badge "BESTSELLER", "EXCLUSIVE", "IN DEMAND 100+ bought in the last week", "OUT OF STOCK" di satu item.

### 7.12 Our Company (`/pages/our-company`)
- Intro navy gelap: "Verdant Market 47 was founded to help people discover their uniqueness…" dan "We take beauty personally."
- Tiga kartu: "DIVERSITY, EQUITY & INCLUSION LEARN MORE", "OUR BEAUTY EXPERTS EXPLORE CAREERS", "OUR BRANDS SHOP NOW".
- "Have questions? Please reach out" / "CONTACT US".

### 7.13 Contact Us — Help & FAQ (`/pages/help-faq`)
- Halaman pusat bantuan Help & FAQ; kontennya load setelah delay (mula-mula putih kosong).
- Kartu: "How do I contact Customer Service?" — "Our team is available 7 days a week, Mon-Fri 9am-8pm EST and Sat-Sun 10am-7pm EST. You can reach us at hello@verdantmarket47.example, call 1-800-355-6000, text 332-262-6944, or chat with us online."
- Kartu: "What is my order status?"
- Kartu: "I have a product or vendor submission."
- Kartu: "I have a press inquiry." ("hello@verdantmarket47.example")
- Kartu: "How do I contact my local store?"
- Kartu: "What is the Verdant Market 47 corporate address?" — "28-07 Jackson Avenue Long Island City, NY, 11101".

## 8. KOMPONEN & INTERAKSI

- **Bar promo atas:** berputar di antara tiga pesan.
- **Hero carousel:** 4 slide, auto-advance, kontrol Previous/Next, dot "Go to slide N of 4", tombol "Pause" (mengontrol carousel gambar, bukan video).
- **Carousel produk/brand:** kontrol Previous/Next.
- **Hover kartu produk Bestsellers:** memunculkan tombol "QUICK VIEW" dan blur gambar kartu.
- **Dialog "Claim Your BlueRewards":** muncul di setiap fresh page load; ditutup dengan ×; tombol "SIGN IN" dan "CREATE AN ACCOUNT" tidak dipakai.
- **Teaser "SAVE UP TO 30%":** persisten kiri bawah dengan dismiss (×); tidak diklik.
- **Store-locator:** field "Zip code or City, State" + tombol "Search"; hasil tidak terverifikasi.
- **Footer newsletter:** field email + tombol "SIGN UP"; tidak diisi.
- **Tombol "Cookie Preferences":** ada di footer; panelnya tidak dibuka.
- **Loader:** TIDAK ada yang teramati. Load pertama menampilkan area hero abu-abu polos sebentar, lalu gambar hero; reload 1 dan reload 2 render langsung ke homepage yang ter-load tanpa logo, teks, persen, atau spinner yang terlihat. Durasi tidak bisa diukur dari still screenshot — tidak terverifikasi.
- **Video:** TIDAK ada yang teramati di homepage maupun halaman lain yang dibuka.
- **Cookie banner:** TIDAK ada yang muncul selama sesi di halaman mana pun yang dibuka.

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

## 9. ALUR

- **Store-locator:** masukkan "Zip code or City, State" → klik "Search" → hasil tidak terverifikasi (tidak ada lokasi yang dicari).
- **Sign-in / BlueRewards:** dialog "Claim Your BlueRewards" muncul di setiap fresh page load → klik "SIGN IN" atau "CREATE AN ACCOUNT" (tidak dipakai) atau tutup dengan ×.
- **Newsletter footer:** masukkan email → klik "SIGN UP" (tidak diisi selama observasi).
- **Checkout / keranjang:** tidak dipakai selama observasi; alur tidak terverifikasi.
- **Pencarian header:** kotak "What can we help you find?" — tidak dipakai selama observasi.

## 10. RESPONSIF

- Observasi dilakukan di desktop. Layout mobile/tablet tidak terverifikasi — jangan ditebak.

## 11. YANG TIDAK ADA

- Tidak ada loader yang teramati.
- Tidak ada video di homepage maupun halaman lain yang dibuka.
- Tidak ada cookie banner yang muncul.
- Tidak ada form sign-up yang diisi, tidak ada sign-in, tidak ada checkout yang dipakai.
- Tidak ada headline slide-4 yang terverifikasi (slide polaroid tampil tanpa headline yang dikarang).

## 12. YANG BELUM PASTI

- Teks/persen/durasi loader (tidak ada yang terlihat); durasi loader tidak terverifikasi.
- Tidak ada video; tidak ada teks cookie-banner (tidak ada yang muncul, panel preferences tidak dibuka).
- Jumlah total brand yang pasti (daftar A–Z panjang, tidak dihitung).
- Headline pasti hero slide-4 (heading "CARE TO INDULGE?" muncul di ekstraksi teks penuh awal, tapi view DOM saat melangkah di carousel tertinggal satu slide dari screenshot, jadi tidak sepenuhnya dikonfirmasi).
- Durasi scroll-reveal.
- Hasil store-locator (tidak ada lokasi yang dicari).
- Apa pun di balik sign-in, checkout, atau form sign-up email/teks, yang tidak ada yang dipakai.
- Layout mobile/tablet.
- Nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

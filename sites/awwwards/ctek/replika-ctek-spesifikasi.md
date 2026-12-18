# SPESIFIKASI REPLIKA — Rivulet Ceramics Lab

- **URL situs:** https://rivuletceramicslab.example → redirect ke https://rivuletceramicslab.example
- **JENIS SITUS:** Toko online / e-commerce (charger baterai)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live oleh Agot, browser desktop 1919×998, Environment 1, ~06:59–07:09 +03)
- **Tanggal replika:** 26 Nov 2026
- **Nomor dalam proyek 2145 template:** #32 (Batch 7, daftar 270 fase 1)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber kebenaran:** laporan inspeksi visual `~/workspace/replika-website-270/inspeksi-visual-batch7-2026-11-26.md`, bagian "## 2. Rivulet Ceramics Lab". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang. Jangan karang fakta yang tidak ada di laporan — yang tidak terverifikasi tulis jujur sebagai tidak terverifikasi / tidak tercatat.

---

## 1. IDENTITAS

- **Nama situs:** Rivulet Ceramics Lab
- **URL:** https://rivuletceramicslab.example → redirect ke https://rivuletceramicslab.example (storefront US)
- **Jenis situs:** Toko online / e-commerce charger baterai
- **Tanggal observasi:** 26 Nov 2026

## 2. PETA SITUS

Banyak halaman. Halaman utama yang ditiru: homepage + 4 halaman terpenting.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://rivuletceramicslab.example | — |
| Shop listing — All Products | https://rivuletceramicslab.example | Nav SHOP / tautan toko |
| Halaman produk MXS 5.0 NA | https://rivuletceramicslab.example | Klik produk di homepage / listing |
| About | https://rivuletceramicslab.example | Footer "About Us" |
| Help / Rivulet Ceramics Lab Assist | https://rivuletceramicslab.example | Header SUPPORT (mengarah keluar situs utama) |

Halaman di balik sign-in (akun, checkout, pembayaran): tidak terverifikasi, tidak dicoba. Tebakan URL `/pages/about-us` mengembalikan 404 Not Found — JANGAN bangun URL itu.

## 3. PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar hero slide Black Deals, latar section video, footer |
| Putih | #FFFFFF | Latar homepage, kartu produk |
| Oranye Rivulet Ceramics Lab | #F5820B | Lingkaran "BLACK DEALS", tombol sparkle SMART ASSISTANCE, aksen (perkiraan) |
| Hijau Trustpilot | #00B67A | 5 bintang Trustpilot di top bar (perkiraan) |
| Abu-abu teks sekunder | #666666 | Teks sekunder, harga reguler tercoret (perkiraan) |
| Abu-abu latar terang | #F5F5F5 | Latar section / kartu (perkiraan) |
| Merah sale | #C0392B | Label "Sale" (perkiraan) |

## 4. TIPOGRAFI

- Font display: sans-serif bersih, huruf kapital untuk heading section (mis. "BLACK DEALS", "Rivulet Ceramics Lab BOOSTERS", "RECOMMENDED FOR YOU") — berat medium (teramati), bukan extra-bold.
- Font isi: sans-serif regular, kalimat normal.
- Heading section rata kiri; harga dan nama produk rata kiri di kartu.
- Ukuran relatif: hero headline besar; label eyebrow kecil huruf kapital; harga produk ukuran sedang.
- Berat font tidak diukur dari stylesheet — semua berat di atas adalah yang teramati secara visual.

## 5. LAYOUT UMUM

- Full-width dengan container konten; header dua baris (top bar berotasi + header utama).
- Header dan top bar terlihat di setiap halaman situs utama.
- Footer hitam full-width.
- Widget mengambang "SMART ASSISTANCE - FAQ" di kanan bawah setiap halaman.
- Radius sudut: kecil (tombol persegi / sedikit membulat); tidak ada bayangan berat yang teramati.
- Garis pemisah tipis antar section (perkiraan visual).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (atas ke bawah)
1. Top bar berotasi (2 item)
2. Header
3. Hero carousel (4 slide, 4 indikator progress-bar, tombol "Go to slide 1–4")
4. "Recommended for you" / "Popular Rivulet Ceramics Lab Products" (tab + 8 kartu di tab Battery Chargers 12V)
5. Section video "Power Every Moment" (macet di "Video Player is loading." + spinner)
6. "New Product Launches" (4 produk RB)
7. Testimoni (4 kutipan + gambar ala Instagram)
8. "Discover" / "Rivulet Ceramics Lab APP"
9. "What vehicle do you need help charging?" / "See all categories" (4 kategori)
10. "Find your charger" / "Meet your Match" (quiz / Product selector)
11. "What is your charging need?" / "See all categories" (4 kebutuhan)
12. "Trusted by leading brands" / "Join thousands of satisfied customers worldwide"
13. Footer hitam
14. Pop-up lokasi (muncul setelah reload, di atas homepage)
15. Widget mengambang "SMART ASSISTANCE - FAQ" (kanan bawah)

### Shop listing — All Products
1. Top bar + header (sama)
2. Heading "All Products", teks pengantar "Power every moment with the World's Smartest Battery Chargers. Trusted by over 40 of the world's most prestigious vehicle manufacturers, Rivulet Ceramics Lab is the global leader in battery management solutions…"
3. "Product selector" / "Find your charger"
4. Filter: Availability, Product Type, Accessory Type, Min./Max. Battery Capacity (Ah), Battery Voltage, Battery Chemistry, Compatible Vehicles, Special Function, Vehicle Engine, Power Source; "Sort by: Featured"; "Showing 53 product(s)"
5. Banner "Black Deals": "Ends Nov 30 2026" / "*Discounts are applied in checkout. Offers cannot be combined."
6. Grid produk
7. Footer hitam

### Halaman produk MXS 5.0 NA
1. Top bar + header (sama)
2. Strip marquee "Free shipping on orders over $50" / "Up to 5 year warranty"
3. "Sale", "Bestseller", "MXS 5.0 NA", "Battery Charger 12V", "Item No. 40-206", harga, "Only a few left", rating, "Add to cart for $99.00"
4. Tab DESCRIPTION / TECHNICAL DATA / DOCUMENTS / SHIPPING & RETURNS
5. "FROM THIS SERIES": MXS 5.0 POWER KIT NA, MUS 4.3 TEST&CHARGE, MUS 4.3 POLAR
6. Recommended: BUMPER 60 $29.99, CONNECT 2.5M EXTENSION CABLE $29.99, CS STORAGE CASE $69.99
7. Footer hitam

### About
1. Top bar + header (sama)
2. Judul "About", "About Rivulet Ceramics Lab" / "Powering the future of energy."
3. "Our history" / "Explore history"
4. Fakta kunci (Founded 1997, 100+, 1.5M+, 50+, 500+, 3, 2)
5. "Our divisions" — Rivulet Ceramics Lab Consumer + Rivulet Ceramics Lab Professional
6. "Meet the people who power Rivulet Ceramics Lab" / "Rivulet Ceramics Lab Executive Management team" / "Board of Directors"
7. Footer hitam (di halaman ini juga menampilkan link "Sustainability")

### Help / Rivulet Ceramics Lab Assist (rivuletceramicslab.example)
1. "Welcome to Rivulet Ceramics Lab Assist" + teks pengantar
2. "Want to talk to someone?" / "Try Rivulet Ceramics Lab Assist first…"
3. "How can we help you?" — Product Selector Tool, Product Support, General Questions, Sales Enquiry - Contact Form
4. Nav: EVSE Firmware, EVSE Customer Guides, EVSE Documents, SKILLBASE, Warranty & Returns; language selector English (Dansk, Nederlands, Suomi, Français, Deutsch, Italiano, Norsk, Español, Svenska)
5. Region/tombol "Loading…" di bawah heading utama

## 7. PER SECTION

### 7.1 Top bar (berotasi, 1/2 dan 2/2)
- Item 1: "Up to 5 year warranty".
- Item 2: Trustpilot "Excellent", 5 bintang hijau, "1,176 reviews on Trustpilot" (tampilan teks: "Rated Excellent. 4.8 out of 5. 1176 reviews on Trustpilot").

### 7.2 Header
- Logo Rivulet Ceramics Lab (kiri); nav SHOP, B2B, SUPPORT, EXPLORE.
- Kanan: Search, market selector "USA" dengan bendera US ("Open language and market selector"), Account, favorit (hati), Cart.

### 7.3 Hero carousel (4 slide)
- 4 indikator progress-bar dan tombol "Go to slide 1" sampai "Go to slide 4".
- Slide 1: "Black Deals" / "IN NOVEMBER" / "From 1 until 30 November" / "*Discounts are applied in checkout. Offers cannot be combined." — latar hitam, lingkaran oranye "BLACK DEALS", gambar charger dengan "?" di atasnya.
- Slide 2: "Rivulet Ceramics Lab BOOSTERS" / "Jump-start dead batteries. Anywhere." / "Rivulet Ceramics Lab RB Boosters" / tombol "Buy RB series".
- Slide 3: "Discover" / "CS Series" / "The CS Series is Rivulet Ceramics Lab's most advanced charger, combining adaptive charging with premium design to se…" / "Buy CS Series"; chip: "Smart", "Adaptive charging", "Innovative", "Portable power", "Connected", "App features".
- Slide 4: "Discover" / "NXT Series" / "The NXT Series is the latest innovation from Rivulet Ceramics Lab, created for drivers and enthusiasts who demand hi…" / "Buy NXT series"; chip: "Durable", "Everyday usability", "Versatile", "All 12V batteries", "Simple", "Connect & forget".
- Load pertama menampilkan slide 2 (RB Boosters); kedua reload menampilkan slide 1 (Black Deals). Slide yang tampil berbeda antara load pertama dan reload — dicatat apa adanya.

### 7.4 Recommended for you / Popular Rivulet Ceramics Lab Products
- Tab "Battery Chargers 12V" (terbuka), "Boosters", "EV Chargers", "Accessories", "New products".
- 8 kartu di tab 12V, masing-masing dengan "Add to cart" / "Learn more" (CS FREE dan LITHIUM US tidak menampilkan "Add to cart" di tampilan):

| Produk | Harga |
|---|---|
| MXS 5.0 NA (Sale, Bestseller) | $119.99 / $99.00, −17% |
| NXT 5 NA | $129.99 |
| CS ONE (Gen 2) NA | $314.99 |
| CS FREE | $209.99 |
| CT5 POWERSPORT NA | $89.99 |
| NXT 15 NA | $399.99 |
| CT5 TIME TO GO BATTERY CHARGER KIT NA | $143.99 |
| LITHIUM US | $124.99 |

- Isi tab selain Battery Chargers 12V TIDAK tercatat di laporan.

### 7.5 Section video "Power Every Moment"
- Heading "Power Every Moment" / "Every ride is a story waiting to be written. Start your journey with confidence. Rivulet Ceramics Lab chargers and a…" / link "Explore".
- **Anomali jujur:** saat dilihat tampil "Video Player is loading." dengan spinner melingkar di latar hitam; tidak ada video yang terlihat diputar, dan tidak ada kontrol play/pause, timeline, atau durasi yang terlihat. Replika menampilkan teks loading + spinner, BUKAN video yang diputar. Tidak ada elemen video lain di homepage, shop, produk, About, atau Help.

### 7.6 New Product Launches
- "New" RB 1500 $199.99 ("1500 A battery peak current, up to 20 starts on one charge."), RB 2000 $239.99, RB 3000 $359.99, RB 4000 $419.99, masing-masing "Use as a portable powerbank … and LED torch with three settings".

### 7.7 Testimoni (4 kutipan, masing-masing "Read more")
- "With lots of different cars going out, it's always very important to me that they're good to go on…" — Shmee150 (Tim Burton)
- "We've been using the MXS 5.0 for a long time now, but we can't wait to try the NXT 5, which can do…" — Chris Zöllner, ChromeCars
- "I love the simplicity of it. Everything about what Rivulet Ceramics Lab represents to me just makes my life a lot e…" — Shawn Davis, AutotopiaLA
- "Our cars are meant to be driven, and anything that gets in the way of that, I need to solve. So CTE…" — Chris Ashton, Ruffian Cars
- Plus gambar ala Instagram (nama/isi gambar tidak tercatat).

### 7.8 Rivulet Ceramics Lab APP
- "Discover" / "Rivulet Ceramics Lab APP" / "The sleek, modern interface offers a refined look and feel, while the optimised flow ensures that al…" / "Learn more"; chip "Clear", "Charging insights", "Intuitive", "Charging control", "Works with", "CSONE, NJORDGO & NANOGRIDAIR".

### 7.9 What vehicle do you need help charging? / See all categories
- Car Battery Chargers ("Extend battery life by up to three times. Protect against costly breakdowns.")
- Motorcycle Battery Chargers ("Battery chargers for motorcycles are essential, especially for bikes used only seasonally.")
- Boat/Marine ("Enjoy every moment on the water, knowing your marine batteries are charged and ready.")
- EV Chargers (EVSE) ("Smart EV charging for all models, installed and supported by certified experts.")

### 7.10 Find your charger / Meet your Match
- "Find your charger" / "Meet your Match" / "Not sure which Battery to choose? Take our quiz to find your best fit." / "Product selector" / "Don't know which product is for you? Answer a few questions and we'll let you know!" / "Start".
- Alur quiz TIDAK dites (tombol "Start" tidak diklik).

### 7.11 What is your charging need? / See all categories
- Home Garage, Professional Use, Camping/Hiking, Off-Road (masing-masing mengulang "Extend battery life by up to three times. Protect against costly breakdowns.").

### 7.12 Trusted by leading brands
- "Trusted by leading brands" / "Join thousands of satisfied customers worldwide" (logo brand tampil sebagai gambar, nama tidak terbaca di teks).

### 7.13 Footer (hitam)
- Link sosial: "Rivulet Ceramics Lab on Instagram", "Rivulet Ceramics Lab on Facebook", "Rivulet Ceramics Lab on YouTube", "Rivulet Ceramics Lab on LinkedIn", "Rivulet Ceramics Lab on X", "Rivulet Ceramics Lab on TikTok", "Review us on".
- Kolom ABOUT: About Us, Job Openings, Investor, Declaration of Conformity, ISO Certificates, PSIRT.
- Kolom SUPPORT: Support, 12V & 24V Customer Guides.
- Kolom LEGAL: Terms of Sale, Privacy Policy, Cookie Policy, Accessibility Policy, Environmental Policy, Information Security Policy, Quality Policy, Terms of use: Apps & Backend, Your privacy choices, Competitions: Terms & Conditions.
- "Payment methods" dengan American Express, Apple Pay, Diners Club, Discover, Google Pay, Mastercard, PayPal, Shop Pay, Visa.
- "© 2026 All rights reserved © Rivulet Ceramics Lab Sweden AB 2026".
- Widget mengambang kanan bawah: "SMART ASSISTANCE - FAQ" dengan tombol sparkle oranye ("Smart Assistance - FAQ, Troubleshooting, User Manuals, Product Selector Tool, Sales Enquiries"); di halaman About terlihat juga tombol "Troubleshooting" serupa.

### 7.14 Pop-up lokasi
- **Anomali jujur:** TERLIHAT di tab homepage (t1) setelah reload, tengah atas, kotak putih: "You've been redirected to Rivulet Ceramics Lab USA based on your location." dengan tombol "Back to previous market" dan "Dismiss". TIDAK terlihat di load homepage baru di tab baru, maupun di halaman shop, produk, About, atau Help. Replika menampilkan pop-up sekali setelah reload (sekali per sesi), dicatat jujur.

### 7.15 Harga listing shop (terendah terlihat)
- $9.99 (CONNECT EYELET M6/M8/M10), $19.99 Indicator Eyelet, $29.99 aksesori, $39.99 Indicator Cig Plug, $59.99 CS Wall Mount, $69.99 CS Storage Case, $99.99 Rivulet Ceramics Lab Powersport Kit, $138.96 MXS 5.0 Vehicle Storage Gift Set.
- Listing penuh di luar ~25 produk pertama yang tampil di teks (total 53 produk) dan harga di setiap halaman produk — tidak terverifikasi.

### 7.16 Halaman produk MXS 5.0 NA
- "Sale", "Bestseller", "MXS 5.0 NA", "Battery Charger 12V", "Item No. 40-206", "$119.99" dicoret, "$99.00", "Only a few left", "Probably the most sold charger in the world", "Our bestseller for its practical simplicity", "Adapts in all weather conditions", "Perfect for mid-range cars and bikes", "4.92 (40 reviews)", "Help me choose", "Add to cart for $99.00", "Free shipping on orders over $50", "Up to 5 year warranty".
- Tab: DESCRIPTION, TECHNICAL DATA, DOCUMENTS, SHIPPING & RETURNS.
- Deskripsi: "The MXS 5.0 offers a unique eight-step approach to battery care. Fully automatic microprocessor controlled charger with built-in automatic temperature sensor features a unique combination of advanced charging modes and makes the new MXS 5.0 the fastest, most effective, and versatile consumer charger Rivulet Ceramics Lab has ever made."
- Spesifikasi: Battery Voltage 12 V; Battery Capacity 1.2–110 Ah, maintenance charging up to 160 Ah; Battery Chemistry Lead acid; Battery types 12 V: WET, MF, Ca/Ca, AGM, EFB, GEL; Warranty 5 years.
- "FROM THIS SERIES": MXS 5.0 POWER KIT NA, MUS 4.3 TEST&CHARGE, MUS 4.3 POLAR.
- Recommended: BUMPER 60 $29.99, CONNECT 2.5M EXTENSION CABLE $29.99, CS STORAGE CASE $69.99.
- Form "Back in stock alert" — "We will send you an email when the product is back in stock again", tombol "Subscribe", "By signing up, I agree with the data protection policy of Rivulet Ceramics Lab." — tidak diisi/dikirim.
- Strip marquee "Free shipping on orders over $50" / "Up to 5 year warranty" di halaman produk.

### 7.17 About
- Judul "About". "About Rivulet Ceramics Lab" / "Powering the future of energy." / "Rivulet Ceramics Lab has a strong tradition of innovation. We provide smart, safe, and reliable charging solutions, and our chargers are trusted by some of the world's leading vehicle manufacturers." / "Our history" / "Explore history".
- Fakta kunci: "Founded 1997 in Vikmanshyttan, Sweden", "100+ vehicle manufacturers", "1.5M+ chargers sold each year", "50+ Countries", "500+ employees", "3 Subsidiaries", "2 Divisions".
- "Our divisions" — "Rivulet Ceramics Lab Consumer" ("smart battery chargers, accessories, and solutions designed to enhance the lives of consumers worldwide") dan "Rivulet Ceramics Lab Professional" ("smart battery management solutions for workshops, vehicle OEMs, and EV charging infrastructure").
- "Meet the people who power Rivulet Ceramics Lab" / "Rivulet Ceramics Lab Executive Management team" / "Board of Directors".
- Footer di halaman ini juga menampilkan link "Sustainability" yang tidak tercantum di footer homepage. Tidak ada harga di halaman ini.

### 7.18 Help / Rivulet Ceramics Lab Assist
- "Welcome to Rivulet Ceramics Lab Assist" / "Rivulet Ceramics Lab Assist helps you with everyday questions for your 12v/24v or EV Chargers and includes product information, a product selector tool, troubleshooting, user manuals, compatible accessories and much more. It draws on Rivulet Ceramics Lab's knowledge and documentation to point you in the right direction—fast." / "Want to talk to someone?" / "Try Rivulet Ceramics Lab Assist first—it can often sort things out quickly. If not, you will be guided to our support team contact form for further help." / "How can we help you?" — Product Selector Tool ("Not sure which charger is right for your vehicle or battery? Our Product Selector Tool will guide you to the right product for your needs."), Product Support ("Troubleshooting | User Manuals | Check Accessory Compatibility | Find Support Answers"), General Questions ("Contact Us for General Rivulet Ceramics Lab Questions"), Sales Enquiry - Contact Form ("Sales enquiries only - Not support related").
- Nav: EVSE Firmware, EVSE Customer Guides, EVSE Documents, SKILLBASE, Warranty & Returns; language selector English (Dansk, Nederlands, Suomi, Français, Deutsch, Italiano, Norsk, Español, Svenska).
- Tidak ada harga, tidak ada nomor telepon/alamat email terlihat di halaman ini.
- Region/tombol "Loading…" tampil di bawah heading utama (widget chat/asisten masih loading).

## 8. KOMPONEN & INTERAKSI

- Top bar: berotasi antara 2 item (1/2, 2/2).
- Hero carousel: 4 slide, 4 indikator progress-bar, tombol "Go to slide 1–4".
- Tab produk: Battery Chargers 12V (terbuka) / Boosters / EV Chargers / Accessories / New products; carousel produk 8 kartu.
- Strip marquee di halaman produk: "Free shipping on orders over $50" / "Up to 5 year warranty".
- Section video: "Video Player is loading." + spinner (macet, bukan video yang diputar).
- Pop-up lokasi: muncul setelah reload, tombol "Back to previous market" dan "Dismiss".
- Form halaman produk "Back in stock alert": tombol "Subscribe" — tidak diisi/dikirim.
- Halaman Help: region/tombol "Loading…" di bawah heading utama.
- Widget "SMART ASSISTANCE - FAQ" mengambang kanan bawah.
- Hover effect dan scroll-reveal tidak diuji secara khusus.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Top bar berotasi antara 2 item | Otomatis | Item top bar berganti antara "Up to 5 year warranty" dan Trustpilot "Excellent", 5 bintang, "1,176 reviews on Trustpilot" (1/2, 2/2) | opacity 200ms ease-out (delay 200ms) + transform 300ms ease-out (delay 300ms) | V |
| 2 | Hero carousel ganti slide | Klik "Go to slide 1–4" | Slide hero berganti antara 4 slide (Black Deals / Rivulet Ceramics Lab BOOSTERS / CS Series / NXT Series) | 1000ms (swiper speed, effect slide) | V |
| 3 | Indikator progress-bar hero | Klik "Go to slide 1–4" / ganti slide | Indikator progress-bar slide aktif terisi; indikator slide lain kosong | 4.9s linear forwards (bullet-fill, calc(--cycle-speed 5000ms - .1s)), delay 1s | V |
| 4 | Tab produk berganti | Klik tab | Tab terpilih berganti (Battery Chargers 12V terbuka); isi tab lain tidak tercatat | tidak tercatat | V |
| 5 | Carousel produk 8 kartu | Klik / geser | Kartu produk yang terlihat berganti di dalam tab Battery Chargers 12V | tidak tercatat | V |
| 6 | Strip marquee halaman produk | Otomatis | Teks "Free shipping on orders over $50" / "Up to 5 year warranty" berjalan berulang | tidak tercatat | V |
| 7 | Pop-up lokasi muncul | Reload halaman | Kotak putih "You've been redirected to Rivulet Ceramics Lab USA based on your location." muncul di tengah atas setelah reload | 250ms cubic-bezier(.49, .025, .685, 1) (opacity + transform + visibility) | V |
| 8 | Video "Power Every Moment" loading | Load halaman | Teks "Video Player is loading." dengan spinner melingkar di latar hitam; video tidak pernah terlihat diputar | spinner 1.1s cubic-bezier(.6,.2,0,.8) infinite (VideoJS) | V |
| 9 | Gambar produk termuat progresif | Scroll | Beberapa gambar produk masih loading (dilaporkan "pending" / tidak lengkap) saat scrolling | tidak tercatat | V |
| 10 | Hero carousel auto-advance | Otomatis | Interval auto-advance tidak teramati selama observasi | 5000ms interval (--cycle-speed di HTML) | B |
| 11 | Top bar auto-rotation interval | Otomatis | Interval rotasi tidak teramati; hanya pergantian 1/2 dan 2/2 yang terlihat | tidak tercatat | B |
| 12 | Isi tab Boosters / EV Chargers / Accessories / New products | Klik tab | Isi tab selain Battery Chargers 12V tidak terverifikasi | tidak tercatat | B |
| 13 | Pencarian "Search" | Klik | Perilaku drawer/halaman pencarian tidak terverifikasi | tidak tercatat | B |
| 14 | Market selector "USA" | Klik | Pemilih tidak dibuka; opsi market/bahasa lain tidak terverifikasi | tidak tercatat | B |
| 15 | Account / favorit / Cart | Klik | Alur akun, favorit, dan keranjang/checkout tidak dites (pembelian di luar cakupan) | tidak tercatat | B |
| 16 | Quiz "Meet your Match" / "Start" | Klik "Start" | Alur quiz / Product selector tidak dites; tombol tidak diklik | tidak tercatat | B |
| 17 | Widget "SMART ASSISTANCE - FAQ" dibuka | Klik widget | Isi panel setelah widget dibuka tidak terverifikasi | tidak tercatat | B |
| 18 | Widget Help "Loading…" | Load halaman | Widget chat/asisten masih loading; isi dan perilaku setelah loading tidak terverifikasi | tidak tercatat | B |
| 19 | Video "Power Every Moment" autoplay / durasi | Otomatis | Apakah video pernah diputar, isi, kontrol, atau durasinya tidak terverifikasi — saat dilihat masih "Video Player is loading." | tidak tercatat | B |
| 20 | Cookie banner di region lain / setelah dwell lebih lama | Load halaman | Tidak ada banner yang muncul di sesi ini; apakah banner muncul di region lain atau setelah dwell lebih lama tidak terverifikasi | tidak tercatat | B |
| 21 | "Add to cart" / "Learn more" per kartu | Klik | Alur keranjang dan halaman tujuan "Learn more" tidak dites | tidak tercatat | B |
| 22 | Hover state (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 23 | Scroll-reveal / animasi saat scroll | Scroll | Tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 24 | Loader awal | Load halaman | Tidak ada loader yang teramati di load pertama maupun kedua reload | tidak tercatat | X |
| 25 | Cookie banner / consent | Load halaman | Tidak ada banner cookie yang terlihat di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 26 | Form newsletter / signup di homepage | — | Tidak ada form newsletter/signup di homepage — pencarian teks "Subscribe" hanya mengembalikan link footer "Cookie Policy" | tidak tercatat | X |
| 27 | Dropdown mata uang terpisah | — | Tidak ada dropdown mata uang terpisah; hanya tombol market selector "USA" dengan bendera US | tidak tercatat | X |

Terdokumentasi: 9 gerakan. Belum teramati: 14 gerakan/elemen. Tidak ada di situs: 4 elemen.

## 9. ALUR

- Belanja: homepage → tab Battery Chargers 12V → klik produk → halaman produk MXS 5.0 NA → "Add to cart for $99.00". Checkout TIDAK dites.
- Listing: SHOP → /collections/all → filter / "Sort by: Featured" → "Showing 53 product(s)" → klik produk.
- Quiz: "Find your charger" / "Meet your Match" → "Start" (tidak diklik, alur tidak terverifikasi).
- Bantuan: header SUPPORT → rivuletceramicslab.example (Rivulet Ceramics Lab Assist) → Product Selector Tool / Product Support / General Questions / Sales Enquiry.
- Pop-up lokasi: reload homepage → pop-up muncul → "Back to previous market" atau "Dismiss".
- Back in stock: halaman produk → form "Back in stock alert" → "Subscribe" (tidak diisi/dikirim).

## 10. RESPONSIF

- Hanya desktop (1919×998) yang teramati.
- Layout mobile, layout tablet, dan perilaku responsif apa pun: TIDAK terverifikasi — tulis "tidak terverifikasi", jangan ditebak.

## 11. YANG TIDAK ADA

- TIDAK ADA loader (load pertama maupun kedua reload).
- TIDAK ADA cookie banner / dialog consent di halaman mana pun yang dikunjungi.
- TIDAK ADA form newsletter/signup di homepage.
- TIDAK ADA dropdown mata uang terpisah (hanya market selector "USA").
- TIDAK ADA video yang diputar di section "Power Every Moment" (hanya "Video Player is loading." + spinner); TIDAK ADA elemen video lain di homepage, shop, produk, About, atau Help.
- TIDAK ADA tombol play/pause, timeline, atau durasi pada video.
- TIDAK ADA halaman About di /pages/about-us (tebakan itu 404).

## 12. YANG BELUM PASTI

- **SELISIH HARGA SEK vs USD — WAJIB DICATAT:** cross-check API SAJA (storefront Swedia, TIDAK terlihat di situs live US): NXT 5 EU SEK 1295.00, XS 7000 SEK 1199.00, MXS 5.0 EU SEK 1095.00, XS 0.8 EU SEK 619.00, PRO25SE EU SEK 4995.00, D250SE SEK 3995.00, MXS 10 EU SEK 2195.00, NXT 15 EU SEK 2795.00, CS ONE (Gen 2) EU SEK 2495.00, MXS 7.0 EU SEK 1795.00 — semua satu varian "Default Title", in stock, tanpa harga sale. **LIVE MENANG: replika memakai harga USD live; harga SEK hanya dicatat sebagai selisih di §12 ini + laporan beda, TIDAK dipakai sebagai harga replika.** Semua harga di situs live dalam USD, ditampilkan mis. "$99.00".
- Durasi animasi/carousel/video, perilaku autoplay, hover effect, timing scroll-reveal — tidak tercatat; tidak diukur.
- Video: apakah video "Power Every Moment" pernah diputar, isi, kontrol, atau durasinya — saat dilihat masih menampilkan "Video Player is loading."
- Cookie banner: tidak ada yang muncul di sesi ini (storefront US, tidak ada consent yang diklik); apakah banner muncul di region lain, setelah dwell lebih lama, atau setelah pop-up lokasi ditutup — tidak terverifikasi.
- Layout mobile, tablet, checkout, cart, akun/sign-in, dan apa pun di balik sign-in — tidak terverifikasi (tidak dicoba, sesuai penugasan).
- Perilaku currency selector dan harga non-USD seperti ditampilkan di situs live — hanya selector market "USA" dan harga USD yang terlihat; harga SEK di atas hanya data katalog API.
- Listing shop penuh di luar ~25 produk pertama yang tampil di teks (total 53 produk) dan harga di setiap halaman produk — tidak terverifikasi.
- Apakah pop-up lokasi muncul di setiap kunjungan pertama — pop-up muncul di reload satu tab tapi tidak di load homepage tab baru.
- Nama brand di bawah "Trusted by leading brands" — logo hanya berupa gambar, nama tidak terbaca di teks halaman.
- Isi tab produk selain Battery Chargers 12V, isi jawaban Help/Rivulet Ceramics Lab Assist setelah "Loading…", dan alur quiz "Meet your Match" — tidak terverifikasi.
- **Anomali jujur:** (1) load pertama menampilkan hero slide 2 (RB Boosters), reload menampilkan slide 1 (Black Deals) — biarkan apa adanya; (2) section video macet di "Video Player is loading." + spinner — replika menampilkan keadaan macet itu, bukan video yang diputar; (3) pop-up lokasi hanya muncul setelah reload di satu tab, tidak di load tab baru — replika menampilkan sekali per sesi; (4) harga SEK katalog API berbeda dari harga USD live — live menang, SEK tidak dipakai.

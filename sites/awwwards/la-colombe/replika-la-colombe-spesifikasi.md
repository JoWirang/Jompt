# Spesifikasi Replika — Nori Pantry East (#27)

- **Nama situs:** Nori Pantry East
- **URL:** https://noripantryeast.example
- **JENIS SITUS:** Toko online / e-commerce (kopi)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live oleh pengamat, batch 6 proyek 2145 template)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch6-2026-11-26.md`, bagian "## 27. Nori Pantry East" + "Catatan penutup"
- **Catatan:** hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

Nori Pantry East Coffee Workshop — toko online kopi (roasted coffee, ready-to-drink, gift sets, subscription, membership). Semua harga live ditampilkan dengan "$" saja, tanpa kode mata uang di halaman; katalog toko mengonfirmasi USD. Di build replika hanya ditulis "$", tidak pernah ditulis "USD".

## 2. PETA SITUS

Banyak halaman. Halaman utama yang direplika: homepage + halaman listing kopi + halaman produk Coralie (ketiganya dibangun dalam satu build `index.html` dengan navigasi anchor, karena tugas ini hanya meminta tiga file build).

- Homepage: https://noripantryeast.example
- Listing kopi: https://noripantryeast.example — judul "Whole Bean Coffee - Fresh Roasted & High Quality - Nori Pantry East", heading "Coffee". 13 produk ditampilkan, 21 total.
- Halaman produk: https://noripantryeast.example — judul "Coralie Dark Roast Coffee - Nori Pantry East Coffee Roasters".
- Contact: footer "Contact" membuka https://noripantryeast.example — "Submit a request – Nori Pantry East Coffee Workshop" (form Nori Pantry East, tidak direplika penuh; hanya dicatat).
- Help/FAQ: https://noripantryeast.example — Help Center "Nori Pantry East Coffee Workshop", kategori: Subscriptions, Orders & Shipping, Our Company & Cafes, Product Information, Wholesale Accounts. Padanan About terdekat: kategori "Our Company & Cafes" > "About the Company" (3 artikel).
- **TIDAK ADA halaman About/Our Story mandiri:** https://noripantryeast.example dan https://noripantryeast.example keduanya mengembalikan "404 PAGE NOT FOUND — The page you requested does not exist." + "Continue Shopping". Tidak ada tautan About/Our Story di header atau footer. Replika TIDAK punya halaman About mandiri; About hanya sebagai section di Help Centre (Nori Pantry East).

## 3. PALET WARNA (perkiraan visual)

- Latar utama: putih.
- Bar atas: gelap (hitam/charcoal) untuk bar pengumuman; biru pucat untuk bar "30% OFF SITEWIDE".
- Hero: latar merah, dengan kotak hadiah, tas kopi, dan kaleng.
- Strip ulasan: emas ("★★★★★ Over 14,000 five-star reviews").
- Teks utama: hitam/charcoal; aksen: merah (hero), emas (strip ulasan), biru pucat (bar promo).
- Semua hex adalah perkiraan visual.

## 4. TIPOGRAFI

- Font display: sans-serif tebal untuk H1 "30% Off Sitewide" dan heading section.
- Font isi: sans-serif regular untuk teks produk dan deskripsi.
- Huruf kapital semua dipakai pada label seperti "BECOME A VIP TODAY", "FREE US SHIPPING on all orders $50+", "WE SOURCE. WE ROAST. WE BREW.", "PROUDLY ROASTED IN FERNVALE", "MEDIUM ROAST", "DARK ROAST".
- Berat font persis tidak terverifikasi dari stylesheet; dicatat sebagai teramati secara visual.

## 5. LAYOUT UMUM

- Layout e-commerce standar: bar pengumuman ganda di atas, header dengan logo tengah, hero full-width, grid produk bestsellers, section bundler, subscription, membership, cafés, newsletter footer, footer tautan lengkap.
- Grid kartu produk dengan foto, nama, rating, harga, tombol "Quick Add +".
- Radius sudut kecil; bayangan ringan pada kartu (teramati secara visual, nilai persis tidak tercatat).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (atas ke bawah)
1. Bar atas gelap: "Our Gift to You: Free Shipping over $25" + "Start Shopping →"
2. Bar biru pucat: "30% OFF SITEWIDE" + countdown live
3. Header/nav
4. Hero: H1 "30% Off Sitewide"
5. Strip emas: "★★★★★ Over 14,000 five-star reviews"
6. "Bestsellers" (H1) + "Shop all →"
7. "Build your perfect coffee lineup" / Brew Bundler
8. Strip: "FREE US SHIPPING on all orders $50+", "WE SOURCE. WE ROAST. WE BREW.", "PROUDLY ROASTED IN FERNVALE"
9. Subscriptions
10. Membership: "BECOME A VIP TODAY"
11. "Our Cafés" + video barista
12. Newsletter footer
13. Footer lengkap + wordmark besar
14. Dialog cookie kiri bawah (fixed, di setiap halaman)

### Halaman listing kopi (/collections/coffee)
1. Heading "Coffee"
2. Filter: "Roast Level", "Grind", "Coffee Type", "Filter by"
3. Grid produk — 13 ditampilkan, 21 total
4. Subscription di bawah (harga tidak ditampilkan di view listing ini, tidak seperti homepage)

### Halaman produk Coralie (/products/coralie)
1. H1 "Coralie", "$16", "12 OZ", rating, "94% would recommend this product"
2. Deskripsi, Roast Level, Tasting Notes, Origins, How We Like It
3. Opsi Size / Grind / pembelian (One-Time / Subscribe)
4. "Add to Cart - $16", "Buy it now", "Estimated Delivery 3–6 business days", "Free US Shipping For orders $50+"
5. "Frequently Bought Together"
6. "Featured Reviews"
7. "Bold flavors to start your day."

## 7. PER SECTION

### 7.1 Bar atas
- Bar gelap: "Our Gift to You: Free Shipping over $25" + "Start Shopping →".
- Bar biru pucat: "30% OFF SITEWIDE" dengan countdown live berdetik tiap detik. Nilai awal saat observasi: "04 d : 20 h : 15 m : 05 s" (juga teramati "04 d : 20 h : 12 m : 48 s", "04 d : 20 h : 11 m : 27 s", "04 d : 20 h : 07 m : 25 s").

### 7.2 Header/nav
- Kiri: "Roasted Coffee +", "Ready to Drink +", "Gifts & Sets".
- Tengah: logo "Nori Pantry East COFFEE WORKSHOP".
- Kanan: "Coffee Quiz", "Membership", "Cafés", ikon search, ikon Account, ikon cart.
- Juga tombol "Enable accessibility" dan tautan "Accessibility Statement" kiri atas.

### 7.3 Hero
- Gambar statis, latar merah, kotak hadiah, tas kopi dan kaleng. Tidak ada video/kontrol play yang terlihat.
- H1: "30% Off Sitewide".
- Sub-teks: "The biggest sale of the year is finally here."
- Tautan: "Shop now →".
- Strip emas di bawah: "★★★★★ Over 14,000 five-star reviews".

### 7.4 Bestsellers (H1) + "Shop all →"
Pola kartu: foto, nama, rating, harga, deskripsi singkat, badge, tombol "Quick Add +".
- Peppermint Mocha Tap Latte — "New", "Rated 4.7 out of 5 from 494 reviews", "$34", "Worth waiting all year for."
- Nerina — "Rated 4.7 out of 5 from 1166 reviews", "$16", "Our beloved medium roast, made for espresso", "MEDIUM ROAST".
- Triple Tap Latte — "Rated 4.3 out of 5 from 705 reviews", "$34", "Our ridiculously frothy, coffee-forward favorite".
- Coralie — "Rated 4.8 out of 5 from 1187 reviews", "$16", "Rich, bold, and beloved at our cafés for decades", "DARK ROAST".
- Setiap kartu punya tombol "Quick Add +".

### 7.5 Build your perfect coffee lineup / Brew Bundler
- H2: "Build your perfect coffee lineup".
- "Mix any coffees you love with our Brew Bundler. The more you add, the more you save."
- "Spend $60 → 10% off", "Spend $80 → 15% off", "Spend $100 → 20% off".
- Tautan: "Build Your Bundle".
- "FREE US SHIPPING on all orders $50+", "WE SOURCE. WE ROAST. WE BREW.", "Coffee without compromise.", "PROUDLY ROASTED IN FERNVALE", "Established in Fernvale. Inspired by the world."

### 7.6 Subscriptions
- "Never run out of the good stuff."
- "With a subscription, you'll always be ready for your next sip."
- "- Free shipping on orders $35+", "- 10% off every order", "- Set & forget it with automatic deliveries".
- Tautan: "Shop all subscriptions →".
- Produk: Dark & Medium Coffee Subscription "$16" ("Dark/Medium coffees selected monthly by our roasters"); Medium & Light Coffee Subscription "$18"; Roaster's Selection Coffee Subscription "$17".
- **Anomali situs (WAJIB dicatat):** di ketiga kartu subscription terlihat error situs "Liquid error (snippets/picture line 69): invalid url input". Replika TIDAK mereproduksi error itu sebagai fitur; build menampilkan kartu subscription normal dengan catatan jujur di sini. Apakah error itu memengaruhi pembelian: tidak terverifikasi (hanya teramati sebagai teks yang terlihat).

### 7.7 Membership
- H2: "BECOME A VIP TODAY".
- "YOUR ALL-ACCESS UPGRADE", "MEMBER", "$44 / YEAR".
- "Exclusive Pricing: 15% Off Select Products", "Free shipping on all orders", "15% Cash Back on All Orders", "Early Access to Seasonal Products", "20% Welcome Discount", "Semi-Annual Members Sale".
- Tombol: "Add to Cart +".
- "NOT QUITE READY YET?", "SUBSCRIBER", "Get your favorites on repeat", "Free shipping over $35", "10% off Every Order", tautan "Explore Subscriptions".

### 7.8 Our Cafés
- "Where it all started: warm hospitality, great conversations, and the smell of freshly made coffee. Everyone's welcome at Nori Pantry East."
- Tautan: "Cafés near me →".
- Video barista ("baristas working behind the bar at our cafe") — tanpa kontrol/durasi yang terlihat. Di replika, video disimulasikan sebagai gambar diam dengan catatan jujur; TIDAK ada elemen `<video>` di build.

### 7.9 Halaman listing kopi (/collections/coffee)
- Judul: "Whole Bean Coffee - Fresh Roasted & High Quality - Nori Pantry East". Heading: "Coffee".
- 13 produk ditampilkan, 21 total. Filter: "Roast Level", "Grind", "Coffee Type", "Filter by".
- Harga yang terlihat: Coralie $16, Nerina $16, Larkfield $17, All Dark $17, Deep Dusk - Organic $18, Mirabel $17, Bramble Blend - Organic $18, Fernside $18, Wayfinder $18. (Nama 4 produk lain dari 13 yang ditampilkan tidak tercatat di laporan inspeksi — tidak dikarang.)
- Harga lain dari katalog: $38 (Oatmilk Tap Latte 12 Pack), $47 (Bestsellers Gift Box, di hasil pencarian), Cold Brew 12 Pack $34.

### 7.10 Halaman produk Coralie
- H1 "Coralie", "$16", "12 OZ", "Rated 4.8 out of 5 stars Based on 1,187 reviews", "94% would recommend this product".
- Teks: "When we say Coralie's our signature blend, we mean it. It's been on drip at our cafés—and some of America's finest restaurants—for over 30 years. Coralie is deeply roasted, comfortably chocolatey, and perfect straight up or with a splash of milk."
- "Roast Level: Dark", "Tasting Notes: Baker's Chocolate, Red Wine, Spices", "Origins: A unique blend of thoughtfully sourced specialty Arabica beans showcasing Latin American coffees.", "How We Like It: Classic drip brew, plain or with milk", "Batch Roasted in Fernvale", "Café-quality coffee, made for home".
- Opsi: Size 12 oz / 5 lb (varian 5 lb $88 di katalog); Grind Whole Bean / Ground; One-Time Purchase $16 / Subscribe and Save 10% $14.40 ("Subscribe $14.40 was $16", "Save 10%"); pengiriman "Every 2 weeks (Most Popular)".
- "Add to Cart - $16", "Buy it now", "Estimated Delivery 3–6 business days", "Free US Shipping For orders $50+".
- Review unggulan (5 bintang): Mira, 04 Oct 2025, "A consistent purchase"; Kira, 30 Sep 2025; Marek, 30 Sep 2025.
- "Frequently Bought Together": Nerina $16, Coralie - 3oz Filter Packs $288, All Dark $17, Mirabel $17 (juga 5 lb $95), Deep Dusk - Organic $18 (5 lb $101), Coralie K-Cup Pods $11.45 (10 Pods), $18.68 (20 Pods, "SAVE 18%").
- Section: "Featured Reviews", "Bold flavors to start your day."
- Banyak tile video di halaman ini menampilkan "Unable to play media." di browser observasi.

### 7.11 Newsletter footer
- "Sign up for FREE SHIPPING and breaking news about our brews!"
- Field "Enter your email" (wajib) + tombol "Sign Up" dengan "→". Tidak diisi atau dikirim selama observasi.

### 7.12 Footer
- Kolom/tautan: Careers, Press, Wholesale, Contact, Blog, Find in Store, Return Policy, FAQ, Website Terms & Conditions, Accessibility Statement, Privacy Policy, "Do Not Sell or Share My Personal Information", "CA Transparency in Supply Chains Act", "Supplier Code of Conduct", "Human Rights Policy", "Manage Cookies Settings".
- Ikon sosial: Facebook, X, Pinterest, Instagram, YouTube, TikTok.
- "Copyright 2026, Nori Pantry East Coffee Workshop. All Rights Reserved."
- "Roasted with love in Fernvale".
- Wordmark besar: "Nori Pantry East COFFEE WORKSHOP®".

### 7.13 Dialog cookie (kiri bawah, di setiap halaman, tidak diklik)
- Wording: "We and certain third parties may use cookies or similar technologies to collect and process data when you visit our sites. This data may relate to your use of our sites, your preferences, your device, or other information about you. We and third parties may use this information for a variety of purposes, such as enabling the sites to function, to personalize your experience when using our sites, to provide you with advertisements based on your interests, and for analytical purposes. By using this website, you agree to this collection and disclosure in accordance with our Privacy Policy".
- Tombol: "Manage Cookies Settings", "Reject All Cookies", "Accept All Cookies", "Close" (X).

### 7.14 Drawer pencarian
- "What can we help you find?", "Search".
- "Popular Searches": Espresso, Nerina, Coralie, Decaf, Cold Brew, Subscriptions, Larkfield.
- "Popular Products": All Dark $17, Coralie $16, Wayfinder $18, Bestsellers Gift Box $47.

### 7.15 Help Centre (Nori Pantry East) — dicatat, tidak dibangun penuh
- "Nori Pantry East Coffee Workshop" Help Center, "How can we help?" pencarian.
- Artikel yang dipromosikan: "• Is there a promotion or discount I can use right now?" (tentang 30% off).
- "Our Company & Cafes": section "About the Company" (3 artikel: "Did Orchard Foods acquire Nori Pantry East?", "How can I reach Nori Pantry East's Client Service team?", "What does the name 'Nori Pantry East' mean?"), "Cafes" (3 artikel), "Nori Pantry East in the Community" (1 artikel).
- Artikel yang dibuka: "'Nori Pantry East' is our word for 'the pantry.' We chose a leaf as our logo because it represents peace in cultures and languages around the world." Diperbarui 21 Oct 2026, "136 out of 154 found this helpful".

## 8. KOMPONEN & INTERAKSI

- Countdown promo: berdetik tiap detik (lihat §8A).
- Carousel: Bestsellers; "Bold flavors to start your day." (produk terkait, tombol "Previous slide"/"Next slide"); carousel media yang di-upload pelanggan di halaman Coralie. Tidak ada auto-rotation yang teramati selama kunjungan.
- Video: kartu produk Nerina ("A hand reaching into coffee beans and pulling some out"), kartu Triple Tap Latte ("Frothy coffee spilling over a glass"), section Cafés (barista). Tanpa kontrol/durasi yang terlihat.
- Modal promo load pertama: muncul di tengah di atas hero hanya di load pertama (tab t1); TIDAK muncul lagi di reload 1, reload 2, atau di tab baru. Wording persisnya tidak tertangkap — tidak dikarang.
- Dialog cookie: fixed kiri bawah di setiap halaman; tidak diklik selama observasi.
- Drawer pencarian: menampilkan Popular Searches dan Popular Products.
- Form: newsletter footer (email + "Sign Up"); form produk Coralie (Size/Grind/pembelian); form kontak help desk. Tidak ada yang diisi/dikirim.
- **Loader: TIDAK ADA.** Tidak ada loader, preloader, layar logo, persen, atau spinner di load pertama, reload 1, maupun reload 2. Setiap load langsung ke hero.
- Hero: gambar statis, bukan video.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Countdown "30% OFF SITEWIDE" berdetik | Otomatis, tiap detik | Angka countdown berkurang tiap detik (contoh "04 d : 20 h : 15 m : 05 s" → "04 d : 20 h : 12 m : 48 s") | tidak tercatat | V |
| 2 | Video kartu produk Nerina | Otomatis / tampil | Video "A hand reaching into coffee beans and pulling some out" bergerak | tidak tercatat | V |
| 3 | Video kartu produk Triple Tap Latte | Otomatis / tampil | Video "Frothy coffee spilling over a glass" bergerak | tidak tercatat | V |
| 4 | Video section Our Cafés | Otomatis / tampil | Video "baristas working behind the bar at our cafe" bergerak | tidak tercatat | V |
| 5 | Carousel Bestsellers | Klik kontrol carousel | Kartu bestseller bergeser | tidak tercatat | V |
| 6 | Carousel "Bold flavors to start your day." | Klik "Previous slide" / "Next slide" | Produk terkait bergeser | tidak tercatat | V |
| 7 | Carousel media pelanggan halaman Coralie | Klik kontrol carousel | Media yang di-upload pelanggan bergeser | tidak tercatat | V |
| 8 | Modal promo load pertama muncul | Load pertama (sekali saja) | Modal promosi muncul di tengah di atas hero; tidak muncul lagi di reload 1, reload 2, atau tab baru | tidak tercatat | V |
| 9 | Hover state (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 10 | Scroll-reveal / animasi masuk viewport | Scroll | Tidak diukur; tidak ada durasi atau state yang tercatat | tidak tercatat | B |
| 11 | Auto-rotation carousel | Otomatis | Tidak ada auto-rotation yang teramati selama kunjungan | tidak tercatat | B |
| 12 | Autoplay video | Otomatis | State autoplay tidak tercatat; tidak ada state autoplay atau durasi yang bisa diukur | tidak tercatat | B |
| 13 | Kontrol / durasi video | Tampil | Tidak ada kontrol play/pause atau durasi yang terlihat di teks halaman | tidak tercatat | B |
| 14 | "Quick Add +" setelah diklik | Klik "Quick Add +" | Tombol tidak diklik selama observasi; perilaku setelah klik belum teramati | tidak tercatat | B |
| 15 | "Add to Cart - $16" / "Buy it now" Coralie setelah diklik | Klik tombol | Tombol tidak diklik selama observasi; perilaku setelah klik belum teramati | tidak tercatat | B |
| 16 | Filter listing (Roast Level, Grind, Coffee Type) | Klik filter | Filter tidak dipakai selama observasi; perubahan hasil belum teramati | tidak tercatat | B |
| 17 | Dropdown nav "Roasted Coffee +" / "Ready to Drink +" | Klik / hover | Isi dropdown tidak tercatat di laporan inspeksi | tidak tercatat | B |
| 18 | Brew Bundler interaktif ("Build Your Bundle") | Klik tautan | Alur bundler tidak dibuka selama observasi | tidak tercatat | B |
| 19 | Form newsletter setelah submit | Submit | Form tidak diisi atau dikirim; konfirmasi/validasi belum terverifikasi | tidak tercatat | B |
| 20 | Tombol dialog cookie setelah diklik | Klik tombol cookie | Dialog tidak diklik selama observasi; perilaku setelah klik belum teramati | tidak tercatat | B |
| 21 | Wording modal promo load pertama | Load pertama | Teks modal tidak tertangkap dalam teks halaman yang bisa dibaca sebelum menghilang | tidak tercatat | B |
| 22 | Loader / preloader | Load halaman | Tidak ada loader yang terlihat di load pertama, reload 1, maupun reload 2 | tidak tercatat | X |
| 23 | Halaman About / Our Story mandiri | Navigasi | /pages/our-story dan /pages/about keduanya 404; tidak ada halaman About mandiri | tidak tercatat | X |
| 24 | Pemilih mata uang | Tampil | Tidak ada pemilih mata uang yang terlihat di halaman live mana pun yang teramati | tidak tercatat | X |
| 25 | Video hero | Tampil | Hero adalah gambar statis; tidak ada elemen video atau kontrol yang terlihat | tidak tercatat | X |
| 26 | Pop-up newsletter | Load halaman | Tidak ada pop-up newsletter; hanya form newsletter di footer | tidak tercatat | X |

Terdokumentasi: 8 gerakan. Belum teramati: 13 gerakan/elemen. Tidak ada di situs: 5 elemen.

**Catatan countdown (pilihan replika):** target waktu countdown di build dihitung dari tanggal observasi 26 Nov 2026 ditambah nilai awal yang teramati ("04 d : 20 h : 15 m : 05 s"), yaitu target 1 Des 2026 sekitar pukul 03:02 +03. Target ini adalah pilihan replika — tanggal berakhir promo yang sebenarnya tidak tercatat di laporan inspeksi.

## 9. ALUR

- Belanja: homepage → listing kopi (/collections/coffee) → halaman produk Coralie → pilih Size (12 oz / 5 lb), Grind (Whole Bean / Ground), pembelian (One-Time $16 / Subscribe $14.40) → "Add to Cart - $16" atau "Buy it now". Checkout tidak dites (di luar cakupan).
- Subscription: pilih paket subscription ($16 / $18 / $17) → "Shop all subscriptions →". Alur setelah klik tidak terverifikasi.
- Membership: "$44 / YEAR" → "Add to Cart +". Alur setelah klik tidak terverifikasi.
- Kontak: footer "Contact" → form Nori Pantry East "Submit a request" (email wajib, dropdown "How can we help?", Subject wajib, Details wajib, Order ID opsional, Attachments opsional, tombol "Submit"; balasan 1–3 hari kerja, Senin–Jumat 9 am–6 pm EST). Form tidak diisi/dikirim.
- Pencarian: ikon search → drawer "What can we help you find?" → Popular Searches / Popular Products.

## 10. RESPONSIF

- Hanya desktop yang teramati (viewport observasi batch 6). Layout mobile, layout tablet, dan perilaku responsif apa pun: tidak terverifikasi, tidak ditebak.

## 11. YANG TIDAK ADA

- Loader / preloader (tidak ada sama sekali).
- Halaman About / Our Story mandiri (keduanya 404).
- Pemilih mata uang.
- Video hero (hero gambar statis).
- Pop-up newsletter.
- Error "Liquid error (snippets/picture line 69): invalid url input" — error situs yang terlihat di kartu subscription; BUKAN elemen desain dan TIDAK direproduksi di build.

## 12. YANG BELUM PASTI

- Wording persis modal promosi load pertama (muncul sekali saja, teks tidak tertangkap).
- Timing modal load pertama yang pasti dan apakah modal muncul lagi di profil browser segar.
- State autoplay video apa pun, kontrol play, atau durasi: tidak tercatat.
- Durasi animasi/hover/scroll-reveal dan timing auto-rotation carousel apa pun: tidak tercatat.
- Apakah error "Liquid error" di kartu subscription memengaruhi pembelian: tidak terverifikasi.
- Layout mobile, alur checkout, area akun/sign-in, dan apa pun di balik sign-in: tidak terverifikasi (tidak dicoba, sesuai penugasan).
- Nama 4 produk lain dari 13 produk yang ditampilkan di halaman listing (hanya 9 harga/nama tercatat di laporan).
- Nilai hex warna yang persis (semua hex adalah perkiraan visual).

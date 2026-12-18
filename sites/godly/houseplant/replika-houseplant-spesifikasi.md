# SPESIFIKASI REPLIKA — Arunika Two (arunikatwo.example)
# URL: https://arunikatwo.example
# JENIS SITUS: Toko online / e-commerce (home goods / keramik / scent, Shopify, didirikan Seth Rogen, Evan Goldberg dan Michael Mohr)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + bacaan katalog).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, dari godly-fase-0-batch3-2026-11-22.md section 9)
# Catatan: TIDAK ADA nilai hex yang dipublikasikan di live site (teks fetch 22 Nov 2026) —
# semua hex di bawah ini adalah PERKIRAAN VISUAL dari observasi, bukan nilai dari stylesheet.
# Font "Helvetica Neue" berasal dari metadata filter galeri Godly (third-party reported),
# BUKAN dari kode live site — dilabeli di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/30-houseplant/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md section 9 (Fase 0).
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.

---

## 1. IDENTITAS
- Nama situs: Arunika Two
- URL: https://arunikatwo.example
- JENIS SITUS: Toko online / e-commerce — home goods, keramik dan scent (Shopify storefront, cdn.shop teramati di live fetch). Didirikan Seth Rogen, Evan Goldberg dan Michael Mohr; diluncurkan di Kanada 2018, AS 2021. Versi Kanada: Arunika Two.ca. Produk: keramik terinspirasi '70s/'80s (ashtray, vas, planter, lighter, scent) yang dirancang Seth Rogen.
- Judul halaman (title tag, per fetch Tole): "Ceramics, Home Goods & Accessories" — "| Arunika Two by Seth Rogen".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (homepage fetch pendek, 42 baris) ditambah bacaan katalog; Fase 0 dari pembukaan homepage di browser + bacaan katalog Poppy (s2).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://arunikatwo.example
- Nav header (terverifikasi di Fase 0, browser): Shop (dropdown), BLACK FRIDAY SALE, New, The Gift Guide, Ashtrays, Scent, Furniture; search, Account, Cart.
- Baris "Shop by collection" (terverifikasi Fase 0): New Arrivals, Gift Sets, Scent, Furniture, Best Sellers, Gloopy, Ashtrays, Smoke Accessories, By Seth, Home, Rugs, Shop All.
- Footer (label terlihat di Fase 0): kolom "Shop" (Shop All, New, Ashtrays, Scents, Furniture); kolom "Company" (Our Story, Collaborations, Drink Arunika Two); kolom "Support" (Contact, FAQ, Promo Terms); kolom "Social" (Instagram, TikTok); "Sign up for the Newsletter" (email + Subscribe; "By signing up you are agreeing with our Privacy Policy."); Accessibility, Privacy Policy, Terms of Service. Pengelompokan label ke kolom SESUAI urutan tercantum Fase 0; heading tiap kolom seperti tercantum.
- Halaman anak yang direplikasi dulu (per Fase 0): homepage (/), Shop All / Black Friday sale, halaman produk Ashtray by Seth (https://arunikatwo.example), Our Story (/pages/our-story).
- Halaman login: ikon Account membuka dialog (tidak dibuka/dimasuki saat observasi) — dicatat saja, tidak dibangun.
- Sifat konten: commerce DINAMIS/live (harga sale, stok per varian) + editorial statis. Hero homepage adalah grafik animasi BLACK FRIDAY (dengan kontrol "Pause animation") — tidak ada video/audio/peta/3D yang teramati. Feed Instagram tertanam (16 post, terbuka di popup). Bahasa Inggris saja, mata uang USD $. Tema krem/beige terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
- Latar halaman: krem/beige terang — perkiraan visual #F5EFE4 (krem hangat), dengan panel/section beige sedikit lebih gelap — perkiraan visual #EDE3D0.
- Teks utama: hitam/near-black — perkiraan visual #1A1714.
- Teks sekunder: cokelat-abu hangat — perkiraan visual #6B5D4F.
- Aksen warna dibawa oleh PRODUK itu sendiri (kemasan oranye terang dan pink neon, glasir keramik earthy yang jenuh) dengan latar bersih yang terang; chrome situs tetap tenang dan terang. Tidak ada warna aksen chrome tunggal yang tercatat.
- Harga sale: teks gelap biasa (tidak tercatat warna merah atau warna khusus untuk harga sale — jangan ditambah).
- Tidak ada gradien chrome yang tercatat; tidak ada warna lain yang ditambahkan.

## 4. TIPOGRAFI
- Font: Helvetica Neue — THIRD-PARTY REPORTED (metadata filter galeri Godly untuk situs ini; tidak terverifikasi dari kode live site). Dari fetch, tipenya terbaca sebagai sans yang bersih, ramah, dan tidak ribet — headline dan harga diset polos, membiarkan nama produk dan fotografi memimpin.
- Berat font: tidak tercatat berat pastinya di kedua sumber — JANGAN ditebak sebagai extra-bold; pakai regular/medium yang teramati sebagai sans polos.
- Tidak ada nama font lain yang dipublikasikan; jangan karang nama font lain.
- Radius sudut: tidak tercatat; bayangan: tidak tercatat; garis pemisah: tidak tercatat — jangan ditambah sebagai elemen desain baru.

## 5. LAYOUT UMUM
- Toko Shopify dengan homepage shop-first: hero animasi, lalu section brand, grid produk Best sellers, section scent, kartu kolaborasi, carousel quote pers, feed Instagram, footer.
- Grid produk: kartu produk seragam (foto, nama, harga bertingkat — lihat section 7.3). Kartu kolaborasi: gambar besar + judul + satu baris deskripsi.
- Tidak ada lebar maksimum / padding sisi / jarak antar-section yang tercatat dalam angka — jangan dikarang; pakai layout toko yang wajar dan konsisten.
- Tidak ada loader/preloader yang tercatat di kedua sumber — tidak terverifikasi apakah ada; jangan diasumsikan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif feed Instagram vs carousel quote TIDAK terverifikasi (lihat section 12):
1. Header / nav (logo, Shop, BLACK FRIDAY SALE, New, The Gift Guide, Ashtrays, Scent, Furniture; search, Account, Cart)
2. Baris "Shop by collection" (New Arrivals, Gift Sets, Scent, Furniture, Best Sellers, Gloopy, Ashtrays, Smoke Accessories, By Seth, Home, Rugs, Shop All)
3. Hero — grafik animasi BLACK FRIDAY + kontrol "Pause animation"
4. "Welcome to Arunika Two" / "WE LIKE NICE THINGS" (dengan "How We Got Here")
5. "Our most-loved" / Best sellers (grid 8 produk)
6. "Scents by Seth"
7. "Collaborations" (3 kartu)
8. Carousel quote pers (AD, Rolling Stone, Vice, Ad Week, UPROXX, Esquire, Bespoke, Wallpaper)
9. Feed Instagram tertanam (16 post, terbuka di popup)
10. Footer
Halaman Shop All / Black Friday sale: header/footer yang sama + grid produk katalog (lihat section 7.9).
Halaman produk Ashtray by Seth: header/footer yang sama + detail produk (lihat section 7.10).
Halaman Our Story (/pages/our-story): header/footer yang sama + H1, subhead, quote Seth Rogen, section founders, Best sellers, feed Instagram (lihat section 7.11).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri/tengah: logo Arunika Two (teks/logo — bentuk persis tidak tercatat; jangan dikarang detailnya).
- Menu (teks + urutan persis): Shop (dropdown), BLACK FRIDAY SALE, New, The Gift Guide, Ashtrays, Scent, Furniture.
- Kanan: search, Account, Cart.
- Isi dropdown Shop TIDAK tercatat — jangan dikarang (lihat section 12).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: jam live, kolom pencarian yang terbuka, ikon wishlist, pengalih bahasa, toggle gelap/terang.

### 7.2 Baris "Shop by collection"
- Label/daftar tautan (urutan persis): New Arrivals, Gift Sets, Scent, Furniture, Best Sellers, Gloopy, Ashtrays, Smoke Accessories, By Seth, Home, Rugs, Shop All.
- Posisi baris ini (di bawah header, di atas hero) mengikuti urutan tercantum Fase 0.

### 7.3 Hero (homepage)
- Grafik animasi BLACK FRIDAY (bukan video) dengan kontrol "Pause animation".
- Teks hero (verbatim):
  - "NOW LIVE"
  - "UP TO 30% OFF" (tampil sebagai gambar/grafik)
  - "Black Friday is open to everyone. No code needed, and quantities are limited."
  - Tombol/tautan: "Shop the Sale"
  - "Exclusions apply. While supplies last."
- Visual persis grafik animasi TIDAK tercatat rinci (warna/bentuk/gerakan) — replika memakai grafik animasi sederhana dengan teks di atas dan kontrol "Pause animation" yang berfungsi; lihat section 12.
- TIDAK ADA tombol lain di hero.

### 7.4 "Welcome to Arunika Two" / "WE LIKE NICE THINGS"
- Judul section: "Welcome to Arunika Two"
- Heading besar: "WE LIKE NICE THINGS"
- Paragraf (verbatim): "We started Arunika Two because we love weed and believe the objects we use to smoke should be just as thoughtful and beautiful as the plant itself. We pour that love into everything we create, and we're proud to share it with all of you."
- Atribusi: "— Seth, Evan & Mikey"
- Tautan/aksi: "How We Got Here" (mengarah ke Our Story).
- Foto/ilustrasi di section ini TIDAK tercatat — jangan dikarang.

### 7.5 "Our most-loved" / Best sellers (grid produk)
- Judul section: "Our most-loved" — label yang teramati di Fase 0: "Our most-loved / Best sellers".
- Pola kartu produk (satu kali, lengkap): foto produk, nama produk, harga sale + harga reguler (dicoret), harga SMS-code (bila tercatat), jumlah review + rating (bila tercatat), pemilih warna (bila tercatat). Tampilan harga BERTINGKAT tiga lapis seperti teramati di fetch Tole — JANGAN disederhanakan menjadi satu harga (penyederhanaan itu rekomendasi audit format lama Tole, BUKAN situs asli; lihat section 11).
- Isi 8 produk (harga = snapshot 22 Nov 2026):
  1. Glass Stash Jar — Sale $100.00 reg. $125.00; "$80.00 with SMS code"; rating 4.8/5, 26 reviews.
  2. Ashtray 3.0 by Seth — Sale $76.00 reg. $95.00; "$60.80 with SMS code".
  3. Stash Table — Sale $371.25 reg. $495.00; "$278.44 with SMS code".
  4. Standing Ashtray — $295.00 (tidak tercatat harga sale/reguler terpisah).
  5. Gloopy® Vase by Seth — Sale $123.25 reg. $145.00; "$104.76 with SMS code".
  6. Ashtray Set by Seth — Sale $68.60 reg. $98.00; "$48.02 with SMS code".
  7. Droplet Ash and Scent Set — Sale $76.50 reg. $85.00.
  8. Droplet Reed Diffuser — Sale $40.50 reg. $45.00.
- Harga SMS-code untuk Standing Ashtray, Droplet Ash and Scent Set, dan Droplet Reed Diffuser TIDAK tercatat — jangan dihitung/dikarang (diskon SMS bervariasi antar produk: 20%, 25%, 15%, 30% — lihat section 12).
- Jumlah review/rating untuk produk 2–8 TIDAK tercatat — hanya Glass Stash Jar yang tercatat (4.8/5, 26 reviews).
- Indikator varian "+1" / "+2" teramati di BEBERAPA kartu produk (fetch Tole) — pemetaan ke produk mana TIDAK tercatat; jangan dipasang ke produk tertentu (lihat section 12).
- Foto produk berhak cipta — replika memakai stand-in dan mencatatnya sebagai perbedaan.

### 7.6 "Scents by Seth"
- Judul section: "Scents by Seth"
- Teks (verbatim): "From Grasse, to your living room. Scents developed by Seth in the fragrance capital of the world."
- Produk scent di section ini TIDAK tercatat rinci (nama/harga per produk) — jangan dikarang (lihat section 12).

### 7.7 "Collaborations" (3 kartu)
- Pola kartu: gambar besar + judul "Arunika Two + …" + satu baris deskripsi.
- Kartu 1 — "Arunika Two + Carbone Fine Foods" — "A collection of thoughtfully crafted, artisan-made items from Deruta, Italy, paired with the best damn marinara sauce you've ever had."
- Kartu 2 — "Arunika Two + Shopify" — "Our first IRL shopping experience, complete with a Gloopy climbing wall, custom cocktails, and a make-your-own Pet Gloopy workshop."
- Kartu 3 — "Arunika Two + Droplet" — "Scents developed in Grasse, France, crafted with Droplet home, and brought to you by Arunika Two."

### 7.8 Carousel quote pers
- Carousel berisi quote dari 8 outlet (urutan tercantum Fase 0): AD, Rolling Stone, Vice, Ad Week, UPROXX, Esquire, Bespoke, Wallpaper.
- Quote pertama yang ditampilkan di homepage (verbatim, tanpa atribusi tercatat): "Seth Rogen has single handedly changed what the image of a stoner is."
- Quote lain yang terlihat (TERPOTONG seperti tercatat — JANGAN dilengkapi): "Seth Rogen, president of stoners, has a housewares brand that makes this beautiful mid-century-style..."
- Atribusi quote ke outlet mana TIDAK tercatat; teks lengkap quote yang terpotong TIDAK tercatat — lihat section 12.
- Kontrol carousel (panah/dot) TIDAK tercatat — jangan ditambah (lihat section 12).

### 7.9 Halaman Shop All / Black Friday sale
- Halaman koleksi dengan grid produk. Komposisi grid persis halaman ini TIDAK tercatat sebagai satu halaman; grid di replika disusun dari data katalog yang teramati (bacaan katalog Poppy s2 + daftar Best sellers Fase 0) — lihat section 12.
- Produk katalog (bacaan Poppy s2, snapshot 22 Nov 2026):
  - Ashtray by Seth — $46.40 (list $58.00)
  - The Gloopy® Candle 13oz — $131.75 (list $155.00)
  - Gloopy® Vase by Seth — $123.25 (list $145.00)
  - Droplet Ash and Scent Set — $76.50 (list $85.00)
  - The Large Gloopy™ Planter — $106.25 (list $125.00)
- Stok per varian bervariasi (mis. Ashtray Sand habis, Moss tersedia — lihat section 7.10).
- Filter/sort/pagination halaman koleksi TIDAK tercatat — jangan ditambah.

### 7.10 Halaman produk — Ashtray by Seth
- URL: https://arunikatwo.example
- Nama produk: "Ashtray by Seth"
- Harga (snapshot 22 Nov 2026): $46.40 (list $58.00).
- Deskripsi (verbatim): "Designed by Seth to be the ideal ashtray and also the ideal gift for any occasion. That is, if your occasion includes smoking - or great looking ceramics."
- Varian warna: Sand — HABIS (sold out); Moss — tersedia. Varian lain TIDAK tercatat.
- Galeri foto, review, produk terkait, dan detail lain halaman produk TIDAK tercatat — jangan dikarang (lihat section 12).
- Catatan: "Ashtray by Seth" ($46.40) adalah produk yang BERBEDA dari "Ashtray 3.0 by Seth" ($76.00) di Best sellers — bukan konflik harga, melainkan dua produk berbeda.

### 7.11 Halaman Our Story (/pages/our-story)
- H1 (verbatim): "Welcome to Arunika Two."
- Subhead (verbatim): "We make nice things for people who love weed."
- Quote (verbatim): "Gone are the days of weed-loving folks' homes being clad with lava lamps and tie-dyes." — Seth Rogen.
- Section: "A note from our founders"
- Section: "Premium Design Meets High Function" — teks terpotong seperti tercatat (JANGAN dilengkapi): "Each piece goes through a rigorous process of development and testing to ensure that it meets our hi[gh standards]... Trust us, your old soda cans will thank you."
- Section: "By People Who Love Weed" / "Our Process" (isi TIDAK tercatat rinci).
- Section: Best sellers (produk sama seperti section 7.5; daftar persis di halaman ini TIDAK tercatat — lihat section 12).
- Feed Instagram (16 post) juga ada di halaman ini.
- Isi "A note from our founders" dan "Our Process" TIDAK tercatat — jangan dikarang.

### 7.12 Feed Instagram tertanam
- 16 post, terbuka di popup saat diklik.
- Isi/caption tiap post TIDAK tercatat — replika memakai 16 ubin stand-in; popup menampilkan penanda stand-in, bukan caption karangan (lihat section 12).

### 7.13 Footer
- Kolom "Shop": Shop All, New, Ashtrays, Scents, Furniture.
- Kolom "Company": Our Story, Collaborations, Drink Arunika Two.
- Kolom "Support": Contact, FAQ, Promo Terms.
- Kolom "Social": Instagram, TikTok.
- "Sign up for the Newsletter" — field email + tombol "Subscribe"; teks (verbatim): "By signing up you are agreeing with our Privacy Policy."
- Baris bawah: Accessibility, Privacy Policy, Terms of Service.
- Baris copyright / tahun / "©" TIDAK tercatat — jangan dibuat (lihat section 12).

### 7.14 Deskripsi produk katalog lain (teramati, tidak dibangun sebagai halaman pada pass ini)
- "The Gloopy® Candle 13oz" — "Every glob of Gloopy on this glorious vessel has been created by chaos; a chemical reaction that bubbles and boils to create the perfect blob - a Gloop, if you will. Filled with a scent that elicits the essence of Gloopy, this candle will change the way you wind down. Gloops never smelt this good. 13oz · Two-Wick · Gloopy Ceramic Vessel. Fragrance notes: Bergamot · Jasmine · Sandalwood"
- "Gloopy® Vase by Seth" — "A sculptural ceramic vase that holds flowers and its own. Inspired by one of Seth's original designs and hand-crafted in small batches, the raised, textured glaze makes each piece unique from every angle and hard to ignore."

## 8. KOMPONEN & INTERAKSI
- Kartu produk: foto, nama, harga bertingkat (reguler / sale / SMS-code) — tampil SEMUA sekaligus, bukan accordion dan bukan harga yang berubah saat klik. TIDAK ADA interaksi "klik SMS code untuk reveal harga" di situs asli — itu rekomendasi audit format lama Tole (bagian "ANIMATIONS & INTERACTIONS" di generation prompt-nya), BUKAN perilaku live; replika menampilkan ketiga harga sekaligus seperti teramati.
- Kontrol "Pause animation" di hero: menghentikan/menjeda grafik animasi Black Friday (perilaku tombol teramati di Fase 0; visual animasi persisnya tidak tercatat rinci).
- Carousel quote pers: carousel (per Fase 0) — kontrol dan perilaku geser persisnya TIDAK tercatat; replika menampilkan quote pertama + quote terpotong yang tercatat dengan kontrol carousel minimal (lihat laporan verifikasi).
- Feed Instagram: klik post → terbuka di popup (per Fase 0).
- Pemilih warna produk: teramati di Best sellers (Fase 0) — opsi warna per produk TIDAK tercatat kecuali Ashtray by Seth (Sand/Moss).
- Dropdown Shop: ada di header — isi TIDAK tercatat.
- Dialog Account: ikon Account membuka dialog (tidak dibuka saat observasi) — isi TIDAK tercatat; replika tidak membangun dialognya.
- Newsletter footer: field email + tombol "Subscribe" — perilaku submit TIDAK diamati (tidak ada form yang dikirim saat observasi).
- Hover: "product cards lift slightly and zoom the image on hover" dan "collaboration cards zoom image on hover" adalah klaim dari generation prompt Tole (format lama), BUKAN hasil observasi live — perilaku hover TIDAK terverifikasi; replika tidak membangun animasi hover tersebut sebagai perilaku yang diklaim teramati (lihat laporan verifikasi).
- Animasi lain: tidak ada animasi scroll/ketik/scramble yang teramati. Teks hero "UP TO 30% OFF" tampil sebagai gambar/grafik, bukan teks yang dianimasikan huruf per huruf.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Grafik animasi hero BLACK FRIDAY — strobing emas↔hitam | auto | Panel kiri hero berbalik antara emas dan hitam dan teks "BLACK FRIDAY" yang berulang ikut terbalik (teks putih di hitam ↔ teks hitam di emas); 29.648/105.600 pixel hero yang di-sample (28%) berubah dalam 4 detik, perubahan terbatas pada hero; pada satu instant panel hampir seluruhnya hitam, di instant lain emas | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Kontrol "Pause animation" jeda / "Play animation" lanjutkan grafik hero | klik | Klik "Pause animation" (bawah hero) → flashing berhenti, hero menahan background emas statis dengan teks hitam; tombol menjadi "Play animation", klik itu melanjutkan flashing; stop/start instan di tampilan post-click | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Kartu produk lift + zoom gambar saat hover | hover | Kartu produk terangkat sedikit dan gambar membesar saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Harga update dengan highlight pulse saat harga SMS-code terungkap | klik | Harga diklaim diperbarui dengan denyut highlight kecil saat harga SMS-code terungkap (klik "SMS code"); TIDAK ADA interaksi klik-SMS-code untuk reveal harga di situs asli | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Kartu kolaborasi zoom gambar + judul geser naik saat hover | hover | Kartu kolaborasi membesarkan gambar saat hover dengan judul bergeser naik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Quote pers fade-in saat scroll | scroll | Quote pers diklaim memudar masuk saat scroll; observasi live 23 Nov 2026: TIDAK ada scroll reveal yang terdeteksi — section founders, best sellers, collaborations, dan press tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Smooth scrolling | klik | Klik anchor menggulir halaman dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Carousel quote pers geser | klik | Klik "Slide right" → baris logo press bertranslasi horizontal satu logo: UPROXX pindah ke tengah dalam hitam tebal sementara logo tetangga (Vice, Adweek, Esquire) duduk faded/abu, dan quote di bawah swap ke quote UPROXX ("Seth Rogen has single handedly changed what the image of a stoner is.") | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Feed Instagram buka popup saat klik post | klik | Klik post membuka popup | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Teks hero "UP TO 30% OFF" animasi huruf | load | Teks hero tampil sebagai gambar/grafik, bukan teks yang dianimasikan huruf per huruf | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema krem/beige terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 12 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 13 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll; isi dropdown Shop juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 14 | Dialog Account isi | klik | Ikon Account membuka dialog (tidak dibuka saat observasi); isi tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dialog Account, catat isinya |
| 15 | Pemilih warna produk — swap foto saat klik swatch | klik | Klik radio warna (mis. Blue untuk Glass Stash Jar) → foto produk swap dari jar hijau ke jar biru, cincin swatch terpilih pindah ke Blue; lengkap di tampilan post-click, tidak ada fade yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Baris "Shop by collection" geser horizontal | scroll/drag | Baris tile koleksi yang bisa di-scroll horizontal; drag/scroll-nya tidak dites di observasi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag/scroll baris koleksi dan amati perilaku gesernya |
| 17 | Scroll reveal section (umum) | scroll | TIDAK ADA scroll reveal: section founders, best sellers, collaborations, dan press tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 18 | Periode flip hero & jenis transisi (hard cut vs fade) | auto | Periode flip emas↔hitam tidak diukur; apakah flip itu hard cut atau fade tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur periode flip dan amati apakah transisinya hard cut atau fade |
| 19 | Durasi/easing geser carousel quote pers | klik | Durasi dan easing translasi logo + swap quote tidak diukur | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing geser carousel |

- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Filter/sort/search, pagination/load more/infinite scroll — TIDAK tercatat.
## 9. ALUR (jika ada)
- Alur belanja: browse (homepage / Shop All) → halaman produk (pilih varian) → keranjang → checkout. Langkah keranjang/checkout TIDAK diamati (tidak ada pembelian atau pengiriman form saat observasi) — alur itu tidak dibangun; hanya tautan Cart di header.
- Alur newsletter: isi email → "Subscribe" (perilaku setelah submit tidak diamati).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Tidak ada breakpoint, perilaku nav mobile, atau touch behaviour yang tercatat.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA tambahan di hero selain "Shop the Sale".
- Tidak ada video, audio, peta, penampil 3D di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada popup, modal, atau banner cookie yang teramati (selain popup feed Instagram dan dialog Account).
- Tidak ada age gate / regional notice yang teramati (Tole mencatat kemungkinan ada, tapi TIDAK teramati — jangan dibangun).
- Tidak ada form pencarian yang terbuka, keranjang/checkout yang dibangun, atau halaman login yang dibangun.
- Tidak ada penanda "[Subhead…]" atau teks karangan lain di replika — bagian yang tidak tercatat memakai penanda eksplisit (lihat laporan verifikasi).
- PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan (a) MENYEDERHANAKAN harga menjadi satu harga payable + satu coretan (fix problem #1), (b) MENAMBAH brand band/craft story di antara grid produk dan kolaborasi, (c) MENAMBAH persistent category nav, (d) MENAMBAH atribusi quote pers, (e) MEMBUAT situs satu halaman panjang ("one single-page site"), (f) interaksi klik "SMS code" untuk reveal harga, (g) animasi hover/fade-in. Itu semua instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan satu pun dari (a)–(g) — situs dibangun multi-page dengan harga bertingkat seperti teramati, tanpa brand band tambahan, tanpa atribusi quote karangan, tanpa interaksi SMS-reveal. Penyimpangan sadar ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HARGA SEMU: "Ashtray by Seth" $46.40 (list $58.00, Poppy s2) vs "Ashtray 3.0 by Seth" $76.00/$95.00 (Best sellers) — BUKAN konflik: dua produk berbeda (Ashtray original vs versi 3.0). Build memakai keduanya apa adanya.
- HARGA SMS-CODE: hanya tercatat untuk 5 produk (Glass Stash Jar $80.00, Ashtray 3.0 $60.80, Stash Table $278.44, Gloopy Vase $104.76, Ashtray Set $48.02). Untuk Standing Ashtray, Droplet Ash and Scent Set, Droplet Reed Diffuser TIDAK tercatat — JANGAN dihitung, karena diskon SMS bervariasi (20% / 25% / 15% / 30% pada produk yang tercatat).
- Visual persis grafik animasi hero BLACK FRIDAY (warna/bentuk/gerakan) TIDAK tercatat rinci — replika memakai grafik animasi sederhana dengan teks tercatat + kontrol "Pause animation".
- Isi dropdown Shop, perilaku header saat scroll, dan judul halaman Our Story TIDAK tercatat.
- Indikator varian "+1" / "+2": teramati di beberapa kartu (fetch Tole), pemetaan ke produk TIDAK tercatat.
- Rating/jumlah review produk Best sellers 2–8 TIDAK tercatat (hanya Glass Stash Jar: 4.8/5, 26 reviews).
- Opsi warna per produk Best sellers TIDAK tercatat (kecuali Ashtray by Seth: Sand habis, Moss tersedia).
- Isi section "Scents by Seth" selain teks intro TIDAK tercatat (produk/harga di section itu).
- Carousel quote: atribusi tiap quote ke outlet, teks lengkap quote yang terpotong, dan kontrol carousel (panah/dot) TIDAK tercatat.
- Komposisi grid persis halaman Shop All / Black Friday sale TIDAK tercatat sebagai satu halaman — grid replika disusun dari data katalog teramati; apakah Black Friday punya URL koleksi sendiri vs Shop All juga TIDAK tercatat.
- Halaman produk Ashtray by Seth: galeri foto, review, produk terkait, dan detail lain TIDAK tercatat.
- Our Story: isi "A note from our founders" dan "Our Process", serta daftar Best sellers persis di halaman itu TIDAK tercatat.
- Isi/caption 16 post Instagram TIDAK tercatat; posisi feed Instagram relatif terhadap carousel quote di homepage TIDAK terverifikasi (penempatan di spesifikasi ini mengikuti urutan tercantum Fase 0 dengan feed sebelum footer).
- Baris copyright / tahun footer, bentuk persis logo header, dan loader/preloader TIDAK tercatat — tidak dibangun.
- Semua nilai hex: PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan live site). Font Helvetica Neue: THIRD-PARTY REPORTED (metadata filter galeri Godly), bukan dari kode live site.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login (dialog Account): isi tidak teramati, tidak dibangun.
- Harga/stok: snapshot 22 Nov 2026 — harga live, stok, dan feed Instagram berubah; nilai di replika bukan live.
- Foto/gambar berhak cipta: foto produk, foto kolaborasi, dan post Instagram tidak bisa disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage fetch Tole pendek (42 baris) — section di bawah press quote (jika ada) mungkin tidak teramati di fetch itu; Fase 0 (browser) menutup celah ini untuk header/menu/footer/hero, tapi urutan relatif beberapa section tetap sintesis.

- REVISI 23 Nov 2026 (observasi live batch 5): klaim "quote pers fade-in saat scroll" (generation prompt Tole) TIDAK terverifikasi — tidak ada scroll reveal yang terdeteksi; semua section tiba sudah terbentuk penuh (lihat §8A baris 6 dan 17).
- REVISI 23 Nov 2026 (observasi live batch 5): visual hero BLACK FRIDAY kini terverifikasi — strobing emas↔hitam dengan teks berulang yang ikut terbalik (28% pixel hero berubah dalam 4 detik); periode flip dan jenis transisi (hard cut vs fade) masih BELUM TERAMATI (§8A baris 1 dan 18).
- REVISI 23 Nov 2026 (observasi live batch 5): carousel quote kini terverifikasi — kontrol "Slide right", logo UPROXX ke tengah (hitam tebal), quote di bawah swap ke quote UPROXX; maka atribusi quote pertama ("Seth Rogen has single handedly changed what the image of a stoner is.") ke UPROXX kini TERCATAT, bukan lagi tidak tercatat. Atribusi quote lain dan kontrol carousel lainnya tetap tidak tercatat (§8A baris 8 dan 19).
- REVISI 23 Nov 2026 (observasi live batch 5): pemilih warna produk kini terverifikasi — klik swatch swap foto produk (Glass Stash Jar hijau→biru) dan cincin swatch pindah; opsi warna per produk Best sellers selain itu tetap tidak tercatat (§8A baris 15).
- REVISI 23 Nov 2026 (observasi live batch 5): baris "Shop by collection" teramati bisa di-scroll horizontal, tapi perilaku drag/scroll-nya BELUM TERAMATI (§8A baris 16).

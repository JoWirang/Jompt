# SPESIFIKASI REPLIKA — Cedar & Linen West (cedarlinenwest.example)
# URL: https://cedarlinenwest.example (triple dash = domain asli; redirect ke /en-id/)
# JENIS SITUS: E-commerce (fashion mewah / luxury streetwear)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site, 09:57 UTC).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, godly-fase-0-batch3-2026-11-22.md §3).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan — warna dan tipografi
# dideskripsikan saja, tidak pernah dikarang. Semua harga/stok adalah SNAPSHOT 22 Nov 2026,
# bukan nilai live.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/24-off-white/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md (Fase 0).
# KONFLIK SUMBER: fetch teks Tole mengembalikan interstitial unduh aplikasi sebagai
# SELURUH home page; Fase 0 (browser live, lebih baru) melihat storefront penuh dengan
# hero "10X10" / "RAUL LOPEZ" / "SHOP NOW". Build mengikuti FASE 0 — lihat section 12.

---

## 1. IDENTITAS
- Nama situs: Cedar & Linen West™ (Cedar & Linen West)
- URL: https://cedarlinenwest.example — redirect ke /en-id/ (locale Indonesia, harga dalam IDR).
- JENIS SITUS: E-commerce (fashion mewah / luxury streetwear). Brand: Cedar & Linen West™, didirikan
  2012/2013 di Milan oleh Virgil Abloh (w. November 2021); mayoritas dimiliki LVMH dari 2021,
  dijual ke Bluestar Alliance pada September 2024; creative direction oleh Ib Kamara setelah
  Abloh sampai ia pergi pada Agustus 2026, tanpa suksesor yang diumumkan pada saat pelaporan
  (semua fakta latar ini dari brand-profile reporting dalam catatan Tole, bukan dari live site).
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (home page hanya
  mengembalikan interstitial aplikasi — lihat section 12) + halaman koleksi "10x10 Capsule"
  via search + brand-profile reporting; Fase 0 dari pembukaan langsung di browser (homepage,
  /en-id/new-in/, /en-id/event/10x10/spaces/).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://cedarlinenwest.example (redirect ke /en-id/).
- Nav header (terverifikasi di Fase 0, browser): BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN,
  SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING"; search, account, wishlist, bag;
  pemilih "Country Indonesia / Language English".
- Halaman anak yang terverifikasi:
  - /en-id/new-in/ — H1 "NEW ARRIVALS", 390 item, tanpa paragraf intro.
  - /en-id/event/10x10/spaces/ — halaman event 10X10, "THE IMAGINARY PALACE", peta interaktif
    10 ruangan (lihat section 7).
  - MEN / WOMEN — ada di nav; isi halaman TIDAK tercatat di kedua sumber — lihat section 12.
- Halaman lain yang disebut di nav/footer tapi isinya TIDAK tercatat: BLACK FRIDAY, SNEAKERS,
  ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING", dan semua halaman footer (Shipping & Delivery,
  Returns & Refunds, Contact Us, Order Tracking, Customer Care, Store Locator, Terms and
  Conditions, Privacy Policy, Cookie Policy, Sitemap).
- Halaman login/paywall: "Account" di header (tidak dibuka/dimasuki saat observasi); isi di
  balik login tidak teramati, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage, NEW IN, halaman event 10X10, MEN/WOMEN. Pada pass
  ini yang dibangun: homepage (index.html), NEW IN (new-in.html), halaman event 10X10
  (10x10.html), MEN (men.html) dan WOMEN (women.html, keduanya kerangka — isi tidak tercatat).
- Sifat konten: editorial STATIS + commerce live (NEW IN = 390 item, filter & urutan, harga
  dalam IDR — snapshot 22 Nov 2026). Hero hanya gambar, tidak ada video/audio/peta/3D terlihat
  di homepage (halaman 10x10 punya peta ruangan interaktif). Bahasa Inggris (locale Indonesia).
  Tema terang, tanpa toggle gelap/terang.
- Footer (kolom terverifikasi di Fase 0): "HELP" (Shipping & Delivery, Returns & Refunds,
  Contact Us, Order Tracking), "SERVICES" (Customer Care, Store Locator), "LEGAL AREA"
  (Terms and Conditions, Privacy Policy, Cookie Policy, Sitemap); newsletter (lihat section 7.12).

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan. Warna dideskripsikan saja — jangan karang hex.
- Definisi brand sendiri (dari catatan Tole): "the grey area between black and white" — situs
  dibangun di atas hitam, putih, dan abu-abu. Motif grafis khas: garis diagonal hitam-putih.
- Warna seasonal hanya muncul di dalam fotografi produk dan campaign imagery, tidak pernah di
  chrome antarmuka.
- Satu case study agensi menyebut "signature purple tones" dalam konsep redesign — itu deskripsi
  pihak ketiga atas karyanya sendiri, BUKAN palet brand yang dipublikasikan, jadi TIDAK dipakai
  sebagai fakta warna di sini.
- Untuk build: hitam literal, putih literal, dan abu-abu netral — nilai hex di CSS replika
  adalah perkiraan visual dari definisi "black / white / grey" di atas, bukan nilai stylesheet.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan. Jangan karang nama font.
- Bahasa tipografi brand (dari catatan Tole): huruf kapital, tebal, deklaratif — "labelling as
  design". Kata-kata biasa ditempatkan dalam tanda kutip sebagai perangkat desain
  ("T-SHIRTS", "SHOES", "SCULPTURE"). Logo Arrows empat arah dipakai sebagai graphic mark.
- Berat font: bold/tebal (teramati sebagai karakter brand, bukan nilai terukur) — jangan dibuat
  extra-bold/heavy di luar karakter ini.
- Radius sudut: tidak tercatat — jangan asumsikan; replika memakai sudut tajam (0) sesuai
  karakter industrial brand. Bayangan: tidak tercatat.

## 5. LAYOUT UMUM
- Layout e-commerce mewah yang bersih dan minimal: header tipis putih, hero gambar full-bleed,
  section-section katalog dengan judul kapital, footer dengan kolom tautan + newsletter.
- Lebar maksimum, padding sisi, dan jarak antar-section TIDAK tercatat di kedua sumber —
  lihat section 12. Replika memakai container lebar penuh dengan padding sisi moderat
  (pendekatan, bukan observasi).
- Tidak ada garis pemisah, radius, atau bayangan yang tercatat secara spesifik.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, mengikuti urutan tercantum Fase 0 §3(d)):
1. Header / nav (BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN, SNEAKERS, ACCESSORIES, KIDS,
   BRAND, L/AB, "FOR GIFTING"; search, account, wishlist, bag; pemilih locale)
2. Hero — "10X10" / "RAUL LOPEZ" / "SHOP NOW" (tanpa subhead)
3. "NEW IN" (WOMEN/MEN)
4. "BEST SELLERS"
5. "ICONS"
6. "KIDS"
7. "BLACK FRIDAY"
8. "10X10"
9. "SNEAKERS"
10. "ACCESSORIES"
11. "CATEGORIES"
12. Footer (HELP / SERVICES / LEGAL AREA + newsletter)

Halaman NEW IN (/en-id/new-in/):
1. Header / nav (sama)
2. H1 "NEW ARRIVALS" — 390 item, tanpa paragraf intro
3. Filter & urutan (opsi TIDAK tercatat — lihat section 12)
4. Grid produk (isi produk TIDAK tercatat — lihat section 12)
5. Footer (sama)

Halaman event 10X10 (/en-id/event/10x10/spaces/):
1. Header / nav (sama)
2. "THE IMAGINARY PALACE" + intro (TERPOTONG seperti tercatat — jangan dilengkapi)
3. Peta ruangan interaktif 10 ruangan ("CLICK ON A ROOM TO ENTER")
4. Copy kampanye 10x10 + sepuluh ikon dan kreatornya (dari halaman koleksi 10x10 via search —
   penempatan di halaman /spaces/ ini TIDAK terverifikasi, lihat section 12)
5. Footer (sama)

Halaman MEN / WOMEN:
1. Header / nav (sama)
2. Heading "MEN" / "WOMEN" — isi TIDAK tercatat (kerangka + penanda)
3. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri/tengah: tautan nav persis (urutan seperti tercatat Fase 0): BLACK FRIDAY, NEW IN,
  "10X10", MEN, WOMEN, SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING".
- Kanan: search, account, wishlist, bag (ikon; label teks tidak tercatat — replika memakai
  label teks "Search", "Account", "Wishlist", "Bag" sebagai pendekatan, lihat section 12).
- Pemilih locale: "Country Indonesia / Language English".
- Wordmark/logo "Cedar & Linen West™" — bentuk/posisi persis TIDAK tercatat di kedua sumber; replika
  memakai wordmark teks "Cedar & Linen West™" (lihat section 12).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: bar pengumuman yang tercatat di Fase 0 (tidak ada teks pengumuman yang dicatat
  untuk Cedar & Linen West — jangan ditambah), kolom pencarian yang terbuka (tidak terverifikasi),
  toggle gelap/terang.

### 7.2 Hero (homepage)
- Gambar hero full-bleed (isi foto TIDAK tercatat rinci — replika memakai stand-in
  gradien abu-abu + motif garis diagonal hitam-putih; gunakan mockup atau gambar generated sebagai pengganti foto
  laporan verifikasi).
- Teks hero, verbatim, tanpa subhead:
  - "10X10"
  - "RAUL LOPEZ"
  - Tombol: "SHOP NOW"
- TIDAK ADA teks subhead di hero (terverifikasi Fase 0). Jangan tambah subhead.
- Target tautan "SHOP NOW" TIDAK tercatat — replika mengarah ke halaman event 10X10
  (pendekatan; lihat section 12).

### 7.3 "NEW IN" (homepage)
- Judul (verbatim): "NEW IN"
- Sub-bagian: WOMEN / MEN (seperti tercantum Fase 0).
- Isi kartu produk (nama, harga IDR, foto) TIDAK tercatat di kedua sumber — replika memakai
  kartu stand-in dengan penanda; jangan karang nama/harga produk.

### 7.4 "BEST SELLERS" (homepage)
- Judul (verbatim): "BEST SELLERS"
- Isi TIDAK tercatat — replika memakai kartu stand-in dengan penanda.

### 7.5 "ICONS" (homepage)
- Judul (verbatim): "ICONS"
- Isi TIDAK tercatat — replika memakai penanda (sepuluh ikon + kreatornya ditampilkan lengkap
  di halaman event 10X10, section 7.11, tempat sumbernya terverifikasi).

### 7.6 "KIDS" (homepage)
- Judul (verbatim): "KIDS"
- Isi TIDAK tercatat — replika memakai kartu stand-in dengan penanda.

### 7.7 "BLACK FRIDAY" (homepage)
- Judul (verbatim): "BLACK FRIDAY"
- Isi/copy promo TIDAK tercatat — replika memakai penanda. Jangan karang diskon/promo.

### 7.8 "10X10" (homepage)
- Judul (verbatim): "10X10"
- Isi section TIDAK tercatat rinci — replika menampilkan judul + tautan ke halaman event
  10X10. Copy kampanye lengkap ada di halaman event (section 7.11).

### 7.9 "SNEAKERS" (homepage)
- Judul (verbatim): "SNEAKERS"
- Isi TIDAK tercatat — replika memakai kartu stand-in dengan penanda.

### 7.10 "ACCESSORIES" (homepage)
- Judul (verbatim): "ACCESSORIES"
- Isi TIDAK tercatat — replika memakai kartu stand-in dengan penanda.

### 7.11 "CATEGORIES" (homepage)
- Judul (verbatim): "CATEGORIES"
- Daftar kategori TIDAK tercatat — replika memakai penanda.

### 7.12 Footer
- Kolom "HELP" — tautan (verbatim, urutan tercantum Fase 0): Shipping & Delivery,
  Returns & Refunds, Contact Us, Order Tracking.
- Kolom "SERVICES" — tautan (verbatim): Customer Care, Store Locator.
- Kolom "LEGAL AREA" — tautan (verbatim): Terms and Conditions, Privacy Policy,
  Cookie Policy, Sitemap.
- Newsletter — heading (verbatim): "JOIN THE Cedar & Linen West™ COMMUNITY"
  - Copy (verbatim, TERPOTONG seperti tercatat — jangan dilengkapi): "Join our mailing list
    and enjoy 10% off your first order. Stay up to date with Cedar & Linen West's new arriv..."
  - Field email / tombol signup TIDAK tercatat rinci — replika memakai field email dengan
    penanda (lihat section 12).
- Baris copyright / tautan sosial / ikon pembayaran: TIDAK tercatat di kedua sumber —
  tidak dibangun (lihat section 12).

### 7.13 Halaman NEW IN (/en-id/new-in/)
- H1 (verbatim): "NEW ARRIVALS"
- Jumlah item (verbatim): 390 item.
- TANPA paragraf intro (terverifikasi Fase 0).
- Ada filter & urutan (terverifikasi Fase 0) — opsi filter dan opsi urutan TIDAK tercatat;
  replika menampilkan kontrol "Filter" dan "Sort" sebagai label saja dengan penanda.
- Harga dalam IDR (terverifikasi Fase 0) — harga individual produk TIDAK tercatat;
  replika memakai kartu stand-in dengan penanda; jangan karang harga.

### 7.14 Halaman event 10X10 (/en-id/event/10x10/spaces/)
- Judul (verbatim): "THE IMAGINARY PALACE"
- Intro (verbatim, TERPOTONG seperti tercatat — jangan dilengkapi): "On September 24th,
  'IMAGINARY PALACE' — the Milan chapter of 10x10 – Cedar & Linen West™ Icons Reimagined — o..."
- Peta ruangan interaktif: 10 ruangan. Teks (verbatim):
  - "CLICK ON A ROOM TO ENTER"
  - "Located at Cedar & Linen West™'s Milan home at Via Orobia 13, the event unfolds across 10
    distinct rooms, eac..." (TERPOTONG seperti tercatat — jangan dilengkapi)
- Nama tiap ruangan TIDAK tercatat — replika memakai 10 zona bernomor netral (Room 01–10)
  dengan penanda; jangan karang nama ruangan.
- Copy kampanye 10x10 (verbatim, dari halaman koleksi 10x10 live via search, catatan Tole):
  "Cedar & Linen West™ is pleased to announce 10x10: Icons Reimagined. This new, provocative project
  presents the 10 most recognizable icons from the Cedar & Linen West™ archives as blank canvases,
  newly reimagined by 10 trailblazing global creatives. Starting from May 2026 through April
  2027, a global series of events will take place around the world to celebrate the '10x10'
  project and unveil the exclusive products created by the collective."
- CTA kampanye (verbatim): "SIGN UP FOR UPDATES"
- Sepuluh ikon dan kreatornya (verbatim, dari halaman koleksi 10x10 live via search):
  - "T-SHIRTS" c/o Ava Nirui
  - "EYEWEAR" c/o Renell Medrano
  - "BAGS" c/o Raul Lopez (reworking the Jitney bag)
  - "WOMENSWEAR" c/o Veneda Carter (reconceptualising the "METEOR" motif)
  - "SNEAKERS" c/o Scott Mescudi (a.k.a. Kid Cudi)
  - "VARSITY" c/o Stéphane Ashpool
  - "HOODIES" c/o Yuta Hosokawa
  - "DENIM" c/o Guillermo Andrade
  - "FINE PRINT" c/o Bafic
  - "OBJECTS" c/o A$AP Nast

### 7.15 Halaman MEN / WOMEN
- Heading: "MEN" / "WOMEN" (label nav; H1 tidak terverifikasi).
- Isi TIDAK tercatat di kedua sumber — dibangun sebagai kerangka dengan penanda.

## 8. KOMPONEN & INTERAKSI
- Header nav: tautan teks kapital; dropdown/mega-menu TIDAK terverifikasi — jangan dibangun
  sebagai dropdown yang berfungsi; replika memakai tautan langsung.
- Hero: gambar full-bleed + teks overlay + tombol "SHOP NOW" (target tidak tercatat).
- Peta ruangan interaktif (halaman 10X10): 10 zona ruangan yang bisa diklik; teks
  "CLICK ON A ROOM TO ENTER". Perilaku sesudah klik (halaman ruangan? popup? detail?)
  TIDAK tercatat — replika menampilkan penanda "[Room content not recorded]" saat zona
  diklik; jangan karang isi ruangan.
- Filter & urutan (halaman NEW IN): ada, opsi tidak tercatat — tampilkan sebagai label saja.
- Grid produk: pola kartu berulang (foto, nama, harga) — isi tiap kartu tidak tercatat.
- Newsletter: heading + copy (terpotong); perilaku form tidak tercatat.
- Kode promo dari catatan Tole (bukan dari Fase 0): "OWAPP15" (15% off, app iOS) — HANYA
  muncul di interstitial aplikasi hasil fetch teks Tole, BUKAN di storefront Fase 0.
  Jangan tampilkan di replika storefront (lihat section 12).
- Animasi: tidak ada animasi yang tercatat di kedua sumber — replika tidak menambahkan

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 4 gerakan/elemen. Klaim lama yang bertentangan dengan observasi live 23 Nov 2026: 5 baris.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Garis diagonal animasi halus saat hover kartu produk | hover | Klaim lama (catatan Tole / generation prompt lama): garis diagonal bergerak halus saat hover di atas kartu produk. TIDAK teramati di observasi live 23 Nov 2026; hover yang teramati adalah nama+harga biru, hati biru, progress bar biru, dan swap gambar (lihat baris 12) | tidak tercatat | BERTENTANGAN dengan observasi live 23 Nov 2026 (sumber klaim: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Logo Arrows sebagai hover mark | hover | Klaim lama: Logo Arrows muncul sebagai tanda saat hover. TIDAK teramati di observasi live 23 Nov 2026; tidak ada logo Arrows yang muncul saat hover kartu produk (lihat baris 12) | tidak tercatat | BERTENTANGAN dengan observasi live 23 Nov 2026 (sumber klaim: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Fade-in halus sepuluh kartu ikon | scroll | Klaim lama: sepuluh kartu ikon memudar masuk dengan halus saat scroll. TIDAK teramati di observasi live 23 Nov 2026 — tidak ada reveal/fade/parallax saat scroll; section hanya translate ke atas (lihat baris 11) | tidak tercatat | BERTENTANGAN dengan observasi live 23 Nov 2026 (sumber klaim: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Banner aplikasi dismissible dengan close state tersimpan | klik | Klaim lama: banner aplikasi bisa ditutup dan status tutupnya diingat. Tidak teramati di observasi live 23 Nov 2026 | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta); tidak teramati di observasi live 23 Nov 2026 |
| 5 | Label tanda kutip highlight saat hover | hover | Klaim lama: label tanda kutip ter-highlight saat hover. TIDAK teramati di observasi live 23 Nov 2026; hover yang teramati adalah nama+harga biru, hati biru, progress bar biru, dan swap gambar (lihat baris 12) | tidak tercatat | BERTENTANGAN dengan observasi live 23 Nov 2026 (sumber klaim: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Peta ruangan interaktif 10x10 (klik ruangan) | klik | Peta 10 zona ruangan bisa diklik ("CLICK ON A ROOM TO ENTER"); perilaku sesudah klik tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Elemen video/audio/peta/3D di homepage | auto | Tidak ada video/audio/peta/3D di homepage; peta hanya di halaman 10x10 | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 8 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Perilaku sesudah klik ruangan di peta 10x10 | klik | Tidak diketahui apakah klik membuka halaman ruangan, popup, atau detail | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap ruangan di peta 10x10, catat apa yang terjadi |
| 10 | Loader/preloader | load | TIDAK ADA animasi load: hero (tas di atas meja di terowongan, "SS26 RAUL LOPEZ — SHOP THE COLLECTION") sudah di tempat pada tampilan pertama dan identik di tampilan berikutnya | — | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 2) |
| 11 | Scroll — reveal/fade/parallax + perilaku header | scroll | TIDAK ADA reveal/fade/parallax saat scroll: hero, double panel "Discover the Watches / Sneakers", grid "THE OUTLET", dan baris produk "YOU MAY ALSO LIKE" hanya translate ke atas bersama halaman; header tetap fixed | Continuous with scroll | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 2) |
| 12 | Hover kartu produk — nama+harga biru, hati wishlist, progress bar, swap gambar | hover | Nama dan harga kartu yang di-hover berubah biru (mis. "Space Memo Sneakers $520" hitam → biru), hati biru (wishlist) muncul di kanan atasnya, thin blue progress bar muncul di bawah baris; gambar swap ke angle lain — sneaker Space Memo merah menjadi on-foot shot, jam Proto Layer menjadi close-up crop besar — dan kembali saat mouse-out. Tidak ada zoom pada tile itu sendiri | Durasi tidak tercatat (swap sudah selesai di screenshot setelah hover) | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 2) |
| 13 | Carousel "YOU MAY ALSO LIKE" — next slide 1 kartu | klik "next" (>) | Baris 4 kartu slide horizontal kiri tepat satu kartu (Frequency Chrono → Space Memo red → Proto Layer → Space Memo beige menjadi Space Memo red → Proto Layer → Space Memo beige → Proto 01) | Selesai <~1 detik (durasi persis tidak tercatat) | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 2) |
| 14 | Mega-menu MEN | hover MEN | Panel putih full-width turun dari bawah header, menutupi ~530 px atas (kolom NEW ARRIVALS / CLOTHING / SHOES / BAGS / ACCESSORIES / COLLECTIONS plus gambar editorial di kanan); "MEN" sendiri berubah biru dan underlined, dan halaman di belakang dimmed/blurred | Durasi tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 2) |
| 15 | Popup Black Friday | tertunda, setelah scroll ke baris produk | Dialog "BLACK FRIDAY IS HERE — Up to 50% off selected styles" muncul antara dua observasi (tidak ada di tampilan baris produk, ada dan men-dimming halaman di tampilan berikutnya), dengan field EMAIL ADDRESS dan close (X). Tertutup instan saat klik X. Tidak ada fade/slide yang tertangkap di tengah jalan | Delay tidak diukur; penutupan instan | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 2) |
| 16 | Hero auto-rotate | auto | Tidak diketahui apakah hero pernah auto-rotate — hero tidak berubah dalam dua observasi | tidak tercatat | BELUM TERAMATI — belum terkonfirmasi; perlu observasi ulang: amati hero dalam jeda lebih lama, catat apakah gambar berganti |
| 17 | Durasi/easing transisi carousel dan hover | klik / hover | Durasi dan easing persis transisi carousel (baris 13) dan hover kartu produk (baris 12) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu DevTools di Chrome Jo: baca keyframes/durasi/easing transisi |
| 18 | Delay persis popup Black Friday | tertunda | Delay popup setelah load/scroll tidak diukur | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur jeda antara load/scroll dan munculnya popup |

  animasi. Efek hover sistematis TIDAK tercatat.
- State komponen: empty/loading/error/hover/aktif — TIDAK tercatat.
## 9. ALUR (jika ada)
- Alur belanja (browse → produk → keranjang → checkout) TIDAK terverifikasi: catatan Tole
  menyatakan shop (kategori, grid produk, halaman produk, keranjang, checkout) tidak
  tertangkap fetch; Fase 0 tidak membuka halaman produk/keranjang/checkout. Tidak ada
  transaksi yang dilakukan saat observasi.
- Alur yang tercatat: navigasi — klik tautan nav → halaman terkait; klik "SHOP NOW" di hero
  → (target tidak tercatat); klik ruangan di peta 10x10 → (perilaku sesudah klik tidak tercatat).
- Alur newsletter: tidak tercatat (field/tombol tidak terverifikasi rinci).
- Alur "SIGN UP FOR UPDATES" (kampanye 10x10): tombol tercatat; tujuan/form tidak tercatat.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile
  BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Catatan Tole: strategi app-first (iOS) menyiratkan mobile adalah kanal prioritas — tetapi
  itu inferensi strategi, bukan observasi layout; layout mobile tetap belum terverifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA subhead di hero (terverifikasi Fase 0).
- TIDAK ADA paragraf intro di halaman NEW IN (terverifikasi Fase 0).
- TIDAK ADA testimonial/quote di homepage (terverifikasi Fase 0 — "Tidak ada testimonial/quote
  ditemukan").
- TIDAK ADA video/audio/peta/3D di homepage (terverifikasi Fase 0; peta hanya ada di halaman
  event 10X10).
- TIDAK ADA toggle gelap/terang di situs mana pun (terverifikasi Fase 0).
- TIDAK ADA bar pengumuman dengan teks tercatat (jangan ditambah).
- TIDAK ADA popup, modal, atau banner cookie yang teramati selama kunjungan Fase 0.
- TIDAK ADA interstitial aplikasi di storefront browser Fase 0 — interstitial hanya muncul
  di fetch teks Tole (lihat section 12); replika TIDAK membangunnya.
- TIDAK ADA perbaikan audit format lama Tole: generation prompt Tole merekomendasikan
  (a) interstitial dijadikan slim dismissible banner, (b) hero diganti kampanye 10x10 dengan
  heading "10x10 Capsule: Cedar & Linen West™ Collab 2026 | Ten Icons Reimagined", (c) grid produk
  dengan harga placeholder, (d) strip L/Ab dan brand statement di homepage. Itu instruksi
  format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika
  mengikuti storefront live Fase 0, bukan rekomendasi audit. Penyimpangan sadar ini dicatat
  di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER — INTERSTITIAL APLIKASI vs STOREFRONT: fetch teks Tole (22 Nov 2026,
  09:57 UTC) mengembalikan home page yang SELURUHNYA berupa interstitial unduh aplikasi
  (copy verbatim: "The Cedar & Linen West™ world in your hands." / "Be the first to access our latest
  collections, stories, and promotions, all in one place." / "Download the iOS app and enjoy
  15% off your next order with code OWAPP15" / "Available on iOS now." + QR code "IMAGE QR
  CODE APP DOWNLOAD" + tombol "DOWNLOAD THE APP"; copy terduplikasi di DOM). Fase 0
  (browser live, 22 Nov 2026, 21:20–21:31 WIB) melihat storefront penuh: nav lengkap, hero
  "10X10" / "RAUL LOPEZ" / "SHOP NOW", section NEW IN, BEST SELLERS, ICONS, KIDS,
  BLACK FRIDAY, 10X10, SNEAKERS, ACCESSORIES, CATEGORIES, dan footer. Build mengikuti
  FASE 0 (observasi browser live langsung, paling baru). Kemungkinan interstitial hanya
  muncul pada fetch teks / kondisi tertentu; perlu cek ulang live untuk memastikan kapan
  interstitial tampil. Kode OWAPP15 dan copy interstitial TIDAK dibangun di replika
  storefront ini.
- KONFLIK SUMBER — NAV: catatan Tole menyatakan nav TIDAK terverifikasi (fetch tidak
  mengembalikan label nav) dan generation prompt-nya memakai nav karangan ("Women, Men,
  Kids, Collections, 10x10, Objects"). Nav di spesifikasi ini berasal dari FASE 0
  (BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN, SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB,
  "FOR GIFTING") — build mengikuti Fase 0.
- KONFLIK SUMBER — FOOTER: generation prompt Tole memakai footer karangan (tautan Women/Men/
  Kids/Collections/Objects, "Cedar & Linen West™ — the grey area between black and white."). Footer
  di spesifikasi ini berasal dari FASE 0 (HELP / SERVICES / LEGAL AREA + newsletter
  "JOIN THE Cedar & Linen West™ COMMUNITY") — build mengikuti Fase 0.
- Intro 10x10 TERPOTONG di tampilan Fase 0 ("...Icons Reimagined — o...") — jangan dilengkapi;
  perlu observasi ulang halaman /en-id/event/10x10/spaces/ untuk teks lengkap.
- Kalimat lokasi 10x10 TERPOTONG ("...10 distinct rooms, eac...") — jangan dilengkapi.
- Copy newsletter TERPOTONG ("...Cedar & Linen West's new arriv...") — jangan dilengkapi.
- Copy kampanye 10x10 + sepuluh ikon/kreator + "SIGN UP FOR UPDATES": terverifikasi di
  halaman koleksi 10x10 live via search (catatan Tole), BUKAN di halaman /spaces/ —
  penempatannya di halaman event /spaces/ pada pass ini adalah pendekatan; perlu verifikasi
  apakah copy itu tampil di /spaces/ atau hanya di halaman koleksi.
- Nama tiap ruangan di peta 10x10 TIDAK tercatat; perilaku sesudah klik ruangan TIDAK tercatat.
- Target tautan "SHOP NOW" di hero TIDAK tercatat.
- Isi kartu produk (nama, harga IDR, foto) di semua section katalog dan halaman NEW IN
  TIDAK tercatat — 390 item hanya jumlahnya yang terverifikasi. Opsi filter & urutan NEW IN
  TIDAK tercatat.
- Isi halaman MEN/WOMEN, BLACK FRIDAY, SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB,
  "FOR GIFTING", dan semua halaman footer TIDAK tercatat.
- Bentuk/posisi wordmark "Cedar & Linen West™", label ikon header (search/account/wishlist/bag),
  lebar maksimum/padding/jarak section — TIDAK tercatat.
- Field email dan tombol newsletter: tidak tercatat rinci (hanya heading + copy yang
  terverifikasi).
- Kalimat brand statement ("Established in 2013, Cedar & Linen West™ is defining the grey area
  between black and white as a colour...") dan copy panjang L/Ab ("A brand created for the
  next generation of creatives, cultural catalysts and emerging talent...") hanya muncul di
  generation prompt Tole — sumber live-nya TIDAK terverifikasi (bukan dari fetch maupun
  Fase 0). Keduanya TIDAK dibangun sebagai section; status verbatim-nya belum pasti.
- Harga produk individual, contoh harga dari brand-profile reporting (Out of Office sneakers
  "from $320" di resale tracker; L/Ab cropped boxy jacket 130 CHF, jogger 135 CHF, T-shirt
  65 CHF) adalah harga PIHAK KETIGA / resale, BUKAN harga toko resmi — tidak dipakai di build.
- Semua nilai hex: TIDAK ADA yang dipublikasikan; hex di CSS replika adalah perkiraan visual
  dari definisi hitam/putih/abu-abu. TIDAK ADA nama font yang dipublikasikan.
- KONFLIK §8A — KLAIM TOLE vs OBSERVASI LIVE 23 Nov 2026 (Fase 2 batch 2): klaim
  generation prompt lama Tole — garis diagonal animasi saat hover kartu produk, Logo
  Arrows sebagai hover mark, fade-in halus sepuluh kartu ikon saat scroll, dan label
  tanda kutip highlight saat hover — BERTENTANGAN dengan observasi live: hover kartu
  produk yang teramati adalah nama+harga berubah biru, hati biru (wishlist) di kanan
  atas, thin blue progress bar di bawah baris, dan swap gambar ke angle lain tanpa
  zoom tile; scroll TIDAK menghasilkan reveal/fade/parallax. §8A baris 1, 2, 3, 5
  diperbaiki sesuai observasi live; klaim lama TIDAK dibangun.
- CATATAN §11 — POPUP: pernyataan "TIDAK ADA popup, modal, atau banner cookie yang
  teramati selama kunjungan Fase 0" sudah tidak berlaku penuh: popup Black Friday
  ("BLACK FRIDAY IS HERE — Up to 50% off selected styles", field EMAIL ADDRESS, close
  X) TERVERIFIKASI di observasi live 23 Nov 2026 (muncul tertunda setelah scroll ke
  baris produk, tutup instan saat klik X). §11 belum diubah pada revisi ini; popup
  perlu ditambahkan ke build pada pass berikutnya.
- Loader/preloader: TERVERIFIKASI TIDAK ADA di observasi live 23 Nov 2026 — hero sudah
  di tempat pada tampilan pertama (lihat §8A baris 10).
- Perilaku header saat scroll: TERVERIFIKASI header fixed di observasi live 23 Nov
  2026 (lihat §8A baris 11); bentuk/posisi wordmark dan label ikon header tetap TIDAK
  tercatat.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login (Account): isi tidak teramati, tidak dibangun.
- Foto/gambar berhak cipta: foto campaign dan produk tidak bisa disalin mentah — replika
  memakai stand-in gradien + motif garis diagonal, dan mencatatnya sebagai perbedaan di
  laporan verifikasi.
- Konten dinamis: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.

# PROMPT FINAL — REPLIKA 1:1 Cedar & Linen West (cedarlinenwest.example)
# URL: https://cedarlinenwest.example (triple dash = domain asli; redirect ke /en-id/)
# JENIS SITUS: E-commerce (fashion mewah / luxury streetwear)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, 09:57 UTC) |
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan — warna dan tipografi
# dideskripsikan saja. Semua harga/stok adalah SNAPSHOT 22 Nov 2026, bukan nilai live.
# Spesifikasi lengkap: replika-off-white-spesifikasi.md. Laporan perbedaan:
# replika-off-white-laporan-beda.md. Replika hasil build:
# Cedar & Linen West/index.html (+ new-in.html, 10x10.html, men.html, women.html — kerangka).
# KONFLIK SUMBER: fetch teks Tole mengembalikan interstitial aplikasi sebagai seluruh
# home page; Fase 0 (browser live, lebih baru) melihat storefront penuh. Replika ini
# mengikuti FASE 0. Lihat §12.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Cedar & Linen West™ (https://cedarlinenwest.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "10X10" tetap begitu. "NEW ARRIVALS" tetap begitu.
  Intro 10x10 yang terpotong ("...Icons Reimagined — o...") tetap terpotong seperti
  tercatat — jangan dilengkapi. Copy newsletter yang terpotong ("...Cedar & Linen West's new
  arriv...") tetap terpotong — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation di atas dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "390" item jangan jadi angka lain. "May 2026 through
  April 2027" jangan diubah. "Via Orobia 13" dan "10 distinct rooms" jangan diubah.
  "10% off your first order" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah interstitial aplikasi
  atau slim app banner — storefront Fase 0 TIDAK menampilkan interstitial; JANGAN tambah
  subhead di hero — hero aslinya TANPA subhead; JANGAN tambah strip L/Ab atau brand
  statement di homepage — keduanya tidak terverifikasi di live site; JANGAN tambah harga
  produk — tidak ada harga individual yang tercatat.
- JANGAN UBAH MODEL INTERAKSI. Peta 10x10 aslinya peta ruangan interaktif ("CLICK ON A
  ROOM TO ENTER") — jangan dibuat daftar statis atau carousel. Filter & urutan NEW IN
  aslinya ada — jangan dihapus, tapi jangan karang opsinya.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + NEW IN +
  halaman event 10X10 + MEN/WOMEN (kerangka) tetap begitu; jangan jadikan satu halaman
  panjang, jangan tambah halaman BLACK FRIDAY/SNEAKERS/ACCESSORIES/KIDS/BRAND/L/AB/
  "FOR GIFTING" yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Copy kampanye 10x10 + sepuluh ikon aslinya dari halaman koleksi
  10x10 — penempatannya di halaman event /spaces/ adalah pendekatan yang ditandai;
  jangan pindah teks dari satu section ke section lain tanpa catatan.
- JANGAN UBAH BERAT FONT. Tipografi aslinya bold/tebal deklaratif — jangan dibuat
  extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang tercatat — jangan
  tambahkan animasi.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto campaign dan produk berhak cipta — pakai
  stand-in gradien + motif garis diagonal hitam-putih; kalau harus memakai pengganti,
  catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Cedar & Linen West™ — https://cedarlinenwest.example (redirect ke /en-id/, locale Indonesia, harga
dalam IDR) — E-commerce fashion mewah. Brand didirikan 2012/2013 di Milan oleh Virgil
Abloh; mayoritas LVMH dari 2021, dijual ke Bluestar Alliance September 2024.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:31
WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage /en-id/. Nav: BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN, SNEAKERS,
ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING"; search, account, wishlist, bag;
"Country Indonesia / Language English".
- /en-id/new-in/ — H1 "NEW ARRIVALS", 390 item, tanpa paragraf intro.
- /en-id/event/10x10/spaces/ — "THE IMAGINARY PALACE", peta interaktif 10 ruangan.
- MEN / WOMEN — ada di nav; isi TIDAK tercatat (kerangka).
- Footer: HELP (Shipping & Delivery, Returns & Refunds, Contact Us, Order Tracking),
  SERVICES (Customer Care, Store Locator), LEGAL AREA (Terms and Conditions, Privacy
  Policy, Cookie Policy, Sitemap); newsletter "JOIN THE Cedar & Linen West™ COMMUNITY".
- Account di header mengarah ke login (tidak dibuka); isi di balik login tidak dibangun.
- Editorial STATIS + commerce live (harga IDR, snapshot 22 Nov 2026). Hero hanya gambar,
  tanpa video/audio/peta/3D di homepage; peta hanya di halaman 10x10. Bahasa Inggris
  (locale Indonesia). Tema terang, tanpa toggle.

## 3. PALET WARNA
TIDAK ADA hex yang dipublikasikan. Definisi brand: "the grey area between black and
white" — hitam, putih, abu-abu. Motif khas: garis diagonal hitam-putih. Warna seasonal
hanya di dalam fotografi produk/campaign, tidak di chrome. "Signature purple tones"
dari satu case study agensi adalah deskripsi pihak ketiga atas konsepnya sendiri —
BUKAN palet brand, jangan dipakai. Hex di CSS replika adalah perkiraan visual dari
definisi hitam/putih/abu-abu, bukan nilai stylesheet.

## 4. TIPOGRAFI
TIDAK ADA nama font yang dipublikasikan. Bahasa tipografi: huruf kapital, tebal,
deklaratif; kata biasa dalam tanda kutip ("T-SHIRTS", "SHOES", "SCULPTURE"); logo Arrows
empat arah sebagai graphic mark. Jangan karang nama font; jangan buat extra-bold.

## 5. LAYOUT UMUM
Header tipis putih, hero gambar full-bleed, section katalog berjudul kapital, footer
kolom tautan + newsletter. Lebar maksimum/padding/jarak section TIDAK tercatat
(pendekatan di replika, bukan observasi). Sudut tajam sesuai karakter industrial.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero ("10X10" / "RAUL LOPEZ" / "SHOP NOW", tanpa subhead) → "NEW IN"
(WOMEN/MEN) → "BEST SELLERS" → "ICONS" → "KIDS" → "BLACK FRIDAY" → "10X10" →
"SNEAKERS" → "ACCESSORIES" → "CATEGORIES" → Footer (HELP / SERVICES / LEGAL AREA +
newsletter).

## 7. PER SECTION (teks verbatim)
### Header
Wordmark "Cedar & Linen West™" (bentuk/posisi persis tidak tercatat — wordmark teks sebagai
pendekatan). Nav: BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN, SNEAKERS, ACCESSORIES,
KIDS, BRAND, L/AB, "FOR GIFTING". Kanan: search, account, wishlist, bag (label ikon
tidak tercatat — label teks sebagai pendekatan). Locale: "Country Indonesia /
Language English". Perilaku saat scroll TIDAK tercatat.

### Hero
Gambar full-bleed (isi foto tidak tercatat — stand-in gradien + garis diagonal).
Teks verbatim, TANPA subhead: "10X10" / "RAUL LOPEZ" / tombol "SHOP NOW" (target
tautan tidak tercatat — replika mengarah ke halaman event 10X10).

### NEW IN (homepage)
Judul: "NEW IN". Sub-bagian: WOMEN / MEN. Isi kartu produk TIDAK tercatat — kartu
stand-in dengan penanda; jangan karang nama/harga.

### BEST SELLERS / KIDS / SNEAKERS / ACCESSORIES (homepage)
Judul verbatim: "BEST SELLERS", "KIDS", "SNEAKERS", "ACCESSORIES". Isi TIDAK tercatat
— kartu stand-in dengan penanda.

### ICONS (homepage)
Judul: "ICONS". Isi TIDAK tercatat — penanda (sepuluh ikon + kreatornya lengkap di
halaman event 10X10).

### BLACK FRIDAY (homepage)
Judul: "BLACK FRIDAY". Copy promo TIDAK tercatat — penanda; jangan karang diskon.

### 10X10 (homepage)
Judul: "10X10". Isi TIDAK tercatat rinci — judul + tautan ke halaman event.

### CATEGORIES (homepage)
Judul: "CATEGORIES". Daftar kategori TIDAK tercatat — penanda.

### Footer
- "HELP": Shipping & Delivery, Returns & Refunds, Contact Us, Order Tracking.
- "SERVICES": Customer Care, Store Locator.
- "LEGAL AREA": Terms and Conditions, Privacy Policy, Cookie Policy, Sitemap.
- Newsletter: "JOIN THE Cedar & Linen West™ COMMUNITY" — "Join our mailing list and enjoy 10%
  off your first order. Stay up to date with Cedar & Linen West's new arriv..." (TERPOTONG
  persis seperti tercatat — jangan dilengkapi). Field/tombol signup tidak tercatat rinci.

### Halaman NEW IN (/en-id/new-in/)
H1: "NEW ARRIVALS". Jumlah: 390 item. TANPA paragraf intro. Filter & urutan ada —
opsi TIDAK tercatat (tampilkan label saja + penanda). Harga dalam IDR; harga individual
TIDAK tercatat — kartu stand-in dengan penanda.

### Halaman event 10X10 (/en-id/event/10x10/spaces/)
- Judul: "THE IMAGINARY PALACE"
- Intro (TERPOTONG — jangan dilengkapi): "On September 24th, 'IMAGINARY PALACE' — the
  Milan chapter of 10x10 – Cedar & Linen West™ Icons Reimagined — o..."
- Lokasi (TERPOTONG — jangan dilengkapi): "Located at Cedar & Linen West™'s Milan home at Via
  Orobia 13, the event unfolds across 10 distinct rooms, eac..."
- Peta: 10 ruangan, "CLICK ON A ROOM TO ENTER". Nama tiap ruangan TIDAK tercatat —
  10 zona bernomor netral (ROOM 01–10) + penanda; perilaku sesudah klik TIDAK tercatat.
- Copy kampanye (dari halaman koleksi 10x10 live via search): "Cedar & Linen West™ is pleased to
  announce 10x10: Icons Reimagined. This new, provocative project presents the 10 most
  recognizable icons from the Cedar & Linen West™ archives as blank canvases, newly reimagined by
  10 trailblazing global creatives. Starting from May 2026 through April 2027, a global
  series of events will take place around the world to celebrate the '10x10' project and
  unveil the exclusive products created by the collective."
- CTA: "SIGN UP FOR UPDATES"
- Sepuluh ikon + kreator: "T-SHIRTS" c/o Ava Nirui; "EYEWEAR" c/o Renell Medrano;
  "BAGS" c/o Raul Lopez (reworking the Jitney bag); "WOMENSWEAR" c/o Veneda Carter
  (reconceptualising the "METEOR" motif); "SNEAKERS" c/o Scott Mescudi (a.k.a. Kid
  Cudi); "VARSITY" c/o Stéphane Ashpool; "HOODIES" c/o Yuta Hosokawa; "DENIM" c/o
  Guillermo Andrade; "FINE PRINT" c/o Bafic; "OBJECTS" c/o A$AP Nast.

### Halaman MEN / WOMEN
Heading "MEN" / "WOMEN". Isi TIDAK tercatat — kerangka + penanda.

## 8. KOMPONEN & INTERAKSI
- Nav: tautan teks kapital; dropdown TIDAK terverifikasi — jangan dibangun sebagai
  dropdown yang berfungsi.
- Hero: gambar full-bleed + teks overlay + tombol "SHOP NOW".
- Peta ruangan interaktif (10X10): 10 zona yang bisa diklik; "CLICK ON A ROOM TO ENTER".
  Perilaku sesudah klik TIDAK tercatat — klik menampilkan penanda, jangan karang isi ruangan.
- Filter & urutan (NEW IN): ada, opsi tidak tercatat — label saja.
- Grid produk: pola kartu berulang (foto, nama, harga) — isi tiap kartu tidak tercatat.
- Newsletter: heading + copy terpotong; perilaku form tidak tercatat.
- Kode OWAPP15 (15% off, app iOS) HANYA muncul di interstitial hasil fetch teks Tole,
  BUKAN di storefront Fase 0 — jangan tampilkan di replika storefront.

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

- State komponen (empty/loading/error/hover/aktif): TIDAK tercatat.

## 9. ALUR
Alur belanja (browse → produk → keranjang → checkout) TIDAK terverifikasi; tidak ada
transaksi saat observasi. Alur tercatat: navigasi nav → halaman terkait; "SHOP NOW" →
(target tidak tercatat); klik ruangan di peta 10x10 → (perilaku sesudah klik tidak
tercatat). Alur newsletter dan "SIGN UP FOR UPDATES" tidak tercatat rinci.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop.

## 11. YANG TIDAK ADA
Tidak ada subhead di hero; tidak ada paragraf intro di NEW IN; tidak ada
testimonial/quote; tidak ada video/audio/peta/3D di homepage (peta hanya di halaman
event 10X10); tidak ada toggle gelap/terang; tidak ada bar pengumuman dengan teks
tercatat; tidak ada popup/modal/banner cookie yang teramati; tidak ada interstitial
aplikasi di storefront Fase 0. Perbaikan audit format lama Tole (slim app banner, hero
kampanye "10x10 Capsule...", grid harga placeholder, strip L/Ab, brand statement, nav/
footer karangan) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER — INTERSTITIAL vs STOREFRONT: fetch teks Tole (09:57 UTC) mengembalikan
  home page yang SELURUHNYA interstitial aplikasi ("The Cedar & Linen West™ world in your hands."
  / "Be the first to access our latest collections, stories, and promotions, all in one
  place." / "Download the iOS app and enjoy 15% off your next order with code OWAPP15" /
  "Available on iOS now." + QR code + "DOWNLOAD THE APP"; copy terduplikasi di DOM).
  Fase 0 (browser live, 21:20–21:31 WIB) melihat storefront penuh. Build mengikuti FASE 0.
  Perlu cek ulang live kapan interstitial tampil.
- KONFLIK SUMBER — NAV & FOOTER: nav/footer di generation prompt Tole adalah karangan
  ("Women, Men, Kids, Collections, 10x10, Objects" / footer generik); yang dipakai di
  sini berasal dari Fase 0 — build mengikuti Fase 0.
- Intro + kalimat lokasi 10x10 TERPOTONG — jangan dilengkapi; observasi ulang
  /en-id/event/10x10/spaces/.
- Copy newsletter TERPOTONG — jangan dilengkapi.
- Copy kampanye 10x10 + sepuluh ikon + "SIGN UP FOR UPDATES": terverifikasi di halaman
  koleksi 10x10 via search, BUKAN di /spaces/ — penempatan di halaman event adalah
  pendekatan.
- Nama tiap ruangan peta 10x10 + perilaku sesudah klik TIDAK tercatat.
- Target tautan "SHOP NOW" TIDAK tercatat.
- Isi kartu produk (nama, harga IDR, foto) di semua section katalog + NEW IN TIDAK
  tercatat — hanya jumlah 390 item yang terverifikasi. Opsi filter & urutan TIDAK tercatat.
- Isi MEN/WOMEN, BLACK FRIDAY, SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING",
  dan semua halaman footer TIDAK tercatat.
- Bentuk/posisi wordmark, label ikon header, lebar maksimum/padding/jarak
  section — TIDAK tercatat.
- Field email + tombol newsletter tidak tercatat rinci.
- Brand statement ("Established in 2013...") dan copy panjang L/Ab hanya muncul di
  generation prompt Tole — sumber live-nya TIDAK terverifikasi; keduanya TIDAK dibangun.
- Harga pihak ketiga/resale (Out of Office "from $320"; L/Ab 130/135/65 CHF) BUKAN harga
  toko resmi — tidak dipakai di build.
- TIDAK ADA hex atau nama font yang dipublikasikan.
- KONFLIK §8A — KLAIM TOLE vs OBSERVASI LIVE 23 Nov 2026 (Fase 2 batch 2): klaim
  generation prompt lama Tole — garis diagonal animasi saat hover kartu produk, Logo
  Arrows sebagai hover mark, fade-in halus sepuluh kartu ikon saat scroll, label tanda
  kutip highlight saat hover — BERTENTANGAN dengan observasi live: hover kartu produk
  yang teramati adalah nama+harga biru, hati biru (wishlist), thin blue progress bar,
  swap gambar tanpa zoom tile; scroll TIDAK menghasilkan reveal/fade/parallax. §8A
  baris 1, 2, 3, 5 diperbaiki sesuai observasi live; klaim lama TIDAK dibangun.
- CATATAN §11 — POPUP: "tidak ada popup/modal/banner cookie yang teramati" (Fase 0)
  sudah tidak berlaku penuh: popup Black Friday ("BLACK FRIDAY IS HERE — Up to 50%
  off selected styles", field EMAIL ADDRESS, close X) TERVERIFIKASI 23 Nov 2026
  (muncul tertunda setelah scroll ke baris produk, tutup instan saat klik X). §11
  belum diubah pada revisi ini.
- Loader/preloader — TERVERIFIKASI TIDAK ADA di observasi live 23 Nov 2026 (hero sudah
  di tempat pada tampilan pertama; §8A baris 10).
- Perilaku header saat scroll — TERVERIFIKASI header fixed di observasi live 23 Nov
  2026 (§8A baris 11); bentuk/posisi wordmark dan label ikon header tetap TIDAK tercatat.
- Judul halaman (title tag) — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi. Account di balik login — tidak teramati.
- Foto/gambar berhak cipta: pakai stand-in, catat sebagai perbedaan.
- Konten dinamis: harga/stok adalah snapshot 22 Nov 2026, bukan live.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: Cedar & Linen West/index.html — urutan section sesuai §6.
- Halaman NEW IN: Cedar & Linen West/new-in.html — H1 "NEW ARRIVALS", 390 item, tanpa intro,
  filter/sort sebagai label + penanda, grid kartu stand-in.
- Halaman event 10X10: Cedar & Linen West/10x10.html — "THE IMAGINARY PALACE", intro + lokasi
  terpotong, peta 10 ruangan bernomor (klik → penanda), copy kampanye + sepuluh ikon +
  "SIGN UP FOR UPDATES".
- Halaman MEN/WOMEN: Cedar & Linen West/men.html, Cedar & Linen West/women.html — kerangka (heading +
  penanda) dengan header/footer yang sama.
- Halaman lain (BLACK FRIDAY, SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING",
  halaman footer, login): TIDAK dibangun pada pass ini (isi tidak tercatat); tautan nav
  ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained, inline CSS+JS.
- Foto berhak cipta: pakai stand-in gradien + motif garis diagonal hitam-putih, catat
  sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-off-white-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-off-white-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-off-white-final.md` — file ini.
4. Replika hasil build: `Cedar & Linen West/index.html`, `Cedar & Linen West/new-in.html`,
   `Cedar & Linen West/10x10.html`, `Cedar & Linen West/men.html`, `Cedar & Linen West/women.html`.

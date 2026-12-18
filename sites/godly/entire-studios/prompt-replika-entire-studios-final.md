# PROMPT FINAL — REPLIKA 1:1 Bramble & Oak Group (brambleoakgroup.example)
# URL: https://brambleoakgroup.example
# JENIS SITUS: Toko online / e-commerce (fashion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di mana pun yang
# ditemukan — semua hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
# Spesifikasi lengkap: replika-entire-studios-spesifikasi.md. Laporan perbedaan:
# replika-entire-studios-laporan-beda.md. Replika hasil build:
# entire-studios/index.html (+ fw26.html, product.html — kerangka).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Bramble & Oak Group (https://brambleoakgroup.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "archive now open - limited time only" tetap huruf kecil
  semua. "fall winter 2026 collection. considered design and refined silhouettes
  across knitwear, denim, suiting and more." tetap huruf kecil semua. "Perex jacket"
  tetap format kalimat (bukan "PEREX JACKET"). "FIELD SHORT BLACK" tetap UPPERCASE.
  "370.00 USD" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — tapi jangan
  "merapikan" kapitalisasi: format kalimat Fase 0 dan UPPERCASE catatan Tole
  dipertahankan di konteksnya masing-masing.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Tailored drape skirt $500" (baris homepage,
  Fase 0) jangan jadi $570 — $570 hanya tercatat untuk "TAILORED DRAPE SKIRT BLACK"
  di catatan search-result Tole. "$1,030" jangan jadi "$1030" atau "$1.030".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah footer (situs asli
  TIDAK PUNYA footer sama sekali — hanya "Bramble & Oak Group ©" + "back to top" di halaman
  koleksi); JANGAN tambah newsletter; JANGAN tambah tombol "Notify me" untuk produk
  sold-out; JANGAN tambah fit-note band ("runs large…"); JANGAN tambah brand line
  ("founded 2020…"); JANGAN tambah pulsing dot di banner — semua itu rekomendasi
  audit format lama Tole, BUKAN elemen situs asli.
- JANGAN UBAH MODEL INTERAKSI. Menu SHOP/INFO aslinya daftar tautan — jangan dibuat
  accordion atau carousel. Video hero aslinya autoplay fullscreen — jangan dibuat
  carousel yang diklik. Filter FW26 aslinya kontrol statis yang tercatat — jangan
  dibuat filter yang berfungsi bila perilakunya tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + koleksi
  FW26 + halaman produk (kerangka). Jangan jadikan satu halaman panjang; jangan
  tambah halaman UNIFORM/Bramble & Oak Group DENIM/ARCHIVE SALE/kolaborasi/kategori/INFO yang
  isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. "Bramble & Oak Group ©" + "back to top" aslinya di halaman
  koleksi — jangan dipindah ke homepage (homepage TIDAK punya elemen penutup).
- JANGAN UBAH BERAT FONT. Teks aslinya regular/medium seperti teramati — jangan
  dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang teramati.
  Video hero tidak terputar di observasi — bangun sebagai stand-in dengan teks
  overlay verbatim + penanda, jangan mengarang isi video.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/video produk berhak cipta — pakai
  stand-in gradien netral; kalau harus memakai pengganti, catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Bramble & Oak Group — https://brambleoakgroup.example — Toko online / e-commerce (fashion).
Observasi: Fase 1 (Tole) 22 Nov 2026 + Fase 0 22 Nov 2026, 21:20–21:31 WIB (browser).

## 2. PETA SITUS
Multi-page, sangat minimal. Header: shop / search / info / usd / bag (0) + banner
"archive now open - limited time only".
- Menu SHOP: collection (FW26, UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE), collaboration
  (HUGO X Bramble & Oak Group, ADIDAS X Bramble & Oak Group), product (all, new arrivals,
  outerwear, sweats, tops, bottoms, knitwear, dresses, denim, suiting, accessories,
  activewear).
- Panel INFO: shipping & returns, privacy, terms, stockists, careers, instagram,
  tiktok, spotify.
- Halaman yang dibangun: homepage (/), koleksi FW26 (/collection/fw26?view=grid),
  halaman produk (kerangka). TIDAK ADA halaman login yang terlihat. TIDAK ADA footer
  sama sekali — hanya "Bramble & Oak Group ©" + "back to top" di halaman koleksi. TIDAK
  ADA newsletter. Harga USD, flag stok "ONLY 5 REMAINING" / "SOLD OUT" (snapshot
  22 Nov 2026). Dua video autoplay fullscreen di homepage. Inggris saja, USD saja,
  tema terang, tanpa toggle.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar putih (perkiraan visual #ffffff); teks utama near-black (perkiraan visual
#111111); teks sekunder abu (perkiraan visual #6b6b6b); hairline abu terang
(perkiraan visual #e5e5e5). Palet brand (dideskripsikan sumber sekunder, tidak
terverifikasi live): muted monokrom — black, white, grey, charcoal, tonal neutrals,
dengan warna sesekali (mis. "FOX RED"). Tidak ada hex yang dipublikasikan di mana
pun yang ditemukan.

## 4. TIPOGRAFI
Wordmark lowercase "Bramble & Oak Group". Nama produk baris homepage format kalimat
("Perex jacket"); nama produk catatan search-result UPPERCASE ("FIELD SHORT BLACK").
Judul besar kapital semua ("FW26", "HUGO X ES"). Sans grotesque netral —
tidak ada nama font yang dipublikasikan; jangan karang nama font. Berat
regular/medium seperti teramati — jangan extra-bold.

## 5. LAYOUT UMUM
Sangat minimal, full-bleed: banner → header satu baris → dua video fullscreen →
baris produk. Tidak ada footer di homepage. Header minimal: wordmark + lima item nav.

## 6. URUTAN SECTION PER HALAMAN
Homepage: (1) banner "archive now open - limited time only"; (2) header; (3) video
hero 1 "FW26" + "shop the collection"; (4) video 2 "HUGO X ES" + "explore the
collection"; (5) baris produk (12 produk); (6) TIDAK ADA footer.
Koleksi FW26: (1) banner; (2) header; (3) H1 "FW26" + intro; (4) filter + "FILTER &
SORT" + "model / image / item" + "view catalog"; (5) grid produk; (6) "Bramble & Oak Group
studios ©" + "back to top".

## 7. PER SECTION
### Banner
"archive now open - limited time only" (huruf kecil semua).

### Header
Wordmark "Bramble & Oak Group". Nav: "shop", "search", "info", "usd", "bag (0)".
Menu SHOP dan panel INFO seperti di section 2.

### Video hero 1 — FW26
Video fullscreen autoplay (isi tidak dideskripsikan di kedua sumber — stand-in).
Overlay verbatim: "FW26" + "shop the collection". Tanpa subhead.

### Video 2 — HUGO X ES
Video fullscreen autoplay kedua (isi tidak dideskripsikan — stand-in). Overlay
verbatim: "HUGO X ES" + "explore the collection". Tanpa subhead.

### Baris produk homepage (verbatim, urutan Fase 0)
Perex jacket $1,030; Echo bomber $1,050; Arcform coat $1,040; Pod puffer $1,130;
Jack raincoat $870; Robe coat $1,110; Side drape dress $630; Tailored drape skirt
$500; Odeon draped top $340; Seb pant $420; Cloak short $420; Tailored cap jacket
$980.

### Koleksi FW26
H1 "FW26". Intro verbatim: "fall winter 2026 collection. considered design and
refined silhouettes across knitwear, denim, suiting and more."
Filter: all / tops / bottoms / outerwear / dresses / denim / knitwear / suiting;
"FILTER & SORT"; tampilan grid "model / image / item"; "view catalog".
Grid (item ber-tag FW26 dari catatan search-result Tole): "FW26, FIELD SHORT BLACK,
370.00 USD"; "FW26, ENTAL TROUSER BLACK, 690.00 USD"; "FW26, ASCENT JEANS BLACK,
450.00 USD"; "FW26, INTERLOCK SKIRT BLACK, 290.00 USD".
Penutup: "Bramble & Oak Group ©" + "back to top".

### Halaman produk (kerangka)
Isi tidak tercatat — hanya kerangka dengan contoh tercatat "Perex jacket — $1,030"
+ penanda. Item search-record lain (bukan isi halaman produk): "ADIDAS x Bramble & Oak Group
STUDIOS — Optime Training 7/8 Leggings FOX RED — 100.00 USD"; "Techfit Training
Long Tights GRANITE — 70.00 USD"; "TAILORED DRAPE SKIRT BLACK — 570.00 USD";
"DEM V2 JEAN CHARCOAL — 500.00 USD"; "CORIN JEANS CHARCOAL — 400.00 USD";
"CIMA PANT BLACK — 490.00 USD — sold out"; "SETH JEAN CHARCOAL — 430.00 USD".

## 8. KOMPONEN & INTERAKSI
Banner teks; menu SHOP/panel INFO (model buka tidak tercatat — replika: klik
toggle); dua video autoplay fullscreen (stand-in, tidak terputar di Fase 0);
tautan produk → halaman produk; flag stok "ONLY 5 REMAINING" / "SOLD OUT"
(pemetaan ke produk tidak tercatat, kecuali CIMA PANT BLACK sold out);
"FILTER & SORT", "model / image / item", "view catalog" statis; "back to top".
Tidak ada accordion, carousel, tab, counter, scramble/glitch yang teramati.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero "Video poster" (model bermantel hitam, full-viewport) | load / auto | Dilabel "Video poster" di page; framing/pose/crop identik di screenshot selisih 5 detik dan setelah kembali ke page — statis di interval yang disampel; JANGAN simpulkan tidak ada video | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah "Video poster" hero adalah video yang pause/loop tapi tidak main di browser ini, di browser lain/jaringan lain |
| 2 | Fade-in baris produk saat masuk viewport | scroll | Baris produk memudar masuk saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Hover produk (Perex Pants) | hover | TIDAK ada perubahan terlihat saat hover kartu Perex Pants: gambar sama, tidak ada swap gambar, zoom, label, atau perubahan warna; klaim lama "baris menggelap sedikit" tidak terkonfirmasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap kartu produk di browser lain dan amati apakah ada efek hover yang tidak tertangkap di sini |
| 4 | Banner arsip dot berdenyut halus | auto | Banner "archive now open" dengan dot berdenyut halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Tombol "Notify me" muncul saat hover/klik baris sold-out | hover | Baris sold-out menampilkan tombol "Notify me" saat hover/klik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Panel menu Shop full-width abu-abu | klik "Shop" (nav kiri atas) | Panel abu-abu full-width turun/membuka di ~40% atas viewport, daftar WOMEN / MEN / ACCESSORIES / ALL COLLECTIONS / EDITORIAL / INFO; halaman di belakang meredup; klik kedua menutup, hero kembali | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 7 | Efek scramble/glitch | auto | Tidak ada animasi scramble/glitch yang teramati | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 8 | Accordion/carousel/tab/counter | klik | Tidak ada accordion, carousel, tab, atau counter yang teramati | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Perilaku "search", pemilih mata uang "usd", klik keranjang | klik | Perilaku search, opsi mata uang selain USD, dan klik keranjang tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik search, pemilih mata uang, dan keranjang, catat perilakunya |
| 13 | Tombol "Scroll to next section" (bawah hero) | klik | Viewport LOMPAT instan 1.167 px ke grid "New products" (ES-01/02/03, Perex Pants, PEREZ PANT, Hugo, PEREZ) — lompat instan, bukan smooth scroll/glide | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 14 | Announcement bar "NEW: HUGO X ES IS LIVE" | load | Bar di paling atas; teks dan posisi tidak berubah di semua kunjungan — statis | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 15 | Section video HUGO X ES ("Video poster" + tombol "SHOP THE HUGO X ES COLLECTION") | scroll / klik | Gambar "Video poster" (wanita pakai atasan HUGO, pria di belakang) + tombol koleksi; klik tombol scroll-nya navigasi ke /collection/hugo-x-entire-studios?view=grid, bukan memutar video di tempat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah section ini memutar video di tempat di browser lain, dan catat perilaku tombolnya |
| 16 | Scroll reveal section produk/koleksi | scroll | "New products", "Collections" (Dropped, Hugo X ES, All products, Best sellers) dan footer muncul utuh setelah tiap lompatan scroll; tidak ada fade/slide yang tertangkap di tengah jalan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan (glide, bukan lompat) dan amati apakah ada fade/slide saat section masuk viewport |

## 9. ALUR
Hanya navigasi: menu → halaman terkait; "shop the collection" → FW26;
"explore the collection" → HUGO X ES; nama produk → halaman produk;
"back to top" → atas halaman. Tidak ada form/keranjang/checkout yang teramati.

## 10. RESPONSIF
Hanya desktop yang diamati. Tablet/mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
Tidak ada footer; tidak ada newsletter; tidak ada halaman login; tidak ada tombol
CTA di hero selain "shop the collection" / "explore the collection"; tidak ada
subhead di video hero; tidak ada testimonial; tidak ada form, popup, modal, banner
cookie; tidak ada audio, peta, 3D; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang; tidak ada halaman About/brand story di situs. Tambahan generation
prompt format lama Tole ("Notify me", fit-note, brand line "founded 2020…", pulsing
dot, fade-in) SENGAJA tidak dibangun.

## 12. YANG BELUM PASTI
- Konflik harga Tailored drape skirt: $500 (Fase 0, baris homepage) vs $570
  (catatan Tole, "TAILORED DRAPE SKIRT BLACK"). Build mengikuti Fase 0 untuk baris
  homepage.
- Konflik format nama produk: format kalimat (Fase 0) vs UPPERCASE (catatan Tole).
- Isi kedua video hero tidak dideskripsikan; video tidak terputar di Fase 0.
- Posisi persis wordmark/nav, posisi banner, perilaku header saat scroll — tidak tercatat.
- Cara menu SHOP/INFO terbuka; perilaku "search", "usd", "bag (0)"; tujuan tautan
  banner — tidak tercatat.
- Tujuan persis "shop the collection" / "explore the collection" — tidak tercatat.
- Isi grid lengkap FW26 tidak teritemisasi; keempat item FW26 berasal dari catatan
  search-result koleksi "new arrivals bottoms", bukan dari halaman FW26 itu sendiri.
- Pemetaan flag stok ke produk tidak tercatat (kecuali CIMA PANT BLACK sold out).
- Isi halaman produk (galeri, varian, deskripsi, add-to-bag) tidak tercatat sama
  sekali — halaman produk hanya kerangka.
- Isi halaman UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE, HUGO X Bramble & Oak Group,
  ADIDAS X Bramble & Oak Group, kategori produk, halaman INFO — tidak tercatat.
- Title tag, loader, layout tablet/mobile — tidak tercatat / belum terverifikasi.
- Semua hex adalah perkiraan visual; tidak ada hex/nama font yang dipublikasikan.
- Fakta brand (didirikan 2020, pendiri, stockist, harga core line, "runs large")
  berasal dari profil luar, bukan dari live site — bukan konten halaman.
- Harga/stok adalah snapshot 22 Nov 2026, bukan live.

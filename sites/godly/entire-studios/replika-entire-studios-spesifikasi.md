# SPESIFIKASI REPLIKA — Bramble & Oak Group (brambleoakgroup.example)
# URL: https://brambleoakgroup.example
# JENIS SITUS: Toko online / e-commerce (fashion — brand apparel, Shopify-based menurut catatan Tole)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + search-result records).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, Environment 1).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di mana pun yang ditemukan —
# warna dan tipografi di bawah ini dideskripsikan dari observasi visual dan sumber sekunder,
# BUKAN dari stylesheet. Nilai hex di section 3 adalah PERKIRAAN VISUAL dan ditandai di tiap
# tempat muncul. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/28-entire-studios/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md section 7 (Fase 0).
# KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi
# browser live, paling baru). Konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Bramble & Oak Group
- URL: https://brambleoakgroup.example
- JENIS SITUS: Toko online / e-commerce (fashion brand — apparel: outerwear, sweats, tops,
  bottoms, knitwear, dresses, denim, suiting, accessories, activewear).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (homepage dan
  halaman koleksi hanya mengembalikan wordmark + banner — situs sangat JS-dependent) ditambah
  search-result records produk dan profil brand; Fase 0 dari pembukaan homepage dan halaman
  koleksi FW26 di browser.
- Fakta brand (dari profil, BUKAN dari live site — lihat section 12): didirikan 2020 di Los
  Angeles oleh mantan celebrity stylist Sebastian Hunt dan Dylan Richards; positioning
  "accessible luxury"; siluet oversized/boxy; dijual direct-to-consumer dan lewat SSENSE,
  END. dan Kith. Fakta-fakta ini BUKAN isi halaman situs — tidak dibangun sebagai konten
  halaman, hanya dicatat di sini.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Sangat minimal.
- Navigasi header (terverifikasi di Fase 0, browser): hanya lima item — shop / search / info /
  usd / bag (0) — plus banner "archive now open - limited time only".
  - Menu SHOP (terverifikasi Fase 0): collection — FW26, UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE;
    collaboration — HUGO X Bramble & Oak Group, ADIDAS X Bramble & Oak Group; product — all,
    new arrivals, outerwear, sweats, tops, bottoms, knitwear, dresses, denim, suiting,
    accessories, activewear.
  - Panel INFO (terverifikasi Fase 0): shipping & returns, privacy, terms, stockists,
    careers, instagram, tiktok, spotify.
  - "usd" adalah pemilih mata uang — hanya USD yang teramati. "bag (0)" adalah keranjang
    (0 item saat observasi).
  - Cara menu SHOP/INFO terbuka (hover/klik, panel/dropdown) TIDAK tercatat — lihat section 12.
  - Perilaku "search" (apakah membuka kolom pencarian) TIDAK tercatat — lihat section 12.
- Halaman utama untuk ditiru dulu (per Fase 0): homepage, koleksi FW26, halaman produk.
  - Homepage: https://brambleoakgroup.example
  - Koleksi FW26: /collection/fw26?view=grid
  - Halaman produk: URL produk individual tidak tercatat di kedua sumber — lihat section 12.
- Halaman lain yang diketahui ada (dari menu SHOP, belum diobservasi isinya): koleksi UNIFORM,
  Bramble & Oak Group DENIM, ARCHIVE SALE; kolaborasi HUGO X Bramble & Oak Group, ADIDAS X Bramble & Oak Group;
  kategori produk (all, new arrivals, outerwear, sweats, tops, bottoms, knitwear, dresses,
  denim, suiting, accessories, activewear); halaman INFO (shipping & returns, privacy, terms,
  stockists, careers). Pada pass ini yang dibangun: homepage + koleksi FW26 + satu halaman
  produk sebagai kerangka (isi halaman produk tidak tercatat — lihat section 12); halaman
  lain tidak dibangun pada pass ini.
- Halaman login/paywall: TIDAK ADA halaman login yang terlihat (terverifikasi Fase 0).
- Sifat konten: editorial STATIS + commerce live (harga dalam USD, flag stok "ONLY 5 REMAINING" /
  "SOLD OUT"). Harga/stok adalah SNAPSHOT 22 Nov 2026, bukan nilai live.
- Media: homepage didominasi DUA VIDEO autoplay fullscreen (lihat 7.1–7.2). Tidak ada audio,
  peta, atau 3D yang teramati. Bahasa: Inggris saja. Mata uang: USD saja seperti yang
  teramati. Tema: terang, tanpa toggle gelap/terang.
- Footer: TIDAK ADA footer sama sekali di situs ini. Satu-satunya elemen penutup yang
  teramati adalah di halaman koleksi: "Bramble & Oak Group ©" + "back to top" (lihat 7.6).
  Tidak ada signup newsletter di mana pun (terverifikasi Fase 0).

## 3. PALET WARNA (perkiraan visual — BUKAN nilai dari stylesheet)
- Latar halaman: putih / sangat terang — perkiraan visual #ffffff (putih) untuk latar utama.
- Teks utama: hitam / near-black — perkiraan visual #111111.
- Teks sekunder / muted: abu — perkiraan visual #6b6b6b.
- Palet brand (dideskripsikan sumber sekunder, TIDAK terverifikasi live — lihat section 12):
  sebagian besar muted dan monokrom — black, white, grey, charcoal dan tonal neutrals,
  dengan warna sesekali (mis. "FOX RED" pada leggings di lini Adidas x Bramble & Oak Group).
  Fotografi produk tonal dan minimal.
- Garis pemisah: hairline abu terang — perkiraan visual #e5e5e5.
- Tidak ada warna aksen lain yang terverifikasi; tidak ada gradien yang terverifikasi.
- TIDAK ADA hex yang dipublikasikan di mana pun yang ditemukan (catatan Tole eksplisit:
  "no hex codes or font names are published"). Semua hex di atas adalah perkiraan visual
  dari observasi browser Fase 0, bukan nilai stylesheet.

## 4. TIPOGRAFI
- Wordmark: lowercase — "Bramble & Oak Group" (terverifikasi di text fetch Tole dan Fase 0).
- Nama produk, tag musim, dan harga dalam catatan search-result: UPPERCASE
  ("ADIDAS x Bramble & Oak Group", "FW26", "FIELD SHORT BLACK", "CIMA PANT BLACK").
- Nama produk di baris produk homepage (Fase 0): huruf kecil diawal / format kalimat
  ("Perex jacket", "Echo bomber", "Arcform coat") — lihat 7.3. KONFLIK FORMAT: catatan
  Tole (search records) menulis nama produk UPPERCASE, Fase 0 (browser) menulis format
  kalimat. Build mengikuti Fase 0 untuk baris homepage; format UPPERCASE dipertahankan
  untuk item dari catatan search-result Tole (lihat section 12).
- Jenis huruf: sans grotesque netral (tidak ada nama font yang dipublikasikan di mana pun
  yang ditemukan — jangan karang nama font). Berat font: regular/medium seperti teramati
  (tidak ada berat heavy/extra-bold yang terverifikasi — jangan dibuat extra-bold).
- Judul besar ("FW26", "HUGO X ES"): huruf kapital semua, sans, ukuran besar.
- Radius sudut: tidak terverifikasi (situs sangat minimal; tidak ada kartu/komponen membulat
  yang tercatat). Bayangan: tidak ada yang terverifikasi. Divider: hairline tipis.

## 5. LAYOUT UMUM
- Sangat minimal, full-bleed: dua video fullscreen mendominasi homepage; baris produk di
  bawahnya; hampir tanpa chrome.
- Header minimal satu baris: wordmark + lima item nav (shop / search / info / usd / bag).
  Posisi persis wordmark dan tiap item nav TIDAK tercatat rinci — lihat section 12.
- Banner "archive now open - limited time only" di bagian atas halaman (posisi persis
  relatif terhadap header tidak tercatat — lihat section 12).
- Tidak ada container sempit yang terverifikasi; tidak ada sidebar.
- TIDAK ADA footer — satu-satunya elemen penutup adalah "Bramble & Oak Group ©" + "back to top"
  di halaman koleksi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — dari Fase 0:
1. Banner: "archive now open - limited time only"
2. Header / navigasi: wordmark "Bramble & Oak Group" + shop / search / info / usd / bag (0)
3. Video hero 1 (fullscreen, autoplay): "FW26" + "shop the collection"
4. Video 2 (fullscreen, autoplay): "HUGO X ES" + "explore the collection"
5. Baris produk homepage (12 produk, nama + harga — lihat 7.3)
6. TIDAK ADA footer di homepage (tidak ada elemen penutup yang teramati)

Koleksi FW26 — /collection/fw26?view=grid (atas ke bawah) — dari Fase 0:
1. Banner: "archive now open - limited time only"
2. Header / navigasi (sama seperti homepage)
3. H1 "FW26" + intro koleksi (lihat 7.5)
4. Filter kategori: all / tops / bottoms / outerwear / dresses / denim / knitwear / suiting,
   tombol "FILTER & SORT", tampilan grid (model / image / item), "view catalog"
5. Grid produk (isi grid lengkap TIDAK teritemisasi di Fase 0 — lihat 7.5 dan section 12)
6. Penutup halaman koleksi: "Bramble & Oak Group ©" + "back to top"

Halaman produk — isi TIDAK tercatat di kedua sumber; dibangun sebagai kerangka pada pass
ini (lihat 7.7 dan section 12).

## 7. PER SECTION
### 7.1 Banner
- Teks (verbatim, terverifikasi di text fetch Tole DAN Fase 0): "archive now open - limited time only"
- Huruf kecil semua, seperti tercatat. Tole mencatatnya sebagai "banner link" — tujuan tautan
  TIDAK tercatat (lihat section 12). Di replika ditampilkan sebagai banner teks.
- TIDAK ADA teks banner lain yang teramati.

### 7.2 Header / navigasi
- Kiri/kanan (posisi persis tidak tercatat — lihat section 12): wordmark lowercase
  "Bramble & Oak Group".
- Item nav (verbatim, urutan seperti tercantum Fase 0): "shop", "search", "info", "usd",
  "bag (0)" — huruf kecil semua. "bag" menampilkan jumlah item: 0 saat observasi.
- Menu SHOP (verbatim):
  - collection: "FW26", "UNIFORM", "Bramble & Oak Group DENIM", "ARCHIVE SALE"
  - collaboration: "HUGO X Bramble & Oak Group", "ADIDAS X Bramble & Oak Group"
  - product: "all", "new arrivals", "outerwear", "sweats", "tops", "bottoms", "knitwear",
    "dresses", "denim", "suiting", "accessories", "activewear"
- Panel INFO (verbatim): "shipping & returns", "privacy", "terms", "stockists", "careers",
  "instagram", "tiktok", "spotify"
- Tidak ada: kolom pencarian yang terlihat, ikon akun/login, pengalih bahasa, toggle
  gelap/terang, tombol CTA di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.3 Homepage — Video hero 1 (FW26)
- Video fullscreen autoplay (isi video TIDAK dideskripsikan di kedua sumber — yang
  teramati hanya teks overlay). Video TIDAK TERPUTAR di tampilan browser Fase 0 —
  di replika diganti penanda stand-in (lihat laporan verifikasi).
- Teks overlay (verbatim): "FW26" + "shop the collection" — tanpa teks subhead.
- TIDAK ADA tombol lain di hero ini.

### 7.4 Homepage — Video 2 (HUGO X ES)
- Video fullscreen autoplay kedua (isi video TIDAK dideskripsikan di kedua sumber).
  Video TIDAK TERPUTAR di tampilan browser Fase 0 — di replika diganti penanda stand-in.
- Teks overlay (verbatim): "HUGO X ES" + "explore the collection" — tanpa teks subhead.
- TIDAK ADA teks lain di section ini.

### 7.5 Homepage — Baris produk
- Pola baris: nama produk + harga USD (format kalimat, huruf kecil diawal — per Fase 0).
  TIDAK ADA flag stok per produk yang tercatat untuk baris ini (lihat section 12).
- Isi baris (verbatim, urutan seperti tercantum Fase 0):
  1. Perex jacket — $1,030
  2. Echo bomber — $1,050
  3. Arcform coat — $1,040
  4. Pod puffer — $1,130
  5. Jack raincoat — $870
  6. Robe coat — $1,110
  7. Side drape dress — $630
  8. Tailored drape skirt — $500
  9. Odeon draped top — $340
  10. Seb pant — $420
  11. Cloak short — $420
  12. Tailored cap jacket — $980
- Semua harga adalah SNAPSHOT 22 Nov 2026.
- KONFLIK HARGA (lihat section 12): catatan search-result Tole mencatat
  "TAILORED DRAPE SKIRT BLACK, 570.00 USD" — berbeda dengan "$500" di baris homepage
  Fase 0. Build mengikuti Fase 0 untuk baris homepage.

### 7.6 Koleksi FW26 — /collection/fw26?view=grid
- H1 (verbatim): "FW26"
- Intro koleksi (verbatim, huruf kecil semua seperti tercatat):
  "fall winter 2026 collection. considered design and refined silhouettes across knitwear, denim, suiting and more."
- Filter kategori (verbatim, urutan seperti tercantum Fase 0): "all", "tops", "bottoms",
  "outerwear", "dresses", "denim", "knitwear", "suiting"
- Kontrol lain (verbatim): "FILTER & SORT", tampilan grid "model / image / item",
  "view catalog".
- Grid produk: isi grid lengkap TIDAK teritemisasi di Fase 0. Item ber-tag FW26 yang
  tercatat di catatan search-result Tole (dari koleksi "new arrivals bottoms", BUKAN
  dari halaman FW26 itu sendiri — lihat section 12):
  - "FW26, FIELD SHORT BLACK, 370.00 USD"
  - "FW26, ENTAL TROUSER BLACK, 690.00 USD"
  - "FW26, ASCENT JEANS BLACK, 450.00 USD"
  - "FW26, INTERLOCK SKIRT BLACK, 290.00 USD"
  Di replika keempat item ini ditampilkan sebagai isi grid FW26 yang tercatat, dengan
  penanda bahwa grid lengkap tidak teritemisasi.
- Penutup halaman koleksi (verbatim): "Bramble & Oak Group ©" + "back to top".
- Flag stok (terverifikasi Fase 0 sebagai pola situs, tanpa pemetaan ke produk tertentu
  di halaman ini): "ONLY 5 REMAINING" dan "SOLD OUT". Satu item sold-out yang tercatat
  di catatan Tole: "CIMA PANT BLACK, 490.00 USD, sold out".

### 7.7 Halaman produk (kerangka)
- Isi halaman produk TIDAK tercatat di kedua sumber: tidak ada galeri foto, varian ukuran,
  deskripsi produk, harga per produk (di luar baris homepage), tombol add-to-bag, atau
  produk terkait yang teramati.
- Pada pass ini halaman produk dibangun sebagai KERANGKA dengan satu produk contoh yang
  tercatat (Perex jacket — $1,030, dari baris homepage Fase 0) dan penanda untuk semua
  bagian yang tidak tercatat. Jangan dikarang.
- Item lain dari catatan search-result Tole (koleksi "new arrivals bottoms") yang
  tercatat dengan nama + harga + ketersediaan — disimpan di sini sebagai data produk
  yang terverifikasi dari search records, BUKAN sebagai isi halaman produk:
  - "ADIDAS x Bramble & Oak Group — Optime Training 7/8 Leggings FOX RED — 100.00 USD"
  - "Techfit Training Long Tights GRANITE — 70.00 USD"
  - "TAILORED DRAPE SKIRT BLACK — 570.00 USD" (konflik harga dengan baris homepage — §12)
  - "DEM V2 JEAN CHARCOAL — 500.00 USD"
  - "CORIN JEANS CHARCOAL — 400.00 USD"
  - "CIMA PANT BLACK — 490.00 USD — sold out"
  - "SETH JEAN CHARCOAL — 430.00 USD"

### 7.8 Halaman lain (tidak dibangun pada pass ini)
- Koleksi UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE; kolaborasi HUGO X Bramble & Oak Group dan
  ADIDAS X Bramble & Oak Group; kategori produk (all, new arrivals, outerwear, sweats, tops,
  bottoms, knitwear, dresses, denim, suiting, accessories, activewear); halaman INFO
  (shipping & returns, privacy, terms, stockists, careers). Isi halaman-halaman ini
  TIDAK tercatat di kedua sumber — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Banner: teks "archive now open - limited time only" (dicatat Tole sebagai banner link;
  tujuan tautan tidak tercatat).
- Menu SHOP dan panel INFO: daftar tautan seperti di 7.2. Model interaksi pembuka
  (hover vs klik; dropdown vs panel) TIDAK tercatat — di replika dibuka dengan klik
  (toggle) sebagai pendekatan, dan dicatat di laporan verifikasi.
- Video hero: autoplay fullscreen, dua video berturut-turut. TIDAK TERPUTAR di tampilan
  browser Fase 0 (isi video tidak teramati) — di replika berupa stand-in dengan teks
  overlay verbatim + penanda.
- Tautan produk: baris produk homepage mengarah ke halaman produk (perilaku tautan
  persisnya tidak tercatat rinci; di replika tiap nama produk menaut ke halaman produk
  kerangka).
- Flag stok: "ONLY 5 REMAINING" / "SOLD OUT" — pola terverifikasi Fase 0; pemetaan ke
  produk tertentu tidak tercatat kecuali CIMA PANT BLACK (sold out, catatan Tole).
- Pemilih mata uang "usd": hanya USD yang teramati; perilaku pemilih (apakah ada opsi
  lain) TIDAK tercatat.
- Keranjang "bag (0)": jumlah 0 saat observasi; perilaku klik/isi keranjang TIDAK tercatat.
- "search": perilaku TIDAK tercatat.
- "FILTER & SORT", tampilan grid "model / image / item", "view catalog": perilaku
  TIDAK tercatat — di replika ditampilkan sebagai kontrol statis.
- "back to top": tautan kembali ke atas halaman (perilaku standar; posisi persis di
  samping "Bramble & Oak Group ©" seperti tercatat di halaman koleksi).
- State komponen: empty/no-data, loading, error, hover, aktif/terpilih — TIDAK tercatat
  di kedua sumber. Filter/sort hasil, pagination, "load more", infinite scroll —
  TIDAK tercatat.
- TIDAK ADA animasi scramble/glitch yang teramati. TIDAK ADA accordion, carousel,
  tab, atau counter yang teramati.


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

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati. Satu-satunya alur:
  navigasi — klik item menu SHOP/INFO → halaman terkait; klik "shop the collection" →
  koleksi FW26; klik "explore the collection" → kolaborasi HUGO X ES; klik nama produk →
  halaman produk; klik "back to top" → atas halaman.
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.
- Checkout / keranjang: isi dan langkah-langkahnya TIDAK tercatat — tidak dibangun.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile
  BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (video stand-in dan grid produk menumpuk di
  layar sempit) — fallback ini ASUMSI, bukan hasil observasi, dan dicatat di laporan
  verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA footer sama sekali (tidak ada kolom tautan footer, tidak ada baris copyright
  di homepage; hanya "Bramble & Oak Group ©" + "back to top" di halaman koleksi).
- TIDAK ADA signup newsletter di mana pun.
- TIDAK ADA halaman login/akun yang terlihat.
- TIDAK ADA tombol CTA di hero selain "shop the collection" / "explore the collection"
  (teks tautan di dalam video, bukan tombol terpisah).
- TIDAK ADA teks subhead di kedua video hero.
- TIDAK ADA testimonial/quote di mana pun.
- TIDAK ADA form, kolom pencarian yang teramati, popup, modal, atau banner cookie.
- TIDAK ADA audio, peta, penampil 3D, atau embed.
- TIDAK ADA pengalih bahasa; TIDAK ADA toggle gelap/terang.
- TIDAK ADA halaman About/brand story yang teramati di situs (fakta brand di section 1
  berasal dari profil luar, bukan dari halaman situs).
- Penyimpangan sadar dari generation prompt Tole (format lama): prompt Tole
  merekomendasikan MENAMBAH "Notify me" button untuk produk sold-out, fit-note band
  ("Bramble & Oak Group runs large…"), brand line ("Bramble & Oak Group — founded 2020 by
  Sebastian Hunt and Dylan Richards…"), pulsing dot di banner, dan fade-in produk —
  itu instruksi format audit lama / rekomendasi perbaikan, BUKAN elemen situs asli.
  Aturan Moy melarang menambah elemen: replika TIDAK menambahkan satu pun dari itu.
  Penyimpangan ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HARGA — Tailored drape skirt: Fase 0 (browser, baris homepage) mencatat
  "$500"; catatan search-result Tole mencatat "TAILORED DRAPE SKIRT BLACK, 570.00 USD".
  Build mengikuti Fase 0 untuk baris homepage ($500) dan mempertahankan $570 untuk item
  search-record Tole. Kemungkinan varian/warna berbeda atau harga berubah; perlu cek
  ulang live.
- KONFLIK FORMAT NAMA PRODUK: Fase 0 menulis nama produk format kalimat ("Perex jacket",
  "Echo bomber"); catatan Tole menulis UPPERCASE ("FIELD SHORT BLACK"). Build mengikuti
  masing-masing sumber di konteksnya (baris homepage per Fase 0; item search-record per
  Tole). Format kapitalisasi persis di halaman live perlu cek ulang.
- Isi KEDUA VIDEO hero: tidak dideskripsikan di kedua sumber (hanya teks overlay yang
  tercatat). Video tidak terputar di tampilan browser Fase 0. Di replika berupa stand-in
  gradien + teks overlay verbatim + penanda. Perlu observasi ulang untuk mendeskripsikan
  isi video dan memastikan apakah video benar-benar autoplay.
- Posisi persis wordmark dan item nav di header (kiri/kanan/tengah), posisi banner relatif
  terhadap header, dan perilaku header saat scroll (fixed? menyusut? hilang?) — TIDAK
  tercatat. Penempatan di replika mengikuti susunan minimal yang lazim dan merupakan
  pendekatan, bukan hasil observasi.
- Cara menu SHOP/INFO terbuka (hover/klik; dropdown/panel; posisi panel) — TIDAK tercatat.
  Di replika dibuka dengan klik (toggle).
- Perilaku "search", pemilih mata uang "usd" (apakah ada opsi selain USD), dan klik
  "bag (0)" — TIDAK tercatat.
- Tujuan tautan banner "archive now open - limited time only" — Tole mencatatnya sebagai
  "banner link" tanpa tujuan; kemungkinan mengarah ke ARCHIVE SALE, tapi itu tebakan —
  JANGAN diasumsikan. Di replika banner ditampilkan sebagai teks tanpa tautan.
- Tujuan tautan "shop the collection" (kemungkinan /collection/fw26) dan
  "explore the collection" (kemungkinan kolaborasi HUGO X ES) — TIDAK tercatat persis;
  di replika masing-masing menaut ke fw26.html dan ke penanda kolaborasi (lihat laporan).
- Isi grid lengkap halaman koleksi FW26 — TIDAK teritemisasi di Fase 0. Keempat item
  ber-tag FW26 di 7.6 berasal dari catatan search-result koleksi "new arrivals bottoms",
  BUKAN dari halaman FW26 itu sendiri — keanggotaannya di halaman FW26 adalah asumsi
  dari tag FW26, bukan observasi langsung.
- Pemetaan flag stok "ONLY 5 REMAINING" / "SOLD OUT" ke produk tertentu — TIDAK tercatat,
  kecuali CIMA PANT BLACK (sold out, catatan Tole). Flag tidak dipasang pada produk
  baris homepage di replika karena pemetaannya tidak terverifikasi.
- Isi halaman produk (galeri, varian, deskripsi, add-to-bag, produk terkait) — TIDAK
  tercatat sama sekali di kedua sumber. Halaman produk dibangun sebagai kerangka dengan
  penanda; URL produk individual tidak tercatat.
- Isi halaman UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE, HUGO X Bramble & Oak Group, ADIDAS X
  Bramble & Oak Group, kategori produk, dan halaman INFO (shipping & returns, privacy, terms,
  stockists, careers) — TIDAK tercatat. Tidak dibangun pada pass ini.
- Judul halaman (title tag) — tidak tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada;
  jangan asumsikan.
- Semua nilai hex: perkiraan visual dari observasi browser Fase 0 (tema terang, latar
  putih, teks hitam) — BUKAN nilai stylesheet. Tidak ada hex atau nama font yang
  dipublikasikan di mana pun yang ditemukan (catatan Tole eksplisit soal ini).
- Fakta brand (didirikan 2020, pendiri, stockist SSENSE/END./Kith, harga core line
  Heavy Boxy T-Shirt dari $59, Standard Fleece dari $40, "runs large") — dari profil
  luar, BUKAN dari live site; tidak dibangun sebagai konten halaman.
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — replika memakai stand-in
  gradien dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Catatan Tole bahwa homepage "hanya mengembalikan wordmark + banner" pada text fetch
  adalah temuan keterbatasan fetch (situs JS-heavy), BUKAN bukti homepage hanya berisi
  dua elemen — Fase 0 (browser) mengamati video, nav, dan baris produk. Spesifikasi ini
  mengikuti Fase 0.

- KONFLIK OBSERVASI LIVE BATCH 9 (23 Nov 2026) vs FASE 0 / CATATAN TOLE:
  - Menu SHOP live: panel full-width abu-abu berisi WOMEN / MEN / ACCESSORIES /
    ALL COLLECTIONS / EDITORIAL / INFO — BERBEDA dengan menu Fase 0 (collection FW26,
    UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE; collaboration HUGO X / ADIDAS X; product
    all/new arrivals/…). Kemungkinan struktur menu berubah atau menu yang teramati
    adalah tampilan berbeda; build tetap mengikuti Fase 0 sampai ada observasi ulang.
  - Banner live: "NEW: HUGO X ES IS LIVE" (statis, terverifikasi batch 9) — BERBEDA
    dengan banner Fase 0/Tole "archive now open - limited time only". Kemungkinan
    banner berotasi/berubah menurut waktu; perlu cek ulang live.
  - Hero live dilabel "Video poster" dan STATIS dalam sampel 5 detik (batch 9) —
    bertentangan dengan klaim Fase 0 "dua video autoplay fullscreen" yang juga tidak
    terputar di Fase 0. JANGAN simpulkan tidak ada video: kemungkinan video pause/
    loop yang tidak main di browser ini; perlu observasi ulang di browser lain.
  - Grid "New products" live (ES-01/02/03, Perex Pants, PEREZ PANT, Hugo, PEREZ)
    BERBEDA dengan baris 12 produk Fase 0 — konten homepage tampaknya berubah sejak
    Fase 0; perlu observasi ulang.
  - Tombol "Scroll to next section" live MELOMPAT instan 1.167 px (bukan smooth
    scroll) — perlu dicatat bila build memakai smooth scroll.
  - Hover produk live (Perex Pants): TIDAK ada perubahan terlihat — klaim Tole
    "baris menggelap sedikit saat hover" TIDAK terkonfirmasi; jangan klaim hover
    tidak ada efek, hanya belum teramati.
  - Section HUGO X ES live: klik tombol scroll-nya navigasi ke
    /collection/hugo-x-entire-studios?view=grid, bukan memutar video di tempat.
  - Keyframes/durasi/easing panel menu Shop dan scroll reveal apa pun BELUM
    teramati (DevTools tidak bisa dibuka di cloud browser batch 9).

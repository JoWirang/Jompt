# SPESIFIKASI REPLIKA — Signal Press Studio
# URL: https://signalpressstudio.example
# JENIS SITUS: Marketplace / direktori (direktori kurasi Signal Press Studio motion-design)
# Tanggal observasi: 22 Nov 2026 (research Fase 1: 14:51–15:04 WIB; Fase 0: 19:06–19:09 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: lapa-research-2026-11-22.md §1 (observasi live Fase 1) dan
# lapa-fase-0-batch1-2026-11-22.md §1 (Fase 0: jenis situs, peta situs, sifat konten).
# TIDAK ADA observasi browser langsung di pass ini — spesifikasi ini didasarkan HANYA
# pada kedua file di atas. Yang tidak ada di catatan ditulis di section 12 (YANG BELUM PASTI).

---

## 1. IDENTITAS
- Nama situs: Signal Press Studio (ditulis "signalpressstudio.example" di catatan Lapa)
- URL: https://signalpressstudio.example
- Lapa Ninja: https://signalpressstudio.example
- JENIS SITUS: Marketplace / direktori — direktori kurasi Signal Press Studio motion-design.
  Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Kategori Lapa: Creative, Community, Social Media
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage (/) halaman utama, dengan sidebar kiri filter
  kategori dan grid 262 Signal Press Studio.
- Halaman utama (ditiru dulu): Homepage — https://signalpressstudio.example
- Halaman 2: All — https://signalpressstudio.example ("All")
- Halaman 3: Logo Animation — https://signalpressstudio.example
- Halaman 4: Resources — https://signalpressstudio.example
- Halaman 5: About — https://signalpressstudio.example (termasuk Submit di /about/#submit)
- Tautan terverifikasi dari homepage: All /showreels/, Logo Animation /logo-animation/,
  Resources /resources/, About /about/, Submit /about/#submit.
- Kategori sidebar lain (3D, 2D, Branding, Kinetic Type, Demo Reel, Motion, Stop Motion,
  Web Design, Product Animation) adalah tautan filter di sidebar yang sama; URL persisnya
  tidak semua terverifikasi satu per satu dari homepage.
- Tiap kartu Signal Press Studio menaut ke halaman Signal Press Studio individual, dan ke situs eksternal
  kreator (PortfolioHub/ReelHost/VideoTube). URL halaman detail individual dan URL eksternal
  kreator tidak tercatat satu per satu.
- Hierarki: Home → All (/showreels/) → halaman Signal Press Studio individual; Home → Logo Animation;
  Home → Resources; Home → About (→ Submit di /about/#submit).
- Urutan replikasi (sesuai Fase 0): homepage + All (/showreels/) + satu detail Signal Press Studio.
- Tanpa login/paywall.
- Sifat konten: sebagian besar STATIS yang dikurasi, diperbarui mingguan —
  "Every week, we add fresh inspiration". Jumlah (262 Signal Press Studio, 15 ditambahkan minggu
  ini) dan hero reel berputar berubah seiring waktu — keduanya adalah snapshot saat
  observasi 22 Nov 2026, bukan nilai live.
- Video: ya — hero berupa carousel video/reel. Tanpa audio, peta, 3D, atau embed
  VideoTube/Photos/map embed di homepage.
- Bahasa: Inggris saja. Toggle gelap/terang: ya — tombol tema bulan/matahari di bar atas;
  situs default tema gelap (lihat konflik di section 12).

## 3. PALET WARNA (perkiraan visual)
- Latar: putih (seperti dideskripsikan di research Lapa: "white background, black text")
  — lihat KONFLIK di section 12: Fase 0 mencatat situs default tema gelap.
- Teks utama: hitam
- CTA "Submit Signal Press Studio": pill hitam (latar hitam, teks putih — seperti dideskripsikan)
- Hero carousel: panel video hitam, sudut membulat ~16px
- Badge "#1 Most Watched": teks di atas panel video hitam (warna badge tidak tercatat)
- Pill "▶ Watch": kaca (glass) — latar tembus pandang di atas video
- Tidak ada warna aksen lain yang tercatat. Tidak ada hex yang dipublikasikan di situs
  mana pun — semua hex di replika adalah perkiraan visual dan ditandai "~".

## 4. TIPOGRAFI
- Typeface (Lapa): humanist sans, Sans-Serif.
- Berat font, ukuran relatif, jarak baris, alignment: TIDAK TERCATAT dalam observasi —
  lihat section 12. Jangan karang berat font; pakai sans-serif (humanist sans bila tersedia,
  fallback sans-serif sistem) dengan berat regular/medium seperti tampak pada
  screenshot, tanpa klaim berat tertentu.
- Radius sudut: hero carousel ~16px (membulat besar). Radius elemen lain tidak tercatat.
- Bayangan: tidak tercatat.
- Garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Layout dua kolom: sidebar kiri ramping yang FIXED di samping kolom konten yang lebar.
- Sidebar: logo di atas, lalu nav, lalu About, Submit, pencarian ⌘K, toggle gelap/terang.
- Kolom konten: hero carousel di atas, lalu filter pills, lalu grid "Latest showreels",
  lalu daftar "Latest launch videos" dan "Latest logo animations", lalu footer
  "Site Index".
- Lebar maksimum, padding sisi, jarak antar-section: TIDAK TERCATAT — lihat section 12.
- Tidak ada header atas terpisah yang tercatat; navigasi utama berada di sidebar kiri.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, di kolom konten; sidebar kiri fixed mendampingi semuanya):
1. Sidebar kiri (fixed): logo "Signal Press Studio" / "DES1GN", nav, About, Submit, search ⌘K,
   toggle gelap/terang
2. Hero — carousel video hitam rounded ~16px ("Art Graft Reel 2026")
3. Filter pills dengan count (Industry, Style)
4. "Latest showreels" — grid kartu video
5. "Latest launch videos" — daftar
6. "Latest logo animations" — daftar
7. Footer — "Site Index" (Style, Industry & Sound, By Year)
Halaman All (/showreels/): sidebar yang sama + daftar "All" Signal Press Studio (262 Signal Press Studio)
dengan filter yang sama. Judul persis halaman All selain label "All" TIDAK TERCATAT.
Halaman detail Signal Press Studio: sidebar yang sama + halaman Signal Press Studio individual
("Art Graft Reel 2026" sebagai contoh yang ditiru). Isi persis halaman detail
TIDAK TERCATAT — lihat section 12.

## 7. PER SECTION
### 7.1 Sidebar kiri (fixed, semua halaman)
- Logo: teks "Signal Press Studio" di atas "DES1GN" (ejaan "DES1GN" dengan angka 1, bukan huruf I).
- Nav, berurutan: "Discover" / "Launch Videos" / "Logo Animations".
- Lalu: "About", "Submit".
- Pencarian: "⌘K" (search).
- Toggle gelap/terang: tombol tema bulan/matahari di bar atas (Fase 0); research
  mencatatnya sebagai bagian sidebar ("light/dark toggle"). Posisi persis tombol tema
  (bar atas vs sidebar) berbeda antar catatan — lihat section 12.
- CTA "Submit Signal Press Studio": pill hitam.
- Item nav mana yang aktif/terpilih dan bagaimana penanda aktifnya: TIDAK TERCATAT.

### 7.2 Hero — carousel video
- Panel video hitam besar, sudut membulat ~16px.
- Judul reel yang tampil: "Art Graft Reel 2026".
- Badge: "#1 Most Watched".
- Pill: "▶ Watch" (glass, di atas video).
- Kontrol: panah prev/next berbentuk bulat (round arrows) dan dash progress indicators.
- Model interaksi: carousel dengan tablist/prev-next (tercatat di research sebagai
  "carousel with tablist/prev-next"). Slide lain di carousel selain "Art Graft Reel 2026"
  TIDAK TERCATAT — judul, jumlah slide, dan urutannya tidak ada di catatan.
- Isi visual video (gambar diam/frame video): TIDAK TERCATAT — foto/video berhak cipta,
  diganti panel gelap/gradien di replika.

### 7.3 Filter pills (di bawah hero)
- Pills dengan count. Grup dan nilai yang tercatat:
  - Industry: "Branding 27", "Design 7", "Fashion 6", "Film 11", dst. ("etc." — nilai
    lain tidak tercatat)
  - Style: "3D 31", "Motion 1", "Stop Motion 5", dst. ("etc." — nilai lain tidak tercatat)
- Label grup persis ("Industry", "Style") dan apakah ada grup lain: grup lain TIDAK
  TERCATAT.
- Cara kerja filter (apakah klik pill menyaring grid, apakah multi-pilih, apakah ada
  tombol reset): TIDAK TERCATAT secara eksplisit — research hanya mencatat
  "filter pills with counts" dan Fase 0 mencatat kategori sidebar sebagai "tautan filter".
  Replika: klik pill menyaring grid kartu berdasarkan tag kategori/style yang tercatat.
- Kategori filter lain yang tercatat di Fase 0 (sidebar): 3D, 2D, Branding, Kinetic Type,
  Demo Reel, Motion, Stop Motion, Web Design, Product Animation.

### 7.4 "Latest showreels" — grid kartu video
- Judul section persis: "Latest showreels".
- Pola kartu (tercatat): kartu video berisi title + category + style tags.
- Judul kartu individual SELAIN "Art Graft Reel 2026" TIDAK TERCATAT; kategori dan
  style tag tiap kartu TIDAK TERCATAT satu per satu.
- Jumlah kolom grid, jumlah kartu per baris, dan jumlah total kartu yang tampil di
  homepage: TIDAK TERCATAT.
- Jumlah total arsip: 262 Signal Press Studio; 15 ditambahkan minggu ini (snapshot 22 Nov 2026).
- Tiap kartu menaut ke halaman Signal Press Studio individual dan ke situs eksternal kreator
  (PortfolioHub/ReelHost/VideoTube).

### 7.5 "Latest launch videos" — daftar
- Judul section persis: "Latest launch videos".
- Isi daftar (judul, jumlah item, pola kartu/baris): TIDAK TERCATAT — lihat section 12.
- Nav sidebar "Launch Videos" mengarah ke daftar ini / halaman terkait.

### 7.6 "Latest logo animations" — daftar
- Judul section persis: "Latest logo animations".
- Isi daftar (judul, jumlah item, pola kartu/baris): TIDAK TERCATAT — lihat section 12.
- Halaman terkait: /logo-animation/ ("Logo Animation").

### 7.7 Footer — "Site Index"
- Judul footer persis: "Site Index".
- Dikelompokkan berdasarkan: "Style", "Industry & Sound", "By Year".
- Nama tautan di dalam tiap kelompok: TIDAK TERCATAT.
- Baris copyright, tautan legal, kontak, sosial media: TIDAK TERCATAT.
- Teks lain di footer: TIDAK TERCATAT.

## 8. KOMPONEN & INTERAKSI
- Hero carousel: carousel yang diklik — prev/next round arrows + dash progress
  indicators + tablist (tercatat). BUKAN scroll-pinned. Slide berganti saat kontrol
  diklik; apakah carousel auto-play TIDAK TERCATAT.
- Filter pills: menyaring isi (lihat §7.3); detail perilaku multi-pilih/reset TIDAK
  TERCATAT.
- Pencarian ⌘K: ada (tercatat "⌘K search"). Tampilan UI pencarian (overlay/panel/
  halaman), placeholder, dan hasil pencarian TIDAK TERCATAT.
- Toggle gelap/terang: tombol bulan/matahari; situs default tema gelap (Fase 0).
  Tampilan tema terang seperti dideskripsikan research: white background, black text.
- Kartu Signal Press Studio: klik → halaman detail Signal Press Studio individual; tautan eksternal ke
  PortfolioHub/ReelHost/VideoTube kreator.
- Submit: pill hitam "Submit Signal Press Studio" → /about/#submit.
- Animasi/efek hover/scroll: observasi live 23 Nov 2026 — hover kartu tidak menunjukkan perubahan terlihat; scroll tanpa pinned/parallax; hero auto-advance sendiri (lihat §8A).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel — pergantian slide | klik | "Next Signal Press Studio" mengganti hero seketika di frame yang ditangkap, "Art Graft Reel 2026" (#1) → "Ricardo Lune Signal Press Studio 2025" (#3); dash progress indicators menunjukkan posisi slide | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Video hero/grid — pemutaran reel | auto | Hero dan thumbnail grid berupa still statis; setiap video grid bertuliskan "Unable to play media." dan "View the reel" — tidak ada video reel yang main di homepage di sesi ini (di browser ini; BUKAN berarti video tidak ada) | tidak tercatat | TIDAK terverifikasi di observasi |
| 3 | Toggle gelap/terang | klik | Tema berubah gelap ke terang dan sebaliknya lewat tombol bulan/matahari; situs default tema gelap menurut Fase 0 | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 4 | Filter pills — penyaringan grid | klik | Isi grid tersaring menurut kategori/style yang dipilih; detail multi-pilih/reset tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Auto-advance carousel hero | auto | Hero berpindah sendiri dari "Art Graft Reel 2026" (#1) ke "Brymer Signal Press Studio" (#2) antara rest 5 detik dan scroll pertama; interval tidak tercatat (lebih dari 5 detik) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Hover kartu Signal Press Studio | hover | Hover kartu "Austen Grey" tidak menunjukkan perubahan terlihat di frame yang ditangkap (tanpa zoom, overlay, atau ikon play) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Scroll — tanpa pinned/parallax | scroll | Scroll hanya menggerakkan halaman; tidak ada section pinned dan tidak ada parallax yang teramati; sidebar kiri tetap terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 8 | "View 12 more showreels" — tambah kartu | klik | Kartu-kartu baru ditambahkan seketika, dengan persegi abu placeholder sementara thumbnail-nya termuat (8 gambar pending di capture) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 9 | Load dan keadaan diam — tanpa preloader, tanpa gerakan kontinu | load | Tidak ada preloader yang terlihat; halaman sudah bisa dipakai saat tab dibuka; tidak ada yang bergerak dalam dua screenshot berjarak 5 detik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 10 | Halaman detail Signal Press Studio individual dan pemutaran videonya | klik | Isi dan perilaku halaman detail belum diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka satu halaman detail Signal Press Studio, catat pemutaran video dan gerakan di halaman itu |
| 11 | Section di bawah grid / footer | scroll | Section di bawah grid dan footer belum diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll sampai footer, catat gerakan dan isi section bawah |
| 12 | Easing/durasi transisi slide hero | klik/auto | Durasi dan easing transisi pergantian slide hero tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing transisi slide hero saat klik "Next Signal Press Studio" dan saat auto-advance |
- State komponen (kosong/loading/error/aktif/nonaktif): TIDAK TERCATAT.
- Pagination / "load more" / infinite scroll: TIDAK TERCATAT.
- Loader/preloader: TIDAK TERCATAT.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pembayaran di situs ini.
- Alur navigasi: sidebar → Discover (homepage) / Launch Videos / Logo Animations /
  About / Submit (/about/#submit); kartu Signal Press Studio → halaman detail → situs eksternal
  kreator (PortfolioHub/ReelHost/VideoTube).
- Alur Submit: menuju /about/#submit — isi form/section Submit TIDAK TERCATAT.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport tidak tercatat). Layout tablet dan mobile BELUM
  TERVERIFIKASI — jangan ditebak dari desktop. Apakah sidebar tetap fixed di mobile,
  apakah muncul hamburger, TIDAK TERCATAT.

## 11. YANG TIDAK ADA
- Tidak ada pricing — arsip discovery gratis ("No pricing — free discovery archive").
- Tidak ada harga, keranjang, checkout, langganan, akun/login, atau paywall.
- Tidak ada audio, peta, 3D, atau embed VideoTube/Photos/map embed di homepage.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada newsletter yang tercatat.
- Tidak ada form yang tercatat di homepage (selain tautan Submit ke /about/#submit,
  yang isinya tidak tercatat).

## 12. YANG BELUM PASTI
- KONFLIK — video tidak main di observasi live 23 Nov 2026: ini direktori motion-design, tetapi setiap video grid bertuliskan "Unable to play media." dan "View the reel" — tidak ada video reel yang main di homepage di sesi ini (browser cloud). Klaim lama "hero berupa carousel video/reel yang diputar" (baris §8A lama no. 2) TIDAK terverifikasi di observasi; dicatat sebagai video yang tidak main di browser ini, BUKAN sebagai "tidak ada video".
- KONFLIK CATATAN — tema default: research Lapa mendeskripsikan "white background,
  black text" dan CTA pill hitam di atas putih; Fase 0 mencatat "situs default tema
  gelap" dengan tombol tema bulan/matahari. Spesifikasi ini mengikuti Fase 0 untuk
  default (gelap) dan memakai deskripsi research untuk tampilan tema terang.
  Perlu dicek ulang di situs asli mana yang benar saat load pertama.
- KONFLIK CATATAN — posisi toggle tema: Fase 0 menulis "di bar atas"; research menulis
  toggle sebagai bagian dari sidebar. Perlu dicek ulang.
- Judul dan jumlah slide carousel hero selain "Art Graft Reel 2026": tidak tercatat.
  Apakah carousel auto-play: tidak tercatat.
- Isi visual/frame video hero dan thumbnail kartu: tidak tercatat (berhak cipta).
- Judul kartu Signal Press Studio individual selain "Art Graft Reel 2026", beserta category dan
  style tag tiap kartu: tidak tercatat. Jumlah kolom grid dan jumlah kartu yang tampil
  di homepage: tidak tercatat.
- Isi daftar "Latest launch videos" dan "Latest logo animations" (judul item, jumlah
  item, pola tampilan): tidak tercatat.
- Nama tautan di footer "Site Index" per kelompok (Style, Industry & Sound, By Year):
  tidak tercatat. Copyright, legal, kontak, sosial media di footer: tidak tercatat.
- Tampilan UI pencarian ⌘K (overlay/panel/halaman), placeholder, perilaku hasil:
  tidak tercatat.
- Isi halaman detail Signal Press Studio individual (judul section, deskripsi, metadata, posisi
  tautan PortfolioHub/ReelHost/VideoTube): tidak tercatat. URL halaman detail individual dan URL
  eksternal kreator: tidak tercatat satu per satu.
- Isi halaman All (/showreels/) selain label "All" dan filter: judul persis, urutan,
  dan jumlah kartu yang tampil tidak tercatat. Isi halaman Resources (/resources/),
  About (/about/), dan Submit (/about/#submit): tidak tercatat — halaman-halaman itu
  TIDAK dibangun di pass ini (hanya homepage + All + satu detail, sesuai Fase 0).
- URL persis tautan filter kategori sidebar (3D, 2D, Branding, Kinetic Type, Demo Reel,
  Motion, Stop Motion, Web Design, Product Animation): tidak semua terverifikasi.
- Berat font, ukuran relatif, jarak baris, alignment: tidak tercatat.
- Lebar maksimum, padding sisi, jarak antar-section: tidak tercatat.
- Loader/preloader: tidak tercatat (tidak ada catatan loader di kedua file sumber).
- Layout tablet/mobile: belum terverifikasi.
- Item nav yang aktif dan penanda aktifnya: tidak tercatat.
- Angka 262 Signal Press Studio dan 15 ditambahkan minggu ini adalah snapshot 22 Nov 2026;
  nilai live berubah mingguan ("Every week, we add fresh inspiration").
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto/video berhak cipta: semua video/thumbnail tidak bisa disalin mentah — replika
  memakai pengganti paling mirip (panel gelap/gradien/siluet sesuai deskripsi) dan
  mencatatnya sebagai perbedaan di laporan verifikasi.

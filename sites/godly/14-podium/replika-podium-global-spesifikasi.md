# SPESIFIKASI REPLIKA — Rule & Space Two
# URL: https://rulespacetwo.example
# JENIS SITUS: Company profile / creative studio (sports creative studio)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/gallery-research-2-2026-11-22.md
#   Section 3 "Rule & Space Two" (observasi live Fase 1, 22 Nov 2026) dan
#   ~/workspace/replika-website/gallery-fase-0-batch2-2026-11-22.md
#   Section 14 "Rule & Space Two" (Fase 0, 22 Nov 2026, 19:17–19:20 WIB).
# the gallery/Recent memublikasikan no hex dan no nama font — warna dan tipografi
# di bawah ini dideskripsikan hanya seperti yang terlihat.

---

## 1. IDENTITAS
- Nama situs: Rule & Space Two (Rule & Space Two Global)
- URL: https://rulespacetwo.example
- JENIS SITUS: Company profile / creative studio — studio kreatif olahraga (sports creative studio) yang menawarkan creative direction dan produksi untuk athleticism. Bukan toko, bukan blog, bukan SaaS, bukan dashboard.
- the gallery/Recent record (dari halaman detail Recent, dikutip): "A striking sports-focused agency site with kinetic project showcases, bold typography, and a stark black-and-white framework punctuated by colour photography." Kategori: Agency. Gaya: Typographic, Minimal, Large Type, Long Scrolling. Interaksi: Transitions, Scrolling Animation. Framework: React, a React framework. Hosting: a host. Styling: a utility CSS framework. Library: a tween library. Teknologi: fetch hints, a smooth-scroll library, a WebGL library, a bundler. Impressions 311.9K, Outbound 2.9K, 5mo ago (per halaman detail Recent).
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (disimpulkan dari navigasi dan tautan — Fase 0). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://rulespacetwo.example
- Navigasi atas homepage: tombol "WORK", "ABOUT", "CONTACT" (path tidak tampil di tampilan homepage — path tidak ditebak; lihat section 12).
- Homepage juga menautkan 8 case study (lihat §7.4): DEVIATE (Kova), 80 WINTERS (Auclair), MILIMANI (Salvern), NOT QUITE GONE (Le Pignon), WESTERN STATES (Salvern), LIFE EDITION (LE) (Cirro), SUMMER NIGHTS (Cirro), JULES DU MARAIS.
- Halaman yang direplikasi pada pass ini (sesuai Fase 0: "Replikasi dulu: homepage + halaman Work/case-study + About"):
  1. Homepage — index.html
  2. Halaman Work / daftar case study — work.html (daftar 8 case study yang sama seperti di homepage; halaman detail tiap case study tidak direplikasi — lihat section 12)
  3. Halaman About — about.html (isi halaman About tidak terekam dalam observasi — lihat section 12; halaman dibangun dengan header/footer yang sama dan penanda jujur, tanpa karangan isi)
- Hierarki: Homepage halaman primer; Work dan About halaman sekunder yang dicapai dari tombol nav atas. Halaman CONTACT tidak dibangun sebagai halaman terpisah — kontak ada di footer homepage ("WORK WITH US" / "LET'S BUILD YOUR VISION"); apakah CONTACT adalah halaman sendiri atau anchor tidak terverifikasi (lihat section 12).
- Sifat konten: teks/gambar STATIS, tapi video adalah karya inti studio jadi halaman case diperkirakan dipimpin video (Fase 0). Tidak ada video player yang terverifikasi tampil di homepage — yang teramati adalah "video stills" (collage) dan "still image" per baris work list. Bahasa: Inggris saja, tanpa pemilih bahasa. Tanpa toggle gelap/terang. Tanpa form yang teramati.

## 3. PALET WARNA (perkiraan visual)
- Latar hero: putih ~#FFFFFF (perkiraan)
- Latar section batu/manifesto: putih ~#FFFFFF (perkiraan) untuk manifesto; hitam ~#000000–#111111 (perkiraan) untuk section batu 3D
- Teks utama: hitam ~#000000 di latar putih; putih ~#FFFFFF di latar hitam
- Bentuk batu 3D: abu-abu ~#8A8A8A–#9A9A9A (perkiraan) — "grey, stone-like 3D form"
- Garis kontur topografi di manifesto: abu-abu muda samar ~#D9D9D9–#E5E5E5 (perkiraan) — "faint grey topographic contour lines"
- Foto: full-colour sports photography (green fields, red dirt, blue sky, skin tones) — warna foto adalah isi foto, bukan palet UI
- Logo/wordmark: hitam, distressed (tepi kasar)
- Loader: latar putih, dot hitam kecil
- Tidak ada warna aksen UI lain yang teramati — kerangka situs "stark black-and-white framework punctuated by colour photography" (kutipan Recent).

## 4. TIPOGRAFI
- Tiga pemakaian yang teramati (tidak ada nama font yang dipublikasikan — jangan karang nama font):
  1. Wordmark "Rule & Space Two": extra-bold, distressed/rough-edged (tepi kasar), huruf kapital semua.
  2. Display: sangat berat (very heavy), condensed, hitam, all-caps sans-serif — dipakai untuk manifesto dan judul work-list. Beratnya: extra-bold/very heavy (teramati) — JANGAN dibuat medium, JANGAN dibuat regular.
  3. Label/nav: kecil, plain, uppercase sans-serif — dipakai untuk nav ("WORK", "ABOUT", "CONTACT") dan label-label kecil.
- Teks hero bawah-kiri ("WE OFFER CREATIVE DIRECTION / & PRODUCTION FOR ATHLETICISM.") memakai bold condensed type (teramati).
- Alignment: hero bawah-kiri rata kiri, "SCROLL DOWN" kanan-bawah; manifesto rata kiri (teks besar memenuhi lebar); work list rata kiri.
- Radius sudut: tidak ada sudut membulat yang teramati pada elemen UI (bentuk blob/batu adalah bentuk organik gambar/3D, bukan radius kartu).
- Bayangan: tidak ada bayangan kartu yang teramati.

## 5. LAYOUT UMUM
- Satu halaman panjang (long scrolling) dengan pergantian latar putih → hitam → putih.
- Header: satu baris di atas hero putih — wordmark "Rule & Space Two" kiri-atas; tombol "WORK", "ABOUT", "CONTACT" kanan-atas. Perilaku header saat scroll tidak terverifikasi (apakah fixed/menyusut/hilang — lihat section 12).
- Hero: bentuk blob/batu organik besar di tengah, dengan fragmen foto warna di dalamnya; teks bawah-kiri dan "SCROLL DOWN" bawah-kanan.
- Section hitam: bentuk batu 3D abu-abu dengan "Rule & Space Two" terukir di dalamnya, dikelilingi collage video stills.
- Work list: daftar baris (rows), tiap baris judul besar + tahun + klien, masing-masing dengan satu still image.
- Manifesto: latar putih dengan garis kontur topografi abu-abu samar di belakang teks raksasa.
- "BEHIND THE SCENES": strip foto horizontal.
- Daftar SERVICES / CLIENTS / ATHLETES: daftar teks (lihat §7.8–7.10).
- Footer: teks besar + baris bawah (lihat §7.11).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai observasi):
1. Loader (setiap kali halaman dimuat — lihat §7.1)
2. Header — "Rule & Space Two" + "WORK" / "ABOUT" / "CONTACT"
3. Hero (putih) — blob/batu dengan fragmen foto; "WE OFFER CREATIVE DIRECTION / & PRODUCTION FOR ATHLETICISM." (kiri-bawah); "SCROLL DOWN" (kanan-bawah)
4. Section hitam — bentuk batu 3D abu-abu dengan "Rule & Space Two" terukir + collage video stills + "Rule & Space Two GLOBAL 2025"
5. Work list — 8 baris (lihat §7.4)
6. "AVAILABLE WORLDWIDE"
7. Manifesto (putih, garis kontur topografi) — "WE HELP SPORTS BRANDS TELL STORIES…"
8. "BEHIND THE SCENES" — strip foto horizontal
9. "WE'VE WORKED WITH SPORTS BRANDS AND ATHLETES WORLDWIDE." + "SERVICES" + "CLIENTS" + "ATHLETES WE'VE WORKED WITH"
10. Footer — "NOT THE FINISH LINE." / "LET'S BUILD YOUR VISION" / "WORK WITH US" / "IT'S STEP ONE." / "©Rule & Space Two 2026" / "COPIED" / "WEBSITE BY SANTA RIVA"

Halaman Work (work.html): header (sama) + daftar 8 case study (judul + tahun + klien + still) + footer (sama).
Halaman About (about.html): header (sama) + isi tidak terekam (penanda jujur, lihat §7.12) + footer (sama).

## 7. PER SECTION
### 7.1 Loader
- Latar: putih, satu layar penuh.
- Tengah: SATU dot hitam kecil (small black dot in centre of white page).
- Di bawah dot: teks "LOADING" dan angka persentase di bawahnya ("LOADING" and a percentage underneath).
- Persentase teramati naik: 14% → 90% → 97% (observasi Fase 1). Fase 0 mencatat angka lain pada pass berbeda: 8%, lalu 79% — dan visual masih loader setelah ~1 menit, walau struktur halaman sudah ada di DOM.
- YANG PALING PENTING — loader TIDAK PERNAH terlihat mencapai 100% dalam sesi observasi ini: "loading counter stopped at 97% in this session and was never seen reaching 100% or dismissing itself by counting — the hero only became usable after scrolling." JANGAN klaim loader mencapai 100%. JANGAN membangun loader yang menghitung sampai 100% lalu hilang sendiri seolah itu yang teramati.
- TIDAK ADA elemen loader lain yang teramati: tidak ada progress bar, spinner, logo, atau teks lain di layar loader.

### 7.2 Header (satu baris, atas hero putih)
- Kiri-atas: wordmark "Rule & Space Two" — extra-bold, distressed/rough-edged, hitam.
- Kanan-atas: tiga tombol, berurutan: "WORK" / "ABOUT" / "CONTACT" — kecil, plain, uppercase sans-serif.
- Tidak ada elemen header lain yang teramati: tidak ada logo gambar terpisah, tidak ada CTA, tidak ada pencarian, tidak ada pengalih bahasa, tidak ada hamburger, tidak ada keranjang.
- Perilaku saat scroll: tidak terverifikasi (lihat section 12).

### 7.3 Hero (putih)
- Tengah: bentuk organik besar seperti blob/batu (large, organic blob/stone shape) dengan fragmen-fragmen foto warna di dalamnya (fragments of colour photographs inside it), termasuk sebuah kaus "SALVERN" dan sebuah lapangan (field).
- Kiri-bawah, bold condensed type, dua baris persis: "WE OFFER CREATIVE DIRECTION" / "& PRODUCTION FOR ATHLETICISM."
- Kanan-bawah: "SCROLL DOWN"
- Tombol: TIDAK ADA tombol CTA di hero — hanya tombol nav "WORK" / "ABOUT" / "CONTACT" di header.
- Apakah blob/batu bisa di-drag atau reaktif terhadap pointer: TIDAK DIUJI — jangan dibangun sebagai widget draggable (lihat section 12).

### 7.4 Section hitam — batu 3D + "Rule & Space Two GLOBAL 2025"
- Latar: hitam.
- Tengah: bentuk 3D abu-abu seperti batu (grey, stone-like 3D form) dengan kata "Rule & Space Two" terukir di dalamnya ("Rule & Space Two" carved into it).
- Di sekeliling batu: collage video stills (a collage of video stills).
- Teks di section ini: "Rule & Space Two GLOBAL 2025"
- Animasi teramati: saat scroll, batu 3D berubah sudut/posisi (on scrolling, the 3D stone changed angle/position) dan section hitam beserta collage foto terungkap (revealed). Model interaksinya SCROLL-DRIVEN — bukan carousel yang diklik, bukan draggable.

### 7.5 Work list (daftar karya)
- Pola tiap baris: SATU judul besar + tahun + klien, masing-masing dengan satu still image. Judul memakai very heavy condensed all-caps sans.
- Isi baris, persis, dalam urutan ini:
  1. "DEVIATE" — "2025" — "KOVA"
  2. "80 WINTERS" — "2025" — "AUBRIEL"
  3. "MILIMANI" — "2025" — "SALVERN"
  4. "NOT QUITE GONE" — "2026" — "LE PIGNON CYCLING CLUB"
  5. "WESTERN STATES" — "2025" — "SALVERN"
  6. "LIFE EDITION (LE)" — "2025" — "CIRRO"
  7. "SUMMER NIGHTS" — "2025" — "CIRRO"
  8. "JULES DU MARAIS" — "2026" — "JULES DU MARAIS"
- Bentuk gabungan tiap baris seperti yang tercatat: "DEVIATE 2025 KOVA", "80 WINTERS 2025 AUBRIEL", "MILIMANI 2025 SALVERN", "NOT QUITE GONE 2026 LE PIGNON CYCLING CLUB", "WESTERN STATES 2025 SALVERN", "LIFE EDITION (LE) 2025 CIRRO", "SUMMER NIGHTS 2025 CIRRO", "JULES DU MARAIS 2026 JULES DU MARAIS".
- Apakah tiap baris bisa diklik / ke mana tautannya: tidak terverifikasi (tombol WORK/ABOUT/CONTACT tidak diklik; tautan tiap baris tidak diuji) — lihat section 12. Di replika, baris di homepage tampil sebagai teks + still (bukan tautan karangan ke halaman detail); halaman Work menampilkan daftar yang sama.

### 7.6 "AVAILABLE WORLDWIDE"
- Satu baris teks, persis: "AVAILABLE WORLDWIDE"
- Posisi: setelah work list, sebelum manifesto.
- Tidak ada teks, angka, atau elemen lain yang tercatat menyertai baris ini.

### 7.7 Manifesto (putih, garis kontur topografi)
- Latar: putih, dengan garis kontur topografi abu-abu samar di belakang (faint grey topographic contour lines behind).
- Teks, persis, dalam huge black condensed type: "WE HELP SPORTS BRANDS TELL STORIES THROUGH FIELDWORK, NARRATIVE, AND CREATIVE RESEARCH, WITH DEEP PRODUCTION EXPERTISE."
- Tidak ada judul kecil, tombol, atau teks lain yang tercatat di section ini.

### 7.8 "BEHIND THE SCENES" — strip foto horizontal
- Judul, persis: "BEHIND THE SCENES"
- Isi: strip foto horizontal (horizontal photo strip): kru kamera di depan dinding grafiti (camera crew against a graffiti wall), sebuah monitor yang menampilkan pepohonan (a monitor showing trees), seorang pelari di gua berlumut (a runner in a mossy cave), tanah merah dan sebuah kamera (red dirt and a camera).
- Tidak ada caption, tombol, atau teks lain yang tercatat di section ini.

### 7.9 "WE'VE WORKED WITH SPORTS BRANDS AND ATHLETES WORLDWIDE." + SERVICES
- Baris pengantar, persis: "WE'VE WORKED WITH SPORTS BRANDS AND ATHLETES WORLDWIDE."
- Judul daftar layanan, persis: "SERVICES"
- Isi layanan, persis, dalam urutan ini:
  1. "CREATIVE DIRECTION"
  2. "VIDEO PRODUCTION"
  3. "POST-PRODUCTION"
  4. "PHOTOGRAPHY"
  5. "VFX"
- Tidak ada deskripsi, harga, atau teks lain yang tercatat menyertai tiap layanan.

### 7.10 CLIENTS + ATHLETES
- Judul daftar klien, persis: "CLIENTS"
- Isi klien, persis, dalam urutan ini: "SALVERN", "ONWARD RUNNING", "KOVA", "VEXA", "THE SOUTH RIDGE", "SAVONY", "GARVIN", "CIRRO", "SHOKA", "AUBRIEL", "ALTIMA SPORTS", "LE PIGNON".
- Judul daftar atlet, persis: "ATHLETES WE'VE WORKED WITH"
- Isi atlet, persis, dalam urutan ini: "MATHIS BLANCQUART, CONNOR MARTS, HELENA OBARA, TOM EVERSLEY, JULES DU MARAIS, RENAN GRACIEL, MARIANE HOLLAND" — tercatat sebagai satu daftar dengan pemisah koma.
- Tidak ada logo klien, foto atlet, deskripsi, atau teks lain yang tercatat di section ini.

### 7.11 Footer
- Teks besar, persis, dalam urutan ini:
  - "NOT THE FINISH LINE."
  - "LET'S BUILD YOUR VISION" — dengan tautan "WORK WITH US" (a "WORK WITH US" link)
  - "IT'S STEP ONE."
- Baris bawah footer, persis:
  - "©Rule & Space Two 2026" (tanpa spasi setelah ©, seperti tercatat)
  - Tombol "COPIED" (email copy button — tombol salin email; alamat emailnya sendiri TIDAK tercatat dalam observasi — lihat section 12)
  - "WEBSITE BY SANTA RIVA"
- Tidak ada alamat, nomor telepon, tautan sosial media, newsletter, atau teks footer lain yang tercatat.

### 7.12 Halaman Work (work.html) dan About (about.html)
- Work: daftar 8 case study yang sama seperti §7.5 (judul + tahun + klien + satu still per baris). Halaman detail tiap case study (judul, deskripsi, video) TIDAK terekam — halaman detail tidak dibangun; jangan mengarang deskripsi case study.
- About: isi halaman About TIDAK terekam dalam observasi (tombol ABOUT tidak diklik). Halaman About dibangun hanya dengan header dan footer yang sama seperti homepage, judul halaman "ABOUT", dan penanda "[About page content not captured verbatim in the 22 Nov 2026 observation — see spec section 12]" — penanda ini adalah penanda replika, bukan teks situs asli, dan dicatat sebagai perbedaan di laporan verifikasi. JANGAN mengarang teks About (sejarah studio, tim, lokasi, dsb.).

## 8. KOMPONEN & INTERAKSI
- Loading counter: angka persen naik saat halaman dimuat (teramati 14% → 90% → 97% di Fase 1; 8% → 79% di Fase 0); TIDAK PERNAH terlihat mencapai 100% atau hilang sendiri dengan menghitung — hero baru bisa dipakai setelah scroll. Model ini harus direproduksi dengan jujur (lihat §7.1), bukan "diperbaiki" menjadi loader yang selesai di 100%.
- Blob/batu hero: bentuk organik dengan fragmen foto di dalam; apakah draggable atau pointer-reactive TIDAK DIUJI — replika membangunnya sebagai bentuk statis yang berubah sudut/posisi mengikuti scroll (seperti batu 3D di §7.4), BUKAN sebagai widget draggable yang dikarang.
- Batu 3D: SCROLL-DRIVEN — berubah sudut/posisi saat scroll; section hitam dan collage terungkap saat scroll. Bukan carousel, bukan slider yang diklik.
- Work list: baris dengan still image; perilaku klik tiap baris tidak terverifikasi — replika tidak mengarang tautan detail case study dari baris homepage.
- "COPIED" button: tombol salin email (email copy); alamat emailnya tidak tercatat, jadi di replika tombol ini tidak menyalin alamat apa pun yang dikarang (lihat laporan verifikasi).
- Animasi lain: "Transitions, Scrolling Animation" (per Recent); yang teramati spesifik hanyalah loader yang menghitung naik dan batu yang berubah saat scroll. Tidak ada accordion, tab, filter/sort/search, pagination, "load more", atau infinite scroll yang teramati.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loading counter — klaim lama "tidak pernah 100%" | load | Klaim lama: naik 14% → 90% → 97% (Fase 1) / 8% → 79% (Fase 0), tidak pernah mencapai 100% atau hilang sendiri. Observasi live 23 Nov 2026: preloader putih, dot hitam kecil di tengah, persentase di pojok kanan atas (bukan di bawah "LOADING" seperti catatan lama), menghitung 0% → 52% → 75% → 87% → 94% → 97% → 100%, hero terlihat ~01:28; DOM penuh sudah ada saat overlay masih menghitung, jadi tunggu tampaknya didorong aset | ~56 detik (0% → 100%) | TIDAK terverifikasi di observasi (sumber: observasi live batch 20, 23 Nov 2026 — klaim "tidak pernah 100%" dibantah; loader memang mencapai 100%) |
| 2 | Blob hero bermorfosis | kontinu | Hero blob organik raksasa berisi kolase foto/video (pelari, batu, lapangan, pria botak) dengan droplet hitam blur di sekelilingnya; membandingkan screenshot berjarak 5 detik, outline blob dan droplet abu di kanan atas berubah bentuk/posisi — blob bermorfosis lambat dan terus-menerus | tidak tercatat | Terverifikasi (sumber: observasi live batch 20, 23 Nov 2026) |
| 3 | Hero pinned — kolase pecah saat scroll | scroll | Hero pinned dan terikat scroll: scroll memecah kolase menjadi gambar-gambar melayang terpisah yang meregang/terdistorsi (pita motion-blur horizontal) dan latar menjadi hitam; langkah scroll lambat — dua aksi scroll kena deadline tool, konsisten dengan sekuens WebGL berat yang digerakkan scroll | tidak tercatat | Terverifikasi (sumber: observasi live batch 20, 23 Nov 2026) |
| 4 | Batu 3D scroll-driven (section hitam) | scroll | Batu 3D abu-abu berubah sudut/posisi saat scroll; section hitam dan collage foto terungkap saat scroll; tidak diamati ulang di batch 20 (daftar work dicapai lewat nav, bukan scroll menembus sekuens hero) | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Hover tile work (grid view) | hover | Hover tile work di tampilan grid tidak menunjukkan perubahan yang jelas terlihat di still | tidak tercatat | Terverifikasi (sumber: observasi live batch 20, 23 Nov 2026) |
| 6 | Hover baris work (list view) | hover | Di tampilan list, hover baris (dites: MILIMANI) membuat baris itu putih terang, baris lain meredup ke abu gelap, dan menampilkan gambar preview blur lembut (blur radial oranye) di tengah di belakang baris | tidak tercatat | Terverifikasi (sumber: observasi live batch 20, 23 Nov 2026) |
| 7 | Toggle LIST VIEW / GRID VIEW | klik | Pill "LIST VIEW" / "GRID VIEW" dekat tengah bawah; klik "Open list view" mengganti grid seketika ke daftar teks bersih (baris: judul / klien / tahun / nomor, contoh "DEVIATE / KOVA / 2025 / 001"); toggle lalu berbunyi "GRID VIEW" | tidak tercatat | Terverifikasi (sumber: observasi live batch 20, 23 Nov 2026) |
| 8 | Nav "work" melompat ke grid work | klik | Klik "work" di nav melompat ke grid work; daftar work dicapai lewat nav, bukan dengan scroll menembus sekuens hero | tidak tercatat | Terverifikasi (sumber: observasi live batch 20, 23 Nov 2026) |
| 9 | Kolase hero — pemutaran video | kontinu | Apakah kolase foto/video di dalam blob itu sendiri memutar video tidak terkonfirmasi dari still | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah kolase hero memutar video (bukan hanya foto statis) |
| 10 | Klik baris work — halaman proyek | klik | Tidak ada halaman proyek yang dibuka di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik baris work, catat URL tujuan dan isi halaman detail |
| 11 | Tombol "COPIED" (salin email) | klik | Tombol salin email; alamat emailnya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apa yang disalin saat tombol diklik |
| 12 | Blob hero organik (draggable / pointer-reactive?) | mouse | Bentuk blob/batu organik di tengah hero berisi fragmen foto; apakah draggable atau pointer-reactive tidak diuji (morfosis kontinu terverifikasi di baris 2) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah blob merespons pointer/drag |
| 13 | Animasi lain (a tween library/a smooth-scroll library/a WebGL library) | scroll | Stack mencatat a tween library, a smooth-scroll library, a WebGL library dan Recent mencatat "Transitions, Scrolling Animation"; yang teramati spesifik hanya loader, blob bermorfosis, dan sekuens scroll hero/batu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: animasi lain di luar loader, blob, dan batu |
- State komponen: loading state teramati (loader). Empty/no-data, error, disabled, hover, dan active/selected state tidak terverifikasi secara sistematis.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur yang teramati adalah navigasi: tombol "WORK" / "ABOUT" / "CONTACT" di header dan tautan "WORK WITH US" di footer — tetapi tujuan klik ketiganya TIDAK terverifikasi (tombol tidak diklik saat observasi), jadi alur pastinya masuk section 12.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat secara eksplisit dalam berkas riset Rule & Space Two (tidak ada angka viewport seperti pada situs lain). Layout desktop teramati; layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (teks mengecil, daftar menumpuk) dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero selain tombol nav header; tidak ada harga, keranjang, atau checkout.
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, komentar, atau widget chat yang teramati.
- Tidak ada pagination, "load more", infinite scroll, filter/sort/search yang teramati.
- Tidak ada pengalih bahasa dan tidak ada toggle gelap/terang yang teramati.
- Tidak ada alamat, nomor telepon, atau tautan sosial media yang tercatat di footer.
- Tidak ada video player yang terverifikasi tampil di homepage (hanya "video stills" / "still image" yang teramati).

## 12. YANG BELUM PASTI
- REVISI 23 Nov 2026 (observasi live batch 20): klaim lama loader 'tidak pernah mencapai 100%' DIBANTAH — loader menghitung 0% → 52% → 75% → 87% → 94% → 97% → 100% selama ~56 detik dan hero terlihat; persentase juga di pojok kanan atas, bukan di bawah "LOADING" seperti catatan lama (§7.1/§8 masih memuat klaim lama dan perlu diselaraskan saat build diperbaiki). Daftar work di batch 20 dicapai lewat nav, bukan scroll menembus sekuens hero, jadi section setelah hero tidak terverifikasi lewat scroll di sesi itu.
- Loader: tidak pernah terlihat mencapai 100% atau hilang sendiri dengan menghitung (berhenti di 97% di Fase 1; masih loader setelah ~1 menit di Fase 0 dengan angka 8% → 79%). Bagaimana tepatnya loader akhirnya hilang di situs asli — tidak terverifikasi. Replika: counter naik ke 97% lalu berhenti; overlay hilang saat pengguna scroll (sesuai "hero only became usable after scrolling").
- Path URL tombol "WORK" / "ABOUT" / "CONTACT": tidak tampil di tampilan homepage — tidak ditebak. Replika memakai work.html / about.html / anchor footer (#contact) sebagai struktur yang diminta Fase 0; ini dicatat sebagai perbedaan di laporan verifikasi.
- Apakah blob/batu hero bisa di-drag atau reaktif terhadap pointer: tidak diuji.
- Perilaku header saat scroll (fixed/menyusut/hilang): tidak terverifikasi.
- Tujuan klik tiap baris work list dan apakah tiap baris menaut ke halaman detail case study: tidak terverifikasi. Halaman detail case study tidak dibangun.
- Isi halaman About: tidak terekam (tombol ABOUT tidak diklik). Halaman About di replika hanya berisi penanda jujur.
- Isi halaman CONTACT (apakah halaman sendiri atau anchor): tidak terverifikasi.
- Alamat email di balik tombol "COPIED": tidak tercatat — jangan dikarang. Di replika tombol "COPIED" tidak menyalin alamat apa pun.
- Foto/video asli berhak cipta: semua foto (fragmen foto di blob, video stills di collage, still tiap baris work, strip BEHIND THE SCENES) tidak bisa disalin mentah — replika memakai stand-in blok warna/gradien yang paling mirip dengan deskripsi dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Video: halaman case diperkirakan dipimpin video (Fase 0), tapi tidak ada video yang teramati/diputar saat observasi — replika TIDAK mengarang pemutaran video; halaman case-study adalah stand-in foto/teks dan dicatat sebagai batasan.
- Layout tablet/mobile: belum terverifikasi.
- Hex dan nama font: tidak dipublikasikan oleh Recent/the gallery — semua hex di spesifikasi ini adalah perkiraan visual; nama font tidak dikarang.

# Spesifikasi Replika 1:1 — Lina Bergstrom Co — https://linabergstromco.example

Gabungan No. 1107 (DPS batch 182, SiteInspire; 200-Tambahan-2 #107). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh + hover 2x (lukisan di grid, "Filter") + halaman kedua (artwork page stake-holder-packed) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Lina Bergstrom Co
- URL: https://linabergstromco.example
- Jenis: situs portofolio seniman / galeri lukisan (grid karya + halaman artwork).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Header: "Filter" di kiri atas, "Lina Bergstrom Co" di kanan atas; keduanya tetap di atas saat halaman di-scroll.
- Homepage: grid lukisan; teks body/caption tampil sebagai blok abu-abu blur di SEMUA screenshot homepage dan tidak terbaca, kecuali satu caption saat hover (lihat §7).
- Halaman kedua: artwork page stake-holder-packed (internal, dibangun sebagai view kedua).
- Urutan halaman: header tetap — grid lukisan — (klik artwork) halaman artwork.

## 3. Warna

- Latar halaman putih.
- "Lina Bergstrom Co" dan "Filter" berwarna biru.
- Caption berwarna hitam, sebagian miring (italic).
- Lukisan berwarna lembut (muted colour): kertas pucat, biru gelap, aksen pink.
- Teks body/caption yang tidak terbaca tampil sebagai blok abu-abu blur.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- "Lina Bergstrom Co" besar, huruf kapital sans-serif dengan kesan huruf kecil (lower-case feel).
- "Filter" kecil, sans-serif.
- Caption kecil, sebagian miring.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- "Lina Bergstrom Co" (kanan atas) dan "Filter" (kiri atas) tetap di tempatnya saat halaman di-scroll.
- Grid lukisan memenuhi halaman di bawah header.
- Caption muncul di bawah lukisan yang di-hover, lalu hilang saat kursor menjauh.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header tetap: "Filter" (kiri atas) / "Lina Bergstrom Co" (kanan atas).
- Grid lukisan (warna lembut: kertas pucat, biru gelap, aksen pink).
- Blok abu-abu blur sebagai pengganti teks body/caption yang tidak terbaca.
- Caption hover: "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" (satu-satunya caption yang legibel).
- Halaman artwork stake-holder-packed: karya terlihat + caption yang sama (kiri bawah).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot. Teks body/caption yang tampil sebagai blok abu-abu blur di SEMUA screenshot homepage TIDAK dikutip dan TIDAK dikarang — hanya teks yang benar-benar legibel yang dicatat di sini:

- Header: "Lina Bergstrom Co" / "Filter"
- Caption hover (i20) dan halaman artwork (i22–i24): "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm"
- Semua teks body/caption lain di homepage: tampil hanya sebagai blok abu-abu blur dan tidak terbaca (tidak dikutip).
- Layar awal load 1 (i12–i13): layar putih kosong; tidak ada teks.

## 8. Animasi

- Layar putih kosong berubah menjadi halaman yang terlukis saat load (BELUM, r1 — loading/preloader).
- Caption lukisan muncul di bawah lukisan saat hover (BELUM, r2 — caption tampil utuh dalam satu frame, tanpa frame antara/fade yang tertangkap, sehingga tidak bisa dibedakan dari instant swap; caption hilang lagi saat kursor menjauh).
- Hover "Filter": tidak ada perubahan; tidak ada menu yang terbuka (BELUM, r3 — no change).
- "Lina Bergstrom Co" dan "Filter" tetap di atas saat scroll (BELUM, r4 — sticky).
- Klik artwork: lightbox/halaman artwork tampil kosong putih dulu sebelum gambar muncul (BELUM, r5 — loading).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Seluruh halaman | Layar putih kosong berubah menjadi halaman yang terlukis | BELUM | tidak tercatat | i12/i13 (kosong) → i14/i15 (isi) dalam load 1; loading/preloader |
| 2 | Hover | Lukisan di grid | Caption muncul di bawah lukisan | BELUM | tidak tercatat | i19 (tanpa caption) → i20 (caption "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" tampil) dalam load 2; caption tampil utuh dalam satu frame tanpa frame antara/fade yang tertangkap, sehingga tidak bisa dibedakan dari instant swap; hilang lagi saat kursor menjauh (i21) |
| 3 | Hover | "Filter" | Tidak ada perubahan; tidak ada menu yang terbuka | BELUM | tidak tercatat | i20 → i21: tidak ada menu atau panel yang muncul |
| 4 | Scroll | Heading "Lina Bergstrom Co" dan "Filter" | Keduanya tetap di atas saat halaman di-scroll | BELUM | tidak tercatat | i17, i18, i19: heading dan "Filter" tetap di tempatnya; sticky |
| 5 | Klik | Lightbox/halaman artwork | Gambar muncul setelah keadaan putih kosong | BELUM | tidak tercatat | i22 (kosong, hanya caption) → i23 (gambar terlihat); loading |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Artwork page — https://linabergstromco.example (internal).
- Caption: "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" (kiri bawah).
- Karya terlihat setelah lightbox putih kosong sesaat (i22 → i23).
- Reload akhir (i24): caption yang sama; karya terlihat.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (dibuka lewat klik lukisan di grid homepage; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Teks body/caption tampil sebagai blok abu-abu blur di SEMUA screenshot homepage — hanya "Lina Bergstrom Co", "Filter", dan SATU caption hover yang legibel ("Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm"). Teks blur TIDAK dikutip dan TIDAK dikarang di mana pun; di build, teks blur diwakili blok abu-abu kosong tanpa teks + §11 ini.
- Load pertama sempat putih kosong beberapa detik; pada satu titik tiga gambar dilaporkan gagal load (kemudian ter-decode). Dicatat di sini; build menampilkan halaman dalam keadaan settle + §11 ini (r1, BELUM).
- Klik artwork mula-mula menampilkan lightbox putih kosong sebelum gambar muncul (r5, BELUM) — build menampilkan view artwork dengan karya langsung terlihat sebagai state akhir, tanpa keadaan kosong + §11 ini.
- Caption hover (r2, BELUM): build menampilkan caption "Stake Holder (Packed), 2025, Oil and acrylic on paper, 760 x 550 mm" di bawah lukisan saat hover sebagai instant swap, tanpa fade + §11 ini. Hanya lukisan yang captionnya teramati yang menampilkan caption saat hover; lukisan lain tidak menampilkan caption (tidak dikarang) + §11 ini.
- Hover "Filter" (r3, BELUM): tidak ada menu yang terbuka — build tidak memberi efek hover apa pun pada "Filter" + §11 ini.
- Header sticky (r4, BELUM): build menampilkan "Lina Bergstrom Co" dan "Filter" tetap di atas saat scroll + §11 ini.
- Lukisan-lukisan di grid dibangun sebagai placeholder warna lembut (kertas pucat, biru gelap, aksen pink) karena karya individual tidak terbaca dari screenshot, kecuali karya yang captionnya teramati + §11 ini.
- Tidak ada stand-in berangka di build ini: semua animasi BELUM dan dibangun sebagai state akhir/statis, §8A tetap "tidak tercatat" di semua baris.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Layar putih kosong awal load (r1, BELUM): loading/preloader — build langsung menampilkan halaman settle, tanpa keadaan kosong.
- Animasi muncul caption hover (r2, BELUM): tampil utuh tanpa frame gerak — dibangun sebagai instant swap.
- Menu "Filter": tidak pernah terbuka saat hover — TIDAK dibangun.
- Lightbox putih kosong sebelum gambar muncul (r5, BELUM): loading — dibangun karya langsung terlihat sebagai state akhir.
- Teks body/caption yang tampil sebagai blok abu-abu blur — TIDAK dikutip dan TIDAK dikarang; dibangun sebagai blok abu-abu kosong tanpa teks.
- Judul/caption karya lain di luar satu caption hover yang teramati — tidak teramati, tidak dibangun.
- Tidak ada banner cookie/privacy di situs ini; tidak ada teks cookie/privacy yang terlihat di screenshot mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 30 Nov 2026 ~06:12 Makkah (cara inspeksi: curl homepage SEKALI dengan browser User-Agent Chrome 120 + unduh CSS situs + bedah python3). Homepage HTTP 200, `text/html; charset=utf-8`, 80.639 B (sesuai cross-check parent).

- CSS dibedah: `/static/dist/c/css_noscript.2daec6d6123e11d72ea7.css` — 200, 212.106 B (bundle besar, berisi juga CSS editor RichEditor/VideoLib generik — nilai dari pustaka generik itu tidak dipakai) dan `/static/dist/c/js_head.c68559a031d81f08e2c5.css` — 200, 1.896 B (tanpa transition/animation). JS utama `/static/dist/j/js_main.2dfef185e5f3225547c4.js` — 200, 14.002 B — ternyata hanya webpack runtime (pemeta chunk), bukan kode aplikasi; chunk aplikasi tidak dibedah.
- Font: `grotesk-web` / `grotesk-web-italic` (Grotesk). Warna: `.brand` dan link `#25408F` (biru), teks `#1e1e1e`. Breakpoint: 768 px, 769 px, 1440/1441 px, 2400 px. `.brand` `font-size: 1.9rem` (mobile) / `3.8rem` (desktop), `position: fixed`.

- CATATAN PEMETAAN §8A: §8A parent 0/5, semua BELUM. **Tidak ada fill.** Semua nilai di bawah ini terminal-only; bukan fill §8A, dan status parent tidak diubah:
  - r1 — Load, blank putih → halaman terlukis (BELUM): terminal-only. Mekanisme load-in ada di CSS: `.error-content, .brand, .ground-floor, .middle-floor, .top-floor { opacity: 0; transition: opacity 1s; }` → `opacity: 1` saat `.site-page.initialised` (easing default `ease`, tanpa cubic-bezier eksplisit), dengan `transition-delay: 500ms` (`.middle-floor .west-wing`) dan `transition-delay: 1000ms` (`.error-content, .brand`). Jadi halaman memudar masuk dalam 1 detik (brand tertunda 1 detik). Selain itu `h1–h6, p, li, figure.picture img { opacity: 0 }` → `opacity: 1` saat `html.font-loaded` (tanpa durasi sendiri di aturan itu — mengikuti transition gambar/teks masing-masing). Dicatat sebagai terminal-only karena status parent BELUM (loading/preloader); bukan fill.
  - r2 — Hover lukisan, caption muncul (BELUM): KANDIDAT — `transition: opacity 300ms` pada `.home-page .west-wing .featured figcaption` (`opacity: 0` → `.featured:hover figcaption { opacity: 1 }`). Keraguan: (a) aturan 300 ms itu hanya untuk `.featured` (lukisan unggulan di west-wing homepage); caption grid biasa — `.workslist .worksitem:not(.fullwidthitem) figcaption { opacity: 0 }` → `:hover { opacity: 1 }` — tidak punya `transition` sama sekali di CSS yang dibedah, jadi per CSS grid caption berubah instan (konsisten dengan penilaian parent "instant swap"); (b) laporan observasi tidak mencatat apakah lukisan yang di-hover di i20 adalah `.featured` atau item grid biasa, jadi tidak bisa dipastikan aturan 300 ms yang mana yang berlaku. Jangan dipetakan sebagai fill sebelum dipastikan itemnya.
  - r3 — Hover "Filter", tidak ada perubahan/menu (BELUM): terminal-only. `.ground-floor .west-wing .filters` = `position: sticky; top: 0` dengan `transition: filter 600ms, opacity 200ms; transition-timing-function: ease`; daftar menunya (`.filters nav ul`) `opacity: 0; transition: opacity 600ms` → `opacity: 1` hanya saat `body.navigate-west.state-open-filter` (state JS, bukan `:hover` semata). Jadi hover "Filter" saja memang tidak membuka apa-apa menurut CSS — konsisten dengan observasi. Nilai 600 ms itu milik pembukaan menu via state, bukan hover r3; terminal-only.
  - r4 — Scroll, "Lina Bergstrom Co" + "Filter" sticky (BELUM): terminal-only, tanpa nilai waktu. `.brand { position: fixed; }` dan `.ground-floor .west-wing .filters { position: sticky; top: 0; z-index: 100; }` — sticky/fixed murni, tidak ada durasi.
  - r5 — Klik artwork, lightbox kosong → gambar muncul (BELUM): terminal-only. Gambar memudar masuk: `picture img { opacity: 0; transition: opacity 600ms; }` dan `.top-floor-carousel img { opacity: 0; transition: opacity 1s; }`; caption lightbox `.top-floor-footer .caption span { opacity: 0; transition: opacity 400ms; }` → `.incoming { opacity: 1 }`. Nilai-nilai ini milik fade-in gambar/caption saat loading, bukan animasi klik; terminal-only.
  - Blur (catatan tambahan, terminal-only, tidak dipetakan): `filter: blur(10px)` dipakai pada `.restrict > *` saat `body.navigate-west.state-open-filter` dan pada `.east-wing` saat `body.navigate-west`, serta `blur(20px)` pada `.west-wing .restrict > *` saat `body.navigator-initialised.navigate-east`; transisinya `transition: filter 800ms, opacity 600ms; transition-timing-function: ease` (`.west-wing .restrict > *, .east-wing`). Ada juga `.frosty` dengan `backdrop-filter: blur(10px)`. Semua blur ini terikat state navigasi/filter, bukan state load/scroll biasa — jadi tidak menjelaskan teks body/caption yang tampil sebagai blok abu-abu blur di SEMUA screenshot homepage, dan tidak dipetakan ke baris §8A mana pun. `@keyframes loading-spinner` (rotate 360°, `900ms linear infinite`) dan spinner VideoLib (`1.1s`) adalah spinner pustaka generik untuk video/loading, tidak teramati di screenshot; terminal-only.

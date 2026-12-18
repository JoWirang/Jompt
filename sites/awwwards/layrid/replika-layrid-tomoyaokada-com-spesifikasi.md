# Spesifikasi Replika 1:1 — Pica Collective — https://picacollective.example

Gabungan No. 1007 (DPS batch 162, Awwwards 200-Tambahan-2 #7). Diobservasi live 29 Nov 2026 ~18:30 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka (Growth), final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 0/5.

## §1 Ringkasan

- Nama situs: Pica Collective
- URL: https://picacollective.example
- Jenis: situs peringatan (commemorative site) — arsip 100 karya pribadi yang diorganisasi ke dalam lima kategori: Creative, Exploration, Growth, Expression, dan Playfulness.
- Bahasa: Inggris + Jepang.
- Latar hitam, putih, dan hijau mint pucat; foto kategori full-screen yang berganti satu per satu saat scroll (pinned scroll); heading sangat besar.
- Heading dan deskripsi kategori Exploration TIDAK tertangkap — tidak dikarang, dicatat di §11.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Header: "Pica Collective" + tombol menu kanan atas.
- Hero: "WORK", "FROM", "(2020)", "TO", "(2025)", "100TH PROJECTS", "diverserangeofcreations".
- Overview: "Overview" + paragraf Inggris + paragraf Jepang.
- Kategori (scroll pinned, satu kategori per guliran): CREATIVE, Exploration (heading + deskripsi tidak tertangkap), GROWTH, EXPRESSION, PLAYFULNESS.
- Learning: kartu preview "MAKESOLO" dan "ClipFrame".
- Footer: TIDAK TERCAPAI dalam screenshot yang terbaca.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): latar hitam, putih, dan hijau mint pucat; foto tangga hijau di hero; foto bunga oranye hangat untuk Growth; foto interior gelap untuk Expression; foto pink untuk Playfulness.
- Tipografi (dalam kata-kata saja, tanpa nama font): huruf sangat besar tebal tegak untuk "100TH PROJECTS" dan nama kategori; huruf reguler kecil untuk teks isi; huruf Jepang kecil di bawah teks Inggris.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- "Pica Collective" di kiri atas; tombol menu di kanan atas.
- Hover tombol menu: tidak ada perubahan terlihat (§8A baris 5).
- Tautan menu: dilaporkan tertutup saat klik langsung dicoba — tujuan BELUM TERAMATI.

## §5 Hero

- "WORK", "FROM", "(2020)", "TO", "(2025)", "100TH PROJECTS", "diverserangeofcreations" — baris terakhir tampil di screenshot sebagai satu rangkaian huruf tanpa spasi.
- Foto tangga hijau di hero; foto tidak berubah antar screenshot 3 detik (§8A baris 1).

## §6 Section demi section

- Overview (§7).
- Kategori CREATIVE: "CREATIVE", "20 works with strong visual impact and free-spirited ideas.", "VIEW MORE →".
- Kategori Exploration: heading dan deskripsi TIDAK TERTANGKAP (tidak dikutip di laporan) — lihat §11.
- Kategori GROWTH: "GROWTH", "20 works that showcase the growth of production skills.", "VIEW MORE →", "制作スキルの成長を示す20作品", "成長".
- Kategori EXPRESSION: "EXPRESSION", "20 works that express emotions and ideas through visuals.", "VIEW MORE →".
- Kategori PLAYFULNESS: "PLAYFULNESS", "20 works that combine humor and playfulness.", "VIEW MORE →".
- Learning: kartu preview "MAKESOLO" ("A site that collects 50 personal projects", "Information", "© 2025") dan "ClipFrame" ("(VER.6)").
- Footer: TIDAK TERCAPAI dalam screenshot yang terbaca.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Pica Collective"
- Hero: "WORK" / "FROM" / "(2020)" / "TO" / "(2025)" / "100TH PROJECTS" / "diverserangeofcreations"
- Overview: "Overview"
- "This is a commemorative site celebrating the milestone of reaching 100 personal creations. On this site, the works I have made so far are organized into five categories: Creative, Exploration, Growth, Expression, and Playfulness. I hope you enjoy browsing through this archive of my past creations."
- Paragraf Jepang di bawah paragraf Inggris (huruf kecil abu): teksnya tidak dikutip di laporan — tidak dikarang.
- "CREATIVE" / "20 works with strong visual impact and free-spirited ideas." / "VIEW MORE →"
- "GROWTH" / "20 works that showcase the growth of production skills." / "VIEW MORE →" / "制作スキルの成長を示す20作品" / "成長"
- "EXPRESSION" / "20 works that express emotions and ideas through visuals." / "VIEW MORE →"
- "PLAYFULNESS" / "20 works that combine humor and playfulness." / "VIEW MORE →"
- Kartu preview: "MAKESOLO" / "A site that collects 50 personal projects" / "Information" / "© 2025" / "ClipFrame" / "(VER.6)"

Teks halaman kedua Growth ada di §9.

## §8 Animasi & Interaksi

- Foto hero: tidak ada perubahan antar screenshot 3 detik dalam satu load — §8A baris 1, BELUM.
- Load awal: screenshot pertama layar hitam, hero muncul setelah menunggu — §8A baris 2, BELUM (loading state).
- Transisi kategori: gambar dan heading berganti saat scroll, satu kategori per guliran — §8A baris 3, BELUM (scroll reveal / pinned scroll, tanpa gerak otonom).
- Hover tombol "VIEW MORE →" Growth: warna terbalik (latar hitam huruf putih menjadi latar putih huruf hitam), tanpa gerak — §8A baris 4, BELUM (instant swap).
- Hover tombol menu kanan atas: tidak ada perubahan terlihat — §8A baris 5, BELUM.
- Klik pertama pada "VIEW MORE" Growth tidak tampak bernavigasi; halaman Growth kemudian terbuka.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu berjalan, tanpa interaksi | Foto hero tangga hijau | Tidak ada perubahan antar screenshot 3 detik dalam satu load | BELUM | tidak tercatat | Foto statis |
| 2 | Page load | Seluruh halaman | Screenshot pertama layar hitam, hero muncul setelah menunggu | BELUM | tidak tercatat | Loading state, bukan slide, fade, video, atau blur-to-sharp yang terverifikasi |
| 3 | Scroll | Gambar dan heading kategori full-screen | Gambar dan heading berganti saat scroll, satu kategori per guliran | BELUM | tidak tercatat | Scroll reveal / pinned scroll, tanpa gerak otonom; terminal: transisi opacity .4s ease (terminal-only, tidak terikat ke baris ini) |
| 4 | Hover tombol "VIEW MORE →" Growth | Tombol itu | Warna terbalik, latar hitam huruf putih menjadi latar putih huruf hitam, tanpa gerak | BELUM | tidak tercatat | Instant swap warna |
| 5 | Hover tombol menu kanan atas | Tombol menu | Tidak ada perubahan terlihat di screenshot | BELUM | tidak tercatat | — |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## §9 Halaman Kedua

- Halaman kedua: Growth — https://picacollective.example — dibangun sebagai view terpisah dalam file yang sama.
- Teks yang terlihat di halaman kedua (verbatim dari screenshot):
  - "Growth"
  - "20 works that showcase the growth of production skills."
  - "制作スキルの成長を示す20作品"
  - "成長"
  - "ScrollDown"
  - "Category Showreel"
  - "LiquidEffect Video — WebGL — 2025"
  - "MouseTrail — WebGL — 2025"
  - "InfinityImage — JavaScript — 2025"
  - "MonochromeLiquid — WebGL — 2025"
  - "StableFluidsNoise — WebGL — 2025"
  - "HeartDot — JavaScript — 2025"
  - "PNoise DeformedMesh — WebGL — 2024"
  - "BlockShift — WebGL — 2024"
  - "ReflectionQueen — WebGL — 2024"

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Heading dan deskripsi kategori Exploration TIDAK TERTANGKAP saat observasi (tidak dikutip di laporan) — build menampilkan placeholder berlabel untuk kategori itu, tanpa mengarang teks apa pun.
- Paragraf Jepang di bawah paragraf Overview tidak dikutip di laporan — tidak dibangun, tidak dikarang.
- Scroll pinned per kategori (satu kategori per guliran, footer tidak tercapai) dibangun sebagai section bertumpuk satu per layar; perilaku pinned yang lambat tidak direplika sebagai animasi (§8A baris 3 BELUM).
- Hover "VIEW MORE →" dibangun sebagai pembalikan warna seketika saat hover, tanpa transition — sesuai §8A baris 4 (BELUM, instant swap). Nilai terminal transition opacity .4s ease tidak direplika sebagai animasi karena tidak ada perubahan opacity yang teramati.
- Tombol "VIEW MORE →" kategori selain Growth dibangun tanpa aksi (data-dead) — halaman kedua kategori lain TIDAK DIBUKA saat observasi; hanya Growth yang dibangun sebagai view terpisah.
- Tombol menu dibangun tanpa aksi — tautan menu dilaporkan tertutup saat klik langsung dicoba.
- Kartu preview Learning ("MAKESOLO", "ClipFrame") dibangun sebagai kartu berlabel; urutan pastinya di halaman tidak tercatat di laporan selain muncul saat transisi Learning.
- Footer tidak tercapai dalam screenshot yang terbaca — tidak dibangun, tidak dikarang.
- Tidak ada stand-in berdurasi di build; semua durasi §8A "tidak tercatat".
- Kontradiksi: tidak ada kontradiksi antara observasi browser dan inspeksi terminal yang memengaruhi draft. Cek silang curl parent: homepage HTTP 200, 38.072 B, 9x — situs terkonfirmasi hidup. Load 1, 2, dan final reload identik; tidak ada anomali di homepage.

## §12 Cookie & Data

- Tidak ada teks cookie/privasi terlihat di situs ini.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~18:40 Makkah (metode terminal: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 38.072 byte.

- CSS: `_nuxt/entry.DO7avDX8.css` 7.173 karakter. Inline `<style>` 9 blok; `@import "stylesheet font web eksternal"`.
- Font: grotesk book + grotesk medium (@font-face woff lokal, 2x tiap-tiap); sans Jepang, sans-serif (impor font web).
- Warna token: `:root{--color-black:#111; --color-white:#dcdcdc; --border-color:#3f3f3f; --background-color:#080808}`; hex lain #000 (3x), #1b1b1b, #333, #dcdcdc.
- Durasi/easing/keyframes terukur: SATU-SATUNYA durasi di CSS — `transition:opacity .4s ease` (3x, termasuk `transition:all .4s ease` pada elemen garis/heading). TIDAK ADA @keyframes. Easing: ease (3x).
- Layout: grid via variabel `:root{--app-grid-col:12; --app-grid-row:4; --app-grid-col-gap:20px; --app-grid-row-gap:20px}` (gap 10px pada breakpoint kecil); `--app-grid-padding:30px`; `--app-font-xxl:36px, xl:16px, l:14px, m:12px, s:10px`; breakpoint max-width 767px (6x) / min-width 768px (1x); border-radius 0; H1 "100TH PROJECTS" (huruf terpisah per span); font-size 20px/18px/15px + 80%/75%.
- Video (terminal-only): `<video autoplay muted playsinline loop src="/video/reel-min.mp4">` di section learning — durasi file TIDAK diukur (video tidak di-download, sesuai metode).
- JS: `_nuxt/QtSVjdwE.js` 311.267 byte (di-download 1x); isinya framework Vue/Nuxt, tidak ada durasi animasi literal yang dipetik selain transisi Vue generik.
- CATATAN PEMETAAN §8A:
  - TIDAK ADA baris Terverifikasi — dokumentasi saja, tanpa label fill. Semua baris §8A BELUM; nilai terminal di atas (transisi opacity .4s ease) dicatat sebagai terminal-only.
- Fill TERPETAKAN: tidak ada (semua baris tetap BELUM, durasi "tidak tercatat").

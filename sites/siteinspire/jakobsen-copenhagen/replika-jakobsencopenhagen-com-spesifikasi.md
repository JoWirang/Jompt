# Spesifikasi Replika 1:1 — Note & Type West — https://notetypewest.example

Gabungan No. 875 (DPS batch 135, SiteInspire; DPS #475). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. PARTIAL — grup cookie #32: modal Cookiebot by Usercentrics menutupi halaman pada load 2, observasi dihentikan (tanpa scroll, hover, halaman kedua, final reload). §8A 0/1.

## §1 Ringkasan

- Nama situs: Note & Type West
- URL: https://notetypewest.example
- Jenis: merek/desain Note & Type West (produk, retailer, cerita).
- Bahasa: Inggris (dengan pilihan EN / DE).
- Tidak ada login gate atau age gate.
- PARTIAL: yang tertangkap hanya load 1 (hero bersih) — header, "Note & Type West", "EST. 1975", "Design by Tradition. Note & Type West by Heart." Load 2 tertutup modal cookie yang tidak diklik; scroll, hover, halaman kedua, dan final reload tertunda menunggu keputusan Jo.

## §2 Struktur

Urutan halaman dari atas ke bawah (yang tertangkap di load 1):

- Header: "Products", "Retailers", "Stories", "About", "Contact", "EN / DE".
- Hero layar penuh: foto/video burung camar di atas atap Note & Type West, teks tengah "Note & Type West", "EST. 1975", "Design by Tradition. Note & Type West by Heart."
- Bagian bawah hero / section lain: TIDAK tertangkap (scroll tidak dilakukan karena observasi dihentikan di load 2).
- Load 2: halaman di belakang modal cookie tampak redup/blur; tidak ada yang diklik.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): hero berupa foto/video burung camar di atas atap Note & Type West; teks tengah gelap/terang di atas foto (kontras dengan langit dan atap).
- Tipografi (dalam kata-kata saja, tanpa nama font): "Note & Type West" huruf kapital besar di tengah hero; "EST. 1975" kecil; "Design by Tradition. Note & Type West by Heart." sebagai tagline.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## §4 Header

- Satu baris di atas hero.
- Link: "Products", "Retailers", "Stories", "About", "Contact".
- Pilihan bahasa: "EN / DE".
- Tidak ada logo teks terpisah yang tertangkap selain nama di tengah hero.
- Hover header: TIDAK teramati (observasi dihentikan sebelum hover) — tertunda, §11.

## §5 Hero

- Layar penuh: foto/video burung camar di atas atap Note & Type West.
- Teks tengah: "Note & Type West".
- Di bawahnya: "EST. 1975".
- Tagline: "Design by Tradition. Note & Type West by Heart."
- Posisi burung camar BERBEDA antara screenshot load 1 dan load 2 — diduga video hero yang bergerak, tapi tidak ada durasi yang terukur (§8A baris 1, BELUM).
- Load 1: layar putih kosong dulu, hero muncul setelah ~15 detik.
- Build: hero dibangun sebagai placeholder video berlabel (§11).

## §6 Section demi section

- Hero: satu-satunya section yang tertangkap (lihat §5).
- Section di bawah hero: TIDAK tertangkap — scroll tidak dilakukan karena observasi dihentikan di load 2 (modal cookie). Tertunda menunggu keputusan Jo.
- Footer: TIDAK tertangkap.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot load 1 (hero bersih):

- Header: "Products" / "Retailers" / "Stories" / "About" / "Contact" / "EN / DE"
- Hero: "Note & Type West" / "EST. 1975" / "Design by Tradition. Note & Type West by Heart."

Teks modal cookie TIDAK termasuk di sini — teks modal hanya dicatat di §12.

## §8 Animasi & Interaksi

- Load: layar putih kosong, hero muncul setelah ~15 detik — BELUM.
- Video hero diduga: posisi burung camar berbeda antara screenshot load 1 dan load 2 — BELUM (belum terukur, tidak ada durasi video/loop yang tercatat).
- Scroll, hover, halaman kedua: TIDAK teramati — observasi dihentikan di load 2.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Video hero (burung camar di atas atap Note & Type West) | Diduga video bergerak — posisi camar berbeda antara screenshot load 1 dan load 2; blank putih ~15 detik sebelum hero muncul | BELUM | tidak tercatat | Belum terukur; durasi video/loop tidak tercatat; kandidat terminal hero fade opacity 0,8 detik saat videoLoaded adalah mekanisme kemunculan hero setelah video siap, bukan durasi video — BUKAN fill, JANGAN isi |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## §9 Halaman Kedua

- TIDAK dibuka. Observasi dihentikan di load 2 karena modal cookie menutupi halaman; tidak ada klik pada halaman kedua.
- Tidak ada halaman kedua yang dibangun di build. Halaman kedua tertunda menunggu keputusan Jo (grup cookie #32).

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- PARTIAL — grup cookie #32: modal Cookiebot by Usercentrics menutupi halaman pada load 2; tidak ada tombol yang diklik, observasi dihentikan tanpa scroll, hover, halaman kedua, dan final reload. Draft memakai yang tertangkap di load 1 (header + hero); scroll + hover + halaman kedua tertunda menunggu keputusan Jo.
- Video hero diduga (posisi camar berbeda antar screenshot) — build memakai placeholder video berlabel "Video placeholder — burung camar di atas atap Note & Type West" + §8A baris 1 tetap BELUM, durasi "tidak tercatat". Tidak ada stand-in berdurasi di build.
- Load 1: layar putih kosong, hero muncul setelah ~15 detik — jeda muat TIDAK direplika sebagai animasi (waktu load, bukan animasi terukur).
- Modal cookie TIDAK dibangun (aturan keras: banner/modal cookie tidak pernah di build); teks modal hanya di §12.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada yang diklik pada modal cookie.
- Kontradiksi: tidak ada kontradiksi antara observasi browser dan inspeksi terminal yang memengaruhi draft. Cek silang curl parent: homepage HTTP 200, 170.580 B, "Note & Type West" 10× — situs terkonfirmasi hidup. Inspeksi terminal jalan normal (observasi browser PARTIAL tidak menghalangi curl/CSS): hero memakai `<mux-video>` (Mux player), tidak ada tag `<video>` mentah.

## §12 Cookie & Data

- Modal Cookiebot by Usercentrics — TIDAK dibangun (aturan keras). Teks modal yang terlihat di screenshot load 2 (dicatat, tidak diklik): "Cookiebot by Usercentrics" / tab "Consent" / "Details" / "About" / heading "This website uses cookies" / body "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." / kategori "Necessary" / "Preferences" / "Statistics" / "Marketing" / tombol "DENY" / "ALLOW SELECTION" / "ALLOW ALL". Halaman di belakang modal tampak redup/blur.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 berasal dari screenshot load 1.

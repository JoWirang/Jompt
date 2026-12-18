# LAPORAN PERBEDAAN — Replika vs Situs Asli: Solstice Works 31 (Solstice Works 31)
# URL: https://solsticeworks31.example
# JENIS SITUS: Company profile / landing page untuk satu produk (pompa panas liquid-cooling Solstice Works 31), dengan niat e-commerce (harga + Order)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB) | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (batch 25) — 9 gerakan terverifikasi, 6 belum teramati (5 BELUM TERAMATI + 1 TIDAK terverifikasi); konflik: kontrol "Play handle animation" tidak menampilkan animasi, hero tanpa autoplay, judul fitur bernomor live berbeda dari Fase 0.
# Catatan: hex yang dipublikasikan Pagefolio adalah VERBATIM; semua hex lain adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/02-solsticeworks31/solsticeworks31/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-solsticeworks31-spesifikasi.md) dan berkas observasi
# (design-prompts/pagefolio-research-2026-11-22.md §2 dan
# pagefolio-fase-0-batch1-2026-11-22.md §02), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 28 KB) — satu-satunya file build.
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 50/50 string kunci terkonfirmasi ada di index.html
  ("One system. Two parts.", "Easy to install", "The smallest system ever",
  "Liquid Cooling", "Just add water", "water-cooled, no refrigerant", "$4,200",
  "$8,400+", "Machine intelligence", "$750", "included in unit price",
  "Take a closer look", "Dark Blue/Color", "Wing Panel", "Ambient Lighting",
  "Smart Sensor", "Silent Operation", "Smart Control", "Impossibly thin",
  "1 mm", "10.2 cm", "Installed in an afternoon", "Photo", "Play animation",
  "Technical Specs", "1,700 sq ft", "240V/20A", "60 dBA", "57 dBA", "25.6",
  "16", "30.1", "Designed in Hawaii", "STAY UP TO DATE", "© 2026 Solstice Works Industries",
  "Play handle animation", "Residential", "Multihome", "Sign in", "Order", "EN").
- Tidak ada teks karangan yang terdeteksi (pemeriksaan marker: "Lorem", "Subscribe now",
  "Buy now", "Add to cart", "Welcome", "Discover" — 0 ditemukan).
- Yang paling merusak kemiripan: (1) render 3D fotoreal produk tidak bisa ditiru —
  replika memakai stand-in SVG/gradien; (2) teks isi hampir semua section tidak
  tercatat verbatim dalam research/Fase 0, jadi replika hanya memuat judul + fakta
  yang tercatat, tanpa mengarang paragraf isi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Render 3D fotoreal unit produk (tall silver unit), berputar dan terpisah jadi dua bagian saat scroll | Stand-in SVG: unit indoor horizontal + unit outdoor vertikal ber-rib (gradien biru-abu), berputar/terpisah mengikuti scroll via JS | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset 3D asli — render berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan render/foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hampir semua section | Teks isi/paragraf lengkap di tiap section (hero tagline, "One system. Two parts.", fitur 01–03, "Just add water", "The smallest system ever", thermostat, "Impossibly thin", "Installed in an afternoon", "Designed in Hawaii", pengantar form waitlist) | Hanya judul + fakta yang tercatat yang ditampilkan; tidak ada paragraf isi karena tidak tercatat verbatim | Observasi ulang situs asli dan salin tiap paragraf verbatim, lalu isi section yang kosong | High |
| 3 | Homepage | "One system. Two parts." | Grid 5 foto produk/sistem asli | 5 panel gradien stand-in (tanpa foto) | Observasi ulang: catat isi tiap foto, lalu ganti stand-in dengan foto pengganti paling mirip | High |
| 4 | Homepage | "Take a closer look" | Accordion 7 fitur — isi detail yang tampil saat tombol diklik | Panel accordion berisi panel visual stand-in tanpa teks (isi detail tidak tercatat) | Observasi ulang: klik tiap tombol accordion dan salin isi detailnya verbatim | High |
| 5 | Homepage | "Installed in an afternoon" | Tab Photo / Play animation dengan isi (foto + animasi handle) | Tab Photo: panel stand-in; tab Play animation: stand-in unit dengan animasi putar sederhana | Observasi ulang isi kedua tab dan catat apa yang tampil; samakan animasi handle dengan aslinya | Medium |
| 6 | Homepage | Technical Specs | Tabel lengkap (Performance / Size / Power / Sensing / Features / Controls; indoor vs outdoor) | Hanya 6 nilai yang tercatat (1,700 sq ft; 240V/20A; 60 dBA indoor / 57 dBA outdoor; EER 25.6; HSPF 16; SEER2 30.1); pemetaan ke kategori tidak dibuat karena tidak tercatat | Observasi ulang tabel lengkap dan salin semua baris + pemetaan kategorinya | Medium |
| 7 | Homepage | Hero — loading | Load pertama: logo starburst di latar putih kosong; setelah reload + ~20 detik hero 3D tampil penuh; di sesi Fase 0 visual tetap di spinner | Spinner overlay (logo starburst + ring) yang memudar ~0,9 detik setelah load (jeda singkat, bukan ~20 detik) | Samakan perilaku loading bila durasi/keadaan aslinya teramati lebih detail; jeda singkat dipilih agar replika tetap bisa dipakai | Low |
| 8 | Homepage | Header — "Play handle animation" | Kontrol "Play handle animation" tercatat (letak persis tidak tercatat) | Tombol "Play handle animation" ditempatkan di bawah hero sebagai kontrol replay animasi stand-in | Verifikasi letak dan fungsi persis kontrol ini di situs asli, lalu pindahkan/sesuaikan | Medium |
| 9 | Homepage | Accordion label 1 | Label tercatat sebagai "Dark Blue/Color" — ambigu apakah tombol berbunyi "Dark Blue", "Color", atau "Dark Blue/Color" | Tombol memakai string verbatim "Dark Blue/Color" | Verifikasi teks tombol persis di situs asli | Low |
| 10 | Homepage | Form waitlist + footer STAY UP TO DATE | Field email + tombol submit (label/placeholder/pesan setelah submit tidak tercatat) | Input email tanpa placeholder + tombol panah "→" (tanpa teks karangan); submit dicegah (tidak ada transaksi sungguhan) | Observasi ulang label/placeholder/pesan sukses form, lalu samakan | Low |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav links disembunyikan, grid jadi 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi | Sans Serif (klasifikasi Pagefolio); nama font tidak dipublikasikan | Font sistem (-apple-system / Helvetica Neue / Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Warna | Palet Pagefolio verbatim (#E8EDF2, #B9BEC5, #565F68, #636C75, #969DA4, #4A5766, #3A3E42, #A7B5C7, #626E7D, #A3AEBE); nilai gradien wordmark tidak tercatat | Replika memakai palet Pagefolio verbatim + gradien wordmark perkiraan (#A7B5C7 → putih) | Tidak ada perbaikan — gradien persis tidak tercatat; jangan klaim sebagai nilai stylesheet | Low |

## Halaman yang TIDAK dibangun (batasan, bukan kelalaian)
- Privacy Policy (/privacy-policy): hanya keberadaannya yang tercatat; isinya TIDAK tercatat verbatim — sengaja tidak dibangun dan tidak dikarang.
- Compare (/compare), About (/about), Multihome, Terms, Warranty, Careers, Contact, Order: isi tidak tercatat dalam research/Fase 0 — tidak dibangun dalam pass ini. Tautan footer/header ke halaman-halaman ini memakai href yang terverifikasi (/ untuk Residential, /compare, /about) atau "#" untuk yang path-nya tidak terverifikasi.
- Sign in / Your account: di balik login — TIDAK dibangun.

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: nav pill kaca mengambang, logo Solstice Works 31 kiri, tombol Order kanan, tautan Residential / Multihome / Sign in, pemilih bahasa "EN".
- Hero: wordmark gradien raksasa "Solstice Works 31" (pale blue-grey memudar ke putih); pengalaman scroll-driven — produk berputar dan terpisah jadi dua bagian (unit indoor horizontal, unit outdoor vertikal ber-rib) sementara wordmark memudar; BUKAN scroll biasa.
- "One system. Two parts." — judul verbatim + grid 5 foto (stand-in).
- Fitur bernomor 01 Easy to install / 02 The smallest system ever / 03 Liquid Cooling — judul verbatim.
- "Just add water" — judul + "water-cooled, no refrigerant".
- "The smallest system ever" — harga on-page Solstice Works 31 $4,200 vs kompetitor $8,400+; tidak ada halaman pricing terpisah.
- Thermostat "Machine intelligence" — dial + thermostat $750, included in unit price.
- "Take a closer look" — 7 tombol accordion dengan label verbatim (Dark Blue/Color, Wing Panel, Ambient Lighting, Smart Sensor, Liquid Cooling, Silent Operation, Smart Control); accordion tetap accordion.
- "Impossibly thin" — 1 mm grille slats, 10.2 cm depth.
- "Installed in an afternoon" — tab Photo / Play animation tetap tab.
- Technical Specs — 6 nilai tercatat verbatim (1,700 sq ft; 240V/20A; 60 dBA indoor / 57 dBA outdoor; EER 25.6; HSPF 16; SEER2 30.1); tidak ada baris karangan.
- "Designed in Hawaii" — judul verbatim.
- Form email join-the-waitlist + footer signup STAY UP TO DATE.
- Footer: kolom Product / Company / Legal sesuai Fase 0; "© 2026 Solstice Works Industries".
- Harga tetap $4,200 (snapshot 22 Nov 2026).
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman pricing terpisah, video, audio, peta, toggle gelap/terang, popup, banner cookie, keranjang, checkout, pagination, atau tombol karangan.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 8, 10 (teks isi section, isi foto, isi accordion, isi tab, tabel specs lengkap, letak kontrol Play handle animation, label form) dan untuk membangun halaman Privacy Policy, Compare, dan About.

## Batasan yang jujur
- Isi di balik login: Sign in / Your account tidak bisa direplikasi — hanya dicatat sebagai batasan.
- Data live: harga $4,200 adalah harga tetap yang ditampilkan saat observasi (snapshot 22 Nov 2026), bukan harga live.
- Foto/render 3D berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.

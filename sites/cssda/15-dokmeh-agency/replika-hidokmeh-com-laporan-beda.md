# LAPORAN PERBEDAAN — Replika vs Situs Asli: Camber Design Systems
# URL: https://camberdesignsystems.example
# JENIS SITUS: Company profile / landing page + portfolio (multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 24 — 13 gerakan terverifikasi, 12 belum teramati (4 klaim lama dibantah: loader >10 detik, scene hero WebGL tidak tampil, reveal scroll macet, logo datar/tanpa 3D); hero terverifikasi sebagai video pampas emas, homepage didominasi scene 3D pinned, menu drop-down kuning terverifikasi.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/15-camber-agency/camber/) terhadap dokumen
# spesifikasi Fase 2 (replika-camber-spesifikasi.md) dan berkas observasi
# (cssda-research-2-2026-11-22.md bagian 5 + cssda-fase-0-batch2-2026-11-22.md bagian 15),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 13 KB), projects.html (Works, 8 KB), northline-works.html (detail proyek, 8 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Camber Design Systems", "We design change-making website experiences that finally match the business behind them.",
  "Scroll to explore", "More Than +350 Projects in 15 years", "SELECTED WORKS", "View All Cases",
  "45+", "Globally recognized awards (Web Awards Gallery, Design Gallery, Web Showcase)", "hello@camberdesignsystems.example",
  "+00 21 0000 0000", "Ask AI About Us", "W. Honors", "Darian Vale", "Why Camber Design Systems?",
  "What we do?", "Websites"). Anchor "Scroll to explore" → "#section-ceo" terverifikasi ada.
- Yang paling merusak kemiripan: scene hero WebGL (laut malam/aurora dengan laptop) tidak pernah
  tampil live — replika memakai stand-in gandum emas (SVG) — dan sebagian besar konten visual
  (gambar works, tampilan section Why Camber Design Systems?/45+, isi Studio/Blog/Contact, isi studi kasus)
  tidak terverifikasi live, sehingga replika mengikuti urutan teks halaman, bukan tampilan yang terlihat.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Scene hero WebGL yang dimaksud (per Design Gallery capture): laut malam dengan aurora hijau dan laptop; gandum emas di bawah langit biru dengan tipe putih | Area visual hero memakai stand-in SVG gandum emas di bawah langit biru-abu pucat (gradien + siluet gandum sederhana) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — scene WebGL tidak pernah tampil live dan foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: observasi ulang di browser normal sampai scene hero tampil, lalu bangun ulang visual hero dari yang teramati | High |
| 2 | Homepage | Hero / Loading | Loading screen kuning bertahan lebih dari 10 detik karena scene WebGL tidak tampil; hero area tetap di loading screen | Loader kuning memudar setelah halaman dimuat (maks. ~3,5 detik, fallback) | Sudah sesuai dengan yang bisa dibangun — durasi loader asli tidak tercatat sebagai durasi tetap, melainkan gejala scene yang tidak tampil. Tidak ada perbaikan sampai scene hero teramati | Medium |
| 3 | Homepage | Why Camber Design Systems? / 45+ | Kutipan CEO dan blok "45+" ada di teks halaman tapi TIDAK MUNCUL VISUAL di sesi observasi; reveal yang dipicu scroll tampak macet — posisi, ukuran, dan styling visual tidak terverifikasi | Section ditampilkan mengikuti urutan teks halaman: label "Why Camber Design Systems?", kutipan lengkap, atribusi Darian Vale, Founder, CEO, lalu blok "45+" | Observasi ulang di browser normal sampai reveal scroll tampil, lalu samakan posisi/ukuran/styling visualnya | High |
| 4 | Homepage + Works | SELECTED WORKS / Works | Semua gambar works ada di teks halaman tapi TIDAK MUNCUL VISUAL; judul/nama proyek individual tidak terverifikasi (hanya URL /projects/northline-works/ dan /projects/brightpath/) | Kartu works memakai panel gradien emas generik dengan nama proyek dari URL-nya saja ("Northline Works", "Brightpath") | Observasi ulang halaman Works sampai gambar dan judul proyek tampil, lalu ganti stand-in dengan gambar/judul asli | High |
| 5 | Detail proyek | /projects/northline-works/ | Isi studi kasus individual TIDAK terverifikasi | Halaman hanya berisi judul "Northline Works" + penanda "[Case-study content not verified …]" | Observasi ulang halaman /projects/northline-works/ dan salin isinya verbatim, lalu isi halaman | High |
| 6 | Detail proyek | /projects/brightpath/ | Isi studi kasus individual TIDAK terverifikasi | Tidak dibangun sebagai halaman replika; kartu Brightpath di projects.html menaut ke halaman live https://camberdesignsystems.example | Observasi ulang halaman /projects/brightpath/ dan bangun halaman replika-nya bila isinya terverifikasi | Medium |
| 7 | Studio / Blog / Contact | Seluruh halaman | Isi halaman /studio/, /blog/, /contact/ TIDAK terverifikasi — tidak dibuka isinya dalam observasi | Halaman-halaman itu tidak dibangun; tautan nav/menu/footer mengarah ke URL live-nya | Observasi ulang ketiga halaman dan bangun masing-masing dari spesifikasi | High |
| 8 | Semua halaman | Menu | Isi menu tercatat dari teks halaman; tampilan dan cara kerja menu (overlay/panel/slide-in) TIDAK terverifikasi secara visual | Menu dibangun sebagai overlay putih layar penuh yang dibuka tombol "Menu" — bentuk ini ASUMSI, bukan hasil observasi | Amati situs asli saat tombol "Menu" diklik, lalu samakan bentuk dan perilaku overlay-nya | Medium |
| 9 | Semua halaman | Tautan | Href tiap tautan sosial (Photogram, X, ProLink, Portfolio Hub, ShotBoard, Web Awards Gallery), tiap tautan "Ask AI About Us", URL versi Persian, dan href tel: untuk "+00 21 0000 0000" TIDAK terverifikasi satu per satu | Tautan sosial dan "Ask AI About Us" memakai href "#" (placeholder); telepon memakai tel:+00210000000 dan email mailto:hello@camberdesignsystems.example | Verifikasi tiap href dari situs asli, lalu ganti placeholder dengan href asli | Medium |
| 10 | Homepage | W. Honors | Tab vertikal hitam "W. Honors" di tepi kanan; isi/fungsi saat diklik TIDAK terverifikasi | Tab ditampilkan sebagai label vertikal hitam di tepi kanan, tanpa aksi klik | Amati apa yang terjadi saat tab diklik di situs asli, lalu samakan | Low |
| 11 | Homepage | Services | Judul "What we do?" dan isi "Websites" terverifikasi dari teks halaman; apakah "Websites" satu-satunya item TIDAK terverifikasi | Section hanya menampilkan "What we do?" + "Websites" | Observasi ulang section Services sampai tampil penuh, lalu tambah item bila ada | Medium |
| 12 | Semua halaman | Tipografi & warna | Grotesque sans sangat besar/berat + mono-style kecil; kuning emas, putih, hitam — hex perkiraan visual, tanpa nama font yang dipublikasikan | Font sistem (sans-serif/neo-grotesque sans + Courier New) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile BELUM TERVERIFIKASI | Replika punya fallback responsif dasar (media query: grid 1 kolom, badge disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar kuning/emas terang solid, logo "Camber Design Systems" hitam di tengah, garis progress tipis di bawah, tanpa teks persen.
- Header: pill kuning berisi logo Camber Design Systems dan tombol "Menu" gelap; badge Web Awards Gallery "Honorable Mention".
- Hero: teks verbatim "We design change-making website experiences that finally match the business behind them." dan tautan "Scroll to explore" sebagai anchor ke "#section-ceo".
- Why Camber Design Systems?: kutipan CEO verbatim lengkap termasuk "[Camber Design Systems]" sebagaimana tercatat di berkas observasi (tidak "diperbaiki"), atribusi "Darian Vale, Founder, CEO", blok "45+" dengan teks "Globally recognized awards (Web Awards Gallery, Design Gallery, Web Showcase)".
- Selected Works: label "SELECTED WORKS", heading "More Than +350 Projects in 15 years", tautan "View All Cases" ke halaman Works.
- Services: judul "What we do?" dan isi "Websites".
- Menu: isi lengkap — Home, Works, Studio, Contact us, Blog, "Ask AI About Us" (Ask Assistant A, Ask Assistant B, Ask Assistant C, Ask Assistant D, Ask Assistant E about Camber Design Systems), "+00 21 0000 0000", "hello@camberdesignsystems.example", versi Persian, Photogram, ProLink.
- Footer: halaman yang sama + daftar Services (Web Design, Web Development, Brand Identity, Motion Design, E-Commerce, SEO, AI Solutions) + sosial (Photogram, X, ProLink, Portfolio Hub, ShotBoard, Web Awards Gallery).
- Tab vertikal "W. Honors" hitam di tepi kanan.
- Arsitektur multi-page dipertahankan: homepage + Works (/projects/) + halaman detail proyek — bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga, pagination, filter/sort/search, peta, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 11 (scene hero WebGL, tampilan Why Camber Design Systems?/45+, gambar dan judul works, isi studi kasus Northline Works dan Brightpath, isi Studio/Blog/Contact, bentuk menu, isi penuh Services).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live yang terverifikasi di situs ini (tanpa harga live/stok/feed).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG gandum emas dan panel gradien, dan mencatatnya sebagai perbedaan (item 1 dan 4).
- Scene hero WebGL tidak pernah tampil live di sesi observasi 22 Nov 2026 — replika tidak berpura-pura menampilkannya; stand-in dicatat sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.

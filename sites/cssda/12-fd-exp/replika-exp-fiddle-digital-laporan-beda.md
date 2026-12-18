# LAPORAN PERBEDAAN — Replika vs Situs Asli: Halcyon Co Works / halcyoncoworks.example Halcyon Co Works
# URL: https://halcyoncoworks.example
# Design Gallery: https://halcyoncoworks.example
# JENIS SITUS: Portfolio (hub eksperimen untuk studio kreatif) — SATU halaman (single-page app)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 24 — 13 gerakan terdokumentasi, 8 belum teramati; klaim transisi loading glitchy TIDAK terverifikasi (load live gradien pastel seketika, tanpa preloader); gerakan kontinu (auto-drift kartu, kubus berputar, hue bergeser, kata footer berputar), scroll carousel 3D, dan klik "BLUE"/"LIST / GRID" terverifikasi.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/12-fd-exp/halcyon-exp/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-halcyon-exp-spesifikasi.md)
# dan berkas observasi (cssda-research-2-2026-11-22.md bagian "2. Halcyon Co Works" dan
# cssda-fase-0-batch2-2026-11-22.md bagian 12). Termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage satu halaman, 13.820 byte, self-contained, inline CSS+JS).
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("halcyoncoworks.example — Halcyon Co Works", "LIST / GRID", "ABOUT", "LET'S TALK", "SFX",
  "EXPRSSN03 HUB", "↓ KŌBŌ", "©2026", "BLACK", "RED", "GREEN", "YELLOW", "BLUE",
  "3D FLLS", "KŌBŌ", "Halcyon Co Works", "エクス", dan kedelapan judul kartu "TT GRD",
  "GRL FLX", "PXD VTD", "CNVS BLR", "HP VLCT", "3D FLLS", "GSS BLR", "KŌBŌ").
- Yang paling merusak kemiripan: artwork kartu asli diganti stand-in CSS/SVG (pemetaan
  artwork-ke-judul tidak tercatat di observasi, jadi penempatannya adalah perkiraan),
  dan baris pendek (short line) tiap kartu tidak tercatat verbatim sehingga tidak
  dibuat di replika. Permukaan eksperimen canvas/WebGL tampil sebagian besar putih
  kosong saat Fase 0 — konten dalam eksperimen tidak terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Kartu eksperimen — artwork | Artwork kartu asli yang kuat/berwarna: blurred blue portrait, pink car on blue, red/black pixel cube, green pixel-art landscape, dark card with white line figure | Stand-in CSS/SVG sesuai deskripsi (portrait biru blur, mobil pink di atas biru, kubus pixel merah/hitam, landscape pixel-art hijau, figur garis putih); 3 kartu terakhir ("3D FLLS", "GSS BLR", "KŌBŌ") memakai kotak hitam polos | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa artwork asli — artwork berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Kartu eksperimen — artwork-ke-judul | Pemetaan artwork mana untuk judul mana (tidak tercatat di observasi) | Penempatan stand-in ke judul adalah perkiraan replika (TT GRD = portrait biru, GRL FLX = mobil pink, PXD VTD = kubus pixel, CNVS BLR = landscape hijau, HP VLCT = figur garis) | Observasi ulang situs asli dan catat artwork tiap judul, lalu samakan penempatannya | High |
| 3 | Homepage | Kartu eksperimen — short line | Tiap kartu punya judul DAN baris pendek (short line) | Kartu replika hanya punya judul + teks Jepang vertikal "エクス"; baris pendek tidak dibuat karena isinya tidak tercatat verbatim | Observasi ulang dan salin baris pendek tiap kartu verbatim, lalu tambahkan | Medium |
| 4 | Homepage | Permukaan eksperimen / konten dalam | Permukaan eksperimen bergaya canvas/WebGL; konten dalam tiap eksperimen ada di balik kartu (halaman detail tidak dibuka) | Replika tidak punya permukaan canvas/WebGL dan tidak punya halaman detail eksperimen; kartu adalah panel statis | Buka tiap halaman detail eksperimen, catat isinya verbatim, lalu bangun; verifikasi apakah permukaan canvas/WebGL yang putih kosong saat Fase 0 adalah keadaan normal atau kegagalan render browser | Medium |
| 5 | Homepage | Cookie banner | Cookie banner menawarkan "Reject all" | Replika TIDAK punya cookie banner (teks lengkap banner tidak tercatat, jadi tidak dibuat-buat) | Observasi ulang banner dan catat teks lengkap + semua tombolnya verbatim, lalu bangun | Medium |
| 6 | Homepage | Panel ABOUT | Panel dalam halaman; isinya di situs live selain kutipan Design Gallery "About" tidak terverifikasi | Panel replika hanya berisi kutipan Design Gallery "About" ("This is where ideas take shape through code and design. Meant to be seen. It's about experimentation") | Observasi ulang panel About di situs live dan catat isi lengkapnya verbatim | Medium |
| 7 | Homepage | Footer — wording | Fase 1 mencatat baris besar "3D FLLS" / "EXPRSSN03 HUB"; Fase 0 mencatat label "Halcyon Co Works HUB" — hubungan keduanya tidak terverifikasi | Replika menampilkan keduanya di footer (baris besar + label "Halcyon Co Works HUB") | Observasi ulang footer dan pastikan mana yang tampil di mana; hapus yang ternyata tidak ada | Medium |
| 8 | Homepage | Strip warna / switcher tema | Strip footer hitam BLACK / RED / GREEN / YELLOW / BLUE; switcher tema warna kanan-bawah dengan kata yang sama — apakah satu elemen atau dua, dan efek tiap pilihan, tidak terverifikasi | Replika menggabungkan keduanya: satu strip hitam di bawah footer, tiap kata adalah tombol yang mengubah tint pastel wash halaman | Verifikasi di situs live apakah strip dan switcher adalah elemen yang sama dan apa efek tiap warna; samakan | Medium |
| 9 | Homepage | LET'S TALK | Tautan kontak di top bar kanan; tujuan (href) tidak terverifikasi; tidak ada email/telepon yang tercatat | "LET'S TALK" di replika menaut ke footer (#footer) — tujuan ini ASUMSI replika | Verifikasi tujuan tautan "LET'S TALK" di situs asli dan samakan | Low |
| 10 | Homepage | SFX | Toggle suara "SFX"; keadaan on/off dan perilakunya tidak tercatat rinci | Tombol "SFX" di replika hanya mengubah state visual (aria-pressed); tanpa suara | Verifikasi perilaku SFX di situs asli (apakah ada suara, apa yang berubah) dan samakan | Low |
| 11 | Homepage | Loader | Layar hitam, bar putih glitchy, teks scramble/terpotong yang berubah jadi pastel wash; string scramble persis dan durasi tidak tercatat | Loader replika: bar putih beranimasi glitch + teks "halcyoncoworks.example — Halcyon Co Works" yang ter-scramble lalu terurai, lalu overlay memudar | Observasi ulang loader (reload 2x) dan catat string scramble + durasinya; samakan | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Replika punya fallback responsif dasar (media query kecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU halaman (single-page app), tanpa halaman terpisah — sesuai Fase 0.
- Top bar: "halcyoncoworks.example — Halcyon Co Works" kiri; "LIST / GRID", "ABOUT", "LET'S TALK", toggle "SFX" kanan.
- Heading besar "Halcyon Co Works" (grotesque berat, tightly tracked) + label "EXPRSSN03 HUB".
- Kartu eksperimen: kedelapan judul verbatim ("TT GRD", "GRL FLX", "PXD VTD", "CNVS BLR", "HP VLCT", "3D FLLS", "GSS BLR", "KŌBŌ") di atas kartu hitam, dengan teks Jepang vertikal "エクス" di tepi kartu.
- Toggle LIST/GRID: SATU toggle yang menyusun ulang kartu yang sama — carousel horizontal ↔ grid tersebar dan miring dengan label vertikal — bukan halaman terpisah, bukan filter. Kartu melengkung/miring saat bergerak (tilt saat scroll carousel).
- Transisi loading glitchy: layar hitam + bar putih glitchy + teks scramble yang BERAKHIR menjadi teks normal yang bisa dibaca (bukan teks acak yang dibekukan).
- Panel ABOUT dalam halaman (bukan halaman terpisah), berisi kutipan Design Gallery "About" verbatim sejauh yang ditampilkan (terpotong).
- Footer: baris besar "3D FLLS" / "EXPRSSN03 HUB", "↓ KŌBŌ", "©2026", strip hitam BLACK / RED / GREEN / YELLOW / BLUE putih.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, tidak ada halaman detail eksperimen, tidak ada video/peta/model 3D, tidak ada login/paywall, tidak ada filter/sort/search, tidak ada pagination/load more/infinite scroll, tidak ada harga/keranjang/checkout.
- Award dan skor (WOTD 10 Nov 2026, 8.31) tercatat di spesifikasi, bukan ditambahkan sebagai konten halaman.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 (pemetaan artwork, short line kartu, konten dalam eksperimen, cookie banner, isi panel About, wording footer, strip vs switcher tema, tujuan LET'S TALK, perilaku SFX, string/durasi loader) dan item 12 (layout tablet/mobile).

## Batasan yang jujur
- Permukaan eksperimen canvas/WebGL tampil sebagian besar putih kosong saat Fase 0 (dengan bar animasi glitchy saat load) — apakah itu keadaan normal situs atau kegagalan render di browser ini tidak dapat dipastikan dari catatan ini; konten dalam eksperimen tidak terverifikasi karena tidak ada halaman detail yang dibuka.
- Data live: tidak ada harga/stok/feed di situs ini; satu-satunya elemen dinamis adalah transisi loading, toggle LIST/GRID, toggle SFX, dan switcher tema warna — semuanya dibangun sebagai interaksi, bukan snapshot.
- Foto/artwork berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Hex adalah perkiraan visual dari deskripsi observasi, bukan nilai dari stylesheet.

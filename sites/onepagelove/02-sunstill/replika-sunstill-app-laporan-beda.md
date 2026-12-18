# LAPORAN PERBEDAAN — Replika vs Situs Asli: EchoShift Works
# URL: https://echoshiftworks.example
# JENIS SITUS: Company profile / landing page (satu halaman demo interaktif full-viewport + halaman Legal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 15 (23 Nov 2026) — 9 gerakan terverifikasi, 2 belum teramati; klaim "tidak ada video" terbantah (elemen video ada, "Unable to play media."); heading/subline dan nama 16 pola live berbeda dari spesifikasi — perlu observasi ulang/penyesuaian build.
# Catatan: hex adalah perkiraan visual. Research menegaskan tidak ada hex yang
# terlihat di situs — warna dideskripsikan seperti yang terlihat, tidak pernah dikarang.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/02-sunstill/echoshift-works/) terhadap dokumen
# spesifikasi Fase 2 (replika-sunstill-app-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2026-11-22.md bagian 2 + onepagelove-fase-0-batch1-2026-11-22.md
# bagian 02), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage demo, ~20 KB), legal.html (~1,7 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("It's always the golden hour.", "The sunlight on your wall, right on your desktop",
  "Your new favorite way to chase the sun.", "Sunrise 05:17", "Sunset 21:18", "08:42",
  "Follow the sun", "Overcast", "1 Sunlight", "2 Window Panes", "4 Venetian Blinds",
  "5 Rainy Window", "A note about the demo", "Lost?", "Download on the Desktop App Store",
  "Sat 21 June 17:30", "After 17:30").
- Teks section Fase 0 (hero/Features/"In the wild"/How it works/Pricing/FAQ/"$1")
  TIDAK ADA di replika — benar, karena spesifikasi mengikuti research (Fase 1) sebagai
  otoritatif; konflik dicatat di spesifikasi §12 dan di bawah (item 1).
- Yang paling merusak kemiripan: foto/ilustrasi dinding asli diganti gradien + bayangan
  CSS (tidak bisa disalin mentah — fotografis), dan isi halaman Legal tidak terekam
  verbatim sehingga hanya berisi penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Arsitektur halaman | KONFLIK SUMBER: research (Fase 1) mencatat halaman adalah demo full-viewport tanpa scrolling sections; Fase 0 mencatat homepage berisi hero, Features, "In the wild", How it works, Pricing $1 one-time, FAQ | Replika mengikuti research: satu viewport demo, tanpa section scroll | Observasi ulang live: pastikan apakah section hero/Features/"In the wild"/How it works/Pricing/FAQ memang ada (di bawah/di balik demo) atau tidak ada sama sekali; bila ada, bangun sesuai catatan verbatimnya | Critical |
| 2 | Homepage | Demo dinding | Dinding putih dengan cahaya hangat FOTOGRAFIS dan bayangan jendela (foto/ilustrasi) | Gradien CSS hangat + repeating-linear-gradient sebagai bayangan jendela | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai foto dinding pengganti berlisensi bebas yang paling mirip, dan catat tetap sebagai perbedaan | High |
| 3 | Legal | Seluruh halaman | Isi halaman /legal (teks tidak terekam di catatan observasi) | Hanya judul "Legal" + penanda "[Legal page content not captured verbatim…]" | Observasi ulang halaman /legal dan salin tiap teks verbatim, lalu isi halaman | High |
| 4 | Homepage | Panel — grid thumbnail | 16 thumbnail pola cahaya dengan nama masing-masing | Hanya 4 nama yang tampil ("1 Sunlight", "2 Window Panes", "4 Venetian Blinds", "5 Rainy Window"); 12 thumbnail lain hanya bernomor (3, 6–16) | Observasi ulang grid thumbnail dan catat nama pola 3, 6–16 verbatim; jangan mengarang nama | High |
| 5 | Homepage | Panel — toggle | Dua toggle iOS "Follow the sun" dan "Overcast" (state awal tidak terekam) | "Follow the sun" default AKTIF (slider mengikuti jam nyata), "Overcast" default NONAKTIF — ini ASUMSI, bukan hasil observasi | Amati state awal kedua toggle di situs asli dan samakan; samakan juga perilaku persis "Follow the sun" (apakah slider mengikuti jam nyata atau arti lain) | Medium |
| 6 | Homepage | Panel — slider | Slider draggable dengan label "Sunrise 05:17 / Sunset 21:18 / 08:42"; state "After 17:30" teramati | Slider draggable (05:17–21:18, default 17:30) mengubah sudut/bayangan/cahaya; label "08:42" tampil di tengah baris label; state "After 17:30" tampil sebagai label kecil di bawah slider + cahaya lebih hangat/rendah | Verifikasi makna/posisi persis "08:42" dan wujud persis state "After 17:30" (label teks? perubahan cahaya saja?) di situs asli, lalu samakan | Medium |
| 7 | Homepage | Tombol download | "Download on the Desktop App Store" button at bottom (posisi persis relatif terhadap panel tidak terekam); Fase 0 mencatat label terkait "Download for Mac · $1" ke checkout PayFlow eksternal | Tombol pill hitam di bawah panel, tengah-bawah; href "#" (tujuan tidak dibangun — URL PayFlow/App Store tidak terekam) | Verifikasi posisi persis tombol dan apakah "Download for Mac · $1" adalah elemen yang sama atau berbeda; bila URL tujuan terverifikasi, pasang tautan yang benar; checkout PayFlow tetap eksternal, tidak dibangun | Medium |
| 8 | Homepage | Kalimat demo | "The sunlight on your wall, right on your desktop" (kata "sunlight" serif italic besar) — posisi persis di halaman tidak terekam | Kalimat ditempatkan di bawah headline kiri-atas, "sunlight" serif italic besar | Verifikasi posisi persis kalimat ini di situs asli dan pindahkan bila berbeda | Medium |
| 9 | Homepage | Kiri-bawah | "A note about the demo" + tautan "Lost?" | Frasa dan tautan tampil; isi catatan tidak ada (tidak terekam); "Lost?" menaut ke /thanks/ (halaman tidak dibangun di pass ini) | Observasi ulang isi "A note about the demo" dan halaman /thanks/; bangun /thanks/ bila isinya terekam | Medium |
| 10 | Homepage | Kanan-bawah | Tautan legal kecil (teks persis tiap tautan tidak terekam) | Hanya satu tautan "Legal" → legal.html | Observasi ulang tautan legal di pojok kanan-bawah dan catat teks persis tiap tautan | Low |
| 11 | Semua halaman | Tipografi | Script Display B + Sans One (metadata OnePageGallery); heading grotesque bold, "sunlight" serif italic | Font stack sistem ("Sans One" lalu system sans; "Script Display B" lalu Georgia/serif) — font web tidak di-bundle agar file self-contained | Bila font web tersedia, pakai Script Display B + Sans One yang sebenarnya; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (media query: catatan sudut disembunyikan di bawah 1100 px, headline mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: satu viewport demo full-viewport, tanpa scrolling sections; tanpa header/hero/footer konvensional.
- Menu bar macOS palsu: system logo, "EchoShift Works", Wi-Fi, baterai, "Sat 21 June 17:30" (jam live; nilai awal = snapshot observasi).
- Kiri-atas: wordmark kecil "EchoShift Works" + headline "It's always the golden hour."
- Panel frosted-glass: label "EchoShift Works", subhead "Your new favorite way to chase the sun.", 16 thumbnail rounded-square dalam grid, dua toggle iOS "Follow the sun" / "Overcast", slider waktu draggable dengan ikon matahari dan label "Sunrise 05:17 / Sunset 21:18 / 08:42".
- Interaksi inti: drag slider mengubah sudut matahari, bayangan dinding, dan cahaya secara real-time (termasuk state "After 17:30"); klik thumbnail mengubah pola cahaya di dinding; toggle Overcast menyebarkan cahaya (bayangan memudar).
- Kiri-bawah: "A note about the demo" + "Lost?". Kanan-bawah: tautan legal. Bawah: "Download on the Desktop App Store".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Tidak ada teks yang diparafrase dan tidak ada angka/harga/tanggal yang diubah; nama pola yang tidak terekam tidak dikarang (hanya nomor).

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama untuk menutup item 1 (konflik Fase 0 vs Fase 1).
14. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 8, 9, 10, 12 (isi Legal, nama 12 pola, state awal toggle, makna "08:42", wujud "After 17:30", posisi tombol download dan kalimat demo, isi "A note about the demo" + /thanks/, teks tautan legal, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam/tanggal menu bar adalah live di situs asli; di replika dibangun sebagai jam live juga (nilai awal = snapshot observasi "Sat 21 June 17:30"). Harga $1 one-time adalah snapshot 22 Nov 2026 (dari Fase 0), bukan teks yang teramati di dalam demo.
- Checkout PayFlow eksternal (pay.payflow.example/…) TIDAK dibangun — pembelian terjadi di luar situs.
- Foto/ilustrasi dinding berhak cipta tidak disalin mentah — replika memakai gradien + bayangan CSS dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.

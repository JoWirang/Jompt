# Laporan Beda — Fieldnotes Systems (gabungan No. 1130)

Perbandingan antara situs asli (laporan inspeksi batch 186) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero letterspacing + fade-in (§8A r1) | Saat load eyebrow pink pucat dengan letterspacing sangat lebar dan headline utama tidak ada; di screenshot belakangan eyebrow rapat merah gelap dan headline hadir penuh | Fade-in 0,8 detik (stand-in §11) diterapkan ke eyebrow + headline saat load; eyebrow ditampilkan rapat merah gelap (state akhir); TIDAK ada animasi letter-spacing karena nilai letter-spacing TIDAK ada di kode + §11 | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat"; stand-in 0,8 detik didokumentasi di §11 |
| 2 | Homepage | Red section reveal/zoom (§8A r2) | Section tidak terlihat di hero, lalu memenuhi seluruh layar saat scroll berlanjut (scroll-driven) | Section merah dibangun statis dengan teks "With" / "Fieldnotes Systems GUIDE" sebagai teks biasa; zoom container video 0,3 dtk terminal-only TIDAK dipakai; teks baked ke file video teaser di situs asli, bukan DOM + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 3 | Homepage | Steps scroll-spy (§8A r3) | Langkah aktif berubah merah saat halaman buku bergulir — "LEARN" → "THINK" → "SKETCH" → "PRODUCE" merah bergantian; "DESIGN" tidak pernah tertangkap merah | Daftar sticky + JS scroll-spy, transisi warna 200 ms (fill §8A); mekanisme diterapkan ke kelima langkah termasuk DESIGN sesuai anchor yang terkonfirmasi; DESIGN dicatat tidak pernah tertangkap merah di observasi + §11 | Tidak — §8A r3 Terverifikasi, 200 ms |
| 4 | Homepage | Hover "GET THE BOOK" (§8A r4) | Pill putih ber-outline merah dengan teks merah → pill merah solid dengan teks putih | Hover swap putih→merah solid, instan tanpa transisi (0 dtk terminal-only) + §11 | Tidak — §8A r4 BELUM, durasi "tidak tercatat" |
| 5 | Homepage | Marquee strip (§8A r5) | Strip terlihat dalam satu posisi yang jelas saja; tidak ada posisi kedua yang tertangkap dalam satu load | Strip dibangun statis, terpotong di tepi kanan seperti yang teramati; Ticker speed 100 terminal-only tanpa konversi detik absolut + §11 | Tidak — §8A r5 BELUM, durasi "tidak tercatat" |
| 6 | Homepage | PDF slideshow (§8A r6) | Panah "‹" "›" dan dot "1" "2" "3" "4" tidak diklik; tidak ada pergantian slide yang tertangkap | Slide pertama statis (cover) dengan panah dan dot data-dead; slideshow manual-only + spring terminal-only didokumentasi + §11 | Tidak — §8A r6 BELUM, durasi "tidak tercatat" |
| 7 | Homepage | TOC accordion (§8A r7) | Baris "Introduction +", "Capital Letters +" dan sejenisnya tidak diklik; tidak ada ekspansi yang tertangkap | Baris dibangun tertutup dengan "+" data-dead; spring terminal-only didokumentasi + §11 | Tidak — §8A r7 BELUM, durasi "tidak tercatat" |
| 8 | Homepage | Entri TOC di gambar | "Disclaimer P.002" … "Choosing a Glyphset to Work With P.033" (teks di dalam gambar) | Dibangun sebagai daftar teks, dikutip apa adanya + §11 | Tidak |
| 9 | Homepage | Diagram anatomi huruf | Label di dalam gambar ("Ascender", "Cap height", "x-height", dst.) | Dibangun sebagai kotak diagram dengan daftar label verbatim + §11 | Tidak |
| 10 | Homepage | Klik "GET THE BOOK" (header) | Scroll ke anchor "#get-the-book", menampilkan "KICKSTART YOUR FONT DESIGN JOURNEY" dan slideshow "DIGITAL PDF" | Tombol header menaut ke #get-the-book; tombol "GET THE BOOK" lain di halaman menaut ke anchor yang sama + §11 | Tidak |
| 11 | Homepage | Header | "Fieldnotes Systems" / "How To Design Fonts?" / "GET THE BOOK" | Dibangun sama persis; "How To Design Fonts?" data-dead (BELUM TERAMATI) + §11 | Tidak |
| 12 | Homepage | Footer | "PAYMENT METHODS", "Credit Card", "PayPal", "Stripe", "Fieldnotes Systems TYPE", "Straight from the Fieldnotes Systems!", "hello@fieldnotessystems.example", "blazetype.eu", "WEBSITE", "Made in Framer", "Built and Designed by Paul", "Back to Top ↑", "©2023 Fieldnotes Systems Type", "All Rights Reserved", monogram "B" merah raksasa | Dibangun sama persis; "Back to Top ↑" data-dead (BELUM TERAMATI) + §11 | Tidak |
| 13 | Homepage | Banner/popup | Tidak ada banner cookie, tidak ada popup | Tidak ada yang dibangun + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero letterspacing + fade-in (r1, Terverifikasi): spring asli (stiffness 400 / damping 80) tanpa durasi ms tetap, dan TIDAK ADA nilai letter-spacing di kode — build memakai stand-in hero fade 0,8 detik (§11); §8A tetap 'tidak tercatat'; tidak ada animasi letter-spacing di build.
- Red section reveal (r2, BELUM): scroll-driven, zoom tidak terverifikasi visual — section dibangun statis; teks "With / Fieldnotes Systems GUIDE" baked ke file video teaser di situs asli (bukan DOM), di build ditampilkan sebagai teks + §11; zoom 0,3 dtk terminal-only tidak dipakai.
- Steps scroll-spy (r3, Terverifikasi, 200 ms): dibangun dengan JS scroll-spy + transisi 200 ms; DESIGN tidak pernah tertangkap merah di observasi, dicatat apa adanya + §11.
- Hover "GET THE BOOK" (r4, BELUM): colour swap — dibangun instan tanpa transisi (0 dtk terminal-only); §8A tetap BELUM.
- Marquee strip (r5, BELUM): hanya satu posisi tertangkap — dibangun statis; Ticker speed 100 terminal-only tanpa konversi detik absolut + §11.
- PDF slideshow (r6, BELUM): panah dan dot TIDAK diklik — dibangun statis (slide pertama), panah dan dot data-dead + §11.
- TOC accordion (r7, BELUM): baris TIDAK diklik — dibangun tertutup, data-dead + §11.
- Video teaser section merah: file video tidak tersedia sebagai aset — teks "With / Fieldnotes Systems GUIDE" dibangun sebagai teks, section dibangun statis + §11.
- Gambar halaman buku (cover, spread ligature, bezier paths, variable fonts, stroke endings): tidak tersedia sebagai aset — dibangun sebagai placeholder bingkai abu-abu membulat dengan cover merah; label diagram anatomi dikutip verbatim sebagai daftar teks + §11.
- Tujuan klik "How To Design Fonts?", "GET IT NOW", link "here" ("Physical product available (French) here"), dan "Back to Top ↑": BELUM TERAMATI (tidak diklik) — dibangun data-dead + §11.

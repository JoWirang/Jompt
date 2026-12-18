# Laporan Beda — Replika mateocruztwo.example (808)

- **URL asli:** https://mateocruztwo.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL 1/5 (§8A: r1 Terverifikasi; r2, r3, r4, r5 BELUM)

## Ringkasan

Build mereplika homepage mateocruztwo.example (navigasi raksasa + visual hero, grid portofolio dua kolom, footer) dan halaman Logofolio sebagai view terpisah dalam file yang sama. Tiga kartu video yang tampil "Unable to play media" dibangun sebagai placeholder hitam berlabel.

## Perbedaan build vs spesifikasi

1. **Hero fade-in 0,6 detik.** Visual hero dibangun dengan fade-in opacity 0,6 detik (nilai terukur terminal, r1).
2. **Tiga kartu video — placeholder hitam.** Kartu "Audio visualizer", "Unlock the chinese inbound market", dan "Audio to video converter" dibangun sebagai kotak hitam berlabel "Video placeholder — Unable to play media", sesuai tampilan di browser observasi. Artwork asli kartu-kartu itu tidak terlihat dan tidak dikarang.
3. **Ganti visual hero antar kunjungan (r2, BELUM) tidak dibangun.** Build memakai satu visual hero (mockup ponsel dengan teks Cina + Inggris dari laporan); pergantian antar kunjungan tidak direplika karena changeover-nya tidak tertangkap.
4. **Reveal kartu (r3, BELUM) tidak dibangun.** Kartu portofolio tampil statis; tidak ada animasi reveal saat scroll.
5. **Hover nav "portfolio" (r4, BELUM).** Build mengikuti observasi: tanpa perubahan terlihat saat hover. Kode situs memakai translateX(20px) 0,5 detik + warna aksen — dicatat dua arah di §11, tidak direkonsiliasi.
6. **Scroll lompat ke #portfolio.** Build melompat ke section portofolio pada scroll pertama, sesuai observasi "scrolling once jumps to the #portfolio anchor".
7. **Visual hero dan artwork kartu.** Gambar/video asli tidak disertakan (tanpa aset eksternal); diganti placeholder berlabel [GAMBAR] dengan warna bernama. Teks di dalam artwork kartu dikutip apa adanya, termasuk teks terpotong ("NEXT W... EPISODE", "ERTURE", "Golden Ga...") yang tidak dilengkapi.
8. **Halaman Logofolio.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat kartu "Logofolio" diklik; "← Back" kembali ke homepage).
9. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk typo "Dribble", angka statistik di artwork kartu, dan teks Cina + Inggris di mockup ponsel hero.
- Urutan section, lima kartu portofolio beserta kategori, dan isi halaman Logofolio sesuai §6–§7 spesifikasi.
- Hero fade-in opacity 0,6 detik — sesuai §8A dan inspeksi terminal.

## Yang tidak diverifikasi

- Durasi r2, r3, r4, r5 tetap "tidak tercatat".
- Artwork asli tiga kartu video tidak terlihat ("Unable to play media").
- Tujuan tautan "store", "About", "Contact" tidak tercatat.

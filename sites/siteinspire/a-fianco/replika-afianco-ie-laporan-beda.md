# Laporan Beda — A Craft Cohort Lab (gabungan No. 511)

Perbandingan antara situs asli (laporan inspeksi batch 63) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Fade teks saat load | Semua teks mulai sangat pucat lalu fade ke hitam | Fade opacity 1 detik cubic-bezier(.645,.045,.355,1) saat load | Tidak |
| 2 | Homepage | Blob hitam tengah | Video loop (blob-loop.mp4), bentuk perlahan morph (bulat ke pir/bunga) + bergeser sedikit | Bentuk blob statis (CSS border-radius) + animasi morph lambat stand-in 12 detik | Tidak — durasi asli "tidak tercatat"; nilai build adalah stand-in yang diungkap |
| 3 | Homepage | Ganti headline saat scroll | Headline pertama bergulir pergi, headline kedua slide masuk | Scroll melewati ambang mengganti slide aktif dengan fade 1 detik cubic-bezier(.645,.045,.355,1) | Tidak |
| 4 | Homepage → Wine | Ganti halaman | Transisi a page-transition library 0,3 detik; blob sebentar abu-abu dan berbentuk bunga (isi video) | Fade antar tampilan 0,3 detik; momen blob abu-abu/bunga tidak direplika | Tidak — momen blob adalah isi video |
| 5 | Homepage | Hover nav "Wine" / "About" | Tidak ada perubahan warna atau ukuran | Nav tanpa efek hover | Tidak |
| 6 | Wine | Filter | "Sparkling" (pill hitam), "Calabrian White", "Other White from the South", "White from the North", "White from the [terpotong]" | Empat filter pertama dibangun; filter kelima tidak dibangun | Tidak — filter kelima terpotong (§12) |
| 7 | Wine | Daftar Sparkling | 8 baris, angka telanjang tanpa simbol mata uang (36–72) | Sama, verbatim, angka tanpa simbol mata uang | Tidak |
| 8 | Wine | Daftar Calabrian White | 6 baris, angka 36–46; baris "Fatto coi Piedi \| BD" / "46" terpotong | 6 baris dibangun; "Fatto coi Piedi \| BD" / "46" apa adanya, tanpa melengkapi | Tidak — baris terpotong (§12) |
| 9 | Semua | Headline kedua | "Italian sourced wines and seasonal food that makes the wine shine." | Dibangun verbatim sebagai slide kedua | Tidak |
| 10 | Semua | Headline kedua versi laporan pertama | "Italian sourced, natural and low intervention wines paired with unfussy but considered food." — SALAH | Tidak ada di build (§12 saja) | Tidak — kutipan salah |
| 11 | Semua | Footer | Tidak ada footer yang terlihat | Tidak ada footer di build | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Blob video loop: diganti bentuk CSS + animasi morph stand-in 12 detik yang diungkap di sini, di §11 spesifikasi, dan di komentar CSS build; §8A baris 2 tetap "tidak tercatat".
- Momen blob abu-abu/berbentuk bunga saat ganti halaman: isi video, bukan CSS — tidak direplika; transisi halaman hanya fade 0,3 detik.
- Filter kelima dan kelanjutan baris "Fatto coi Piedi": terpotong di tepi screenshot, tidak teramati, tidak dibangun.
- Headline kedua versi laporan pertama: salah, hanya dicatat di §12, tidak dibangun.
- Durasi hover nav: tidak ada aturan :hover di CSS situs; nav dibangun tanpa efek hover.
- Wadah .cycle 0,7 detik adalah transisi wadah, bukan durasi fade slide (1 detik) — dicatat di §11 spesifikasi agar tidak tertukar.

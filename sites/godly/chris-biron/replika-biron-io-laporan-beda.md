# Laporan Beda — Julian Weber One (gabungan No. 788)

Perbandingan antara situs asli (laporan inspeksi batch 118) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "INDEX" kiri, "INFO" kanan, mungil putih di latar hitam | Dibangun apa adanya; "INFO" membuka view /about | Tidak |
| 2 | Homepage | Heading (§8A r1) | "Julian Weber One," "Visual Designer" — slide/fade masuk saat load | Dibangun apa adanya; heading slide 3 detik + intro fade 1 detik (delay 0,5 detik) (fill terminal) | Tidak — fill diterapkan |
| 3 | Homepage | Intro | "Julian Weber One is an independent Visual Designer based in London. He combines raw aesthetics with refined interactions to create memorable digital experiences*" — paragraf pinned serif abu pucat | Dibangun apa adanya, pinned (sticky) | Tidak |
| 4 | Homepage | Kata layanan (§8A r3) | Kata berganti per scroll: WEBSITES → INTERFACES → SOFTWARE → APPS → ECOMMERCE (di samping asterisk) | Dibangun sebagai scroll-spy text swap JS asli dengan 5 kata yang teramati; ganti kata keluar+masuk 0,666 detik, asterisk rotate 0,666 detik ease-in-out (fill terminal) | Tidak — fill diterapkan |
| 5 | Homepage | Strip proyek (§8A r2) | Gambar proyek bergeser sideways karena scroll vertikal | Dibangun sebagai strip horizontal yang digeser JS mengikuti rasio scroll (scroll-driven, tanpa durasi) | Tidak — §8A r2 BELUM |
| 6 | Homepage | Label proyek | Hanya "FNATIC, 2018-2020" tertangkap penuh (di atas kaos oranye "FNATIC"); label lain hanya sebagian ("DA", "019") | Kartu "FNATIC, 2018-2020" dibangun penuh; kartu lain memakai placeholder berlabel tanpa mengarang nama proyek | Tidak |
| 7 | Homepage | Teks dalam gambar proyek | Teks Alec Doherty, Everpress/ICON, Bienvenue 2019, Dark Studio, Icon Printing, GROWX, synth (lihat spec §7) | Dikutip di dalam placeholder [GAMBAR …] masing-masing kartu, verbatim seperti terlihat | Tidak |
| 8 | Homepage | Intro pinned (§8A r4) | Intro tetap pinned saat gambar meluncur menutupinya | Intro dibangun sticky/pinned; durasi tidak diklaim | Tidak — §8A r4 BELUM |
| 9 | Homepage | Klik INFO (§8A r5) | Halaman hitam menjadi abu terang | "INFO" membuka view /about berlatar abu terang; durasi tidak diklaim | Tidak — §8A r5 BELUM |
| 10 | Homepage | Hover INDEX/INFO (§8A r6) | Tanpa perubahan terlihat | Tanpa perubahan visual saat hover | Tidak — §8A r6 BELUM |
| 11 | /about | Halaman kedua (INFO) | Teks biografi (terpotong di bawah frame: "…to produce web based products for"), "@julianweberone.index … over 100,000 members.", "SELECTED CLIENTS" "Google, Everpress, Fnatic, Depop, Artsy, Thread", "hello@julianweberone.example" "INSTAGRAM" "TWITTER" "LINKEDIN" | Dibangun sebagai view terpisah di file yang sama; teks dikutip sampai bagian yang terlihat, tidak dilengkapi | Tidak |
| 12 | Homepage | Footer | Tanpa footer | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Label proyek selain "FNATIC, 2018-2020" — hanya sebagian terlihat ("DA", "019"); namanya tidak dikutip dan tidak dibangun; kartu-kartu itu memakai placeholder berlabel.
- Teks INFO terpotong di bawah frame ("…to produce web based products for") — kelanjutannya tidak terlihat, tidak dilengkapi.
- Gambar proyek geser sideways (§8A r2, BELUM), intro pinned (§8A r4, BELUM), klik INFO (§8A r5, BELUM), hover INDEX/INFO (§8A r6, BELUM): efeknya dibangun, durasinya tidak diklaim karena "tidak tercatat"; nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- FILL yang diterapkan: §8A r1 — heading slide 3 detik + intro fade 1 detik (delay 0,5 detik); §8A r3 — ganti kata keluar+masuk 0,666 detik (asterisk rotate 0,666 detik ease-in-out).
- Koreksi terminal (§11): daftar kata layanan di JS situs ada 7 — "Websites", "Apps", "Identities", "Ecommerce", "Interfaces", "Installations", "Software" — termasuk "Identities" dan "Installations" yang tidak tertangkap observasi. Build memakai 5 kata yang teramati; bukan kontradiksi.
- Tidak ada stand-in durasi di situs ini.
- Gambar proyek dibangun sebagai placeholder berlabel (tanpa aset eksternal).
- Footer — situs asli tidak punya footer; tidak dibangun.
- Tampilan selain desktop — not verified, tidak dibangun.

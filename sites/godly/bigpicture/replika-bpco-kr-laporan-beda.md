# Laporan Beda — Foundry School Prime Company (gabungan No. 332)

Perbandingan antara situs asli (laporan inspeksi batch 27 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Abu-abu pucat/off-white, header tetap | Latar abu-abu pucat, header tetap | Tidak |
| 2 | Homepage | Header | "Foundry School Prime Company" / "We share" / "Our pleasure" / "Creativity_agency" / "HOME" / "PROJECTS" / "CONTACT" / "Offline_marketing" / "Seoul,Korea" (ikon globe kecil di label lokasi) | Sama, verbatim; ikon globe sebagai lingkaran outline CSS | Tidak |
| 3 | Homepage | Hero | Gambar billboard 3D besar + strip vertikal gambar di kanan; teks "08-2018, START Foundry School Prime" / "PEOPLE BRAND" / "BIG PICTURE COMPANY" / "We share our pleasure" / "9-7, 3F/4F/5F Itaewon-ro 20-ga-gil Yongsan-gu Seoul Republic of Korea" / "Diversity breathe life into our existence, inspiring us to take the lead in shaping change." | Placeholder billboard netral + strip vertikal netral; semua teks hero verbatim; perspektif billboard dan strip bergerak mengikuti scroll (JS) | Tidak — foto asli diganti placeholder netral |
| 4 | Homepage | Word cloud | Awan kata raksasa termasuk "CAMPAGIN" (typo), bentuk pil/kapsul pucat, globe wireframe, blok papan catur | Semua 27 kata verbatim, gaya tebal membulat; blok papan catur hitam-putih dan globe wireframe sebagai bentuk CSS netral | Tidak |
| 5 | Homepage | Section lanjutan | "We are" / "creative" / "marketing" / "partner" / "atuuned to the" / "riniple" / "MISSION" / "ISION" / "N O I S S I M" (terbalik), sebagian terpotong di tepi | Sama, verbatim ("N O I S S I M" ditulis seperti ter-render) | Tidak |
| 6 | Homepage | Huruf raksasa | Huruf 3D putih sangat besar ("VISION", "MISSION", "e are", "ission") di section biru gelap, meluncur horizontal saat scroll, sebagian terpotong di tepi | Huruf raksasa putih di section biru gelap, meluncur horizontal mengikuti scroll (JS), terpotong di tepi (overflow tersembunyi) | Tidak |
| 7 | Homepage | FEATURED | "01" / "BAEMIN B" / "OOH" / "2025. 10" / "MARITHÉ AN ANNUAL OOH CAMPAIGN" / "2024. 12" / "DESCENTE" / "OOH CAMPAIGN" / "2025. 01" / "POKÉMON GO" / "2025. 02" / "HINCE" / "OOH & POP-UP" / "2025. 01" | Sama, verbatim | Tidak |
| 8 | Homepage | Daftar featured kedua | "02" / "MARITHÉ" / "AN ANNUAL OOH CAMPAIGN" / "2024.12" / "03" / "DESCENTE" / "OOH CAMPAIGN" / "2025. 01" / "04" / "POKÉMON GO" / "CAMPAIGN" / "2025. 02" / "05" / "HINCE" / "OOH & POP-UP" / "2025. 01" / "VIEW ALL" / "SCROLL DOWN" | Sama, verbatim | Tidak |
| 9 | Homepage | Loader | "LOADING 0%" saat reload (hanya "0%" tertangkap; halaman bisa dipakai lagi setelah ~10 detik) | Tidak ada loader — halaman tampil langsung | Tidak — loader adalah loading state |
| 10 | Homepage | Footer | Tidak terlihat di screenshot; hanya ada di page data | Tidak ada di build | Tidak — teks page-data hanya di §12 |
| 11 | Projects | Carousel | Carousel horizontal 7 foto proyek; aktif di tengah berwarna penuh, judul merah-oranye solid; tetangga hanya judul huruf outline, sebagian terpotong; satu scroll memindahkan (01) BAEMIN B → (02) MARITHÉ | Carousel 7 judul raksasa; aktif merah-oranye solid, tetangga outline (text-stroke) terpotong di tepi; scroll menggeser aktif (JS, mengikuti posisi scroll) | Tidak — foto asli diganti placeholder netral |
| 12 | Projects | Caption | "25Y 10M07 01—BAEMIN B OOH CAMPAIGN" (tampilan pertama); "24Y 12M01 02—MARITHÉ AN ANNUAL OOH CAMPAIGN" (setelah satu scroll) | Caption tampil untuk proyek 01 dan 02; proyek 03–07 tanpa caption (tidak terekam) | Tidak — caption yang tidak terekam tidak dikarang |
| 13 | Projects | OTHER PROJECTS | 94 entri (klien — proyek — tipe — tanggal), verbatim, termasuk "OOH&DEGITAL&VIRAL ETC" dan nama Korea | 94 entri lengkap, verbatim, di-render dari array JS | Tidak |
| 14 | Projects | Footer | "©Foundry School Prime 2023" / "+82)02 798 9248" / "hello@foundryschoolprime.example" / "credential.pdf" / "WE ARE AN ADVERTISING AGENCY SPECIALIZING IN PLANNING, PRODUCTION AND EXECUTION OF LARGE-SCALE OUTDO" (terpotong persis di situ) | Sama, verbatim, tetap terpotong | Tidak |
| 15 | Semua | Transisi halaman | Klik "PROJECTS" membuat halaman putih kosong ~6 detik sebelum Projects muncul | Berpindah instan (tampilan kedua di file yang sama) | Tidak — jeda layar kosong adalah keadaan load, bukan animasi |
| 16 | Semua | Hover nav | Highlight pil abu-abu pada "PROJECTS", "HOME" memudar menjadi putih — instan | Hover instan, tanpa transisi | Tidak |
| 17 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto asli (hero billboard, strip vertikal, foto carousel proyek, bentuk 3D, dua logo): build memakai placeholder netral abu-abu pucat; teks dan judul di atasnya direplika verbatim.
- Gambar header kecil 22 × 22 piksel (kanan atas) gagal termuat/decode di lingkungan observasi — tidak direplika di build.
- Transisi putih kosong ~6 detik: keadaan load halaman, bukan animasi — build berpindah instan.
- Footer homepage: hanya ada di page data, tidak terlihat di screenshot — hanya di §12, tidak di build.
- Durasi: gerakan scroll (hero 3D, huruf raksasa, carousel Projects) tidak punya durasi CSS — scroll-driven, JS; nilai terminal popup .4s/.3s/.7s/.5s milik popup/detail proyek, bukan scroll homepage — semua durasi §8A "tidak tercatat".

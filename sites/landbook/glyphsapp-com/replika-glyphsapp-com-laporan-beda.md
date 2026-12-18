# Laporan Beda — Vespera 32 (gabungan No. 1041)

Perbandingan antara situs asli (laporan inspeksi batch 169) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero artwork auto-cycle (§8A r1) | Berubah dari face-interpolation ("fearfulFace.ss01", "150", "159") ke "Abrazo" Bézier antar screenshot satu load, tanpa scroll/navigasi | Dibangun: dua varian load 1 berganti otomatis dengan fade 0,4 detik ease (nilai terukur); interval 6 detik per varian adalah stand-in, dinyatakan di §11 | Tidak — fade terukur, interval stand-in sudah didokumentasikan |
| 2 | Homepage | Hero artwork beda tiap load (§8A r4) | Load 2 / reload final menampilkan kaligrafi Arab ("kaf-ar.init" / "kaf-ar.init.elongated") | TIDAK dibangun; build hanya dua varian load 1 + §11 | Tidak — BELUM, konten berbeda antar load |
| 3 | Homepage | Kontrol pause hero (§8A r6) | Simbol pause kecil di tepi kanan hero; tanpa gerak tertangkap | TIDAK dibangun sebagai tombol berfungsi + §11 | Tidak — BELUM |
| 4 | Homepage | Hover "Learn" (§8A r2) | Underline muncul | Underline saat hover dibangun (tanpa gerak) + §11 | Tidak — BELUM |
| 5 | Homepage | Hover "Get Vespera 32" (§8A r3) | Tanpa perubahan terlihat | Tanpa efek hover di build + §11 | Tidak — BELUM |
| 6 | Homepage | Section fitur (§8A r5) | Tampil saat scroll | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 7 | Homepage | Header | "Vespera 32 4", "Learn", "Forum", "News", "Events", "Get Vespera 32", "EN" | Dibangun apa adanya; "Learn" membuka view halaman kedua, tautan lain data-dead + §11 | Tidak |
| 8 | Homepage | Harga + Pricing | "$99" sekali bayar, upgrade "$49"/"$99", "Single license" "$249", "Schools & universities", "Students", "Vespera 32 4 for Students" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Testimoni | Nama-nama "Anselm Varnholt", "Hedda", "Amelia Gorst", "Dalia", "Irida", "Noelle", "Selma", "Gisela", "Maren", "Jorun", "Rhea" | Dibangun sebagai daftar nama | Tidak |
| 10 | Homepage | Footer | "Learn", "Tutorials", "Handbook", "Forum", "Blog", "Learn Vespera 32", "Pricing", "Get Vespera 32", "Download the app", "Vespera 32 App", "© 2025 Vespera 32" | Dibangun apa adanya; tautan data-dead kecuali "Learn" + §11 | Tidak |
| 11 | Learn | Halaman kedua | Daftar tutorial + versi Vespera 32 4.5 s.d. Vespera 32 2, "The best font editor" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Varian artwork load 2 / reload final (kaligrafi Arab): konten berbeda antar load (§8A r4, BELUM) — tidak dibangun; hanya dua varian load 1 yang dibangun.
- Kontrol pause hero (§8A r6, BELUM): tanpa gerak tertangkap — tidak dibangun sebagai tombol berfungsi.
- Hover (r2, r3) dan reveal saat scroll (r5): BELUM — hover "Learn" hanya underline statis, tanpa animasi reveal di build.
- H1 terminal "Create fonts. Love the process." berbeda dengan teks hero di screenshot ("Create pictos." / "Love the process.") — build mengikuti screenshot; perbedaan dicatat di §11 spec/prompt.
- Stand-in berangka di build ini: interval pergantian varian hero 6 detik (bukan nilai terukur; fade 0,4 detik ease adalah nilai terukur). Dinyatakan di §11 spec/prompt.

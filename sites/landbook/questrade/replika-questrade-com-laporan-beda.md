# Laporan Beda — Freja Lind Press (gabungan No. 285)

Perbandingan antara situs asli (laporan inspeksi batch 17) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Video layar penuh diputar terus-menerus (frame berubah) | Placeholder berlabel tanpa pemutaran | Tidak — video asli tidak tersedia |
| 2 | Homepage | Marquee highlight | Item bergeser posisi antar tangkapan (menggulir) | Marquee CSS menggulir (kecepatan placeholder) | Tidak — kecepatan asli "tidak tercatat" |
| 3 | Homepage | Carousel auto-advance | Tab 1 "Trade with conviction" terpilih, lalu tab 4 "Fast-track your goals" terpilih tanpa klik | Auto-advance JS berurutan tab 1→2→3→4 (interval placeholder) | Tidak perlu diperbaiki — urutan lompat 1→4 yang teramati dicatat; urutan berurutan di build adalah placeholder |
| 4 | Homepage | Tab 4 "Fast-track your goals" | Nama tab tercatat; isi panel tidak tercatat | Panel placeholder berlabel | Tidak — isi tidak tercatat, tidak dikarang |
| 5 | Homepage | Tab perbandingan Features / Bonuses | Hanya tabel Pricing yang tercatat | Panel Features dan Bonuses placeholder berlabel; tabel Pricing lengkap | Tidak — isi tab lain tidak tercatat, tidak dikarang |
| 6 | Homepage | Carousel video "Where ambition is unlocked" | Tombol "Go to slide 1"–"Go to slide 6" terlihat; pergantian slide tidak diuji | Placeholder video + 6 tombol inert | Tidak — pergantian slide tidak diuji saat observasi |
| 7 | Homepage | Hover "Trade" / "Invest" | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 8 | Homepage | Banner cookie | Ada di kiri bawah pada kedua load, dibiarkan tanpa disentuh | TIDAK ada di build; teks hanya di §12 spesifikasi | Tidak — banner tidak pernah direplika di build |
| 9 | Pricing & Fees | Teks "Options" | Terpotong ("Cashback for Freja Lind Press Plus subsc…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 10 | Pricing & Fees | "Save on currency conversion" | Terpotong ("with no for…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 11 | Footer | Disclaimer kontes | Terpotong ("reached the age of majo…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 12 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero dan video carousel: diganti placeholder berlabel; tidak ada pemutaran video di build.
- Isi panel tab 4 "Fast-track your goals" dan tab perbandingan Features/Bonuses: tidak tercatat di laporan — diganti placeholder berlabel, tidak dikarang.
- Kecepatan marquee dan interval auto-advance carousel di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Banner cookie: teksnya hanya ada di §12 spesifikasi; tidak direplika di build sesuai aturan.

# Laporan Beda — Rivulet Ceramics Nine (gabungan No. 309)

Perbandingan antara situs asli (laporan inspeksi batch 22) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Video/foto troli bagasi berisi kotak-kotak "Rivulet Ceramics Nine" di dalam lift; posisi berubah sedikit antar tangkapan, konsisten dengan video yang diputar | Placeholder berlabel dengan gerakan geser halus (placeholder implementasi video) — tanpa pemutaran video | Tidak — video asli tidak tersedia; durasi/kecepatan asli "tidak tercatat" |
| 2 | Homepage | Hero | Pertama kali memuat buram (kayu cokelat), setelah reload tajam | Placeholder selalu tajam | Tidak — load buram adalah kondisi lingkungan, bukan animasi |
| 3 | Homepage | Bilah atas | "< NEW PARTY 26 COLLECTION \| SHOP NOW >" — tidak ada gerakan; tanda "<" ">" tidak diklik | Statis; tanda "<" ">" ditampilkan tanpa fungsi | Tidak |
| 4 | Homepage | Hover "SHOP" | Tidak ada dropdown atau perubahan; mungkin terhalang overlay cookie | Tautan statis (data-dead) | Tidak — tidak terverifikasi saat observasi |
| 5 | Homepage | Gambar saat scroll | Placeholder abu-abu, lalu foto ter-decode | Placeholder berlabel statis | Tidak — load, bukan animasi |
| 6 | Homepage | Footer | Hanya ada di data halaman; tidak tercapai dalam tangkapan layar | TIDAK direplika di build (hanya §12 spesifikasi) | Tidak — sesuai aturan: teks data halaman saja tidak masuk build |
| 7 | Homepage | Cookie banner | Muncul setelah reload, halaman meredup | TIDAK direplika di build (hanya §12 spesifikasi) | Tidak — banner tidak pernah direplika |
| 8 | Homepage | Bagian belanja | Daftar panjang tautan "SHOP ..." (beberapa terpotong) | Semua label yang tercatat ditampilkan; yang terpotong tetap terpotong | Tidak |
| 9 | Our Story | Teks cerita merek | "BRITISH STYLE WITHOUT COMPROMISE" + 2 paragraf | Lengkap, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero: diganti placeholder berlabel dengan gerakan geser halus sebagai placeholder implementasi; video asli tidak tersedia dan tidak ada timing frame yang terukur.
- Semua foto produk/koleksi: diganti placeholder berlabel.
- Footer: tidak direplika karena hanya ada di data halaman (tidak terlihat di layar saat observasi).
- Cookie banner: tidak direplika (aturan keras).
- Durasi/kecepatan gerakan placeholder hero di build adalah placeholder implementasi (durasi asli "tidak tercatat").

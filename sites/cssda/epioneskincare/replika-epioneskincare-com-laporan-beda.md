# Laporan Beda — Cedar & Linen North (gabungan No. 628) — PARTIAL

Perbandingan antara situs asli (laporan inspeksi batch 86) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Film scroll-driven | Botol berotasi, tutup terangkat, pump muncul, botol berputar ke label belakang; scroll balik membalik urutan | Sequence scroll-linked: frame berganti mengikuti posisi scroll (botol → tutup terangkat → pump → label belakang); tanpa durasi | Tidak — §8A Terverifikasi, "tidak tercatat"; tidak ada stand-in durasi (§11) |
| 2 | Homepage | Hover "Shop the set · $3,008.00" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover; klik membuka view kedua (koleksi) | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Shop" | Tidak ada perubahan terlihat; tidak ada dropdown | Tanpa perubahan saat hover; klik membuka view kedua | Tidak — §8A BELUM |
| 4 | Homepage | Header fixed | Header tetap fixed | Header dibangun fixed | Tidak — §8A BELUM |
| 5 | Homepage | Area ingredient blur | Blur / tidak terbaca (rendering, bukan animasi) | Hanya judul "One pump, twice a day." + placeholder berlabel; isi tidak dikarang | Tidak — §8A BELUM; isi tidak teramati (§12) |
| 6 | Homepage | Hero + H1 | "Clinical skincare", "by Dr. Simon Ourian", "The Signature Series · Beverly Hills", "Shop the set · $3,008.00", "or shop single serums", "Vegan, cruelty-free and fragrance-free. Free US shipping over $50." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Gift box | "All eight. One gift box.", "$3,008.00", "$881.00 less than all eight", "Add to bag" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Label botol | "RESTORATION SERUM" | Dibangun apa adanya pada frame film | Tidak |
| 9 | Homepage | Cookie strip | Bar putih bawah; "CUSTOMIZE" / "REJECT ALL" / "ACCEPT ALL" tidak diklik; menutupi "The S…", "Step 4 · Morning", tombol "Add to bag" sebagian | Tidak dibangun (§12 saja) | Tidak — banner cookie tidak pernah dibangun |
| 10 | Homepage | Section tengah terlewat | Beberapa section tengah tidak tertangkap teksnya (film di-pin sangat panjang) | Tidak dibangun | Tidak — teks tidak tertangkap (§12, PARTIAL) |
| 11 | Koleksi | Kontradiksi mata uang | Homepage "$3,008.00" vs koleksi SAR (Hydration 457.00 SAR, Pore Minimizing 172.00 SAR, Flawless 743.00 SAR, Restoration 553.00 SAR) | Keduanya dibangun apa adanya di view masing-masing; tidak direkonsiliasi | Tidak — kontradiksi dicatat §11 |
| 12 | Koleksi | 12 produk | Hanya baris pertama terlihat (4 serum); 8 produk lain tidak terlihat namanya | Hanya 4 serum baris pertama yang dibangun | Tidak — produk lain tidak teramati (§12) |
| 13 | Koleksi | Intro + filter | Intro Signature Series lengkap; "Filter: Availability", "Sort by: Featured", "12 products" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "Occasional notes on routines and new formulas. No spam.", "© 2026, Cedar & Linen North Skincare", "Powered by Ankord Media", tautan legal | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Film scroll-driven (§8A baris 1, Terverifikasi, "tidak tercatat"): canvas + JS scroll, tanpa durasi CSS — build memakai pergantian frame mengikuti scroll, tanpa durasi; tidak ada stand-in.
- Kontradiksi mata uang (§11): "$3,008.00" di homepage vs harga SAR di koleksi — keduanya dicatat dan dibangun apa adanya, tidak direkonsiliasi.
- Curl 403 parent (bot protection) — observasi browser tetap sah; inspeksi terminal tidak mengulang 403 (HTTP 200, 192.596 B) — dicatat §11.
- Section tengah terlewat + area ingredient blur + 8 produk koleksi lain tidak teramati — tidak dibangun / tidak dikarang (PARTIAL).
- Cookie strip tidak dibangun — teksnya hanya di §12.
- Botol/foto produk asli tidak bisa dipakai — build memakai placeholder berlabel.

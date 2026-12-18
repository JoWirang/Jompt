# Laporan Beda — Sable Goods 38 (gabungan No. 315)

Perbandingan antara situs asli (laporan inspeksi batch 23) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | Berputar: "BLACK FRIDAY \| UP TO 40% OFF SITEWIDE" ↔ "$80 OFF $400+ \| $120 OFF $560+ \| $200 OFF $800+ \| $640 OFF $1600+" | Rotasi JS antar kedua pesan (interval placeholder) | Tidak — interval asli "tidak tercatat" |
| 2 | Homepage | Hero pil ("BLACK" / "FRIDAY" / "UP TO" / "40% OFF") | "FRIDAY" dan "40% OFF" pil terisi putih, "BLACK" dan "UP TO" pil bergaris; susunan identik pada kedua load, tidak ada slide yang terlihat berubah | Susunan pil statis (terisi vs bergaris) | Tidak — tidak ada gerakan yang teramati |
| 3 | Homepage | Hover "SHOP" | Kata berubah menjadi biru saat di-hover; tidak ada menu dropdown yang terbuka | Warna biru saat hover (CSS), tanpa dropdown | Tidak |
| 4 | Homepage | Hover produk "24 Jeans" | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 5 | Homepage | Harga "24 Jeans" | "$160.00 USD" seperti di data halaman, terpotong di beberapa tempat | Dicatat apa adanya ("$160.00 USD") | Tidak — tidak dilengkapi |
| 6 | Homepage | Gambar story | Pada satu tampilan tengah scroll masih memuat (gradien hijau gelap), termuat pada tampilan berikutnya | Placeholder berlabel langsung (tanpa efek memuat) | Tidak — tampilan load bukan animasi yang didokumentasikan |
| 7 | Homepage | Foto hero dan produk | Foto asli (pria berknit cokelat, pria berjas hitam, foto produk berlatar abu-abu pucat) | Placeholder berlabel | Tidak — foto asli tidak tersedia |
| 8 | Homepage | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 9 | Semua | Scroll fade-in | Tidak ada fade yang terlihat; bagian sudah ada saat di-scroll ke sana | Tidak ada efek fade di build | Tidak |
| 10 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto produk, dan gambar story: diganti placeholder berlabel; tidak ada foto asli di build.
- Interval rotasi bar pengumuman di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Harga "24 Jeans" berasal dari data halaman dan terpotong di beberapa tempat; dicatat apa adanya, tidak dilengkapi.

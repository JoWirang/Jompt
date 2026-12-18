# Laporan Beda — Bramble & Oak Craft (gabungan No. 313)

Perbandingan antara situs asli (laporan inspeksi batch 23) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | Berputar: "Black Friday: 30% Off Sitewide \| New arrivals + Extra 30% off sale." ↔ "Shop New Arrivals" | Rotasi JS antar kedua pesan (interval placeholder) | Tidak — interval asli "tidak tercatat" |
| 2 | Homepage | Kotak lokasi pengiriman (gate) | Muncul saat pertama tiba ("WELCOME / Please select your shipping location / Shipping To: Saudi Arabia / SAR") | TIDAK ada di build; teks hanya di §12 spesifikasi | Tidak — gate tidak pernah direplika di build |
| 3 | Homepage | Foto produk "Black Friday Picks" | Pertama tampil sebagai kotak abu-abu kosong, baru muncul setelah di-scroll dan ditunggu (lazy-load / skeleton) | Placeholder berlabel langsung (tanpa kotak abu-abu, tanpa efek load) | Tidak — tampilan load bukan animasi yang didokumentasikan |
| 4 | Homepage | Hover "Women" | Submenu tetap tertutup, tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 5 | Homepage | Hover tile "John Hairy - Green" | Tidak ada perubahan yang terlihat (tidak ada pergantian gambar, tidak ada quick-add) | Tidak ada perubahan | Tidak |
| 6 | Homepage | Panah carousel baris produk | Panah kiri nonaktif dan panah kanan terlihat; panah tidak dipakai, pergantian tidak diuji | Panah ditampilkan inert | Tidak — pergantian tidak diuji saat observasi |
| 7 | Homepage | Banner cookie | Ada di bagian bawah, dibiarkan tanpa disentuh | TIDAK ada di build; teks hanya di §12 spesifikasi | Tidak — banner tidak pernah direplika di build |
| 8 | Homepage | Form newsletter | Label terlihat "Last name*"; data halaman berbunyi "Last ame" | Build memakai "Last name*" (bentuk terlihat); varian data halaman hanya di §12 | Tidak — build mengikuti bentuk yang terlihat |
| 9 | Homepage | Navigasi utama | Data halaman menampilkan "Translation missing: en.accessibility.navigation" | Tidak ada di build (hanya §12) | Tidak — teks data halaman tidak masuk ke build |
| 10 | Homepage | Harga | Dalam SR setelah geo-confirmation (sebelumnya euro, footer "SHIPPING TO: Italy / EUR") | Harga SR; keadaan sebelum konfirmasi hanya dicatat di §12 | Tidak |
| 11 | Our story | Video halaman | Kedua video menampilkan "Unable to play media." (kondisi lingkungan) | Placeholder berlabel tanpa pemutaran | Tidak — video asli tidak tersedia |
| 12 | Our story | Teks halaman | Beberapa paragraf terpotong ("more than just footwe…", "personal style,…", "contribute to a cle…", "patented reu…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 13 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto produk, dan video halaman Our story: diganti placeholder berlabel; tidak ada pemutaran video di build.
- Kotak lokasi pengiriman dan banner cookie: teksnya hanya ada di §12 spesifikasi; tidak direplika di build sesuai aturan.
- Interval rotasi bar pengumuman di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Teks yang terpotong dalam laporan tetap terpotong; tidak dilengkapi.

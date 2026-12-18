# Laporan Beda — Sable Goods Collective (gabungan No. 314)

Perbandingan antara situs asli (laporan inspeksi batch 23) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero film still ("Watch The Chase") | Foto still film layar penuh; frame yang sama pada kedua load, tidak ada pemutaran atau gerakan | Placeholder berlabel tanpa pemutaran | Tidak — film asli tidak tersedia |
| 2 | Homepage | "LATEST RELEASES" | Slider empat produk, semuanya "1,718 SR"; slider tidak bergerak | Keempat produk ditampilkan statis | Tidak — tidak ada gerakan yang teramati |
| 3 | Homepage | Hover "Sage Glaze O2" | Nama produk digarisbawahi saat di-hover; tidak ada pergantian gambar | Garis bawah saat hover (CSS), tanpa pergantian gambar | Tidak |
| 4 | Homepage | Hover "Menu" | Tidak ada drawer yang terbuka, tidak ada perubahan yang terlihat | Tidak ada perubahan; tautan menu (data halaman saja) tidak masuk ke build | Tidak — menu hanya data halaman (§12) |
| 5 | Homepage | Harga produk | Live di situs: "1,718 SR" (rilisan terbaru); agen katalog (API) mencatat IDR 8,788,000.00 / 9,809,000.00 | Build memakai harga live "1,718 SR"; harga IDR hanya di §12 spesifikasi | Tidak — build mengikuti harga live yang teramati |
| 6 | Homepage | Foto produk dan tile kategori | Foto asli berlatar krem (still life hijau/oranye, kacamata di atas piala perak, adegan 3D kuning) | Placeholder berlabel | Tidak — foto asli tidak tersedia |
| 7 | Homepage | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 8 | About | Teks halaman | Beberapa paragraf terpotong ("pursuit of the extraordinary. Every…", "Each release is…", "one rooted in p…", "They are objects o…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 9 | About | "MICROFACTORY" | "The Sable Goods Collective MicroFactory in Helsinki, Finland, sets a new standard for localised, high-end eyewear" [terpotong] | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 10 | Semua | Animasi | 0 Terverifikasi / 5 BELUM — situs jujur statis | Tidak ada gerakan di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Film pendek hero dan foto produk: diganti placeholder berlabel; tidak ada pemutaran video di build.
- Tautan menu: hanya ada di data halaman, tidak ada drawer yang terlihat — tidak masuk ke build, hanya dicatat di §12.
- Harga IDR dari agen katalog: data API, bukan observasi live — tidak dipakai di build, hanya dicatat di §12.
- Teks yang terpotong dalam laporan tetap terpotong; tidak dilengkapi.

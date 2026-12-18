# Laporan Beda — Pebble Craft East (gabungan No. 325)

Perbandingan antara situs asli (laporan inspeksi batch 25 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel hero | Slide berubah antar load (slide 1: pria berbaju hitam, dinding pucat; slide 2: pria berblazer cokelat muda membaca buku di jembatan, "Unparalleled Versatility for Home, Office and World" + tombol "Shop Now"); tidak ada pergantian otomatis saat menonton satu load | Dua slide; slide 1 tampil awal, panah kanan mengganti ke slide 2 (dan kembali); tanpa pergantian otomatis | Tidak — pergantian teramati antar load, panah adalah kontrolnya |
| 2 | Homepage | Jam live New York | "NEW YORK, NY" + jam live "12:00 AM" pada tangkapan (cocok dengan waktu New York saat kunjungan) | Jam JS nyata (zona America/New_York), diperbarui tiap detik | Tidak — nilai tangkapan adalah nilai saat kunjungan |
| 3 | Homepage | Band "Pebble Craft East" oranye-merah | Raksasa, terpotong di bawah hero, terlihat pada kedua load | Band oranye-merah dengan "Pebble Craft East" besar, terpotong di bawah hero | Tidak |
| 4 | Homepage | Menu SHOP saat hover | Tidak ada dropdown yang terlihat pada kedua hover (item menu hanya di struktur halaman, §12) | "SHOP" sebagai tautan biasa, tanpa dropdown | Tidak |
| 5 | Homepage | Hover "Shop Now" | Tidak ada perubahan yang terlihat | Tidak ada efek hover khusus | Tidak |
| 6 | Homepage | Carousel kutipan pers | 4 kutipan + logo Gentry, MODA, TRADE WEEKLY, NORTHSTRAND; pergantian tidak teramati | Kutipan 1 + 4 logo statis; kontrol tampil tetapi tidak mengganti slide | Tidak — pergantian tidak teramati |
| 7 | Homepage | Tiga pernyataan | Dikutip persis dengan spasi yang hilang ("The design is in the details.We stand behind what we make…" dst.) | Sama, verbatim, tetap terpotong | Tidak — tidak dilengkapi |
| 8 | Homepage | Foto hero dan produk | Foto asli (full-bleed) | Placeholder berlabel | Tidak — foto asli tidak tersedia |
| 9 | Philosophy | Latar oranye-merah | Latar oranye-merah solid, teks hitam besar di tengah | Sama (oranye-merah solid, teks hitam) | Tidak |
| 10 | Semua | Scroll fade-in | Konten muncul saat di-scroll; tidak ada fade atau gerakan yang teramati | Tidak ada efek fade di build | Tidak |
| 11 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto produk, dan foto bagian: diganti placeholder berlabel; tidak ada foto asli di build.
- Pergantian slide carousel kutipan pers: tidak teramati, jadi tampil statis.
- Durasi pergantian slide carousel hero dan detak jam live: tidak ada nilainya di CSS yang diunduh (keduanya di §8A tetap "tidak tercatat"); jam memakai waktu nyata, carousel diganti dengan klik panah.
- Item menu SHOP: hanya struktur halaman (§12), tidak direplika di build.

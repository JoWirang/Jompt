# Laporan Beda — Note & Type Works LA (gabungan No. 479)

Perbandingan antara situs asli (laporan inspeksi batch 56) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Slow fade-in hero | Hero hitam, foto memudar masuk sangat pelan | Fade-in opacity 1.5s ease saat load | Tidak |
| 2 | Homepage | Slideshow hero | Panah "← / →" memajukan gambar hero | Panah memajukan placeholder foto, transisi opacity 0.6s | Tidak |
| 3 | Homepage | Spiral Note & Type Works | Spiral layar penuh kata "Note & Type Works" berulang, berputar/mengembang | Spiral teks "Note & Type Works" berulang berputar; rotasi memakai 5s sebagai stand-in (lihat bawah) | Tidak — durasi rotasi asli tidak tercatat |
| 4 | Homepage | Spacebar "score 10" | Tekan spasi mengubah tampilan menjadi "score 10" (ganti teks instan) | Tekan spasi mengubah skor menjadi "score 10" secara instan, tanpa animasi | Tidak |
| 5 | Homepage | Footer | "DELIVERY \| GIFT CARD \| SUBSCRIBE \| INSTAGRAM \| ACCESSIBILITY \| STORE"; hover DELIVERY/STORE tanpa perubahan terlihat | Teks footer sama; hover tanpa perubahan | Tidak |
| 6 | Menu | Bagian Menu (anchor) | "DINING \| TAKE-OUT \| DELIVERY", jam buka, program "Healthy LA", 4 hidangan teramati | Sama, sebagai anchor dalam halaman | Tidak |
| 7 | Menu | Hidangan di bawah fold | Tidak teramati | Tidak ada di build | Tidak — hanya §12 |
| 8 | Homepage | Foto hero | Foto gelap mangkuk + tangan memegang sendok | Placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 9 | Homepage | Tanggal | "11 . 27 . 2026" vertikal di kanan | Sama | Tidak |
| 10 | Homepage | Tombol aksesibilitas | Tombol bundar biru di kanan bawah | Tombol bundar biru (statis, tanpa fungsi) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi rotasi spiral: tidak tercatat di terminal sebagai nilai tunggal. Nilai 5 detik di §8A adalah durasi animasi tinggi huruf-huruf logo Note & Type Works (TweenMax, Power0.easeNone); rotasi spiral di build memakai 5 detik sebagai stand-in dari nilai itu, diungkap di spesifikasi §11 dan di sini.
- Foto hero dan foto slideshow: diganti placeholder berlabel; tidak ada gambar asli di build.
- Hidangan di bawah fold bagian Menu dan bagian Hours/Contact sebagai screenshot terpisah: tidak teramati, hanya §12.
- Nilai terminal lain (roda jam 60/3600/43200 detik, intro roda jam 1.8 detik, starburst 0.3 detik, kedip spasi 1 detik, titik peta/shimmer 3 detik): gerakannya tidak teramati di browser, tidak masuk §8A, tidak dibangun.

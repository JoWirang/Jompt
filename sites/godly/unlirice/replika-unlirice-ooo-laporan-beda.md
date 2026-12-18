# Laporan Beda — Echoes Studio (gabungan No. 348)

Perbandingan antara situs asli (laporan inspeksi batch 30 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Halaman putih, hampir kosong | Halaman putih, hampir kosong | Tidak |
| 2 | Homepage | Teks terlihat | "Echoes Studio", "●#00" | Sama, verbatim | Tidak |
| 3 | Homepage | Wordmark | Wordmark sans-serif hitam tebal raksasa "Echoes Studio", dirender sebagai gambar/SVG, bukan teks yang bisa dipilih | Teks "Echoes Studio" sans-serif hitam tebal raksasa (bukan SVG) | Tidak — bentuk visual sama; format aset berbeda |
| 4 | Homepage | Garis memancar | Garis-garis hitam tipis memancar di atas wordmark, mulai sebagai fragmen pendek lalu tumbuh makin panjang, mengipas ke luar; penuh setelah sekitar 5 detik pada load pertama | Garis hitam tipis memancar di atas wordmark, tumbuh dari fragmen pendek ke panjang penuh, 1.6s cubic-bezier(1,0,0,1) (shape-start/shape-end dari CSS terminal) | Tidak — durasi CSS 1.6s adalah durasi animasi garisnya, bukan total waktu sampai penuh (~5 detik pengamatan browser); keduanya dicatat apa adanya di spec |
| 5 | Homepage | Susunan garis | Berbeda antar load (load 1: kipas kiri-atas dan kanan-atas; load 2: garis condong terutama kanan-atas) | SATU susunan tetap (kipas kiri-atas dan kanan-atas) | Tidak — variansi antar load dicatat di §11 spec; build tidak bisa mereplika keacakan tanpa mengarang susunan kedua |
| 6 | Homepage | Foto oval | Foto interior oval kecil di kiri, oval hijau kecil di kiri bawah (load 1); foto interior oval besar di kiri, oval merah-kuning kecil di tengah-kiri, oval besar warna-warni (ungu, pink, hijau) di belakang bagian "RICE" (load 2); muncul seiring waktu/saat scroll | Placeholder oval berwarna datar tanpa gambar eksternal (abu-abu, hijau, merah-kuning, ungu/pink/hijau), muncul dengan opacity 2s ease | Tidak — foto asli tidak bisa dipakai di file mandiri tanpa aset eksternal |
| 7 | Homepage | Ikon Instagram | Ikon Instagram kecil di kanan wordmark | Ikon Instagram digambar dengan CSS (kotak membulat + lingkaran) di kanan wordmark | Tidak |
| 8 | Homepage | Klik "●#00" | Bernavigasi ke https://echoesstudio.example tidak ada transisi yang tertangkap | Membuka tampilan halaman issue di file yang sama (data-dead) | Tidak |
| 9 | Halaman issue | Header | Wordmark "Echoes Studio" dengan garis hitam memancar di atasnya; heading "#00 Domains Issue"; tombol hitam "●BUY NOW" tetap di kanan atas saat scroll | Sama; "●BUY NOW" tetap di kanan atas saat scroll | Tidak |
| 10 | Halaman issue | Foto buku | Foto besar buku: seseorang dengan ponsel di depan bunga matahari, pita kuning besar "X", garis hitam memancar di atas sampul, punggung buku bertuliskan vertikal "Echoes Studio" dan "978-4-9912115-0…" (terpotong) | Placeholder kotak abu-abu dengan pita kuning "X" (dua batang diagonal), garis memancar, dan teks punggung vertikal "Echoes Studio" dan "978-4-9912115-0…" | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 11 | Halaman issue | FROM THE EDITOR | Empat baris pertama pengantar editor, terpotong dengan "…" ("regio[ns]…", "unifyi[ng]…", "everyo[ne]…") | Sama, verbatim, tetap terpotong | Tidak |
| 12 | Halaman issue | CONTENTS | Daftar lengkap PRAXIS / INTERPLAY / DISPLAY / STORY / VIBE / CHRONICLE / SKETCH / LOGOS / WINDOW / CATALOGUE / ROAMING dengan item verbatim | Sama, verbatim, lengkap | Tidak |
| 13 | Halaman issue | Footer | "Echoes Studio #00 Domains Issue", "4,950JPY", "Publisher: MOTE Inc.", "Format: 296 x 229 x 28 mm / 1.6 kg / Softcover", "Pages: 464", "Language: English", tombol "Add to cart", "hello@echoesstudio.example", "INSTAGRAM", "BACK TO HOME", "↑↑" | Sama, verbatim; "Add to cart" tidak berfungsi (data-dead) | Tidak |
| 14 | Halaman issue | Scroll | Scroll lambat/berat di sesi ini (satu aksi scroll timeout) | Scroll normal di build | Tidak — perilaku lambat adalah kondisi sesi, bukan desain |
| 15 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto asli (interior, oval warna-warni, foto buku): build memakai placeholder berwarna datar tanpa aset eksternal.
- Wordmark sebagai gambar/SVG: build memakai teks bergaya yang sama.
- Susunan garis memancar yang berbeda antar load: build memakai satu susunan tetap; variansi dicatat di §11.
- Keyframes gallery-h / gallery-v / galleryChild-h / galleryChild-v ada di CSS tapi tanpa pemakaian `animation:` — bukan animasi aktif, tidak direplika.
- Kedip titik (tenmetsu 1s) dan goyang (shake .3s) ada di CSS tema tapi tidak teramati di browser — tidak direplika sebagai animasi; hanya dicatat di section INSPEKSI TERMINAL.

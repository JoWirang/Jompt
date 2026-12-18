# Laporan Beda — Bramble & Oak Studio (gabungan No. 373)

Perbandingan antara situs asli (laporan inspeksi batch 35 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | "Save up to $100 \| Shop Black Friday Weekend" dengan tombol tutup "×" | Sama; tombol "×" tidak berfungsi (data-dead, tidak diklik saat observasi) | Tidak |
| 2 | Homepage | Header | Logo besar "APLÓS" di kiri; "Shop", "Recipes", "Journal", "Store Locator", "Cart" di kanan | Sama; "Shop" membuka view Shop, tautan lain data-dead | Tidak |
| 3 | Homepage | Hero | Gambar hero lebar penuh, headline "RETHINK THE WAY YOU DRINK.", "Non-Alcoholic Spirits and Cocktails", "Functional ingredients for your night, not your morning after.", tombol "Shop Best Sellers" dan "Shop Black Friday" | Sama, verbatim; gambar hero berupa panel placeholder berlabel; tombol data-dead | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 4 | Homepage | Load | Gambar hero pertama kali muncul sangat blur lalu tajam (placeholder blur) | Hero tampil tajam sejak awal, tanpa placeholder blur | Tidak — placeholder blur adalah pemuatan gambar, dikecualikan sebagai animasi |
| 5 | Homepage | Black Friday Weekend | "Black Friday Weekend" / "Buy more, save more." / "Up to $100 off." / "Shop Black Friday" | Sama, verbatim | Tidak |
| 6 | Homepage | Benefits | "Benefits", kutipan terpotong, "Functional Ingredients", "Premium Quality" / "02", "Zero Sugar and Zero Hangover" / "03", "Learn More" | Sama, verbatim; kutipan terpotong tidak dilengkapi | Tidak |
| 7 | Homepage | Our Collection | 3 kartu produk: Aplós Calme $48.00, Variety Pack $78.00, Aplós Duo $88.00, masing-masing dengan deskripsi dan "Add to Cart — $…" | Sama, verbatim; kartu berupa placeholder berlabel; tombol "Add to Cart" data-dead (tidak diklik saat observasi) | Tidak |
| 8 | Homepage | In the Press | "In the Press", kutipan terpotong | Sama, verbatim; kutipan terpotong tidak dilengkapi | Tidak |
| 9 | Homepage | Reviews | "Reviews", Allison J. / Joy G. / Lance K. (5 Stars), masing-masing kutipan terpotong | Sama, verbatim; kutipan terpotong tidak dilengkapi | Tidak |
| 10 | Homepage | Our Philosophy | "Our Philosophy", kutipan terpotong | Sama, verbatim; kutipan terpotong tidak dilengkapi | Tidak |
| 11 | Homepage | Aplós Hour | "Aplós Hour", deskripsi, daftar host (July '25 MAK Center, March '24 Cecilie Bahnsen, November '23 Gigi Bu… terpotong, Gigi Burris, April '23 Dione Davis, March '23 Athena Hewett, February '23 Mia Moretti), "Previous Image" / "1/7" / "Next Image" | Sama, verbatim; carousel dibangun statis di "1/7"; tombol Previous/Next data-dead (tidak diklik saat observasi) | Tidak |
| 12 | Homepage | Footer | "Rethink the way you drink.", kolom Explore / Contact, "hello@brambleoakstudio.example", "hello@brambleoakstudio.example", "@brambleoakstudio.world", "Sign up for the latest news", kolom "Enter your email address" | Sama, verbatim; kolom email tidak diisi | Tidak |
| 13 | Homepage | Rel Best Sellers | Strip scroll di sisi kanan: "Best Sellers", Aplós Calme $48.00, Aplós Variety Pack $78.00, Aplós Arise $48.00, "lions mane, L-theanine, and hemp" tanpa apostrof | Sama, verbatim, sebagai strip di sisi kanan | Tidak |
| 14 | Homepage | Hover | Hover "Shop" dan "Shop Black Friday" 2×: tidak ada gerakan dan tidak ada perubahan warna | Tidak ada efek hover di build (statis) | Tidak |
| 15 | Shop | Judul + filter | "Functional, Non-Alcoholic Spirits and Cocktails"; filter "Shop All", "Spirits", "Cocktails", "Bundles" | Sama, verbatim; filter data-dead | Tidak |
| 16 | Shop | New and Most Popular | "New and Most Popular", "Our freshest additions and most loved spirits and cocktails. Each crafted for moments of relaxation or moments of revelry.", lencana "New", "Best Seller", "Bundle + Save $16", "Meet the Dragon Fruit Martini—tropical and vibrant." | Sama, verbatim | Tidak |
| 17 | Shop | Gambar produk | Gambar produk pertama kali muncul sebagai placeholder blur (4 tertunda) | Produk tampil sebagai placeholder berlabel, tajam sejak awal | Tidak — placeholder blur adalah pemuatan gambar |
| 18 | Semua | Cookie banner | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto produk asli: build memakai panel placeholder berlabel, tanpa gambar eksternal.
- Kutipan yang terpotong di laporan (Benefits, In the Press, Reviews, Our Philosophy, Aplós Hour) tidak dilengkapi — teks ditulis persis seperti tertangkap.
- Nilai 9999s di CSS adalah trik anti-autofill, bukan animasi — tidak dipakai sebagai durasi di mana pun.
- Transisi 300ms, pulse 2s, dan spin 5s dari CSS hanya tercatat di section INSPEKSI TERMINAL pada prompt final — tidak ada yang jelas milik animasi §8A, sehingga semua durasi §8A tetap "tidak tercatat" dan build statis.
- Nomor "01" pada daftar Benefits tidak tertangkap di laporan — tidak dikarang.

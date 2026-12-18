# Laporan Beda — Cedar & Linen Two (gabungan No. 654)

Perbandingan antara situs asli (laporan inspeksi batch 91) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar USP | "Free standard shipping on orders over $75", tombol "Pause slide rotation" terlihat, tidak ada pergantian teks slide | Dibangun apa adanya, tanpa rotasi otomatis | Tidak — §8A BELUM |
| 2 | Homepage | Header | "Sale", "Women", "Men", "Accessories", "Cedar & Linen Two", search "What are you looking for?", ikon wishlist/akun/bag | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hero | "EXTRA 25% OFF EVERYTHING", "Use code EXTRA25 to save.", "Plus, more of your faves just dropped.", "Women's", "Men's" | Dibangun apa adanya; klik "Women's" membuka view kedua | Tidak |
| 4 | Homepage | Carousel "Best of Sale" | 5 produk dengan diskon, rating, "Sale Price" / "Regular Price"; "Show previous" / "Show next"; tidak ada gerak otomatis | Dibangun apa adanya, statis tanpa gerak otomatis | Tidak — §8A BELUM |
| 5 | Homepage | Tile sale | "WOMEN'S SALE" (Leggings From $24 dst.), "MEN'S SALE" (Hoodies From $28 dst.) | Dibangun apa adanya | Tidak |
| 6 | Homepage | How do you train? | Tab "Women" / "Men": "LIFTING", "HIIT", "RUNNING", "PILATES" | Dibangun apa adanya | Tidak |
| 7 | Homepage | EXPLORE | "Leggings Guide", "Sports Bra Guide", "Gift Guide", "The Cedar & Linen Two Running Hub" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Tautan SEO | Daftar tautan leggings, gymwear, aksesori | Dibangun apa adanya | Tidak |
| 9 | Homepage | Section teks | "Workout Clothes & Gym Clothes", "Workout Clothes designed to help you become your personal best. Because when it comes to performing" [terpotong], "Gym Clothes built in the weight room", "Activewear & Athleisure", "More than your best workout clothing", "Cedar & Linen Two Central" | Dibangun apa adanya; teks terpotong tampil terpotong | Tidak — tampilkan terpotong (§12) |
| 10 | Homepage | Footer | Kolom Help / My Account / Pages / More About Cedar & Linen Two, payment marks, "©2026 \| Cedar & Linen Two Limited \| All Rights Reserved. \| We Do Gym." | Dibangun apa adanya | Tidak |
| 11 | Homepage | Hover mega-menu "Sale" / "Women" | Panel putih terbuka, hero blur/dim, tanpa slide/fade teramati | Panel mega-menu tidak dibangun sebagai interaksi; navigasi tampil statis | Tidak — §8A BELUM (panel muncul = instant swap, bukan gerak) |
| 12 | Homepage | Header sticky | Header tetap terlihat di atas saat scroll | Header dibangun sticky | Tidak — §8A BELUM (sticky bukan gerak) |
| 13 | Homepage | Pop-up region | "ARE YOU IN THE RIGHT PLACE?", "SA", "US", tidak diklik | Tidak dibangun (§12 saja) | Tidak — pop-up tidak pernah dibangun |
| 14 | Women's Sale | Halaman kedua | "BLACK FRIDAY WOMEN'S SALE", "1406 Products", filter ukuran, "FILTER & SORT", "EXTRA 25% OFF EVERYTHING", "-25%", "EXTRA25" | Dibangun sebagai view kedua | Tidak |
| 15 | Women's Sale | URL tebakan womens-sale | Mengembalikan halaman 404 "Whoops!" | Tidak dibangun (§12 saja) | Tidak — 404 tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- §8A 0/5 Terverifikasi — semua baris BELUM, semua durasi "tidak tercatat": tidak ada nilai terminal yang masuk §8A (`multi-tier_slide-up .5s` hanya menu mobile, bukan mega-menu desktop; `jumbo-hero_marquee 25s` milik teks marquee hero, bukan carousel Best of Sale; interval rotasi USP + interval carousel = konfigurasi JS Slick, tidak ada di HTML/CSS).
- Tidak ada stand-in untuk situs ini: build tidak memakai durasi/interval apa pun; bar USP dan carousel tampil statis.
- Pop-up region "ARE YOU IN THE RIGHT PLACE?" tidak dibangun — teksnya hanya di §12.
- URL tebakan womens-sale (404) tidak dibangun — hanya view outlet dengan banner_id yang dibangun.
- Foto hero/produk asli tidak bisa dipakai — build memakai placeholder berlabel.

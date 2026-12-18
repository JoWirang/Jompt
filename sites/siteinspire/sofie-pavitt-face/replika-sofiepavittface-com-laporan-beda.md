# Laporan Beda — Terra & Clay Two Terra & Clay Two (gabungan No. 497)

Perbandingan antara situs asli (laporan inspeksi batch 60) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero muncul saat load | Muncul di latar hitam tanpa fade teramati | Hero tampil statis, tanpa animasi load | Tidak — tidak ada fade yang teramati |
| 2 | Homepage | Scroll reveal kartu + bagian | Kartu best-seller dan bagian berikutnya muncul saat masuk viewport | Reveal fadeIn 0.6s, cubic-bezier(0, 0, .3, 1), stagger 75ms (terukur terminal) | Tidak — nilai terukur dari INSPEKSI TERMINAL |
| 3 | Homepage | Dropdown nav "SHOP SALE" | Dropdown krem terbuka (CLEANSE, TREAT, HYDRATE, PROTECT, BUNDLES & SETS, SHOP ALL + kartu unggulan THE 3 STEP SYSTEM FOR CLEAR SKIN $106.50-$114.00, reguler $142.00-$152.00), tanpa slide/fade teramati | Dropdown muncul instan saat hover, tanpa animasi | Tidak — gerakan tidak terverifikasi; durasi 0.2s terminal tidak dipakai |
| 4 | Homepage | Dropdown nav "BEST SELLERS" | Tidak ada perubahan dropdown yang terlihat | Tidak ada dropdown | Tidak |
| 5 | Homepage | Pop-up email | "BETTER SKIN FOR LESS: BLACK FRIDAY IS HERE!" dengan kolom email dan "SUBMIT", muncul saat scroll, ditutup via X | Tidak ada di build | Tidak — pop-up hanya §12 |
| 6 | Homepage | Harga produk | Harga sale Black Friday 25% OFF dari screenshot (mis. MANDELIC CLEARING SERUM $40.50-$69.00, reguler $54.00-$92.00) | Harga sale dari screenshot, reguler dicoret | Tidak |
| 7 | Homepage | Harga katalog Poppy/API | Harga reguler dari API (mis. The System Mini Kit $38.00, Mandelic $54.00–$92.00) — page data | Tidak ada di build | Tidak — page data, hanya §12 |
| 8 | Homepage | Rating bintang | Terlihat di screenshot, contoh "(366)", "(634)" — tidak dilekatkan ke produk tertentu | Tidak dibangun per produk | Tidak — perlekatan tidak teramati |
| 9 | Homepage | Tombol kartu | "ADD TO CART" atau "CHOOSE OPTIONS" per kartu (tidak dilekatkan satu per satu) | Produk harga rentang → "CHOOSE OPTIONS"; harga tunggal → "ADD TO CART" | Tidak — pola diungkap di §11 |
| 10 | Homepage | Foto produk / model / MEET Terra & Clay Two | Foto asli | Placeholder berlabel | Tidak — foto asli tidak tersedia |
| 11 | Homepage | Starburst kuning "25% OFF EVERYTHING!" | Bentuk starburst kuning | Bentuk starburst dari clip-path dekoratif | Tidak — aset asli tidak tersedia |
| 12 | Homepage | Grid Instagram "@terraclaytwo" | Sebagian besar tile krem kosong / masih memuat (satu tile abu-abu dengan ikon Instagram) | 6 placeholder berlabel | Tidak — gambar asli tidak tersedia; kondisi blank hanya §12 |
| 13 | Homepage | Pita press | "InStyle", "New York", "VOGUE" sebagian terlihat; teks kutipan tidak penuh | Hanya nama publikasi | Tidak — kutipan tidak teramati penuh |
| 14 | /collections/best-sellers | Best Sellers | "Home > Best Sellers", "Best Sellers", "7 Items", FILTERS (ALL PRODUCTS ARE: Non-Comedogenic, Fragrance-Free, Vegan, Derm-Tested; PRODUCT TYPE; BENEFITS; FORMULATED FOR), harga sale yang sama | Sama, sebagai tampilan kedua | Tidak |
| 15 | Semua | Cookie modal / age gate | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto produk, foto model, foto "MEET Terra & Clay Two", dan foto grid Instagram: diganti placeholder berlabel; tidak ada foto asli di build.
- Pop-up email: hanya §12, tidak pernah direplika di build.
- Harga katalog Poppy/API: page data, hanya §12; build memakai harga sale dari screenshot.
- Rating bintang per produk: tidak dilekatkan ke produk tertentu dalam laporan, jadi tidak dibangun per produk.
- Bentuk starburst kuning: digambar sebagai bentuk dekoratif clip-path, bukan aset asli.

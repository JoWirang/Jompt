# Laporan Beda — Ridgeline 16 (gabungan No. 441)

Perbandingan antara situs asli (laporan inspeksi batch 49 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Redirect | ridgeline16.example redirect ke ridgeline16.example tidak ada homepage bermerek Ridgeline 16 | Build adalah halaman KDP; tidak ada elemen bermerek Ridgeline 16 | Tidak — sesuai laporan |
| 2 | Homepage | Header | "PRODUCT Ridgeline 16" di samping logo Ridgeline 16 Canada; "Our Products" (panah bawah, underline peach saat terbuka), "Fountain Calculator", globe + "CANADA" | Sama, verbatim; logo sebagai kotak placeholder "[GAMBAR] Logo Ridgeline 16 Canada" | Tidak — logo asli berupa gambar |
| 3 | Homepage | Hero | "Our Products" + paragraf intro verbatim | Sama, verbatim | Tidak |
| 4 | Homepage | Panel 2×2 | "Ready-to-Drink" / "Over 150 products to choose from" / "Browse"; "Ready-to-Eat" / "Over 20 products to choose from" / "Browse"; "Fountain Nutrition" / "Calculate the nutrition information for fountain and frozen beverages." / "Calculate"; "Allergens" / "The safety of our products and consumers is our first priority." / "View Allergens" | Sama, verbatim; "Browse" Ready-to-Drink membuka view Ready-to-Drink | Tidak |
| 5 | Homepage | Bar warna | Bar tipis lima segmen: merah muda gelap/merah, biru pucat, cokelat, hijau terang, nyaris hitam — tanpa teks | Sama, lima segmen warna bernama (tanpa hex) | Tidak |
| 6 | Homepage | Dropdown "Our Products" | Muncul instan, terbentuk penuh; isi "BROWSE BY CATEGORY" / "Ready-to-Drink" / "Ready-to-Eat" / "LEARN MORE ABOUT..." / "Allergens" / "Fountain Calculator" | Sama, verbatim; toggle instan tanpa transisi (sesuai §8A.1 BELUM) | Tidak |
| 7 | Homepage | Hover / scroll / reload | Tidak ada perubahan teramati (§8A.2–3 BELUM) | Tidak ada efek hover/scroll/reload di build | Tidak |
| 8 | Homepage | Gambar kaleng | Kaleng minuman perak (load pertama dua kaleng sebagian loading; load kedua tiga kaleng terlihat, termasuk kaleng merah) | Tidak dibangun di homepage — posisi pastinya di halaman tidak dirinci laporan | Tidak — posisi tidak tercatat; kaleng produk ada di kartu halaman Ready-to-Drink sebagai placeholder |
| 9 | Ready-to-Drink | Header halaman | Breadcrumb "PRODUCT Ridgeline 16", heading "OUR PRODUCTS", tab "Ready-to-Drink" / "Ready-to-Eat", "FILTER PRODUCTS", grup "PRODUCT TYPE" / "BRAND" / "ALLERGEN" / "CERTIFICATION" / "FLAVOUR" / "PRODUCT HIGHLIGHT", "91 RESULTS", "Showing 9 of 91 products", "Show More Products" | Sama, verbatim, sebagai view kedua | Tidak |
| 10 | Ready-to-Drink | 9 produk | 9 produk Atypique/Bai dengan nilai gizi verbatim (lihat §9 spesifikasi) + ikon compare kecil per kartu | Sama, verbatim; ikon compare sebagai tombol kecil | Tidak |
| 11 | Ready-to-Drink | "Show More Products" | Tombol terlihat; tidak diklik saat observasi | Tombol tampil; tidak memuat produk tambahan (hanya 9 produk yang teramati) | Tidak — produk ke-10 dst tidak teramati |
| 12 | Ready-to-Drink | Panel bawah | Panel peach "Fountain Nutrition" / "Allergens" yang sama berulang di bawah grid | Sama, verbatim | Tidak |
| 13 | Semua | Footer | "BROWSE OUR PRODUCTS" / "Ready-to-Drink" / "Ready-to-Eat"; "LEARN MORE ABOUT..." / "Allergens"; "PRODUCT FACT TOOLS" / "Fountain Calculator"; "KDP", "Visit ridgeline16.example", "Contact Us", "Terms of Use", "Privacy Policy"; "© 2004-2026 All rights reserved. Ridgeline 16 Inc." | Sama, verbatim | Tidak |
| 14 | Semua | Harga | Tidak ada harga di homepage maupun halaman kedua | Tidak ada harga di build | Tidak |
| 15 | Semua | Cookie banner / login | Tidak ada banner cookie, tidak ada login | Tidak ada di build | Tidak |
| 16 | Semua | Kontradiksi internal | Homepage: Ready-to-Drink "Over 150 products to choose from"; halaman Ready-to-Drink: "91 RESULTS" / "Showing 9 of 91 products" | Kedua angka dibangun apa adanya di tempatnya masing-masing, tidak direkonsiliasi | Tidak — sesuai aturan |

## Yang tidak bisa direplika (dan kenapa)

- Nilai terminal 441 (durasi dropdown, durasi reveal, banner marquee, nama font, token warna, ukuran heading) adalah milik situs ridgeline16.example versi Prancis, BUKAN halaman KDP — nilai-nilai itu TIDAK dipakai di §8A, TIDAK ada di section INSPEKSI TERMINAL prompt, dan TIDAK dipakai di build. Semua durasi §8A tetap "tidak tercatat".
- Gambar kaleng produk di homepage: posisi pastinya di halaman tidak dirinci laporan (§6 hanya mencatat keberadaannya), jadi tidak dibangun di homepage; kaleng produk muncul sebagai placeholder di kartu halaman Ready-to-Drink.
- Halaman Ready-to-Eat, Fountain Calculator, dan Allergens tidak dibuka saat observasi — tidak dibangun sebagai view; tautannya tidak bernavigasi.
- Filter "PRODUCT TYPE" / "BRAND" / "ALLERGEN" / "CERTIFICATION" / "FLAVOUR" / "PRODUCT HIGHLIGHT" tidak difungsikan — tidak ada interaksi filter yang teramati.
- Skip link hanya ada di page data, bukan teks terlihat — tidak dibangun.
- Build memakai warna bernama CSS dan generic font-family saja: nol hex, nol nama font, tanpa audio.

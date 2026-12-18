# Laporan Beda — Rivulet Ceramics Plus (gabungan No. 658)

Perbandingan antara situs asli (laporan inspeksi batch 92) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas | "Free shipping with $50 purchase in the Rivulet Ceramics Plus app*" / "Details" / "FREE standard shipping on $35+ for Beauty Circle members" / "Use code FREESHIP" / "Details" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Header + nav kategori | "Rivulet Ceramics Plus" / "Search" / "Search by product or brand" / "Stores & Services" / "Community" / "Sale & Offers" / "Sign In" / "Beauty Circle" / "Basket" + baris kategori "Makeup" … "Sale & Offers" | Dibangun apa adanya; header tetap di atas saat scroll | Tidak |
| 3 | Homepage | Hero 3 panel | "CYBER WEEK" / "30% OFF!*" / "The Biggest Sale of the Season" / "Get 30% off thousands of products" / "Plus, get a FREE gift with $75 purchase" / "Shop Now" ; "The Fragrance Event" / "The Fragrance Event" / "Shop Now" ; "The Skincare Event" / "The Skincare Event" / "Shop Now" | Dibangun apa adanya; foto panel sebagai placeholder [GAMBAR] | Tidak |
| 4 | Homepage | Shop by Category | "Makeup" / "Skincare" / "Hair" / "Fragrance" / "Tools & Brushes" / "Bath & Body" / "Mini Size" / "Beauty Under $20" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Chosen For You / Deals for You | Judul section berulang dua kali; "See All"; "30% OFF*" 5× | Dibangun apa adanya, termasuk pengulangan judul | Tidak |
| 6 | Homepage | Kartu produk | "The Plainist" / "Glycolic Acid 7% Exfoliating Toner" / "$13.00" ; "Rare Bloom by Sela Grove" / "Soft Press Liquid Blush" / "$25.00" ; "Dovar" / "Lip Glow Oil" / "$40.00" ; "Lanuva" / "Lip Sleeping Mask" / "$24.00" ; "The Plainist" / "Glycolic Acid 7% Exfoliating Toner" / "$13.00" (kedua) ; "OLEHARTVIG" / "Citrus Bright Eye Crème" / "$42.00" ; "Sol de Marino" / "Coastal Glow Body Cream" / "$48.00" ; "La Roche-Velay" / "Cicarest Balm B5" / "$19.99" ; "LANUVA" / "Lip Sleeping Mask" / "$24.00" ; "Glow Formula" / "Melon Glow Dew Drops" / "$35.00" | Dibangun apa adanya, termasuk kartu ganda dan beda kapitalisasi "Lanuva"/"LANUVA"; foto produk sebagai placeholder [GAMBAR] | Tidak |
| 7 | Homepage | Need It Now? / Save on Your Favorite Brands / Just Dropped | Judul berulang dua kali + "See All" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Beauty Circle / Rewards Market / Rewards | "Beauty Circle" / "Join Now" ; "Rewards Market" / "See All" ; "Beauty Circle Rewards" / "100 pts" / "250 pts" / "500 pts" / "750 pts" / "1,000 pts" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Featured Categories / Brands We Love | Kategori + 12 tile merek "DOVAR" … "FENWICK BEAUTY" | Dibangun apa adanya | Tidak |
| 10 | Homepage | The Rivulet Ceramics Plus App | "The Rivulet Ceramics Plus App" / "Download the App" / "Shop on the go" / "Scan the QR code to download the app" / "App Shelf" / "Play Market" | Dibangun apa adanya; QR code sebagai placeholder [GAMBAR] | Tidak |
| 11 | Homepage | Footer | Tautan Find a Store / Book a Reservation / Chat with Us / Customer Service / About Rivulet Ceramics Plus / Careers / Press / Investor Relations / Rivulet Ceramics Plus at Kellan's / Rivulet Ceramics Plus Canada / Mexico / Brazil / Europe / Middle East / Asia / Australia / New Zealand ; Help / Help Center / Contact Us / Shipping & Delivery / Returns & Exchanges / Order Status / Gift Cards ; Legal / Terms of Use / Privacy Policy / Accessibility / CA Privacy Rights / Do Not Sell or Share My Personal Information / Cookie Settings ; "© 2026 Rivulet Ceramics Plus USA, Inc. All rights reserved." | Dibangun apa adanya | Tidak |
| 12 | Homepage | Modal country notice + Sign In (load 1) | Dua modal bertumpuk, ditutup via X saja, tidak ada yang diketik, tidak sign-in; tidak muncul lagi di load 2 | TIDAK dibangun (§12) | Tidak — modal tidak direplika |
| 13 | Homepage | Tombol chat kanan bawah | "Smart Beauty Chat" / "Customer Service Chat" + tombol chat bundar gelap | TIDAK dibangun (§12) | Tidak — chat widget tidak direplika |
| 14 | Homepage | Cookie banner | TIDAK ada | Tidak dibangun | Tidak |
| 15 | Homepage | Hover "Sale & Offers" | Mega-menu putih besar terbuka (tanpa slide/fade teramati) | Tidak ada panel mega-menu; hover tanpa perubahan | Tidak — §8A r1 BELUM |
| 16 | Homepage | Hover "Makeup" | Tidak ada perubahan menu yang tertangkap | Tanpa perubahan saat hover | Tidak — §8A r2 BELUM |
| 17 | Homepage | Header sticky | Tetap di atas saat scroll | Header tetap (position sticky) | Tidak — §8A r3 BELUM (sticky bukan gerak) |
| 18 | Homepage | Skeleton loading | Placeholder abu-abu pucat muncul dulu, lalu gambar dimuat | Placeholder [GAMBAR] statis | Tidak — §8A r5 BELUM |
| 19 | Makeup (hal. 2) | Judul + jumlah | "Makeup" / "Makeup" / "1,000+ products" — baris jumlah sebagian terpotong | Dibangun sebagai view kedua; "1,000+ products" ditampilkan terpotong | Tidak |
| 20 | Makeup (hal. 2) | Shop Makeup / Sort by / Filters | Kategori "Face" / "Lip" / "Eye" / "Cheek" / "Nail" / "Makeup Sets" / "Makeup Palettes" / "Makeup Remover" ; "Sort by" / "Featured" / "Top Rated" / "Newest" / "Price Low to High" / "Price High to Low" ; "Filters" / "Brand" / "Price" / "Rating" / "Formulation" / "Finish" / "Benefit" / "Skin Type" / "Coverage" / "Color" / "Size" / "Concerns" | Dibangun apa adanya di view kedua | Tidak |
| 21 | Makeup (hal. 2) | Back to Top | Tombol muncul setelah scroll ke bawah | Tombol "Back to Top" statis di view kedua | Tidak — §8A r4 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Modal country notice + Sign In (§12): hanya teks yang dicatat — tidak dibangun, sesuai aturan (modal tidak direplika).
- Tombol chat "Smart Beauty Chat" / "Customer Service Chat" (§12): tidak dibangun.
- Mega-menu "Sale & Offers" (§8A r1, BELUM, "tidak tercatat"): panel muncul tanpa slide/fade teramati — build tanpa panel mega-menu.
- Hover "Makeup" (§8A r2, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Header sticky (§8A r3, BELUM, "tidak tercatat"): sticky/fixed bukan gerak — build memakai sticky tanpa animasi.
- "Back to Top" (§8A r4, BELUM, "tidak tercatat"): kemunculan instan — build menampilkan tombol statis.
- Skeleton (§8A r5, BELUM, "tidak tercatat"): loading, bukan animasi — build memakai placeholder [GAMBAR] statis; nilai terminal skeleton pulse `1s ease-in-out infinite alternate` tetap terminal-only, JANGAN jadi fill.
- Modal muncul (§8A r6, BELUM, "tidak tercatat"): tidak ada fade terukur — build tanpa modal.
- TIDAK ada fill §8A dari inspeksi terminal di situs ini — semua Durasi "tidak tercatat".
- Foto produk, foto hero, foto merek, dan QR code tidak ada asetnya — dibangun sebagai placeholder [GAMBAR] sesuai konvensi.
- Baris "1,000+ products" sebagian terpotong — ditampilkan terpotong, tidak dilengkapi.
- Tidak ada banner cookie di situs ini — tidak ada yang dibangun untuk itu.

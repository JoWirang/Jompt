# Laporan Beda — nat & nin (gabungan No. 326)

Perbandingan antara situs asli (laporan inspeksi batch 26 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | Pesan berubah antar load: "Payez en 3x sans frais, avec Paypal." lalu "All returns are extended through January 4, 2027, inclusive." | Dua pesan yang terlihat di browser berputar tiap 5 detik, fade 0.5s ease-in-out (dari CSS terminal) | Tidak |
| 2 | Homepage | Bar pengumuman — warna | Warna bar tidak tercatat dalam laporan observasi | Bar netral gelap dengan teks terang (aproksimasi) | Tidak — warna tidak tercatat di laporan |
| 3 | Homepage | Header | Navigasi kiri "MID SEASON SALES", "BAGS", "ACCESSORIES", "LEATHER", "ABOUT"; wordmark "nat & nin" di tengah; "EN" + "EN Français", ikon search, account, wishlist, bag di kanan | Sama, verbatim; ikon berupa teks/karakter | Tidak |
| 4 | Homepage | Hero slide 1 | "MID SEASON SALES", "jusqu'à -50 %", penghitung "1 / 2" dengan titik slide | Sama, verbatim; gambar hero berupa placeholder netral (tanpa foto asli) | Tidak |
| 5 | Homepage | Hero slide 2 | Gambar split — kotak hadiah di kiri, wanita bersweater putih di kanan — tanpa teks headline terlihat | Dua blok placeholder netral, tanpa teks (sesuai: tidak ada teks headline di slide 2) | Tidak |
| 6 | Homepage | Ganti slide hero | Klik Next: slide berubah, tampak instan, tanpa crossfade/slide terukur | Klik titik/Prev/Next mengganti slide secara instan (tanpa gerakan) | Tidak |
| 7 | Homepage | Slider produk | "Rejina Brown Tobacco -50% 140,83€ 70,42€ +3", "Alice Medium Ebony -20% 187,50€ 150€ +2", "Leopard Print Dress -30% 165,83€ 116,08€ +4", "Bowie Aubergine -30% 137,50€ 96,25€ +3"; kontrol "Prev slide" dan "Next slide" | Sama, verbatim; gambar produk berupa placeholder netral | Tidak |
| 8 | Homepage | Banner | "L'ART D'OFFRIR", "DISCOVER", "SEE ALL" | Sama, verbatim | Tidak |
| 9 | Homepage | Footer newsletter | "Subscribe to our newsletter and stay in the loop: be the first to discover our new collections, private sales, and events.", "Email address", "SIGN UP" | Sama, verbatim; form tidak mengirim (data-dead) | Tidak |
| 10 | Homepage | Footer keuntungan + tautan | "SUSTAINABLE PACKAGING", "SECURE PAYMENT", "FREE SHIPPING IN FRANCE FROM €60", "FREE RETURN WITHIN 14 DAYS", "FREE GIFT FROM €250"; "FAQ", "DELIVERY & RETURNS", "CONTACT", "OUR STORES", "TRACK MY ORDER", "SIZE GUIDE", "PRIVACY POLICIES", "LEGAL NOTICE", "GTC", "LOYALTY PROGRAM", "FOLLOW US"; "FRANCE"; "©2026 nat & nin" | Sama, verbatim | Tidak |
| 11 | Homepage | Payment methods | Ikon Apple Pay, PayPal, Visa, Mastercard, American Express, Klarna | Nama-nama tersebut sebagai teks (tanpa logo) | Tidak |
| 12 | Halaman kedua | Black Friday | "39 results", "Sort by", "Best sellers", filter "TYPE", "COLOUR", "PRICE", "MATERIAL", "SIZE"; 19 produk terlihat dengan harga hanya bila terlihat di layar | Tampilan kedua di file yang sama (klik "MID SEASON SALES"); produk dan harga sama, verbatim; produk tanpa harga terlihat tetap tanpa harga | Tidak |
| 13 | Semua | Harga katalog API | Harga katalog FR/EUR (mis. Mini Macy Pécan €199.00 → €99.50) hanya dari API toko, bukan yang terlihat di layar | Tidak ada di build — hanya di §12 spesifikasi | Tidak — data halaman, bukan tampilan |
| 14 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 15 | Semua | Load / scroll | Gambar dan headline muncul saat load/scroll; tidak ada fade/slide terukur | Tidak ada fade/slide saat load/scroll di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Warna bar pengumuman: tidak tercatat dalam laporan observasi — build memakai bar netral gelap dengan teks terang sebagai aproksimasi.
- Foto asli (hero, produk, banner): tidak ada aset gambar — build memakai placeholder netral; semua teks, harga, dan label disalin verbatim.
- Pesan bar pengumuman ketiga ("-10 % supplémentaires sur les produits déjà remisés avec le code MSS10"): hanya ada di HTML mentah (inspeksi terminal), tidak terlihat di browser — hanya di §12, tidak di build. Pesan "Payez en 3x sans frais, avec Paypal." sebaliknya tidak ada di HTML mentah (kemungkinan rotasi server-side).
- Struktur hero berisi 5 slide di HTML mentah, tapi hanya 2 slide yang teramati di browser (penghitung "1 / 2") — build memakai 2 slide yang teramati.
- Harga katalog API toko (FR/EUR): data halaman, bukan tampilan — hanya di §12.

# Laporan Beda — Kopi Senja 92 (gabungan No. 456)

Perbandingan antara situs asli (laporan inspeksi batch 52 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Bar kuning, logo "Kopi Senja 92" kiri, nav tengah "SHOP MERCH", "ORDER ONLINE", "LOCATIONS", "CATERING", "ABOUT US", "BLOG", "CONTACT", "ORDER ONLINE" kanan | Sama, verbatim; header kuning, teks hitam | Tidak |
| 2 | Homepage | Hero | Oranye-merah terang memenuhi layar, teks kuning pucat raksasa tebal condensed: "HOME OF THE" / "BIG [terpotong]" (kaki "BIG" terpotong lipatan viewport); tidak ada gambar makanan terlihat | Sama, verbatim; "BIG" terpotong di tepi bawah hero lewat overflow (tanpa penanda meta di build) | Tidak |
| 3 | Homepage | Intro | "TORONTO'S HOME OF THE BIGGEST & BE[terpotong]"; "BIGGEST & BEST BAKED GOODS"; "Our Story"; paragraf "We are a family owned Kopi Senja 92 and we specialize in Italian pastries and cakes. Our mission is to provide the best Italian pastries and cakes to our customers."; foto makanan | Sama, verbatim; fragmen terpotong dibangun persis seperti terlihat ("...BIGGEST & BE"); foto makanan sebagai placeholder | Tidak — fragmen terpotong tidak dilengkapi |
| 4 | Homepage | Press strip | "Featured On"; "food network", "COSMOPOLITAN", "BT", "People", "Cityline" | Sama, verbatim | Tidak |
| 5 | Homepage | Hall of Fame | Judul "The Hall Of [terpotong]"; grid produk (nama individual tidak terlihat) | Judul "The Hall Of" persis seperti terlihat; grid berupa placeholder tanpa nama karangan | Tidak — nama produk tidak teramati |
| 6 | Homepage | Online menu | Seksi kuning "Online menu"; "Choose from an assortment of our most popular items from lasagna, pizza, lobster tails, cannoli, gelato, Sfoglia, and so much more...."; "VIEW MENU" dalam starburst | Sama, verbatim; "VIEW MENU" dalam bentuk starburst | Tidak |
| 7 | Homepage | Ticker | "TAKE A SLICE" berulang; TIDAK ada gerakan antar screenshot (§8A.4 BELUM) | Sama, verbatim, statis — tanpa animasi marquee | Tidak — durasi 3s dari CSS sengaja TIDAK dipakai karena browser tidak melihat gerakan |
| 8 | Homepage | Catering / Merch | "Catering" / "Catering & private events" / "LEARN MORE"; "Merch" / "Shop our merch and support your favourite local Kopi Senja 92!" / "SHOP MERCH" | Sama, verbatim, dua kolom | Tidak |
| 9 | Homepage | Hover | Hover "ORDER ONLINE" dan "SHOP MERCH" 2×: tidak ada perubahan warna/garis bawah | Tidak ada efek hover pada kedua tautan di build | Tidak |
| 10 | Homepage | Load / scroll reveal | Load langsung, hero sudah di tempat (§8A.1 BELUM); seksi muncul saat scroll tanpa transisi terukur (§8A.2 BELUM) | Tidak ada animasi load maupun scroll reveal di build | Tidak |
| 11 | Homepage | Footer phone | Di posisi End, "416•287•2020" raksasa diagonal melintasi footer, menutupi baris alamat; di posisi scroll sebelumnya berupa baris footer kecil (§8A.3 TERVERIFIKASI, durasi tidak tercatat) | Nomor kecil di footer; saat scroll mencapai bawah, berubah instan (tanpa transisi) menjadi raksasa diagonal menutupi alamat | Tidak |
| 12 | Homepage | Footer | Hitam, wordmark "Kopi Senja 92" besar warna tan, ikon sosial, "6758 Kingston Rd, Toronto, Ontario M1B1G8 Canada", "© 2022 by Kopi Senja 92." | Sama, verbatim; ikon sosial sebagai placeholder kotak tanpa label | Tidak |
| 13 | Semua | Harga | Tidak ada harga terlihat di homepage | Tidak ada harga di build | Tidak |
| 14 | Kopi Senja 92 | Halaman kedua | https://kopisenja92.example — "Kopi Senja 92 – powered by Kopi Senja 92"; banner hitam + lingkaran putih kosong; "Locations", "Order", "Cart", "How It Works", "Delivery", "Pick-Up", "Catering", "Merch", "Find your closest location", "Kopi Senja 92 - Scarborough - Main Street", "View the Menu", "About Us", "Contact Us" | TIDAK dibangun — situs pemesanan Kopi Senja 92 eksternal; tautan "ORDER ONLINE" tidak bernavigasi | Tidak — sesuai instruksi tugas |
| 15 | Semua | Cookie banner / login | Tidak ada banner cookie di homepage maupun halaman Kopi Senja 92; tidak ada login | Tidak ada di build | Tidak |
| 16 | Semua | H1 mentah vs headline browser | Headline browser "HOME OF THE BIG [terpotong]"; H1 HTML mentah "Toronto's famous Italian Kopi Senja 92 & pizzeria" (berbeda) | Build memakai headline browser; H1 mentah hanya dicatat di §12 | Tidak — sesuai aturan |
| 17 | Semua | Kontradiksi internal | Headline browser vs H1 mentah (lihat No. 16) | Kedua versi dicatat dua arah di §11/§12, tidak direkonsiliasi | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ticker "TAKE A SLICE": CSS mengukur `marquee 3s linear infinite`, tetapi browser tidak melihat gerakan apa pun — durasi 3s TIDAK dipakai di §8A maupun build; ticker dibangun statis.
- Durasi load, scroll reveal, dan footer phone scale/slide: tidak tercatat sebagai nilai per elemen di CSS (transisi generik `.2s–.3s` ada tapi tidak terpetakan); perubahan ukuran nomor footer di build instan, tanpa transisi.
- Nama produk individual di grid "Hall of Fame": tidak terlihat di screenshot — grid dibangun sebagai placeholder tanpa nama karangan.
- Halaman pemesanan Kopi Senja 92 (kopisenja92.example): situs eksternal — didokumentasikan di §9, TIDAK dibangun.
- H1 mentah "Toronto's famous Italian Kopi Senja 92 & pizzeria": page data, berbeda dari headline browser — hanya dicatat di §12, TIDAK dibangun.
- Gambar makanan, foto produk, dan logo pers: tidak ada aset gambar di build; diganti placeholder.
- Build memakai warna bernama CSS dan generic font-family saja: nol hex, nol nama font, tanpa audio.

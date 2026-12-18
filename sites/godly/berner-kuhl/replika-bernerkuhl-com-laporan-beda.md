# Laporan Beda — Solstice Roasters Co (gabungan No. 386)

Perbandingan antara situs asli (observasi ulang batch 38, 27 Nov 2026 ~22:00 Makkah + inspeksi terminal) dan build replika di `index.html`.

**CATATAN PENULISAN ULANG: versi ini ditulis ulang sepenuhnya dari observasi ulang.** Observasi pertama situs ini TERBUKTI KARANGAN saat verifikasi Tole (cek curl: homepage asli tidak punya grid produk / "New Releases" / harga SR; nama produk asli berbeda total). Seluruh isi observasi pertama — katalog produk "Our latest", blok "New Releases" berulang, "Shop By Look", nama produk R.1/No.1/T.1, harga SR, daftar "T.1 T-Shirt" 310 varian — adalah karangan. Build LAMA yang memakai isi itu sudah dibuang seluruhnya. Build BARU ini hanya memakai teks yang benar-benar terlihat di layar pada observasi ulang, dan tabel di bawah membandingkan build baru itu dengan situs asli.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header tetap | "BERNERKÜHL.COM" kiri; "Shop", "Collections", "Inventory", "Information" tengah-kiri; "Search", "Cart (0)" kanan; ada di semua posisi scroll | Sama, header fixed di atas | Tidak |
| 2 | Homepage | Hero | Dua foto besar berdampingan selebar viewport, berlabel kecil putih "01" dan "02"; tanpa judul section | Sama, dua blok foto kalem berlabel "01" dan "02" | Tidak — foto diganti blok warna kalem (tanpa aset gambar) |
| 3 | Homepage | Garis di bawah hero | "Solstice Roasters Co" dan "55.6761° N, 12.5683° E" | Sama, verbatim | Tidak |
| 4 | Homepage | Strip bernomor 01–05 | Lima item gambar dengan caption verbatim ("01 1-57O57 Blazer Woolcash 009 Black", "02 New Arrivals", "03 5-2A10 Solstice Roasters Co Kuhl x Deriv Car Shoe Suede 066 Chocolate", "04 About", "05 4-27K23 Roll Neck Lana 081 Grey"); bergerak horizontal pelan ke kiri, looping | Sama, caption verbatim; bergerak pelan ke kiri via JS dengan kecepatan simulasi 20 piksel/detik (diungkap di §11 spec; nilai asli "tidak tercatat") | Tidak — kecepatan loop adalah simulasi yang diungkap, bukan nilai terukur |
| 5 | Homepage | Section DERIV | Judul "Solstice Roasters Co x DERIV"; teks kolaborasi lengkap verbatim; tautan "■ DISCOVER THE COLLABORATION"; dua foto di kanan | Sama, teks verbatim; dua blok foto di kanan | Tidak |
| 6 | Homepage | Grid AW26 / New Arrivals | Tile HANYA foto, berbaris; teks terlihat hanya "AW26" — "New Arrivals" — "01" — "02"; tanpa nama produk dan tanpa harga | Sama, tile blok foto saja tanpa nama dan tanpa harga | Tidak |
| 7 | Homepage | Section outerwear | Judul "Solstice Roasters Co" / "Made In Scotland outerwear"; teks lengkap verbatim termasuk typo "again"; tautan "■ Check out the Hancock Rubber Coat" — "01" — "02"; dua foto di kanan | Sama, teks verbatim termasuk typo "again" | Tidak |
| 8 | Homepage | Newsletter | "Newsletter" — kolom "Email Address" — tombol "SIGN UP" | Sama; tombol non-fungsional (tidak ada submit yang diuji) | Tidak |
| 9 | Homepage | Contact + footer | "Contact", "Email us :", "General enquiries: hello@solsticeroastersco.example", "Office Hours:", "0900 - 1730 UTC", "Instagram", "Shipping and Returns", "Terms", "Terms of Service", "Refund policy", "Stockists", "Withdraw", "© 2026 Solstice Roasters Co. All rights reserved." | Sama, verbatim | Tidak |
| 10 | Homepage | Harga / mata uang | TIDAK ADA harga dan TIDAK ADA mata uang yang terlihat di layar mana pun | TIDAK ADA harga yang dibangun | Tidak |
| 11 | Homepage | Hover navigasi | Hover "Shop" / "Collections" / "Inventory" / "Information" 2×: tanpa perubahan | Tanpa perubahan (tanpa efek hover) | Tidak |
| 12 | Homepage | Scroll | Section muncul begitu masuk viewport, tanpa fade/slide/parallax; gambar dimuat progresif | Tanpa animasi scroll | Tidak |
| 13 | Inventory | Header + judul | Header tetap yang sama; "Inventory" di kiri, "A catalog of inspiration, necessities and events." di tengah | Sama, verbatim | Tidak |
| 14 | Inventory | Baris foto | Satu baris lima foto hitam-putih bernomor "05"–"01" dari kiri ke kanan (foto "05" terpotong di tepi kiri); tanpa caption selain nomor; tanpa gerakan | Sama, lima blok foto bernomor "05"–"01", statis | Tidak — foto diganti blok warna kalem |
| 15 | Inventory | Newsletter / Contact / footer | Sama seperti homepage | Sama, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto asli tidak bisa direplika — tidak ada aset gambar yang diunduh; semua foto digantikan blok berwarna kalem (abu-abu terang, hitam, cokelat) dengan label/nomor yang sama. Ini batasan build, bukan perbedaan teks.
- "Subtotal 0 SR" — hanya ada di laci keranjang yang tertutup (data halaman); laci tidak pernah dibuka dan teks itu tidak terlihat di layar. Tidak dibangun.
- Garis tanggal/waktu footer ("27 NOVEMBER 2026 20:00" / "20:01") — hanya ada di data halaman; tidak terlihat di screenshot mana pun. Tidak dibangun sebagai teks footer.
- Wording tautan hero ("Outerwear" / "Deriv x Solstice Roasters Co Kuhl") — tidak terlihat sebagai teks di layar (hanya label "01"/"02" yang terbaca di foto hero). Tidak dibangun sebagai teks.
- Label "02" hero yang sempat tampak sebagai persegi putih kosong yang lebar — detail visual yang tidak dijelaskan, bukan animasi; tidak dibangun.
- Reload mengembalikan posisi scroll sebelumnya (bukan ke atas) — perilaku browser, bukan animasi; tidak dibangun.
- Hover tile grid produk AW26 tidak diuji saat observasi — efek hover tile tidak diketahui; build tidak memberi efek hover pada tile.
- Gambar dimuat progresif saat scroll (2 gambar ter-decode di atas, 58 di bawah) — pemuatan, bukan animasi gerakan; tidak dibangun.
- Kecepatan loop strip bernomor di build (20 piksel/detik, ≈75 detik per set 5 item) adalah nilai SIMULASI netral yang diungkap di §11 spesifikasi; nilai asli "tidak tercatat" (tidak ada durasi CSS untuk loop strip; gerakannya kemungkinan digerakkan JS). §8A #1 tetap "tidak tercatat" untuk durasi.
- Jumlah tile grid AW26 di build = 45 (terukur dari HTML situs: 45 blok `arrivals-block_item`, masing-masing 2 gambar) — observasi ulang tidak menyebut jumlah tile, jadi angka ini berasal dari HTML situs, bukan dari laporan observasi; draf awal memakai 4 tile, diperbaiki saat verifikasi.
- Tidak ada banner cookie yang muncul di kedua pemuatan; tidak ada pop-up; tidak ada gerbang login.

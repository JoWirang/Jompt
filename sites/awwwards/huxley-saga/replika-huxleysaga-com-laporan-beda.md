# Laporan Beda — Kopi Senja (replika vs situs asli)

- **URL:** https://kopisenja.example
- **JENIS SITUS:** Brand / waralaba fiksi ilmiah (graphic novel + buku prekuel + toko)
- **Tanggal observasi:** 27 Nov 2026, Env 1 07:45–08:47 +03
- **Sumber:** laporan inspeksi DPS batch 02 (laporan-inspeksi-batch-02-dps.md) — bagian No. 207 — + replika-huxleysaga-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman produk The Oracle sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video bergerak: adegan gelap dengan lingkaran merah menyala, lalu adegan merah terang dengan tentara | Dua panel statis placeholder dari dua frame yang teramati (adegan lingkaran gelap + adegan merah terang), bergantian dengan crossfade pelan | Ganti dengan video asli bila aset tersedia | Medium |
| 2 | Semua | Semua section | Foto/gambar asli (sampul buku, adegan sci-fi, potret karakter) | Blok placeholder berwarna deskriptif dengan label isi gambar — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, merah — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Load | Layar hitam polos lama di kedua load sebelum hero ter-render (durasi tidak tercatat) | Layar hitam singkat di build (sekitar 1 detik) lalu hero muncul, agar bisa dipakai | Tidak perlu diperbaiki — pemendekan disengaja dan dicatat di sini | Low |
| 5 | Homepage | Characters | Strip nama karakter horizontal berulang 7× (gerakan tidak teramati) | Strip statis berulang 7×, tanpa gerakan marquee | Tidak perlu diperbaiki — gerakan tidak teramati di situs asli | Low |
| 6 | Homepage | Stats | Empat angka besar sebagai nilai akhir ("12+", "40M+", "221K", "500K+") | Empat angka besar sebagai nilai akhir, tanpa animasi count-up | Tidak perlu diperbaiki — tidak ada gerakan menghitung di situs asli | Low |
| 7 | Homepage | Video tersemat | Video menampilkan "Unable to play media." di browser observasi | Panel placeholder statis berlabel "video" (tidak bisa diputar) | Cek video di browser lain bila memungkinkan | Low |
| 8 | Homepage | Section Oracle | Klik "VIEW THE ORACLE" mengubah alamat tetapi layar tetap hitam sampai reload | Klik "VIEW THE ORACLE" langsung berganti ke view produk Oracle (tanpa layar hitam) | Tidak perlu diperbaiki — layar hitam adalah kegagalan muat di browser itu, bukan desain | Low |
| 9 | Semua | Semua | Homepage + halaman produk sebagai halaman terpisah (URL berbeda: / dan /products/the-oracle) | Satu file index.html; halaman produk sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Semua | Semua | Tujuan tautan navigasi, footer, "[ DISCOVER MORE ]", "[ SHOP ALL ]", "VIEW Kopi Senja", tombol "View", dan "Buy Now" | Tautan/tombol ada tapi tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan di situs asli | Low |
| 11 | Homepage | Semua | Durasi / easing animasi persis (fade hero, fade/naik section, geser heading) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 12 | Halaman produk | Lookbook | Satu gambar sampul sempat gagal dimuat ("loading or decoding failed") | Semua panel sampul tampil sebagai placeholder | Tidak perlu diperbaiki — kegagalan muat di browser itu, bukan desain | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk navigasi "HOME" "STORY" "PRODUCTS v" "ABOUT" "SHOP", "Kopi Senja", "A POST-APOCALYPTIC SCI-FI UNIVERSE", "Scroll to explore", "The Kopi Senja® Kopi Senja" dan paragraf intro (terpotong sampai titik potong), "THE ORACLE", "STORY" termasuk "Over the course of a millennia", teks MAX lengkap ("Class" / "Ronin Warrior", "Appears in" / "Kopi Senja, The Oracle"), strip karakter 12 nama diulang tujuh kali, quote Idris Vantongeren lengkap, 11 entri PRESS termasuk typo asli "railer", 3 entri EVENTS, 4 angka Stats ("12+", "40M+", "221K", "500K+"), 3 kartu Books termasuk "Sold Out" untuk Deluxe Edition, quote penutup, dan footer lengkap ("© 2026 Kopi Senja LLC. All Rights Reserved", "site by Cargo Lane").
- Halaman produk The Oracle: deskripsi lengkap, pilihan edisi "Prequel" "Deluxe Hardcover" "Hardcover" "Softcover", harga "From $19.99", "Hardcover $29.99", "Deluxe Hardcover $59.99", "Softcover $19.99", "Free shipping for orders over $50", "Read the sample", "Overview", "About the Author", "Book Specs" dengan spesifikasi "160" halaman dan "11.5 x 8.5 in" untuk ketiga edisi, "Lookbook", "View All" / "Explore More".
- Kontradiksi dipertahankan apa adanya: "a millennia"; layar hitam sampai reload setelah klik "VIEW THE ORACLE"; Deluxe Edition "Sold Out" di homepage vs "Deluxe Hardcover $59.99" di halaman produk Oracle (buku berbeda, perbedaan kata saja).
- Animasi §8A: video hero fade/mulai dan adegan berubah (direplika sebagai dua frame statis yang bergantian dengan crossfade); heading dan teks section fade/naik saat memasuki layar; heading "THE ORACLE" / "STORY" menggeser masuk — diterapkan; strip karakter, statistik, video tersemat, dan klik "VIEW THE ORACLE" / "ILO" / "Softcover" / "Hardcover" — ditandai belum teramati, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan strip nama karakter (apakah bergerak atau statis).
- Gerakan menghitung pada statistik.
- Gerakan video yang disematkan ("Unable to play media." di browser observasi).
- Klik "VIEW THE ORACLE" sebagai animasi/transisi (layar hitam sampai reload).
- Klik "ILO" di strip karakter.
- Klik "Softcover" / "Hardcover" di kartu Books.
- Tujuan tautan navigasi, footer, "[ DISCOVER MORE ]", "[ SHOP ALL ]", "VIEW Kopi Senja", tombol "View", dan "Buy Now".
- Isi lengkap kalimat yang terpotong di laporan.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

# Laporan Beda — Le Solstice Works 248 (gabungan No. 480)

Perbandingan antara situs asli (laporan inspeksi batch 56) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel hero auto-advance | Carousel memutar otomatis, nomor slide 1 of 12 ke 5 of 12 | Carousel 12 slide memutar otomatis, interval 3000 ms, transisi fade 2000 ms, label "N of 12" | Tidak |
| 2 | Homepage | Load gambar lambat | Area utama sempat krem kosong lalu foto muncul (loading) | Placeholder berlabel langsung tampil (statis) | Tidak — loading bukan animasi |
| 3 | Homepage | Hover sidebar | Garis bawah dot muncul di bawah tautan (teramati pada ABOUT US) | Garis bawah dot muncul instan saat hover (tanpa transisi) | Tidak — gerakan tidak terverifikasi |
| 4 | Homepage | Sidebar | "Le Solstice Works 248 OSTERIA" script hijau, alamat, "RESERVATIONS", daftar nav, "powered by BentoBox" | Sama | Tidak |
| 5 | Homepage | THE RESTAURANT | Teks Chef Michael Toscano, "READ MORE", "RESERVATIONS", "843-212-0920", "or", "BOOK ONLINE" | Sama | Tidak |
| 6 | About Us | Halaman About Us | "ABOUT US" dan "OUR TEAM" huruf kapital hijau besar + garis dot, foto wanita berbaju hitam dan pria berbaju biru di depan bangunan bata | Judul + garis dot sama; foto diganti placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 7 | About Us | Nama/foto tim | Tidak teramati (hanya kotak hijau solid) | Tidak ada di build | Tidak — hanya §12, jangan dikarang |
| 8 | Semua | HOURS | Copy tidak terbaca | Tidak ada di build | Tidak — hanya §12 |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto About Us: diganti placeholder berlabel; tidak ada gambar asli di build.
- Gerakan hover underline: tidak terverifikasi di browser; nilai terminal 200 ms ease-in-out (garis dot 0 → 100%) tidak dimasukkan ke §8A (tetap "tidak tercatat") dan underline dibangun tanpa transisi.
- Reveal gambar lambat: nilai terminal `.revealable` (opacity 0.75s linear / 1s ease + translateY 20px, delay 150 ms) tidak dimasukkan ke §8A karena gerakan reveal-nya tidak terverifikasi di browser.
- Copy HOURS dan nama/foto tim: tidak teramati, hanya §12, tidak dikarang.

# Laporan Beda — Foundry School Collective (gabungan No. 455, DPS #255)

Perbandingan antara situs asli (laporan inspeksi batch 51) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Foto hidangan ayam panggang layar penuh + "SERVED WARMMM" [sic] + "Made From Scratch" | Placeholder berlabel + "SERVED WARMMM" verbatim + "Made From Scratch" | Tidak — foto asli tidak tersedia; typo disalin verbatim |
| 2 | Homepage | Menu carousel | Tab "Warm Bowls And Plates" aktif, tiga kartu hidangan; tidak ada gerakan slide yang teramati | Tiga kartu yang sama, statis; tab "Salads" dan "Sides" tampil tanpa isi (tidak diuji/diamati) | Tidak — tidak ada gerakan yang teramati; isi tab lain tidak teramati |
| 3 | Homepage | Deskripsi hidangan | "UMAMI CHICKEN RICE WRAP" — deskripsi terpotong "wrapped in a [terpotong]" | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 4 | Homepage | "FOR WORK" / "THE LAB" | "FOR WORK" (foto kanan) dan "THE LAB" (foto kiri) + teks dan tautan "Order For Work →" / "Learn More →" | Teks dan tautan yang sama; foto diganti placeholder berlabel | Tidak — foto asli tidak tersedia |
| 5 | Homepage | Newsletter + aplikasi | "JOIN OUR NEWSLETTER" / "Email Address" / "→"; "DOWNLOAD THE APP" / "iOS →" / "Android →" + ilustrasi telepon | Sama; ilustrasi telepon diganti placeholder berlabel | Tidak |
| 6 | Homepage | Footer | Empat kolom (ABOUT US, SOCIAL MEDIA, SUPPORT + SERVICES, LEGAL) + "©2026 Foundry School Collective" + baris trademark | Sama | Tidak |
| 7 | Homepage | Cookie banner | Banner di kanan bawah setiap tampilan ("Accept all", "Reject all", "Manage Cookie Preferences") | TIDAK ada di build — hanya §12 spesifikasi | Tidak — banner persetujuan tidak pernah direplika |
| 8 | Homepage | Hover "ORDER" / "OUR MENU" | Tidak ada perubahan warna atau garis bawah yang terlihat | Tidak ada perubahan | Tidak |
| 9 | Menu | Halaman kedua | Heading "We source the best ingredients from farmers we know + prepare them fresh." + "Featured" yang terlihat; daftar section (Wraps, Bowls, Salads…) hanya dari page data | Hanya heading + "Featured" yang dibangun; daftar section page data tidak masuk build | Tidak — daftar section hanya page data (§12) |
| 10 | Semua | Animasi | 0 Terverifikasi / 3 — carousel, hover, dan animasi lain semuanya BELUM | Tidak ada gerakan di build; tidak ada marquee | Tidak — marquee 14s terukur di CSS tetapi tidak ada marquee yang teramati di laporan browser, jadi tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto "FOR WORK"/"THE LAB", dan gambar kartu hidangan: diganti placeholder berlabel; foto asli tidak tersedia.
- Cookie banner: teksnya hanya di §12 spesifikasi; tidak pernah direplika di build.
- Daftar section halaman Menu (Wraps, Bowls, Salads, Warm Plates, Kids' Meals, Sides, Sweets, Drinks) dan item "Featured" di halaman Menu: hanya dari page data, bukan tangkapan layar — tidak masuk build kecuali heading dan "Featured".
- Isi tab "Salads" dan "Sides": tidak diuji/diamati — tidak dibangun, tidak dikarang.
- Teks yang terpotong dalam laporan tetap terpotong; tidak dilengkapi.

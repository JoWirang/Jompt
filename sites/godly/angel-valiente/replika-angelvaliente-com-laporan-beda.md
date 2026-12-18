# Laporan Beda — Cinder Press 63 STUDIO (gabungan No. 371)

Perbandingan antara situs asli (laporan inspeksi batch 35 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar dan header | Latar putih; nama studio bertumpuk 5 baris di kiri atas, "INFO" di kanan atas, header tetap | Sama, verbatim, satu kata per baris: "ÁNGEL" / "Cinder Press 63" / "STUDIO" / "FOR" / "DESIGN"; "INFO" kanan atas | Tidak |
| 2 | Homepage | Grid proyek | Grid 3 kolom, 12 ubin persegi; gambar proyek tidak pernah render — ubin putih kosong, hanya judul di tepi bawah tiap ubin | Sama: 12 kotak putih kosong netral, judul verbatim di tepi bawah tiap ubin ("NORMAL SHELF", "SOFTO", "SOFIA", "ONDE", "KOLUM", "NOMADE", "KUBO", "ARCO", "DINO", "NORMAL", "BIRD & BEE", "TESSA") | Tidak — ubin diberi garis tepi abu-abu sangat muda agar kotak kosongnya terlihat; gambar tidak dipakai |
| 3 | Homepage | Footer | Baris "© ÁNGEL Cinder Press 63 ALL RIGHTS RESERVED"; ikon amplop kiri bawah, ikon kamera kanan bawah (fixed) | Sama, verbatim; ikon amplop dan kamera digambar sebagai ikon garis sederhana di sudut bawah | Tidak |
| 4 | INFO | Isi | "CONTACT", "→ hello@cinderpress63.example", "ADDRESS", "SOFIENBERGGATA 57A, 0563 / OSLO (NORWAY)", "SOCIAL", "→ INSTAGRAM", "→ LINKEDIN", "ABOUT", dua paragraf ABOUT, "© ÁNGEL Cinder Press 63 ALL RIGHTS RESERVED" | Sama, verbatim, sebagai tampilan kedua di file yang sama (klik "INFO" menampilkannya, klik nama studio kembali) | Tidak |
| 5 | INFO | Varian spasi | Di layar "AND LECTURING"; di page source "ANDLECTURING" tanpa spasi | Build memakai bentuk layar "AND LECTURING" | Tidak — varian source dicatat di §12 spesifikasi |
| 6 | Semua | Load | Halaman terbuka putih hampir kosong; tidak ada loader, fade, slide, rotasi, atau loop | Tidak ada animasi load di build | Tidak |
| 7 | Semua | Scroll | Judul dan ubin muncul seketika saat masuk viewport; header dan ikon sudut tetap menempel (sticky) | Tampil statis; header dan ikon sudut fixed | Tidak |
| 8 | Semua | Hover | Hover ubin proyek dan "INFO" (2x): tidak ada perubahan sama sekali | Tidak ada perubahan hover di build | Tidak |
| 9 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar proyek tidak pernah render di browser — build memakai kotak putih kosong netral + judul di tepi bawah tiap ubin, sesuai yang terlihat di browser; bukan gambar, bukan placeholder berlabel.
- Nilai CSS dari inspeksi terminal (opacity 100–333ms, panel 450ms, fade-pulse-in .5s + 12s, spin-loading 12s, transisi gambar transform 1s / opacity 800ms): browser tidak melihat gerakan apa pun, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL dan tidak direplika sebagai animasi di build; semua durasi §8A tetap "tidak tercatat".
- Halaman proyek tidak dibuka di sesi observasi — ubin di build adalah tautan data-dead.
- Bentuk pasti ikon amplop dan ikon kamera tidak terekam lebih detail dari "ikon amplop kecil" dan "ikon kamera kecil" — build memakai ikon garis sederhana.

# Laporan Beda — Camille Laurent Digital (gabungan No. 342)

Perbandingan antara situs asli (laporan inspeksi batch 29 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Latar putih, satu viewport tetap, tanpa header/menu/footer/gambar/scrollbar | Latar putih, satu viewport tetap, overflow tersembunyi (tidak bisa di-scroll) | Tidak |
| 2 | Homepage | Blok teks | Satu blok teks serif miring biru terang, diagonal / dalam perspektif, memenuhi bagian tengah; teks yang sama terulang tiga kali dalam struktur halaman | Blok teks yang sama, serif miring biru, terulang tiga kali sebagai tiga muka silinder 3D | Tidak |
| 3 | Homepage | Teks verbatim | "Camille Laurent Digital is a designer & developer who lives and works in London. Engaged in the fields of editorial, publishing, fashion, music and art, his work has been recognised by publications and institutions internationally…" ; "†" ; "Fenwick Mallory studio" ; "May 2019 – May 2022" ; "Margin Type Foundry" ; "July 2017 – April 2019" ; "AYE Studio" ; "July 2015 – December 2015" ; "@" ; "hello@camillelaurentdigital.example" ; "¶" ; "D&BD —" ; "April 2016 –" ("Camille Laurent Digital" kapital; "recognised" dengan "s") | Sama, verbatim, di tiap pengulangan blok | Tidak |
| 4 | Homepage | Loop roda/silinder | Blok teks berputar terus-menerus seperti roda/silinder vertikal dalam perspektif; baris miring, mengecil ke tepi atas dan bawah, berjalan melewati viewport; pengulangan berikutnya masuk saat sebelumnya keluar | Silinder 3D (tiga muka, 120° tiap muka) berputar terus-menerus, loop 39s linear infinite (corkscrew dari CSS terminal) | Tidak — geometri keyframes asli (rotateY + translateY + rotate) diaproksimasi, bukan disalin |
| 5 | Homepage | Teks terpotong | Teks terpotong di tepi atas dan bawah viewport saat bergerak | Teks terpotong di tepi atas dan bawah viewport (overflow tersembunyi) | Tidak |
| 6 | Homepage | Hover tautan studio | Hover "Fenwick Mallory studio" dan "Margin Type Foundry": tidak ada perubahan terlihat (tanpa underline, warna, atau ukuran) | Tidak ada efek hover khusus | Tidak |
| 7 | Homepage | Tautan | Tiga tautan studio, tautan email "hello@camillelaurentdigital.example", tautan "D&BD —" | Tautan studio mengarah ke alamat aslinya (tautan mati di file mandiri — data-dead); email memakai mailto | Tidak — tautan eksternal tidak dibuka dari build mandiri |
| 8 | Halaman kedua | Fenwick Mallory studio | Situs eksternal https://camillelaurentdigital.example (header, "Information"/"Work", deretan gambar, tautan "Creative Writing" dan "Printwerk") | Tidak direplika di build (situs eksternal, §12 saja) | Tidak |
| 9 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 10 | Semua | Fade saat load | Tidak ada fade saat load yang teramati | Tidak ada fade saat load di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Geometri persis keyframes corkscrew (rotateY + translateY + rotate, 5 varian a/b/c/d/e): build mengaproksimasi efek visual roda/silinder dengan silinder 3D tiga muka; durasi loop 39s linear infinite dipakai persis dari CSS terminal.
- Halaman kedua Fenwick Mallory studio: situs eksternal milik pihak lain — hanya didokumentasikan, tidak direplika.
- Perkiraan "kira-kira satu pengulangan blok sudah lewat" setelah 8 detik adalah pengamatan, bukan waktu loop terukur — tidak dipakai sebagai durasi.

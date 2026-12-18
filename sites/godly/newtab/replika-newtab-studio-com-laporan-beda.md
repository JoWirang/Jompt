# Laporan Beda — Folio System Works (gabungan No. 354)

Perbandingan antara situs asli (laporan inspeksi batch 31 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header dan footer tetap | Header atas "Folio System Works — works, about, contacts" + "italiano"; footer bawah "© Folio System Works Studio 2020 – all rights reserved" + tiga nama dan nomor (Tommaso Boccheni, Gabriele Boggio, Carlo Candido Todesco) | Sama, verbatim, header dan footer fixed | Tidak |
| 2 | Homepage | Kanvas scroll | Bentuk starburst/blob pink besar dan wordmark raksasa "Folio System Works(Studio)" bergerak mengikuti scroll; poster proyek miring terbang masuk di tepi-tepi | Sama: bentuk pink, wordmark, dan poster placeholder bergerak mengikuti scroll lewat JS scroll listener; durasi tidak tercatat | Tidak — poster diganti blok placeholder netral |
| 3 | Homepage | Teks poster | "URBAN J..." "Jazz Win..." "CULTURAL..." "MUSEUM OF URBAN JAZZ" (sebagian terlihat), "A JAZZ..." — terpotong persis seperti terlihat | Sama, sebagai teks di blok placeholder poster | Tidak |
| 4 | Homepage | Load | Layar putih hanya dengan header dan footer; wordmark dan bentuk pink muncul hanya setelah scroll | Tidak ada animasi load di build; kanvas tampil dalam keadaan awal (atas halaman) | Tidak — tidak ada gerakan load yang teramati |
| 5 | Homepage | Hover header | Hover "works" mengubahnya menjadi pink, instan, tanpa gerakan | Sama: hover mengubah warna menjadi pink seketika, tanpa transisi | Tidak |
| 6 | Halaman Works | Isi | "Something we did", filter "all" "web" "motion" "identity" "art direction", tiga kolom tautan proyek (33 entri) termasuk ejaan "Times New Yoman", "Allora praticamentw", "Melamanda Rino", "Archivi D'affetto", "Nestlè Kefir"; "instagram" "behance" "say ciao" | Sama, verbatim, sebagai tampilan kedua di file yang sama (klik "works" menampilkannya, klik "Folio System Works" kembali) | Tidak |
| 7 | Halaman Works | Hover tautan work | Tautan berubah pink; blok preview oranye muncul di bagian atas halaman (sebagian besar di luar layar, gambarnya masih pending) | Sama: hover mengubah tautan menjadi pink seketika dan menampilkan blok preview oranye di atas halaman, tanpa slide atau fade | Tidak — thumbnail tidak pernah terlihat di layar, diganti blok placeholder netral |
| 8 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar poster dan thumbnail: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build; 0 gambar ter-decode di homepage dan 0 thumbnail terlihat di halaman Works.
- Nilai CSS scrollVert 7s ease infinite dan spinner poster 3D 6s: keduanya BUKAN gerakan scroll-linked yang teramati di browser, jadi hanya tercatat di section INSPEKSI TERMINAL dan tidak direplika sebagai animasi di build.
- Durasi lightbox WordPress adalah library, bukan animasi konten situs — hanya tercatat di section INSPEKSI TERMINAL, tidak direplika di build.
- Tautan "about", "contacts", dan "italiano" tidak dibuka di sesi observasi — di build, tautan itu data-dead.

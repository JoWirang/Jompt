# Laporan Beda — Les Craft Cohort Works (gabungan No. 505)

Perbandingan antara situs asli (laporan inspeksi batch 61) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Panel Alexandra Tollet pinned/sticky | Gambar tetap menempel di kanan saat grid bergulir | Panel kanan sticky statis (menempel saat scroll), tanpa transisi | Tidak — §8A BELUM; sticky tanpa durasi; gerakan tidak terverifikasi |
| 2 | Homepage | Grid bergulir pelan | Sel-sel grid bergerak pelan ke atas saat scroll | Grid statis yang bisa di-scroll | Tidak — §8A BELUM, durasi "tidak tercatat" |
| 3 | Homepage | Hover navigasi | Tanpa perubahan terlihat | Tanpa perubahan | Tidak — sesuai observasi |
| 4 | Homepage | Load grid | Tanpa animasi loading terlihat; kotak tetap abu-abu polos | Sel tampil langsung sebagai placeholder | Tidak — §8A BELUM |
| 5 | Homepage | Sel grid | Sebagian besar kotak abu-abu kosong; gambar tidak terlihat | Placeholder "[GAMBAR]" + nomor katalog verbatim | Tidak — isi gambar tidak teramati |
| 6 | Homepage | Gambar Alexandra Tollet | Satu-satunya gambar terlihat penuh (persegi hijau di atas, gumpalan ungu di tengah, bentuk cokelat di kiri bawah, garis kuning/biru di kanan, titik-titik biru kecil) | Placeholder berlabel + deskripsi kata-kata atas elemen-elemen gambar; gambar tidak digambar ulang | Tidak — gambar asli tidak tersedia; deskripsi kata-kata sesuai laporan |
| 7 | Homepage | Teks ACTUALITÉS | Teks penuh verbatim, termasuk typo "préhaut" | Teks penuh verbatim, typo dipertahankan | Tidak |
| 8 | Homepage | Footer | Tidak tercapai di observasi | Tidak ada di build | Tidak — teks footer tidak teramati |
| 9 | /collection | Filter | "Filtrer par typologie : Toutes les typologies", "Filtrer par discipline : Toutes les disciplines", "Filtrer par auteur : Tous les auteurs" | Tiga label filter verbatim (statis, bukan dropdown fungsional) | Tidak — fungsi filter tidak teramati/dites |
| 10 | /collection | Grid 6 kolom | 18 sel bernomor verbatim, kotak abu-abu kosong, tanpa caption penulis/tahun | 18 sel bernomor verbatim sebagai placeholder "[GAMBAR]" | Tidak — isi gambar dan caption tidak teramati |
| 11 | Semua | Cookie modal / age gate | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Isi gambar di sel-sel grid: tidak teramati (kotak abu-abu kosong di screenshot); diganti placeholder + nomor katalog verbatim.
- Gambar Alexandra Tollet: diganti placeholder berlabel + deskripsi kata-kata; gambar asli tidak tersedia dan tidak digambar ulang.
- Caption penulis/tahun di halaman /collection: tidak terlihat di screenshot; tidak ada di build.
- Footer: tidak tercapai di observasi; tidak ada di build.
- Durasi animasi: asli "tidak tercatat" (§8A 0/4); build tanpa transisi. Nilai terminal tidak dipetakan ke §8A manapun (sticky tanpa durasi; gerakan grid dan loading tanpa durasi terukur).

# Laporan Beda — Sora Takahashi Co (gabungan No. 370)

Perbandingan antara situs asli (laporan inspeksi batch 34 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Layar penuh biru tua pekat, teks putih seluruhnya | Biru tua (named colour terdekat, tanpa kode hex) / teks putih | Tidak — warna kata-kata saja di spec; build memakai warna bernama terdekat |
| 2 | Homepage | Tiga paragraf | "Hi, I'm Sora Takahashi Co, a designer and art director based in Manchester. I like working with brands, studios and agencies on projects involving identity, digital and print." / "I've had the pleasure of working with a wide range of clients, including Niko, Meridian Motors, Squareplot, Montclair, Bang & Orsen, Burnberry, Beatline, New Ballast and LVMX." / "I'm currently a Senior Designer at Studio D9 in Amsterdam." | Sama, verbatim, kiri atas, max-width 28ch | Tidak |
| 3 | Homepage | Tautan | "Email" (mailto, alamat tujuan tidak tercatat di laporan), "LinkedIn", "Friends" (kanan atas) | Sama; "Email" dan "LinkedIn" data-dead (alamat/tujuan tidak dikarang), "Friends" membuka tampilan Friends | Tidak |
| 4 | Homepage | Hover Friends | "Friends" tampak sedikit lebih pucat saat di-hover — perubahan state instan | Sama; hover "Friends" opacity 0.65 secara instan, tanpa transisi | Tidak |
| 5 | Homepage | Load / scroll | Muncul seketika, sepenuhnya statis; scroll tiga layar tidak mengubah apa pun | Sama; build sepenuhnya statis, tanpa transition/animation apa pun di CSS | Tidak |
| 6 | Friends | Daftar | 30 nama dalam 2 kolom + "Index" di kanan atas, verbatim (termasuk "Jepser Lindqvist") | Sama, 30 nama dalam 2 kolom + "Index" kembali ke homepage | Tidak |
| 7 | Semua | Cookie banner / pop-up / gambar | Tidak ada yang teramati | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Font situs ('F', woff2 kustom) tidak bisa dipakai di file mandiri — build memakai sans-serif generik.
- Tidak ada yang lain: situs satu layar statis dan seluruh konten yang terlihat sudah direplika verbatim.
- CSS situs NOL transition/animation/keyframes — ketiadaan animasi adalah hasil inspeksi terminal, bukan kekurangan data; build tidak mengandung gerakan apa pun.

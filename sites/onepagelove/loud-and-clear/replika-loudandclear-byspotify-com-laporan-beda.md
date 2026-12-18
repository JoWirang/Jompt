# Laporan Beda — Aperture Journal East & Clear by Aperture Journal East (gabungan No. 541)

Perbandingan antara situs asli (laporan inspeksi batch 69) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero load pertama | Hero kosong putih, kartu bawah kosong; header, navigasi, dan strip cookie sudah terlihat | Hero langsung tampil penuh (tidak ada state kosong) | Tidak — kemunculan blank load pertama bukan animasi yang didokumentasikan; §8A 0/4, durasi "tidak tercatat" |
| 2 | Homepage | Hero doodle | Latar hitam sedikit bertekstur, coretan tangan biru, coretan kecil mirip burung berwarna biru dan garis-garis biru | Tidak digambar ulang; hanya headline dengan lingkaran biru pada "Artists" dan garis bawah hijau pada "how music streaming works." | Tidak — doodle hanya dideskripsikan di §3/§11 |
| 3 | Homepage | Hover "Explore now" | Tampak lebih terang biru/violet saat di-hover; tanpa perubahan ukuran/posisi | Statis, tanpa perubahan hover | Tidak — §8A baris 2 BELUM TERAMATI, durasi "tidak tercatat" |
| 4 | Homepage | Kartu takeaway (10 kartu) | Gambar kartu TIDAK termuat di kedua load — persegi putih kosong; hanya satu teks kartu terlihat | 10 kartu placeholder berlabel "[GAMBAR] Kartu takeaway N"; teks kartu yang terlihat ditampilkan sebagai baris keterangan di bawah deretan, bukan ditempel ke satu kartu | Tidak — laporan tidak mencatat kartu nomor berapa yang membawa teks itu; penempatan ke satu kartu akan mengarang |
| 5 | Homepage | 9 teks kartu lainnya | Tidak terlihat di screenshot — tidak tercatat | Tidak ada di build | Tidak — tidak dikarang |
| 6 | Homepage | "BEYOND THE NUMBERS" | 2 area besar + 3 area kecil video/gambar TIDAK termuat — persegi gelap kosong; 6 judul terlihat di bawahnya | 6 placeholder "Video placeholder — video tidak termuat di observasi" dengan 6 judul verbatim | Tidak — video asli tidak tersedia |
| 7 | Homepage | Section lanjutan | Gambar tidak termuat — area putih kosong | Placeholder "[GAMBAR] Gambar section tidak termuat di observasi" per section | Tidak |
| 8 | Homepage | FAQ | Catatan tulisan tangan abu-abu dan panah merah: "per-stream rate", "ROYALTY POOL", "Stream share" [terpotong di tepi kanan tampilan] | Ketiga frasa ditampilkan sebagai satu baris catatan; panah merah tidak digambar | Tidak — teks tetap seperti yang terlihat; "Stream share" tidak dilengkapi |
| 9 | Homepage | Strip cookie | Strip hitam fixed di bawah; TIDAK menutupi halaman; teks + "OK, I UNDERSTAND" | TIDAK ada di build; teks hanya di §12 spesifikasi | Tidak — banner cookie tidak pernah direplika di build |
| 10 | Homepage | Rail bernomor sticky | Rail kiri tetap fixed saat artikel di-scroll (sticky, bukan animasi berdurasi) | Tidak ada (rail milik halaman Takeaways, bukan homepage) | Tidak — halaman Takeaways tidak dibangun |
| 11 | Takeaways | Halaman kedua | "The Takeaways", intro penuh, daftar 10 temuan, tombol "VIEW ALL TAKEAWAYS", rail "5"–"10" + "VIEW ALL", isi Takeaway 1–2 sebagian, gambar Takeaway 1 kosong | TIDAK dibangun; didokumentasikan di §9 spesifikasi | Tidak — halaman kedua didokumentasikan saja |
| 12 | Semua | Durasi animasi | Semua "tidak tercatat" | Semua gerakan tampil statis | Tidak |
| 13 | Semua | GSAP kartu / ticker | GSAP hover-grow kartu 0,45 detik; ticker 25 detik mode <768 px (terminal-only) | Tidak diimplementasikan | Tidak — interaksi hover kartu tidak diuji observasi desktop; mode ticker mobile tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Gambar kartu takeaway, gambar/video "BEYOND THE NUMBERS", dan gambar section lanjutan: tidak termuat di screenshot observasi; diganti placeholder berlabel.
- Strip cookie: teksnya hanya ada di §12 spesifikasi; tidak direplika di build sesuai aturan.
- Halaman kedua Takeaways: didokumentasikan di §9 spesifikasi; tidak dibangun sebagai halaman terpisah.
- 9 teks kartu takeaway lainnya dan isi lengkap Takeaway 1–10: tidak terlihat di screenshot; tidak dikarang.
- Doodle/corentan hero: hanya dideskripsikan; tidak digambar ulang sebagai ilustrasi.
- Semua durasi animasi "tidak tercatat"; build tampil statis (§8A 0/4).

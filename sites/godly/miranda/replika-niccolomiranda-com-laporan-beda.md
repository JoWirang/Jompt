# Laporan Beda — Freja Lind One (gabungan No. 343)

Perbandingan antara situs asli (laporan inspeksi batch 29 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Transisi ke Work | Klik "ALL WORK!" — layar menjadi hampir seluruhnya hitam, tepi kertas sobek terlihat di bawah bar atas, halaman Work muncul setelah menunggu sekitar 5 detik; durasi persis tidak tercatat | Klik "ALL WORK!" — overlay hitam dengan tepi sobek muncul, lalu tampilan Work setelah jeda generik singkat | Tidak — durasi persis tidak tercatat; jeda build adalah placeholder generik |
| 2 | Homepage | Scroll reveal section | Section muncul saat di-scroll; tidak ada durasi fade/slide yang teramati | Section tampil statis saat di-scroll | Tidak — tidak ada gerakan yang teramati |
| 3 | Homepage | Carousel karya (drag) | Berlabel "TIP: DRAG THE IMAGE SIDEWAYS"; percobaan drag timeout, tidak ada gerakan terverifikasi | Deretan horizontal yang bisa di-scroll (overflow); tanpa gerakan drag yang diklaim | Tidak — gerakan drag tidak terverifikasi |
| 4 | Homepage | Hover kartu karya "AvroKO" | Tidak ada perubahan terlihat | Tidak ada efek hover khusus | Tidak |
| 5 | Homepage | Gambar karya | Gambar termuat berselang-seling (5 ter-decode, 2 pending; lalu 7 tidak tersedia di satu momen); placeholder "Background Image" terlihat di baris atas | Placeholder berlabel (bukan gambar asli); "Background Image" tampil sebagai placeholder di baris koran | Tidak — gambar asli tidak tersedia |
| 6 | Homepage | Menu hamburger | Tidak dibuka — isinya tidak tercatat | Ikon hamburger tampil, tidak membuka menu | Tidak — isi tidak tercatat |
| 7 | Homepage | Awards | 12 baris penghargaan (AWWWARDS x12/x01/x07/x12/x01, CSSDA x04/x02/x01, FWA x03, THE FWA x02, dst.) | Sama, 12 baris | Tidak |
| 8 | Homepage | Testimoni | 6 kartu testimoni bertumpuk horizontal | 6 kartu dalam deretan horizontal yang bisa di-scroll | Tidak |
| 9 | Homepage | Footer | "LET'S TALK!" + blok "Let's create something together / Email Me" berulang 3× + "Freja Lind One©" + "Legal" + "TWITTER · INSTAGRAM · DRIBBBLE · BEHANCE" | Sama | Tidak |
| 10 | Work | Kolom proyek | Kolom krem kosong dengan nama vertikal + tag "NEW" + tahun (31 gambar tidak tersedia di tangkapan) | Kolom krem dengan nama vertikal + tag "NEW" + tahun, tanpa gambar | Tidak — sesuai tangkapan observasi |
| 11 | Work | "EmailMe" | Tertulis "EmailMe" tanpa spasi | Sama, "EmailMe" | Tidak |
| 12 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar karya, foto, dan gambar perangko: diganti placeholder berlabel; tidak ada gambar asli di build.
- Gerakan drag carousel: tidak terverifikasi (percobaan drag timeout), jadi carousel tampil sebagai deretan yang bisa di-scroll tanpa gerakan drag yang diklaim.
- Durasi transisi halaman ke Work: tidak tercatat (pengamatan hanya mencatat halaman Work muncul setelah menunggu sekitar 5 detik); build memakai jeda generik singkat.
- Deskripsi proyek yang terpotong dengan "…" (hanya data halaman, §12): tidak masuk build.
- Isi menu hamburger: tidak tercatat karena menu tidak dibuka saat observasi.
- Nilai bettermarquee 4s dan doodle-hover 600ms dari inspeksi terminal: tidak dipetakan ke baris §8A mana pun (browser tidak pernah melihat marquee atau doodle-hover bergerak di layar); keduanya hanya ada di section INSPEKSI TERMINAL pada prompt.md.

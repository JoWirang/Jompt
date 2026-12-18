# Laporan Beda — LAB — Cinder Press 79 (gabungan No. 549)

Perbandingan antara situs asli (laporan inspeksi batch 70) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll-driven image swap — panel gambar kanan | Teks kiri tetap, gambar kanan berganti tiap langkah scroll; terlihat di kedua arah scroll | Teks kiri menempel (sticky), galeri kanan berganti mengikuti posisi scroll; tanpa durasi | Tidak — mekanisme asli adalah position:sticky, bukan transisi berdurasi; durasi "tidak tercatat" (§8A Terverifikasi) |
| 2 | Homepage | Hover — tautan "cinderpress79.example" | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap (tetap merah dan bergaris bawah) | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 3 | Homepage | Load — panel gambar kanan | Persegi abu-abu pucat kosong pada load pertama, gambar ter-render setelah reload dan scroll | Panel tampil sebagai placeholder sejak awal; keadaan blank load pertama tidak direplika | Tidak — pemuatan gambar, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 4 | Homepage | Intro | "Cinder Press 79 is a multidisciplinary designer focused on digital interfaces and identities. In the LAB he experiments with ideas and side projects. A selection of previous projects:" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Proyek Cinder Press 79 SUPPLY | Judul, paragraf, tujuh item daftar (creative direction … communications), tautan merah "Visit cinderpress79.example" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Galeri Cinder Press 79 Supply | Laptop grid produk; hoodie hitam "Cinder Press 79"; laptop + smartwatch "00 20"; jam + ponsel "Made in Framer" / "099-004.framer.website"; ponsel "Loader Cinder Press 79" dan "BUY FOR $1" (di DALAM gambar) | Lima placeholder berlabel "[GAMBAR] ..." dengan deskripsi yang sama; "BUY FOR $1" dibangun sebagai teks caption gambar | Tidak — foto asli adalah aset gambar; "BUY FOR $1" dicatat di §11 sebagai teks di dalam gambar |
| 7 | Homepage | Galeri Cinder Press 79 — video compare-slider | Satu video (compare-slider.mp4, muted loop autoplay) di galeri | Placeholder still berlabel "Video placeholder — compare slider", tanpa pemutaran | Tidak — video diganti placeholder berlabel |
| 8 | Homepage | Proyek FORMFEELINGFUNCTION | Judul + paragraf + "Visit formfeelingfunction.com" | Dibangun apa adanya; panel galeri placeholder generik | Tidak — isi gambar galeri proyek ini tidak dideskripsikan di laporan |
| 9 | Homepage | Proyek TALKJS | Judul + paragraf + "Visit talkjs.com" | Dibangun apa adanya; panel galeri placeholder generik | Tidak — isi gambar galeri proyek ini tidak dideskripsikan di laporan |
| 10 | Homepage | Proyek MINIMALISSIMO / MINIMALISM.COM | Hanya judul yang dikutip; body di bawah posisi scroll yang tertangkap penuh | Hanya judul yang dibangun; body tidak dibangun | Tidak — body tidak teramati |
| 11 | Homepage | Tombol "↑" | Menempel di kiri bawah | Dibangun; klik menggulir ke atas | Tidak |
| 12 | cinderpress79.example (eksternal) | Halaman proyek | URL https://cinderpress79.example | Tidak dibangun (URL saja, §9) | Tidak — halaman kedua eksternal, tidak dibangun |
| 13 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto galeri asli: aset gambar; build memakai placeholder berlabel.
- Video compare-slider di galeri Cinder Press 79: diganti placeholder still berlabel, tanpa pemutaran.
- Body MINIMALISSIMO dan MINIMALISM.COM: tidak teramati (di bawah posisi scroll yang tertangkap penuh); hanya judulnya yang dibangun.
- Satu slot gambar yang tetap abu-abu pucat saat loading: keadaan loading tidak direplika.
- Durasi terminal .2s adalah milik tooltip gambar, bukan image swap; tidak dipetakan ke §8A dan tidak dipakai sebagai gerakan di build — hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- H1 "Cinder Press 79 LAB" + "PRODUCT DESIGN AND CREATIVE DIRECTION" dari HTML mentah tidak dikutip sebagai teks terlihat di screenshot; hanya dicatat di §11.
- Build memakai pergantian galeri mengikuti posisi scroll (sticky), tanpa durasi — sesuai mekanisme asli yang terukur di terminal.

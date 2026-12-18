# Laporan Beda — Cinder Press 99 (gabungan No. 553)

Perbandingan antara situs asli (laporan inspeksi batch 71) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel horizontal | Carousel kartu besar membulat di atas latar oranye, tanpa nav atas, scrollbar horizontal tipis bawah | Wadah scroll horizontal native berisi 4 kartu; scrollbar bawah terlihat saat di-scroll | Tidak — scroll horizontal native, tanpa animasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Klik "next slide" carousel | Tidak ada perubahan terlihat setelah klik | Tidak ada tombol next slide yang mengubah view; kartu digeser lewat scroll horizontal | Tidak — gerakan tidak teramati |
| 3 | Homepage | Scroll horizontal | View kembali ke kartu awal; scroll biasa, bukan animasi | Scroll horizontal native, tanpa transisi berdurasi | Tidak — bukan animasi |
| 4 | Homepage | Hover "Thoughts" | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 5 | Homepage | Load | Layout sama di kedua load | Tampil statis sejak awal | Tidak |
| 6 | Homepage | Kartu intro | Wordmark "gwdinc.", headline "Cinder Press 99 is an independent designer working with companies at the edge of new frontiers.", tautan "Thoughts", "Pictures", "Questions", tombol "+" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Kartu portrait | Foto portrait fotografis | Placeholder berlabel "[Foto] Portrait Cinder Press 99" | Tidak — foto asli adalah aset gambar |
| 8 | Homepage | Kartu course | "Everything you need to know for the first year of freelancing", "Fast Forward Freelance", "Register Now"; kartu biru pucat, highlight hijau-limau pada kata "Everything" | Dibangun apa adanya; kata "Everything" diberi highlight hijau-limau | Tidak |
| 9 | Homepage | Kartu proyek | "gsei.ca", "Brand Design, Web Design, Webflow", "Structural engineering for industrial clients"; kartu biru | Dibangun apa adanya; tautan tidak menavigasi (dead link "#", sesuai observasi) | Tidak — dead link sesuai aslinya |
| 10 | Halaman kedua | "Thoughts" → x.com | Hanya "x.com", "403 ERROR", "The request could not be satisfied." | Tidak dibangun; tautan "Thoughts" tidak menavigasi ke halaman yang bisa dipakai | Tidak — halaman kedua eksternal gagal |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto portrait asli: aset gambar; build memakai placeholder berlabel.
- Kartu carousel di luar empat pertama: tidak terlihat di screenshot dan tidak dikutip; tidak dibangun.
- Area "Life lately" dan testimoni: tidak terlihat di screenshot mana pun setelah scroll vertikal; tidak dibangun.
- Nilai `.w-slider-dot` 0.1s (dot navigasi) dan `.text-link` 0.2s (kandidat hover generik) dari inspeksi terminal tidak dipetakan ke §8A — hanya tercatat di section INSPEKSI TERMINAL pada prompt final; semua sel Durasi §8A = "tidak tercatat".

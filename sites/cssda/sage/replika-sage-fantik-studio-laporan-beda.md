# Laporan Beda — OrbitDesk West (gabungan No. 606)

Perbandingan antara situs asli (laporan inspeksi batch 82) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — koin + persentase | Layar hitam, koin emas 3D besar berputar, persentase menghitung naik (0% → 23% → 96% terlihat), "OrbitDesk West ®" + tagline | Hero tampil langsung dalam keadaan sudah dimuat; tanpa animasi loader | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Background hero | Pertama bidang grid wireframe bergelombang putih, kemudian grid titik putih halus; pemicu perubahan tidak tercatat | Hero memakai grid wireframe bergelombang (SVG garis); ruang kosong di bawah hero memakai grid titik (pola dotted) | Tidak — sesuai §11; pemicu perubahan tidak tercatat, jadi tidak dibangun sebagai transisi berdurasi |
| 3 | Homepage | Scroll hero | Konten hero scroll menjauh ke atas keluar layar; hanya ruang hitam bertitik kosong; logo header dan bar bawah tetap fixed | Konten hero bergerak ke atas saat scroll (JS, variabel --out); header dan bar bawah fixed; ruang kosong di bawah memakai grid titik | Tidak — §8A BELUM, "tidak tercatat" |
| 4 | Homepage | Hover "Enter App" | Berubah dari isi hitam teks putih menjadi isi putih teks hitam | Hover state: isi putih teks hitam saat di-hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 5 | Homepage | Hover "Site by OrbitDesk West" | Tidak ada perubahan warna terlihat saat hover | Tidak ada perubahan saat hover | Tidak — §8A BELUM |
| 6 | Homepage | Kartu case-study | Klik "Enter App" membuka kartu di kanan halaman yang sama, tanpa slide/fade yang teramati | Kartu terbuka di kanan halaman saat "Enter App" diklik; tombol tutup menutupnya | Tidak — §8A BELUM |
| 7 | Homepage | Wordmark | "OrbitDesk West" geometris putih sangat besar berpotongan bar horizontal | Dibangun apa adanya; "OrbitDesk West" tanpa ® (® hanya di loading screen) | Tidak |
| 8 | Homepage | Label | "OWN THE FUTURE OF AI" (pil outline putus-putus) dan "NO TECHNICAL EXPERTISE REQUIRED" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Ikon sosial | Tiga tombol ikon lingkaran tipis (X, Medium, Telegram paper plane) | Dibangun sebagai lingkaran berisi "X", "M", "✈" | Tidak — ikon digambar ulang dengan karakter |
| 10 | Homepage | Pil vertikal + tombol lima bar | Pil vertikal dengan empat titik putih (tengah bawah); tombol lingkaran lima bar vertikal (kanan bawah) | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | "© 2026 Quillmark Labs & Website by OrbitDesk West Studio" | Dibangun apa adanya | Tidak |
| 12 | Homepage | "See the price" | Link eksternal ke orbitdeskwest.example (tidak dibuka) | Tampil sebagai tombol tanpa tautan keluar; URL hanya didokumentasikan di §9 spec | Tidak — tautan eksternal, dokumentasi saja |
| 13 | Homepage | Koin emas 3D | Koin token kaca/logam dengan mesh wireframe, berputar di layar loader | Tidak dibangun — koin hanya tampil di layar loader, yang tidak direproduksi sebagai animasi berdurasi | Tidak — §8A baris 1 BELUM (§11) |

## Yang tidak bisa direplika (dan kenapa)

- Loader koin + persentase (§8A baris 1, BELUM, "tidak tercatat"): tidak ada durasi loader yang terukur; build menampilkan hero dalam keadaan sudah dimuat.
- Perubahan background wireframe → dotted grid (§8A baris 2, Terverifikasi, "tidak tercatat"): pemicu perubahan tidak tercatat; KANDIDAT terminal-only — pola dotted terkonfirmasi di CSS (radial-gradient, background-size 20px 20px), tapi "wireframe" tidak ada di CSS dan tidak ada transisi/animasi background. Build memakai wireframe di hero dan dotted grid di ruang kosong bawah, bukan transisi berdurasi.
- Scroll hero menjauh + header/bottom fixed (§8A baris 3, BELUM): build memakai JS scroll-linked tanpa durasi.
- Hover "Enter App" dan "Site by OrbitDesk West" (§8A baris 4–5, BELUM): hover state tanpa durasi.
- Kartu case-study (§8A baris 6, BELUM): dibuka tanpa slide/fade yang teramati.
- "See the price" adalah tautan eksternal — hanya didokumentasikan, tidak dibangun sebagai tautan keluar.
- Koin emas 3D hanya tampil di layar loader — tidak dibangun (§11).
- Tidak ada banner cookie di situs asli — tidak dibangun.
- Pertanyaan case-study tidak dijawab saat observasi — tidak ada alur lanjutan yang dibangun.

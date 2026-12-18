# Laporan Beda — Julian Weber Press (gabungan No. 567)

Perbandingan antara situs asli (laporan inspeksi batch 74) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load | Halaman putih + garis pink tipis bergelombang, lalu latar pink + nama outline + disc hitam besar tumbuh/muncul dan bergerak | Overlay putih + garis pink bergelombang, lalu latar pink + nama + disc muncul saat halaman selesai dimuat (tanpa durasi pertumbuhan) | Tidak — durasi "tidak tercatat" (§8A Terverifikasi); pertumbuhan disc tanpa durasi terukur |
| 2 | Homepage | Scroll/disc warp | Disc hitam bergerak saat scroll, teks di bawah disc jadi putih + terpotong/warp | Disc bergerak mengikuti posisi scroll dengan kecepatan berbeda per disc (JS, tanpa durasi); teks yang tertutup disc jadi putih + miring (warp) via JS | Tidak — gerakan scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 3 | Homepage | Hover "Raspberry" | Panah jadi disc hitam solid + panah putih, panah lain tetap tipis putih | Tidak ada perubahan saat hover | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 4 | Homepage | H1 | "luigi-de-rosa" huruf outline raksasa, atas terpotong di screenshot | Dibangun sebagai huruf outline raksasa, tampil penuh | Tidak — teks lengkap dari HTML mentah ("Luigi-De-Rosa") |
| 5 | Homepage | Foto potret | Foto hitam-putih di kanan bio | Placeholder berlabel "[Foto] Potret hitam-putih Julian Weber Press di kanan bio" | Tidak — foto asli adalah aset gambar |
| 6 | Homepage | Disc hitam | Tiga disc hitam solid (60vw / 33,5vw / 30vw) | Tiga disc hitam solid dengan ukuran dan posisi terukur dari CSS | Tidak — ukuran terukur, tanpa durasi |
| 7 | x.com (eksternal) | Halaman kedua | "This page isn't working" / "x.com is currently unable to handle this request." / "Access to x.com was denied" / "HTTP ERROR 403" | Didokumentasikan di §9, tidak dibangun | Tidak — halaman kedua eksternal dan error |
| 8 | Homepage | Halaman case study work | Tidak ada halaman case study yang teramati | Tidak dibangun | Tidak — §12 |
| 9 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi gerakan apa pun: CSS situs ini NOL transition/animation — semua gerakan digerakkan JS/canvas; tidak ada durasi yang dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Pertumbuhan disc saat load: teramati tumbuh/muncul, tapi tanpa durasi terukur — di build disc muncul seketika saat halaman selesai dimuat.
- Foto potret hitam-putih: aset gambar; build memakai placeholder berlabel.
- Halaman case study work: tidak ada yang teramati (tautan "Raspberry" membuka x.com yang 403 ERROR) — tidak dibangun.
- Halaman kedua x.com: eksternal dan error — didokumentasikan di §9, tidak dibangun.

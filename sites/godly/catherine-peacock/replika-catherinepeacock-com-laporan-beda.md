# Laporan Beda — Atelier Nord East (gabungan No. 1052)

Perbandingan antara situs asli (laporan inspeksi batch 171) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Staged reveal hero (§8A r3) | Halaman beige kosong, lalu headline, lalu gambar hero masuk dari bawah dengan atas terpotong | Dibangun staged reveal dengan STAND-IN 0,8 detik (fade + naik dari bawah) untuk headline lalu gambar hero; §8A tetap "tidak tercatat" | Tidak — durasi tidak terukur, stand-in dinyatakan §11 |
| 2 | Homepage | Hover gambar kubus hero (§8A r1) | Kubus terlihat di satu screenshot, blok hijau gelap + panah krem di berikutnya; dua state statis, tanpa frame mid-transition | Dibangun pergantian instan (tanpa transisi berdurasi) antara kubus dan blok hijau gelap + panah saat hover | Tidak — §8A r1 BELUM (didemote parent) |
| 3 | Homepage | Hover tile proyek (§8A r2) | Foto berubah menjadi blok warna solid + panah putih saat kursor di atas tile; pemicu tidak terisolasi hover vs posisi scroll | Dibangun pergantian instan saat hover; LUCASA hijau gelap, PILGRIM mustard (teramati); tile lain rotasi hijau gelap / mustard / merah gelap | Tidak — §8A r2 BELUM (didemote parent); pemetaan warna per tile di luar LUCASA/PILGRIM tidak dipatok observasi |
| 4 | Homepage | Kubus hero bergerak/berputar (§8A r4) | Susunan kubus berbeda terlihat di view berikutnya, tapi tidak ada gerakan yang tertangkap antara dua screenshot dalam satu load | Dibangun statis (kubus berhuruf S, U, C + dua kubus tanpa huruf yang teramati) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Klik heading "Geometric Luxury." | Klik pertama ditolak karena overlay hover menutupi link; berhasil setelah kursor digeser | Judul tetap bisa diklik di build (penolakan klik tidak direplika) | Tidak — anomali, dicatat §11 |
| 6 | Homepage | View lompat ke atas saat hover/scroll | View sempat lompat ke atas 2× selama interaksi hover/scroll | Tidak dibangun | Tidak — anomali |
| 7 | LUCASA (halaman kedua) | Teks yang terlihat | Hanya "CP", "+" dan huruf "S", "L", "U", "C", "A" pada kubus di gambar fullscreen; sisa teks di bawah fold, tidak terlihat | Dibangun sebagai view kedua dengan konten itu saja ("CP", "+", kubus S/L/U/C/A) | Tidak — sisa teks di bawah fold, tidak dikutip |
| 8 | Homepage | "THE POWER OF SINGLE?" | Poster di dalam gambar menampilkan "single?" yang terpotong di tepinya | Dibangun apa adanya ("single?" terpotong di tepi) | Tidak |
| 9 | Homepage | "A proud member of the AGDA" | Terpotong di tepi bawah screenshot | Dibangun lengkap seperti dikutip laporan | Tidak |
| 10 | Homepage | Teks cookie | Tidak ada teks cookie yang terlihat | Tidak dibangun | Tidak — tidak ada teks cookie |

## Yang tidak bisa direplika (dan kenapa)

- Durasi staged reveal hero (§8A r3, Terverifikasi): tidak terukur di terminal (tidak terpetakan) — build memakai STAND-IN 0,8 detik (fade + naik dari bawah), dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat".
- Hover swap gambar→blok warna (§8A r1–r2, BELUM): dua state statis tanpa frame mid-transition — dibangun pergantian instan tanpa durasi; pola hover terminal (0,3 detik / geser 10px) TIDAK dipakai karena status BELUM.
- Gerakan/rotasi kubus (§8A r4, BELUM): tidak ada gerak tertangkap dalam satu load — dibangun statis.
- Teks halaman LUCASA di bawah fold: tidak terlihat — tidak dibangun.
- Penolakan klik oleh overlay hover dan lompatan view ke atas: anomali observasi — tidak direplika.
- Tidak ada teks cookie di situs ini.

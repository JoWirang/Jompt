# Laporan Beda — Iris Lindholm Systems (gabungan No. 903)

Perbandingan antara situs asli (laporan inspeksi batch 141) dan build replika di `index.html`. Situs FULL, §8A 3/6.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam New York | "07:06 AM EST", berdetak 07:06→07:10 antar screenshot | Jam JS asli format "07:06 AM EST", tick 60 detik (satu update per batas menit) | Tidak — §8A r1 Terverifikasi, fill terminal |
| 2 | Homepage | Headline baris 2 | Berputar sendiri antar 3 frasa teramati; tidak berubah selama idle 20 detik | Rotator menggilir 3 frasa teramati; transisi keluar 520 ms / masuk 1150 ms + stagger 240/440 ms; interval stand-in 7 detik (§11) | Tidak — §8A r2 Terverifikasi; konflik interval dicatat di §11 |
| 3 | Homepage | Disc tengah | Pola morph terus-menerus (polos, mandala, cincin bergelombang, bintang, cincin miring) | Disc berubah pola dari waktu ke waktu dengan morph 2,4 detik + hold 4,6 detik, siklus ≈7,0–7,4 detik/langkah | Tidak — §8A r3 Terverifikasi, fill terminal |
| 4 | Homepage | Frasa ke-4 dan ke-5 kode | Ada di kode ("Digital experiences that make your value clear.", "Sharper positioning for established brands.") tetapi tidak teramati | TIDAK dibangun; dicatat di §11 | Tidak — hanya frasa teramati yang dibangun |
| 5 | Homepage | Hover INDEX / toggle / "Iris Lindholm Systems" | Tanpa perubahan terlihat | Tanpa perubahan terlihat | Tidak — §8A r4 BELUM |
| 6 | Homepage | Monogram "UT" | Terlihat di screenshot, tetapi dilaporkan gagal load/decode | Digambar sebagai SVG, bukan gambar eksternal | Tidak — §8A r6 BELUM, dicatat di §11 |
| 7 | Index | Panel carousel | Panel horizontal lavender-abu pucat; kartu kiri miniatur homepage, kartu tengah "WORK" + thumbnail proyek, kartu ketiga terpotong kanan; muncul di tempat tanpa slide/fade tertangkap | Dibangun sebagai view; transisi instan (muncul di tempat) | Tidak — §8A r5 BELUM; durasi kode 1150/1100 ms DITOLAK sebagai fill |
| 8 | Index | Thumbnail proyek | Gambar tirai teal, layar aplikasi pastel, "Harmoni" di gradient biru, kartu hitam "TREPA" | Placeholder [GAMBAR] + deskripsi (satu file, tanpa aset eksternal) | Tidak — aproksimasi media |
| 9 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 10 | — | Durasi lain | Semua Durasi §8A lain "tidak tercatat" | Tidak ada animasi berdurasi lain di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Interval rotator headline (§11, STAND-IN): kode mengukur ≈7,0–7,4 detik/langkah, observasi menyimpulkan >20 detik (tidak berubah selama idle 20 detik) — konflik dicatat jujur; build memakai stand-in 7 detik dari kode sebagai pendekatan; §8A kolom Durasi interval tetap "tidak tercatat".
- Frasa ke-4 dan ke-5 rotator: ada di kode tetapi tidak teramati di screenshot — tidak dibangun, hanya dicatat di §11.
- Panel Index (§8A baris 5, BELUM): kode memang beranimasi 1150 ms (buka) / 1100 ms (tutup) tetapi observasi melewatkannya karena screenshot diambil setelah transisi selesai — nilai DITOLAK sebagai fill; build menampilkan panel instan.
- Disc cymatics WebGL: engine asli (10 preset pola, pasir WebGL) tidak bisa direplika satu file — build memakai pola CSS/SVG yang berganti dengan durasi fill r3 (morph 2,4 detik + hold 4,6 detik).
- Monogram "UT": aslinya gambar/3D yang dilaporkan gagal decode — build menggambarnya sebagai SVG.
- Thumbnail proyek di kartu "WORK": placeholder [GAMBAR] + deskripsi (satu file, tanpa aset eksternal).
- Nilai terminal lain (intro headline 1,5–2 detik, clip-path monogram 1,9 detik, rotasi toggle 1,1 detik, ganti tema 1 detik, shiver 560 ms) — terminal-only, bukan baris §8A; tidak dibangun.

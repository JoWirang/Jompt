# Laporan Beda — Monolith Atelier 68 (gabungan No. 566)

Perbandingan antara situs asli (laporan inspeksi batch 74) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — counter tahun | Counter 1980→2025, 100ms/tick; tahun tertangkap beda antar capture (1982/2007/2025/1988) | Counter JS nyata 1980→2025, 100ms/tick, nilai akhir 2025 | Tidak — durasi terukur, §8A Terverifikasi |
| 2 | Homepage | Load — viewport kosong | Viewport pertama hampir kosong (hanya "©" + tahun kiri bawah); hero muncul hanya setelah scroll/Home | Header + hero tersembunyi saat load, muncul saat counter selesai atau saat scroll pertama | Tidak — perilaku load teramati; reveal tanpa durasi (tidak tercatat) |
| 3 | Homepage | Scroll — hero + judul proyek | Bergeser/miring saat lewat | Transformasi (geser + miring) mengikuti posisi scroll, JS, tanpa durasi | Tidak — gerakan scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 4 | Homepage | Hover — judul proyek | Preview foto proyek muncul di samping kursor (KRUUT: tangan menuang botol berlabel "bitter" ke gelas) | Tidak ada perubahan saat hover | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 5 | Homepage | Marquee "GET IN TOUCH" | Teks berulang, offset bergeser antar capture (Locomotive Scroll speed -2/+2) | Offset mengikuti posisi scroll, JS, tanpa durasi | Tidak — durasi "tidak tercatat"; nilai `marquee 9s` hanya halaman 404, tidak dipakai |
| 6 | Homepage | Jam footer | "02:38: RESTING UP" → "02:39: RESTING UP", live per menit, tanpa detik | Jam nyata perangkat, tick per menit, format jam:menit + ": RESTING UP" | Tidak — nilai jam mengikuti perangkat; perilaku live sama |
| 7 | Homepage | Judul tab browser | "Welcome back! 😊" setelah kunjungan pertama | Tidak dibangun | Tidak — chrome browser, bukan konten halaman (§8A BELUM TERAMATI) |
| 8 | Homepage | Hero baris pertama | "SED WEB" terpotong di tepi kiri, kata lengkap tidak teramati | Ditampilkan apa adanya "SED WEB" | Tidak — tidak dilengkapi |
| 9 | Homepage | Preview foto proyek | Foto asli proyek muncul saat hover | Tidak ada di build | Tidak — hover tidak teramati; foto asli adalah aset gambar |
| 10 | Homepage | Panel legals | Isi tidak teramati | Tidak dibangun (tautan "LEGALS" tampil sebagai teks footer saja) | Tidak — §12 |
| 11 | Homepage | Ikon matahari kanan bawah | Ikon matahari kecil | Ikon lingkaran statis kanan bawah | Tidak — perilaku toggle tidak teramati |
| 12 | kruut.de (eksternal) | Halaman kedua | "GESCHENKE AUS DER NATUR", "SHOP NOW →", "1 – 3 TAGE LIEFERZEIT", "JETZT BLACK FRIDAY DEALS ENTDECKEN ♥", "MIT BIOLOG:INNEN ENTWICKELT", nav "SHOP" / "MISSION" / "MAGAZIN" / "kruut" / "LOGIN" / "CART 0", pill "100% BIO-WILDKRÄUTER" / "HERBAL WELLBEING", strip "ÜBER 500.000 KUND*INNEN" / "BEKANNT AUS" / "NR. 1 OXYMEL IN DEUTSCHLAND" | Didokumentasikan di §9, tidak dibangun | Tidak — halaman kedua eksternal |
| 13 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preview foto proyek saat hover: tidak teramati sebagai gerakan terverifikasi (§8A BELUM TERAMATI); foto asli adalah aset gambar.
- Isi panel legals: tidak teramati di screenshot — tidak dibangun.
- Judul tab browser "Welcome back! 😊": chrome browser, bukan konten halaman — tidak dibangun.
- Halaman kedua kruut.de: eksternal — didokumentasikan di §9, tidak dibangun.
- Kata lengkap baris pertama hero: terpotong di tepi kiri screenshot ("SED WEB") — tidak dilengkapi, tampil apa adanya.
- Durasi reveal hero (kandidat 1.2s/1.7s/1.4s/1.5s) tidak dipetakan ke load vs scroll — hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak dipakai di §8A.
- Nilai `marquee 9s` hanya berlaku untuk halaman 404 (`.error404 .h1`) — tidak dipakai untuk marquee homepage.

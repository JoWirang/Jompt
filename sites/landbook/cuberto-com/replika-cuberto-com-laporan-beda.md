# Laporan Beda — Cinder Press Two (gabungan No. 1049)

Perbandingan antara situs asli (laporan inspeksi batch 170) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load-in (§8A r1) | Screenshot pertama tiap load seluruhnya putih kosong, screenshot berikutnya menampilkan hero penuh ter-render; tidak ada fade bertahap yang tertangkap | Dibangun dalam keadaan ter-render penuh, TANPA animasi load-in + §11 | Tidak — §8A r1 BELUM (demote parent) |
| 2 | Homepage | Hover "Projects" (§8A r2) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Contacts" (§8A r3) | Lingkaran hitam kecil (kursor kustom) muncul di atas tombol; hover colour swap tanpa gerak | Dibangun tanpa efek hover; lingkaran kursor tidak dibangun sebagai elemen + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Kartu karya / section saat scroll (§8A r4) | Scroll reveal / sticky stacking; scroll jumpy — setelah FAQ/footer, scroll ke bawah lagi kembali ke "Selected work"; scroll ke atas lima halaman dari "WHY Cinder Press Two" berhenti di "Selected work" | Dibangun sebagai daftar kartu berurutan biasa tanpa sticky/snapping + §11 | Tidak — §8A r4 BELUM (scroll-driven) |
| 5 | Homepage | Still "AI Video Production" (§8A r5) | Gambar statis di semua screenshot; tidak ada perubahan frame | Dibangun sebagai placeholder gambar statis dengan label, bukan video + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Judul kartu karya 2–10 | Tidak tertangkap; hanya deskripsi yang terlihat (kartu 2 deskripsinya sama persis dengan kartu 1) | Kartu 2–10 menampilkan deskripsi yang tertangkap tanpa judul yang dikarang; kartu 1 menampilkan "LIVE" / "Winery" + deskripsinya + §11 | Tidak — judul tidak teramati |
| 7 | Homepage | Teks terpotong | Pengantar WHAT WE DO, deskripsi layanan 01–05, deskripsi AI Video Production, pengantar WHY Cinder Press Two, dan testimoni terpotong di tepi screenshot | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 8 | Homepage | Logo klien | Berupa gambar (mapbox, cisco, spark, tradingview, sca, puntopago, flipaclip, etihad, raiffeisen, ikea, mcdonalds, housing) | Dibangun sebagai nama teks placeholder logo + §11 | Tidak — logo asli berupa gambar |
| 9 | /projects | Halaman kedua Projects | "Our projects" / "We help bring ideas to life and create digital products that work." / "All Projects" / "Websites" / "Applications" / "Branding" | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |
| 10 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat; hanya tautan "Privacy Policy" di footer | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Load-in (§8A r1, BELUM — demote parent): blank→rendered tanpa mid-transition — dibangun ter-render penuh tanpa animasi load-in + §11.
- Scroll reveal / sticky stacking (§8A r4, BELUM): scroll-driven dan jumpy — dibangun daftar berurutan biasa tanpa sticky/snapping + §11.
- Video "AI Video Production" (§8A r5, BELUM): tidak ada frame change yang tertangkap — dibangun placeholder gambar statis + §11.
- Judul kartu karya 2–10: tidak tertangkap — tidak dikarang + §11.
- Hover "Projects" / "Contacts" (§8A r2–r3, BELUM): tanpa gerak — dibangun tanpa efek hover; lingkaran kursor adalah posisi kursor, bukan gerak elemen + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.

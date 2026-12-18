# Laporan Beda — PixelDrift One (gabungan No. 648)

Perbandingan antara situs asli (laporan inspeksi batch 90) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero berotasi (§8A r1, T) | Gambar hero berotasi antar view (berubah ke scene peta/lokasi); durasi "tidak tercatat" | Gambar hero berotasi antar dua varian placeholder setiap 3 detik — STAND-IN 3 detik (lihat bawah) | Tidak — §8A Terverifikasi; interval = stand-in yang dinyatakan di §11 |
| 2 | Homepage | Dropdown Products (§8A r2, BELUM) | Dropdown putih besar terbuka di atas hero; slide/fade tidak teramati | Dropdown terbuka instan saat hover "Products" | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Parent or guardian" (§8A r3, BELUM) | Tidak ada perubahan terlihat pada tombol | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Bar signup ringkas (§8A r4, BELUM) | Muncul di header setelah scroll; gerak tidak teramati | Muncul di header setelah scroll (instan, tanpa durasi) | Tidak — §8A BELUM |
| 5 | Homepage | Header sticky (§8A r5, BELUM) | Header tetap sticky | Header sticky | Tidak — §8A BELUM |
| 6 | Homepage | Banner Black Friday | "BLACK FRIDAY IS HERE — Up to $500 in back-to-school savings for new families" | Dibangun verbatim di atas halaman | Tidak — kontradiksi dicatat §11, bukan diperbaiki |
| 7 | Homepage | Logo | Gambar logo gagal decode; wordmark "PixelDrift One" hijau terang terbaca | Wordmark teks "PixelDrift One" | Tidak — gambar logo tidak bisa dipakai (§11) |
| 8 | Homepage | Gambar hero | Gambar hero asli (aplikasi; scene peta/lokasi) | Placeholder berlabel, dua varian, berotasi tiap 3 detik (stand-in) | Tidak — gambar asli tidak bisa dipakai |
| 9 | Homepage | Statistik hero | "4.8 ★★★★★" / "6.7M Downloads" / "$257M+ Saved and Invested*" / "$1.6B+ Chores completed" / "No minimum age. No credit score required." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Section-section | "Their money. Your guardrails." / "Protect your PixelDrift One" / "Don't sweat it. We've got your back." / "Goodbye chaos." / ajakan "Join PixelDrift One. Love it or it's on us.†" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | Kolom "Features", "Options", "Learn", "Who We Are", "Also of Interest" + "© 2026 PixelDrift One Financial Technology, Inc. All Rights Reserved." | Dibangun apa adanya; "All the generation names and years, from..." tetap dengan elipsis | Tidak |
| 12 | /plans | Tabel plan | Core $5.99/mo, Max $10.98/mo, Infinity $15.98/mo, PixelDrift One Shield $19.98/mo; earned on savings 2%/3%/5%/6% | Dibangun apa adanya sebagai view kedua | Tidak |
| 13 | /plans | Banner | Banner Black Friday TIDAK tampil di halaman ini | Banner disembunyikan di view kedua | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- STAND-IN interval rotasi hero (§8A baris 1, Terverifikasi): interval rotasi hero = 3 detik — nilai ini diambil dari siklus progress bar carousel di CSS (`carouselProgress 3s linear infinite`, keyframes scaleX(0)→scaleX(1)), BUKAN interval slide eksplisit; class progress bar tidak terikat elemen di HTML statis. §8A r1 tetap "tidak tercatat" untuk durasi; build memakai interval stand-in 3 detik ini untuk rotasi gambar hero. Dinyatakan juga di §11 spec dan prompt (preseden 598/585).
- Dropdown Products (§8A baris 2, BELUM, "tidak tercatat"): buka tanpa slide/fade teramati — build tampil instan. Nilai terminal kandidat (`fadeIn .35s cubic-bezier(.16,1,.3,1) forwards`) TIDAK dipakai karena barisnya BELUM.
- Hover "Parent or guardian" (§8A baris 3, BELUM): tanpa perubahan — build tanpa perubahan hover.
- Bar signup ringkas (§8A baris 4, BELUM) dan header sticky (§8A baris 5, BELUM): gerak tidak teramati — build menampilkan keduanya tanpa durasi transisi.
- Gambar logo dan gambar hero asli tidak bisa dipakai — build memakai wordmark teks dan placeholder berlabel.
- Isi dropdown "Resources" dan "Partners" tidak teramati dibuka — tidak dibangun (§12).
- Banner Black Friday tidak tampil di halaman /plans — banner disembunyikan di view kedua (§12).

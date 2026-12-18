# Laporan Beda — Civic Academy Collective (gabungan No. 474)

Perbandingan antara situs asli (laporan inspeksi batch 55) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Gambar proyek | TIDAK ADA gambar di homepage (0 gambar ter-decode); semua kartu proyek hanya teks di kotak pucat | Kartu proyek berupa kotak pucat berisi teks saja | Tidak — sesuai observasi |
| 2 | Homepage | Hover kartu proyek | Teks kartu berubah menjadi merah di atas latar abu pucat (ganti warna, bukan gerakan) | State :hover merah (tanpa transisi/durasi) | Tidak — warna hover direplika sebagai state, bukan animasi |
| 3 | Homepage | Kartu "EVENT DE[terpotong]" | Tertutup dialog cookie pada tangkapan layar | Ditampilkan apa adanya sebagai "EVENT DE[terpotong]" | Tidak — tidak dilengkapi |
| 4 | Homepage | Dialog cookie | "We use cookies!" + "ACCEPT" / "REJECT", menutupi sebagian grid proyek | Tidak ada di build | Tidak — dialog cookie tidak pernah direplika |
| 5 | Homepage | Scroll | Bagian muncul di tempatnya tanpa fade atau gerakan | Tidak ada efek fade/scroll di build | Tidak |
| 6 | About | Kalimat pembuka | "Civic Academy Collective is an independent branding and communication design studio based in Milan, Italy. It helps" (terpotong di observasi) | Sama, apa adanya | Tidak — kelanjutan tidak teramati |
| 7 | About | Blok metode | Berakhir pada "Design tools" seperti yang terlihat | Sama, apa adanya | Tidak — kelanjutan tidak teramati |
| 8 | About | "PLAY VIDEO" | Tautan "PLAY VIDEO" terlihat | Ditampilkan sebagai teks tautan; video diganti placeholder berlabel tanpa pemutaran | Tidak — video tidak direplika |
| 9 | About | Gambar | Satu gambar masih pending saat pertama dilihat | Placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 10 | Semua | Footer hitam | "©2025 Civic Academy Collective SPA — CAPITALE SOCIALE 50.000 € I.V. — P.IVA/C.F. 12156130150 — REA 1531805 — VIA ROVETTA, 20 20127 MILANO" + "PRIVACY POLICY" | Sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar proyek: tidak ada satu pun yang render di homepage asli; kartu dibangun sebagai kotak pucat berisi teks saja.
- Dialog cookie: tidak pernah direplika di build; teksnya hanya ada di bagian 12 spesifikasi.
- Kelanjutan kalimat pembuka About dan daftar metode setelah "Design tools": tidak teramati, tidak dilengkapi.
- Video "PLAY VIDEO": diganti placeholder berlabel tanpa pemutaran.

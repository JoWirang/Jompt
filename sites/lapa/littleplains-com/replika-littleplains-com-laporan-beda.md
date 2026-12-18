# Laporan Beda — Iris Lindholm East (gabungan No. 1100)

Perbandingan antara situs asli (laporan inspeksi batch 180) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro / preloader (§8A r1) | Load 1 dan awal load 2 halaman putih kosong, lalu gambar garis pantai tanpa teks, lalu hero selesai — loader yang selesai, bukan animasi terverifikasi | Hero langsung tampil settle, tanpa animasi intro/preloader + §11 | Tidak — §8A r1 BELUM (preloader) |
| 2 | Homepage | Kartu preview logo klien (§8A r2) | Kartu preview besar (mis. Cedar) tampil utuh menutupi grid saat kursor di atas logo; tanpa frame slide/fade | Kartu preview "cedar" besar ditampilkan statis di atas grid logo + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Pill "Explore / Ask" (§8A r3) | Menempel di tengah-atas saat scroll dan menumpuk konten (teks tim, logo venture-capital, gambar studi kasus) | Pill sticky yang menumpuk konten apa adanya + §11 | Tidak — §8A r3 BELUM (sticky) |
| 4 | Homepage | Tautan Writing (§8A r4) | Tautan aktif biru terang, sisanya abu pucat; swap karena scroll | Artikel pertama aktif biru, sisanya abu pucat sebagai state akhir + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover header "Explore" (§8A r5) | Kata "Explore" di pill menjadi biru terang; menu tidak terbuka saat hover | Hover mengubah warna menjadi biru terang (instant swap) + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover hero "Explore" (§8A r6) | Kata "Explore" di bawah hero menjadi biru terang | Hover mengubah warna menjadi biru terang (instant swap) + §11 | Tidak — §8A r6 BELUM |
| 7 | /projects/sonata | Video case-study Sonata (§8A r7) | Page data mencantumkan video studi kasus sebagai "Unable to play media" (disabled); tidak dimainkan; bukan verifikasi screenshot | Area video berlabel dengan catatan page-data "Unable to play media" + §11 | Tidak — §8A r7 BELUM (page-data saja) |
| 8 | Homepage | Baris gambar studi kasus | SEMUA baris gambar melampaui tepi kanan; gambar terakhir terpotong (Sonata, Axiom, Ingredient AI, Rorra, Tennr) | Baris gambar melampaui tepi kanan dengan gambar terakhir terpotong apa adanya + §11 | Tidak — perilaku asli |
| 9 | Homepage | Redirect .co → .com | irislindholmeast.example mengarah ke irislindholmeast.example — redirect situs sendiri, BUKAN substitusi | Build memakai domain tujuan redirect irislindholmeast.example + §11 | Tidak — redirect situs sendiri |
| 10 | Homepage | Klik pertama Sonata | Klik pertama tidak navigasi langsung (delay navigasi client-side; halaman sempat nyaris kosong baru memuat studi kasus) | Navigasi ke view Sonata; delay dicatat di §11 | Tidak — perilaku navigasi dicatat |
| 11 | Homepage | Teks terpotong | "Gin Lane 2008 – 201…" (digit tertutup kartu preview), "Ending unexp…", "Axiom brings clinical confid…", "Formula Card" terpotong di tepi kanan | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 12 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Intro / preloader (§8A r1, BELUM): halaman putih kosong lalu gambar garis pantai lalu hero — loader yang selesai — dibangun hero settle tanpa animasi intro + §11.
- Kartu preview logo klien (§8A r2, BELUM): tampil utuh tanpa frame gerak — dibangun kartu preview statis + §11.
- Pill sticky (§8A r3, BELUM): elemen sticky tanpa gerak — dibangun pill sticky yang menumpuk konten apa adanya + §11.
- Tautan Writing (§8A r4, BELUM) dan hover "Explore" (§8A r5–r6, BELUM): swap warna tanpa gerak — dibangun state akhir / instant swap + §11.
- Video case-study Sonata (§8A r7, BELUM): tidak terverifikasi memutar; hanya page data "Unable to play media" — dibangun area video berlabel + §11. Terminal-only: file video ADA via HLS (sampel 5,067 detik) — "Unable to play" adalah kondisi environment browser/page-data, bukan file hilang.
- Baris gambar studi kasus melampaui tepi kanan — dibangun apa adanya dengan gambar terakhir terpotong + §11.
- Redirect .co → .com adalah redirect situs sendiri, bukan substitusi + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.

# Laporan Beda — Julian Weber West (gabungan No. 1089)

Perbandingan antara situs asli (laporan inspeksi batch 178) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | Daftar vertikal bertumpuk "matr*x", "About", "Team", "Portfolio", "Contact" dengan bullet "•" di samping item aktif | Dibangun apa adanya sebagai daftar vertikal; bullet berpindah instan saat seksi aktif berubah (klik nav atau scroll) | Tidak — perpindahan diskrit, tanpa frame geser (§8A baris 3 BELUM) |
| 2 | Homepage | Hero | Teks pengantar firma + grafik garis biru gelap besar di kanan; celah putih besar di bawah hero | Dibangun apa adanya; grafik garis biru dibangun statis (pola garis); celah putih besar dipertahankan | Tidak — grafik statis, pola identik di semua screenshot (§8A baris 1 BELUM) |
| 3 | Homepage | Seksi Team | "Team", teks pengantar, label "Investing Operations Emeritus", delapan nama, kartu potret abu-abu muda dengan foto hitam-putih | Dibangun apa adanya; foto potret sebagai kotak berlabel abu-abu muda (bukan foto asli) | Tidak — foto asli tidak tersedia di build |
| 4 | Homepage | Seksi Portfolio | "Portfolio", "Select Investments", filter "All", "Acquired", "IPO", "AI", "B2B", "Consumer", nama-nama perusahaan | Dibangun apa adanya; filter "All" aktif (hitam), sisanya abu-abu | Tidak |
| 5 | Homepage | Seksi Contact | "Contact", "It's never too early to get to know us.", alamat San Francisco dan Boston, "hello@julianweberwest.example" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Footer | "Julian Weber West Press Kit", "Julian Weber West Partners LP Login", "© 2025 Julian Weber West Management Corporation", "Julian Weber West partners" | Dibangun apa adanya; "Julian Weber West Press Kit" dan "Julian Weber West Partners LP Login" sebagai link mati berlabel | Tidak — kedua link TIDAK diklik saat observasi (§11) |
| 7 | Homepage | Baris footer tetap | "We are steady, engage early, and wear well." tetap di bawah saat scroll | Dibangun sebagai baris tetap di bawah viewport | Tidak — sticky tanpa gerak (§8A baris 4 BELUM) |
| 8 | — | Halaman kedua (Press Kit) | Folder Google Drive eksternal, interface berbahasa Arab, tombol sign-in tidak diklik | TIDAK dibangun sebagai view internal; hanya dicatat di §9/§12 spec/prompt dan tautan "Julian Weber West Press Kit" sebagai link mati berlabel | Tidak — sesuai aturan halaman eksternal |
| 9 | — | Hover nav "About"/"Team" | Tidak ada perubahan terlihat di screenshot | Tidak ada efek hover yang dibangun | Tidak — §8A baris 2 BELUM |
| 10 | — | Cookie | Tidak ada banner atau teks cookie | Tidak dibangun (tidak ada) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Grafik garis biru hero (§8A baris 1, BELUM, "tidak tercatat"): pola garis identik di semua screenshot; nilai terminal (collapse grid-pattern 1500 ms inOutCubic) bertrigger MOUSE_CLICK yang tidak dilakukan observer — terminal-only, TIDAK dipetakan sebagai fill. Build memakai grafik statis.
- Bullet nav (§8A baris 3, BELUM, "tidak tercatat"): perpindahan diskrit antar posisi scroll tanpa frame geser; nilai terminal 200 ms adalah toggle menu mobile + perubahan warna dot, bukan gerak bullet saat scroll — terminal-only. Build memindahkan bullet secara instan.
- Baris footer tetap (§8A baris 4, BELUM, "tidak tercatat"): sticky tanpa gerak; nilai terminal a-20 "Fixed Footer Text" 500 ms/keyframe adalah SCROLL_PROGRESS, scroll-driven — terminal-only. Build memakai baris tetap tanpa animasi.
- Hover nav (§8A baris 2, BELUM, "tidak tercatat"): tidak ada perubahan terlihat; tidak ada animasi hover di CSS/IX2 untuk link nav.
- Foto potret tim: dibangun sebagai kotak berlabel abu-abu muda, bukan foto asli.
- Press Kit Google Drive: eksternal, interface Arab, sign-in tidak diklik — tidak dibangun sebagai view internal.

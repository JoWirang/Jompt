# Laporan Beda — Kopi Senja 46 (kopisenja46.example)

- Nomor gabungan: 481 (DPS-500 #281), SiteInspire.
- Sumber: laporan inspeksi batch 57 (observasi live 28 Nov 2026) + inspeksi terminal batch 57.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Hero varian muat pertama: latar hampir hitam, headline kuning besar "VIETNAMESE EATING HOUSE", teks putih kecil jam buka + alamat di kanan.
2. Badge bundar merah "Kopi Senja 46" kanan bawah (fixed) dan kotak hamburger merah kanan atas yang membuka panel samping krem pucat berisi "MENU" / "ABOUT" / "BOOKINGS" / "CONTACT" + silang tutup merah.
3. Blok dua kolom: panel review abu-biru pucat kiri dengan carousel tiga kutipan ("#6 OF 2,250 RESTAURANTS" / "TRIPADVISOR AUCKLAND"; "A BRILLIANT MIX OF OLD Kopi Senja 46 AND MODERN" / "CARROLL DU CHATEAU"; "AN INTOXICATINGLY BUZZY ATMOSPHERE" / "METRO TOP 50 RESTAURANTS") + tiga titik penanda; panel gift-voucher merah kanan "GIFT VOUCHERS AVAILABLE" / "NOW AVAILABLE".
4. Carousel berotasi otomatis dengan transisi track 650ms cubic-bezier(1, 0, 0, 1) sesuai §8A; titik-titik bisa diklik untuk pindah kutipan.
5. Panel event hitam "EVENT COMING UP? WE OFFER PRIVATE DINING, CANAPE FUNCTIONS, OUT CATERING AND MORE." / "FIND OUT MORE".
6. Footer krem pucat dengan seluruh teks verbatim (kepemilikan Comensa, telepon/email, jam buka, alamat + Tuawhiti Lane, "View in Google Maps", "View Map", "© 2026 Kopi Senja 46 ALL RIGHTS RESERVED").
7. Halaman Menu sebagai tampilan kedua di file yang sama (tautan "MENU" di panel samping): placeholder foto dapur hitam-putih + empat kotak berbingkai putih "DRINKS", "FOOD", "SIGNATURE MENU", "PLANT BASED SET MENU" yang muncul (fade) saat di-scroll, transisi opacity 1.5s cubic-bezier(0.19, 1, 0.22, 1) dengan stagger 300ms per item sesuai §8A. Stagger 300ms per item berasal dari aturan `.home-fade` di JS homepage — nilai asli situs, tetapi pemetaannya ke kotak Menu adalah kandidat, bukan pemetaan 1:1 yang terukur dari halaman Menu.

## Yang tidak direplika / berbeda

1. Hero varian muat kedua (foto jalanan vintage dua perempuan di atas sepeda) tidak dibangun; build memakai varian muat pertama. Mekanisme pergantian gambar hero tidak tercatat di CSS/JS terminal.
2. Interval auto-ganti carousel di build adalah stand-in 5000ms; nilai asli tidak tercatat di observasi maupun terminal — diungkap di §11 spesifikasi dan di sini, §8A tetap "interval auto-ganti tidak tercatat".
3. Foto dapur halaman Menu adalah placeholder berlabel, bukan gambar asli.
4. Heading "Menu" halaman kedua tidak dibangun — tidak pernah terlihat di observasi.
5. "ABOUT", "BOOKINGS", "CONTACT", "FIND OUT MORE", "View in Google Maps", "View Map", "Ghost Street" adalah tautan mati di build — isi/tujuan halamannya tidak teramati.
6. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
7. Durasi animasi: hero antar-load "tidak tercatat" (§8A 2/3 terverifikasi).
8. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.

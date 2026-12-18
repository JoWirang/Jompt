# Laporan Beda — Replika Kestrel Works Lab (1157)

- **URL asli:** https://kestrelworkslab.example
- **Tanggal observasi:** 30 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** Lengkap (§8A: 0/5 Terverifikasi — semua BELUM); panel "Our Company" dan "Our Careers" tidak tertangkap
- **Inspeksi terminal:** TERINSPEKSI — HTTP 200; video latar hero 13,70 dtk dan Lottie preloader 2,0 dtk adalah terminal-only (JANGAN masuk §8A); Scrollify 1100 ms adalah default library (kandidat r3).

## Ringkasan

Build mereplika homepage Kestrel Works Lab (hero, panel Our Solutions, panel Our Insights, panel Contact Us, daftar bernomor 01–06 di tepi kanan) dan halaman Solutions sebagai view terpisah minimal dalam file yang sama. Preloader tidak dibangun.

## Perbedaan build vs spesifikasi

1. **Preloader — TIDAK dibangun.** Di situs asli load pertama menampilkan layar biru gelap solid, lalu preloader hanya menampilkan logo Kestrel Works Lab sebelum hero muncul. Build langsung menampilkan hero; nilai Lottie 2,0 dtk dari terminal tidak masuk §8A dan tidak dibangun.
2. **Panel "Our Company" dan "Our Careers" — TIDAK dibangun.** Kedua panel tidak tertangkap di screenshot mana pun (heading tidak terbaca); build hanya menampilkan panel yang tertangkap. Isi kedua panel tidak dikarang.
3. **Panel snap — section bertumpuk.** Di situs asli scroll melompat antar panel full-screen (Scrollify); build menampilkan panel-panel sebagai section satu layar penuh berurutan dengan daftar bernomor 01–06 fixed di tepi kanan, tanpa animasi lompat (pergantian panel §8A r3 BELUM, durasi tidak tercatat).
4. **Video latar hero — placeholder statis.** Video latar hero (13,70 dtk, autoplay + loop, terminal-only) tidak disertakan; hero memakai placeholder berlabel "Video placeholder".
5. **Foto panel — STAND-IN.** Foto asli tidak disertakan (tanpa aset eksternal); tiap panel foto memakai placeholder berlabel "[GAMBAR]".
6. **Halaman Solutions — minimal.** Dibangun sebagai view terpisah dalam file yang sama, hanya berisi bagian atas yang terbaca ("Kestrel Works Lab" / "Our Solutions" / "Scroll for more"); teks lebih lanjut tidak terbaca dan tidak dilengkapi.
7. **Hover "See how we can help", menu, dan logo.** Sesuai observasi, tidak ada perubahan terlihat saat hover; build tidak memberi efek hover pada elemen-elemen itu.
8. **Tanpa banner cookie.** Tidak ada banner cookie, modal, atau pop-up di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "Data-driven consulting for commercial real estate.", "We provide end-to-end advisory and consulting services for all commercial real estate transactions.", "An agile approach to risk", "Creating an Underwriting Platform Amidst Chaos", "60 East 42nd Street, 54th Floor", dan "© 2026 Kestrel Works Lab Consulting, LLC. Website by Teel Group."
- Urutan panel yang tertangkap dan isi §7 spesifikasi.
- Status §8A: semua BELUM, durasi semua "tidak tercatat".

## Yang tidak diverifikasi

- Durasi r1–r5 tetap "tidak tercatat" (video latar 13,70 dtk dan Lottie 2,0 dtk terminal-only; Scrollify 1100 ms default library, bukan nilai situs).
- Isi panel "Our Company" dan "Our Careers" tidak tertangkap.
- Teks halaman Solutions di bawah bagian atas tidak terbaca.
- Tablet dan mobile: not verified.

# Laporan Beda — Replika Hearth & Mill Nine (798)

- **URL asli:** https://hearthmillnine.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL 1/6 (§8A: hanya r3 Terverifikasi; r1, r2, r4, r5, r6 BELUM)
- **Inspeksi terminal:** DIBLOKIR (HTTP 403, halaman challenge "Verifying your connection...") — tidak ada nilai CSS terukur.

## Ringkasan

Build mereplika homepage Hearth & Mill Nine (bar atas, hero sage, section janji, fitur, panel "Hearth & Mill Nine 1", How it works 4 langkah, section aplikasi, investor, footer) dan halaman How it works sebagai view terpisah dalam file yang sama. Preloader TIDAK dibangun, sesuai catatan drafting.

## Perbedaan build vs spesifikasi

1. **Preloader tidak dibangun.** Situs asli menampilkan preloader "Hearth & Mill Nine®" (load pertama mentok ≥14 detik; halaman kedua ±8 detik); build langsung menampilkan konten penuh. Disengaja, sesuai catatan drafting. Anomali load pertama dicatat di §11 spesifikasi.
2. **Highlight langkah How-it-works dibangun sebagai scroll-spy JS asli.** Langkah yang sedang terlihat di-highlight hitam + underline (langkah lain abu-abu), tanpa klaim durasi — sesuai r3 Terverifikasi dengan durasi "tidak tercatat" (terminal diblokir, tidak ada nilai yang mengisi).
3. **Body langkah 01 aplikasi tidak ditulis.** Teks badan "01. Track your packages." tidak terbaca di screenshot; build menulis "[teks badan tidak terbaca di screenshot]" dan tidak melengkapinya.
4. **Foto dan mockup ponsel diganti placeholder berlabel.** Tiga foto section janji, foto ponsel di samping langkah How-it-works, dan tiga mockup ponsel section aplikasi dibangun sebagai blok berlabel; foto asli tidak disertakan (tanpa aset eksternal).
5. **Badge CES langsung tampil.** Situs asli menampilkan badge CES terlambat di hero (r2, BELUM); build menampilkan badge langsung bersama hero, tanpa keterlambatan.
6. **Section muncul tanpa efek.** Situs asli menampilkan section saat masuk viewport tanpa fade/slide terbedakan (r4, BELUM); build menampilkan semua section langsung, tanpa efek kemunculan.
7. **Hover tanpa perubahan.** Sesuai observasi (r5, BELUM): item navigasi dan pill "Order now" tidak berubah saat di-hover; build juga tidak memberi efek hover pada navigasi, tautan "Discover", kartu "Hearth & Mill Nine 1", langkah How-it-works, dan tautan footer.
8. **Newsletter tidak mengirim.** Kolom newsletter footer tampil dengan placeholder "hello@hearthmillnine.example"; tidak ada pengiriman (tidak ada form yang diisi di observasi).
9. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "GEEN RECLAME", "worryfree" [sic] satu kata, dan harga "From €1.599".
- Urutan section, empat langkah How it works, tiga langkah aplikasi beserta teks mockup ponsel, section investor, dan isi footer sesuai §6–§7 spesifikasi.
- Isi halaman How it works ("People with no worries have one thing in common, Hearth & Mill Nine.", "Discover the impact of Hearth & Mill Nine® in 4 steps", "Start exploring ↓") sesuai laporan.

## Yang tidak diverifikasi

- Durasi semua baris §8A tetap "tidak tercatat" (terminal diblokir 403 — tidak ada nilai yang bisa mengisi r3).
- Tujuan tautan "Smart mailboxes", "The app", "About", "Order now", tautan "Discover", dan kartu "Hearth & Mill Nine 1" tidak tercatat.

# Laporan Beda — VantageGrid Lab (gabungan No. 922)

Perbandingan antara situs asli (laporan inspeksi batch 145) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header sticky | Logo + "Transform photos" tetap di atas saat scroll | Header dibangun menempel di atas (sticky) | Tidak — §8A r1 BELUM |
| 2 | Homepage | Badge "Made by DCNY" | Pill hitam fixed di kanan bawah | Dibangun fixed di kanan bawah | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover thumbnail style | Border gelap muncul instan di sekitar thumbnail | Border hitam muncul instan saat hover, tanpa transisi | Tidak — §8A r3 BELUM (instant) |
| 4 | Homepage | Slideshow hero | Di screenshot tampak sebagai strip enam gambar kartun (statis); kode membuktikan slideshow siklus 1 detik + crossfade 80 ms | Dibangun sebagai strip 6 gambar statis seperti teramati + §11 mencatat mekanisme slideshow dari kode; §8A r4 tetap BELUM, durasi "tidak tercatat" (fill DITOLAK parent) | Tidak |
| 5 | Homepage | Hero | "Transform your photos into stunning cartoons ✨", "Simply add your photos, choose one of the viral styles, and let our AI do the magic.", "166 photos transformed" + avatar row | Dibangun apa adanya; angka 166 dibangun statis + §11 (data live, bisa berubah) | Tidak |
| 6 | Homepage | Kartu upload | "Click to add or drag and drop up to 10 photos", "JPG, PNG, WEBP files up to 10MB each", "Choose a style" (empat thumbnail), tombol abu-abu disabled "Order images", "We'll donate 5% of your purchase to help remove CO₂ from the atmosphere." | Dibangun apa adanya; tombol "Order images" disabled | Tidak |
| 7 | Homepage | Examples | "Examples 👇" + grid potret kartun | Dibangun apa adanya (grid placeholder) | Tidak |
| 8 | Homepage | FAQ | Tujuh pertanyaan; jawaban sebagian terlihat sebagai fragmen terpotong | Dibangun pertanyaan + fragmen jawaban teramati verbatim | Tidak |
| 9 | Homepage | Ajakan + testimoni | "Join happy users who've received their cartoons ✨", "“Can't stop smiling looking at these.” — Luke Miler", pill "Transform your photos" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | Giant wordmark "VantageGrid Lab", "© 2026 DCNY, Inc.", "Terms of Service", "Privacy Policy" | Dibangun apa adanya | Tidak |
| 11 | Privacy Policy | Halaman kedua | "Privacy Policy", "Last updated: 17 Apr 2025", "We do not collect personal information…", "We may use minimal cookies to support the functionality of our site." | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Galeri hero (§8A r4, BELUM): di screenshot tampak sebagai strip statis; kode membuktikan slideshow siklus 1 detik + crossfade 80 ms — nilai ini DITOLAK sebagai fill oleh parent (baris r4 adalah catch-all "none seen"), jadi build memakai strip statis seperti teramati dan nilai terminal hanya dicatat di section INSPEKSI TERMINAL prompt final + §11.
- "166 photos transformed": angka statis teramati — data live yang bisa berubah; build memakai angka teramati (§11).
- Jawaban FAQ di luar fragmen teramati — dibangun hanya fragmen verbatim, JANGAN dilengkapi (§12).
- Isi Privacy Policy di luar yang teramati di §9 — dibangun hanya yang teramati.
- Tidak ada cookie banner, strip, atau modal di homepage situs ini.

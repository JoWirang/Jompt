# Laporan Beda — Replika Velora North (818)

- **URL asli:** https://veloranorth.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 2/7 (§8A: r1, r2 Terverifikasi; r3, r4, r5, r6, r7 BELUM)

## Ringkasan

Build mereplika homepage Velora North (bar pengumuman, navigasi, hero video, tiga scene "When…" yang teramati, intro + strip logo, "Light at work, worldwide.", empat kartu use-case, "Latest stories", newsletter, footer) dan halaman Technology sebagai view terpisah dalam file yang sama. Kartu cookie kecil tidak dibangun.

## Perbedaan build vs spesifikasi

1. **Video hero (§8A r1) — STAND-IN.** Video asli (21,5 detik, loop, VP9, 1920×1080, 24 fps) tidak bisa direplika tanpa aset eksternal. Build memakai placeholder berlabel "Video placeholder — hero Velora North (21,5 detik, loop)" dengan heading "Speed of light." / "Deployed in hours." di atasnya.
2. **Scene "When…" (§8A r2).** Tiga scene yang teramati (limits, distance, demand spikes) dibangun sebagai section layar penuh berurutan — pergantian mengikuti scroll halaman (scroll-driven, scrub smoothing 0,8 detik sesuai nilai terminal; tidak ada durasi transisi tetap yang diklaim). Scene keempat "When infrastructure fails." tidak dibangun — terlewat tanpa frame legible, teksnya tidak dikutip (§11).
3. **Dropdown Products (§8A r3) — dua arah.** Build membuka panel dropdown secara instant saat hover (tanpa slide/fade), sesuai keputusan parent "instant swap". Nilai terminal (max-height 0,4 detik + opacity 0,3 detik) dicatat di §11 spesifikasi sebagai tegangan, bukan sebagai fill; status r3 tetap BELUM.
4. **Header (§8A r5).** Build memakai header sticky yang transparan di atas hero dan putih solid setelah scroll; tanpa durasi transisi yang diklaim (r5 BELUM).
5. **Strip logo "ALREADY DEPLOYED" (§8A r6).** Logo mitra ditampilkan sebagai teks dalam strip overflow-hidden (terpotong di kedua tepi); gerak marquee tidak dibangun — r6 BELUM, satu frame.
6. **Statistik (§8A r7).** Angka "20+", "5", "Hundreds" tidak dikutip di build — labelnya di bawah fold (§11). Section "Light at work, worldwide." memuat heading dan kalimat intro saja, plus placeholder peta bertitik berlabel.
7. **"MEDIA / The Uptime Hour".** Kartu dikutip apa adanya dengan catatan sebagian tertutup kartu cookie pada capture (§11).
8. **Kartu cookie.** Tidak dibangun — teks kartu cookie hanya di §12 spesifikasi.
9. **Teks terpotong.** Kalimat yang terpotong di laporan ("…without months o", "…if bandwidth is your", "…in Texas After…", "…at the biggest…") ditulis dengan elipsis "…" di build, tanpa marker "[terpotong]".
10. **Halaman Technology.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "Technology" diklik; kembali lewat "Velora North").
11. **Warna.** Bar pengumuman memakai warna bernama (lavenderblush) sebagai pengganti lilac; tombol hitam, teks hitam di atas putih; tidak ada kode hex di build.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "99.999% uptime", "80,000 Fans", dan "SINCE 2026 PLAINS STATE UNIVERSITY".
- Video hero 21,5 detik loop dan scrub smoothing scene 0,8 detik sesuai §8A r1 dan r2.
- Urutan section sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r3, r4, r5, r6, r7 tetap "tidak tercatat".
- Isi scene "When infrastructure fails." dan label statistik tidak tercatat.

# Laporan Beda — Replika Dispatch Press North (809)

- **URL asli:** https://dispatchpressnorth.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 2/7 (§8A: r2, r3 Terverifikasi; r1, r4, r5, r6, r7 BELUM)

## Ringkasan

Build mereplika homepage Dispatch Press North (bar atas dengan jam live, wordmark hero, showreel, pengantar studio, strip case study, services, logo klien, About Us, Process, newsletter, footer) dan halaman Nike Viz System sebagai view terpisah dalam file yang sama. Jam header dibangun sebagai live JS clock yang berdetak tiap detik dengan dot status berdenyut.

## Perbedaan build vs spesifikasi

1. **Jam header — STAND-IN label.** Jam dibangun sebagai live JS clock (tick 1 detik, nilai terukur terminal) dengan dot status berdenyut tiap 2000 ms. Label OPEN/CLOSED di build mengikuti jam lokal dengan aturan stand-in (buka 09:00–17:00); aturan asli situs tidak tercatat. Observasi menunjukkan dua arah yang bertentangan: "5:30:13 pm" dengan "WE'RE OPEN", lalu "11:43:16 am" masih "WE'RE OPEN", tetapi "WE'RE CLOSED" mulai "11:43:29 am" — dicatat dua arah di §11, tidak direkonsiliasi.
2. **Showreel — STAND-IN.** Video Vimeo asli (ID 1201929978, autoplay+loop+muted) tidak bisa direplika; durasi reel tidak ada di kode. Build memakai frame video sebagai placeholder berlabel "VIDEO — Dispatch Press North REEL 2025" dengan tiga frame yang berganti (blok warna abstrak, tangan memegang ponsel, kartu skor) sesuai frame yang terlihat antar kunjungan. §8A r2 tetap "tidak tercatat" untuk durasi.
3. **Wordmark hero terpotong.** Pada load pertama situs asli wordmark duduk lebih ke kanan dengan huruf terakhir terpotong; build menampilkan wordmark penuh sejak awal. Pemotongan load pertama tidak direplika.
4. **Strip case study.** Situs asli menggeser strip horizontal lewat scroll vertikal halaman. Build memakai strip horizontal yang bisa di-scroll (NIKE, MICROSOFT, VOLTA, LULULEMON STUDIO, TSZ) — gerak scroll-linked (r4, BELUM) tidak dibangun sebagai animasi.
5. **Services baris 03+.** Tidak tertangkap screenshot dan tidak dikarang; build hanya menampilkan "01/ Data Visualization" dan "02/ Product Experiences".
6. **Kutipan Liz Meyer.** Ditulis terpotong persis seperti di laporan ("She's drawn to..."), tidak dilengkapi.
7. **Kalimat services.** Ditulis seperti terlihat ("Most brand systems stop where information begins. We help organizations extend their visual language"), tidak dilengkapi.
8. **Field pil newsletter.** Teks pil ("SIGN UP FOR OUR NEWSLETTER", "IT'S GREAT", ":--)", "YOUR...") tampil sebagai label statis berbentuk pil, bukan form; "YOUR..." tetap terpotong seperti di laporan.
9. **Logo klien dan artwork.** Logo klien (Google, asana, lululemon, volta, Adobe, Nike, Microsoft, DASHLANE, Shopify) dan artwork case study memakai latar warna bernama (nama warna saja, tanpa kode hex) sebagai pengganti foto/artwork asli. Foto/artwork asli tidak disertakan (tanpa aset eksternal).
10. **Halaman Nike Viz System.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat kartu "NIKE" diklik; kembali ke homepage lewat "Dispatch Press North / NIKE VIZ SYSTEM"). Grid grafik memakai placeholder berlabel dengan teks grafik sesuai laporan.
11. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "WE'RE OPEN" / "WE'RE CLOSED", "⬤ CASE STUDIES", dan "©2019-2025 Dispatch Press North™ | LANDS OF DATA® LLC".
- Jam tick 1 detik dan dot status pulse 2000 ms — sesuai §8A r3 dan inspeksi terminal.
- Urutan section dan isi halaman Nike Viz System sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r1, r2, r4, r5, r6, r7 tetap "tidak tercatat".
- Aturan asli label WE'RE OPEN / WE'RE CLOSED tidak tercatat.
- Tujuan tautan "LET'S TALK" dan "NEXT PROJECT Microsoft Praise" tidak tercatat.

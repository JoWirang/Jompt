# Laporan Beda — Northbound 63 (replika vs situs asli)

- **URL:** https://northbound63.example
- **JENIS SITUS:** Perusahaan perawatan penglihatan (vision care)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md) + replika-lineofsight-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Services; menu overlay terbuka; reveal blur→tajam)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru navy gelap, biru kehijauan, krem putih gading, merah terang, kuning pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif/mono | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto mata asli (blur berat lalu tajam, scroll-driven) | Blok placeholder berlabel "[GAMBAR] Foto mata — blur, menajam saat scroll" dengan filter blur yang berkurang ikut scroll — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Layanan I, II, III | Foto layanan asli (blur lalu tajam saat masuk viewport) | Blok placeholder berlabel "[GAMBAR]" per layanan dengan reveal blur→tajam 0,75 detik — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Intro | Intro hitam (tick marks + "–0") sebagai loader | Loader TIDAK dibangun; replika langsung menampilkan hero | Tidak ada — loader memang tidak dibangun sesuai keputusan | — |
| 5 | Homepage | Video | Video/film 2024 "FEAST YOUR EYES" (tidak diputar saat observasi) | Video placeholder berlabel "Video placeholder — …" dengan tombol "PLAY VIDEO" (tidak memutar) | Putar / amati video asli bila diperlukan | Low |
| 6 | Homepage | Testimoni | Slider testimoni dengan panah "←" "→" (tidak diuji) | Kartu testimoni pertama statis + panah (panah tidak berfungsi) | Uji slider di situs asli bila diperlukan | Low |
| 7 | Homepage | Menu | Panel menu terbuka saat tiba; hover baris menu: latar kuning pucat + panah (r4 BELUM) | Menu overlay dibangun terbuka seperti teramati; nav menutup menu; tidak ada efek hover baris yang dibangun (r4 BELUM) | Amati ulang hover baris bila diperlukan; jangan bangun dari tebakan | Low |
| 8 | Homepage | Press | Hover sel (FOX 5 NEW YORK): sel membalik jadi hitam (r5 BELUM, instant) | Sel press tampil sebagai teks; tidak ada efek hover yang dibangun (r5 BELUM) | Amati ulang bila diperlukan | Low |
| 9 | Homepage | Approach | Diduga focus shift: kolom tengah terang, kolom samping redup (r6 BELUM) | Tiga kolom dibangun statis, tanpa focus shift | Amati ulang bila diperlukan | Low |
| 10 | Semua | Semua | Homepage + halaman Services sebagai halaman terpisah | Satu file index.html; Services sebagai view yang diganti via JS | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "FIND YOUR FOCUS", pernyataan intro, ketiga layanan beserta tautan "FIND YOUR FOCUS ▶" / "SEE AND BE SEEN ▶" / "OPTIMIZE YOUR EYES ▶", section approach merah, "PLAY VIDEO" / "Northbound 63, FILM, 2024 — 'FEAST YOUR EYES'", grid press, kedua testimoni beserta "— DANNY C." / "— GREGORY B.", band TEXT US, dan footer lengkap (alamat flagship + Equinox, jam, kontak, tautan, "Northbound 63 © 2025, ALL RIGHTS RESERVED").
- Menu overlay terbuka seperti teramati; huruf O pada "Northbound 63" dicoret.
- Animasi §8A r2 (foto mata blur→tajam ikut scroll) dan r3 (gambar layanan blur→tajam 0,75 detik — satu-satunya fill §8A batch ini) dibangun; r1, r4–r7 tidak dibangun — semuanya BELUM, durasi "tidak tercatat" kecuali r3, sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik item menu GALLERY, TEAM, EYEWEAR, BOOK ONLINE.
- Perilaku klik tombol "PLAY VIDEO" dan isi film 2024.
- Perilaku geser slider testimoni (panah "←" "→").
- Durasi / easing baris §8A r1, r2, r4–r7 (tidak tercatat).
- Tablet dan mobile: not verified.
- Isi halaman kebijakan cookie (tautan "COOKIES POLICY" di footer) tidak teramati.

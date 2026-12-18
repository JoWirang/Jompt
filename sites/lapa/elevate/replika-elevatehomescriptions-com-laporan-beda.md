# Laporan Beda — Lumen Craft 53 (replika vs situs asli)

- **URL:** https://lumencraft53.example
- **JENIS SITUS:** Home warranty / langganan perawatan rumah (Lumen Craft 53)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-elevatehomescriptions-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Maintenance Services; tombol "Start Chat" tidak dibangun; overlay menu tidak dibangun; video tidak diputar)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem persik, oranye terang, hijau gelap, putih — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Ilustrasi rumah besar (canvas Rive, autoplay) | Blok placeholder berlabel "[GAMBAR] Ilustrasi rumah besar" — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | "Your Weekend. Our To-Do List." | Foto rumah asli | Blok placeholder berlabel "[GAMBAR] Foto rumah" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Header | Tombol menu bundar oranye (isi overlay tidak teramati) | Tombol bundar oranye tampil di header; overlay tidak dibangun | Amati isi overlay menu bila diperlukan | Low |
| 5 | Homepage | Coverage | Slider/daftar coverage dengan panah (diduga slide, tidak tertangkap) | Daftar statis dengan panah yang tidak menggeser | Amati ulang perilaku slide bila diperlukan | Low |
| 6 | Homepage | "Why We Created Lumen Craft 53" | Tombol play video (video tidak diputar saat observasi; tidak ada elemen video di HTML menurut terminal) | Tombol play statis + placeholder "Video placeholder — video tidak diputar saat observasi" | Amati isi video bila diperlukan | Low |
| 7 | Homepage | Testimoni | Testimoni pelanggan (hanya "Teri L." / "Phoenix, AZ" yang terbaca; sisanya terpotong) | Hanya "Teri L." dan "Phoenix, AZ" yang dibangun | Amati ulang isi testimoni lain bila diperlukan | Low |
| 8 | Homepage | Footer | Tombol "Start Chat" melayang (chat widget) | Tidak dibangun — chat widget, teksnya hanya di §12 spesifikasi | Tidak ada — widget pihak ketiga bukan konten halaman | — |
| 9 | Semua | Semua | Homepage + halaman Maintenance Services terpisah | Satu file index.html; Maintenance Services sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | Hero | Tautan "See How It Works" ada di halaman tetapi tidak terlihat di viewport pertama | Tautan ditampilkan di hero sebagai label nav (seperti di view berikut) | Tidak ada — posisi viewport pertama tidak dapat direplikasi persis dalam satu file | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline "MORE LIVING. LESS FIXING.", paragraf hero, intro, baris manfaat "$0 …", empat langkah "HOW IT WORKS", daftar CORE COVERAGE, perbandingan asuransi, "Why We Created Lumen Craft 53", section hijau gelap, "Take Your Weekends Back", dan footer lengkap ("©2026 Lumen Craft 53™", "855-349-8824", "hello@lumencraft53.example", "Design by Griflan 🌶️").
- Halaman kedua Maintenance Services lengkap sebagai view internal, termasuk paragraf FAQ yang terpotong ("One smart subscription. Repairs, replacements, maintenance, budget protection, and peace of mind—all") yang dibiarkan apa adanya.
- Header sticky dengan logo, tautan audiens, "LOGIN", "Order Now", "Request Service", dan tombol menu bundar oranye.
- Animasi §8A r1–r5 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi overlay menu bundar oranye.
- Perilaku slide slider coverage.
- Isi video "Watch Video".
- Isi testimoni selain "Teri L." / "Phoenix, AZ".
- Durasi / easing baris §8A r1–r5 (tidak tercatat).
- Tablet dan mobile: not verified.

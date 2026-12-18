# Laporan Beda — Loom Works Lab (replika vs situs asli)

- **URL:** https://loomworkslab.example
- **JENIS SITUS:** Portofolio personal (product software engineer)
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-danny-garcia-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; single page tanpa nav)
- **Status:** FULL (0/5 §8A Terverifikasi)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (nyaris hitam, krem-beige hangat, abu-abu muda, hijau-olive gelap, ungu, magenta, teal, biru, oranye — bukan nilai terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero / Intro | Load beranimasi fade di CSS (logo fadeIn 2 detik, intro fadeIn 2,2 detik — nilai terminal) | Halaman tampil statis (r1 BELUM — halaman muncul instan dan statis di kedua load) | Nilai terminal dicatat di section INSPEKSI TERMINAL; jangan bangun animasi dari nilai itu selama baris §8A BELUM | Low |
| 3 | Homepage | Spheres | Sphere bergerak kontinu berbasis waktu menurut kode (loop 120 fps, dt-based) + input scroll/pointer | Spheres dibangun sebagai bola-bola berwarna statis (r5 BELUM — tidak ada gerak otonom tertangkap dua state di posisi scroll sama) | Nilai terminal dicatat di §11 dua arah dan section INSPEKSI TERMINAL; jangan bangun gerak dari nilai itu selama baris §8A BELUM | Low |
| 4 | Homepage | WORK — Ambrook | Paragraf terakhir Ambrook berlanjut setelah "cross-platform" (teks di luar capture) | Paragraf berakhir di "cross-platform" — tidak dilengkapi | Amati ulang sampai teks lengkap tertangkap | Low |
| 5 | Homepage | Link | Link "Loom Works Lab", "Threads", "Instagram", "LinkedIn" (tujuan klik tidak teramati kecuali Loom Works Lab = loomworkslab.example) | Link tampil sebagai teks; tidak berfungsi di build (tujuan BELUM TERAMATI, kecuali Loom Works Lab yang didokumentasikan sebagai eksternal) | Cek tujuan tautan di situs asli | Low |
| 6 | Semua | Semua | Homepage + loomworkslab.example sebagai situs terpisah | Satu file index.html; Loom Works Lab tidak dibangun sebagai view (eksternal) | Tidak ada — Loom Works Lab memang eksternal, bukan view internal | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "Loom Works Lab", perkenalan, "How I work" + paragraf AI, seluruh entri WORK (Loom Works Lab, Ambrook, Stripe, Apple, RED Interactive) dengan tanggal dan isi, footer "You can follow me on Threads, Instagram, and LinkedIn. I read every email."
- Teks Ambrook terpotong di tepi bawah capture — paragraf terakhir berakhir di "cross-platform", tidak dilengkapi.
- Single page tanpa menu navigasi — sesuai aslinya.
- Kartu "WORK" besar membulat berwarna hijau-olive gelap berisi lima entri berurutan: Loom Works Lab, Ambrook, Stripe, Apple, RED Interactive.
- Animasi §8A r1–r5: tidak ada yang dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Teks lanjutan paragraf terakhir Ambrook setelah "cross-platform".
- Perilaku klik link "Threads", "Instagram", "LinkedIn".
- Perilaku klik link "Loom Works Lab" di luar headline "Start your business" di loomworkslab.example.
- Durasi / easing baris §8A r1, r2, r3, r4, r5 (tidak tercatat).
- Tablet dan mobile: not verified.

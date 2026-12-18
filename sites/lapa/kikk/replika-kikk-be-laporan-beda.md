# Laporan Beda — Clearway 40 (kini Clearway 40 ASBL) (replika vs situs asli)

- **URL:** https://clearway40.example
- **JENIS SITUS:** Situs organisasi seni × teknologi (Clearway 40 ASBL, Namur, Belgia)
- **Tanggal observasi:** 29 Nov 2026 ~12:52 Makkah
- **Sumber:** laporan inspeksi batch-129-dps-lapa (laporan-inspeksi-batch-129-dps.md) + replika-kikk-be-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Projects "Loading…"; garis trail pointer dibangun dengan JS mouse-follow)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu pucat, biru, ungu, pink, oranye — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Identitas | Daftar menyebut "Clearway 40", tapi alamat kini menyajikan situs organisasi Clearway 40 ASBL | Yang dibangun adalah situs organisasi Clearway 40 ASBL seperti teramati (lihat §11) | Tidak ada — observasi berdiri pada situs yang tersaji | — |
| 3 | Homepage | Hero | Garis trail titik warna-warni mengikuti pointer (GSAP 50 segmen, tween 10 detik, palet 14 warna) | Garis titik dibangun dengan JS mouse-follow asli (titik mengikuti pointer dengan faktor tarik 0,55; siklus 10 detik; warna bernama biru→ungu→pink→oranye) — palet hex terminal tidak dipakai di build (build nol hex) | Tidak ada — nilai terukur dipakai; warna memakai nama warna CSS | — |
| 4 | Homepage | Mission | Area mission blank putih saat scroll turun pertama, terlihat penuh setelah scroll kembali (parent DEMOTE T→BELUM: instant appearance) | Paragraf Mission tampil penuh secara statis; tidak ada fade yang dibangun (§8A r2 BELUM) | Tidak ada — demote parent tetap berlaku | — |
| 5 | Homepage | Mission | Kata "MISSION" vertikal terpotong sebagian di screenshot | Kata "MISSION" vertikal ditampilkan di tepi kiri (pemotongan dicatat §11) | Tidak ada | — |
| 6 | Projects | Halaman kedua | "Loading…" tidak pernah selesai (loading state React Query; tidak ada durasi spinner terpetakan) | View Projects menampilkan "Loading…" yang tetap tampil; daftar tidak diisi | Tidak ada — daftar memang tidak pernah muncul | — |
| 7 | Homepage | Semua section | Titik kecil oranye/biru mengikuti pointer (kemungkinan segmen terdepan trail yang sama) | Titik terdepan trail mengikuti pointer sebagai bagian dari garis trail (§8A r3 BELUM, pointer-driven) | Tidak ada | — |
| 8 | Footer | Footer | Tautan "KIKKFESTIVAL.BE" keluar ke domain Clearway 40 | Tautan dipertahankan sebagai tautan keluar (EKSTERNAL, bukan view internal) | Tidak ada | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk hero "ART SCIENCE & TECH", "Clearway 40 ASBL — NAMUR, BELGIUM", "Clearway 40 builds bridges between art, science and technology to foster collaboration and innovation in the heart of Namur and beyond.", "Clearway 40 · LAB · PAVILION · RESIDENCIES · EU PROJECTS", paragraf Mission, "8" / "15 YEARS", "OUR ECOSYSTEM" / "No projects at the moment.", "LATEST NEWS" / "No news at the moment.", dan footer lengkap ("LET’S COLLABORATE", "Rte Merveilleuse 65", "5000 Namur, Belgium", "BCE 0839.124.333", "© 2026 Clearway 40 ASBL").
- Animasi §8A r1 (garis titik mengikuti pointer) dibangun dengan nilai terminal TERPETAKAN (10 detik); r2–r5 tidak dibangun — semuanya BELUM, durasi "tidak tercatat" (kecuali r1 yang terisi 10 detik), sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi daftar proyek / berita (halaman Projects stuck di "Loading…"; homepage menyatakan "No projects at the moment." / "No news at the moment.").
- Perilaku klik tautan nav "ABOUT", "NEWS", "TEAM", "JOBS", "NETWORK", "CONTACT", "FR".
- Perilaku klik "PARTNER WITH Clearway 40 →", "SUBSCRIBE →", "EXPLORE ALL NEWS →".
- Durasi / easing baris §8A r2–r5 (tidak tercatat).
- Tablet dan mobile: not verified.

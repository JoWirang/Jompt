# Laporan Beda — Monolith Atelier Digital (replika vs situs asli)

- **URL:** https://monolithatelierdigital.example (redirect ke https://monolithatelierdigital.example)
- **JENIS SITUS:** Studio produksi video / VFX (portofolio studio)
- **Tanggal observasi:** 29 Nov 2026 ~13:51 Makkah
- **Sumber:** laporan inspeksi batch-134-dps-siteinspire (laporan-inspeksi-batch-134-dps.md) + replika-coreastudios-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Info; jam Korea JS asli tick 1 detik; carousel sebagai strip horizontal statis)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, gradasi pelangi bernama — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Carousel proyek | Carousel horizontal digerakkan scroll vertikal; kartu bergeser/membesar mengikuti posisi scroll (§8A r2 BELUM — parent demote) | Strip horizontal kartu proyek (panel statis, bisa di-scroll horizontal); geser scroll-driven TIDAK dianimasikan | Tidak ada — gerak ditentukan posisi scroll, bukan durasi; sesuai demote parent | — |
| 3 | Homepage | Carousel proyek | Stills proyek tampak sangat blur di screenshot | Tiap kartu memakai placeholder berlabel "[GAMBAR]"; bukan gambar asli | Tidak ada — stills tidak tertangkap tajam | — |
| 4 | Homepage | Bottom bar | Jam Korea JS hidup, tick tiap detik (07:35:13 → 07:36:19); §8A r1 Terverifikasi, FILL 1 detik (1000 ms, kode `1e3`) | Jam JS asli di bottom bar, tick tiap 1 detik (1000 ms) memakai waktu Korea (Asia/Seoul) | Tidak ada — nilai terukur dipakai | — |
| 5 | Homepage | Footer | Tidak ada footer konvensional yang terlihat di screenshot | Tidak ada footer yang dibangun | Tidak ada — footer karangan dilarang | — |
| 6 | Info | Halaman kedua | "LG HOME" muncul dua kali (kartu 2024 + kartu 2025) | Kedua kartu "LG HOME" (2024 dan 2025) dibangun verbatim | Tidak ada — keduanya asli | — |
| 7 | Info | Halaman kedua | Setelah reload akhir halaman Info tertangkap sangat blur/pudar (§8A r5 BELUM) | View Info ditampilkan tajam; keadaan blur dicatat di §11, bukan dibangun sebagai efek | Tidak ada — transition state, bukan tampilan tetap | — |
| 8 | Homepage | Header | Hover Grid: highlight abu-abu (instant swap, §8A r3 BELUM); hover Info: tanpa perubahan (§8A r4 BELUM) | Hover Grid memakai perubahan warna instan; hover Info tanpa perubahan | Tidak ada — sesuai §8A | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk header "Monolith Atelier Digital" / "Info", menu vertikal "CA" "VFX" "Updates" "Work" "Team" "Directors", "Kr" "En", seluruh 19 kartu proyek (termasuk "LG HOME" dua kali: 2024 dan 2025), dan seluruh teks halaman Info ("Full Scale Production", "Post Production", "Creative Direction", "Production Services", "Contact" "hello@monolithatelierdigital.example" "47, Tojeong-ro 11-gil, Mapo-gu, Seoul, 04075", "Let's work together", "2013 - 2026 Monolith Atelier Digital", "Instagram →", "LinkedIn →").
- Animasi §8A r1 (jam Korea) dibangun dengan nilai terminal TERPETAKAN (tick 1 detik / 1000 ms); r2–r5 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik menu vertikal "VFX", "Updates", "Work", "Team", "Directors" (tidak diklik satu per satu).
- Perilaku klik kartu proyek (tujuan tautan tiap kartu).
- Perilaku klik "Kr" / "En" (ganti bahasa).
- Perilaku klik "Instagram →" / "LinkedIn →" di halaman Info.
- Isi stills proyek (blur di screenshot).
- Durasi / easing baris §8A r2–r5 (tidak tercatat).
- Tablet dan mobile: not verified.

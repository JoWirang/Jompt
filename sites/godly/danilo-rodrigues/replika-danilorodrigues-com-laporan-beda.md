# Laporan Beda — Sora Takahashi West (replika vs situs asli)

- **URL:** https://soratakahashiwest.example
- **JENIS SITUS:** Portofolio visual designer (Cargo)
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-danilorodrigues-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage: top bar + hero + About + portofolio + footer)
- **Status:** FULL (0/6 §8A Terverifikasi)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (nyaris hitam, arang gelap, putih, abu-abu redup, magenta-pink, biru, kuning terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Proyek | Foto-foto proyek asli full-bleed, sangat jenuh | Semua gambar proyek memakai blok placeholder berlabel [GAMBAR] — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Hero gradient band | Band = gambar backdrop Cargo statis (cover/center, slideshow fade; 1 image) | Band dibangun sebagai strip gradien statis dengan warna bernama (magenta-pink ke biru) | Tidak ada — representasi visual statis sesuai observasi; mekanisme backdrop dicatat di §11, bukan gradien CSS | Low |
| 4 | Homepage | Gambar proyek | Gambar muncul dengan scroll-fade di CSS (transform 1 detik + opacity 0,8 detik — nilai terminal) | Gambar tampil statis tanpa fade (r3 BELUM — muncul tanpa fade/gerak) | Nilai terminal dicatat di section INSPEKSI TERMINAL; jangan bangun animasi dari nilai itu selama baris §8A BELUM | Low |
| 5 | Homepage | Strip gradien di atas footer | Strip tipis sempat tampak rusak/glitch di satu capture | Strip dibangun utuh (tidak dibangun versi glitch) | Tidak ada — glitch satu capture bukan perilaku yang direplika | — |
| 6 | Homepage | Kontrol bundar kiri bawah | Kontrol bundar (perilaku hover tidak bisa diterapkan di browser) | Dibangun sebagai elemen statis tanpa perilaku hover (r5 BELUM) | Amati ulang dengan browser yang bisa meng-hover target | Low |
| 7 | Homepage | Link | Link "Sora Takahashi West" (tujuan = soratakahashiwest.example) dan alamat email (tujuan klik tidak teramati) | Link tampil sebagai teks; tidak berfungsi di build | Cek tujuan tautan di situs asli | Low |
| 8 | Semua | Semua | Homepage + soratakahashiwest.example sebagai situs terpisah | Satu file index.html; Sora Takahashi West tidak dibangun sebagai view (eksternal) | Tidak ada — Sora Takahashi West memang eksternal, bukan view internal | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk typo asli "Visua identity for the Open AI Executive Summit 2024." (tanpa l — tidak diperbaiki), seluruh caption proyek yang dikutip, teks About, teks di dalam gambar ("RISE AND SHINE", "PUMA • RISE PACK", "ROMELU LUKAKU", "TURN THE TIDE", "FIND NEW ANGLES", dan lainnya), dan footer "Thank You" + "For more information and future projects say hello at" + "→ hello@soratakahashiwest.example" + "Thank You ↩".
- Urutan proyek sesuai aslinya: PUMA Rise Pack → Nike Sabrina 3 → Residence (Tidal) → Tidal → OpenAI Executive Summit 2024 → PUMA AC Milan → Borussia Dortmund → Music → Tidal playlist grid → Meta Connect 2022 → SAMA → PUMA Uprising Pack.
- Baris terakhir caption PUMA AC Milan terpotong di tepi bawah capture — tidak dilengkapi.
- Animasi §8A r1–r6: tidak ada yang dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent (r1 DOWNGRADE T→BELUM).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Caption proyek untuk Music, Tidal playlist grid, Meta Connect 2022, SAMA, dan PUMA Uprising Pack.
- Perilaku klik kontrol bundar kiri bawah.
- Perilaku klik alamat email "hello@soratakahashiwest.example".
- Teks lengkap "RISE ABOVE" (partly cut di gambar) dan baris terakhir caption PUMA AC Milan (terpotong di tepi bawah capture).
- Penyebab strip gradien di atas footer tampak rusak/glitch di satu capture.
- Durasi / easing baris §8A r1, r2, r3, r4, r5, r6 (tidak tercatat).
- Tablet dan mobile: not verified.

# Laporan Beda — Klara Holm Craft (replika vs situs asli)

- **URL:** https://klaraholmcraft.example
- **JENIS SITUS:** Portofolio web dan brand designer
- **Tanggal observasi:** 29 Nov 2026 ~14:32 Makkah
- **Sumber:** laporan inspeksi DPS batch-137-dps-siteinspire (laporan-inspeksi-batch-137-dps.md) + replika-maximiliankaspar-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman, "About" sebagai view dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Latar | Layer ASCII-art figur besar dari karakter, berubah bersama scroll | Layer latar karakter ASCII statis per posisi scroll (isi berganti mengikuti posisi scroll, tanpa gerak waktu/mouse); layer absen lalu muncul setelah sekitar 8 detik, sesuai observasi | Ganti layer statis dengan render ASCII 3D asli bila tersedia | Medium |
| 2 | Homepage | Proyek | Tile proyek berupa video autoplay loop (6+ video mp4 + webm) | Placeholder berlabel "[VIDEO] Tile video proyek — ..." — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Proyek "ae open day" | Dua gambar "ae" masih loading saat End jump | Placeholder berlabel "[GAMBAR] Gambar ae open day — masih loading saat observasi" | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 4 | Homepage | Proyek "cityparking" | Deskripsi terpotong di tampilan ("the project centered aro") | Dikutip persis sampai bagian yang terpotong, tidak dilengkapi | Lengkapi deskripsi dari situs asli bila terbaca | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS umum (white, black, red, dimgray, lightgray, pink — aproksimasi); font memakai keluarga generik sans-serif/monospace | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Semua | Durasi animasi persis | Semua Durasi §8A "tidak tercatat"; tidak ada animasi berdurasi di build — layer ASCII statis per posisi scroll, tile video berupa placeholder | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | Scroll | Scroll ke atas bertahap tidak mencapai atas (butuh tombol Home) | Tombol "Home" dibangun untuk kembali ke atas; perilaku scroll bertahap yang tidak mencapai atas tidak direplika sebagai cacat | Tidak ada perbaikan — perilaku scroll itu anomali observasi, bukan desain | Low |
| 8 | Homepage | Header | Perilaku tombol "menu" tidak teramati | "menu" membuka daftar tautan yang sama ("about", "contact") — perilaku ini tidak terverifikasi dari observasi | Verifikasi perilaku "menu" di situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "Klara Holm Craft", "about", "contact", "menu" persis; intro "swiss based web and brand designer. currently working at stuiq." dengan titik merah setelah "stuiq" persis; label "scrolldown" dan heading "projects" persis.
- Empat blok proyek lengkap: "3 linden" (2024), "cityparking" (2025), "razzo" (2026), "ae open day" (2026), masing-masing "branding, webdesign" dengan deskripsi verbatim persis.
- Footer "design and development by me", "©2026" persis.
- Halaman kedua About (internal) lengkap sebagai view: intro, "BACKGROUND", "FOCUS", "EXPERIENCE" ("stuiq" 2023 — now, "absolut agentur" 2022 — 2023, "agentur drei" 2019 — 2022), "CONTACT", "hello@klaraholmcraft.example", "instagram", "linkedin" persis.
- Animasi §8A: 0/2 Terverifikasi; semua baris BELUM dengan Durasi "tidak tercatat" — diterapkan; tidak ada fill terminal di situs ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Sisa deskripsi "cityparking" setelah bagian yang terpotong — tidak dilengkapi.
- Perilaku tombol "menu" di header — tidak teramati, tidak diklik.
- Isi di balik tautan "instagram" dan "linkedin" di halaman About — tidak diklik, tidak dibangun sebagai halaman.
- Tampilan selain desktop: not verified.

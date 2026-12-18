# Laporan Beda — Margin Works Plus (replika vs situs asli)

- **URL:** https://marginworksplus.example
- **JENIS SITUS:** Creative Margin Works Plus / studio kreatif — brand experience
- **Tanggal observasi:** 29 Nov 2026 ~14:32 Makkah
- **Sumber:** laporan inspeksi DPS batch-137-dps-siteinspire (laporan-inspeksi-batch-137-dps.md) + replika-sort-office-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Info)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Loader | Loader hitam "SORT" tahan ~20–22 detik tiap load | Loader TIDAK dibangun; grid langsung tampil | Tidak ada perbaikan — loader bukan bagian desain yang dibangun | Low |
| 2 | Homepage | Grid proyek | Foto asli 9 proyek | Placeholder berlabel "[GAMBAR] ..." — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Info | Halaman | Halaman Info putih polos ~8 detik sebelum teks muncul | Teks Info langsung tampil; jeda kosong tidak direplika | Tidak ada perbaikan — jeda kosong adalah waktu muat, bukan desain | Low |
| 4 | Info | Tombol Home | Tombol Home tidak mengembalikan halaman ke atas | Tombol "Home" dibangun sebagai tombol yang tidak menggulir ke atas (tetap di posisi scroll saat ini) | Tidak ada perbaikan — sesuai yang teramati | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada spek dan prompt final; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Semua | Durasi animasi persis | Durasi §8A r1 "tidak tercatat"; tidak ada animasi berdurasi di build | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "Margin Works Plus", "Info", "Index", "Contact" persis.
- Grid 9 proyek dengan caption "[09] Department of Interest" sampai "[01] Miriam Brellenthin" persis, termasuk teks di dalam gambar ("DOI was founded to represent Vancouver's finest architectural homes.", "SERIES 002 / REIGNING CHAMP MODERNICA").
- Footer "@marginworksplus", "hello@marginworksplus.example", "© 2026" persis.
- View Info lengkap: "ABOUT" + paragraf, "SELECT CLIENTS" (15 klien), "SERVICES" (8 layanan) persis.
- Hover tile "Beta Bar" dan "Info": tidak ada perubahan terlihat — diterapkan (tanpa efek hover).
- Animasi §8A: 0/1 Terverifikasi; r1 BELUM dengan Durasi "tidak tercatat" — diterapkan; tidak ada fill terminal di situs ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi di balik "Index" dan "Contact" — tidak dibuka, tidak dibangun sebagai view.
- Foto-foto proyek asli di balik placeholder — tidak disalin.
- Tampilan selain desktop: not verified.

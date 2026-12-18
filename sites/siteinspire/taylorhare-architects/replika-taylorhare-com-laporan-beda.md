# Laporan Beda — Julian Weber Systems (replika vs situs asli)

- **URL:** https://julianwebersystems.example
- **JENIS SITUS:** Praktik arsitektur — portofolio proyek
- **Tanggal observasi:** 29 Nov 2026 ~14:32 Makkah
- **Sumber:** laporan inspeksi DPS batch-137-dps-siteinspire (laporan inspeksi batch 137) + file spesifikasi
- **Build yang dibandingkan:** index.html (satu file; homepage + view Practice)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Preloader | Preloader gelap "JW." tampil ~10–27 detik tiap load | Preloader TIDAK dibangun; hero langsung tampil | Tidak ada perbaikan — preloader bukan bagian desain yang dibangun | Low |
| 2 | Homepage | Hero | Load 1 berakhir di foto tebing putih aerial; load 2/final berakhir di section intro + foto barn-house (state akhir berbeda antar load) | Keduanya dibangun berurutan dalam satu halaman (hero foto tebing aerial, lalu section intro + foto barn-house) | Tidak ada perbaikan — perbedaan state antar load adalah anomali observasi | Low |
| 3 | Homepage | Hero / proyek | Foto asli (tebing putih aerial, barn-house, foto proyek) | Placeholder berlabel "[GAMBAR] ..." — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 4 | Homepage | Footer | Jam DK/UK/USA hidup di kode (moment-timezone, refresh 60 detik) tapi tetap 12:22 / 11:22 / 03:22 selama sesi | Jam dibangun STATIS seperti teramati ("DK CET 12:22 / 29 NOV 2026", "UK GMT 11:22 / 29 NOV 2026", "USA PST 03:22 / 29 NOV 2026") | Tidak ada perbaikan — nilai statis sesuai yang teramati; mekanisme terminal-only dicatat di §8A r2 dan section terminal, status r2 tetap BELUM | Low |
| 5 | Practice | Gambar | Area gambar besar kanan berupa blok hijau sage polos saat ditangkap | Placeholder berlabel "[GAMBAR] Area gambar Practice — blok hijau sage polos saat ditangkap" | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 6 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, putih, hitam, oranye, hijau sage — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada spek dan prompt final; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Semua | Durasi animasi persis | Semua Durasi §8A "tidak tercatat"; tidak ada animasi berdurasi di build | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "Julian Weber Systems" dan "JW." persis; tombol menu bundar oranye kanan bawah persis (hover tanpa perubahan; klik membuka menu "PRACTICE", "APPROACH", "STUDIOS", "CONTACT").
- Headline "Architecture is about much more than buildings. We create places." + paragraf intro persis.
- Section proyek "HOLMGAARD MANOR (MIDTJYLLAND)" / "Fields", "THE GREAT ESCAPE (LOS ANGELES)" / "Hills", "HOUSE AROUND A GARDEN (TUNBRIDGE WELLS)" / "Fields" persis.
- "Foundations in the land." + paragraf persis; "Architects Guild Directory" persis.
- Footer lengkap: "Want to know how we work? Read about our approach", "Where we are", tiga alamat studio, tiga jam statis, dan "Our London studio is led by Julian Weber and Mara Lindqvist, and is supported by our studios in Copenhagen and Los Angeles." persis.
- View Practice lengkap: "PRACTICE", dua paragraf, dan "A practice of people" persis.
- Animasi §8A: 0/3 Terverifikasi; semua baris BELUM dengan Durasi "tidak tercatat" — diterapkan; tidak ada fill terminal di situs ini (r1 terpetakan sebagai pemetaan saja, loader dikecualikan; r2 terminal-only).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi di balik menu "APPROACH", "STUDIOS", "CONTACT" — tidak dibuka, tidak dibangun sebagai view.
- Foto-foto proyek asli di balik placeholder — tidak disalin.
- Tujuan tautan "Architects Guild Directory" dan "Read about our approach" — tidak diklik, tidak dibangun sebagai halaman.
- Tampilan selain desktop: not verified.

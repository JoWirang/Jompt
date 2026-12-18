# Laporan Beda — Lina Bergstrom East (replika vs situs asli)

- **URL:** https://linabergstromeast.example
- **JENIS SITUS:** Portofolio fotografer & sutradara
- **Tanggal observasi:** 29 Nov 2026 ~13:52 Makkah
- **Sumber:** laporan inspeksi DPS batch-135-dps-siteinspire (laporan-inspeksi-batch-135-dps.md) + the specification file
- **Build yang dibandingkan:** index.html (satu file; homepage + view proyek Whichever)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, proyek | Foto asli (bejana kaca + kalung batu hijau, foto proyek, foto permata) | Placeholder berlabel "[GAMBAR] ..." — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Proyek | Heading proyek III–XII sebagai section individual saat scroll | Hanya I (Whichever) + II (Borealis) sebagai section; III–XII hanya di daftar index verbatim (sesuai observasi — heading itu tidak tertangkap sebagai section) | Observasi ulang scroll lambat untuk menangkap section III–XII bila ada | Medium |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (ivory, white, lightgray — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Foto | Durasi kemunculan foto persis | Semua Durasi §8A "tidak tercatat"; tidak ada animasi berdurasi di build — foto langsung tampil sebagai placeholder | Ukur durasi persis dari situs asli bila memungkinkan; kandidat terminal (1,2 detik / 0,3 detik / 0,15 detik) TIDAK diisi karena hanya kandidat, bukan TERPETAKAN | Low |
| 5 | Homepage | Header | "ARCHIVE Borealis, Whichever, (38...)" dan "PRINTS (3...)" terpotong di screenshot | Ditampilkan apa adanya, tidak dilengkapi | Kutip teks lengkap dari situs asli bila tersedia | Low |
| 6 | Semua | Semua | Homepage + proyek Whichever sebagai halaman terpisah (URL berbeda) | Satu file index.html; Whichever sebagai view terpisah yang diganti lewat klik (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Proyek | Whichever | Foto utama kosong abu pucat saat pertama dibuka, muncul setelah ~10 detik | Placeholder berlabel langsung tampil | Tidak ada perbaikan — delay load bukan bagian desain | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header putih sticky dua baris persis: "Lina Bergstrom East", "Photographer & Director", "REP.", "QUARTERLINE", "E.", "hello@linabergstromeast.example", "Read More ( + )", "ARCHIVE Borealis, Whichever, (38...)", "OVERVIEW / INDEX".
- Heading proyek "I Whichever" dan "II Borealis" persis.
- Daftar index I–XII verbatim persis ("I Whichever" sampai "XII Sorelle II").
- Footer persis: "PRINTS (3...)", "© All Rights Reserved", "Further information and dedicated portfolio can be requested via email", "INSTAGRAM", "@linabergstromeast", "DESIGN 2/2 Atelier,", "DEV Pixel Orchard".
- View Whichever persis: "Whichever", "DATE 2026/11", "SET DESIGNER Mireille Asterand", "Images (9 ...)", "( + )".
- Animasi §8A: 0/4 Terverifikasi; semua baris BELUM dengan Durasi "tidak tercatat" — diterapkan; kandidat terminal (foto 1,2 detik, scroll 0,3 detik, hover 0,15 detik) TIDAK diisi ke §8A.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Section proyek III–XII sebagai heading individual — hanya terlihat di daftar index, tidak dibangun sebagai section.
- Halaman proyek selain Whichever (Borealis, M Le Journal, dst.) — tidak dibuka, tidak dibangun sebagai view.
- Isi di balik "Read More ( + )", "REP.", "QUARTERLINE", "E.", "PRINTS (3...)" — tidak diklik, tidak dibangun.
- Tampilan selain desktop: not verified.

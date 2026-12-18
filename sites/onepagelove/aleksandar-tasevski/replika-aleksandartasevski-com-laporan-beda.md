# Laporan Beda — Henrik Solberg Works (replika vs situs asli)

- **URL:** https://henriksolbergworks.example
- **JENIS SITUS:** Situs portofolio personal — product designer & independent maker
- **Tanggal observasi:** 29 Nov 2026 ~15:16 local time
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md) + replika-aleksandartasevski-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — "Work" adalah anchor #work, bukan halaman)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (floralwhite, black, lightgrey, dimgrey, teal — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto potret bundar asli Henrik Solberg Works | Blok placeholder bundar berlabel "[GAMBAR]" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Pin pengunjung | Pin adalah replay jalur mouse pengunjung asli (data live via server; durasi per pin 5,2 detik + 2× durasi rekaman, maks ~55 detik) | Pin dibangun melayang via JS dengan label teramati sebagai teks statis ("Port Alden, XA • 2d ago", dst.); pin menumpuk teks seperti teramati | Tidak ada — label asli adalah data live eksternal; durasi bukan satu angka sehingga §8A tetap "tidak tercatat" | — |
| 4 | Homepage | Work | Teks entri Lynxpay terpotong ("owned design quality") | Teks dibangun terpotong apa adanya | Lengkapi teks bila teks penuh teramati | Low |
| 5 | Homepage | Footer | Teks "Back to top" tidak terbaca (hanya mark miring kecil di kanan bawah) | Footer dibangun tanpa teks "Back to top" | Tidak ada — teks tidak terbaca, tidak ditebak | — |
| 6 | Homepage | Work | "Work" di nav adalah anchor (#work) ke section di halaman yang sama | "Work" dibangun sebagai anchor ke section #work, BUKAN view | — | — |
| 7 | Homepage | Approach | Accordion buka/tutup via klik (0,2 detik di kode); hanya baris 01 terbuka | Baris 01 dibangun terbuka; baris 02–06 dibangun tertutup (hanya judul), tanpa interaksi klik | Tidak ada — klik tidak diuji saat observasi (hanya hover) | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Product Designer & Independent Maker", teks Background, testimonial Mara Lindqvist, Recognition, Ventures dan chip ("12+ plugins", "300k+ users", "1k+ paying customers"), entri Work (Lexa, Lynxpay, K7), baris Approach, paragraf kontak dengan "hello@henriksolbergworks.example", dan section Writing.
- Satu kolom tengah sempit putih hangat, nav kanan atas sticky, foto bundar, dua tombol, testimonial, "Work" sebagai anchor, footer minimal.
- Pin pengunjung melayang dengan label teramati sebagai teks statis; nama daftar "the gallery listing" tidak pernah dipakai (tidak terlihat di situs).
- §8A 1/6 sesuai keputusan parent: r1 Terverifikasi (tidak tercatat), r2–r6 BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r1–r6: tidak tercatat. (Nilai terminal — durasi per pin 5,2 detik + 2× durasi rekaman maks ~55,2 detik, accordion 0,2 detik, tombol 0,12 detik — hanya di section INSPEKSI TERMINAL; r1 bukan satu angka sehingga tidak diisi.)
- Teks penuh entri Lynxpay (terpotong di screenshot).
- Teks "Back to top" di footer (tidak terbaca).
- Isi baris Approach 02–06 saat terbuka (tidak pernah diklik).
- Tablet dan mobile: not verified.

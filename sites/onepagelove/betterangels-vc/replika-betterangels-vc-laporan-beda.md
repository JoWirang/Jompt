# Laporan Beda — Loom Works East (replika vs situs asli)

- **URL:** https://loomworkseast.example
- **JENIS SITUS:** Situs firma investasi / venture capital (dana "fund of friends", portofolio perusahaan + testimoni + newsletter + kontak)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Companies)
- **Sumber:** laporan inspeksi DPS batch 187 OnePageLove (laporan-inspeksi-batch-187-dps.md) — bagian No. 1131 — + replika-betterangels-vc-spesifikasi.md + terminal-inspeksi-batch-187.md (bagian 1131)
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman Companies)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video gunung asli (adegan pendaki fajar, pendaki senja, awan senja) | Area video berupa tiga bidang warna (fajar, senja, awan) yang berganti dalam loop 21,5 detik; bukan footage asli | Ganti bidang warna dengan video asli bila tersedia | Medium |
| 2 | Homepage | Hero | Loader counting "14" / "22" / "100" / "31" sebelum hero muncul | Loader TIDAK dibangun; homepage langsung tampil berisi | Tidak perlu diperbaiki — sesuai aturan drafting (loader tidak dibangun) | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, biru-hijau pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Companies | Carousel berisi 17 kartu perusahaan | Hanya 4 kartu yang namanya terlihat di homepage ("ALEMBIC", "AUNT FLOW", "BOOP", "CANDOR") | Observasi ulang nama kartu lain bila ada; sampai saat itu biarkan hanya kartu bernama | Low |
| 5 | Homepage | Mission | Foto-foto orang memakai sayap malaikat, salah satunya tanda sayap neon merah muda menyala | Placeholder deskriptif berlabel foto orang memakai sayap malaikat — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 6 | Homepage | Testimonial | Slider testimoni (hanya slide Claire Coder yang tertangkap) | Hanya slide Claire Coder yang ditampilkan, tanpa slider | Observasi ulang slide testimoni lain bila ada | Low |
| 7 | Halaman Companies | Grid | Layar transisi biru-hijau pucat polos dulu, lalu grid kartu | Layar transisi biru-hijau pucat ditampilkan sebentar, lalu grid muncul otomatis | Tidak perlu diperbaiki — sesuai keadaan asli | Low |
| 8 | Halaman Companies | Grid | Kartu perusahaan selain DATUM (isi kartu tidak terbaca di laporan) | Kartu hanya menampilkan nama perusahaan | Observasi ulang isi kartu bila ada; sampai saat itu biarkan nama saja | Low |
| 9 | Homepage | Header, newsletter, kontak | Tautan "Mission", "Our Companies", "Testimonials", "Newsletter", "CONTACT US", "Join Mailing List", "Join Syndicate", tombol "SEND" / "SIGN UP" menuju tujuan / aksi tertentu | Tautan dan tombol form tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik / tidak diisi) | Cek tujuan tautan di situs asli | Low |
| 10 | Homepage | Marquee | Strip marquee "ANGEL. SEED. SERIES A. AND FORWARD." (gerak tidak tertangkap 2 state) | Strip ditampilkan statis berulang | Tidak perlu diperbaiki — gerak tidak terverifikasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, headline dua state "A FUND OF FRIENDS" / "BEING Loom Works East", sub-line, "SCROLL & DISCOVER", marquee, pernyataan misi, teks pengantar companies, kartu "ALEMBIC" / "AUNT FLOW" / "BOOP" / "CANDOR", "VIEW ALL COMPANIES", testimoni Claire Coder, newsletter "INBOX ZERO." / "ALMOST.", kontak "LET'S" / "TALK", "© 2026 Loom Works East Ventures. All rights reserved.", serta teks halaman Companies termasuk kartu DATUM terbaca penuh.
- Video hero ber-loop 21,5 detik; headline berotasi dua state dengan tiap judul tampil 4 detik.
- Dot kursor hitam mengikuti mouse.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 2/12 Terverifikasi (r3 video 21,5 detik/loop; r4 headline swap 0,2 detik/huruf, stagger 0,06 detik, tampil 4 detik/judul); 10 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in durasi lain.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Mission", "Our Companies", "Testimonials", "Newsletter", "CONTACT US", "Join Mailing List", "Join Syndicate".
- Nama dan isi 13 kartu carousel perusahaan lainnya selain 4 yang terlihat.
- Slide testimoni selain Claire Coder.
- Durasi / easing baris §8A selain r3 dan r4 (tidak tercatat).
- Tablet dan mobile: not verified.

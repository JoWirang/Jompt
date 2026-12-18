# Laporan Beda — PixelDrift East (replika vs situs asli)

- **URL:** https://pixeldrifteast.example
- **JENIS SITUS:** Situs game mobile (PixelDrift East) — halaman arahan dua kartu kota
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua PixelDrift East: New York)
- **Sumber:** laporan inspeksi DPS batch 188 OnePageLove (laporan-inspeksi-batch-188-dps.md) — bagian No. 1139 — + replika-skatecitygame-com-spesifikasi.md + terminal-inspeksi-batch-188.md (bagian 1139)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman New York tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Kartu | Foto asli (pemandangan subway malam teal-oranye; langit cerah + skater di udara) | Placeholder gradasi warna berlabel "[FOTO]" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Kartu | Hover scale 1.02 / 300 ms (terukur di terminal, tidak teramati di screenshot) | Tidak ada efek hover di build (tidak ada perubahan terlihat di screenshot) | Tidak perlu diperbaiki — sesuai observasi; nilai terminal dicatat di prompt §INSPEKSI TERMINAL | Low |
| 3 | Homepage | Kaki halaman | Dua logo bundar putih (image-only, tanpa teks terbaca) | Dua lingkaran putih kosong tanpa teks | Tidak perlu diperbaiki — teks tidak terbaca di laporan, jangan dikarang | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Halaman New York | Video | Video YouTube (embed, tanpa autoplay) + poster gelap + tombol play; enam foto gameplay + kutipan pers | Tidak dibangun (halaman kedua didokumentasi saja di §7.4 spesifikasi; video tidak diputar) | Tidak perlu diperbaiki — sesuai tugas | Low |
| 6 | Homepage | Kartu | Kartu New York membuka halaman /newyork/ | Kartu tidak berfungsi di build (halaman kedua tidak dibangun) | Cek bila halaman kedua dibangun | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: "PixelDrift East NEW YORK" (di dalam gambar), "Your perfect ride. New York sized.", "PixelDrift East" (di dalam gambar), "Your perfect ride. Worldwide.", dan baris kredit "The Apple logo and Apple Arcade are trademarks of Apple Inc., registered in the U.S. and other countries. Apple Arcade is a service mark of Apple Inc."
- Homepage muat dalam satu viewport, tanpa scroll — build menampilkan kedua kartu + kaki halaman dalam satu layar.
- Dua logo bundar putih dibangun sebagai lingkaran putih kosong tanpa teks yang dikarang.
- Tidak ada banner cookie / privacy di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/5 Terverifikasi; 5 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Find it on", "Apple Arcade", "Get Notified", dan kartu "Worldwide".
- Isi enam foto gameplay halaman kedua (selain kutipan pers yang tertangkap di §7.4 spesifikasi).
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.

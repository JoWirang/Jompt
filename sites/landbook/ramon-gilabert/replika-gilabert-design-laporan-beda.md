# Laporan Beda — Maren Lind Works (replika vs situs asli)

- **URL:** https://marenlindworks.example
- **JENIS SITUS:** Portfolio (interaction designer — fotografia)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×, scroll / End diuji)
- **Status observasi:** PENUH (sebisanya teramati)
- **Sumber:** laporan inspeksi DPS batch 110 Landbook (laporan-inspeksi-batch-110-dps.md) — bagian No. 750 — + replika-gilabert-design-spesifikasi.md + terminal-inspeksi-batch-110-dps.md (bagian 750)
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman /fotografia sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | /fotografia | Foto | Dua foto asli (bola perak reflektif di antara semak hijau; ivy oranye musim gugur di pilar beton pucat) | Blok placeholder deskriptif — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu pucat, hitam, putih, abu-abu terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Load fade-in | Fade-in digerakkan JS (rAF) lewat filter exposure SVG dengan kurva critically damped spring | Fade-in CSS opacity biasa 1,5 detik/baris, stagger 220ms — durasi sama, kurva easing berbeda | Tiru kurva spring persis bila diperlukan | Low |
| 4 | Homepage | Hover | Hover = opacity .5 selama 200ms (dari CSS situs) — hitam 50% di atas latar kertas tampak abu-abu terang | Hover = perubahan warna hitam → abu-abu terang dengan transisi placeholder — efek visual sama, mekanisme berbeda | Tidak perlu diperbaiki — efek yang terlihat sama; durasi §8A r2 tetap BELUM | Low |
| 5 | Homepage | Tombol Contact | Tombol "Contact" (class `email`) — tujuannya tidak teramati | Tombol tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tombol "Contact" di situs asli | Low |
| 6 | Semua | Semua | Homepage dan /fotografia sebagai halaman terpisah (URL berbeda: / dan /fotografia/) | Satu file index.html; /fotografia sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: homepage "Maren Lind Works", "Interaction Designer", "Fotografia", "Contact"; /fotografia "Time is continuous and can't be revisited.", "Unless frozen by a picture. From travels and", "experiences, here's my attempt at freezing time.", "Maren Lind Works", "Naoshima, Japan" (caption di bawah kedua foto).
- Homepage: satu layar tetap, hampir seluruhnya kosong, empat baris teks di kiri atas; tidak ada scroll.
- Load fade-in: tiap baris 1,5 detik, stagger 220ms, baris "Contact" paling akhir muncul — fill terminal menggantikan stand-in lama 0,6 detik.
- Hover: "Fotografia" dan "Contact" berubah hitam → abu-abu terang saat di-hover, kembali hitam saat pointer menjauh; tanpa gerakan atau perubahan layout.
- Tidak ada banner cookie, modal, atau pop-up — tidak ada yang dibangun.
- Animasi §8A: r1 Terverifikasi (fill 1,5 detik/baris, stagger 220ms); r2 hover BELUM — durasinya tetap "tidak tercatat" di §8A.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi hover "Fotografia" / "Contact" sebagai animasi (nilai terminal 200ms tetap terminal-only).
- Tujuan tombol "Contact".
- Tablet dan mobile: not verified.

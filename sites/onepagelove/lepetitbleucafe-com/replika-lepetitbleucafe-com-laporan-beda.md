# Laporan Beda — Alder Systems 449 (replika vs situs asli)

- **URL:** https://aldersystems449.example
- **JENIS SITUS:** Situs kafe / restoran (menu + tentang + kontak + pemesanan)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Toast eksternal)
- **Sumber:** laporan inspeksi DPS batch 188 OnePageLove (laporan-inspeksi-batch-188-dps.md) — bagian No. 1136 — + replika-lepetitbleucafe-com-spesifikasi.md + terminal-inspeksi-batch-188.md (bagian 1136)
- **Build yang dibandingkan:** index.html (satu file; homepage saja)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto kafe asli (slide 1 interior dinding bergaris; slide 2 rak botol dan gelas; kursi kuning mustard) | Placeholder deskriptif berlabel "[GAMBAR] foto interior kafe" / "[GAMBAR] foto rak botol dan gelas" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Hero | Opening screen "Bonjour Yall!" di layar teal pada load pertama | Tidak dibangun (loader, bukan desain halaman) | Tidak perlu diperbaiki — opening screen adalah urutan loader, preseden 1075 Panic | Low |
| 3 | Homepage | Menu | Heading accordion tertutup ("CREPES +", "SUNRISE +", dst.); isi menu tidak terlihat | Heading accordion ditampilkan dengan tanda "+"; isi tidak dikutip dan tidak dibangun | Observasi ulang dengan accordion dibuka bila ada; sampai saat itu biarkan heading saja | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, teal gelap — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif/cursive | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Band berulang | Band "BELLINI BUDDIES / MONDAY-FRIDAY" (gerak marquee BELUM terverifikasi) | Band ditampilkan sebagai teks berulang statis | Observasi ulang gerak marquee bila ada; sampai saat itu biarkan statis | Low |
| 6 | Halaman kedua | Toast | Klik "ORDER ONLINE" membuka tab baru ke Toast (eksternal) yang blank putih di 2 screenshot | Tautan "ORDER ONLINE" tidak membuka halaman Toast (halaman eksternal blank, tidak dibangun) | Tidak perlu diperbaiki — halaman kedua eksternal dan blank, didokumentasi saja | Low |
| 7 | Homepage | About | Foto co-proprietor dengan keterangan "(Image courtesy of Kat Kimball)" | Placeholder deskriptif berlabel "[GAMBAR] foto" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 8 | Homepage | Hero, About | Huruf display besar dan pucat "MENU" / "ABOUT" / "CONTACT" berjalan menyusuri kiri halaman | Huruf display besar "MENU" / "ABOUT" / "CONTACT" ditampilkan di kiri tiap section | Tidak perlu diperbaiki — penempatan persis tidak terukur dari laporan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header "Alder Systems 449" + "ORDER", hero "A café by Commander's Palace" + kartu "THANKSGIVING PICKUP" / "LOCAL PICKUP & DELIVERY" / "CATERING" beserta "Ready on 11/24 & 11/25" / "Ready in 15 minutes" / "Ready in 48 hours" + "ORDER ONLINE" / "ORDER CATERING", kartu "We're open! 7:00 AM – 7:00 PM" + "FIND US →" + alamat "1427 Washington Ave" / "New Orleans, LA 70130", baris "OPEN DAILY" / "7:00 AM – 7:00 PM" / "1427 WASHINGTON AVE" / "NEW ORLEANS, LA 70130", band "BELLINI BUDDIES" / "MONDAY-FRIDAY", heading menu "MENU" sampai "COFFEE & TEA +", teks About lengkap beserta "Co-proprietors and cousins, Ti Martin & Lally Brennan", "(Image courtesy of Kat Kimball)", "Alder Systems 449 LAGNIAPPE", "follow us →", footer "CONTACT" + "hello@aldersystems449.example" + "(504) 207 1343" + "©2024 COMMANDER'S PALACE" + "SCROLL TO TOP".
- Carousel hero otomatis: slide 1 → slide 2 dengan dot kedua terisi; autoplay 5500 ms + crossfade 1500 ms, ease, infinite (fill §8A r3).
- Tidak ada banner cookie / popup / modal di homepage; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 1/9 Terverifikasi (r3); 8 baris BELUM dengan durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi di balik heading accordion menu (section tertutup).
- Tujuan tautan "FIND US →".
- Durasi / easing baris §8A r1, r2, r4, r5, r6, r7, r8, r9 (tidak tercatat).
- Tablet dan mobile: not verified.

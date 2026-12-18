# Laporan Beda — Broadsheet 71 (replika vs situs asli)

- **URL:** https://broadsheet71.example
- **JENIS SITUS:** Situs komedian / stand-up + tur + buku (satu halaman panjang)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + section "LUCKY LOSER" sebagai anchor satu halaman)
- **Sumber:** laporan inspeksi DPS batch 189 OnePageLove (laporan-inspeksi-batch-189-dps.md) — bagian No. 1142 — + replika-michaelkosta-com-spesifikasi.md + terminal-inspeksi-batch-189.md (bagian 1142)
- **Build yang dibandingkan:** index.html (satu file; satu halaman panjang dengan anchor section buku)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, biru terang, putih, krem pucat, ungu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif dan cursive untuk nama besar | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto warna besar di kanan hero | Placeholder deskriptif berlabel "[GAMBAR] foto" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Kiri-bawah | Strip cookie kecil dengan teks persetujuan | Strip TIDAK dibangun; teksnya hanya dicatat di spesifikasi §12 | Tidak perlu diperbaiki — sengaja tidak dibangun | Low |
| 4 | Homepage | Video | Thumbnail video "WATCH ME" (masih gambar) | Kotak thumbnail statis dengan judul klip; bukan pemutar video | Tidak perlu diperbaiki — video memang tidak diputar di observasi | Low |
| 5 | Homepage | Section buku | Kutipan Jon Stewart terpotong "[rem...]" di screenshot | Kutipan ditulis terpotong persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 6 | Semua | Header, footer | Tautan "ON TOUR", "WATCH ME", "SOCIAL MEDIA SUCKS", "BOOKINGS", "VIEW ALL", "BUY NOW", "LISTEN NOW", "GET TICKETS", "REQUEST A SHOW", "Watch on YouTube", "Watch Now", "Terms & Conditions", "Privacy Policy" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik); hanya "LUCKY LOSER" yang men-scroll ke section buku (anchor satu halaman) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Hero | Badge bundar berputar | TIDAK ADA di situs asli dan TIDAK dibangun — terminal membuktikan tidak ada badge bundar berputar (textPath 0, SVG melingkar 0, "badge" 0) | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: bar pengumuman, hero "Broadsheet 71" beserta navigasi, "LATE NIGHT HOST.* *EMMY AWARD WINNING LATE NIGHT HOST (CLEARS THROAT)", daftar tur lengkap "UPCOMING SHOWS" beserta tanggal, venue, kota, "GET TICKETS" / "SOLD OUT", section buku "LUCKY LOSER" beserta "Adventures in Tennis & Comedy", "BUY NOW", "LISTEN NOW", dan kutipan Jon Stewart yang terpotong, section video "WATCH ME." beserta judul klip, kutipan "Without my fans I am Nobody.", kartu-kartu komentar kebencian verbatim (tidak disensor), serta footer "©2026 Broadsheet 71 | POWERED BY UPNEX [AN UP HIGH COMPANY] | Terms & Conditions | Privacy Policy".
- Hover "LUCKY LOSER": underline muncul dengan transisi 300 ms (width 0→80% + naik 2px) — satu-satunya baris §8A yang Terverifikasi.
- "LUCKY LOSER" adalah anchor satu halaman — build menampilkan section buku di halaman yang sama.
- Tidak ada badge bundar berputar yang dibangun.
- Animasi §8A: 1/6 Terverifikasi (r2, 300 ms); 5 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in lain.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "ON TOUR", "WATCH ME", "SOCIAL MEDIA SUCKS", "BOOKINGS", "VIEW ALL", "BUY NOW", "LISTEN NOW", "GET TICKETS", "REQUEST A SHOW", "Watch on YouTube", "Watch Now", "Terms & Conditions", "Privacy Policy".
- Durasi / easing baris §8A selain r2 (tidak tercatat).
- Tablet dan mobile: not verified.

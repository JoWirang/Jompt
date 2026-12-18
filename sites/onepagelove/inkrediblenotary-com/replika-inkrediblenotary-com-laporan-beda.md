# Laporan Beda — Cinder Works 76 (replika vs situs asli)

- **URL:** https://cinderworks76.example
- **JENIS SITUS:** Situs jasa notaris (mobile & remote online Cinder Works 76, layanan tambahan, pricing, FAQ)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua cinderworks76.example eksternal, blank)
- **Sumber:** laporan inspeksi DPS batch 187 OnePageLove (laporan-inspeksi-batch-187-dps.md) — bagian No. 1132 — + replika-inkrediblenotary-com-spesifikasi.md + terminal-inspeksi-batch-187.md (bagian 1132)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman cinderworks76.example TIDAK dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem hangat, hitam, cokelat — bukan kode hex terukur); font memakai keluarga generik sans-serif dan cursive untuk logo script | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Bentuk starburst sangat pucat di kanan hero | Bidang starburst digambarkan sebagai bentuk bintang sederhana berwarna sangat pucat | Ganti dengan bentuk asli bila tersedia | Low |
| 3 | Homepage | Pricing, footer | Badge bundar "Cinder Works 76 SERVICES" (rotasi tidak tertangkap) | Badge bundar ditampilkan statis, tanpa rotasi | Tidak perlu diperbaiki — rotasi tidak terverifikasi | Low |
| 4 | Homepage | Pricing | Tab "MOBILE" / "REMOTE ONLINE" / "APOSTILLE" (tab lain tidak diklik) | Hanya tab "MOBILE" yang menampilkan isi plan "$60"; tab lain tidak menampilkan isi | Observasi ulang isi tab lain bila ada | Low |
| 5 | Homepage | FAQ | Pertanyaan FAQ (jawaban tidak teramati — tidak diklik) | FAQ hanya menampilkan pertanyaan dalam keadaan tertutup, tanpa jawaban | Observasi ulang jawaban FAQ bila ada | Low |
| 6 | Homepage | Header, penutup, footer | Tautan "Who are we?", "Add'l Services", "Pricing", "FAQs", "Schedule now", "Check availability", "Let's chat", "Terms & Conditions", "Contact Us" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik, kecuali "Schedule now" yang membuka cinderworks76.example eksternal) | Cek tujuan tautan di situs asli | Low |
| 7 | Halaman cinderworks76.example | Booking | Halaman booking cinderworks76.example eksternal tampil sebagai halaman putih kosong | Halaman cinderworks76.example TIDAK dibangun sama sekali | Tidak perlu diperbaiki — halaman eksternal + blank, dokumentasi saja | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero "MOBILE & REMOTE ONLINE" / "WE NOTARIZE STUFF", marquee layanan, "BEYOND THE STAMP", "DIGITAL Cinder Works 76 MAGIC", "100% SECURE", "FAST, CONVENIENT, AND PROFESSIONAL", "BONDED & INSURED", "ADDITIONAL SERVICES", tiga layanan beserta labelnya, "IN STONE" / "SEALING DEALS" / "YES OFFICIAL", "Check availability", pricing "BRUTALLY SIMPLE PRICING" + "$60" + "$8 for each additional certificate" + "$5 for each additional signer", 8 pertanyaan FAQ, penutup "NEED A DOCUMENT NOTARIZED?" dan "ARE YOU A REAL ESTATE PROFESSIONAL OR TITLE COMPANY?", footer "Copyright © 2024".
- Marquee layanan bergerak dengan loop 33 detik.
- Tab "MOBILE" terpilih; FAQ tertutup.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 1/8 Terverifikasi (r2 marquee 33 detik/loop); 7 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in durasi lain.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Who are we?", "Add'l Services", "Pricing", "FAQs", "Check availability", "Let's chat", "Terms & Conditions", "Contact Us".
- Isi tab pricing "REMOTE ONLINE" dan "APOSTILLE" serta jawaban FAQ.
- Rotasi badge bundar (tidak tertangkap dalam dua orientasi).
- Durasi / easing baris §8A selain r2 (tidak tercatat).
- Tablet dan mobile: not verified.

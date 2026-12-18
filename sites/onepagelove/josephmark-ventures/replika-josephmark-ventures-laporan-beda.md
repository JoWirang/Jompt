# Laporan Beda — Northbound 731 (replika vs situs asli)

- **URL:** https://northbound731.example
- **JENIS SITUS:** Situs venture lab / firma venture (daftar venture + About)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + section kedua About, anchor satu halaman)
- **Sumber:** laporan inspeksi DPS batch 189 OnePageLove (laporan-inspeksi-batch-189-dps.md) — bagian No. 1145 — + replika-josephmark-ventures-spesifikasi.md + terminal-inspeksi-batch-189.md (bagian 1145)
- **Build yang dibandingkan:** index.html (satu file; strip horizontal kartu venture + panel About)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Kartu venture | Foto berwarna asli setinggi penuh di tiap kartu | Placeholder deskriptif berlabel "[GAMBAR] foto" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Kartu venture | Penempatan persis teks deskripsi di dalam kartu tidak dirinci di laporan | Wordmark di atas blok foto, deskripsi di bawahnya | Cek penempatan deskripsi di situs asli bila ada | Low |
| 3 | Homepage | Navigasi | "Investor Login" menuju halaman/form login tertentu | Tautan mati di build — TIDAK dibangun sebagai login (sesuai instruksi: jangan diklik/dibangun sebagai login) | Tidak perlu diperbaiki — login tidak dibangun sengaja | Low |
| 4 | Homepage | Navigasi | Tautan "Contact" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 5 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, magenta — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Kartu venture | Teks "Hash Finance" terpotong di "thos" di tepi screenshot | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 7 | About | Kotak email | Kotak email terlihat; tidak ada yang diketik ke dalamnya | Kotak email disediakan tanpa aksi kirim | Tidak perlu diperbaiki — sesuai observasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: panel kiri "JM—VL" "Creating companies of tomorrow." + paragraf intro + "About" "Contact" "Investor Login", ketiga belas kartu venture beserta deskripsinya ("OUR KIN", "HVNTR", "FS.", "clipchamp", "# Hash" + "VIEW", "Hash Finance", "atlas™", "Airsickness", "pin", "Undrtone", "Vest", "CYTK", ".W" + "VIEW"), serta panel About "This is not an experiment." + paragraf manifesto + "Interested?" + "hello@northbound731.example." + "Stay in the know" + "Email".
- Situs horizontal: strip kartu venture flex-row nowrap setinggi viewport penuh dengan scroll horizontal native; klik "About" menggeser strip ke panel akhir (anchor satu halaman).
- Hover "Investor Login" berubah magenta/pink dan bergaris bawah (300 ms, warna saja).
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/5 Terverifikasi; 5 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Contact".
- Tujuan "Investor Login" (tidak diklik; tidak dibangun sebagai login).
- Penempatan persis teks deskripsi di dalam kartu venture.
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.

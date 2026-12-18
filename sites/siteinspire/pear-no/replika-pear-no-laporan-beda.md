# Laporan Beda — Axis Collective Two (replika vs situs asli)

- **URL:** https://axiscollectivetwo.example
- **JENIS SITUS:** Situs agensi / studio perangkat lunak (hero + menu chapter)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2× + scroll + hover 2× + menu + reload final)
- **Status observasi:** PARTIAL — hanya hero + menu overlay yang tertangkap; seksi bawah homepage TIDAK PERNAH tertangkap
- **Sumber:** laporan inspeksi DPS batch 185 SiteInspire (laporan-inspeksi-batch-185-dps.md) — bagian No. 1122 — + replika-pear-no-spesifikasi.md + terminal-inspeksi-batch-185.md (bagian 1122)
- **Build yang dibandingkan:** index.html (satu file; hero + menu overlay)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Latar lukisan klasik biru asli (perempuan berbaju putih di atas kolom memegang buah pir kecil, kerumunan di bawah, busur konsentris bertitik) | Panel biru dengan busur konsentris bertitik dan siluet deskriptif — lukisan asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 2 | Homepage | Hero | Streak glitch pelangi berpindah tempat di busur (tengah-kiri, lalu lebih rendah di bawah "appear.", dan membesar) | Segmen terang pelangi berputar di sepanjang busur dengan durasi per busur 7,5+n×2,6 detik dan delay −(n×3,1) detik (fill §8A r1) | Sudah sama — gerak otonom direplika dari nilai terukur | Low |
| 3 | Homepage | Hero | Latar awal hitam, lalu lukisan biru blur lalu tajam saat load | Hero langsung menampilkan panel biru; keadaan hitam/blur awal tidak direplika sebagai keadaan load | Tidak perlu diperbaiki — keadaan load sesaat, bukan desain situs | Low |
| 4 | Homepage | Seksi bawah | Seksi bawah homepage ada di situs asli, tetapi TIDAK PERNAH tertangkap di screenshot | Seksi bawah tidak dibangun sama sekali | Observasi ulang seksi bawah bila ada; sampai saat itu biarkan tidak dibangun | High |
| 5 | Homepage | Menu overlay | Isi chapter CH. 1–CH. 4 ada di situs asli, tetapi TIDAK tertangkap di screenshot | Menu overlay hanya menampilkan daftar chapter; isi chapter tidak dibangun | Observasi ulang isi chapter bila ada; sampai saat itu biarkan tidak dikarang | High |
| 6 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, biru kuat, putih, merah, hijau, emas — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Header, hero | Tautan "REQUEST PARTNERSHIP" dan chapter CH. 2–CH. 4 menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak berhasil dibuka) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: "APPLY", "Axis Collective Two makes you appear.", "Not an agency on the clock," / "a partner in the upside.", "REQUEST PARTNERSHIP →", "AT YOUR SERVICE", "We build custom software, rank it where customers search, and take our pay as a share of the revenue it earns. No retainers, no hours: if you don't grow, we don't get paid.", dan menu "CH. 1" "The Model" / "CH. 2" "The Work" / "CH. 3" "The Terms" / "CH. 4" "Questions".
- Menu overlay muncul saat tombol menu diklik; hero di belakangnya blur.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 1/6 Terverifikasi (r1 streak glitch busur — fill dari terminal TERPETAKAN: durasi per busur 7,5+n×2,6 detik, delay −(n×3,1) detik, stroke menyala terang di 70% siklus, default 9 detik); 5 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi seksi bawah homepage.
- Isi chapter CH. 1–CH. 4.
- Tujuan tautan "REQUEST PARTNERSHIP" dan chapter CH. 2–CH. 4.
- Durasi / easing semua baris BELUM (tidak tercatat).
- Tablet dan mobile: not verified.

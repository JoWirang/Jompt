# Laporan Beda — Freja Lind West (replika vs situs asli)

- **URL:** https://frejalindwest.example
- **JENIS SITUS:** Situs studio arsitektur — slideshow proyek full-screen + halaman practice
- **Tanggal observasi:** 28 Nov 2026, ~02:28–02:36 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 57 (laporan-inspeksi-batch-57-dps.md) — bagian Site 5 (No. 485) — + the specification file + terminal-inspeksi-batch-57.md
- **Build yang dibandingkan:** index.html (satu file; homepage slideshow + view Practice sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu pucat, putih, abu-abu, hitam — bukan kode hex terukur); font memakai keluarga generik serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Slideshow | Foto asli gedung batu pucat di antara pepohonan ("Coral Point Museum of Art") dan interior bar berpanel kayu hangat ("Clementine Bar") | Kotak placeholder berlabel "[photo — pale stone building among trees]" dan "[photo — warm wood-panelled bar interior]" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Slideshow | Slide berganti saat scroll; durasi transisi tidak tercatat (autoPlay 3000ms adalah interval otomatis, bukan durasi) | Slide berganti saat scroll dan via panah, dengan transisi placeholder 0.5s | Ukur durasi transisi asli bila memungkinkan; sampai saat itu biarkan placeholder | Low |
| 4 | Homepage | Header kontak | Load pertama: header tampil penuh. Load kedua: header terlipat, hanya nav bar terlihat | Header dibangun dalam keadaan load pertama (tampil penuh); tidak ada auto-hide | Tidak perlu diperbaiki — gerakan hide/show BELUM TERAMATI, jadi tidak dibangun | Low |
| 5 | Homepage | Slideshow | Judul proyek lain ada di halaman tetapi tidak terlihat di screenshot | Hanya 2 slide yang teramati yang dibangun | Observasi slideshow sampai semua judul terlihat bila memungkinkan, lalu tambah slide | Low |
| 6 | Homepage | Header kontak | Header hide/show (timer autohide 2500ms di terminal) | Tidak dibangun (gerakkan BELUM TERAMATI) | Uji gerakan hide/show di situs asli bila memungkinkan, lalu terapkan | Low |
| 7 | Homepage | Gambar | Gambar load progresif (lazyload, ambang 66.6% viewport) | Gambar tampil langsung sebagai placeholder (loading tidak dibangun) | Tidak perlu diperbaiki — loading bukan animasi §8A | Low |
| 8 | Practice | Gambar kanan | Gambar di kanan masih loading berupa strip tipis saat screenshot diambil | Tidak dibangun (bukan konten teramati) | Observasi halaman Practice setelah gambar selesai loading bila memungkinkan | Low |
| 9 | Practice | Bawah fold | Section "Invitation" dan "Stewardship" di bawah fold | Tidak dibangun (tidak teramati) | Observasi halaman Practice sampai bawah bila memungkinkan, lalu bangun | Low |
| 10 | Semua | Semua | Durasi / easing animasi persis | Transisi slide memakai durasi placeholder 0.5s; tidak ada durasi terukur lain yang dipakai | Ukur durasi transisi slide bila memungkinkan; sampai saat itu biarkan placeholder | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header kontak: "hello@frejalindwest.example", "@frejalindwest", "Freja Lind West Architecture / Spaces, Buildings", "Freja Lind West Info Works / Information, Interactive", "Freja Lind West Form Works / Objects, Furniture", "1500 Harbor Lane / Westmere, OR 97000 / 555.010.1737", "400 Larch Street / Eastbrook, NY 10000 / 555.010.9476".
- Bar navigasi: "Freja Lind West", "Work", "Practice", "People", "News", "Search".
- Slideshow: slide 1 "Coral Point Museum of Art", slide 2 "Clementine Bar", panah kiri/kanan di tepi layar; scroll memajukan slideshow (bukan daftar vertikal).
- Hover judul slide "Clementine Bar": judul bergaris bawah; hover "Practice": tidak ada perubahan yang terlihat.
- Footer: "All work copyright Freja Lind West / 1994–2026 / except when noted".
- Halaman Practice: paragraf pembuka lengkap, heading "Beauty", dua paragraf termasuk paragraf kedua yang terpotong ("Beauty is embedded in elegant materiality and careful detailing. Beauty comes alive in the activities a building holds, and").
- Animasi §8A: 1 Terverifikasi, 2 BELUM TERAMATI — build mengimplementasikan slideshow maju saat scroll dan tidak menganimasikan header hide/show maupun load gambar progresif.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul proyek lain di slideshow.
- Gerakan hide/show header kontak (hanya dua keadaan load yang tercatat, dua arah).
- Gambar halaman Practice di kanan (masih loading saat observasi).
- Section "Invitation" dan "Stewardship" di halaman Practice.
- Perilaku klik "Search".
- Durasi transisi slide saat scroll.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (observasi browser; nilai terukur terminal ada di prompt.md).

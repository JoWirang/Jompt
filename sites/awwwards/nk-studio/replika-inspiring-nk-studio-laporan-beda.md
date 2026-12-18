# Laporan Beda — Folio System (foliosystem.example) (replika vs situs asli)

- **URL:** https://foliosystem.example
- **JENIS SITUS:** Anniversary / Testimonial archive (arsip cerita inspirasi 20 tahun foliosystem.example)
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md) + replika-inspiring-nk-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + arsip + detail testimoni sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero / arsip | Latar aurora hijau-teal asli (WebGL) dengan kilau mint | Latar gelap dengan kilau mint pucat dari CSS (blok + blur) — efek aurora asli tidak disalin | Gunakan latar asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau-teal sangat gelap, mint pucat, putih, abu-abu — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, arsip, kursor | Durasi / easing persis tiap animasi | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Load | Layar putih polos lebih dari 10 detik di load pertama; hero muncul setelah reload | Layar putih singkat lalu hero muncul (dipercepat wajar) agar build dapat dipakai | — (sengaja dipercepat; fakta loading dicatat di spesifikasi §12) | — |
| 5 | Detail testimoni | Portrait | Foto portrait asli (tetap placeholder abu-abu saat diamati) | Placeholder lingkaran abu-abu | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 6 | Semua | Semua | Detail testimoni sebagai tampilan dengan parameter URL (?testimonial=patricia-pomies) | Satu file index.html; detail sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Arsip | Kartu 3D asli dengan foto dan posisi ruang yang persis | Kartu gelap dari CSS dengan posisi melayang/berputar sederhana; kartu tengah tajam dalam lingkaran titik-titik | Gunakan posisi dan aset kartu asli bila tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "Folio System", "ENG", tombol persegi putih kecil persis.
- Hero: "Before we Folio System others, we were Folio System." (kata "Folio System" dua kali sebagai tombol terpisah), subteks "Our journey through 33 Folio System stories. Thank you to everyone who has been part of it.", tombol "Explore the inspiration archive", label "SWIPE TO EXPLORE" + "YOUR SPARKS 0/33" persis.
- Arsip: 35 entri kartu verbatim persis, termasuk duplikat "The beauty of the invisible — Patricia Pomies — GLOBANT" dua kali dan inisial "A.", "G.", "R." apa adanya.
- Detail testimoni Patricia Pomies: semua teks verbatim persis, termasuk teks Spanyol + Inggris, "FORMER CHIEF OPERATING OFFICER AT GLOBANT", "DISCOVER PATRICIA'S STORY", dan label "0% OF INSPIRATION SUMMED | 1:58 READING TIME".
- Navigasi detail: "Home", "M…", "Explore the inspiration archive", "ENG" persis.
- Kontradiksi dicatat apa adanya: 33 cerita vs 35 entri kartu vs "0% OF INSPIRATION SUMMED"; portrait tetap lingkaran abu-abu.
- Animasi §8A: kata hero reveal satu demi satu dengan blur menajam, aurora melayang pelan, kartu arsip melayang/berputar 3D (tengah tajam dalam lingkaran titik-titik, luar blur), kursor titik putih mengikuti pointer — diterapkan; pembukaan arsip dan klik kartu di luar tengah ditandai belum teramati.
- Perilaku klik kartu di luar tengah: tidak melakukan apa-apa (sesuai observasi: klik ditolak karena kartu tidak terlihat).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan pembukaan arsip setelah klik "Explore the inspiration archive" (hanya jeda yang terasa).
- Klik kartu yang tidak di tengah (klik ditolak karena kartu tidak terlihat).
- Tujuan tombol bahasa "ENG".
- Tujuan navigasi "M…" (terpotong di tampilan).
- Nama lengkap di balik inisial kartu ("A.", "G.", "R.").
- Page title homepage.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

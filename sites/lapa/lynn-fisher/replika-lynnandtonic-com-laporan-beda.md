# Laporan Beda — Iris Lindholm Studio (replika vs situs asli)

- **URL:** https://irislindholmstudio.example
- **JENIS SITUS:** Personal site / portofolio desainer web (satu layar + halaman Work)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:36 +03
- **Sumber:** laporan inspeksi batch-49-dps (laporan-inspeksi-batch-49-dps.md) + terminal-inspeksi-batch-49.md + replika-lynnandtonic-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Work sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Kanan bawah | "Currently looking for [terpotong]" — baris terpotong di tepi kanan screenshot, kelanjutannya tidak terbaca | Hanya kata-kata yang terlihat: "Currently looking for" — tanpa dilengkapi, tanpa penanda | Baca kelanjutan baris di situs asli dan lengkapi | Medium |
| 2 | Work | Gambar proyek | Gambar proyek tidak ter-render di screenshot (persegi panjang krem kosong berbingkai hitam tipis, gambar masih loading/pending) | Persegi panjang kosong berbingkai seperti yang terlihat di screenshot | Tunggu gambar termuat di situs asli dan ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Ikon matahari | Ikon matahari (kontrol mode light/dark) — tidak diklik saat observasi | Ikon matahari statis, tidak berfungsi | Klik ikon di situs asli, amati perilakunya, lalu aktifkan | Medium |
| 4 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem / hitam — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Semua | Semua | Homepage + Work sebagai halaman terpisah (URL berbeda) | Satu file index.html; Work sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Tautan | Tujuan tautan "ABOUT", "THOUGHTS", "ARCHIVE", "RSS", "GIFS", "Email", "Blog", "Shop", dan tautan sosial | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Work | Navigasi bawah | Navigasi bawah halaman Work | Tautan navigasi bawah tidak berfungsi kecuali "WORK" (kembali ke view Work) dan "ABOUT" (tujuan BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Iris Lindholm Studio", "Designer for the Web", "I build websites where we can have nice things.", "CONTENTS", "I ABOUT" / "II WORK" / "III THOUGHTS" / "IV ARCHIVE" / "V RSS" / "VI GIFS", "Email" / "Blog" / "Shop", "v. XIX".
- "WORK" tebal, item contents lain reguler.
- Halaman Work: penanda "II", heading "Work", 16 proyek dengan nama + domain persis, navigasi bawah persis.
- Homepage satu layar tanpa footer dan tanpa section lanjutan — sesuai observasi.
- Animasi §8A: 0/4 — tidak ada animasi yang dibangun, sesuai observasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kelanjutan baris "Currently looking for".
- Perilaku ikon matahari (mode light/dark).
- Tujuan tautan "ABOUT", "THOUGHTS", "ARCHIVE", "RSS", "GIFS", "Email", "Blog", "Shop", dan tautan sosial.
- Gambar proyek halaman Work (hanya terlihat sebagai persegi panjang kosong saat observasi — loading, bukan klaim tidak ada).
- Durasi / easing (tidak ada animasi di CSS; durasi generik hanya di INSPEKSI TERMINAL).
- Tablet dan mobile: not verified.

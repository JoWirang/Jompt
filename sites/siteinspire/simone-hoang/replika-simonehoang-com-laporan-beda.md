# Laporan Beda — Sable & Co Prime (replika vs situs asli)

- **URL:** https://sablecoprime.example
- **JENIS SITUS:** Portfolio seniman
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-14-siteinspire (laporan-inspeksi-batch-14.md) + replika-simonehoang-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Mosai | 17 fragmen foto pixelated / abstrak asli (foto tidak dikenali sebagai gambar jelas di screenshot — tampil sebagai blok warna kasar besar) | 17 ubin blok warna datar deskriptif dengan label "Foto placeholder" — foto asli tidak disalin | Ganti ubin dengan fragmen foto asli bila tersedia | Medium |
| 2 | Homepage | Mosai | Ukuran dan posisi tiap blok warna / fragmen foto persis seperti di halaman asli | Grid 6 kolom dengan ubin berukuran seragam (beberapa tall/wide) — susunan persis tiap blok tidak tercatat di observasi | Ukur susunan grid mosai dari situs asli bila memungkinkan | Medium |
| 3 | Homepage | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Teks pameran | Teks kecil serif hitam di kiri atas DI ATAS mosai (tanpa latar) | Teks pameran diberi latar putih kecil agar terbaca di atas ubin warna (penyesuaian keterbacaan di build) | Samakan penempatan teks tanpa latar bila ubin foto asli dipakai | Low |
| 5 | Semua | Semua | Homepage + halaman About sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Mosai | Pola mosai berubah saat scroll (blok / foto berbeda masuk ke pandangan) dengan perilaku scroll asli | Grid mosai statis dalam satu halaman yang bisa di-scroll (perubahan pola antar posisi scroll tidak dianimasikan) | Amati perilaku scroll mosai dari situs asli dan samakan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Nama "Sable & Co Prime" terpusat di paling atas (serif hitam kecil).
- Teks 4 pameran di kiri atas: "04 Nov 2025 / PAN Podium Talks // Consider Collecting - VBCN | / Art within the University Environment" / "27 Sep → 01 Mar 2026 / Missen als een ronde vorm // De kunst van het doorleven, Stedelijk Museum Schiedam" / "12 Sep → 09 Nov 2025 / SEXYLAND World // No Limits! Art Castle, Webshop" / "22 May → 25 Jul 2025 / 1985-2025, Galerie Fons Welters".
- Nav proyek 13 item: "Tissardmine / Movie Star / Scenario's / Luminaries / Obscure I / Obscure II / De Nacht als Doka / Hoàng Thị Như Hảo / Nude / Sense of Colour / Ký ức//Memento / Anachronism / About".
- Mosai full-bleed: 17 link gambar (17 ubin) + daftar nav proyek; tidak ada hero konvensional, tidak ada footer.
- Halaman About: "About ~ Sable & Co Prime", latar putih teks serif hitam, layout dua kolom, strip warna vertikal tipis di tepi kiri; intro "Sable & Co Prime is a Vietnamese artist working worldwide from Amsterdam (NL)" + "hello@sablecoprime.example" + "+31 (0) 653335887"; Residencies 3 entri; Education 3 entri; Selected Exhibitions and Art Fairs 20 entri; Collections 7 entri; Funds 8 entri; Reviews and Mentions 19 entri; Publications and Editions 6 entri; Artist Talks 4 entri; "Generously supported by" + "Web design / Chino Chano" + "Sable & Co Prime" + "Return to homepage" + nav proyek yang sama.
- Tidak ada tombol, form, search, cart, atau sign-in; tidak ada harga; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Apakah pixelasi / blok warna kasar di homepage adalah niat desain atau artefak render screenshot (dicatat apa adanya seperti di screenshot).
- Isi 12 halaman proyek di nav (tidak dibuka).
- Efek hover ubin mosai dan transisi antar halaman (tidak teramati).
- Isi di bawah "Generously supported by" (logo pendukung) — tidak tercatat di laporan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

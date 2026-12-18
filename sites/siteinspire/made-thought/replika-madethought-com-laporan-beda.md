# Laporan Beda — Forma Lab 86 (replika vs situs asli)

- **URL:** https://formalab86.example
- **JENIS SITUS:** Company profile / agensi branding (Global Creative Office)
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-11-siteinspire (laporan-inspeksi-batch-11.md) + replika-formalab86-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Seksi snap full-screen | Delapan gambar sektor full-screen | Panel placeholder full-screen dengan label sektor sebagai teks ("BEAUTY", "TASTE", "INNOVATION", "HOSIPITALITY" [sic], "MT_ANNA&BENEDIKT", "PLACE", "DESIGN", "CULTURE") — gambar TIDAK terlihat di live view, jadi tidak digambarkan seolah terlihat | Amati gambar sektor di live browser dan ganti placeholder dengan deskripsi / gambar yang teramati | High |
| 2 | About | Showreel | Area showreel dengan poster video | Kotak abu-abu muda polos dengan tombol pill "Jump to" dan chevron bawah — persis seperti saat capture (gambar tidak termuat) | Cek poster showreel di situs asli bila termuat | Medium |
| 3 | Homepage, About | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage, About | Hero, snap, showreel | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Header | Menu di balik "Navigation toggle" dan pencarian di balik "Search toggle" | Tombol terlihat; isi di baliknya tidak ada (TIDAK dibuka — BELUM TERAMATI) | Buka menu dan pencarian di situs asli dan tambahkan | Medium |
| 6 | Homepage | Dialog cookie | Dialog cookie muncul di load pertama (teks + tombol "Accept all", "Reject all", "Preferences") | Dialog TIDAK ditampilkan (sudah ditolak saat observasi — elemen sekali muncul) | Tidak perlu — sesuai keputusan observasi | Low |
| 7 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 8 | About | Rich text, Careers | Paragraf kedua rich text dan teks Careers yang lengkap | Hanya awal kalimat yang terbaca yang ditampilkan; ujung yang terpotong di ekstraksi tidak dilengkapi (BELUM TERAMATI) | Baca ujung teks di situs asli dan tambahkan | Medium |
| 9 | Homepage | Footer | Jam live di footer | Jam ditulis statis "00:00:00" sesuai capture (apakah berdetak BELUM TERAMATI) | Cek apakah jam berdetak di situs asli | Low |
| 10 | Homepage | CTA, footer | Tujuan tautan "Our Philosophy" (kecuali About), "People", dan tautan footer | Tautan "Our Philosophy" membuka view About; tautan lain tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Hero: halaman putih polos; "A Global Creative Office" serif kecil terpusat; wordmark "Forma Lab 86" / "Forma Lab 86" serif besar hitam dua baris; ikon pencarian kiri atas; ikon hamburger kanan atas.
- Call-to-action: "A Global Creative Office", "Have an idea? Let's talk about it.", "Our Philosophy", "We are looking for brilliant people to join us. Explore the People section to find out more about working at Forma Lab 86.", "People".
- Footer: "A Global Creative Office", alamat "1 Orchard Ln." / "LONDON" dan "18 Linden St." / "NEW YORK", jam "00:00:00", "Proudly part of" + "Northwind Group Website", tautan "Ask a Question", "Share a Brief", "The New Standard", "Newsletter", toggle "Social" ("Instagram", "LinkedIn"), "Legal" ("Privacy & Data", "Cookies", "Responsible Disclosure"), "Policies" ("Client Privacy", "Supplier Privacy", "Recruitment Privacy").
- Halaman About: heading besar serif verbatim; paragraf rich text pertama verbatim; Sectors (8 heading + tautan "View …"); Services (4 heading + 26 layanan); Clients (34 nama urutan persis); Awards (4 baris); Locations (2 alamat + jam); Careers (awal teks + "See People"); navigasi Work (9 tautan).
- Label "HOSIPITALITY" [sic] disalin persis dengan huruf "I" ekstra.
- Tautan "Our Philosophy" mengarah ke alamat live https://formalab86.example (bukan domain staging).
- Animasi §8A: fade/slide wordmark hero saat load — diterapkan; snap images, transisi snap, showreel, jam footer — tidak ditebak.
- Tidak ada harga di situs mana pun — tidak dibuatkan; tidak ada baris tahun copyright — tidak dibuatkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gambar sektor snap full-screen (isi, warna, komposisi) — hanya label dari page data.
- Isi di balik "Search toggle" dan "Navigation toggle".
- Gambar / video showreel About.
- Ujung paragraf kedua rich text About, ujung teks Careers, ujung teks dialog cookie, dan body copy beberapa seksi About.
- Apakah jam footer "00:00:00" berdetak.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

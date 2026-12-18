# Laporan Beda — Lumen Craft 229 (replika vs situs asli)

- **URL:** https://lumencraft229.example
- **JENIS SITUS:** Institut / program pendidikan seni dan ekologi
- **Tanggal observasi:** 29 Nov 2026 ~13:58 Makkah
- **Sumber:** laporan inspeksi batch-132-dps-siteinspire (laporan-inspeksi-batch-132-dps.md) + replika-instituteforpostnaturalstudies-org-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman Lumen Craft 229 GARDENING)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (oranye kuat, merah, merah muda pucat, cokelat, abu-abu, hijau, hitam, putih — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Hero oranye polos di load 1–2, foto aerial dataran garam baru muncul setelah reload + beberapa menit | Blok placeholder berlabel "[GAMBAR] Foto aerial dataran garam — foto baru muncul setelah delay panjang dan reload" di atas bidang oranye | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Grid kartu | Foto kartu muncul lambat; blok warna polos (oranye, merah, cokelat, abu-abu, hijau) pada screenshot awal | Setiap kartu memakai blok placeholder berlabel untuk fotonya | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Header / strip audio | Strip audio playlist berputar per load: track berbeda tiap load ("PANGEA EROTICA … 00:00 / 44:49", "REST AS RETURN … 00:00 / 65:53") | Strip dibangun dengan satu track teramati ("PANGEA EROTICA …" / "00:00 / 44:49") sebagai teks statis, tanpa elemen audio | Tidak ada — satu track teramati; track kedua dicatat di spesifikasi §7/§11, bukan diputar | — |
| 5 | Homepage | Navigasi kartu | Klik kartu membuat homepage putih polos di bawah header; navigasi selesai hanya setelah reload | Klik kartu "Lumen Craft 229 GARDENING" langsung membuka view atas halaman Gardening | Tidak ada — halaman putih perantara adalah anomali navigasi, bukan perilaku yang direplika | — |
| 6 | Semua | Semua | Homepage + halaman Gardening terpisah; tebakan alamat pendek = halaman 404 | Satu file index.html; Gardening sebagai view internal; halaman 404 tidak dibangun | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Halaman kedua | Tampilan | Setelah reload akhir halaman tampil sangat pucat, washed-out (r3 BELUM) | View Gardening dibangun dengan teks terbaca normal (tidak washed-out) | Tidak ada — keadaan pucat adalah momen tangkapan, bukan tampilan tetap halaman | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk header "Lumen Craft 229", kedua track strip audio, seluruh judul dan label kartu ("Lumen Craft 229 INDEPENDENT PROGRAM 2027", "Lumen Craft 229 GARDENING", "SOUND ECOLOGIES VOL. II", "QUEER ECOLOGIES: THE UNNATURAL", "PEYŌNI", "MADRID, 2024", dan lain-lain), footer ("CTHULHU BOOKS ↗", "INSTAGRAM ↗", "© 2026 IPS. All rights reserved."), serta isi atas halaman Gardening ("Tuesdays, from November 3 to 24, 2026", "6:00 – 8:00 PM (CET)", "€ 250", "20% for students & IPS alumni", "REGISTRATIONS CLOSED", pertanyaan pembuka tentang vegetal life).
- Header dan strip audio sticky di replika; §8A r1–r3 BELUM, durasi "tidak tercatat", sesuai keputusan parent (0/3).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi halaman Gardening di bawah bagian atas (halaman tidak di-scroll).
- Isi halaman program lain (kartu selain Lumen Craft 229 GARDENING tidak diklik).
- Durasi §8A r1–r3: tidak tercatat.
- Tablet dan mobile: not verified.
- Nilai terminal (fade-in lazy 300 ms, fade halaman 300 ms, marquee panjang teks × 0,25 detik, loader 600 ms + 600 ms, scroll hero 450 ms) hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.

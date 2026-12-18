# Laporan Beda — Elena Vance 73 (replika vs situs asli)

- **URL:** https://elenavance73.example
- **JENIS SITUS:** Studio desain / creative direction (portofolio proyek)
- **Tanggal observasi:** 29 Nov 2026 ~13:58 Makkah
- **Sumber:** laporan inspeksi batch-132-dps-siteinspire (laporan-inspeksi-batch-132-dps.md) + replika-officebenganz-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman INFO)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu terang, biru pucat, hijau limau — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto hero asli (lemari kuning, troli krom, cangkir biru menumpahkan kopi); load 1 placeholder abu-abu, load 2 foto dimuat | Setiap slide memakai blok placeholder berlabel "[GAMBAR] …" (foto hero load 1 = placeholder abu-abu) | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Slideshow hero | Loop 12 slide featured (data SSR terminal); 4 slide teramati di screenshot | Slideshow JS asli interval 2 detik dengan 4 slide teramati (Bergdorf Goodman, PIN–UP HOME x De Sede, Anna Uddenberg, Homer); crossfade gambar 0,7 detik, caption 0,5 detik | Tambah 8 slide featured lain bila caption-nya teramati | Low |
| 4 | Homepage | Grid proyek | Foto proyek asli | Semua kartu memakai blok placeholder berlabel untuk fotonya | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | Homepage | Header | "WORK" / "INFO" hanya di header compact sticky setelah scroll | Header atas dibangun apa adanya (tanpa WORK/INFO); bar compact sticky muncul setelah scroll dan berisi WORK/INFO | Tidak ada — sesuai observasi | — |
| 6 | Homepage | Tag filter | Hover: pil abu-abu terang menjadi biru terang (r3 BELUM, instant swap) | Hover state instan tanpa gerak: pil menjadi biru terang | Tidak ada — hover state instan sesuai observasi | — |
| 7 | Halaman kedua | INFO | Foto interior kantor yang terang; daftar tim terpotong di bawah ("Tove Agelii" terakhir terlihat) | Foto interior memakai blok placeholder berlabel; daftar tim berakhir di "Tove Agelii" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 8 | Semua | Semua | Homepage + halaman INFO terpisah | Satu file index.html; INFO sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Images and Objects", seluruh tag filter, seluruh grid proyek (Homer "When A Dog Comes To Stay", Cooper Hewitt "Making Home — Smithsonian Design Triennial", FKA Twigs "Eusexua", Prada "Resort 2020", Travis Scott "UTOPIA", "Worldbuilding: Gaming and Art", "Collecting Fashion", "Ladybug Logomark", dan lain-lain), footer ("Inquiries: hello@elenavance73.example", "Elena Vance 73 Ben Ganz", "Soho, New York", "instagram.com/@elenavance73"), serta isi atas halaman INFO (pernyataan besar bergantian hijau limau dan hitam, "Smithsonian Design Triennial", "at Cooper Hewitt,", daftar tim sampai "Tove Agelii").
- Animasi §8A r1 (slideshow hero) dibangun sebagai slideshow JS asli: interval 2 detik, crossfade gambar 0,7 detik, caption 0,5 detik — fill terminal TERPETAKAN; r2–r3 BELUM, durasi "tidak tercatat", sesuai keputusan parent (1/3).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi halaman INFO di bawah bagian atas (daftar tim setelah "Tove Agelii" dan seterusnya).
- Halaman proyek individual (kartu grid tidak diklik satu per satu).
- Durasi §8A r2–r3: tidak tercatat. (r1: interval 2 detik, crossfade 0,7 detik, caption 0,5 detik.)
- Tablet dan mobile: not verified.
- Nilai terminal lain (sticky header 0,5 detik; hover tag 0,15 detik; rotasi prism nav 1 detik; fade grid 0,5 detik; overlay grid 1 detik; slideshow INFO 3 detik) hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.

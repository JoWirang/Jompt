# Laporan Beda — RelayFlow 14 (replika vs situs asli)

- **URL:** https://relayflow14.example
- **JENIS SITUS:** Studio desain furnitur / objek
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-14-siteinspire (laporan-inspeksi-batch-14.md) + replika-cckw-us-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Info sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Info | Foto studio | Foto studio asli (chandelier kuningan, kursi kayu, dll. di latar abu-abu pucat) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Baris proyek | Baris / grid horizontal foto persegi besar (scroll vertikal tidak menggerakkan halaman) | Baris horizontal yang bisa di-scroll ke samping (overflow-x) — perilaku geser horizontal asli tidak teramati | Amati perilaku geser baris dari situs asli dan samakan | Low |
| 3 | Homepage | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Semua | Semua | Homepage + halaman Info sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman Info sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 5 | Homepage | Bottom bar | Link filter "Furniture / Lighting / Index / Shop" dengan lingkaran radio kosong + kotak "Search" + elemen "Updating cart" (fungsinya tidak teramati) | Link filter dan kotak "Search" ditampilkan tanpa fungsi penyaringan (fungsinya BELUM TERAMATI) | Klik filter dan kotak "Search" di situs asli, amati fungsinya, lalu samakan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo dua baris "RelayFlow 14 & / KAI RelayFlow 14" (kapital condensed tebal hitam) + link serif kecil "Info" / "Contact".
- Baris proyek 18 proyek dengan judul + tahun + deskripsi gambar verbatim (urutan persis): "Stone Rose Chandelier, 2025", "Modern Forestry Chair, 2025", "Greenwood Side Table, 2024", "Sidewinder Knife, 2024", "Pineal Lobotomy, 2023", "Moon Pearl Table Light, 2023", "David Geffen Hall Chandeliers, 2022", "Abalone Transition Mirror, 2020", "Stone Rose Lights, 2019 - Current", "Geology Vascular Shelf, 2019 - Current", "Geology Transition Mirror, 2019 - Current", "Thank You (Have a Nice Day) Stools, 2018", "Kvadrat Lion Dance Costume, 2017", "Liquid Metal Stool, 2017", "Caviar Sconce, 2016 - Current", "Mission Chinese Food (East Broadway), 2014", "Cold Cuts Coasters, 2011 - 2018", "Swell Vase, 2011".
- 10 proyek tanpa caption yang terlihat dicatat "no visible caption" — caption tidak dikarang.
- Deskripsi gambar "Greenwood Side Table" TERPOTONG di "under a tree with leaves and" dan "Caviar Sconce" TERPOTONG di "orb lens in cente[r]" — tidak dilengkapi.
- Bottom bar: "Furniture / Lighting / Index / Shop" + "Search for:" + "Updating cart".
- Halaman Info: heading "Info" + 3 paragraf (paragraf kedua berakhir "every object" TANPA titik akhir — disalin persis) + "Keep up to date by signing up to our newsletter:" + "* indicates required" + "Email Address *" / "First Name" / "Last Name" + tombol "Subscribe" (form TIDAK diisi) + "GENERAL INQUIRIES / hello@relayflow14.example / +1-347-335-0483" + "STUDIO / 267 23rd Street / Brooklyn, NY 11215" + "REPRESENTATION / The Future Perfect / hello@relayflow14.example / +1-212-473-2500" + "INSTAGRAM / @relayflow14" + "Website design by Ria Roberts" + "Site built by Inlet Studio" + bottom bar yang sama.
- Tidak ada footer di homepage; tidak ada harga; tidak ada yang ditambahkan ke cart; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- TIDAK ADA animasi yang teramati di situs ini (tidak ada autoplay, tidak ada efek hover yang tercatat) — seluruh §8A BELUM TERAMATI.
- Apakah baris proyek bisa digulir horizontal / digeser (scroll vertikal tidak menggerakkan halaman).
- Fungsi filter bottom bar, kotak "Search", dan elemen "Updating cart" (tidak diklik).
- Isi halaman proyek individual, "Contact", dan "Shop" (tidak dibuka).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

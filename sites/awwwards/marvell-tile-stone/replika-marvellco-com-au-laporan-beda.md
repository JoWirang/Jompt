# Laporan Beda — Forma Studio (replika vs situs asli)

- **URL:** https://formastudio.example
- **JENIS SITUS:** Portofolio / Studio ubin & batu (tilers and stonemasons, Perth)
- **Tanggal observasi:** 27 Nov 2026, 08:28–08:55 +03
- **Sumber:** laporan inspeksi DPS batch-10-dps-awwwards (laporan-inspeksi-batch-10-dps.md) + replika-marvellco-com-au-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Profile sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Kolase proyek | Foto asli kamar mandi, dapur, batu, dan ubin dalam nuansa cream, beige, hijau-abu, dan terakota yang diredam | Blok placeholder deskriptif (bukan gambar asli) dengan nama proyek dan deskripsi gambar sebagai teks | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu hangat, hijau zaitun, cream, beige, terakota — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Animasi | Durasi / easing persis tiap animasi | Tidak ada nilai durasi — semua "tidak tercatat" di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Layar intro | Layar intro muncul pada load kedua dan berganti ke kolase setelah tunggu sekitar 5 detik | Intro dipercepat wajar (fade setelah jeda singkat) agar build dapat dipakai; waktu tunggu asli dicatat di spesifikasi §7.1 | — (percepatan disengaja, dicatat) | Low |
| 5 | Semua | Semua | Homepage + Profile sebagai halaman terpisah (URL berbeda) | Satu file index.html; Profile sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Footer | Footer homepage tidak tercapai setelah enam kali scroll penuh — teksnya tidak teramati | Tidak direplika di build sama sekali — teks hanya didokumentasikan di §12 spesifikasi (sesuai aturan: yang tidak teramati jangan dikarang) | — (sengaja tidak direplika) | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Layar intro (load kedua): hijau zaitun gelap dengan grid samar, "Forma Studio Craftsmanship" serif putih besar, angka kecil "3.38" di kiri atas; fade ke kolase.
- Bar navigasi pill hitam di tengah atas: "PROFILE" "PROJECTS" "CONTACT" "FOLLOW".
- Judul tengah menempel: "Forma Studio" serif putih sangat besar, tidak bergerak saat scroll.
- Kolase: 10 nama proyek ("Ainslie Street", "Duncraig Road", "Beach Street", "Forrest Street", "Sewell Street", "St. Leonards Ave", "Hubble Street", "Excelsior Street", "Vivaldi Avenue", "Eco Outdoor") + deskripsi gambar dari §7.2 (termasuk "freestaning bath" dan "White tilin..." yang terpotong); gambar penutup "Artisan Methods".
- Parallax: foto bergerak ke atas dengan kecepatan berbeda dan melayang ke samping di sekitar judul yang menempel; berbalik saat scroll naik-turun.
- View Profile: navigasi "HOME" "PROJECTS" "CONTACT" "FOLLOW"; "Forma Studio Craftsmanship" / "Profile"; "We are Forma Studio. A Perth-based team of tilers and stonemasons..." (tidak sepenuhnya teramati); "Artisan Methods"; "Our Services" 01–04; "Our Clients"; "Endorsements 1/4" + kutipan (atribusi tidak sepenuhnya teramati); "Featured Project" — "St Leonards Ave" + "View Project"; footer "Instagram", "Facebook", "© 2025 Forma Studio. All rights reserved.", "Website by Humaan".
- Kontradiksi dipertahankan apa adanya: "freestaning bath"; navigasi homepage "PROFILE" vs halaman Profile "HOME"; copyright "© 2025 Forma Studio. All rights reserved." sementara observasi 2026; angka "3.38" tanpa makna yang dinyatakan.
- Animasi §8A: intro fade, parallax kolase (dua arah), cross-fade klik "PROFILE" (Terverifikasi); hover gambar proyek (BELUM TERAMATI) — diterapkan sesuai status.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Hover pada gambar proyek (gambar target bergeser keluar tampilan dalam kolase parallax).
- Teks footer homepage (tidak tercapai setelah enam kali scroll penuh).
- Paragraf intro Profile ("We are Forma Studio. A Perth-based team of tilers and stonemasons...") dan kalimat "St Leonards Ave is a...": tidak sepenuhnya teramati.
- Deskripsi gambar "White tilin...": terpotong dalam ekstraksi.
- Atribusi kutipan "Endorsements 1/4".
- Makna angka "3.38" di layar intro.
- Tujuan tautan "PROJECTS", "CONTACT", "FOLLOW", "HOME", "Instagram", "Facebook", dan tombol "View Project".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

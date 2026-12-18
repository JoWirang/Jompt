# Laporan Beda — Northbound (replika vs situs asli)

- **URL:** https://northbound.example
- **JENIS SITUS:** Real estate / Business center (properti komersial)
- **Tanggal observasi:** 27 Nov 2026, 07:50–08:12 +03
- **Sumber:** laporan inspeksi DPS batch-05-dps-awwwards (laporan-inspeksi-batch-05-dps.md) + replika-aircenter-space-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video/foto asli menara putih memutar dengan latar langit pucat | Blok placeholder pucat (bentuk menara putih dari CSS) — foto/video asli tidak disalin | Ganti placeholder dengan aset asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, abu-abu pucat, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Preloader, hero, Parking, About | Durasi / easing persis tiap animasi | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Location | Gambar/plan berubah seiring scroll | Pergantian panel deskriptif sederhana (bukan gambar/plan asli) | Gunakan gambar/plan asli bila tersedia | Medium |
| 5 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Menu overlay | Panel overlay kaca buram dengan gambar menara putih bertumpuk di kanan | Panel kaca buram dengan placeholder menara dari CSS | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 7 | Homepage | Cookie | Pemberitahuan cookie tampil dengan tombol "ACCEPT" | Teks tampil statis di tengah bawah (bukan tombol interaktif — sesuai aturan, tidak direplika sebagai kontrol accept) | — (sengaja statis) | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Preloader: bar tipis + band gelap di pojok kiri atas, lalu huruf raksasa "N T H" menyebar di atas bidang putih.
- Top bar: wordmark "Northbound" hitam, pill gelap berisi ikon panah bersilangan dan hati, pill hitam "CHOOSE AN OFFICE" +.
- Hero: "IN THE HEART OF PORT ELLERY'S BUSINESS LIFE.", "A NEW PERSPECTIVE ON THE CITY", "SCROLL".
- Manifesto: "Northbound IS THE NEW PROJECT OF NORDVIK GROUP. IT'S NOT JUST A BUSINESS CENTER, IT'S A MANIFESTO OF NEW LUXURY, INSPIRING A NEW WAY OF LIVING AND WORKING." persis.
- Angka: "14 TO 34" / "FLOORS", "3" / "BUILDINGS", "MORE THAN 60" / "AMENITIES" persis.
- Location: "4 min" / "TO THE METRO STATION" / "HARBOR-PARK", "6 min" / "TO THE WESTGATE RAILWAY STATION" persis.
- Parking: "1 PARKING SPACE" / "PER 65 M²" / "OF OFFICE SPACE", "490" / "PARKING SPACES", "3,1 M" / "CEILING HEIGHT" persis, dengan angka 490 counting saat scroll.
- "CHOOSE AN OFFICE" / "BY PARAMETERS" / "ON THE MASTER PLAN" / "AN OFFICE" persis.
- Footer: "© 2026 NORDVIK GROUP", "WEBSITE BY WIDE VECTOR", disclaimer lengkap, dan tautan footer persis.
- Menu overlay: tautan "ABOUT THE PROJECT", "LOCATION", "PROJECT MANAGEMENT", "INVESTMENT", "CONSTRUCTION PROGRESS", "NEWS AND OFFERS", "ABOUT THE DEVELOPER", "CHOOSE AN OFFICE", "CHOOSE A PARKING SPOT"; item saat ini abu-abu pucat; overlay tetap terbuka setelah navigasi ke About (sesuai observasi).
- Halaman About: semua teks verbatim persis, termasuk "УВЕРЕННОСТЬ В Northbound", "B1 / 20 FLOORS", "B2 / 34 FLOORS", "B3 / 14 FLOORS", "8 М / CEILING HEIGHT / ABOVE", "680 М2 / MAXIMUM / LOBBY AREA", daftar lobby, "52.7 М2", "1610.5 М2", ukuran unit "79 М2" sampai "1566.7 М2", dan breadcrumb "HOME / ABOUT THE PROJECT".
- Animasi §8A: preloader bar/band, huruf "N T H" menyebar, video hero pan/zoom sambil pinned, scroll-reveal teks dan angka, gambar/plan Location berubah ikut scroll, angka Parking counting/reveal, overlay menu terbuka, reveal gambar + heading di About — diterapkan; hover, transisi klik "CHOOSE AN OFFICE" / "EXPLORE" / "MORE ABOUT THE LOCATION" / "MORE ABOUT PARKING", dan penutupan overlay — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada elemen.
- Transisi klik "CHOOSE AN OFFICE" / "EXPLORE" / "MORE ABOUT THE LOCATION" / "MORE ABOUT PARKING".
- Overlay menu menutup (tombol yang sama tidak terlihat menutupnya di tampilan About).
- Tujuan tautan menu "LOCATION", "PROJECT MANAGEMENT", "INVESTMENT", "CONSTRUCTION PROGRESS", "NEWS AND OFFERS", "ABOUT THE DEVELOPER", "CHOOSE AN OFFICE", "CHOOSE A PARKING SPOT".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

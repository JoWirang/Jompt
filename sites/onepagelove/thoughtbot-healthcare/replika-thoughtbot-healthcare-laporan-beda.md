# Laporan Beda — OrbitDesk 47 (OrbitDesk 47)

- **URL:** https://orbitdesk47.example (tidak ada redirect)
- **JENIS SITUS:** Landing riset — halaman laporan penelitian mandiri
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Perbedaan yang dicatat

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Landing | Heading seksi | Reveal pixel-dissolve saat scroll pada kata yang ditekankan ("fast and safe", "speed.") — durasi asli tidak tercatat | Diimplementasikan sebagai transisi dissolve saat scroll (huruf muncul berurutan dengan offset acak kecil, delay 40 ms/huruf) | Durasi asli tidak tercatat, jadi tidak bisa dicocokkan persis | Low |
| 2 | Landing | Hero | Pola konstelasi: jaringan tipis putih berupa titik dan garis yang terhubung, tersebar di hero | Diganti pola konstelasi sederhana (SVG titik + garis) sebagai placeholder berlabel | Pola persis tidak tercatat titik per titik | Low |
| 3 | Landing | Tombol | "Read the report" dan "Take the benchmark" — tujuan tidak teramati sebagai halaman | Dibuat data-dead | Tidak bisa diperbaiki tanpa observasi tujuan tombol | Low |
| 4 | Landing | Footer | Link "How does your organization compare?" — tujuan tidak teramati sebagai halaman | Dibuat data-dead | Tidak bisa diperbaiki tanpa observasi tujuan link | Low |
| 5 | Landing | Footer | Link "Back to top" — efek klik BELUM TERAMATI | Dibuat data-dead | Tidak bisa diperbaiki tanpa observasi interaksi | Low |
| 6 | Artikel blog | Body artikel | Isi/body artikel TIDAK tercatat verbatim di laporan — hanya judul, byline, tag, dan 5 heading yang teramati | Hanya 5 heading + catatan "[Isi/body artikel tidak tercatat verbatim di laporan observasi…]" yang dirender; body tidak dikarang | Tidak bisa diperbaiki tanpa observasi ulang isi artikel | Medium |
| 7 | Landing | Heading | "How fast and safe can you move?" (tanda tanya di akhir, tanpa titik setelah "safe") | Dirender sama; kata "fast and safe" di-dissolve tanpa titik (titik di catatan animasi laporan adalah tanda baca catatan itu) | Tidak ada — sesuai teks layar | — |

## Batasan yang jujur

- Durasi reveal pixel-dissolve tidak tercatat; durasi di build adalah pilihan implementasi.
- Pola konstelasi hero diganti placeholder SVG sederhana karena pola persis tidak tercatat titik per titik.
- Body artikel blog tidak dikarang — hanya heading yang teramati yang dirender.
- Perilaku tablet/mobile BELUM TERAMATI.
- Tidak ada teks lain yang dikarang: seluruh teks di build berasal dari laporan observasi batch 40.

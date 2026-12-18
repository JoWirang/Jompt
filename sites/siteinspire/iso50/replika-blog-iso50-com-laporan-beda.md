# Laporan Beda — Dispatch Press Collective (dispatchpresscollective.example) (replika vs situs asli)

- **URL:** https://dispatchpresscollective.example
- **JENIS SITUS:** Blog WordPress musisi/artis (Tycho / Dispatch Press Collective) — 440 halaman
- **DPS:** DPS #270 (gabungan No. 470)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + replika-blog-iso50-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, About | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (black, darkgoldenrod, tan, lightgrey — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Banner | Foto banner lebar sunset di atas laut (foto asli) | Blok placeholder berwarna tanpa foto — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Post | Embedded player YouTube (pada load kedua me-render still live-performance; pada load pertama persegi hitam kosong) | Persegi hitam kosong tanpa player — player asli tidak disalin | Ganti placeholder dengan embed asli bila tersedia | Medium |
| 4 | Homepage | Sidebar | Thumbnail featured post (blank pada load pertama, termuat pada load kedua) dan sampul playlist "Dispatch Press Collective Playlist 17" | Blok placeholder kosong tanpa gambar | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Homepage | Footer | Footer homepage (tidak tercapai saat observasi — 440 halaman) | Tidak dibangun (hanya §12, sesuai aturan) | Capai footer homepage di situs asli | Low |
| 6 | About | Footer | Baris "© Dispatch Press Collective/S. Hansen. All Rights Reserved." + "Entries (RSS)" / "Comments (RSS)" (hanya dari page data) | Tidak dibangun (hanya §12, sesuai aturan) | Verifikasi lewat screenshot bila tersedia | Low |
| 7 | Homepage, About | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 8 | Semua | Semua | Tujuan navigasi "PORTFOLIO", "SHOP", "TYCHOMUSIC", "CONTACT", "TWITTER", "JOIN", "OLDER ENTRIES", dan tautan sidebar | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header persis: wordmark emas "Dispatch Press Collective", "RSS" kanan atas, navigasi "PORTFOLIO" "SHOP" "TYCHOMUSIC" "ABOUT" "CONTACT" "TWITTER" "JOIN".
- Layout blog klasik persis: kolom post tengah + sidebar kanan panjang.
- Dua post pertama persis: "Tycho – Weather (Live at the Greek Theatre)" / "POSTED BY SCOTT" / "09/10/20" / "1 COMMENT" dan "Tycho – Weather (Official Video)" / "09/09/20" / "0 COMMENTS".
- Sidebar persis: "PLAYLIST", "Dispatch Press Collective Playlist 17", "PLAYLIST ARCHIVE", "SEARCH", "FEATURED POSTS", "Heathered Pearls: Salvaged Cop…", "Japan / Australia '19 Posters", "Special Requests + Baltra + Tree…", "DIY Easy Artwork: Download", "New Tycho Single: Easy".
- Pagination persis: "OLDER ENTRIES", "Page 1 of 440".
- Halaman About persis: "ABOUT Dispatch Press Collective", "POSTED BY SCOTT", "09/11/07", "This was written in 2007 and is outdated. I'll try to update in the near future.", "Short Answer:" + lima baris data, "Current authors on the Dispatch Press Collective Blog:" + lima penulis, "Long Answer:" + paragraf pembuka (terpotong di fold).
- Animasi §8A: hover, scroll, load progresif — ketiganya BELUM (0/3); durasi 0.2s / 0.3s audio-player.css TIDAK diisi ke §8A.
- Tidak ada banner cookie di build (tidak ada di situs asli).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Footer homepage (tidak tercapai).
- Baris footer halaman About (hanya dari page data).
- Section komentar halaman About ("119 COMMENTS") di bawah fold.
- Isi daftar sidebar contributors, links, categories, archives, dan meta.
- Kelanjutan paragraf "Long Answer:" di bawah fold.
- Tujuan navigasi dan tautan sidebar.
- Durasi/easing semua animasi (0.2s / 0.3s hanya di INSPEKSI TERMINAL, audio-player.css saja).
- Page title homepage dan halaman About.
- Tablet dan mobile: not verified.

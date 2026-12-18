# Laporan Beda — Ridgeline 72

- **URL:** https://ridgeline72.example (tidak ada redirect)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Hasil:** Build meniru homepage + halaman Explore dalam satu file. Semua teks yang terlihat di laporan diambil verbatim.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Foto grid hero, foto creator, dan gambar grid Explore** — gambar asli tidak tersedia; diganti panel placeholder deskriptif berwarna (berlabel "[photo]" / "[image]") karena aset gambar asli tidak tersedia.
2. **Kartu "Search by color"** — kartu menampilkan kode warna di layar pada situs asli, tetapi kode itu TIDAK dicatat di laporan dan TIDAK ditulis di deliverable (aturan: warna hanya dideskripsikan dengan kata-kata, jangan pernah tulis kode hex). Di build, kartu menampilkan titik biru + teks verbatim "A blue dot followed by its on-screen colour code, shown on the card." + label "[on-screen colour code — described, no hex published]".
3. **Satu gambar kartu creator gagal dimuat, satu masih pending** — dicatat di spesifikasi §12; di build semua kartu creator ditampilkan dengan placeholder "[photo]".
4. **Caption grid Explore yang terpotong** — kutipan "When we over-index on documenting our lives, or infuse it with the aesthetic of cinema, scoring the " ditulis sampai titik terpotong, tidak dilengkapi.
5. **Grid Explore** — diimplementasikan sebagai skeleton abu pucat saat pertama tiba yang dimuat jadi grid masonry lima kolom setelah scroll (sesuai observasi); tombol "Save" tampil saat hover di gambar grid.
6. **Placeholder pencarian** — statis per view ("Search for lamps" di homepage, "Try ‘luxury product packaging’" di Explore); pergantian/putaran placeholder tidak diklaim karena tidak terverifikasi berubah antar load.
7. **Carousel creators** — ditampilkan sebagai grid kartu (20 nama) tanpa gerakan scroll yang diklaim, karena gerakan tidak terverifikasi frame-to-frame.
8. **Video homepage (5 video)** — tidak ada gerakan video yang diklaim (menampilkan "Unable to play media." di browser observasi).
9. **Judul tab halaman kedua** — tidak masuk build (sesuai aturan).
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Interaksi** — semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead (Sequence, Shop, Log in, Sign up, Download the app, Sign up to Ridgeline 72, tab Explore, Follow / View profile creator, Explore Ridgeline 72, Start saving, cluster unggulan, link footer). Nav "Explore" membuka view Explore.
12. **Heading "No algorithms. Just inspiration."** — tercatat ada di homepage, tapi seksi/posisinya tidak tercatat di laporan, jadi tidak dirender di build (hanya dicatat di spesifikasi §12).

## Verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 21 baris (6 Terverifikasi / 15 BELUM TERAMATI); semua durasi "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif).
- Verbatim spot-check: spek 105/105, build 104/105 dalam bentuk raw/dirender — satu-satunya yang tidak dirender adalah heading "No algorithms. Just inspiration." yang sengaja TIDAK dirender (seksi/posisinya tidak tercatat — hanya §12). Placeholder "Try ‘luxury product packaging’" hadir sebagai string JS (terverifikasi decode dengan node); caption "When we over-index..." hadir sebagai data-cap dan dirender JS saat scroll; 9 jumlah elemen cluster hadir setelah perbaikan titik ganda.
- Perbedaan yang diketahui (lihat laporan beda): foto grid hero, foto creator, dan gambar grid Explore diganti placeholder deskriptif berwarna; kartu "Search by color" tanpa kode warna; heading "No algorithms. Just inspiration." hanya §12; carousel creators tanpa gerakan yang diklaim; video homepage tanpa gerakan yang diklaim.

## Yang belum terverifikasi

- Efek klik semua tombol dan link (lihat daftar di atas).
- Perilaku kotak pencarian (placeholder berputar/berganti teks tidak terverifikasi berubah antar load; hasil pencarian BELUM TERAMATI).
- Gerakan carousel creators (diduga scroll horizontal) — tidak terverifikasi frame-to-frame.
- Gerakan 5 video homepage (menampilkan "Unable to play media." di browser observasi).
- Satu gambar kartu creator yang gagal dimuat dan satu yang masih pending.
- Caption kartu panjang di grid Explore yang terpotong di ekstraksi halaman.
- Perilaku responsif tablet/mobile (observasi hanya desktop 1919 × 998).

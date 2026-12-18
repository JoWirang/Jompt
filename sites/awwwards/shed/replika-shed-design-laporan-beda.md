# Laporan Beda — Klara Holm West

- **URL:** https://klaraholmwest.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md) + replika-shed-design-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://klaraholmwest.example) sebagai satu halaman panjang: header ("Klara Holm West." + "+ MENU"), ticker/marquee, hero ("THIS IS Klara Holm West" + tombol bundar biru "EXPLORE" + teks kecil di bawah hero), "INTRODUCTION", "Klara Holm West SPIRIT", "CORE SERVICES AND SECTORS" (panel biru: RETAIL / HOSPITALITY / WORKPLACE / EXHIBITION), "SELECTED CLIENTS" (26 nama klien), "LATEST UPDATES", dan footer — plus halaman Work sebagai view terpisah ("THE WORK" + 18 proyek + tombol "THE INDEX").
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto hero | Load 1: foto interior terbelah merah-hijau (kamar mandi/washroom); load 2: dinding pola titik-titik ungu dengan langit-langit hijau-merah | Panel deskriptif dua warna (merah/hijau) yang berganti ke panel ungu saat reload via JS | Tanpa aset eksternal; gambar hero berubah antar load dipertahankan sebagai perilaku. |
| 2 | Ticker/marquee | Ticker berjalan di bawah header; tepi kiri terpotong, terbaca mulai "uilding brands through experience for more than 25 years" | Ticker berjalan via animasi CSS dengan teks yang sama (tepi kiri terpotong via overflow) | Kata pertama "uilding" dipertahankan terpotong, tidak dilengkapi. |
| 3 | Panel layanan | Kata layanan besar berubah warna/isi saat melewati viewport (outline pucat → biru gelap solid) | Kata layanan dengan efek fill saat masuk viewport via JS (IntersectionObserver) | Gerakan adalah implementasi; arah perubahan sesuai laporan. |
| 4 | Gambar proyek & heading seksi | Slide/reveal masuk saat scroll | Reveal via animasi CSS + JS saat masuk viewport | Gerakan adalah implementasi. |
| 5 | Baris terpotong | Body "CORE SERVICES AND SECTORS" berakhir di "…digital and"; item "NEW PROJECT DROP" berakhir di "…new look b"; proyek HOUSE OF ALBION berakhir di "…culture and con"; proyek TAVISH MOOR berakhir di "…first flagsh" | Semua ditampilkan persis sampai titik terpotong, dengan penanda [terpotong di sini] | Tidak ada yang dilengkapi. |
| 6 | Kontradiksi usia | "For over two decades" (intro) / "more than 25 years" (ticker) / "past 25 years" (halaman Work) | Ketiganya ditampilkan apa adanya di tempatnya masing-masing | Tidak direkonsiliasi. |
| 7 | Halaman Work | 18 proyek + toggle "FEATURED / INDEX" + tombol "THE INDEX" | View terpisah dalam satu file (dibuka via "SEE WORK"); toggle dan tombol "THE INDEX" data-dead | Efek klik toggle/"THE INDEX" BELUM TERAMATI. |
| 8 | Menu "+ MENU" | Tidak dibuka saat observasi; isi BELUM TERAMATI | Tombol "+ MENU" data-dead, tanpa isi menu | Tidak dikarang. |
| 9 | Warna | Latar putih, teks hitam, panel layanan biru terang, aksen merah/hijau/ungu, tombol bundar biru | Nama warna CSS deskriptif saja (white, black, blue, red, green, purple, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 10 | Harga | TIDAK ADA harga atau nominal di homepage | Tidak ada harga di build | Tidak dikarang. |
| 11 | Banner cookie | Tidak ada banner cookie yang terlihat | Tidak ada banner cookie di build | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi menu "+ MENU" — tidak dibuka saat observasi, tidak dikarang.
- TIDAK ADA kelanjutan baris yang terpotong (body CORE SERVICES, item NEW PROJECT DROP, proyek HOUSE OF ALBION, proyek TAVISH MOOR, kata pertama ticker) — hanya sampai titik terpotong.
- TIDAK ADA efek klik "+ MENU", tombol "EXPLORE", "SEE PROJECT", toggle "FEATURED / INDEX", tombol "THE INDEX", link "News & Insights", item LATEST UPDATES, dan link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.

# Laporan Beda — RelayFlow Collective

- **URL:** https://relayflowcollective.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-26-awwwards (laporan-inspeksi-batch-26.md) + replika-hubtown-co-in-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://relayflowcollective.example) sebagai view utama + halaman About (https://relayflowcollective.example) sebagai view terpisah dalam satu file, dibuka lewat link "ABOUT" di nav atas.
- Semua teks di build disalin verbatim dari laporan: loader ("0%" + "LOADING CONTENT"), header ("RelayFlow Collective" + "ABOUT" / "PROJECTS" / "CAREERS" / "CONTACT" / "NEWS" + "LOGIN" + "MENU"), bar bawah ("SOUND OFF" / "SCROLL TO EXPLORE" / "CHAT WITH US"), hero ("WE BUILD THE FUTURE OF REAL ESTATE" + "EXPLORE OUR PROJECTS"), rel kiri 6 chapter, chapter INNOVATION ("WE LEAD THE WAY IN DEVELOPMENT"), dan seluruh halaman About (hero "SHAPE THE FUTURE" + heading body + 3 counter + "Our Values" + penutup "Work with us").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Loader "0%" | Counter persentase mulai dari "0%"; hero muncul setelah ~15 detik | Loader menampilkan "0%" + "LOADING CONTENT" + baris kotak kecil, lalu memudar ke hero setelah beberapa detik | Keadaan loader dipertahankan; waktu transisi adalah implementasi, bukan durasi teramati. |
| 2 | Lanskap + kubus bercahaya | Lanskap malam biru gelap + kubus biru terang bercahaya melayang + partikel berkilau | Panel deskriptif lanskap malam dengan kubus bercahaya (kotak biru terang) | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 3 | Chapter INNOVATION | Kubus yang sama sebagai bentuk kaca tembus yang lebih tinggi; heading "WE LEAD THE WAY IN DEVELOPMENT" | Adegan kedua menampilkan bentuk kaca tembus (kotak tembus pandang yang lebih tinggi) + heading yang sama; highlight rel berpindah FUTURE → INNOVATION | Perilaku scroll dipertahankan. |
| 4 | Chapter COLLABORATION / EXCELLENCE / PURPOSE / LEGACY | Hanya terdaftar sebagai urutan chapter; isinya BELUM TERAMATI | Label rel ditampilkan (sesuai halaman); scroll melewati INNOVATION menampilkan catatan "[isi chapter BELUM TERAMATI]" — tidak ada adegan yang dikarang | Tidak ada konten yang dikarang. |
| 5 | Tombol "EXPLORE OUR PROJECTS" | "EXPLORE OUR PROJECTS" di screenshot vs "EXPLORE OUR PROJECWX" di struktur halaman | Ditampilkan "EXPLORE OUR PROJECTS" (versi screenshot) dengan catatan varian struktur halaman di spek §7.3 dan laporan ini | Kedua sisi dicatat; tidak direkonsiliasi. |
| 6 | Counter About | Roda digit berputar (0–9); nilai akhir TIDAK terbaca | Roda digit berputar ditampilkan sebagai angka yang berputar; label counter + catatan "[nilai akhir tidak terbaca]" | Nilai akhir tidak ditebak. |
| 7 | Paragraf About terpotong | Semua terpotong di tampilan baca ("…companies, wit", "…experiences for custo", dst.) | Disalin persis sampai titik potong, dengan penanda "[terpotong di tampilan baca]" | Tidak dilengkapi. |
| 8 | "SOUND OFF" → "SOUND ON" | Bar bawah homepage "SOUND OFF"; halaman About "SOUND ON" | Bar bawah homepage "SOUND OFF"; view About "SOUND ON" | Perbedaan antar halaman dipertahankan. |
| 9 | Warna | Latar navy sangat gelap/hitam, biru terang bercahaya, biru-abu pucat, bingkai pucat tipis | Nama warna CSS deskriptif saja (darkslategrey, black, white, deepskyblue, lightsteelblue, lightgrey, dimgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 10 | Harga / properti | TIDAK ADA harga, listing properti, atau nama proyek di homepage | Tidak ada harga/properti di build | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi chapter COLLABORATION / EXCELLENCE / PURPOSE / LEGACY — hanya label rel + catatan BELUM TERAMATI.
- TIDAK ADA nilai akhir counter About — tidak ditebak.
- TIDAK ADA isi halaman Projects / Careers / Contact / News (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA isi di balik login — tidak dicoba saat observasi.
- TIDAK ADA efek klik "PROJECTS", "CAREERS", "CONTACT", "NEWS", "LOGIN", "MENU", "EXPLORE OUR PROJECTS", "CHAT WITH US", "LEARN MORE" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA harga, listing properti, atau banner cookie — tidak dikarang.

# Laporan Beda — Lexicon Press (Lexicon Press Systems)

- **URL:** https://lexiconpress.example (redirect ke https://lexiconpress.example — versi Inggris)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md) + replika-sstr-tech-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://lexiconpress.example) sebagai satu halaman panjang: layar loading oranye-hitam ("Lexicon Press" + "// PLEASE WAIT // LOADING..." + persentase), header (logo "CCTP" + "CASES" / "ABOUT" / "PRODUCTS" / "ENGINEERING" / "CONTACTS" + ikon globe + "CONTACT" + ribbon "W. Site of the Day"), hero ("WE REDUCE Lexicon Press IN DRILLING" + "so you can drill deeper, faster, cheaper." + "Lexicon Press SYSTEMS — ENGINEERING THAT REDUCES Lexicon Press." + "1 / 5"), About ("Founded in 2021."), "BY NUMBERS" (4 angka + chart "Torque vs Depth" dengan "27" dan "14"), "PROCESS" (heading + intro; 4 judul langkah TIDAK terbaca), "{ PRODUCTS }" (3 kartu), "WHAT FRS DOES" (5 manfaat), "CASES" (3 kartu identik), footer ("© 2026 Lexicon Press LLC" + "Privacy Policy" + "Made by Dmitry Golub"); plus halaman produk FRS sebagai view kedua ("ABOUT / TEST RESULTS" + "HOW IT WORKS" + "KOMPOZIT №1" + tabel spesifikasi + tabel ukuran + "WHAT FRS IS USED FOR" + blok kontak).
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama via script; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Layar loading | Oranye-hitam: "Lexicon Press" oranye besar + "// PLEASE WAIT // LOADING..." + persentase ("78%" load 1, "77%" reload); angka akhir tidak tercatat | Counter JS 0 → 78% lalu overlay memudar | Angka akhir 78 adalah nilai yang sempat terlihat di load 1; durasi adalah implementasi, bukan durasi teramati. |
| 2 | Foto hero & foto produk | Foto besar komponen/drill-pipe gelap di hero | Panel deskriptif ("[foto: komponen/drill-pipe gelap]") | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 3 | Chart "Torque vs Depth" | Chart tergambar saat scroll, angka berubah (27 → 14 terlihat di tengah scroll); sumbu depth "0, 900, 1800, 2700, 3600", sumbu torque "0, 10, 20, 30, 40"; legenda "Легенда" — "WITH FRS" (oranye) / "WITHOUT FRS" (putih); nilai kunci "27" dan "14" | SVG inline dengan dua garis (oranye + putih), sumbu, legenda "Легенда", dan nilai "27" / "14" | Chart statis di build; animasi gambar-tidak-dianimasikan adalah perbedaan implementasi, nilai dan label verbatim. |
| 4 | Foto hero slow zoom/parallax | Foto hero terasa slow zoom/parallax saat scroll | Panel foto di-scale halus mengikuti scroll via JS | Gerakan adalah implementasi; arah sesuai laporan. |
| 5 | Seksi PROCESS | Heading + intro; keempat judul langkah TIDAK terbaca di mana pun | Heading + intro + kotak caveat kuning yang menyatakan keempat judul langkah tidak terbaca | Judul langkah tidak dikarang. |
| 6 | Dial hasil tes (halaman FRS) | 4 label dial ditampilkan sebagai strip digit berputar (0–9 berulang); TIDAK ADA nilai final yang terbaca | 4 dial dengan strip digit "0 1 2 3 4 5 6 7 8 9" + catatan "Nilai final tidak terbaca di teks atau screenshot." | Nilai final tidak dikarang. |
| 7 | Kartu CASES | TIGA kartu identik "TEXH — SAKHALIN, RUSSIA, 2025" — "1 trip — 500 m drilled, 16,500 rub saved" / "View case" | Ketiga kartu ditampilkan identik | Tidak digabung jadi satu. |
| 8 | Kontradiksi friksi | Homepage: "reduces axial Lexicon Press by 60%" dan "up to 48% less torque"; halaman produk: "Axial Lexicon Press −64% vs steel" dan "Circumferential Lexicon Press −51% vs steel"; chart "27"/"14" ≈ penurunan 48% | Kedua sisi ditampilkan di view masing-masing; "−64%" / "−51%" di tabel spesifikasi halaman FRS | Tidak direkonsiliasi. |
| 9 | Logo header | Terbaca dengan huruf gaya Cyrillic sebagai "CCTP" (brand Latin-nya Lexicon Press) | Ditampilkan sebagai teks "CCTP" | Huruf Cyrillic tidak ditiru bentuknya; hanya teks yang terbaca. |
| 10 | Ribbon Awwwards | Ribbon merah vertikal "W. Site of the Day" di tepi kanan | Ribbon merah vertikal fixed di tepi kanan | Posisi dan teks sesuai laporan. |
| 11 | Warna | Latar hitam, putih dan abu-abu terang; oranye vivid satu-satunya aksen; ribbon merah | Nama warna CSS deskriptif saja (black, white, orange, red, grey, dimgrey, lightgrey, lightyellow, goldenrod) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 12 | Harga | TIDAK ADA harga (hanya angka teknis dan penghematan dalam rubel) | Tidak ada harga di build | Tidak dikarang. |
| 13 | Banner cookie | Tidak ada banner cookie yang terlihat | Tidak ada banner cookie di build | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA empat judul langkah seksi "PROCESS" — tidak terbaca, tidak dikarang.
- TIDAK ADA nilai final dial hasil tes ("Axial Lexicon Press %", "Circumferential Lexicon Press %", "Lexicon Press coefficient μ (on steel)", "Hook load on POOH Lexicon Press") — tidak terbaca, tidak dikarang.
- TIDAK ADA efek klik nav ("CASES", "ABOUT", "PRODUCTS", "ENGINEERING", "CONTACTS", "CONTACT"), ikon globe, "LEARN MORE" kartu //Lexicon Press REDUCERS dan //SPACERS, "View case", dan form kontak — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA video autoplay — tidak terkonfirmasi.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.

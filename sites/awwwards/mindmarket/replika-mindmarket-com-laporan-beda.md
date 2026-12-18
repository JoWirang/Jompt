# Laporan Beda — Kern & Measure

- **URL:** https://kernmeasure.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-27-awwwards (laporan-inspeksi-batch-27.md) + replika-mindmarket-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://kernmeasure.example) sebagai view utama + halaman Pricing (https://kernmeasure.example) sebagai view terpisah dalam satu file, dibuka lewat link "Pricing" di header.
- Semua teks di build disalin verbatim dari laporan: layar loading ("Loading..."), header ("Kern & Measure" + "Services ⌄" / "Methodology ⌄" / "Sectors ⌄" / "Strategy ⌄" / "Pricing" + "Get a quote" + "Ask Mindy"), hero ("Real human Kern & Measure" + "One global partner" + body + logo klien marquee), "No more chaos.", "What we do" (8 kartu layanan), "How we work" (5 langkah), "Who we work with" (chip sektor + kartu "Consumer Goods"), "Global, for real." (3 kotak angka), "Ready when you are!", "Kern & Measure that move you forward" (2 artikel), "Brands who trust us", footer ("Let's Connect" + kantor Port Halden / Valmarin + "hello@kernmeasure.example" + "Copyright © 2026 Kern & Measure International" + "RESEARCHMARK Corporate 2026"), modal cookie ("We value your privacy"), dan seluruh halaman Pricing (START HERE, THREE PROGRAMMES, TWO WAYS, STUDY COST ESTIMATOR dengan hasil default "$40,000 to $60,000", À LA CARTE, THE MECHANICS, REAL PROJECTS REAL NUMBERS, "No bad surprises. Ever.", FAQ 9 pertanyaan, NEXT STEP).
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Layar loading | Latar krem pucat + squiggle hijau muda besar + "Loading...", ~6 detik, kedua load identik | Loader krem dengan squiggle hijau (bentuk CSS) + "Loading...", lalu memudar ke hero setelah beberapa detik | Keadaan loading dipertahankan; waktu transisi adalah implementasi, bukan durasi teramati. |
| 2 | Ilustrasi hero & seksi | Ilustrasi warna-warni sekelompok orang menunjuk; ilustrasi blob hijau berisi jam, wanita dan pesawat kertas; ilustrasi besar sepatu, blob hijau dan tangan memegang pena | Panel deskriptif ilustrasi ("[ilustrasi sekelompok orang menunjuk]", dst.) | Tanpa aset eksternal; tidak ada ilustrasi yang dikarang. |
| 3 | Logo klien marquee | 3 kelompok logo berulang tiga kali di teks halaman; gerakan TIDAK tertangkap di screenshot diam | Strip logo berulang 3× (nama-nama logo sebagai teks) dengan animasi marquee CSS | Gerakan marquee adalah implementasi; laporan mencatat gerakan tidak tertangkap di screenshot diam. |
| 4 | Kontradiksi angka | Tile "60+ Projects" / "400+ countries" vs teks hero/Pricing "400+ projects" di "60+ countries" | Kedua sisi ditampilkan apa adanya (tile di "Global, for real." + body hero di §7.2) | Tidak direkonsiliasi. |
| 5 | Kontradiksi harga Pricing | Intro $15,000–$75,000+ vs kartu programme ($20,000/market, $60,000/programme, $15,000/bulan) | Kedua sisi ditampilkan apa adanya (baris intro + kartu programme) | Tidak direkonsiliasi. |
| 6 | Estimator | Tidak dipakai; hanya tampilan default "YOUR INDICATIVE RANGE — $40,000 to $60,000" yang teramati | Estimator ditampilkan dengan hasil default "$40,000 to $60,000" + 4 pertanyaan sebagai data-dead (tidak ada jawaban yang dikirim) | Tidak ada hasil interaksi yang dikarang. |
| 7 | FAQ | 9 pertanyaan, jawaban tertutup | 9 pertanyaan ditampilkan; jawaban TIDAK ditampilkan (tertutup, sesuai aslinya) | Jawaban tidak dikarang. |
| 8 | Modal cookie menutupi teks | Modal menutupi akhir paragraf "No more chaos.", stat "48 hours to get your detailed quote", dan "(GMT)" jam Valmarin | Modal cookie ditampilkan di kanan bawah (fixed) sehingga menutupi ujung kanan baris yang sama | Keadaan tertutup dipertahankan. |
| 9 | "Loading..." di teks halaman | Kata "Loading..." tetap ada di teks halaman dari halaman yang sudah termuat, di area navigasi | "Loading..." hanya tampil di layar loading; tidak ada teks "Loading..." di area navigasi halaman yang sudah termuat | Teks data-halaman ini dicatat di spek §12, bukan konten tampil. |
| 10 | Badge "RESEARCHMARK Corporate 2026" | Gambar badge kecil kanan bawah; teksnya masih loading di satu tampilan | Badge ditampilkan sebagai teks "[RESEARCHMARK Corporate 2026]" | Gambar diganti teks deskriptif; tidak ada badge yang dikarang. |
| 11 | Warna | Hero hijau limau terang, latar krem, footer/CTA kuning, garis bawah bergelombang hijau/kuning | Nama warna CSS deskriptif saja (limegreen, cream, yellow, black, dimgrey, green, white, lightgrey, royalblue) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 12 | Harga homepage | TIDAK ADA harga di homepage (kecuali angka statistik) | Tidak ada harga di view homepage | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA jawaban FAQ — hanya 9 pertanyaan (jawaban tertutup di aslinya).
- TIDAK ADA hasil interaksi estimator selain tampilan default "$40,000 to $60,000" — 4 pertanyaan data-dead.
- TIDAK ADA gerakan marquee yang terverifikasi — strip berulang ditampilkan; gerakan adalah implementasi CSS, bukan klaim teramati.
- TIDAK ADA isi halaman Services / Methodology / Sectors / Strategy / Network / About Us / Kern & Measure / Contact (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA efek klik dropdown nav, "Get a quote", "Our Services" / "Our Methodology", "Read more", tombol Explore, "Ask Mindy", "Read More Articles", "Accept all" / "Reject all" / "Settings", "Get your quote in 48 hours" / "Or book a call" / "Send me the checklist" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.

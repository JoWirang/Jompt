# Laporan Beda — Stackline 19

- **URL:** https://stackline19.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md) + replika-readily-ai-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://stackline19.example) dengan halaman kedua About (https://stackline19.example) sebagai view terpisah dalam satu file.
- Semua teks di build disalin verbatim dari laporan: judul tab, header/nav, hero (eyebrow, heading tiga baris dengan italic, sub-teks, tombol, mock-up dashboard + kartu "AI Regulatory Brief" / "Regulatory Change 2.3%" / "Policy P-112 updated"), strip logo (8 logo), "Compliance, handled." (diagram tiga kolom + tombol kartu + 4 tab + tampilan "04 Audit Review" dengan kartu case-file), "Built for every corner of compliance" (5 tab workflow + "Utilization Management" + 5 fitur), "All connected. No spreadsheets." (dengan coretan di "spreadsheets"), "Monitoring that never stops" (label "MONITORING" + awal sub-heading yang terbaca), "Everything you need to run compliance" (6 kartu), FAQ (5 pertanyaan, semua tertutup), CTA penutup "Ready when you are.", footer (panel krem/beige, "© 2026 Stackline 19. All rights reserved.", paragraf, 5 kolom), halaman About ("About" + "We help healthcare compliance teams stay audit-ready.", "OUR STORY" + "Freedom from manual compliance work" + statistik "25 million" / "46", "TEAM" / "Leadership" 7 orang, "JOIN US" / "Build better tools for healthcare." + "View open roles", "INVESTORS" 3 logo).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Mock-up dashboard hero | Gambar mock-up dashboard lebar di latar pucat | Panel teks terstruktur (panel kiri "Stackline 19", area tengah "Good morning, Elena…", panel kanan "Regulatory Changes") dengan semua teks verbatim | Tanpa aset eksternal; teks disalin persis, tata letak panel direpresentasikan sebagai teks. |
| 2 | Caption abu kecil di bawah gambar dashboard hero | Terlalu kecil untuk dibaca — BELUM TERAMATI | Baris catatan "Caption di bawah gambar dashboard — terlalu kecil untuk dibaca di screenshot (BELUM TERAMATI)." | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 3 | Tampilan langkah 01–03 di seksi "Compliance, handled." | Gambar besar/konten di bawah baris tab untuk langkah 01, 02, 03 tidak tertangkap di laporan | Panel langkah 01–03 menampilkan catatan "Konten tampilan langkah ini … tidak tertangkap … — BELUM TERAMATI." | Tidak ada konten yang dikarang untuk langkah 01–03. |
| 4 | Tampilan langkah 04 "Audit Review" | Heading "Stop hunting for evidence." + teks + tombol "Try Audit Review" / "Learn more" + kartu case-file "UM-105", "UM-212", "Case File 1", "UM-318", "RPT-04", "PROC-030" + label/chip "Assessing" | Panel langkah 04 menampilkan semua teks dan kartu verbatim | Sesuai spek. |
| 5 | Klik tab langkah 01–04 | Perilaku klik tab TIDAK diuji — yang teramati adalah perubahan saat scroll dan lompatan saat klik "Product" | Tab bisa diklik untuk berpindah langkah (representasi dari baris tab); scroll juga memajukan langkah 01 → 04 | Perilaku klik adalah representasi, bukan hasil pengujian — dicatat di sini, bukan diklaim teramati. |
| 6 | Klik "Product" di header | Melompat ke tampilan "04 Audit Review" | Klik "Product" membuka view homepage, scroll ke seksi, dan mengaktifkan langkah 04 | Sesuai pengamatan. |
| 7 | Gambar langit "All connected. No spreadsheets." | Gambar langit biru layar penuh (langit biru terang, awan putih, bukit hijau di bawah), pinned-scroll | Panel biru muda dengan bukit hijau (bentuk CSS) + heading putih + coretan di "spreadsheets" + tombol "Learn more" | Tanpa aset eksternal; foto langit diganti panel warna deskriptif. |
| 8 | Dua paragraf kecil di gambar langit | Terlalu kecil untuk dibaca — BELUM TERAMATI | Baris catatan "Dua paragraf kecil … terlalu kecil untuk dibaca … (BELUM TERAMATI)." | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 9 | Screenshot dashboard monitoring | Screenshot lebar dashboard monitoring di bawah heading; isi detail TIDAK tertangkap | Panel teks "Screenshot lebar dashboard monitoring (isi detail tidak tertangkap di laporan — BELUM TERAMATI)" | Tanpa aset eksternal; isi tidak dikarang. |
| 10 | Sub-heading "Monitoring that never stops" | Terpotong di tampilan otomatis — hanya awal yang terbaca | Hanya awal yang terbaca yang dikutip + catatan bahwa sisanya BELUM TERAMATI | Tidak dilengkapi. |
| 11 | Tengah paragraf cerita About | Terpotong di tampilan otomatis | Hanya bagian yang tertangkap yang dikutip + catatan BELUM TERAMATI | Tidak dilengkapi. |
| 12 | Gambar lebar About (langit + lembaran kertas) | Gambar lebar langit biru dengan awan putih dan lembaran kertas putih kecil dan satu lembar hijau mengambang | Panel teks deskriptif | Tanpa aset eksternal. |
| 13 | Foto headshot tim (7 orang) | Foto headshot masing-masing | Panel "Foto headshot" di tiap kartu | Tanpa aset eksternal. |
| 14 | Gambar bukit hijau/awan di bawah CTA + gambar partikel/bukit hijau di footer | Gambar lebar bukit hijau/awan; gambar partikel/bukit hijau di sudut bawah panel footer | Panel teks deskriptif | Tanpa aset eksternal. |
| 15 | FAQ accordion | 5 pertanyaan semua tertutup; jawaban tidak terlihat; tombol tidak diklik | 5 pertanyaan ditampilkan dengan tombol "+", tidak berfungsi (data-dead); catatan bahwa jawaban BELUM TERAMATI | Jawaban tidak dikarang. |
| 16 | Tab workflow 02–05 ("Claims", "Appeals & Grievances", "Fraud, Waste & Abuse", "Network Adequacy") | Tidak diklik — isi tampilannya BELUM TERAMATI | Tab ditampilkan, tidak berfungsi (data-dead); hanya tampilan "Utilization Management" yang ditampilkan | Isi tab lain tidak dikarang. |
| 17 | Dropdown "Resources" / "Company" | Tidak dibuka — isinya BELUM TERAMATI | Link ditampilkan dengan chevron, tidak berfungsi (data-dead) | Isi tidak dikarang. |
| 18 | Tombol "Book a Demo" / "Watch the Platform" / "Try Audit Review" / "Learn more" / "Explore UM workflows" / "View open roles" / tombol kartu diagram | Ditampilkan; tidak diklik / tidak diuji — BELUM TERAMATI | Ditampilkan, tidak berfungsi (data-dead) | Perilaku tidak dikarang — BELUM TERAMATI. |
| 19 | Link footer + "Login" | Ditampilkan; tidak diklik — BELUM TERAMATI | Ditampilkan, tidak berfungsi (data-dead) — kecuali "About" di footer yang membuka view About | "About" membuka view About adalah representasi (halaman About memang ada sebagai view terpisah); isi link lain tidak dikarang. |
| 20 | Warna | Latar putih, teks nyaris hitam, aksen hijau terang, hijau gelap (CTA), footer krem/beige pucat, langit biru terang, tombol kuning "View open roles" | Nama warna CSS deskriptif saja (white, black, dimgrey, grey, lightgrey, whitesmoke, limegreen, darkgreen, green, beige, lightblue, lightgreen, yellow) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 21 | Header sticky | Header tetap terlihat saat scroll | position: sticky di build | Sesuai spek. |
| 22 | Judul tab | Homepage "Stackline 19 \| AI Healthcare Compliance for Managed Care"; About "About \| Stackline 19" | Judul tab build berganti sesuai view (homepage / About) | Sesuai spek. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA popup — tidak ditambahkan.
- TIDAK ADA cookie banner — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA alamat email atau nomor telepon — tidak ditambahkan (tidak ditampilkan di situs).
- TIDAK ADA form yang diisi — tidak ada form di situs ini.
- TIDAK ADA sign-in / login (link "Login" ada tapi tidak diklik).
- TIDAK ADA transaksi / pembelian.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Caption hero, dua paragraf kecil di gambar langit, sisa paragraf "Monitoring that never stops", isi screenshot dashboard monitoring, tengah paragraf cerita About, kelima jawaban FAQ.
- Konten tampilan langkah 01–03 di seksi "Compliance, handled." (gambar besar di bawah baris tab).
- Isi tampilan tab workflow 02–05, isi dropdown "Resources" / "Company", dan isi di balik tombol "Book a Demo" / "Watch the Platform" / "Try Audit Review" / "Learn more" / "Explore UM workflows" / "View open roles" / tombol kartu diagram / link footer / link "Login".
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build; kecepatan pinned-scroll di build adalah pilihan representasi, bukan klaim durasi asli).

## 5. KESIMPULAN

- Build mereplika homepage + halaman About dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: mock-up dashboard, gambar langit, screenshot monitoring, foto headshot, dan gambar bukit diganti panel/teks deskriptif; konten langkah 01–03 yang tidak tertangkap di laporan tidak dikarang.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.

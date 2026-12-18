# Laporan Beda — Kestrel Works One

- **URL:** https://kestrelworksone.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md) + replika-alethia-earth-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://kestrelworksone.example) SEPERTI YANG TERLIHAT: layar loading hitam penuh dengan logo kecil putih berbentuk daun heksagonal di tengah — satu-satunya tampilan homepage yang terverifikasi visual di kedua load. Seluruh teks homepage hanya dari teks halaman (spek §12, 0 di build). Halaman kedua aMRV (https://kestrelworksone.example) masuk sebagai view terpisah yang ter-render normal: hero "Atmospheric MRV", "THE RESULT", tiga pilar, tabel live-reading, "HOW DOES AMRV WORK?" (04, 03, 02, 01), "Legacy MRV Frameworks Leave Too Much to Chance.", "BENEFITS" (01–05), dan footer (lokasi Port Ellery + Valmarin).
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Homepage | Layar loading hitam + logo daun heksagonal putih kecil di tengah; tidak pernah hilang di kedua load | Layar hitam penuh dengan logo daun heksagonal (bentuk CSS: heksagon putih + daun) di tengah; tombol "Lihat halaman aMRV" di bawah logo membuka view aMRV | Replika = keadaan yang terlihat (preseden an earlier case batch 15, another case batch 26). Tombol ke aMRV adalah navigasi antar-view build, bukan elemen situs asli — dicatat di sini. |
| 2 | Teks homepage | Seluruh teks homepage hanya dari teks halaman (hero, THE PROBLEM, THE SCALE OF THE PROBLEM, THE RESULT, THE OUTCOME, THE SCIENCE, CASE STUDIES, NEWS & MEDIA, penutup) — TIDAK PERNAH terlihat visual | 0 di build — tidak ada satu pun teks homepage di build | Sesuai perlakuan §12: konten yang tidak pernah terlihat visual tidak dibangun. |
| 3 | Header/nav homepage | Wordmark "Kestrel Works One", "SOLUTIONS", "OUR TECH", "COMPANY", "RESOURCES", "LET’S TALK" — dari teks halaman, tidak pernah terlihat visual | Tidak ada header di view loader | Tidak dibangun dari teks halaman yang tidak terlihat. |
| 4 | Header di view aMRV | Nav situs ("SOLUTIONS", "OUR TECH", "COMPANY", "RESOURCES", "LET’S TALK") dari teks halaman; halaman aMRV ter-render normal | Header ditampilkan di view aMRV dengan link data-dead | Nav adalah nav situs yang sama dari teks halaman; halaman aMRV ter-render normal sehingga headernya termasuk tampilan halaman itu. |
| 5 | Foto cakram sensor (aMRV) | Foto tumpukan cakram sensor gelap | Panel deskriptif ("[foto: tumpukan cakram sensor gelap]") | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 5 | Baris "1.4 G" | Hanya terbaca "1.4 G" seperti diekstrak — sisanya tidak terbaca | Hanya di spek §12; tidak di build | Tidak dilengkapi. |
| 6 | Langkah HOW DOES AMRV WORK | Bernomor tidak berurutan seperti ditampilkan (04, 03, 02, 01) | Urutan 04, 03, 02, 01 dipertahankan persis | Urutan tidak diubah. |
| 7 | Kontradiksi frekuensi | "Sensor-based observation updated every 10 seconds" (homepage) vs "10x per second" dan "every 30 minutes" (aMRV) | Kedua sisi dicatat di spek §12; di build aMRV tampil "every 10 seconds" (pilar), "10x per second" (langkah 01), "every 30 minutes" (langkah 02) | Tidak direkonsiliasi. |
| 8 | Typo asli | "PREASSURE" (S ganda), "KES TREL" (dengan spasi), "aMRV isn’t Just Better —It’s the Benchmark" (tanpa spasi sebelum "It’s"), "0.4 tco2e" vs "-4.3 tCO₂E", "Made by ++" | "PREASSURE" dipertahankan di build aMRV; typo lain hanya di spek §12 (teks homepage tidak di build) | Typo tidak diperbaiki. |
| 9 | Warna | Loader hitam + logo putih; halaman aMRV latar hitam, heading putih, pill hijau pucat, body putih-abu | Nama warna CSS deskriptif saja (black, white, palegreen, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 10 | Harga | TIDAK ADA harga di mana pun di situs | Tidak ada harga di build | Tidak dikarang. |
| 11 | Banner cookie | Tidak ada banner cookie yang terlihat (loader menutupi viewport) | Tidak ada banner cookie di build | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA satu pun teks homepage di build — seluruh teks homepage hanya di spek §12 (teks halaman, tidak pernah terlihat visual).
- TIDAK ADA warna atau tipografi homepage — tidak terverifikasi visual, tidak dikarang.
- TIDAK ADA header/nav homepage di build — dari teks halaman, tidak pernah terlihat visual.
- TIDAK ADA kelanjutan baris "1.4 G" — hanya sampai titik terbaca.
- TIDAK ADA efek klik "LET’S TALK", dropdown nav, "Read the case study", "Read more", "Explore the case studies", "Explore news & media", dan link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.

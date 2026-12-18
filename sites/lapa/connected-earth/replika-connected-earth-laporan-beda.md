# Laporan Beda — PulseGrid West

- **URL:** https://pulsegridwest.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-23-lapa (laporan-inspeksi-batch-23.md) + replika-connected-earth-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://pulsegridwest.example) sebagai single-page app dengan panel samping About "ORIGINS" sebagai view dalam file yang sama (tombol "About" membuka panel; "Close" (X) menutupnya; URL tidak berubah).
- Semua teks di build disalin verbatim dari laporan: header ("PulseGrid West" / "Language separates us." / "Sound connects us." + "About" / "Record" / "Chain"), hero ("Earth, Recorded" + "PulseGrid West" / "A FIELD RECORDING ARCHIVE" + 14 tile negara + tombol "Play" tiap tile), "EXPLORE" (teks lengkap), "THIS MORNING" (kedua versi baris), "DISCOVER" (filter "ALL", "NATURE", "AMBIENCE", "INDUSTRY", "CHAINS", "Search", "List view", "Grid view" + 6 entri bernomor lengkap + 11 judul typo), footer ("A living archive of the world's sounds." + "LIVE" + hitungan kedua load + "PulseGrid West" raksasa + "©2026CONNECTED EARTH. ALL RIGHTS RESERVED." tanpa spasi setelah "©2026" + "MADE WITH LOVE BY 1042 STUDIO"), panel "ORIGINS" ("Why This Exists" + "ON SOUND" + "A LIVING ARCHIVE" + penutup Lee Black / 1042 Studio + "You sound is the source."), bar player persisten ("BROADCAST / AMBIENT" + "EARTH RADIO" + nama track + waveform + "Play" + "Skip").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Globe hero bertitik | Globe bertitik di tengah, tile negara mengorbit dalam busur; globe muncul setelah jeda singkat (hero abu pucat kosong dulu) | Lingkaran dengan pola titik (radial-gradient) + 14 tile negara yang mengorbit lewat animasi rotasi CSS; globe langsung tampil (tanpa jeda kosong) | Tanpa aset eksternal; globe direpresentasikan sebagai lingkaran berpola titik. Jeda render singkat tidak direplika. |
| 2 | Baris "THIS MORNING" | Berganti antar load: load 1 "The archive breathed. Stillness sounds dissolved borders between places." (dengan "Stillness" digarisbawahi); load 2 "The longest recording runs 1:03. Every second was worth capturing." | Salah satu dari kedua versi dipilih acak tiap load (JS); kedua versi ada di file + catatan di bawahnya | Kedua versi dipertahankan; pemilihan acak adalah representasi pergantian antar load, bukan perilaku yang terverifikasi persis. |
| 3 | Track yang diputar di bar player | Pertama "FERRY TERMINAL — AKER BRYGGE, NORWAY · MOVEMENT · 3:09 · 37"; setelah reload "STEEL PRESS — FINKENWERDER, GERMANY · FACTORY · 0:34" | Salah satu dari kedua track dipilih acak tiap load (JS) | Kedua versi dipertahankan; pemilihan acak adalah representasi pergantian saat reload. |
| 4 | Daftar "DISCOVER" | Bernomor 232 turun ke 001; hanya 6 entri bernomor lengkap + 11 judul typo yang tertangkap di laporan | 6 entri bernomor lengkap ditampilkan sebagai baris + 11 judul typo sebagai daftar teks + catatan bahwa entri lain BELUM TERAMATI | Entri lain tidak dikarang; daftar tidak dibuat seolah-olah lengkap 232 baris. |
| 5 | Hitungan footer | Load 1 "232 RECORDINGS" / "50 COUNTRIES"; load 2 "30 RECORDINGS" / "20 COUNTRIES"; daftar bernomor 001–232 | Kedua versi ditampilkan sekaligus dengan label load + catatan kontradiksi | Kedua versi dipertahankan, tidak direkonsiliasi. |
| 6 | Durasi/kategori "FERRY TERMINAL" | Bar player 3:09 / MOVEMENT vs daftar "DISCOVER" 0:47 / AMBIENCE | Entri daftar menampilkan "AMBIENCE·0:47"; bar player menampilkan "MOVEMENT · 3:09" (salah satu versi acak) + catatan kontradiksi di spek | Kedua versi dipertahankan di tempatnya masing-masing, tidak direkonsiliasi. |
| 7 | Bagian bawah panel About | "EARTH RADIO", "A DIFFERENT KIND OF NETWORK", "ONE RECORDING AT A TIME" — hanya fragmen terpotong ("Ambient Radio transforms those same recordings into evolving soundscapes that never repeat in exactl…") | Heading ketiga bagian ditampilkan dengan penanda "BELUM TERAMATI" + fragmen terpotong persis seperti spek | Fragmen tidak dilengkapi. |
| 8 | Panel "Record" / "Chain" | Tidak dibuka — isinya BELUM TERAMATI | Tombol diberi data-dead (tidak membuka apa-apa) | Isi panel tidak dikarang. |
| 9 | Filter "DISCOVER" | "ALL", "NATURE", "AMBIENCE", "INDUSTRY", "CHAINS", "Search", "List view", "Grid view" — tidak diklik | Filter ditampilkan; semua data-dead (tidak mengganti daftar) | Hasil filter BELUM TERAMATI. |
| 10 | Tombol "Play" / "Add to chain" / "Skip" | Tidak diklik — fungsinya BELUM TERAMATI | Semua data-dead (tidak memutar apa-apa) | Tidak ada audio yang diputar; fungsi tidak dikarang. |
| 11 | Warna | Latar abu-hijau pucat, teks nyaris hitam, headline gradasi gelap ke pucat, aksen merah-oranye | Nama warna CSS deskriptif saja (gainsboro, darkslategray, dimgrey, lightgrey, darkgrey, white, black, orangered) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA banner cookie — tidak ditambahkan.
- TIDAK ADA popup — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA login / sign-in — tidak ditambahkan.
- TIDAK ADA halaman kedua dengan URL berbeda — tidak ditambahkan (single-page app).

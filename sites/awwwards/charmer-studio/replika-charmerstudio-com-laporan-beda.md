# Laporan Beda — Note & Type

- **URL:** https://notetype.example (redirect ke https://notetype.example)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-27-awwwards (laporan-inspeksi-batch-27.md) + replika-charmerstudio-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://notetype.example) sebagai view utama + halaman Studio (https://notetype.example) sebagai view terpisah dalam satu file, dibuka lewat link "Studio" di nav atas.
- Semua teks di build disalin verbatim dari laporan: preloader ("Note & Type" + "LOADING" + "0%"), header ("Work, Studio, Contact" / "LIST" / "GRID" / pill "RU"), 7 proyek layar penuh (Heron Voyages, Zephyr Group, Glimmer, Beyond The Arena, Percepta, Crystal Group, Hangar Museum), seksi "ARCHIVE" (7 nama; hanya "Vektor Corp" dengan tag "BRAND, STRATEGY, DIGITAL DESIGN" dan "(2025)"), wordmark raksasa "Note & Type" + tombol "WORK WITH US", footer ("We Build Impact Through Design." + "DEVELOPED BY MILA SOREN" + "Note & Type © 2010–2026"), dan halaman Studio lengkap ("From Vision to Value." + 5 blok Capabilities + 4 Principles + Awards 2024–2026 + "SHOW MORE").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Preloader | Preloader off-white, wordmark "Note & Type" gelap besar, kiri bawah "LOADING" + "0%"; teks halaman lalu "100%"; bertahan di "0%" beberapa detik | Preloader menghitung 0% → 100% lalu memudar ke homepage | Hitungan naik dipertahankan; kecepatan hitungan adalah implementasi, bukan durasi teramati. |
| 2 | Foto proyek | Foto full-bleed asli (pesisir + kapal pesiar, gedung putih + mobil sport, stadion, wajah wanita, mobil merah, bentuk 3D oranye-merah) | Panel deskriptif dengan teks "[Foto full-bleed: …]" | Tanpa aset eksternal; isi foto dideskripsikan, bukan direproduksi. |
| 3 | Proyek meluncur naik | Proyek berikutnya meluncur naik menutupi yang sebelumnya saat scroll; judul besar membesar dan bergerak saat tertutupi | Section proyek position sticky (top: 0) sehingga proyek berikutnya menutupi yang sebelumnya; judul membesar sedikit via JS saat tertutupi | Model interaksi dipertahankan; besaran skala adalah implementasi. |
| 4 | Pill "EXPLORE →" di "Percepta" dan "Crystal Group" | TIDAK tercatat terlihat di area ini (tidak ada di laporan) | Tidak ada pill di kedua section itu | Sesuai spek §11 — tidak ditambahkan. |
| 5 | Daftar Archive terpotong | Daftar terpotong di tepi bawah viewport di screenshot — baris terakhir yang terlihat adalah "Norr" | Daftar lengkap 7 nama tampil sekaligus, dengan catatan bahwa di screenshot aslinya terpotong di "Norr" | Nama-nama di bawah "Norr" tercatat dari teks halaman; build menampilkan daftar lengkap dengan catatan. |
| 6 | "GRID" / "EN" | "GRID" hanya ada di teks halaman (tidak terlihat di screenshot); "EN" tidak terlihat (hanya "RU" yang terlihat) | Toggle menampilkan "LIST" / "GRID" dan pill menampilkan "RU" saja | "GRID" ditampilkan sebagai bagian dari toggle karena ada di teks halaman; "EN" TIDAK ditampilkan (tidak terlihat). Keduanya data-dead. |
| 7 | Wordmark raksasa "Note & Type" | Outline / metalik, abu gelap; meluncur naik ke tampilan di dekat footer | Wordmark abu gelap yang memudar + meluncur naik saat masuk viewport (IntersectionObserver) | Perilaku dipertahankan; efek outline/metalik diganti warna abu gelap (tanpa aset). |
| 8 | Halaman Studio — strip gambar | Strip tiga gambar proyek kecil di kiri bawah dengan wordmark "Note & Type" hitam di sampingnya | Tiga panel deskriptif "[Gambar proyek kecil N]" + wordmark "Note & Type" | Tanpa aset eksternal; isi gambar dideskripsikan. |
| 9 | "Branding" tanpa titik | Deskripsi "Branding" tanpa titik di akhir, seperti ditampilkan | Ditampilkan tanpa titik persis seperti aslinya | Typo asli dipertahankan. |
| 10 | Warna | Latar off-white / abu pucat; pink / beige pucat; pill gelap | Nama warna CSS deskriptif saja (whitesmoke, lightgrey, mistyrose, dimgrey, black) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | TIDAK ADA harga di mana pun | Tidak ada harga di build | Tidak dikarang. |
| 12 | Banner cookie | TIDAK ADA banner / popup cookie | Tidak ada banner cookie di build | Tidak ditambahkan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi halaman "Contact" — tidak dibuka saat observasi.
- TIDAK ADA isi halaman proyek individual (Heron Voyages, Zephyr Group, Glimmer, Beyond The Arena, Percepta, Crystal Group, Hangar Museum, Vektor Corp, Plakat Daily, Norr, Primer, Trade Media, Northbank, Plakat) — hanya nama-namanya di homepage / Archive.
- TIDAK ADA efek klik "Work", "Contact", "EXPLORE →", "WORK WITH US", item Archive, link footer, dan tombol "SHOW MORE" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA tag untuk item Archive selain "Vektor Corp" — tidak dikarang.
- TIDAK ADA pill "EN" — tidak terlihat di screenshot.
- TIDAK ADA harga, banner cookie, atau login — tidak dikarang.

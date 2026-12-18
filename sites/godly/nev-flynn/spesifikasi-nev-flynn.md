# SPESIFIKASI REPLIKA — Civic Academy Lab

- URL: https://civicacademylab.example (tidak ada redirect yang teramati)
- JENIS SITUS: TIDAK DAPAT DIOBSERVASI — situs hanya mengembalikan halaman error server di kedua environment
- Tanggal observasi: 27 Nov 2026 (18:05–18:07 +03)
- Catatan: situs ini dibangun sebagai NOTE PAGE ONLY. WAJIB diganti seluruhnya jika observasi Civic Academy Lab yang sebenarnya berhasil.

## §1. IDENTITAS

- Nama situs: Civic Academy Lab
- URL: https://civicacademylab.example (tidak ada redirect)
- Judul tab homepage: "500: Internal Server Error"
- Judul tab sub-page: "404: This page could not be found"
- Bahasa: Inggris (hanya teks error browser/server).
- Jenis: TIDAK DIKETAHUI — tidak ada konten situs yang pernah terlihat.

## §2. PETA SITUS

- / (homepage) — ERROR 500. Halaman putih polos: "500" di kiri pembatas vertikal tipis, "Internal Server Error." di kanan. Itu seluruh halaman yang terlihat.
- /pricing — ERROR 404. Halaman putih polos: H1 "404", "This page could not be found."
- /about — ERROR 404. Sama seperti /pricing.
- /blog — ERROR 404. Sama seperti /pricing.
- /contact — ERROR 404. Sama seperti /pricing.
- /careers — ERROR 404. Sama seperti /pricing (di Environment 1 hanya /careers yang terkonfirmasi screenshot; empat lainnya page-view text saja, bentuknya identik).

## §3. PALET WARNA

- Putih: latar halaman error (perkiraan #FFFFFF).
- Hitam/abu-abu gelap: teks error (perkiraan #111111).
- Tidak ada warna merek yang teramati.

## §4. HEADER

- TIDAK ADA header di halaman error mana pun — tidak ada logo, navigasi, pencarian, akun, atau header lain yang dirender.

## §5. URUTAN SECTION HOMEPAGE

- TIDAK ADA section. Homepage hanya menampilkan halaman error 500. Tidak ada hero, section, atau footer yang pernah dirender di posisi scroll mana pun.

## §6. HARGA & STATISTIK

- TIDAK ADA harga atau statistik yang terlihat.

## §7. DETAIL HOMEPAGE

- Homepage (Environment 1, 18:05–18:06 +03; Environment 2, 18:06–18:07 +03 — hasil identik): halaman putih polos dengan, di tengah, "500" di kiri pembatas vertikal tipis dan "Internal Server Error." di kanan. Itu seluruh halaman yang terlihat. Terkonfirmasi screenshot di load awal, setelah reload, dan saat kembali ke homepage (Environment 2; di Environment 1 screenshot load akhir juga mengonfirmasinya).
- Browser melaporkan 0 gambar HTML decoded, 0 pending, dan 0 tidak tersedia di homepage.
- Wadah error (error container) terdaftar sebagai bisa diklik di tampilan halaman, tetapi tidak ada teks tombol atau tautan yang terlihat, dan tidak ada yang diklik, sehingga tidak ada tujuan yang terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage: halaman error 500 "Internal Server Error" | Load | Homepage mengembalikan 500 di KEDUA environment: halaman putih polos dengan "500" di kiri pembatas vertikal tipis dan "Internal Server Error." di kanan, terkonfirmasi screenshot di load awal, setelah reload, dan saat kembali ke homepage | Tidak ditiming | Terverifikasi |
| 2 | Kelima sub-page: halaman error 404 "This page could not be found." | Load | Kelima sub-page (/pricing, /about, /blog, /contact, /careers) mengembalikan 404 dengan layout putih polos yang sama di kedua environment; di Environment 2 semuanya terkonfirmasi screenshot | Tidak ditiming | Terverifikasi |
| 3 | Reload homepage: tidak ada perubahan | Load | Setelah reload (sekali di tiap environment), URL, judul tab, dan teks yang terlihat identik: "500: Internal Server Error" dengan layout error putih polos yang sama | Tidak ditiming | Terverifikasi |
| 4 | Konten homepage Civic Academy Lab (navigasi, hero, section, footer) | Load | Tidak ada konten homepage yang pernah legible di screenshot di kedua environment — situs hanya mengembalikan halaman error server | Tidak ditiming | BELUM terverifikasi |
| 5 | Konten sub-page (pricing/about/blog/contact/careers) | Load | Tidak ada konten sub-page yang pernah legible di screenshot di kedua environment — semuanya hanya halaman error 404 | Tidak ditiming | BELUM terverifikasi |
| 6 | Announcement bar | Load | Tidak ada announcement bar yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 7 | Header / navigasi | Load | Tidak ada header yang dirender — tidak ada logo, navigasi, pencarian, akun, atau header lain | Tidak ada | TIDAK ada |
| 8 | Hero copy | Load | Tidak ada hero — satu-satunya heading level-1 di halaman error adalah "500" (homepage) dan "404" (sub-page) | Tidak ada | TIDAK ada |
| 9 | Harga | Load | Tidak ada harga yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 10 | Loader / spinner | Load | Tidak ada loader yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 11 | Cookie dialog / consent banner | Load | Tidak ada cookie banner, consent dialog, atau pop-up yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 12 | Gambar HTML | Load | Browser melaporkan 0 gambar HTML decoded, 0 pending, dan 0 tidak tersedia di homepage dan di tiap sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 7 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Tidak ada tombol atau tautan yang legible di halaman error mana pun; tidak ada yang diklik.
- Reload homepage sekali di tiap environment: tidak ada perubahan (URL, judul tab, dan teks terlihat identik).
- Scroll sebelum reload juga tidak menghasilkan perubahan, karena tidak ada konten homepage yang bisa di-scroll untuk diungkap.
- Tidak ada loader, cookie dialog, atau pop-up.

## §9. SUBPAGE

- /pricing: URL diminta/akhir https://civicacademylab.example (tidak ada redirect); judul tab "404: This page could not be found"; H1 "404"; copy atas "This page could not be found."; tidak ada tombol/tautan yang legible di atas.
- /about: URL diminta/akhir https://civicacademylab.example (tidak ada redirect); judul tab "404: This page could not be found"; H1 "404"; copy atas "This page could not be found."; tidak ada tombol/tautan yang legible di atas.
- /blog: URL diminta/akhir https://civicacademylab.example (tidak ada redirect); judul tab "404: This page could not be found"; H1 "404"; copy atas "This page could not be found."; tidak ada tombol/tautan yang legible di atas.
- /contact: URL diminta/akhir https://civicacademylab.example (tidak ada redirect); judul tab "404: This page could not be found"; H1 "404"; copy atas "This page could not be found."; tidak ada tombol/tautan yang legible di atas.
- /careers: URL diminta/akhir https://civicacademylab.example (tidak ada redirect); judul tab "404: This page could not be found"; H1 "404"; copy atas "This page could not be found."; tidak ada tombol/tautan yang legible di atas.
- Tidak ada redirect di sub-page mana pun. Tidak ada announcement bar, header, hero copy, harga, loader, cookie dialog, atau pop-up yang terlihat di atas sub-page mana pun.

## §10. FOOTER

- TIDAK ADA footer di halaman error mana pun.

## §11. ALUR (FLOW)

- Pengunjung membuka https://civicacademylab.example → halaman error 500 → reload → halaman error 500 yang sama → membuka /pricing, /about, /blog, /contact, /careers langsung → masing-masing halaman error 404 yang sama.
- Tidak ada tombol, tautan, atau kontrol yang diklik saat observasi.

## §12. YANG BELUM PASTI

- SEGALA SESUATU tentang situs Civic Academy Lab itu sendiri: konten homepage, navigasi, hero, pricing, copy section, footer, dan apa pun di luar halaman error. Tidak ada yang pernah legible di screenshot di kedua percobaan, sehingga tidak ada yang dilaporkan sebagai terverifikasi.
- Tidak ada copy yang terpotong di halaman error yang terlihat, karena hampir tidak ada copy untuk dipotong.
- Tidak ada konten page-text-only — teks error homepage dan kelima sub-page terkonfirmasi legible di screenshot dalam retry Environment 2, bukan hanya page-view text.
- Tidak ada domain alternatif yang disubstitusi, karena tidak ada alamat lain yang terverifikasi sebagai situs Civic Academy Lab yang dimaksud.
- Yang memungkinkan kelanjutan: situs yang berfungsi (homepage saat ini mengembalikan error 500 dan kelima sub-path mengembalikan 404), atau retry di lain waktu setelah situs dirender kembali.
- H1 counts: 1/1/1/1/1/1 (hanya heading halaman error — homepage H1 "500", tiap sub-page H1 "404"). §8A: 3V / 2B / 7X.

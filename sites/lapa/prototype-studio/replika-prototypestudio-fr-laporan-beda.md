# Laporan Beda — Henrik Solberg One

- **URL:** https://henriksolbergone.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-23-lapa (laporan-inspeksi-batch-23.md) + replika-prototypestudio-fr-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://henriksolbergone.example) dengan halaman arsip Works (https://henriksolbergone.example) sebagai view terpisah dalam satu file (navigasi "WORKS" berpindah ke view arsip; footer identik di kedua view).
- Semua teks di build disalin verbatim dari laporan: header ("Henrik Solberg One" + "WORKS we've DONE" / "ABOUT" / "CONTACT" / "IG / YT"), hero (counter "60/100" → "99/100"), intro ("Henrik Solberg One is a film production company" + paragraf lengkap dengan "strength" digarisbawahi script dan "film production" dicoret), "A GLIMPSE OF OUR WORK" (11 proyek "01/11"–"11/11": "DOLCE & GABBANA" / "BACCARAT" / "BEAU MAGAZINE" / "BOLL & BRANCH" Spring / "BOLL & BRANCH" Summer / "CHRISTOFLE" / "GUERLAIN" / "HERMÈS" / "LUTRON" / "MIU MIU" / "VAN CLEEF & ARPELS"), "AT YOUR SERVICES" ("01 Branding" / "02 Creative" / "03 Production" / "04 Post-production"), "LET'S CRAFT YOUR PROJECT TOGETHER" (tombol "Contact us" + "Play Reel 2025"), footer ("CGV" / "LEGALS" / "CREDITS" / "WORKS" / "ABOUT" / "CONTACT"), arsip Works (filter "ALL PROJECTS (48)" / "COMMERCIALS (08)" / "CORPORATE (03)" / "COSMETICS (16)" / "EXPERIENCE (01)" / "FASHION (07)" / "LUXURY (10)" / "SAVOIR-FAIRE (10)" + 8 kartu contoh: "DOLCE & GABBANA" / "ATMOSPHERA" / "MIDI HEALTH" / "CHRISTOFLE" / "HERMÈS" / "PRADA" / "LANCÔME" / "BOUYGUES CONSTRUCTION"), banner cookie ("This site uses cookies." + "Accept" / "Preferences").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik serif untuk aksen script).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Video hero autoplay | Video layar penuh: wanita berjalan melewati ladang, lalu scene pantai saat reload (frame berbeda antar load) | Panel deskriptif yang teks framenya berganti berkala antara "wanita berjalan melewati ladang" dan "scene pantai" (interval 6 detik, representasi) | Tanpa aset eksternal; video tidak bisa direplika — frame berganti sebagai teks deskriptif, bukan video yang benar-benar jalan. Interval 6 detik adalah representasi, bukan nilai teramati. |
| 2 | Counter hero "60/100" → "99/100" | Pembacaan scroll/counter di kiri bawah berubah saat halaman di-scroll | Counter dihitung dari posisi scroll (60 + proporsi scroll × 39, dibulatkan) | Representasi perilaku yang teramati; rumus dan nilai antara adalah aproksimasi, bukan nilai teramati. |
| 3 | Daftar proyek scroll ("01/11"–"11/11") | Scrolling mengganti gambar proyek unggulan dan memajukan counter, satu proyek dalam satu waktu | Panel unggulan sticky yang judul/kategori/counter-nya berganti saat baris daftar masuk viewport (IntersectionObserver, ambang 0.5) | Representasi model scroll-driven; ambang 0.5 adalah pilihan build, bukan nilai teramati. Gambar proyek diganti panel still deskriptif. |
| 4 | Foto/video proyek (hero, still unggulan, thumbnail arsip) | Video dan foto nyata (ladang, pantai, still proyek) | Panel berwarna dengan deskripsi sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel. |
| 5 | Video proyek arsip | Tertulis "Unable to play media." di data halaman (nonaktif); thumbnail/still tetap tampil | Tiap kartu menampilkan teks "Still proyek (video: "Unable to play media.")" | Isi video BELUM TERAMATI; teks data halaman dikutip sebagai catatan di kartu. |
| 6 | Transisi halaman Works | Halaman pertama menampilkan layar putih kosong, lalu merender arsip | Pindah view menampilkan overlay putih 400 ms, lalu view arsip | Representasi transisi yang teramati; durasi 400 ms adalah representasi, bukan nilai teramati. |
| 7 | Filter arsip | Filter tampil ("ALL PROJECTS (48)" + 7 kategori); tidak diklik | Ditampilkan sebagai tombol, data-dead; "ALL PROJECTS (48)" aktif, 7 kategori lain abu pucat | Efek klik filter BELUM TERAMATI. |
| 8 | Kontradiksi hitungan arsip | "ALL PROJECTS (48)" vs jumlah kategori 55 vs 47 entri video di data halaman — dicatat kedua sisinya | Ketiga angka tampil di build (filter + catatan di bawah filter) | Tidak direkonsiliasi, sesuai spek. |
| 9 | Kartu proyek arsip selain 8 contoh | Grid panjang kartu proyek; hanya 8 contoh yang tertangkap di laporan | Hanya 8 kartu contoh yang ditampilkan + catatan "kartu proyek lain di grid tidak tertangkap — BELUM TERAMATI, tidak dikarang" | Kartu lain tidak dikarang. Catatan itu adalah catatan build, bukan teks situs asli. |
| 10 | Banner cookie | "This site uses cookies." + "Accept" / "Preferences"; ada di data halaman homepage tapi tidak terlihat di screenshot homepage; terlihat di kiri bawah halaman Works; dibiarkan apa adanya | Banner hanya tampil di view Works (kiri bawah); tombol "Accept" / "Preferences" data-dead | Sesuai observasi: tidak tampil di homepage, tampil di Works, tidak diklik. |
| 11 | Aksen script ("we've", "strength") | Huruf script kecil miring | Keluarga generik serif miring (italic) | Tanpa nama font; aproksimasi gaya script dengan serif miring. |
| 12 | Warna | Latar putih, teks hitam, abu pucat untuk kata filter tidak aktif | Nama warna CSS deskriptif saja (white, black, darkgrey, lightgrey, dimgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 13 | Deskripsi layanan | Tidak tertangkap (daftar layanan hanya tertangkap sebentar saat scrolling) | Hanya 4 nama layanan yang ditampilkan, tanpa deskripsi | Tidak ada deskripsi yang dikarang. |

## 3. YANG TIDAK DIBUAT (sesuai spek)

- Tidak ada deskripsi layanan di seksi "OUR SERVICES" (tidak tertangkap).
- Tidak ada kartu proyek arsip selain 8 contoh yang tertangkap (tidak dikarang).
- Tidak ada halaman "ABOUT" / "CONTACT" / "IG / YT" (tidak dibuka saat observasi).
- Tidak ada efek klik filter arsip, tombol "Play Reel 2025" / "Contact us", atau kartu proyek (BELUM TERAMATI).

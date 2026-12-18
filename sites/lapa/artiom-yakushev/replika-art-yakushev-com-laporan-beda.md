# Laporan Beda — Studio Vesper Plus

- **URL:** https://studiovesperplus.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-art-yakushev-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://studiovesperplus.example) dengan halaman Info (https://studiovesperplus.example) sebagai view terpisah dalam satu file (navigasi "INFO" berpindah ke view Info; footer identik di kedua view).
- Semua teks di build disalin verbatim dari laporan: header ("A" + reversed-R + "HOME WORK INFO CONTACT" + jam live + "YEREVAN"), hero ("Studio Vesper Plus" / "Studio Vesper Plus" + "CREATIVE DIGITAL DESIGNER" + "AR TIOM IS A DIGITAL DESIGNER BASED IN YEREVAN, ARMENIA."), baris intro ("I craft intuitive, visually compelling digital experiences, blending design, emotion, and function to turn bold ideas into reality."), "MY WORKS" / "Featured works 08" (8 baris: AVADIGITAL, ELKRUFF, MAXIMALEGAL, ORTO-M, WHITESTONE, DENDERTY, Studio Vesper Plus V1.0, AVADIGITAL WEB DESIGN), "WHAT I DO" / "Capabilities — 04" (4 kemampuan), band "19-26 ©", footer ("©2026 All Rights Reserved" + "Studio Vesper Plus" + "YEREVAN 12:14 PM" + "CREATIVE DIGITAL DESIGNER / WORKING WORLDWIDE" + "BACK TO TOP"), halaman Info (hero "Info" + "Studio Vesper Plus IS A PASSIONATE DIGITAL DESIGNER BASED IN YEREVAN, ARMENIA." + "FOR INQUIRIES: hello@studiovesperplus.example" + "©2026 ALL RIGHTS RESERVED" + heading body + "(Value)" / "(Approach)" + heading kualitas + kalimat terpotong "fast-mo" + heading proses + "(Process)" + "About process" + "AWARDS & HONORS" + "All (44)" + 15 baris award + kontak).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto portrait kecil miring pengganti huruf "Y" di "Studio Vesper Plus" | Foto portrait kecil miring di tengah baris "Studio Vesper Plus" | Kotak abu miring berlabel "[foto portrait kecil miring]" diikuti "AKUSHEV" | Tanpa aset eksternal; foto diganti panel deskriptif. |
| 2 | Foto phone kecil miring (wallpaper garis bergelombang merah) | Foto phone kecil miring di kanan hero | Panel merah gelap miring berlabel "[foto phone kecil miring — wallpaper garis bergelombang merah]" | Tanpa aset eksternal; foto diganti panel deskriptif. |
| 3 | Portrait profil besar berlampu merah (halaman Info) | Portrait profil besar berlampu merah dari pria botak berkacamata | Panel merah gelap berlabel "[portrait profil besar berlampu merah — pria botak berkacamata]" | Tanpa aset eksternal; foto diganti panel deskriptif. |
| 4 | Foto portrait layar penuh miring dengan coretan cat merah-oranye | Foto portrait layar penuh miring, coretan cat merah-oranye terang di wajah | Panel merah gelap miring berlabel coretan cat + deskripsi foto | Tanpa aset eksternal; foto diganti panel deskriptif. |
| 5 | Tanda reversed-R dalam lingkaran | Tanda reversed-R dalam lingkaran (di tepi kiri dan layar intro) | Karakter "Я" (huruf Cyrillic Ya, bentuk mirip reversed-R) dalam lingkaran ber-border | Aproksimasi glyph; bukan gambar tanda asli. |
| 6 | Jam live di hero | Jam live yang berubah ("12:12 PM" di load 1, "12:14 PM" kemudian) | Jam live JavaScript (zona waktu Asia/Yerevan, update tiap 20 detik); nilai awal 12:12 PM / 12:14 PM sebagai snapshot | Jam adalah data dinamis; nilai di spek adalah snapshot saat observasi. |
| 7 | Footer homepage | Hanya tertangkap dari teks halaman; menekan End tidak mencapai footer di viewport yang terlihat | Footer ditampilkan di akhir kedua view, dengan catatan di bawahnya bahwa footer hanya dari teks halaman | Penempatan visual footer di layar BELUM TERAMATI; teksnya sendiri terverifikasi dari teks halaman dan diulang di halaman Info. |
| 8 | Layar intro hitam | Layar intro hitam dengan "A" pucat raksasa + reversed-R kecil, lalu hero memudar masuk (di kedua load) | Overlay hitam dengan "A" raksasa + "Я" dalam lingkaran, memudar setelah 1,2 detik | Durasi fade di build adalah implementasi, bukan durasi teramati (durasi asli "tidak tercatat"). |
| 9 | Baris intro nge-blur lalu menajam saat scroll | Kalimat nge-blur lalu menajam saat di-scroll | Kalimat mulai blur lalu menajam saat masuk viewport (IntersectionObserver) | Efek direplika; ambang pemicu di build adalah masuk viewport. |
| 10 | Baris Works (00-1 sampai 00-8) | Baris karya; gambar proyek berganti saat di-scroll; efek klik tidak teramati | Baris ditampilkan lengkap dengan label "[gambar proyek berganti saat scroll]"; baris tidak bisa diklik (tidak ada data-dead eksplisit karena baris bukan tautan) | Efek klik BELUM TERAMATI. |
| 11 | Tombol "All (44)" | Tombol "All (44)"; hanya 15 baris terdaftar awalnya | Ditampilkan sebagai tombol data-dead; hanya 15 baris yang ditampilkan + catatan | 29 baris sisanya BELUM TERAMATI. |
| 12 | Tombol "BACK TO TOP" | Tombol "BACK TO TOP" di footer; efek klik BELUM TERAMATI | Ditampilkan sebagai tombol data-dead | Efek klik BELUM TERAMATI. |
| 13 | Link "About process", "Workflow", "FAQ", link sosial | Link ada; isinya BELUM TERAMATI | Ditampilkan sebagai tautan data-dead | Isi di balik link BELUM TERAMATI. |
| 14 | Video di baris award A_05, A_06, A_07, A_09 | Menampilkan "Unable to play media." | Label "Unable to play media." ditampilkan di baris yang bersangkutan | Isi video BELUM TERAMATI. |
| 15 | Warna | Latar hitam, teks putih, aksen cat merah-oranye terang | Nama warna CSS deskriptif saja (black, white, beige, darkred, darkgrey, dimgrey, lightgrey, orangered) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 16 | Harga | TIDAK ADA harga yang ditampilkan di mana pun | Tidak ada harga di build | Sesuai observasi; tidak ada harga yang dikarang. |

## 3. YANG TIDAK DIBUAT (sesuai spek)

- Tidak ada harga di mana pun (tidak terverifikasi / tidak ditampilkan di situs asli).
- Tidak ada banner cookie (tidak ada di situs asli).
- Tidak ada popup (tidak ada di situs asli).
- Tidak ada halaman "HOME" / "WORK" / "CONTACT" (tidak dibuka saat observasi).
- Tidak ada 29 baris award tambahan (hanya 15 dari 44 yang tertangkap).
- Tidak ada kelanjutan kalimat "fast-mo" (terpotong di tengah kata).

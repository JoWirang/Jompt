# Laporan Beda — Cairn Provisions 32

- **URL:** https://cairnprovisions32.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md) + replika-maticrobots-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://cairnprovisions32.example) dengan halaman kedua Reviews / "Wall of Love" (https://cairnprovisions32.example) sebagai view terpisah dalam satu file.
- Semua teks di build disalin verbatim dari laporan: judul tab, bar pengumuman + countdown, garis cookie tipis, header/nav, hero (kicker, heading, sub-teks, harga, tombol, rating), strip pers "As featured in" (10 logo), "HIGHLIGHTS" (4 item), "Talk to Cairn Provisions 32", "Eyes up high", 3 kartu "Cleans where others can’t reach.", 4 kartu review homepage + kartu "Serene", "Meet Cairn Provisions 32’s newest family member." / "Pets", 3 kartu blog (judul + kategori + tanggal), CTA penutup "Starting at $1,095", footer (field email, "(Sadly, we can’t clean your junk folder.)", metode pembayaran, 5 kolom, "Country: United States (USD)", counter live), heading + 9 award Wall of Love, "Notes from Cairn Provisions 32 owners" + 4 tab filter, 24 kartu review Wall of Love, banner cookie, popup "FALL SWEEPSTAKES".
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto hero | Foto besar robot Cairn Provisions 32 putih di lantai kayu di ruang tamu terang dengan sofa dan anjing + foto kecil wanita dengan anjing | Panel teks deskriptif ("Foto hero" + deskripsi isi foto) | Tanpa aset eksternal; deskripsi foto ditulis sebagai teks (bukan foto asli). |
| 2 | Countdown Black Friday | Live, berdetak (6d 00:52:23 → 6d 00:51:44 selama kunjungan; data live 26 Nov 2026, sudah berubah) | Berdetak mundur dari nilai yang tertangkap (6d 00:52:23) | Representasi animasi; nilai awal = nilai yang tertangkap. Tidak diklaim masih berlaku. |
| 3 | Strip logo pers / strip award | Logo/award nyata di-scroll horizontal | Strip teks (nama logo/award) yang di-scroll horizontal dengan animasi CSS; tiap daftar diduplikasi agar animasi berulang | Tanpa aset eksternal; nama-nama disalin verbatim. Kecepatan scroll di build adalah pilihan representasi (durasi tidak tercatat). |
| 4 | Counter live | Counter live ("over 740 million SQ FT CLEANED", "over 106 thousand WEEKENDS SAVED") | Nilai yang tertangkap ditampilkan sebagai teks statis | Angka yang tertangkap disalin persis; perilaku live counter tidak direplika (nilainya adalah data live). |
| 5 | Tombol "Pause live counters" | Tampil di footer; fungsinya tidak diuji | Ditampilkan, tidak berfungsi (data-dead) | Fungsi tidak dikarang — BELUM TERAMATI. |
| 6 | Tombol "Pause scrolling content" | Tampil di Wall of Love; fungsinya tidak diuji | Menjeda strip award saat diklik (teks tombol berubah jadi "Resume scrolling content") | Label tombol ("Pause scrolling content") menyatakan fungsinya; ini representasi dari label, bukan hasil pengujian. |
| 7 | Popup "FALL SWEEPSTAKES" | Muncul setelah reload dan satu scroll ke bawah; sisi kiri foto robot di daun musim gugur, sisi kanan panel kuning pucat; ditutup dengan X | Muncul setelah scroll pertama (>100px) ke bawah; sisi kiri panel abu dengan deskripsi foto sebagai teks; ditutup dengan X | Foto sisi kiri diganti panel teks (tanpa aset). Pemicu scroll di build mengikuti pengamatan (reload + satu scroll ke bawah). |
| 8 | Banner cookie | Kiri bawah, ada di kedua load dan di halaman Reviews; TIDAK diterima; tombol "ACCEPT ALL" / "Cookie Settings" / "X" tidak diklik | Ditampilkan di kiri bawah di kedua view; semua tombol tidak berfungsi (data-dead) | Perilaku tombol tidak dikarang — BELUM TERAMATI. |
| 9 | Foto robot di popup | Foto robot Cairn Provisions 32 di daun musim gugur | Panel abu dengan teks deskriptif | Tanpa aset eksternal. |
| 10 | Gambar besar tengah halaman yang pending/loading (1523 × 857 piksel sumber) | Muncul sebagai area kosong/abu di screenshot; gambar mana dan isinya BELUM TERAMATI | Tidak direpresentasikan sebagai elemen terpisah | Gambar mana yang dimaksud tidak teridentifikasi di laporan; tidak dikarang posisinya. |
| 11 | Kutipan review terpotong | Terpotong di ekstraksi teks (Chandan, Emma & Dave, Sahil Bloom, J., Forbes Vetted, Evan Armstrong, Hubert Thieblot, @cairnprovisions32, G.H., Sam Parr, martin_casado, Austen Allred, u/Ok_Argument_9492, Adam Nash, J.B.) | Ditampilkan persis seperti terpotong (berakhir di tengah kata) + catatan kecil "Kutipan terpotong di ekstraksi laporan inspeksi — tidak dilengkapi." | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 12 | Kartu "Serene" / seksi "Pets" | Heading + teks body tidak tertangkap lengkap | Heading + teks yang tertangkap ditampilkan ("Serene is quieter than a normal conversation", "Pets") + catatan kecil bahwa body tidak tertangkap lengkap | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 13 | Kartu lain di baris "Talk to Cairn Provisions 32" / "It sees like you do" / kutipan "Hear what the critics say" | Tidak tertangkap lengkap | Tidak ditampilkan; hanya kartu yang tertangkap lengkap yang ditampilkan + catatan kecil | Tidak ada kartu yang dikarang. |
| 14 | Nama "claire vo 🖤" | Nama tampil dengan emoji hati hitam di laporan | Ditampilkan sebagai "claire vo ♥" (glif hati teks U+2665, bukan emoji) | Build tidak memakai emoji; glif teks dipakai sebagai pengganti terdekat. |
| 15 | Bendera Amerika Serikat di header | Bendera Amerika Serikat + "USD" | Ditampilkan sebagai teks "[US flag] USD" | Build tidak memakai emoji bendera; deskripsi teks dipakai sebagai pengganti. |
| 16 | Warna | Krem pucat, hitam, merah gelap/maroon (pola kembang api), biru, kuning pucat, pill hitam | Nama warna CSS deskriptif saja (beige, black, white, darkred, blue, lightyellow, grey, dimgrey, lightgrey, darkgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. Pola kembang api di bar pengumuman tidak direplika (tanpa aset). |
| 17 | Header sticky | Header tetap terlihat saat scroll | position: sticky di build | Sesuai spek. |
| 18 | Link belum teramati | "Shop", "Explore Cairn Provisions 32", "Discover", "Company", "Buy Cairn Provisions 32", "See how it works ↓", semua link footer, "View the original on X" / "View the original on Reddit" / "Open [name]'s post on X", "Show more", "Skip past the reviews", "Cookie Settings", "Your Privacy Choices", "Order Status", "Of course" — tidak diklik | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali "Reviews" yang membuka view Wall of Love dan wordmark "Cairn Provisions 32" yang kembali ke homepage | "Reviews" membuka view Wall of Love adalah representasi (halaman Wall of Love memang ada sebagai view terpisah); link aslinya tidak diklik saat observasi. |
| 19 | Judul tab | Homepage "Cairn Provisions 32: The Floor-Cleaning Robot Rated 10/10 by WIRED"; Wall of Love "Wall of Love | Cairn Provisions 32" | Judul tab build berganti sesuai view (homepage / Wall of Love) | Sesuai spek. |
| 20 | Kartu video "Play Chandan's story" / "Play Emma & Dave's story" | Tombol play tidak diklik; video tidak teramati jalan | Judul kartu video ditampilkan sebagai teks di atas kutipan; tombol play tidak berfungsi | Fungsi play tidak dikarang — BELUM TERAMATI. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA baris copyright "©" — tidak ditambahkan (tidak terlihat di teks footer yang ditangkap).
- TIDAK ADA form yang diisi — field email ditampilkan, tidak diisi.
- TIDAK ADA sign-in / login, TIDAK ADA transaksi (tombol "Buy Cairn Provisions 32" tidak diklik).

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Isi di balik link yang tidak dibuka saat observasi (lihat baris 18 di atas).
- Fungsi tombol "Pause live counters", dropdown header ("Shop" / "Explore Cairn Provisions 32" / "Discover"), tab filter "Pets & Kids" / "Ditched the Disc" / "Press", tombol "Of course", dan tombol banner cookie.
- Teks body lengkap baris "Talk to Cairn Provisions 32", baris "It sees like you do", kutipan "Hear what the critics say", kartu "Serene", dan seksi "Pets".
- Gambar besar tengah halaman yang pending/loading (1523 × 857 piksel sumber) — gambar mana dan isinya.
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build; kecepatan strip dan jeda fade di build adalah pilihan representasi, bukan klaim durasi asli).

## 5. KESIMPULAN

- Build mereplika homepage + halaman Wall of Love dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: foto hero, foto popup, dan foto kartu diganti panel/teks deskriptif; counter live ditampilkan sebagai nilai yang tertangkap; kecepatan animasi adalah pilihan representasi.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.

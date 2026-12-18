# Spesifikasi Replika 1:1 — Lina Bergstrom East — https://linabergstromeast.example

Gabungan No. 872 (DPS batch 135, SiteInspire; DPS #672). Diobservasi live 29 Nov 2026 ~13:52 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload — identik), scroll penuh atas-bawah (termasuk tombol End), hover 2×, halaman kedua proyek Whichever. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. FULL. Tidak ada modal cookie yang terlihat. §8A: 0/4 Terverifikasi.

## 1. Ringkasan

- Nama situs: Lina Bergstrom East
- URL: https://linabergstromeast.example
- Jenis: Portofolio fotografer & sutradara (portfolio / galeri proyek).
- Bahasa: Inggris.
- Page title homepage: tidak tercatat di laporan.
- Load 1 dan load 2 (reload): identik.
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Header putih sticky dua baris: baris atas "Lina Bergstrom East", "Photographer & Director", "REP.", "QUARTERLINE", "E.", "hello@linabergstromeast.example", "Read More ( + )"; baris bawah "ARCHIVE Borealis, Whichever, (38...)", "OVERVIEW / INDEX".
- Hero foto layar penuh: bejana kaca dan kalung berhias batu hijau.
- Daftar vertikal panjang foto proyek besar dengan heading angka Romawi di tengah.
- Daftar index di kaki homepage.
- Footer kecil.
- Halaman kedua proyek Whichever sebagai view terpisah.
- Urutan halaman: header — hero — proyek "I Whichever" — proyek "II Borealis" — foto-foto besar — daftar index — footer.
- Foto-foto sangat tinggi, sehingga satu layar scroll hanya bergerak sedikit ke bawah daftar proyek; heading menengah III–XII hanya terlihat di daftar index, bukan sebagai heading section (lihat §11).

## 3. Warna & Tipografi

- Halaman krem putih pucat; teks header kecil hitam sans-serif; abu pucat untuk item tidak aktif; serif miring (italic) untuk detail proyek; foto-foto besar berwarna.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Header putih sticky dua baris, tetap di atas saat scroll.
- Baris atas: "Lina Bergstrom East", "Photographer & Director", "REP.", "QUARTERLINE", "E.", "hello@linabergstromeast.example", "Read More ( + )".
- Baris bawah: "ARCHIVE Borealis, Whichever, (38...)", "OVERVIEW / INDEX".
- Hover "INDEX" (2×): tidak ada perubahan terlihat di screenshot akhir. Hover "ARCHIVE" (2×): teks tampak lebih pucat/abu di bawah kursor — pergantian instan, tanpa gerak tertangkap.

## 5. Hero

- Foto layar penuh: bejana kaca dan kalung berhias batu hijau.
- Tidak ada headline teks di atas foto hero yang tertangkap di screenshot.
- Saat halaman proyek Whichever pertama dibuka, area gambar utama berupa kotak abu pucat kosong; setelah sekitar 10 detik muncul vas kuning-amber tinggi dengan bagian atas hitam. Final reload: halaman dan gambar yang sama langsung tampil (cached).

## 6. Section demi section

- Proyek "I Whichever": heading "I Whichever" di tengah di atas foto proyek besar.
- Proyek "II Borealis": heading "II Borealis" di tengah di atas foto proyek besar.
- Foto-foto permata besar (large jewel photographs) di antara dan setelah proyek I–II.
- Daftar index di kaki homepage (lihat §7): "I Whichever" sampai "XII Sorelle II".
- Footer: "PRINTS (3...)", "© All Rights Reserved", "Further information and dedicated portfolio can be requested via email", "INSTAGRAM", "@linabergstromeast", "DESIGN 2/2 Atelier,", "DEV Pixel Orchard".
- Heading proyek III–XII hanya terlihat di daftar index, BUKAN sebagai heading section — dibangun sebagai daftar index verbatim; section proyek hanya I (Whichever) + II (Borealis) yang tertangkap (lihat §11).

## 7. Teks Verbatim

- Header: "Lina Bergstrom East", "Photographer & Director", "REP.", "QUARTERLINE", "E.", "hello@linabergstromeast.example", "Read More ( + )", "ARCHIVE Borealis, Whichever, (38...)", "OVERVIEW / INDEX".
- Heading proyek yang terlihat saat scroll: "I Whichever", "II Borealis".
- Daftar index di kaki homepage: "I Whichever", "II Borealis", "III M Le Journal", "IV T Le Moment x FORM", "V WPN", "VI Norvale", "VII Harbour Magazine", "VIII Casa Vento ED 06", "IX Super Glancing II", "X NineNine", "XI Pears, Pears, Pears", "XII Sorelle II".
- Footer: "PRINTS (3...)", "© All Rights Reserved", "Further information and dedicated portfolio can be requested via email", "INSTAGRAM", "@linabergstromeast", "DESIGN 2/2 Atelier,", "DEV Pixel Orchard".
- Halaman kedua Whichever: "Whichever", "DATE 2026/11", "SET DESIGNER Mireille Asterand", "Images (9 ...)", "( + )".

## 8. Animasi & Interaksi

- Foto utama: area kosong abu pucat, lalu foto muncul — tidak ada mid-state fade yang tertangkap di screenshot.
- Foto proyek saat scroll: tampak muncul saat masuk layar — tidak ada mid-state fade/slide yang tertangkap.
- Hover "ARCHIVE": warna memudar menjadi lebih pucat — pergantian instan, tanpa gerak tertangkap.
- Hover "INDEX": tidak ada perubahan terlihat.
- Header: tetap di atas saat scroll — sticky/fixed, bukan animasi berdurasi.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman/proyek | Foto utama | Area kosong abu pucat, lalu foto muncul | BELUM | tidak tercatat | Tidak ada mid-state tertangkap; TIDAK ADA FILL terminal — kandidat terminal (foto muncul 1,2 detik) ada di baris BELUM, JANGAN diisi ke kolom Durasi |
| 2 | Scroll | Foto proyek | Foto fade/slide masuk saat masuk layar | BELUM | tidak tercatat | Tidak ada mid-state tertangkap — kemunculan instan; TIDAK ADA FILL terminal — kandidat terminal (scroll 0,3 detik) ada di baris BELUM, JANGAN diisi ke kolom Durasi |
| 3 | Hover, 2× | Tautan "ARCHIVE" | Warna memudar menjadi lebih pucat | BELUM | tidak tercatat | Instant swap, tanpa gerak; TIDAK ADA FILL terminal — kandidat terminal (hover 0,15 detik) ada di baris BELUM, JANGAN diisi ke kolom Durasi |
| 4 | Tanpa pemicu | Header | Tetap di atas saat scroll | BELUM | tidak tercatat | Sticky, bukan animasi berdurasi; terminal-only |

Terverifikasi: 0/4. BELUM: 4.

## 9. Halaman Kedua

- Proyek "Whichever": https://linabergstromeast.example — dibangun sebagai view kedua di file index.html yang sama (klik "I Whichever" di homepage atau di daftar index membuka view Whichever; kembali ke homepage dari view Whichever).
- Isi view Whichever yang tertangkap: header teks "Whichever", "DATE 2026/11", "SET DESIGNER Mireille Asterand", "Images (9 ...)", "( + )", dan foto utama vas kuning-amber tinggi dengan bagian atas hitam.
- Saat pertama dibuka, area gambar utama berupa kotak abu pucat kosong; setelah sekitar 10 detik foto muncul. Final reload: halaman dan gambar yang sama langsung tampil (cached).
- Proyek lain (Borealis, M Le Journal, dst.) tidak dibuka sebagai halaman — hanya terlihat sebagai entri daftar index; TIDAK dibangun sebagai view (lihat §11).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Heading proyek III–XII (§6/§7): hanya terlihat di daftar index, BUKAN sebagai heading section — dibangun sebagai daftar index verbatim; section proyek hanya I (Whichever) + II (Borealis) yang tertangkap.
- "ARCHIVE Borealis, Whichever, (38...)" (§4/§7): terpotong di screenshot — ditampilkan apa adanya, JANGAN dilengkapi.
- "PRINTS (3...)" (§6/§7): terpotong di screenshot — ditampilkan apa adanya, JANGAN dilengkapi.
- "Images (9 ...)" (§9): terpotong di screenshot — ditampilkan apa adanya, JANGAN dilengkapi.
- Foto utama Whichever (§5/§9): kosong abu pucat saat pertama dibuka, muncul setelah sekitar 10 detik — dibangun sebagai placeholder foto berlabel di view Whichever (foto asli tidak disalin).
- Foto hero dan foto proyek homepage: foto asli tidak disalin — dibangun sebagai placeholder berlabel.
- Kandidat terminal (§8A baris 1–3: foto muncul 1,2 detik, scroll 0,3 detik, hover 0,15 detik) ada di baris BELUM — JANGAN diisi ke kolom Durasi §8A; nilai itu hanya ada di section INSPEKSI TERMINAL pada prompt final.
- Tidak ada stand-in durasi di situs ini (tidak ada animasi yang dibangun dengan durasi; semua Durasi §8A "tidak tercatat").
- Tidak ada kontradiksi yang tercatat.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal atau strip cookie yang terlihat di screenshot mana pun.
- Tidak ada banner cookie yang direplika di build.
- Teks di spesifikasi ini HANYA dari screenshot observasi browser; tidak ada teks dari page data / text view yang dikutip sebagai copy teramati.
- Alamat email "hello@linabergstromeast.example" adalah teks header yang terlihat di screenshot, bukan data yang dikumpulkan; tidak ada data pribadi yang dikumpulkan.

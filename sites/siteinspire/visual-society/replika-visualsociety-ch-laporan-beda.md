# Laporan Beda — Loom & Field Press (gabungan No. 886, DPS #686)

Perbandingan antara situs asli (laporan inspeksi batch 138) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar sambutan pink | Fullscreen pink terang tiap load; "WELCOME TO OUR WEBSITE / Loom & Field Press (ARCHIVES) Loom & Field Press is a Swiss menswear brand, based in Geneva. / OUR ARCHIVE IS A CURATED LIST OF EVERYTHING WE MADE / OUR SHOP IS A SELECTION OF PIECES THAT WE RECONSIDERED / WE TAKE OUR TIME, YOUR PATIENCE IS APPRECIATED."; tombol "See Our Archive", "Visit Our Shop", "Get Our News"; baris "FALL — WINTER 26" 5×; statis, tanpa gerak | Sama sebagai view pertama; "See Our Archive" membuka daftar arsip; penutupan instan tanpa transisi | Tidak |
| 2 | Homepage | Header + filter | Header pink sticky: "Loom & Field Press / Loom & Field Press (ARCHIVES) Loom & Field Press, ARCHIVES" kiri, "Shop / (0) / About / Cart" kanan; filter "All / Product / Film / Campaign / Press / Research / Statement / Software / Collaboration / Lookbook" | Sama; header tetap di atas + baris filter menempel di bawahnya | Tidak |
| 3 | Homepage | Daftar arsip | Sekitar 180 baris, judul sangat besar terpotong di tepi kanan, metadata kecil kiri; tanpa footer | Hanya 9 baris yang teramati di screenshot; tanpa footer | Tidak — sisa ~171 baris tidak teramati, tidak dikarang |
| 4 | Homepage | Preview thumbnail hover | Hover baris produk: 3 persegi pink polos sebelum judul; hover "Campaign Statement N°5": 1 foto kecil + 7 persegi pink polos; muncul instan | Sama: blok pink polos berlabel muncul instan saat hover; baris "Campaign Statement N°5" ditambah 1 placeholder foto kecil berlabel | Tidak |
| 5 | Homepage | Hover header | "Shop" dan "About" tanpa perubahan terlihat | Sama, tanpa perubahan | Tidak |
| 6 | Kedua | About | Halaman putih teks hitam besar, 2 paragraf (paragraf ke-2 terpotong di tepi bawah), kontak kiri atas "Instagram [@loomfieldpress]", "General Inquiries [hello@loomfieldpress.example]", "Press [hello@loomfieldpress.example]", "Sales [hello@loomfieldpress.example]", "Website [HTTB.EU]", baris "…ve letter or follow us on @loomfieldpress." | View atas, teks sama sampai potongan; tidak dilengkapi | Tidak |
| 7 | Semua | Animasi | 0 Terverifikasi / 3 — r1 splash BELUM statis, r2 hover BELUM instan, r3 sticky BELUM | Splash statis + pergantian view instan; hover instan; header tetap di atas tanpa animasi berwaktu | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Sekitar 171 baris arsip lainnya: tidak dibangun — tidak teramati di screenshot, tidak dikarang; build hanya memakai 9 baris teramati.
- Foto thumbnail hover: kebanyakan tampil sebagai persegi pink polos di situs asli — dibangun sebagai blok pink berlabel; satu-satunya foto kecil (baris "Campaign Statement N°5") diganti placeholder berlabel, foto asli tidak tersedia.
- Judul baris yang terpotong di tepi kanan: dikutip persis sampai potongan ("Product (St6/t-tshirt...)"), tidak dilengkapi dari tebakan.
- Nilai terminal r1 (tirai keluar .85s + close 900 ms): terminal-only, BUKAN fill — hanya jalan saat intro ditutup via klik, bukan animasi load otomatis; tidak dipakai sebagai durasi di build maupun §8A.
- Kotak cookie kiri bawah: tidak dibangun — teksnya hanya di §12 spek/prompt, sesuai aturan.
- Tombol "Visit Our Shop" dan "Get Our News": tidak bernavigasi di build — tidak ada halaman toko/berita yang dibuka di observasi, tidak dikarang.
- Warna pink build memakai warna bernama umum (deeppink) sebagai aproksimasi — bukan nilai terukur; nilai terukur hanya di section INSPEKSI TERMINAL.
- Tidak ada stand-in durasi di situs ini.

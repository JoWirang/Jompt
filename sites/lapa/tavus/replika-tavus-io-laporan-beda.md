# Laporan Beda — Replika Stackline Craft (820)

- **URL asli:** https://stacklinecraft.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 2/7 (§8A: r1, r2 Terverifikasi; r3, r4, r5, r6, r7 BELUM)

## Ringkasan

Build mereplika homepage Stackline Craft (bar pengumuman, navigasi boxed sticky, hero dengan video Cleo dan headline typewriter, strip logo, Anatomy of a PAL, capability, Everyone can have a PAL, use-case, MODELS, OUR VISION, CTA, footer, band "Stackline Craft", Minesweeper statis) dan halaman Research sebagai view terpisah dalam file yang sama.

## Perbedaan build vs spesifikasi

1. **Video hero Cleo — STAND-IN.** Video asli tidak bisa direplika; build memakai placeholder berlabel "Video placeholder — Cleo" (video 10,05 detik, loop). Nilai durasi §8A r1 tetap terisi dari inspeksi terminal.
2. **Headline typewriter — DIBANGUN dengan JS ketik nyata.** Mengetik dan menghapus frasa secara loop dengan kursor "|" berkedip, memakai nilai terukur §8A r2 (ketik 80 ms/karakter, hapus 50 ms/karakter, jeda sebelum hapus 1200 ms, jeda awal 300 ms, kursor kedip 0,7 detik). Frasa yang diketik adalah lima frasa dari inspeksi terminal; dua state observasi ("a coach who keep" → "a c") muncul alami dalam siklus ketik-hapus frasa "a coach who keeps you going".
3. **Video PAL Maker — STAND-IN.** Video asli tidak bisa direplika; build memakai placeholder berlabel "Video placeholder — PAL Maker" dengan teks ketikan "A math tu" seperti di observasi. §8A r3 tetap BELUM dan "tidak tercatat".
4. **Hover tombol — tanpa efek.** Observasi mencatat hover tombol tanpa perubahan; kode terminal menunjukkan geser 5px/5px dalam 0,25 detik (dua arah, lihat §11 spesifikasi). Build mengikuti observasi: tombol tanpa efek hover khusus.
5. **Hover "PRODUCTS".** Tanpa dropdown, sesuai observasi.
6. **Navigasi load-state.** Build memakai gaya boxed (seperti load kedua); perbedaan teks polos vs boxed antar load dicatat di §11 spesifikasi, bukan dibangun sebagai animasi.
7. **Minesweeper — tampilan statis.** Game interaktif di footer dibangun sebagai tampilan statis (judul, "Mines: 72", tombol "New Game", instruksi klik, grid kotak statis); permainan yang bisa dimainkan tidak dibangun.
8. **Kartu cookie TIDAK dibangun.** Teks kartu cookie ada di §12 spesifikasi saja; build tidak menampilkan kartu cookie.
9. **Gambar/artwork — STAND-IN.** Foto/artwork asli tidak disertakan (tanpa aset eksternal); area gambar memakai placeholder berlabel "[GAMBAR]".
10. **Teks terpotong.** Teks yang terpotong di laporan ("responds in r", "face-to-face AI conver", "no cod", "scales yo", "A math tu") ditulis apa adanya, tidak dilengkapi; marker "[terpotong]" tidak dipakai di build.
11. **Halaman Research.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "RESEARCH" diklik; tautan kembali ke homepage tersedia). Tidak ada kartu cookie di halaman ini, sesuai observasi.
12. **Tombol aksesibilitas.** Dibangun sebagai tombol bulat kecil statis di kiri bawah tanpa fungsi.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "48% thought it was a real person", angka model (134ms, 2:1, &lt;300ms, Mines: 72), dan "© 2026 Stackline Craft | THE HUMAN COMPUTING COMPANY | ALL RIGHTS RESERVED".
- Nilai §8A r1 dan r2 (fill terminal) dan status 2/7.
- Urutan section §6 spesifikasi.

## Yang tidak diverifikasi

- Durasi r3–r7 tetap "tidak tercatat".
- Logo pelanggan setelah "cloudmere" tidak tercatat (tertutup kartu cookie).
- Deskripsi "EYES" dan "MEMORY AND ADVANCED REASONING" tidak tercatat lengkap.
- Tujuan tautan "LOGIN", "PRICING", "VISION" tidak tercatat.

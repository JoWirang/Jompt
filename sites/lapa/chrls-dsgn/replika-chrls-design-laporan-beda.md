# Laporan Beda — Replika LatticeCore Collective (816)

- **URL asli:** https://latticecorecollective.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 2/7 (§8A: r1, r2 Terverifikasi; r3, r4, r5, r6, r7 BELUM)

## Ringkasan

Build mereplika homepage LatticeCore Collective satu viewport (bar atas hitam, tiga kolom Terminal / Selected Node / Human Log, pita oranye-merah dengan outline bintang/bunga, "COMING SOON" raksasa terpotong di tepi viewport). Halaman kedua ETC LatticeCore Collective adalah tautan eksternal — didokumentasikan saja, tidak dibangun sebagai view internal.

## Perbedaan build vs spesifikasi

1. **Glitch/scramble (§8A r1).** Dibangun dengan JS scramble nyata: tiap baris terminal dan paragraf Human Log diacak karakternya lalu settle, ±16,67 ms/karakter + settle 300 ms (per baris (F−1)×16,67+300 ms; contoh 21 karakter ≈ 633 ms), stagger 40/450 ms — nilai terukur terminal. Karakter acak yang muncul selama scramble adalah hasil acak JS, bukan copy tetap; varian glitch yang tidak legible dari laporan tidak dikutip sebagai teks tetap.
2. **Jam live (§8A r2).** Bar atas menampilkan jam live zona Asia/Jakarta format HH:MM yang diperbarui tiap 1 detik (setInterval 1000 ms), sesuai nilai terukur terminal.
3. **"COMING SOON" raksasa.** Dibangun apa adanya: huruf raksasa outline putus-putus, terpotong di tepi kiri, kanan, dan bawah viewport (overflow hidden), sesuai §11.
4. **"ORPHAN CREATIVE" dua kali.** Dibangun apa adanya, muncul dua kali di daftar Selected Node.
5. **Pita oranye tumbuh saat load.** Empat pita tumbuh dengan animasi 0,5 detik steps(8,end) dan delay 0,45 / 0,3 / 0,15 / 0 detik — nilai terukur terminal (bukan fill §8A).
6. **Bintang/bunga tengah.** Digambar sebagai outline SVG statis; rotasi tidak dibangun — inspeksi terminal memastikan tidak ada rotasi di kode (§11, dua arah).
7. **Hover tautan.** Hover tautan mengubah warna ke oranye-merah secara instant (tanpa transisi), sesuai kode situs (`a:hover{color:var(--brand-color)}`, tanpa transition). Tidak ada perubahan lain yang diklaim.
8. **Scroll.** Build satu viewport tanpa scroll, sama seperti situs asli (r6, BELUM).
9. **Halaman kedua ETC Research.** Tidak dibangun sebagai view internal — tautan eksternal, didokumentasikan di §6/§7.6 spesifikasi. Item "[ ETC LatticeCore Collective ]" di daftar tampil sebagai tautan mati (data-dead).
10. **Warna.** Pita dan aksen memakai warna bernama (orangered, black, white, light grey) sebagai pengganti token warna asli; tidak ada kode hex di build.
11. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "JEAN-PHILLIPE", "ZÜNC STUDIO", "METHOD N' MADNESS", dan seluruh baris log Terminal beserta persentase REPAIRING (10%, 44%, 86%, 100%).
- Jam live dan scramble mengikuti nilai terukur terminal di §8A r1 dan r2.
- Urutan section dan struktur tiga kolom sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r3, r4, r5, r6, r7 tetap "tidak tercatat".
- Tujuan tautan daftar Selected Node selain ETC LatticeCore Collective tidak tercatat.

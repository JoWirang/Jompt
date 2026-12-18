# Laporan Beda — Replika Tomasz Novak Two (1093)

- **URL asli:** https://tomasznovaktwo.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** Lengkap (§8A: 1/4 Terverifikasi — r1; BELUM: r2, r3, r4)

## Ringkasan

Build mereplika homepage Tomasz Novak Two (header, hero dengan reveal blur→tajam, kipas sampul buku, Selected Work, Problem, Services, Ways To Work Together, footer) dan halaman case study Sahil Bloom sebagai view terpisah dalam file yang sama.

## Perbedaan build vs spesifikasi

1. **Hero reveal — FILL diterapkan.** Nilai terminal terukur (per kata: blur 10px→0, opacity 0,001→1, naik 10px, durasi 0,4 detik, spring bounce 0, jeda 0,05 detik, picu onInView ambang 50%) dipakai di build: tiap kata judul dianimasikan 0,4 detik dengan jeda 0,05 detik per kata, dipicu IntersectionObserver pada ambang 50%. Spring (bounce 0) didekati dengan easing halus karena CSS murni tidak punya spring; durasi dan jeda persis nilai terukur. §8A r1 Terverifikasi, Durasi 0,4 detik.
2. **Hero kosong di capture pertama load 1.** Di observasi hero kosong dulu sebelum muncul; build memulai judul dalam state awal (blur + nyaris transparan) lalu mereveal — fase kosong sesaat adalah state awal animasi, bukan halaman kosong yang dipertahankan.
3. **Kipas sampul buku — statis.** Gerak menyebar/berputar tidak terverifikasi (§8A r2 BELUM, gerak ditentukan posisi scroll); build menampilkan deretan sampul statis termasuk "HOW TO BUY HAPPINESS", tanpa animasi scroll.
4. **Gambar case-study — state settle.** Di observasi gambar placeholder abu-abu dulu dan ter-load setelah reload; build menampilkan gambar dalam state settle (sudah ter-load, i44), memakai placeholder berlabel "[GAMBAR]". Fase placeholder abu-abu tidak direplika.
5. **Gambar sampul buku dan case-study — STAND-IN.** Foto/artwork asli tidak disertakan (tanpa aset eksternal).
6. **Hover "VIEW WORK" dan "BOOK A CALL".** Sesuai observasi, tidak ada perubahan terlihat; build tidak memberi efek hover pada keduanya.
7. **Halaman Sahil Bloom.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "Sahil Bloom" di Selected Work diklik; tautan kembali ke homepage tersedia). Teks sesuai §7.8 spesifikasi.
8. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.
9. **Teks terpotong.** "The Monthly Ritual That Will" ditulis apa adanya seperti di laporan, tidak dilengkapi; marker "[terpotong]" tidak dipakai di build.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "Great Writing is SUPERCHARGED by Great Design", "We are the Design Studio for authors, founders and idea-led brands who have something worth saying.", "THE INTERNET HAS A PROBLEM........", "Not because they're wrong. Because they're packaged poorly. That's why average ideas go viral while brilliant ideas go unnoticed.", dan "2026 © Tomasz Novak Two DESIGN STUDIOS".
- Urutan section homepage dan isi §7 spesifikasi.
- Status §8A: r1 Terverifikasi dengan Durasi 0,4 detik + Catatan nilai fill; r2–r4 BELUM, durasi "tidak tercatat".

## Yang tidak diverifikasi

- Durasi r2–r4 tetap "tidak tercatat".
- Kelanjutan "The Monthly Ritual That Will" tidak tercatat.
- Page title homepage dan halaman Sahil Bloom tidak tercatat.

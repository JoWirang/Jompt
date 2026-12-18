# Laporan Beda — PulseGrid Press

- **URL:** https://pulsegridpress.example (dialihkan ke https://pulsegridpress.example)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Hasil:** Build meniru homepage + halaman Customers dalam satu file. Semua teks yang terlihat di laporan diambil verbatim.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Logo baris logo** — logo perusahaan (Cryptolane, Chimewell, Podara, dll.) ditampilkan sebagai teks label, bukan logo gambar asli.
2. **Gambar kartu customer** — gambar asli tidak tersedia; diganti panel placeholder deskriptif berlabel ("[Customer image — mountain imagery]") karena aset gambar asli tidak tersedia.
3. **Caption kartu Cryptolane** — ditulis hanya yang terbaca ("Cryptolane practices customer scenarios before live tickets"); bagian yang tertutup banner cookie tidak dilengkapi (BELUM TERAMATI).
4. **Pernyataan "We’ll never use AI to grade"** — TIDAK dirender di build. Pernyataan ini hanya tercatat di teks halaman penuh dan penempatannya di layar tidak terverifikasi, jadi hanya dicatat di spesifikasi §12. Pernyataan pasangannya ("After every rep, agents get instant feedback", "It’s always on, always constructive") ada di kartu "Coaching" dan dirender di build.
5. **Heading footer yang sebagian tertutup banner cookie** — bagian yang tertutup tidak dilengkapi (BELUM TERAMATI).
6. **Isi dropdown "Product" dan "Use cases"** — tidak dibuka saat observasi; tidak ditampilkan di build.
7. **Isi testimoni ke-2 dan ke-3 carousel Customers** — tidak ditampilkan saat observasi; carousel hanya menampilkan testimoni pertama (Dana Yarrow, ActiveHarbor).
8. **Lima gambar kartu Customers yang masih loading** — dicatat di spesifikasi §12; di build kartu ditampilkan dengan placeholder deskriptif.
9. **Animasi jalan** — jalan oranye di seksi hijau gelap diimplementasikan sebagai animasi draw-on-scroll (SVG path dengan stroke-dashoffset yang berubah mengikuti scroll, label langkah muncul di sepanjangnya), sesuai satu-satunya gerakan yang terverifikasi di situs ini.
10. **Judul tab halaman kedua** — tidak masuk build (sesuai aturan).
11. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
12. **Interaksi** — semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead (Try PulseGrid Press, Get a demo, Sign in, dropdown Product / Use cases, nav Resources, role selector, panah carousel, kartu customer, tombol panel cookie, link footer). Nav "Customers" membuka view Customers; "Previous customer story" dan "Previous testimonial" dinonaktifkan di item pertama. Panel cookie tampil di kedua view dengan tombol data-dead, sesuai observasi (tidak diklik).

## Verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 20 baris (4 Terverifikasi / 16 BELUM TERAMATI); semua durasi "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif).
- Verbatim spot-check: spek 86/86, build 85/86 — satu-satunya "miss" di build adalah pernyataan "We’ll never use AI to grade" yang sengaja TIDAK dirender (hanya §12, penempatan di layar tidak terverifikasi). "1 of 3" hadir di spek dan build.
- Perbedaan yang diketahui (lihat laporan beda): logo baris logo dan gambar kartu customer diganti placeholder deskriptif; caption Cryptolane dan heading footer yang tertutup banner cookie tidak dilengkapi; dropdown Product / Use cases dan testimoni carousel ke-2/ke-3 tidak ditampilkan; "We’ll never use AI to grade" hanya §12.

## Yang belum terverifikasi

- Efek klik semua tombol dan link (lihat daftar di atas).
- Isi dropdown "Product" dan "Use cases" (tidak dibuka).
- Caption kartu customer pertama (Cryptolane) yang sebagian tertutup banner cookie.
- Heading footer yang sebagian tertutup banner cookie.
- Isi testimoni ke-2 dan ke-3 di carousel halaman Customers (tidak ditampilkan saat observasi).
- Lima gambar kartu halaman Customers yang masih loading saat pertama ditangkap.
- Baris logo hero dan beberapa gambar kartu yang sangat blur di capture.
- Perilaku responsif tablet/mobile (observasi hanya desktop 1919 × 998).

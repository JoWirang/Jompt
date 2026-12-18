# Laporan Beda — SignalOps Group

- **URL:** https://signalopsgroup.example (tidak ada redirect)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Hasil:** Build meniru homepage + halaman Media dalam satu file. Semua teks yang terlihat di laporan diambil verbatim.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Panel relief hero (motif kupu-kupu/bunga)** — aset gambar asli tidak tersedia; diganti panel placeholder deskriptif bertekstur (berlabel "Relief panel") di mana kartu percakapan ditampilkan.
2. **Logo baris logo** — logo perusahaan (Rho, FinQuery, Qonto, dan logo lain) ditampilkan sebagai teks label, bukan logo gambar asli.
3. **Kartu "Derek" / "Payments"** — hanya nama yang ditampilkan; teksnya tidak terbaca di tampilan live sehingga tidak diinventarisasi.
4. **Teks yang terpotong** — baris pendukung "How it works" ("SignalOps Group watches how your best people work..."), balasan "Agent" di kartu contoh ("Thanks for flagging — I'll check your account now..."), dan body "Security and trust" ditulis hanya sampai titik terpotong di tampilan live, tidak dilengkapi.
5. **Kutipan Media dengan spasi sebelum koma** — ""What would have taken weeks to pull together , SignalOps Group now does it in minutes" – Jeff Pasquerella CCO, Rho" ditulis persis dengan spasi sebelum koma setelah "together" (verbatim).
6. **Logo "Kuda" di baris logo hero** — tidak diklaim sepenuhnya terbaca di hero (sebagian tersembunyi di balik panel cookie); di build nama "Kuda" hanya muncul di halaman Media sesuai laporan (kutipan "Tobi O., Head of Operations, Kuda" dan blog "SignalOps Group and Kuda customer spotlight").
7. **Logo terakhir "Works with your stack"** — terpotong di tepi kanan dan tidak teridentifikasi, tidak ditampilkan.
8. **Ilustrasi kelinci panel cookie** — diganti placeholder deskriptif (berlabel "Rabbit illustration") karena aset gambar asli tidak tersedia.
9. **Judul tab halaman kedua** — tidak masuk build (sesuai aturan).
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi.
11. **Interaksi** — semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead (Get Started, Talk to Sales, Use Bank Statement, link Focus areas, Trust and Security / Privacy Policy, tombol panel cookie, kartu video Media, post blog, link footer). Nav "Product" adalah anchor yang scroll ke seksi "How it works" di view homepage; nav "Media" membuka view Media.
12. **Strip logo/kartu yang memanjang ke tepi kanan** — ditampilkan sebagai strip yang meluber (overflow) tanpa gerakan scroll yang diklaim, karena gerakan tidak terverifikasi frame-to-frame.
13. **Panel cookie** — tampil di kedua view (homepage dan Media) dengan tombol data-dead, sesuai observasi (tidak diklik).

## Verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 20 baris (3 Terverifikasi / 17 BELUM TERAMATI); durasi terukur dari inspeksi terminal: baris 20 (45 detik linear strip logo hero / 90 detik linear kartu Media); durasi lain masih "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif / monospace).
- Verbatim spot-check: spek dan build dicek terhadap laporan observasi batch 33.

## Yang belum terverifikasi

- Efek klik semua tombol dan link (lihat daftar di atas).
- Isi kartu percakapan kedua ("Derek" / "Payments") — teks tidak terbaca.
- Teks lengkap baris pendukung "How it works", balasan "Agent", dan body "Security and trust" (terpotong di tampilan live).
- Logo baris logo hero di tepi kanan yang sebagian terpotong.
- Logo terakhir "Works with your stack" yang terpotong di tepi kanan.
- Gerakan strip logo hero / kartu Media (diduga scroll horizontal) — tidak terverifikasi.
- Perilaku responsif tablet/mobile (observasi hanya desktop 1919 × 998).

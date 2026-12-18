# Laporan Beda — KinetixOps House

- **URL:** https://kinetixopshouse.example (tidak ada redirect)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Hasil:** Build meniru homepage + halaman Pricing dalam satu file. Semua teks yang terlihat di laporan diambil verbatim.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Visual hero (lengan robot + pita pelangi)** — aset gambar asli tidak tersedia; diganti panel placeholder deskriptif berlabel ("Robot arm", "rainbow ribbon") dengan label "robot", "object", "camera", "human", "table" yang terlihat di visual asli. Di build ditampilkan keadaan ter-render (bukan keadaan kosong putih di load pertama, yang merupakan kondisi loading sesaat).
2. **Logo baris logo** — logo perusahaan (Sony AI, NEURA Robotics, AeiROBOT, 1X, Universal Robots, Pollen Robotics, Field AI, Intrinsic) ditampilkan sebagai teks label, bukan logo gambar asli.
3. **Body yang terpotong** — "One data model. Every modality.", "Query the world. Train on it.", "KinetixOps House Hub..." ditulis hanya sampai titik terpotong di tampilan live, tidak dilengkapi (sesuai spesifikasi §12).
4. **Judul commit GitHub** — ditulis terpotong persis seperti di laporan ("Switch default comp...", "Faster and better loc...", dst.), bukan judul lengkap.
5. **Footer halaman Pricing** — tidak dicatat ulang di laporan observasi; di build diasumsikan sama dengan footer homepage.
6. **Jawaban "Common questions"** — hanya judul pertanyaan yang ditampilkan; jawaban tidak dikarang (jawaban terpotong di tampilan live, hanya awal jawaban "HOW IS HUB PRICED?" yang tercatat di spesifikasi §12).
7. **Harga Hub** — tidak ada harga numerik; kartu Hub hanya menampilkan "Contact us" (sesuai laporan, tanpa angka yang diinventarisasi).
8. **Teks "10k+ members"** — tidak ditulis di build karena tidak diklaim di laporan observasi.
9. **Judul tab halaman kedua** — tidak masuk build (sesuai aturan).
10. **Logo baris logo di tepi kanan yang sebagian terpotong** — tidak teridentifikasi dan tidak ditampilkan.
11. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi.
12. **Interaksi** — semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead (START BUILDING, LEARN MORE, INSTALL THE SDK, TALK TO SALES, BOOK A MEETING, EXPLORE THE SDK, READ THE DOCS, VIEW ON GITHUB, "Read our customer stories", kartu komunitas, "Subscribe", tab kode Python/Rust/C++, link footer, kotak pencarian). Link "Pricing" di footer membuka view Pricing.

## Verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 25 baris (2 Terverifikasi / 23 BELUM TERAMATI); semua durasi "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif / monospace).
- Verbatim spot-check: spek dan build dicek terhadap laporan observasi batch 33.

## Yang belum terverifikasi

- Isi dropdown "Product" dan "Docs" (tidak dibuka saat observasi).
- Efek klik semua tombol dan link (lihat daftar di atas).
- Jawaban lengkap "Common questions".
- Body lengkap seksi yang terpotong di tampilan live.
- Logo baris logo di tepi kanan yang sebagian terpotong.
- Footer halaman Pricing per elemen (diasumsikan sama dengan homepage).
- Perilaku responsif tablet/mobile (observasi hanya desktop 1919 × 998).

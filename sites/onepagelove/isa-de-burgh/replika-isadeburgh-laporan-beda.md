# Laporan Beda — Freja Lind House (replika vs situs asli)

- **URL asli:** https://frejalindhouse.example
- **Tanggal observasi:** Kamis 26 Nov 2026
- **Build:** `index.html` (satu file self-contained, tanpa aset eksternal, tanpa gambar)

## 1. Foto diganti placeholder berlabel

- Foto portrait di hero dan foto produk di tiap proyek TIDAK direproduksi sebagai gambar — diganti kotak placeholder berlabel (mis. "[Portrait photograph]", "[Product photograph — Magic Mind]").
- Alasan: replika tidak memakai aset eksternal; foto asli tidak diunduh.

## 2. Halaman Work dan Contact tidak dirender

- Isi halaman Work (work.html) dan Contact (contact.html) TIDAK teramati saat observasi — hanya URL-nya yang tercatat dari nav. Link nav "WORK" dan "CONTACT" di build dibuat data-dead. Tidak ada konten yang dikarang untuk kedua halaman itu.

## 3. Strip kerja dirender statis

- Strip "MAGIC MIND, DE SOI, EARTHBAR, SIDEDISH" + "LATEST WORK" di situs asli berulang; gerakannya TIDAK terverifikasi. Di build strip dirender statis (teks diulang dua kali), tanpa animasi gerak.

## 4. Timeline dirender 2× berturut-turut (bukan kesalahan)

- Di situs asli seluruh timeline 2024–2020 muncul DUA KALI berturut-turut di teks halaman. Build mempertahankannya: timeline dirender 2× berturut-turut, persis seperti situs asli.

## 5. Teks About diulang kata-per-kata di halaman About (bukan kesalahan)

- Tiga paragraf About di homepage diulang kata-per-kata di halaman About. Build mempertahankannya: view About berisi paragraf yang sama, tanpa heading About terpisah (di situs asli pun tidak ada heading About terpisah yang tampil).

## 6. Tombol dibuat data-dead

- "SCHEDULE A CALL", "COPY", "LINKEDIN", "INSTAGRAM", "WORK", "CONTACT": efek kliknya BELUM TERAMATI, jadi di build tombol-tombol itu tidak melakukan apa-apa (data-dead). Satu-satunya navigasi yang berfungsi adalah HOME ↔ ABOUT (pindah view + judul tab berubah mengikuti judul tab asli).

## 7. Tidak ada animasi di build

- Tidak ada animasi yang terverifikasi di situs ini (§8A: 0 Terverifikasi, 12 Belum teramati), jadi build tidak mengandung animasi apa pun.

## 8. Warna dan font dideskripsikan dengan kata-kata

- Tidak ada kode hex warna dan tidak ada nama font di build maupun di spek — sesuai aturan keras. Latar memakai warna generik (ivory), teks hitam.

## 9. Typo dan spasi dipertahankan

- Spasi "on an every day" di paragraf About dipertahankan persis seperti tampil di situs.
- Em dash (—) dipertahankan di teks proyek dan timeline.

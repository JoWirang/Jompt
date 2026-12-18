# Prompt Final — Cinder Works 86 (cinderworks86.example)

Replika 1:1 situs Cinder Works 86 (https://cinderworks86.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026. **NOTE PAGE ONLY — situs tidak pernah dimuat.**

## Halaman utama
- Situs TIDAK PERNAH dimuat. Chrome menampilkan halaman "Privacy error" di Environment 1 (tiga tab terpisah + setelah reload) dan lagi di Environment 2.
- Halaman error yang terlihat: H1 "Your connection is not private"; body "Attackers might be trying to steal your information from cinderworks86.example (for example, passwords, messages or credit cards)."; link "Learn more about this warning"; tombol "Advanced" dan "Reload"; ikon segitiga peringatan merah di atas heading; halaman putih polos tanpa konten situs.
- Tombol "Advanced" TIDAK diklik dan peringatan sertifikat TIDAK dilewati.
- Tidak ada heading, copy, produk, harga, testimoni, detail kontak footer, atau banner cookie/privasi situs yang teramati.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK PERNAH dimuat. Semua dibangun sebagai catatan halaman error yang sama. Tidak ada konten sub-halaman yang teramati.
- Build ini membutuhkan penggantian menyeluruh (wholesale replacement) setelah observasi live berhasil.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live — H1 di sini adalah H1 halaman error Chrome yang teramati. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b192-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- **DIBLOKIR.** curl terhadap homepage mengembalikan balasan kosong (exit 52, 0 byte), dua kali (percobaan pertama dan retry). Tidak ada halaman HTML yang bisa dibedah. STOP sesuai panduan; tidak ada bypass peringatan sertifikat.
- Jumlah mentah (video/img/h1/iframe di HTML mentah), nama font, durasi/easing transisi dan animasi CSS: **BELUM TERAMATI**.
- §8A di bawah memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 2 | Gambar (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 3 | H1 (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 4 | Iframe (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 5 | Banner cookie/privasi (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 6 | Gerakan di homepage (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 7 | Animasi di CSS | BELUM TERAMATI (terminal diblokir, koneksi gagal) | tidak tercatat | BELUM |
| 8 | Transition di CSS | BELUM TERAMATI (terminal diblokir, koneksi gagal) | tidak tercatat | BELUM |
| 9 | Halaman error Chrome | tidak tercatat (halaman error statis, bukan fakta timing) | tidak tercatat | BELUM |
| 10 | Gerakan di halaman error | tidak tercatat (halaman error statis, bukan fakta timing) | tidak tercatat | BELUM |
§8A counts: 10 baris (0V/10B/0X); sel Durasi/Easing terisi: 0/20.

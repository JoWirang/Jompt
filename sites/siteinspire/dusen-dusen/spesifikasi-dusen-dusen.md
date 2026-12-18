# Spesifikasi — Cinder Works 86 (cinderworks86.example)

- Situs: https://cinderworks86.example
- Batch: 192 (#958)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1 + Environment 2)
- Inspeksi terminal: DIBLOKIR (koneksi gagal) — lihat bagian Inspeksi Terminal di bawah
- **STATUS: NOTE PAGE ONLY — situs tidak pernah dimuat; penggantian menyeluruh (wholesale replacement) setelah observasi live berhasil.**

## H1 per halaman (teramati di browser)
- index.html: 1 — "Your connection is not private" (H1 halaman error Chrome, BUKAN konten situs)
- pricing.html: 1 — sama (halaman error Chrome; /pricing tidak pernah dimuat)
- about.html: 1 — sama (halaman error Chrome; /about tidak pernah dimuat)
- blog.html: 1 — sama (halaman error Chrome; /blog tidak pernah dimuat)
- contact.html: 1 — sama (halaman error Chrome; /contact tidak pernah dimuat)
- careers.html: 1 — sama (halaman error Chrome; /careers tidak pernah dimuat)

## Video per halaman (teramati di browser)
- Semua halaman: tidak dapat ditentukan — situs tidak pernah dimuat. Di halaman error sendiri: 0 gambar decoded, 0 pending, 0 tidak tersedia.

## Iframe per halaman (teramati di browser)
- Semua halaman: tidak dapat ditentukan — situs tidak pernah dimuat.

## Gambar per halaman (teramati di browser)
- Semua halaman: tidak dapat ditentukan — situs tidak pernah dimuat. Halaman error: 0 gambar decoded, 0 pending, 0 tidak tersedia.

## Inspeksi Terminal — Nilai CSS Terukur
- **DIBLOKIR.** curl terhadap homepage mengembalikan balasan kosong (exit 52, 0 byte), dua kali (percobaan pertama dan retry). Tidak ada halaman HTML yang bisa dibedah. STOP sesuai panduan; tidak ada bypass peringatan sertifikat.
- Akibatnya jumlah mentah (video/img/h1/iframe di HTML mentah), nama font, durasi/easing transisi dan animasi CSS: **BELUM TERAMATI**.
- H1 halaman error Chrome ("Your connection is not private") BUKAN konten situs; halaman ini dibangun sebagai catatan error saja.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Situs TIDAK PERNAH dimuat. Chrome menampilkan halaman "Privacy error" ("Your connection is not private") di Environment 1 (tiga tab terpisah + setelah reload, 22:28–22:29 +03) dan lagi di Environment 2 (22:29 +03).
- Halaman error yang terlihat: H1 "Your connection is not private"; body "Attackers might be trying to steal your information from cinderworks86.example (for example, passwords, messages or credit cards)."; link "Learn more about this warning"; tombol "Advanced" dan "Reload"; ikon segitiga peringatan merah di atas heading; halaman putih polos tanpa konten situs.
- Tombol "Advanced" TIDAK diklik dan peringatan sertifikat TIDAK dilewati.
- Tidak ada heading, copy, produk, harga, testimoni, detail kontak footer, atau banner cookie/privasi situs yang teramati — semua itu TIDAK dapat dilaporkan sebagai "tidak ditemukan" di situs, karena tidak teramati.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK PERNAH dimuat — navigasi langsung tidak diterima selama URL masuk belum berhasil dimuat. Tidak ada konten sub-halaman yang teramati.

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

## §12 Catatan lain
- **Wholesale replacement:** build ini HANYA catatan halaman error. Setelah situs dimuat normal dalam pemeriksaan baru, seluruh build harus diganti dengan replika hasil observasi live.
- Yang memungkinkan observasi berlanjut: kesalahan sertifikat/koneksi situs diperbaiki oleh pemilik situs, atau situs dimuat normal dalam pemeriksaan baru.
- Tidak ada kode error sertifikat spesifik yang ditampilkan di teks halaman.
- Raw-vs-browser: tidak ada (terminal diblokir; browser tidak pernah memuat situs).

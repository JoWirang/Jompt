# Laporan Beda — Ridgeline 607 (gabungan No. 902)

Perbandingan antara situs asli (laporan inspeksi batch 141) dan build replika di `index.html`. Situs FULL, §8A 0/5.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Nav atas + kartu putih | Nav bar biru gelap dan kartu putih kanan tetap di atas viewport selama scroll | Nav dibangun fixed, kartu dibangun sticky | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hero | "Ridgeline 607" + pill "1.5.2", tagline, kartu "100% Free" + tombol hijau "Get it for free" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hover "Get it for free" | Tanpa perubahan terlihat | Tanpa perubahan terlihat | Tidak — §8A r3 BELUM; nilai terminal 0,15 detik DITOLAK sebagai fill |
| 4 | Homepage | Hover "Changelog" | Garis bawah muncul | Garis bawah muncul seketika saat hover, tanpa transition | Tidak — §8A r2 BELUM |
| 5 | Homepage | Video walkthrough | Thumbnail chat + tombol play lingkaran putih; TIDAK diputar | Thumbnail statis + tombol play, tanpa playback | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover tombol play | Tanpa perubahan terlihat | Tanpa perubahan | Tidak — §8A r4 BELUM |
| 7 | Homepage | Section "What is it?" / "But we already have ChatHub or TeamRoom" | Teks verbatim §6 | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Take a closer look" / "It fits in a lot of places" | Caption ponsel + enam heading penggunaan | Dibangun apa adanya; screenshot ponsel sebagai placeholder [GAMBAR] + deskripsi | Tidak |
| 9 | Homepage | System requirements | Hanya baris "5,000 / 32GB / 16CPU" dan "10,000 / 64GB / 32CPU" terlihat; baris atas terpotong | Hanya dua baris teramati yang dibangun | Tidak — dicatat di §11 |
| 10 | Homepage | Installation | "curl ridgeline607.example \| sh" + ikon copy | Dibangun apa adanya | Tidak |
| 11 | Homepage | FAQ | Empat tanya-jawab verbatim | Dibangun apa adanya | Tidak |
| 13 | Testimonials | Masonry kutipan | "Ridgeline 607 Testimonials", masonry 3 kolom, kartu kutipan + penulis | Dibangun sebagai view; kartu sticky ringkas tanpa daftar "What's included?" | Tidak |
| 14 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 15 | — | Durasi | Semua Durasi §8A "tidak tercatat" | Tidak ada animasi berdurasi di build | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Video walkthrough (§8A baris 5, BELUM): hanya thumbnail + tombol play — playback tidak dimulai di observasi; build tidak memutar apa-apa.
- Hover tombol "Get it for free" (§8A baris 3, BELUM): kode punya hover 0,15 detik yang sangat halus dan tidak tertangkap di screenshot — nilai itu DITOLAK sebagai fill; build tanpa perubahan terlihat.
- Tabel System requirements: baris atas terpotong di batas scroll dan tidak terlihat — hanya dua baris teramati yang dibangun.
- Screenshot antarmuka chat dan screenshot ponsel: dibangun sebagai placeholder [GAMBAR] + deskripsi (satu file, tanpa aset eksternal).
- Anomali reload yang mempertahankan posisi scroll — perilaku browser, bukan bagian halaman; tidak direplika.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Nilai terminal lain (token transisi global 0,15 detik, easing cubic-bezier) — terminal-only; tidak dibangun sebagai animasi.

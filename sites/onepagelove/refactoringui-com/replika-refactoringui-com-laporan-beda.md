# Laporan Beda — Dispatch Press Works (gabungan No. 1149)

Perbandingan antara situs asli (laporan inspeksi batch 190) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero (§8A r1) | Hero identik di kedua load; tidak ada fade atau gerakan yang tertangkap dalam dua state dalam satu load | Dibangun statis tanpa animasi load + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat" |
| 2 | Homepage | Hover tombol / baris Readshelf (§8A r2) | Tidak ada perubahan yang terlihat di screenshot | Dibangun tanpa efek hover + §11 | Tidak — §8A r2 BELUM; terminal: ganti warna hover tanpa transition = instan |
| 3 | Homepage | Dialog modal (§8A r3) | Dialog modal terbuka di atas halaman yang meredup; menutupnya kembali ke hero | Dialog TIDAK dibangun sebagai form; tombol "Get two free chapters" data-dead; teks dialog hanya di §12 spesifikasi/prompt + §11 | Tidak — §8A r3 Terverifikasi (buka 300 ms fade + scale 95→100 / tutup 200 ms); modal tidak dibangun karena aturannya teks §12 saja |
| 4 | Homepage | Focus ring (§8A r4) | Setelah dialog ditutup tombol menunjukkan outline ring putih yang sebelumnya tidak ada | Tidak dibangun sebagai state khusus + §11 | Tidak — §8A r4 BELUM; focus ring = state statis, bukan gerak |
| 5 | Homepage | Scroll (§8A r5) | Halaman panjang bergerak melewati viewport sampai baris hak cipta | Halaman dibangun satu kolom panjang dengan scroll normal + §11 | Tidak — §8A r5 BELUM; scroll tanpa animasi |
| 6 | Homepage | Eyebrow hero | "FROM THE CREATORS OF BREEZE CSS · OVER 30,000 COPIES SOLD · ★★★★★ 4.68 ON READSHELF" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | Judul + subjudul hero | "Make your ideas look awesome, without relying on a designer." / "Learn how to design beautiful user interfaces by yourself using specific tactics explained from a developer's point-of-view." | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | Sampul buku hero | Sampul buku besar gelap dengan punggung biru pucat di kanan hero | Dibangun sebagai placeholder sampul gelap dengan punggung biru pucat + §11 | Tidak — sampul asli tidak tersedia sebagai aset |
| 9 | Homepage | Testimoni | 5 kutipan | Kelima kutipan dibangun verbatim + §11 | Tidak |
| 10 | Homepage | Section tengah | "Most design courses are missing the mark." / "Start with a feature, not a layout" / "Don't settle for bad design" / "You don't have to be a designer to make a product look good." | Dibangun verbatim + §11 | Tidak |
| 11 | Homepage | "What we've put together" | "The Book" / "Over 290 pages of practical tactics and design systems, for use in all the projects you build." / "Video tutorials" / teks video / "The Component Gallery" / "Color Palettes" / "Font Suggestions" / "Custom illustrated icons" | Dibangun verbatim + §11 | Tidak |
| 12 | Homepage | Kartu video | "Designing a complex form interface" "11:13", "Building a data-focused dashboard" "17:20", "Styling a text-focused landing page" "12:08" | Dibangun sebagai kartu statis dengan judul dan durasi teks; video TIDAK diputar + §11 | Tidak — durasi adalah teks kartu, bukan animasi |
| 13 | Homepage | Harga | "Book + Videos" "$149", "Book Only" "$99", "Over 20,000 people have used this book to learn how to design better interfaces." | Dibangun verbatim + §11 | Tidak |
| 14 | Homepage | FAQ | "Frequently asked questions" + 8 pertanyaan | Dibangun verbatim sebagai daftar pertanyaan + §11 | Tidak |
| 15 | Homepage | Footer | "Copyright © 2026 Dispatch Press Inc." | Dibangun verbatim + §11 | Tidak |
| 16 | Homepage | Hover-play kartu video (terminal-only) | Terminal: hover memutar video (muted, loop) | TIDAK dipakai di build; kartu video statis + §11 | Tidak — terminal-only, bukan baris §8A; video tidak diputar di observasi |

## Yang tidak bisa direplika (dan kenapa)

- Dialog free-chapters (r3, Terverifikasi): buka 300 ms fade + scale 95→100 / tutup 200 ms — dialog TIDAK dibangun sebagai form; teks hanya di §12 + §11. Tombol "Get two free chapters" data-dead.
- Load hero (r1, BELUM): hero identik di kedua load — dibangun statis tanpa animasi load + §11.
- Hover tombol / baris Readshelf (r2, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover; terminal mengonfirmasi ganti warna hover tanpa transition = instan + §11.
- Focus ring (r4, BELUM): state statis, bukan gerak — tidak dibangun sebagai state khusus + §11.
- Scroll (r5, BELUM): scroll tanpa animasi — halaman dibangun dengan scroll normal + §11.
- Video tutorial: tidak diputar di observasi — kartu video dibangun statis dengan durasi teks; hover-play terminal-only tidak dipakai + §11.
- Sampul buku dan mock-up komponen asli tidak tersedia sebagai aset — dibangun sebagai placeholder berbentuk sampul/mock-up dengan teks yang teramati + §11.
- Tujuan klik "Buy now": BELUM TERAMATI (tidak diklik) — tombol dibangun data-dead + §11.

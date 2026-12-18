# Laporan Beda — Aurelia Lab North (gabungan No. 1101)

Perbandingan antara situs asli (laporan inspeksi batch 181) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero cover image (§8A r1) | Screenshot 1 dan 2 hanya berbeda antar load; tidak ada transisi tengah yang tertangkap dalam satu load | Hero langsung tampil settle sebagai sapuan blur ungu/biru/abu-abu, tanpa animasi muncul + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Bar tipis atas (§8A r2) | Terisi dari kiri saat scroll; panjang berbeda di screenshot 3–15 | Bar terisi sesuai posisi scroll (scroll-linked), tanpa durasi + §11 | Tidak — §8A r2 BELUM (scroll-linked) |
| 3 | Homepage | Gambar proyek (§8A r3) | Muncul dari area hitam/kosong saat masuk viewport; tanpa fade/slide tertangkap | Placeholder gambar statis, tanpa animasi muncul + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Read more" (§8A r4) | Tidak ada perubahan terlihat antara sebelum hover dan saat hover | Tautan tetap biru-hijau terang, tanpa perubahan hover + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover email "hello@aurelialabnorth.example" (§8A r5) | Tidak ada perubahan terlihat; tetap biru-hijau terang | Tautan tetap biru-hijau terang, tanpa perubahan hover + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Klik "Nobel Houses and Lofts" (§8A r6) | Membuka tab baru ke situs eksternal aurelialabnorth.example (navigasi instan) | Tautan data-dead; halaman kedua eksternal hanya didokumentasikan di §9, tidak dibangun + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Celah antar proyek | Celah hitam besar antar proyek | Celah hitam besar antar proyek dibangun apa adanya + §11 | Tidak — perilaku asli |
| 8 | Homepage | Gambar "Hok" | Ikon broken-image di tepi bawah saat kembali ke atas | Label "Hok" dengan ikon broken-image dibangun apa adanya + §11 | Tidak — perilaku asli |
| 9 | Homepage | Teks terpotong | "100 dagen voorstellingen exposities mienskip", "Prijs…", "2001 2003 2005 2007 2009 2011 2013 2015 2017 2019 2021 2023", "Rijksoverheid" terpotong di tepi screenshot | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 10 | Homepage | Judul saja | "Marboei" dan "Leeuwarden-Fryslân 2018" hanya judulnya yang tertangkap legibel | Dibangun judul saja + §11 | Tidak |
| 11 | Homepage | Footer privasi | Baris footer "Using Google Analytics (anonymous) :(" hanya di §12 laporan | Tidak dibangun di build; hanya dicatat di §12 + §11 | Tidak — §12 saja |
| 12 | Homepage | Cookie | Tidak ada cookie banner atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero cover image (§8A r1, BELUM): hanya berbeda antar load — dibangun hero settle tanpa animasi muncul + §11. Terminal-only: fade-in 0,5 detik ease-in-out (Swiper, autoplay delay 2 detik) — nilai terminal, tidak masuk §8A.
- Bar tipis atas (§8A r2, BELUM): scroll-linked — dibangun bar yang terisi sesuai scroll, tanpa durasi + §11. Terminal-only: lebar di-set JS via ScrollMagic, transition width 0,1 detik ease-in-out.
- Gambar proyek (§8A r3, BELUM): tanpa fade/slide tertangkap — dibangun placeholder statis + §11.
- Hover "Read more" dan email (§8A r4–r5, BELUM): tidak ada perubahan terlihat — dibangun tautan statis biru-hijau terang + §11. Terminal-only: transisi warna 0,3 detik ease-in-out ke #00FFFF — nilai terminal, tidak masuk §8A.
- Klik Nobel (§8A r6, BELUM): navigasi instan ke situs eksternal — tautan data-dead; halaman kedua hanya didokumentasikan di §9 + §11.
- Gambar "Hok" broken-image — dibangun label "Hok" dengan ikon broken-image apa adanya + §11.
- Baris footer privasi "Using Google Analytics (anonymous) :(" — hanya di §12, tidak dibangun.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.

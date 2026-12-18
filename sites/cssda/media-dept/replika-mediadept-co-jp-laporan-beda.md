# Laporan Beda — Broadsheet Craft (gabungan No. 931)

Perbandingan antara situs asli (laporan inspeksi batch 147) dan build replika di `index.html`. Situs FULL, §8A 1/6.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline hero | "Always on Your Side" — "Always" serif elegan besar, "on" kecil, "Your Side" tulisan tangan — di atas kolase foto | Dibangun apa adanya; "Always" serif, "Your Side" cursive; fade-in huruf saat load (0,8 detik/huruf, stagger 0,03 detik, ease quart.out) | Tidak — §8A r1 Terverifikasi, fill terminal |
| 2 | Homepage | Kolase hero | Kolase foto bangunan dan billboard, termasuk "ARCADE" dan "ARCADE MUSEUM"; tanpa gerakan terlihat | Placeholder [GAMBAR] + label (foto bangunan/billboard, "ARCADE", "ARCADE MUSEUM"); statis | Tidak — aproksimasi media, §8A r2 BELUM |
| 3 | Homepage | Daftar layanan | "Broadsheet Craft Prime", "Digital Billboards", "Wallscapes", "Billboards", "Flags" huruf serif sangat besar abu-abu pucat + label kecil | Dibangun apa adanya | Tidak |
| 4 | Homepage | Strip transit | "STATION TRAIN BUS AIRPORT LIMOUSINE" berulang, posisi identik 3 detik apart | Dibangun STATIS, posisi tetap | Tidak — §8A r3 BELUM |
| 5 | Homepage | Philosophy | "PHILOSOPHY", "Always on", foto persimpangan "PLAZA 21", "KNITWORKS", "THREADS", "35.0000000° N , 139.0000000° E" | Dibangun apa adanya; foto sebagai placeholder [GAMBAR] + label | Tidak — §8A r5 BELUM, scroll-driven |
| 6 | Homepage | Blok hitam | "BROADSHEET CRAFT STUDIO" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Footer | "CONTACT" serif putih sangat besar, teks Jepang, "BACK TO TOP", "HOME", "ABOUT US", "CONTACT", "Instagram", "PRIVACY POLICY", "© 2024 BROADSHEET CRAFT STUDIO INC." | Dibangun apa adanya; teks Jepang sebagai teks generik penanda | Tidak — teks Jepang tidak tertangkap huruf per huruf, dicatat di §11 |
| 8 | Homepage | Header/nav | Logo "Broadsheet Craft" di atas blok merah-oranye, "ABOUT US", "CONTACT" | Dibangun apa adanya; hover tanpa perubahan gerak | Tidak — §8A r4 BELUM |
| 9 | Homepage | Area putih kosong | Area putih kosong besar antara Philosophy dan blok hitam saat scroll naik dari footer | TIDAK direplika — build menampilkan section berurutan tanpa celah | Tidak — penyebab tidak tercatat, dicatat di §11 |
| 10 | Homepage | Posisi scroll load 2 | Load 2 mempertahankan posisi scroll setelah kembali dari About | TIDAK direplika — build selalu tampil dari atas saat pindah view | Tidak — dicatat di §11 |
| 11 | About | Halaman kedua | "We are Broadsheet Craft", teks Jepang, "A dedicated team of professionals…" (terpotong), menu Jepang vertikal kanan | Dibangun sebagai view; baris Inggris dipertahankan terpotong; teks Jepang generik penanda | Tidak |
| 12 | — | Transisi halaman | Lewat layar hitam "Broadsheet Craft" | Instant swap antar view, tanpa layar hitam berdurasi | Tidak — §8A r6 BELUM |
| 13 | — | Cookie/privasi | Tidak ada banner/strip/modal cookie terlihat; link "PRIVACY POLICY" di footer | Tidak dibangun apa-apa soal cookie; link "PRIVACY POLICY" dibangun | Tidak |
| 14 | — | Durasi | §8A r1 Terverifikasi dengan fill; sisanya "tidak tercatat" | Fade-in huruf 0,8 detik/huruf + stagger 0,03 detik; tidak ada animasi berdurasi lain | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Area putih kosong besar antara Philosophy dan blok hitam saat scroll naik (§11): penyebab tidak tercatat, tidak ada mekanisme yang terukur; build menampilkan section berurutan.
- Posisi scroll yang dipertahankan di load 2 (§11): perilaku sesi browser, bukan bagian halaman; build selalu tampil dari atas.
- Kolase hero dan foto Philosophy: placeholder [GAMBAR] + label (satu file, tanpa aset eksternal).
- Teks Jepang footer dan About: tidak tertangkap huruf per huruf di screenshot — dibangun sebagai teks Jepang generik penanda, bukan salinan isi asli.
- Rotasi gambar splash 4 detik + clip-path 0,7 detik + scale 4 detik dan pola reveal on-scroll (stagger 0,03 / 0,8 detik) — terminal-only, kandidat, tidak dipakai karena belum pasti milik elemen §8A r2/r5.
- Transisi halaman layar hitam: tirai tampil/hilang tanpa transition di kode; build instant swap.

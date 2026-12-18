# Laporan Beda — Tessa Mercer East (gabungan No. 847)

Perbandingan antara situs asli (laporan inspeksi batch 130) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader hitam "Tessa Mercer East" | Huruf sangat besar pucat di atas hitam saat load | TIDAK dibangun (loader, excluded) | Tidak — §8A r3 excluded |
| 2 | Homepage | Hero video di dalam huruf | "The life" / "of" / "Tessa Mercer East" — huruf diisi video yang bergerak; dua frame berbeda tertangkap | Dibangun sebagai huruf raksasa dengan placeholder video berlabel di dalamnya; skala mengikuti scroll (scroll-linked) | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat" |
| 3 | Homepage | "Sound – On" | Terpotong di tepi kanan pada satu tampilan sebagai "Sound – O" | Dibangun sebagai "Sound – On" apa adanya | Tidak — §11 |
| 4 | Homepage | Panel horizontal | "MASTER" / "OF HIS" / "CRAFT" / "OFF" (terpotong) / "THE FIELD" / "See Tessa Mercer East's Accomplishments" — bergeser menyamping terkait scroll vertikal | Dibangun sebagai strip horizontal yang bisa di-scroll (scroll-linked), bukan animasi ber-timer | Tidak — §8A r2 BELUM (demote parent) |
| 5 | Homepage | Grid galeri | Grid foto tanpa heading yang terlihat | Dibangun sebagai grid placeholder foto berlabel tanpa heading | Tidak — §11 |
| 6 | Homepage | Newsletter | "Join the newsletter" / "for all things Tessa Mercer East." / "Subscribe" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Footer | "Get in touch" / "Send us a message" / "Tessa Mercer East" raksasa / "2025© ALL RIGHTS RESERVED" / sosial + legal | Dibangun apa adanya | Tidak |
| 8 | Homepage | Hover navigasi | Underline muncul di bawah "GALLERY"/"CONTACT", tanpa gerak | Underline saat hover dibangun | Tidak — §8A r4 BELUM |
| 9 | Homepage | Blank putih di beberapa posisi scroll | Halaman putih kosong dengan header dan mark "da" saja | Tidak dibangun sebagai animasi; didokumentasikan §11 | Tidak — rendering state |
| 10 | /journey | Halaman kedua | Tahun 2002–2024, "2002" raksasa, "JANUARY" / "Tessa Mercer East joins the youth setup of FK Austria Wien aged 10. The beginning of his illustrious football journey."; blok biru-ungu menutupi foto pada reload akhir | Dibangun sebagai view kedua; blok biru-ungu TIDAK dibangun (load-state) | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Preloader (§8A baris 3, excluded): loader — TIDAK dibangun (preseden loader). Nilai terminal loader (0,75 detik default, progress bar 4 detik, Flip 1,2 detik) hanya di section INSPEKSI TERMINAL pada prompt.
- Video hero (§8A baris 1, Terverifikasi): video asli tidak tersedia — dibangun sebagai placeholder video berlabel di dalam huruf, scroll-linked; durasi "tidak tercatat". Nilai terminal (scale 1,25→1, scrub) DITOLAK sebagai fill durasi.
- Panel horizontal (§8A baris 2, BELUM): DEMOTE parent T→BELUM — perubahan kontinu ditentukan posisi scroll — dibangun scroll-linked, bukan animasi ber-timer. Tidak ada tween horizontal berdurasi di terminal.
- Blok biru-ungu (§8A baris 5, BELUM): load-state antar load — TIDAK dibangun; token warna hanya di section INSPEKSI TERMINAL pada prompt.
- Blank putih (§11): rendering state di beberapa posisi scroll — didokumentasikan, tidak dibangun sebagai animasi.
- Grid galeri tanpa heading (§11): dibangun tanpa heading, placeholder foto berlabel.
- Hover underline (§8A baris 4, BELUM): underline muncul tanpa gerak — build dengan underline saat hover. Nilai terminal 0,2 detik hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Tidak ada modal cookie di situs ini.

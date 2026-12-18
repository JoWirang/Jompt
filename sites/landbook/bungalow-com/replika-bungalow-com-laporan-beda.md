# Laporan Beda — Kestrel Works House (gabungan No. 1036)

Perbandingan antara situs asli (laporan inspeksi batch 168) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel kartu properti hero (§8A r1) | Set kartu berbeda antar load (Philadelphia / Washington DC, lalu Dazzling Woodridge / Silver Spring, lalu Brightwood Park / Wicker Park); tidak ada pergantian slide tertangkap dalam satu load | Dibangun sebagai set kartu statis load 1 + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Peta di belakang kartu hero (§8A r2) | Peta statis di screenshot, tidak ada gerak tertangkap | Dibangun sebagai area peta statis + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover menu "Renters" (§8A r3) | Item ter-highlight abu-abu muda, tanpa gerak; tidak ada dropdown yang terlihat terbuka | Dibangun tanpa efek hover dan tanpa dropdown + §11 | Tidak — §8A r3 BELUM (hover tanpa gerak) |
| 4 | Homepage | Hover tombol "Start Your Search" (§8A r4) | Tidak ada perubahan tertangkap | Dibangun tanpa efek hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Kemunculan bagian saat scroll (§8A r5) | Konten muncul saat di-scroll ke view | Dibangun sebagai bagian-bagian penuh yang terlihat saat scroll halaman (state akhir, tanpa animasi kemunculan) + §11 | Tidak — §8A r5 BELUM (scroll-driven) |
| 6 | Homepage | Hero blank saat load pertama (§8A r6) | Screenshot pertama halaman putih kosong (hanya header), konten muncul di screenshot berikutnya | Dibangun langsung sebagai state akhir; loader TIDAK dibangun + §11 | Tidak — §8A r6 BELUM (loading) |
| 7 | Homepage | Set kartu load 2 dan reload final | Kartu Dazzling Woodridge / Silver Spring (load 2) dan Brightwood Park / Wicker Park (reload final) | Hanya didokumentasikan di §6/§7; tidak dibangun sebagai carousel + §11 | Tidak — set kartu berbeda tiap load |
| 8 | Homepage | Teks terpotong | "Bright & Com…", "$2,700 /m", "Lovely Silver S…", "…table Home", "…tire home", "near Damen S…", "$960 $92…", dan kalimat-kalimat bagian tengah yang terpotong | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 9 | /about | Halaman kedua About | "OUR MISSION", "To deliver beautiful, flexible, and accessibly priced housing, helping everyone feel at home in their community.", header juga menampilkan "Investors" | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |
| 10 | Homepage | Label "mapbox" di hero | Teks kecil "mapbox" terlihat di hero | Dibangun apa adanya sebagai teks kecil + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Carousel kartu properti (§8A r1, BELUM): set kartu berbeda antar load, bukan dalam satu load — dibangun set load 1 statis + §11.
- Peta hero (§8A r2, BELUM): tidak ada gerak tertangkap — dibangun area peta statis.
- Hover menu/tombol (§8A r3–r4, BELUM): tanpa gerak — dibangun tanpa efek hover.
- Kemunculan saat scroll (§8A r5, BELUM): scroll-driven — dibangun bagian penuh tanpa animasi.
- Hero blank saat load (§8A r6, BELUM): loading — dibangun state akhir, loader TIDAK dibangun.
- Set kartu load 2 / reload final: hanya didokumentasikan, tidak dibangun sebagai carousel.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada teks cookie banner, strip, atau modal di situs ini.

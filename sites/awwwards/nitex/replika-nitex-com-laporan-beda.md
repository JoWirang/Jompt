# Laporan Beda — Bramble & Oak Systems (gabungan No. 1011)

Perbandingan antara situs asli (laporan inspeksi batch 163) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Foto-foto + headline; hero tidak render pada capture awal tiap load (hitam, lalu layar lime penuh, lalu foto) | Dibangun state akhir (foto placeholder berlabel + headline terlihat), tanpa state loading | Tidak — §8A r1 BELUM; foto asli tidak bisa di-embed |
| 2 | Homepage | Hover "MEET Bramble & Oak Systems" | Foto dan headline menjadi terlihat setelah capture hover | Tombol "MEET Bramble & Oak Systems" dibangun sebagai tautan view halaman kedua (Inside Bramble & Oak Systems); tidak ada reveal hover | Tidak — §8A r2 BELUM |
| 3 | Homepage | Bar bawah "GET STARTED [100%]" | Nilai persentase berubah mengikuti posisi scroll | Dibangun statis membaca "GET STARTED [100%]" | Tidak — §8A r3 BELUM (scroll-driven) |
| 4 | Homepage | Video WHAT WE DO | Video still dengan kontrol play; tidak ada perubahan frame tertangkap | Placeholder video still berlabel + tombol play (tidak memutar) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Header | "Bramble & Oak Systems" / "MEET Bramble & Oak Systems" / "GET STARTED", tetap di atas saat scrolling | Dibangun sticky di atas | Tidak — §8A r5 BELUM (fixed/sticky) |
| 6 | Homepage | Section [01] OUR STORY | Huruf besar terpotong di tepi screenshot "ROM VISI" / "TO GLOB" / "IMPAC" | Dibangun apa adanya dalam bentuk terpotong, tidak dilengkapi | Tidak |
| 7 | Homepage | Strip logo | "TIDEWELL CO" / "MANGROVE" / "zalora-net" / "nextdoor-wear" / "simmonds" / "INDOTEX" / "sallow group" / "RIVER ISLET" / "LAURENT" | Dibangun apa adanya sebagai teks | Tidak |
| 8 | Homepage | Section [04] HOW WE HELP | "1 CHANGE FIXED COST TO VARIABLE" / "2 FOCUS ON YOUR BRAND" / "3 SCALE WITH EFFICIENCY" (sebagian terlihat di tepi bawah) + kotak lime | Dibangun apa adanya; langkah 3 dibangun penuh dari teks yang tercatat | Tidak |
| 9 | Inside Bramble & Oak Systems | Statistik + milestone + lokasi | "170 EXPERT TEAM" / "7 OFFICES" / "80 BRANDS PARTNERED" / "130 FACTORIES VETTED" / "KEY MILESTONES [02]" / "OUR LOCATIONS [03]" | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 10 | Homepage | Navigasi otomatis ke /get-started | Tab pindah sendiri ke /get-started setelah scroll ke footer di load 1 tanpa klik | TIDAK dibangun | Tidak — anomali, dicatat di §11 |
| 11 | Homepage | Cookie / privacy | Tidak ada teks cookie / privacy yang terlihat di screenshot mana pun | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero (§8A baris 1, BELUM): foto asli tidak bisa di-embed — build memakai placeholder foto berlabel + state akhir, tanpa state loading hitam/lime.
- Video WHAT WE DO (§8A baris 4, BELUM): hanya video still yang teramati — build memakai placeholder still + tombol play tanpa pemutaran. Nilai terminal (mux-video fade opacity 0,5 detik) tetap terminal-only di section INSPEKSI TERMINAL, bukan fill §8A.
- Bar progress "GET STARTED [100%]" (§8A baris 3, BELUM): indikator scroll-driven — dibangun statis membaca "[100%]", tanpa perubahan mengikuti scroll.
- Navigasi otomatis ke /get-started: anomali load 1 tanpa klik — sengaja tidak dibangun; dicatat di §11 spec dan prompt.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, semua durasi "tidak tercatat").

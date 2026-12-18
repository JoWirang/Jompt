# Laporan Beda — Harbor Craft 42 (gabungan No. 1051)

Perbandingan antara situs asli (laporan inspeksi batch 171) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load-in blur→tajam (§8A r1) | Heading blur di satu screenshot lalu tajam di berikutnya; dalam satu screenshot bagian atas sudah tajam sementara "What's inside" + footer masih blur (stagger per section) | Dibangun dengan animasi rise 0,7 detik + stagger 70 ms per indeks (nilai fill terukur terminal: cubic-bezier(0.2,0.7,0.2,1), blur(2px)→none, translateY(6px)→0) | Tidak — nilai terukur |
| 2 | Homepage | Hover tombol "Join" (§8A r2) | Tidak ada perubahan terlihat di screenshot sebelum dan sesudah hover | Dibangun tanpa efek hover | Tidak — §8A r2 BELUM (hover tanpa gerak) |
| 3 | Homepage | Hover field email (§8A r3) | Tidak ada perubahan terlihat di screenshot sebelum dan sesudah hover | Dibangun tanpa efek hover/focus gerak | Tidak — §8A r3 BELUM (hover tanpa gerak) |
| 4 | Homepage | Halaman kedua | Footer "harborcraft42.example" mengarah ke homepage yang sama; tidak ada halaman kedua | Tidak dibangun (tanpa view kedua); "harborcraft42.example" tampil sebagai teks footer | Tidak — tidak ada halaman kedua |
| 5 | Homepage | Teks cookie | Tidak ada teks cookie yang terlihat | Tidak dibangun | Tidak — tidak ada teks cookie |
| 6 | Homepage | Layout satu viewport | Seluruh homepage muat satu viewport; scroll tidak mengubah apa pun | Dibangun satu kolom tengah sempit dalam satu viewport | Tidak |
| 7 | Homepage | Logo + pill "In the works" | Kotak hitam dengan tanda silang/bintang putih; pill pucat berisi dot hijau + "In the works" | Dibangun sebagai kotak hitam bertanda silang putih + pill berisi dot hijau + "In the works" | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Efek hover tombol "Join" / field email (§8A r2–r3, BELUM): tidak ada perubahan teramati — dibangun tanpa efek hover.
- Halaman kedua: tidak ada — footer "harborcraft42.example" mengarah ke homepage yang sama; tidak dibangun.
- Tidak ada stand-in berangka di build ini; satu-satunya animasi berdurasi memakai nilai terukur terminal (§8A r1: 0,7 detik + stagger 70 ms); §8A r2–r3 tetap "tidak tercatat".
- Tidak ada teks cookie di situs ini.

# Laporan Beda — Dispatch Press Two (gabungan No. 889)

Perbandingan antara situs asli (laporan inspeksi batch 138) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro huruf | Satu huruf hitam besar di layar putih per load ("h", "t", "e", "q") | TIDAK dibangun (loader) | Tidak — §8A r2 BELUM, loader dikecualikan |
| 2 | Homepage | Cover slideshow | Slideshow fullscreen auto-advance, 9+ slide teramati, hanya "B" putih kecil kiri atas | Dibangun sebagai first view: 10 slide placeholder berlabel auto-advance + "B" kiri atas; klik gambar menutup cover dan menampilkan index | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; interval memakai stand-in 5 detik/slide (§11) |
| 3 | Homepage | Slide "Atelier" | Layar hitam dengan teks putih terbalik besar "Atelier" (satu frame) | Dibangun sebagai satu slide statis dengan teks "Atelier" terbalik | Tidak — §8A r3 BELUM, satu frame |
| 4 | Homepage | Index | Latar hitam, teks putih, navigasi "Brand identity / Print / Digital / Spatial / All projects" dan "Enquire", daftar klien alfabetis | Dibangun apa adanya; tersembunyi sampai cover di-dismiss dengan klik gambar | Tidak |
| 5 | Homepage | Daftar klien | 41 entri teramati; entri di bawah lipatan tidak terlihat | Dibangun HANYA 41 entri teramati (§7 spec); sisanya tidak dikarang | Tidak — §11 |
| 6 | Homepage | Hover index | "Design Museum" → preview potret Dieter Rams + "Dieter Rams: Less and More"; "Nick Hart" → potret blur + logo "NICK HART" + "Clothing brand"; muncul instan, item bergeser kanan | Preview muncul instan saat hover (tanpa gerak); item bergeser kanan tidak direplika sebagai animasi | Tidak — §8A r4 BELUM, instant swap |
| 7 | Homepage | Link index | Tidak bisa diklik sampai cover ditutup | Index tersembunyi sampai cover di-dismiss; baru lalu nama klien bisa di-hover/diklik | Tidak — §11 |
| 8 | Halaman kedua | Nick Hart | Terbuka ke layar hitam seluruhnya dulu, lalu halaman putih: header "B Nick Hart", "About / Brand identity" (Brand identity merah), potret fashion hitam-putih setelah scroll; tanpa teks body terlihat | Dibangun sebagai view dalam file yang sama (top view): halaman putih, header "B Nick Hart" + "About / Brand identity", potret sebagai placeholder; layar hitam sesaat tidak direplika | Tidak — §11 |
| 9 | Homepage | Footer | Tidak ada footer terlihat | Tidak dibangun | Tidak |
| 10 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Interval slideshow (§8A baris 1, Terverifikasi, durasi "tidak tercatat"): interval auto-advance dan durasi transisi tidak terukur — terminal DIBLOKIR (halaman bot-check "One moment, please…"). Build memakai STAND-IN 5 detik/slide agar slideshow bisa auto-advance; nilai ini dinyatakan di §11 spec dan §11 prompt final. Nilai `5000` dan `spin 1s` milik halaman challenge bot-check TIDAK PERNAH dipakai — bukan interval situs, bukan durasi transisi/intro.
- Intro huruf (§8A baris 2, BELUM): loader, tidak dibangun.
- Frame "Atelier" terbalik (§8A baris 3, BELUM): hanya satu frame tertangkap, rotasi tidak teramati sebagai gerak kontinu — dibangun statis.
- Preview hover index (§8A baris 4, BELUM) dan dismiss cover (§8A baris 5, BELUM): instant swap, tanpa gerak — dibangun tanpa animasi.
- Daftar klien di bawah lipatan: tidak terlihat di screenshot, tidak dikarang.
- Halaman Nick Hart: layar hitam sesaat saat muat tidak direplika (waktu muat, bukan animasi); tidak ada teks body yang terlihat untuk dibangun.
- Warna build memakai warna bernama umum saja (black, white, dimgray, gold) sebagai aproksimasi — terminal diblokir sehingga tidak ada nilai warna situs yang terukur.

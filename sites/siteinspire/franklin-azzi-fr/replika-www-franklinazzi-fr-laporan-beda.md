# Laporan Beda — Monolith Atelier 52 (gabungan No. 1124)

Perbandingan antara situs asli (laporan inspeksi batch 185) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "OFFICE" (§8A r1) | Underline muncul di bawah "OFFICE"; teks header lain tidak berubah; tanpa frame gerak | "OFFICE" bergaris bawah saat hover dengan transisi border-bottom-color 0,3 detik (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat" |
| 2 | Homepage | Hover gambar proyek pertama (§8A r2) | Label hitam "MONTPARNASSE TOWER, NOUVELLE AOM" muncul di atas gambar; tanpa frame slide/fade | Label hitam muncul instan saat hover; underline label bertransisi 0,3 detik (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 3 | /projects/montparnasse-tower-nouvelle-aom | Hero halaman proyek (§8A r3) | Gradient blur merah muda/ungu/hijau, tetap blur di dua screenshot, tidak menajam | Hero gradient blur merah muda/ungu/hijau yang tetap blur, tidak menajam + §11 | Tidak — §8A r3 BELUM, durasi "tidak tercatat" |
| 4 | Homepage | Grid proyek saat scroll (§8A r4) | Gambar masuk saat scroll, banyak tile tetap placeholder abu-abu pucat | Grid campuran tile foto (gradient warna muted) dan tile placeholder abu-abu pucat yang tetap placeholder; tile foto tampil dengan transisi penghapusan latar placeholder 0,25 detik + delay 0,25 detik (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r4 BELUM, durasi "tidak tercatat" |
| 5 | Homepage | Header | "OFFICE" "Monolith Atelier 52" "NOTICE"; "SEARCH"; tab "SELECTION" (underlined) "PROJECTS" "ENDOWMENT FUNDS" "NEWS" | Dibangun sama persis | Tidak |
| 6 | Homepage | Footer | Sticky di bawah: "OFFICE" "PROJECTS" "NOTICE"; "ENGLISH +" "CONTACT" "LEGAL NOTICE" "INSTAGRAM" "LINKEDIN" | Footer sticky di bawah dengan teks yang sama + §11 | Tidak — perilaku asli |
| 7 | /projects/montparnasse-tower-nouvelle-aom | Teks halaman proyek | "FRANCE, 2027" "ARCHITECTURES"; judul; kutipan; 5 paragraf teks kapital, paragraf terakhir terpotong di tepi bawah screenshot | Dibangun sebagai view kedua dengan teks yang sama; paragraf terakhir berakhir di "TO MAKE MONTPARNASSE TOWER" seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 8 | Homepage | Caption grid proyek | Tidak ada caption yang terlihat di screenshot mana pun | Tile proyek tanpa caption (kecuali label hover tile pertama) + §11 | Tidak — tidak teramati |
| 9 | Homepage | Banner cookie / teks consent | Tidak ada banner cookie; hanya "LEGAL NOTICE" di footer | Tidak ada banner cookie yang dibangun; "LEGAL NOTICE" hanya sebagai teks footer + §11 | Tidak — banner cookie tidak pernah dibangun |
| 10 | Homepage | Nama/jumlah proyek di grid | Tidak tercatat di laporan (foto tanpa caption) | Jumlah tile grid di build adalah perkiraan tata letak, bukan jumlah terukur; tidak ada nama proyek karangan + §11 | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Hover "OFFICE" (r1, BELUM) dan hover label proyek (r2, BELUM): kemunculan teramati instan tanpa frame gerak — dibangun instan; nilai terminal-only 0,3 detik dipakai hanya sebagai transisi halus tanpa klaim §8A; §8A tetap "tidak tercatat" + §11.
- Hero halaman proyek (r3, BELUM): tetap blur gradient, tidak menajam — dibangun sebagai gradient blur yang tetap blur; penghapusan background placeholder 0,25 detik + delay 0,25 detik adalah mekanisme load gambar, BUKAN deblur + §11.
- Grid proyek (r4, BELUM): scroll-linked loading, banyak tile tetap placeholder — dibangun campuran tile foto dan placeholder abu-abu; nama dan jumlah proyek tidak tercatat di laporan sehingga tidak dikarang + §11.
- Banner cookie: tidak ada di situs asli dan tidak pernah dibangun + §11.
- Klik "OFFICE", "NOTICE", "SEARCH", tab "PROJECTS" / "ENDOWMENT FUNDS" / "NEWS", dan gambar proyek selain yang pertama: tidak teramati — dibangun sebagai data-dead (tidak bernavigasi) + §11.

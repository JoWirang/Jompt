# Laporan Beda — Cinder Works 20 (gabungan No. 1104)

Perbandingan antara situs asli (laporan inspeksi batch 181) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Statistik count-up (§8A r3) | Angka menghitung naik dalam satu load tanpa reload: 2,354 / 3,427 / 111 / 51 lalu 3,350 / 4,878 / 159 / 74; terminal: data-count-time 2000, easing easeOutExpo, 0 → 3.350 / 4.878 / 159 / 74 | Count-up JS nyata 2 detik (easeOutExpo) dari 0 ke angka settled 3.350 / 4.878 / 159 / 74, dipicu sekali saat masuk viewport; nilai mid-count tidak dibangun + §11 | Tidak — §8A r3 Terverifikasi, FILL 2.000 ms (2 detik), easing easeOutExpo |
| 2 | Homepage | Gambar grid hero (§8A r1) | Placeholder gelap dengan garis diagonal di load 1, foto di load 2 | Tile foto dalam keadaan termuat (state akhir), tanpa placeholder + §11 | Tidak — §8A r1 BELUM (beda antar load) |
| 3 | Homepage | Header atas (§8A r2) | Bersembunyi saat scroll ke bawah, muncul lagi saat scroll ke atas; scroll-linked | Header bersembunyi/muncul saat scroll dengan transisi halus 0,1 detik linear (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hover "Who We Are" (§8A r4) | Membuka menu dropdown (About / How We Work / How We Collaborate / Team / Careers / Contact); label menjadi biru-hijau terang; menu muncul sekaligus tanpa slide/fade | Menu dropdown muncul sekaligus saat hover, tanpa animasi + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "Give" (§8A r5) | Tidak ada perubahan yang terlihat | Tanpa efek hover khusus + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Klik "Our Work" (§8A r6) | Membuka menu dropdown (Technologies / Impact Report / Publications); alamat berubah menjadi hash; menu muncul sekaligus | Klik membuka menu sekaligus; "Technologies" membuka view kedua + §11 | Tidak — §8A r6 BELUM |
| 7 | /technologies/ | Kartu kategori | "Diagnostics" / "Therapeutics" / "MedTech" / "Sustainability"; placeholder gelap di load pertama, foto termuat setelah reload | Kartu dengan tile gelap bergaya placeholder + label kategori; hover zoom gambar 2 detik linear (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — dibangun apa adanya |
| 8 | Homepage | "Our Work" sebagai menu parent | Bukan halaman; klik hanya membuka menu + hash | Dibangun sebagai menu parent; bukan halaman + §11 | Tidak — perilaku asli |
| 9 | Homepage | Banner cookie | Tidak ada banner cookie atau modal di screenshot mana pun; footer hanya berisi tautan "Privacy Policy" | Tidak ada banner cookie yang dibangun; hanya tautan "Privacy Policy" di footer + §11 | Tidak — tidak ada banner di situs asli |

## Yang tidak bisa direplika (dan kenapa)

- Gambar grid hero (§8A r1, BELUM): beda antar load — dibangun state akhir (tile termuat) + §11.
- Header sembunyi/muncul (§8A r2, BELUM): scroll-linked — nilai terminal-only 0,1 detik linear dipakai di build sebagai transisi halus tanpa klaim §8A; §8A tetap "tidak tercatat" + §11.
- Hover "Who We Are" (§8A r4, BELUM) dan klik "Our Work" (§8A r6, BELUM): display swap instan tanpa transisi — dibangun menu yang muncul sekaligus + §11.
- Hover "Give" (§8A r5, BELUM): tanpa perubahan terlihat — dibangun tanpa efek hover + §11.
- Kartu kategori Technologies: placeholder gelap di load pertama — dibangun tile gelap bergaya placeholder + label; hover zoom 2 detik linear adalah nilai terminal-only untuk elemen ini, tanpa klaim §8A + §11.
- Foto-foto asli (grid hero, banner "A FORCE OF NATURE", kartu spinout, kartu kategori) — tidak tersedia sebagai aset; dibangun sebagai tile berwarna tanpa foto asli.
- Statistik count-up (§8A r3, Terverifikasi): hanya angka settled yang dibangun; nilai mid-count hanya bukti di §7/§8A, bukan bagian build + §11.

# Laporan Beda — Chronicle Nine Craft (gabungan No. 1064)

Perbandingan antara situs asli (laporan inspeksi batch 173) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Tile-tile proyek (§8A r1) | Screenshot pertama load pertama menunjukkan area kosong tempat gambar proyek masih loading; screenshot kedua dalam load yang sama menunjukkan gambar sudah termuat | Dibangun dengan gambar langsung tampil (placeholder gambar berlabel); tidak ada animasi kemunculan | Tidak — §8A r1 BELUM (loading, bukan gerak) |
| 2 | Homepage | Hover "Services" (§8A r2) | Setelah hover, menu tampil "Services", "Branding", "Web Design", "UI+UX", "Web Development", "AI Products", "Go Global", "Areas", "Web3", "Fintech", "Crypto", "AI & SaaS" dan "Go Global With Chronicle Nine Craft", label berubah oranye | Dropdown dibangun sebagai menu yang terbuka saat klik/hover tanpa animasi slide/fade; label berubah oranye saat hover | Tidak — §8A r2 BELUM (instant swap + colour swap) |
| 3 | Homepage | Hover tile "GenToo" (§8A r3) | Tidak ada perubahan terlihat pada tile itu sendiri | Dibangun tanpa efek hover pada tile | Tidak — §8A r3 BELUM |
| 4 | Homepage | Tile "Kinescope" (§8A r4) | Tile hitam di semua load; video tidak pernah bermain; di satu screenshot load kedua tile sempat putih kosong saat gambar belum muncul | Dibangun hitam dengan label placeholder video, bukan video yang diputar + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Logo klien (§8A r5) | Versi hitam dan berwarna muncul bersamaan dalam satu screenshot; tidak ada perubahan berpasangan yang tertangkap | Logo dibangun sebagai teks statis, tanpa perubahan hitam-ke-berwarna | Tidak — §8A r5 BELUM |
| 6 | Homepage | Kartu cookie kiri-bawah | Kartu putih fixed di kiri bawah, hadir di semua screenshot; menutupi caption "GenToo" dan tile "Cosmic Jet"; teks di §12 | TIDAK dibangun; teksnya hanya di §12 spec/prompt | Tidak — kartu cookie tidak pernah dibangun |
| 7 | Homepage | Caption "GenToo" + tile "Cosmic Jet" | Tertutup kartu cookie di semua screenshot (hanya bagian atas "GenToo" yang terlihat di bawah kartu) | "GenToo" dan "Cosmic Jet" dibangun dengan teks lengkapnya seperti teramati di luar area tertutup; bagian yang tertutup dicatat di §11, tidak dikarang | Tidak — bagian tertutup dicatat di §11 |
| 8 | Homepage | Section "Who we are" | Dilewati saat scroll, tapi screenshot-nya tidak terkirim; tidak ada teks verbatim yang dikutip | Tidak dibangun + §11 | Tidak — tidak ada teks teramati |
| 9 | Homepage | Highlights — enam gambar | Satu posisi scroll menampilkan enam gambar sebagai kartu putih kosong (gambar belum dimuat saat capture) | Keenam kartu dibangun sebagai placeholder gambar berlabel + §11 | Tidak — gambar asli belum termuat saat capture |
| 10 | Homepage | FAQ / ulasan / Highlights | Beberapa jawaban dan deskripsi terpotong di tepi screenshot | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak — teks terpotong dikutip apa adanya |
| 11 | /works | Halaman kedua Works | "Home / Works" / "Works" / "The Chronicle Nine Craft portfolio" / "View all Web Brand Identity UI+UX Brand Identity & Web" / "GenToo" / "theScreener" / "Kinescope", dengan kartu cookie yang sama di kiri bawah | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video "Kinescope" (§8A r4, BELUM): tidak ada perubahan frame yang tertangkap — tile dibangun hitam dengan label placeholder video statis + §11.
- Section "Who we are": screenshot tidak terkirim — tidak dikutip dan tidak dibangun + §11.
- Bagian yang tertutup kartu cookie (caption "GenToo" lengkap, tile "Cosmic Jet"): tertutup di semua screenshot — tidak dikarang + §11.
- Enam gambar Highlights yang putih kosong saat capture: dibangun sebagai placeholder gambar berlabel + §11.
- Kartu cookie: teks hanya di §12; TIDAK dibangun.
- TIDAK ADA stand-in §11 untuk situs ini.

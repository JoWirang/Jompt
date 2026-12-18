# Laporan Beda — Baseline Studio Group (gabungan No. 336)

Perbandingan antara situs asli (laporan inspeksi batch 28 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Grid | Grid 3 kolom × 2 baris dalam satu viewport penuh (1919×998), tanpa scroll terlihat, ditambah bar footer putih tipis | Grid 3×2 satu viewport (100vh) + bar footer | Tidak |
| 2 | Homepage | Tile kiri atas | Serif hitam sangat besar "FO" di atas "RA" di latar putih | Sama, serif tebal "FO" / "RA" | Tidak |
| 3 | Homepage | Tile tengah atas | Blok solid rust / oranye terbakar | Blok warna rust | Tidak |
| 4 | Homepage | Tile kanan atas | Putih, teks sans-serif hitam kecil di sudut: "RAUM" kiri atas, "FÜR" kanan atas, kata berputar di tengah, "Strategy & Communication", "Wien & Berlin", "Wer wir sind / Doing it FOR A reason. / Erfahren Sie mehr" | Sama, semua teks di tile yang sama | Tidak — penempatan tiap teks ke sudut tile mengikuti laporan; laporan tidak memetakan satu-per-satu |
| 5 | Homepage | Kata berputar | "KAMPAGNEN" / "ERLEBNISSE" / "GEDANKEN" / "ENTDECKUNGEN", satu tampil pada satu waktu, slide vertikal/clip reveal (tertangkap terpotong di tengah perubahan) | Kata berputar dengan slide vertikal dari bawah (clip reveal), urutan yang sama | Tidak — interval rotasi dan durasi slide di build adalah nilai simulasi, bukan durasi terukur (§8A tetap "tidak tercatat") |
| 6 | Homepage | Tile foto bawah | Foto pria berjanggut (langit biru pucat) dengan pil "Meet our Team"; blok lilac-pink dengan gambar persegi kecil + "Newsfeed / Einladung zu KUNST SCHAUEN im Ersten… / Mehr lesen"; foto gelas minuman warna-warni dengan pil "Our Projects" | Blok placeholder warna netral (tanpa gambar) dengan pil dan teks yang sama | Tidak — file mandiri tanpa aset eksternal; foto tidak direplika sebagai gambar |
| 7 | Homepage | Judul newsfeed | "Einladung zu KUNST SCHAUEN im Ersten…" — terpotong seperti tampil di layar | Sama, tetap terpotong | Tidak |
| 8 | Homepage | Footer bar | "Baseline Studio Group Strategy and Communication" / "Follow on Instagram" / "About Team Work Contact" | Sama | Tidak |
| 9 | Work | Kolom kiri | Wordmark serif hitam besar "FO RA", blok teal gelap "Say hi!" + "Wir freuen uns von dir zu hören!" (tetap diam saat scroll) | Sama, kolom kiri sticky | Tidak |
| 10 | Work | Daftar case study | Heading "Casestudies", 35 entri (nama + baris layanan + "Mehr lesen"), termasuk klien berulang dan 3 baris layanan terpotong | Sama, 35 entri berurutan, baris terpotong tetap terpotong | Tidak |
| 11 | Work | Gambar case-study | Gambar besar muncul blur lalu menajam saat load/scroll (efek loading) | Blok placeholder abu-abu pucat, tanpa efek blur-ke-tajam | Tidak — efek loading bukan animasi (§8A BELUM TERAMATI) |
| 12 | Semua | Hover tile | Hover tile "Wer wir sind" dan "Our Projects": tidak ada gerakan, fade, atau slide terlihat | Tidak ada efek hover | Tidak |
| 13 | Semua | Cookie banner | Tidak ada yang terlihat | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi dan interval rotasi kata: tidak ada di CSS (digerakkan JS, `data-keen-slider`); build memakai interval 3000ms dan transisi slide 0.4s sebagai nilai implementasi simulasi — §8A tetap "tidak tercatat".
- Foto-foto asli (pria berjanggut, gelas minuman, gambar persegi kecil, gambar case-study): tidak ada aset eksternal di file mandiri — diganti blok placeholder warna netral.
- Nilai terminal hover video 0.4s dan underline 0.15s/0.3s: browser tidak melihat gerakan hover apa pun — hanya di section INSPEKSI TERMINAL, tidak direplika sebagai efek di build.
- Keadaan load pertama (grid putih kosong karena gambar pending): build menampilkan grid lengkap sekaligus.

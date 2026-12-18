# Laporan Beda — Studio Klara Holm Two (gabungan No. 516)

Perbandingan antara situs asli (laporan inspeksi batch 64) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kolom utama | Kolom sempit terpusat (~1/3 lebar) dengan border titik-titik di kedua sisi | Kolom max-width 600px terpusat, border titik-titik kiri-kanan | Tidak |
| 2 | Homepage | Tanda header | Tanda asterisk/bintang hitam kecil di kiri atas kolom, tanpa bar navigasi | Tanda "*" di kiri atas kolom | Tidak |
| 3 | Homepage | Hero | "BOOKING FOR NOVEMBER." / "A solo design & development studio" / tombol "Book a call" + "See our works" | Sama, verbatim | Tidak |
| 4 | Homepage | Wordmark klien | "Bravado", "nomiverse", "N1 VENTURES" | Sama, sebagai teks | Tidak |
| 5 | Homepage | Kolase work | Load pertama putih kosong, load kedua screenshot website tumpang tindih termasuk layar "Quill" hijau gelap | Kotak placeholder berlabel [GAMBAR], satu kotak berjudul "Quill" hijau gelap, fade-in stand-in 1s | Tidak — gambar asli tidak tersedia; durasi asli "tidak tercatat", nilai stand-in diungkap di §11 |
| 6 | Homepage | Testimoni | Varian load pertama Roman Terekh; varian lain Shawn Cao (berganti antar load) | Varian Roman Terekh + 4 avatar bundar (pertama hitam dengan tanda hijau) | Tidak — varian Shawn Cao hanya di §12 |
| 7 | Homepage | Harga | "Fixed price" "$3K – $8K+" dan "Design Partner" "$2,000 /mo" | Sama, verbatim | Tidak |
| 8 | Homepage | FAQ | 6 pertanyaan + "+" dengan satu baris jawaban singkat yang [terpotong] | 6 pertanyaan + "+" tanpa teks jawaban | Tidak — jawaban tidak teramati |
| 9 | Homepage | Penutup + footer | "Got a project in mind? Let's talk." / "Follow on socials" / "© 2024–2026 Klara Holm Two All rights reserved." / watermark "Studio Klara Holm Two" | Sama, verbatim; watermark pucat besar | Tidak |
| 10 | /works | Grid proyek | Grid 2 kolom kotak abu-abu pucat, gambar tidak render; judul "Bravado", "Fina Money", "Revsplit pay", "Nomiverse", "Columns AI", "Linkup App", "Blindspot Technologies", "Alt31" | Kotak [GAMBAR] abu-abu pucat + judul verbatim; tag ditampilkan sebagai daftar terpisah tanpa perlekatan | Tidak — gambar tidak render di asli; perlekatan tag tidak tercatat |
| 11 | Semua | Animasi §8A | 0/4 terverifikasi; semua durasi "tidak tercatat" | Tanpa gerakan terverifikasi; kolase memakai fade-in stand-in 1s | Tidak — nilai stand-in diungkap di §11 |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar kolase work dan gambar proyek /works: tidak render / tidak tersedia sebagai aset; diganti kotak placeholder berlabel [GAMBAR].
- Varian testimoni Shawn Cao: hanya tercatat di §12; build memakai varian load pertama (Roman Terekh).
- Jawaban FAQ: [terpotong] di screenshot, tidak teramati; build tidak menampilkan teks jawaban.
- Tag halaman Works: perlekatan ke proyek tertentu tidak tercatat di laporan; ditampilkan sebagai daftar terpisah.
- Durasi animasi: asli "tidak tercatat" (gerakan 100% JS Framer); fade-in kolase di build adalah nilai stand-in (1s) yang diungkap di §11.

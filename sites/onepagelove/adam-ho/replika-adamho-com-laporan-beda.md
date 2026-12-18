# Laporan Beda — Tomasz Novak One Ho (gabungan No. 526)

Perbandingan antara situs asli (laporan inspeksi batch 66) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Reorganisasi layout tiap refresh + angka 1–50 berpindah | Layout reorganisasi dan angka berpindah posisi tiap load | Posisi angka 1–50 diacak JS nyata tiap load (varian load 2); posisi pastinya stand-in karena situs asli sendiri mengacaknya | Tidak — mekanisme sama, posisi acak |
| 2 | Homepage | Bar LEVEL / WANDERER / XP scroll-linked | Level naik 4→9, XP berubah mengikuti scroll | JS scroll listener nyata, 6 state teramati (LEVEL 4 18/26 XP → LEVEL 9 36/42 XP), mulai LEVEL 4 18/26 XP; lebar isian = pecahan XP | Tidak — nilai aktual observasi |
| 3 | Homepage | Gambar proyek | Kebanyakan blank (persegi putih kosong ber-outline titik-titik + spinner abu-abu); beberapa sempat termuat | Semua placeholder berlabel "[GAMBAR]" ber-outline titik-titik | Tidak — gambar asli tidak tersedia |
| 4 | Homepage | Hover tile proyek (Garnet) | Highlight abu-abu muda sempat terlihat di screenshot hover (§8A: BELUM TERAMATI) | Tile tidak berubah saat hover | Tidak — mengikuti klasifikasi §8A (BELUM TERAMATI) |
| 5 | Homepage | Klik entri Garnet | Tidak ada navigasi; halaman tetap di homepage | Klik tidak menavigasi | Tidak — konsisten dengan observasi |
| 6 | Homepage | Teks terpotong | Kalimat Input_001, Profile, Prospect, overview Featured Work terpotong di screenshot | Hanya bagian terbaca yang dibangun, tanpa dilengkapi | Tidak — tidak dilengkapi |
| 7 | Homepage | Project List (38 entri) | 38 entri nama + angka + kategori + "Tap to dismiss" | 38 entri verbatim + "Tap to dismiss" | Tidak |
| 8 | Homepage | Featured Work (7 blok) | Garnet 46, Parallax 42, Asgardia 36, Prototype Fund 48, faro 43, LNS 40, Concise 45 | 7 blok verbatim, masing-masing dengan placeholder "[GAMBAR]" | Tidak |
| 9 | Homepage | Projects grid (21 tile) | 21 tile dengan judul kapital + tahun | 21 tile verbatim + placeholder "[GAMBAR]" | Tidak |
| 10 | Homepage | Full Partner List | 44 nama mitra | 44 nama verbatim | Tidak |
| 11 | Homepage | Press | 13 entri bertanggal | 13 entri verbatim | Tidak |
| 12 | Homepage | Footer bawah | Blok hijau pucat + bilah tipis warna-warni; teks lain tidak terbaca | Blok hijau pucat + bilah warna-warni; tanpa teks tambahan | Tidak — teks lain tidak teramati |
| 13 | Homepage | Titik hitam kecil | Tetap terlihat; posisi pastinya tidak tercatat | Titik hitam kecil fixed kiri atas (stand-in posisi) | Tidak — posisi tidak tercatat |
| 14 | Homepage | Harga | Tidak ada harga di mana pun | Tidak ada harga di build | Tidak |
| 15 | Semua | Cookie / pop-up / chat | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |
| 16 | Halaman kedua | Inquiries | Eksternal https://tomasznovakone.example (form), URL saja | Tidak dibangun; hanya URL di spec §9 | Tidak — eksternal, tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Gambar proyek asli: kebanyakan tidak termuat di situs asli; diganti placeholder "[GAMBAR]". Beberapa gambar yang sempat termuat (bola kotak-kotak biru, gambar hijau tua dan merah, gambar berpola pucat) tidak direproduksi.
- Teks terpotong: dibangun hanya sampai bagian terbaca, tanpa dilengkapi.
- Teks footer bawah selain blok hijau pucat dan bilah warna-warni: tidak terbaca di screenshot; tidak dibangun.
- Halaman kedua "Inquiries": eksternal (tomasznovakone.example, form) — hanya URL, tidak dibangun.
- Posisi angka 1–50 dan posisi titik hitam kecil: tidak tercatat pasti; posisi di build adalah stand-in (angka diacak tiap load, sesuai sifat situs).
- Kontradiksi internal dicatat dua arah di spec §11 dan tidak direkonsiliasi: Garnet "47" (Project List) vs "46" (Featured Work); angka 1–50 menutupi teks pada load 1 tetapi tidak terlihat di atas pada load 2; Till App "24" muncul di grid tetapi tidak pada daftar yang terbaca.

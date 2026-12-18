# Laporan Beda — Cinder Press 55 (gabungan No. 416)

Perbandingan antara situs asli (laporan inspeksi batch 44 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Latar oranye terang satu layar penuh, judul raksasa "Cinder Press 55" terdistorsi; kiri bawah "About" / "Contact"; kanan bawah "Freelance", "Available from November 10th", "Creative Developer", "Nijmegen, The Netherlands" | Sama, verbatim | Tidak |
| 2 | Homepage | Animasi load | Judul hero membesar, melengkung, terdistorsi saat load/muat ulang, sempat sangat besar dan terpotong sebelum normal; durasi tidak tercatat | Distorsi membesar-melengkung 1,5 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | Daftar proyek | Lima proyek tercatat dalam laporan, satu per baris, judul besar + nama klien kecil di kanan | Sama, verbatim, 5 proyek | Tidak |
| 4 | Homepage | Hover proyek | Judul melengkung/terdistorsi + berubah warna (contoh "POWERHOUSE COMPANY"); durasi tidak tercatat | Judul miring/membesar + berubah warna hijau pucat, transisi 0,3 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 5 | Homepage | Footer | Tidak terlihat footer | TIDAK ada footer di build | Tidak — tidak ada footer yang terlihat, jangan dikarang |
| 6 | About | Transisi masuk | Klik "About": transisi pembesaran (zoom) ke halaman About; durasi tidak tercatat | Zoom 0,8 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 7 | About | Judul + scroll | Judul "OK. HERE WE GO" membesar sangat besar dan terpotong di tepi layar saat gulir; durasi tidak tercatat | Judul membesar mengikuti posisi gulir sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 8 | About | Riwayat + penghargaan | "Freelance" / "2024 - present", "Active Theory" / "2019 - 2024", "Build in Amsterdam" / "2016 - 2019"; "9" / "Awwwards SOTD", "1" / "Awwwards SOTM", "1" / "Awwwards SOTY", "8" / "The FWA", "1" / "Webby" | Sama, verbatim | Tidak |
| 9 | About | Paragraf | Dua paragraf lengkap verbatim; paragraf ketiga [terpotong] | Sama, verbatim; paragraf ketiga hanya potongan terlihatnya + penanda [terpotong], tanpa melengkapi | Tidak |
| 10 | — | Ejaan proyek | Laporan "SPOTIFY KAROL G"; HTML situs "Spotify KarolG" (tanpa spasi) | Build memakai ejaan laporan ("SPOTIFY KAROL G"); kedua ejaan dicatat di §12 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Animasi load judul hero: tidak ada durasi di CSS situs (animasi digerakkan canvas + GSAP di JS). Build memakai distorsi 1,5 detik sebagai stand-in simulasi; §8A #1 tetap "tidak tercatat".
- Distorsi hover baris proyek: tidak ada transisi hover di CSS situs. Build memakai transisi 0,3 detik sebagai stand-in simulasi; §8A #2 tetap "tidak tercatat".
- Transisi zoom ke halaman About: transisi halaman digerakkan JS; tidak ada durasi di CSS. Build memakai zoom 0,8 detik sebagai stand-in simulasi; §8A #3 tetap "tidak tercatat".
- Pembesaran judul About saat gulir: tidak ada durasi scroll di CSS. Build memakai skala mengikuti posisi gulir sebagai stand-in simulasi; §8A #4 tetap "tidak tercatat".
- Satu-satunya durasi CSS situs (garis footer, 450ms) tidak berhubungan dengan §8A mana pun dan tidak dibangun.
- Daftar proyek asli berisi 11 proyek, laporan hanya mencatat 5 — build hanya memuat 5 yang tercatat dalam laporan; 6 lainnya tidak dibangun karena tidak ada dalam laporan (lihat §12).
- Tidak ada footer yang terlihat di situs — build tidak menampilkan footer; footer tidak dikarang.
- Paragraf ketiga About [terpotong] tidak dilengkapi.

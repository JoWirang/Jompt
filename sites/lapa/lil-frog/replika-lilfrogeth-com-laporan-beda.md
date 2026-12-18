# Laporan Beda — Kestrel Works 79 (gabungan No. 437)

Perbandingan antara situs asli (laporan inspeksi batch 48) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | First load | Layar hampir seluruhnya hitam, hero muncul setelah ~15 detik menunggu (slow loading) | Hero langsung tampil; tidak ada simulasi loading | Tidak — loading lambat bukan animasi |
| 2 | Homepage | Kata raksasa | Berubah posisi/skala antar posisi scroll, terpotong berbeda di tiap viewport | JS scroll-driven: kata raksasa bergeser/menskala mengikuti posisi scroll (implementasi placeholder) | Tidak — durasi asli "tidak tercatat" |
| 3 | Homepage | Teks pill | Berubah dari pucat/redup menjadi solid saat scroll berlanjut | JS scroll-driven: opacity pill naik dari redup ke solid saat masuk viewport | Tidak — durasi asli "tidak tercatat" |
| 4 | Homepage | Overlay Tokenomics | Muncul instan di atas latar blur; tidak ada transisi yang tertangkap | Overlay muncul instan (display toggle, tanpa transisi), tombol X di tengah atas, latar "BRAIN JUICE" blur | Tidak |
| 5 | Homepage | Hover nav atas | Kursor di atas "EXPLORE TOKENOMICS" tanpa perubahan yang terlihat | Tidak ada perubahan hover | Tidak |
| 6 | Homepage | Gambar bagian bawah | Tetap hitam/pending di beberapa scroll; tidak ada fade-in yang tertangkap | Placeholder berlabel "[GAMBAR] …" langsung tampil | Tidak — gambar pending adalah loading, bukan animasi |
| 7 | Homepage | Kata raksasa | "DEFEAT" hanya fragmen kanan; "12 INCHES OF MAGIC POWER" tersebar di beberapa viewport; "BRAIN JUICE" di bagian berikutnya | Ketiga frasa ditampilkan utuh sebagai blok kata raksasa | Tidak — frasa-frasa itu terbaca; penempatan antar pill mengikuti urutan pill |
| 8 | Homepage | Warna pill | Satu pill hot pink, satu pill hijau terang — pill yang mana tidak tercatat | Semua pill kuning pucat; tidak ada penebakan penempatan warna | Tidak — penempatan warna tidak tercatat |
| 9 | Homepage | Footer/kredit | Tidak pernah terbaca (hitam, gambar pending) | TIDAK ada footer di build; hanya dicatat di §12 spesifikasi | Tidak — teks footer tidak pernah terbaca |
| 10 | Tokenomics | Nilai TICKER | "TICKER" / "AKA Kestrel Works 79" — nilai ticker gelap/blur, tidak terbaca | Baris menampilkan "TICKER" / "AKA Kestrel Works 79" saja, tanpa nilai | Tidak — nilai tidak terbaca |
| 11 | Tokenomics | COMMUNITY OWNED / NARRATIVE | Label terlihat, nilai gelap/tidak terbaca; "NARRATIVE" terpotong di tepi bawah | Label ditampilkan tanpa nilai | Tidak — nilai tidak terbaca |
| 12 | Homepage | Gambar | Semua gambar ilustrasi/kolase (katak, jamur, rawa, mulut, mata, uang kertas) | Placeholder berlabel "[GAMBAR] …" | Tidak — gambar asli tidak tersedia |
| 13 | Semua | Cookie banner | Tidak ada yang terlihat | Tidak direplika | Tidak |
| 14 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Semua gambar: diganti placeholder berlabel; gambar asli tidak tersedia.
- Footer/kredit: tidak pernah terbaca saat observasi; tidak ada di build, hanya dicatat di §12 spesifikasi.
- Nilai TICKER dan nilai COMMUNITY OWNED / NARRATIVE di overlay tidak terbaca — tidak dikutip dan tidak dikarang.
- Penempatan pill hot pink dan pill hijau terang tidak tercatat — build tidak menebaknya.
- Efek scroll kata raksasa dan pill di build adalah implementasi placeholder (durasi asli "tidak tercatat").
- Penempatan pasti kata raksasa di antara pill tidak dapat dipastikan dari screenshot yang terpotong; urutan di build mengikuti urutan pill di §5.

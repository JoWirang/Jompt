# Laporan Beda — Cairn Provisions Craft (gabungan No. 338)

Perbandingan antara situs asli (laporan inspeksi batch 28 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header / navigasi | "Furniture Lighting Designers Journal Resources About" kiri; "Login Search Cart (0) EN DE" kanan; wordmark "Cairn Provisions Craft" hitam sangat besar rata kanan di bawahnya | Sama, sebagai teks dan tautan (tautan data-dead) | Tidak |
| 2 | Homepage | Area video hero | Iframe "Video" dengan tombol melingkar "Play video" di atas grid hitam-putih foto portrait; video tidak diputar | Kotak placeholder berlabel "Play video" di atas grid placeholder foto portrait (tanpa pemutaran) | Tidak — video tidak pernah terlihat |
| 3 | Homepage | Heading hero | "Fifteen Years of Cairn Provisions Craft." / "Born in New Zealand, built for the world." | Sama | Tidak |
| 4 | Homepage | Baris jurnal/proyek | Paragraf terpotong dengan "…" ("To celebrate a decade and a half…", "New Release. Cairn Provisions Craft is thrilled to introduce the Cadre Chair…", dst.) | Sama, terpotong persis seperti di layar | Tidak |
| 5 | Homepage | Grid "New product releases" | 9 produk; Drift Pendant, Phase Table Light, Arcade Sofa tanpa harga yang tampil; harga lain verbatim ("€805", "€725", "€8052", "€4026", "€1952", "€1208") | Sama; produk tanpa harga tampil tanpa harga | Tidak |
| 6 | Homepage | Carousel | "Previous" (disabled) / "Next" | Sama; "Previous" disabled | Tidak |
| 7 | Homepage | "Meet the Designers" / "Cairn Provisions Craft Project - Black HQ" / "The Offset Stool by Philippe Malouin" | Teks terlihat di layar | Sama | Tidak |
| 8 | Homepage | Footer | Wordmark + "Cairn Provisions Craft HQ" / "19/3 Oracle Drive" / "Albany" / "Auckland" / "New Zealand" / "+64 21 2079213" + tautan footer | Sama | Tidak |
| 9 | Furniture | Filter | "All" (bergaris bawah/aktif), "Seating", "Storage", "Tables" | Sama; "All" bergaris bawah | Tidak |
| 10 | Furniture | Grid 24 produk | 24 produk pertama verbatim (nama, desainer, harga tanpa pemisah ribuan, mis. "€8052", "€10834") | Sama | Tidak |
| 11 | Semua | Form subscribe | Checkbox (Instagram, Facebook, Magazine, Word of Mouth, Dealer / Showroom, Interior Designer / Architect, Exhibition, Other) hanya ada di struktur halaman, field tidak terlihat di screenshot | Tidak ada di build | Tidak — teks page-data (§12), bukan teks terlihat |
| 12 | Semua | Gambar gagal termuat | Satu gambar (444×92, area wordmark) gagal saat reload; gambar hero besar (1856×1239) juga dilaporkan gagal pada satu tangkapan | Placeholder berlabel, bukan gambar | Tidak — kegagalan load seperti teramati |
| 13 | Semua | Cookie banner / pop-up | Tidak ada yang teramati | Tidak ada di build | Tidak |
| 14 | Semua | Animasi | Tidak ada animasi terkonfirmasi (video tidak diputar, hover tanpa swap terlihat, scroll tanpa fade) | Build statis, tanpa gerakan | Tidak — §8A 0/4 |

## Yang tidak bisa direplika (dan kenapa)

- Video hero: tombol "Play video" ada tapi video tidak pernah diputar di sesi observasi — tidak ada pengalaman video yang bisa direplika; build memakai placeholder berlabel.
- Foto produk/jurnal: gambar asli tidak tersedia sebagai aset; build memakai placeholder berlabel abu-abu pucat.
- Form subscribe: hanya ada di struktur halaman, field-nya tidak terlihat di layar — masuk §12 saja.
- Hover swap produk: tiap tautan produk berisi dua gambar di struktur halaman (konsisten dengan hover swap) tapi tidak ada swap yang benar-benar terlihat — tidak direplika sebagai animasi; build menampilkan gambar pertama (placeholder) secara statis.
- Nilai durasi terminal (spinner loading video .8s, fade detail desainer .2s) adalah loading state, bukan animasi halaman — tidak dipetakan ke baris §8A mana pun.

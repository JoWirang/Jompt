# Laporan Beda — Klara Holm 37 (gabungan No. 528)

Perbandingan antara situs asli (laporan inspeksi batch 66) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover tile + crosshair | Tile terisi hitam, judul/tag menjadi putih; kotak putih kecil + garis crosshair mengikuti kursor | Sama; transisi 400 ms cubic-bezier(0.165, 0.84, 0.44, 1) sesuai nilai terukur | Tidak — nilai terukur dari CSS situs |
| 2 | Homepage | Scroll — gambar muncul belakangan | Tile masuk sebagai area putih kosong; beberapa gambar muncul setelah scroll + gerakan kursor | Tile statis dengan placeholder "[GAMBAR]"; tidak ada animasi masuk | Tidak — gerakan fade tidak terverifikasi; durasi 600 ms .in-view tetap terminal-only |
| 3 | Homepage | Klik "Oasio" — panel | Panel berbingkai di sisi kanan grid, tombol "×", judul + tag; isi dan gambar blank | Panel sama dengan judul, tag, tombol tutup, dan placeholder "[GAMBAR]" di area isi | Tidak — isi asli blank di screenshot |
| 4 | Homepage | Judul blur lembut | Judul serif sengaja soft/blurred | Judul sebagai teks dengan blur 0.08rem, hilang saat hover/in-view (nilai terukur) | Tidak — gaya situs, bukan cacat |
| 5 | Homepage | Gambar proyek | Hampir semua area gambar putih kosong; hanya 3 fragmen sempat terlihat | Semua area gambar placeholder "[GAMBAR]" | Tidak — tidak ada aset gambar asli; 3 fragmen hanya sebagian terlihat |
| 6 | Homepage | Tombol "dark" | Tombol hitam teks putih di kanan atas | Mengganti tema terang/gelap; transisi tema 400 ms (nilai terukur) | Tidak — warna gelap didekati nama warna CSS |
| 7 | Homepage | Tombol "disable ink" | Tombol terlihat; perilakunya tidak dites | Mematikan blur lembut pada judul (interpretasi stand-in) | Tidak — perilaku tidak dites di situs asli; dicatat di §11 spec |
| 8 | Homepage | Tombol "grid"/"list" | Tombol terlihat; tampilan list tidak diklik saat observasi | Mengganti grid 3 kolom menjadi daftar baris judul + tag (stand-in) | Tidak — susunan list tidak teramati; dicatat di §11 spec |
| 9 | Homepage | "click to copy" | Teks kecil di bawah halaman | Ditampilkan; klik email menyalin alamat (stand-in) | Tidak — perilaku tidak dites di situs asli |
| 10 | Homepage | Intro terpotong | Dua kalimat terpotong di screenshot | Fragmen terlihat ditampilkan verbatim, tanpa dilengkapi | Tidak |
| 11 | Homepage | Klik tile selain "Oasio" | Tidak diklik saat observasi | Tidak membuka panel (hanya "Oasio" yang membuka panel) | Tidak — perilaku tidak teramati |
| 12 | Semua | Cookie / pop-up / chat | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar proyek: hampir semua area gambar putih kosong di screenshot; diganti placeholder "[GAMBAR]"; tidak ada aset asli di build.
- Isi panel "Oasio": putih kosong di screenshot; hanya judul dan tag yang dibangun, area isi berupa placeholder.
- Kelanjutan dua kalimat intro yang terpotong: tidak dilengkapi.
- Perilaku tombol "disable ink", tampilan "list", dan "click to copy": tidak dites/diamati di situs asli; dibangun sebagai stand-in yang di-disclose di §11 spec.
- Harga: tidak ada yang teramati; tidak ada harga di build.

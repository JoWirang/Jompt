# Laporan Beda — Maren Lind Nine (gabungan No. 378)

Perbandingan antara situs asli (laporan inspeksi batch 36 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar + glyph | Latar kuning mustard datar; glyph hitam raksasa bentuk "M" dengan "b" kecil di kanan bawah, memanjang melampaui tepi atas dan bawah viewport | Sama; latar kuning mustard (nama warna), glyph digambar sebagai bentuk huruf raksasa, bukan gambar | Tidak |
| 2 | Homepage | Logo melingkar | Lingkaran hitam di kiri-tengah berisi huruf bergaya yang tidak terbaca sebagai teks biasa | Sama; lingkaran hitam kosong, tanpa teks yang dikarang di dalamnya | Tidak |
| 3 | Homepage | Blok teks | "Maren Lind Nine" (tebal), "Design at Airbnb. NYC based.", "Previously at Work & Co, Google Creative Lab, Huge.", tautan "Email" bergaris bawah | Sama, verbatim | Tidak |
| 4 | Homepage | Tautan Email | Satu-satunya tautan; tautan mail, tidak diklik; alamat tujuan tidak tercatat | Data-dead; alamat mail tidak dikarang | Tidak |
| 5 | Homepage | Scroll glyph | Glyph bergeser pelan dalam viewport saat scroll, teks tetap diam (scroll-linked, TERVERIFIKASI) | Sama; pendengar scroll menggeser glyph, teks tetap (position fixed), tanpa durasi berwaktu | Tidak |
| 6 | Homepage | Hover Email | Hover 2×: tidak ada perubahan selain underline permanen | Tidak ada efek hover di build (statis) | Tidak — perubahan instan tidak dihitung sebagai animasi |
| 7 | Homepage | Load | Halaman muncul seketika, tanpa loader, pop-up, atau banner cookie; tidak ada animasi entrance/loop | Sama; tampil seketika, tanpa loader | Tidak |
| 8 | Homepage | Gambar logo/glyph | Browser melaporkan kedua gambar "loading or decoding failed" pada setiap tampilan, meskipun terlihat ter-render | Glyph dan logo digambar sebagai bentuk, bukan gambar | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 9 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar asli logo dan glyph: dilaporkan gagal di-decode oleh browser observasi — build memakai bentuk huruf/lingkaran, bukan gambar.
- Alamat mail tujuan tautan "Email" tidak tercatat (tautan tidak diklik) — tautan dibangun data-dead, alamat tidak dikarang.
- Isi huruf bergaya di dalam logo melingkar tidak terbaca sebagai teks biasa — tidak dikarang.
- Nilai durasi CSS platform Cargo (modal login 280ms, quick-view 222/333ms, loader spin 12s, page-transition 120–280ms) adalah chrome platform yang tidak tampil di homepage ini — hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak dikaitkan ke §8A mana pun; semua durasi §8A tetap "tidak tercatat" dan build tidak memakai durasi berwaktu apa pun.
- Keyframes `scrollAnimation*` berbasis persentase tanpa durasi detik — geseran glyph dibangun scroll-linked tanpa durasi, sesuai observasi.

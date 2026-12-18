# Laporan Beda — Workshop Morrow Objects Works Guide (gabungan No. 546)

Perbandingan antara situs asli (laporan inspeksi batch 70) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Buku 3D di panel kuning hero | Tidak ada saat first paint, muncul setelah delay; orientasi berubah antar screenshot (edge-on hanya spine, lalu front-facing dan miring); canvas/three.js, 0 gambar HTML | Bentuk buku CSS (sampul + spine + halaman) yang muncul setelah jeda 800ms dengan fade 300ms dan berganti sudut rotasi setiap 4000ms | Tidak — ketiga nilai adalah placeholder implementasi; durasi/kecepatan asli "tidak tercatat" |
| 2 | Homepage | Hover "Buy on Amazon →" | Berubah hitam pekat, label tidak terbaca; kembali krem pucat saat mouse menjauh | :hover state hitam pekat dengan teks putih | Tidak — perubahan warna direplika; durasi 150ms hanya terminal-only, bukan durasi §8A |
| 3 | Homepage | Hover "Menu" | Tidak ada perubahan terlihat pada kedua hover | Tidak ada perubahan | Tidak |
| 4 | Homepage | Klik "Menu" — overlay | Overlay hitam full-screen terbuka di atas homepage blur; Escape menutupnya; item-item anchor jumps | Overlay dibangun; terbuka instan tanpa durasi; item-item anchor jumps ke bagian homepage; Escape menutup | Tidak — gerakan/durasi pembukaan tidak terukur |
| 5 | Homepage | Scroll — ulasan dan isi buku | Bagian masuk tampilan saat di-scroll; tidak ada fade/slide terukur | Tampil statis tanpa efek scroll | Tidak — tidak ada animasi terukur |
| 6 | Homepage | Badge "4.6" lima bintang | Sebagian terpotong di satu screenshot | Ditampilkan penuh "4.6" dengan lima bintang | Tidak — bentuk badge direplika |
| 7 | Homepage | Isi ulasan (selain Maryan, Nacho, Matt) | Hanya terlihat sebagian di screenshot, tidak dikutip penuh | Kartu hanya menampilkan judul ulasan | Tidak — isi tidak dikutip di laporan, tidak dilengkapi |
| 8 | Homepage | Baris Part 2 di bawah "Overcoming hostility..." | Hanya terlihat sebagian di bawah fold | Tidak dibangun | Tidak — tidak dikutip di laporan |
| 9 | Homepage | Sampul buku "Devin Hunt" | Baris terakhir kecil dan sebagian sulit dibaca | Ditampilkan seperti tertulis di §7 | Tidak |
| 10 | Homepage | Harga | TIDAK ADA harga di homepage; satu-satunya rute pembelian tautan Amazon | Tidak ada harga di build | Tidak |
| 11 | Homepage | Banner cookie | Tidak ada cookie-consent modal yang muncul atau menutupi halaman | TIDAK ada di build | Tidak — tidak ada yang direplika |
| 12 | Halaman kedua | Tautan pembelian | Eksternal geni.us/Morrow Objects Works, isi tidak diobservasi | TIDAK dibangun; hanya URL di §9 spesifikasi | Tidak — halaman kedua eksternal tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Buku 3D asli (canvas/three.js): diganti bentuk buku CSS sebagai stand-in; kemunculan setelah jeda (800ms) dan pergantian sudut rotasi (setiap 4000ms) adalah placeholder implementasi — kecepatan rotasi asli tidak terukur dari HTML/CSS/JS.
- Hover "Buy on Amazon": durasi 150ms dari terminal (transition-colors, default Tailwind) tetap terminal-only dan tidak masuk §8A; build hanya memakai :hover state.
- Isi ulasan yang hanya terlihat sebagian dan baris-baris Part 2 di bawah fold: tidak dikutip di laporan, tidak dilengkapi, tidak dibangun.
- Halaman kedua eksternal (geni.us): tidak diobservasi isinya, tidak dibangun.

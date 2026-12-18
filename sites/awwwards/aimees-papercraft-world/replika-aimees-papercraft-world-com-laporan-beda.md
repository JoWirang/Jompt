# Laporan Beda — Cinder Press (replika vs situs asli)

- **URL:** https://cinderpress.example
- **JENIS SITUS:** Diorama 3D interaktif / portofolio Cinder Press
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md) + replika-aimees-papercraft-world-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; intro + ruangan diorama sebagai view terpisah di URL yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua | Diorama Cinder Press 3D asli (model Blender, tekstur kertas) | Blok warna dan bentuk CSS deskriptif (empat dinding musim sebagai panel warna) — aset 3D asli tidak disalin | Ganti placeholder dengan aset asli bila tersedia | Medium |
| 2 | Semua | Animasi | Durasi / easing persis tiap animasi | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 3 | Ruangan | Dinding keempat | Dinding musim keempat ada (isi tidak dideskripsikan di laporan) | Dinding krem netral tanpa isi terperinci (isi tidak dikarang) | Isi dinding keempat bila tercatat dari observasi ulang | Low |
| 4 | Ruangan | Info | Klik "Info" mengubah tombol menjadi "Close" + border titik-titik putih; panel credits tidak terlihat di layar | Perilaku yang sama direplika (tombol jadi "Close" + border titik-titik; tidak ada panel) | — (sudah sama) | — |
| 5 | Intro | Slider | Scroll di intro tidak memajukan slider (tetap di 1) — bentuk/posisi slider tidak dideskripsikan di laporan | Slider intro tidak direplika (bentuknya tidak tercatat) | Replika slider bila bentuk/posisinya tercatat dari observasi ulang | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Intro: empat kuadran kertas robek (merah terakota redup, hijau sage, biru dusty), judul "Mira Tan's Cinder Press World" dengan apostrof keriting, "~ Swipe/Scroll to navigate ~", "See full list of credits here!!", kepala gadis mengintip di tepi kanan.
- "Enter!" muncul setelah scroll pertama; klik "Enter!" melakukan zoom kamera masuk ke diorama.
- Ruangan: empat dinding musim (merah musim gugur, biru musim dingin, hijau musim semi/panas, krem), slider zoom "− ─── +" di tengah bawah, tombol "Info" di kanan atas.
- "Feel free to reach out anytime! 拜拜 ~" di dinding merah dan tanda biru "Cinder Press" persis.
- §8A: 5 Terverifikasi / 3 BELUM TERAMATI; semua durasi "tidak tercatat".
- Teks credits TIDAK masuk build — hanya didokumentasikan di §12 spesifikasi, karena di situs asli teks itu hanya ada di dokumen dan tidak terlihat di layar meski "Info" diklik.
- Dinding keempat dan slider intro tidak dikarang isinya.

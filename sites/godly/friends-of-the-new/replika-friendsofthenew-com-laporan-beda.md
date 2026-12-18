# Laporan Beda — Aurelia Lab 39 of the New (gabungan No. 345)

Perbandingan antara situs asli (laporan inspeksi batch 29 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro load | Layar hitam dengan "Aurelia Lab 39 of the New®" serif putih besar; setelah menunggu sekitar 6 detik homepage krem tampil (load kedua: keadaan mid-transisi tertangkap — latar krem, grid titik, wordmark abu-abu pucat, tanpa foto dan navigasi); durasi persis tidak tercatat | Overlay hitam dengan wordmark putih yang fade-out dengan durasi generik | Tidak — durasi persis tidak tercatat; fade build adalah placeholder generik |
| 2 | Homepage | Navigasi | "Artists", "Releases", "Events", "Shop", "About" | Sama | Tidak |
| 3 | Homepage | Kolase foto | 12 foto artis hitam-putih berbagai ukuran, tersebar menumpuk wordmark | 12 placeholder abu-abu netral berlabel nama artis, berbagai ukuran, tersusun sebagai kolase | Tidak — foto asli tidak tersedia |
| 4 | Homepage | Nama artis | 6 nama muncul 2× dalam struktur (maju dan terbalik) — data struktur, bukan duplikasi konten | Kolase 12 foto tampil sekali dengan label nama | Tidak — sesuai §11/§12 |
| 5 | Homepage | Wordmark | "Aurelia Lab 39 of the New®" serif hitam raksasa di bawah, ® melingkar di kanan atas | Sama, serif tebal besar | Tidak |
| 6 | Homepage | Footer | "Aurelia Lab 39 of the New® \| artist & talent services by Majestic Casual" ; "Newsletter" ; "Bandcamp" / "Soundcloud" ; "Instagram" / "YouTube" | Sama | Tidak |
| 7 | Tampilan Artists | Toggle "Artists" | Klik "Artists" menampilkan "Artists" + "Em Glasser, Ngaiire, North Naim, Theodor Black, Nora Lilith, Eddington Again" (ikon lingkaran-silang kecil di tepi kiri jauh) seketika, tanpa gerakan; sisanya tidak berubah | Sama, toggle instan (klik lagi menyembunyikan) | Tidak |
| 8 | Homepage | Hover | Hover gambar artis ("Em Glasser") dan tautan "Artists" tidak menghasilkan perubahan terlihat | Tidak ada efek hover khusus | Tidak |
| 9 | Homepage | Scroll | Scroll dua layar ke bawah dan kembali ke atas tidak berbuat apa-apa — halaman tidak bisa di-scroll | Halaman tidak bisa di-scroll (overflow hidden) | Tidak |
| 10 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto artis hitam-putih: diganti placeholder abu-abu netral berlabel nama artis; build tidak memakai aset eksternal.
- Durasi intro load: tidak tercatat (pengamatan hanya mencatat perubahan terjadi dalam penantian ~6 detik); build memakai fade generik.
- Nilai marquee-left 10s/20s dan blinker .5s dari inspeksi terminal: tidak dipetakan ke baris §8A mana pun (browser tidak pernah melihat marquee atau blinker di layar); keduanya hanya ada di section INSPEKSI TERMINAL pada prompt.md. Nilai `#loader` background-color 1s ease juga bukan durasi keseluruhan intro — durasi intro tetap "tidak tercatat".

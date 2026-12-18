# LAPORAN BEDA — Meridian Studio 57 (https://meridianstudio57.example)

Perbandingan antara replika (build `index.html`) dan situs asli, berdasarkan laporan inspeksi batch 19 DPS.

| No. | Item | Situs asli | Replika (build) | Keterangan |
| 1 | Foto hero dan foto produk | Foto asli (wanita memegang sachet Hydrate pink; foto produk hitam-putih) | Placeholder berlabel, bukan foto asli | Tidak ada aset eksternal; semua gambar diganti placeholder |
| 2 | Bar kuning shipping (marquee) | Teks bergerak melintas (“FREE SHIPPING ON AU ORDERS OVER $130”, “FREE SHIPPING ON NZ ORDERS OVER $90”, “FREE SHIPPING…”) | Marquee berjalan dengan JS, merotasi pesan yang sama | Kecepatan marquee di build kini 35 detik per putaran, linear — terukur dari terminal (--duration: 35s inline pada .marquee, animation scroll linear infinite) |
| 3 | Pop-up diskon “Want 15% off your first order?” | Muncul saat scroll kembali ke atas; ditutup dengan “No, I'll pay full price” | TIDAK ADA di build | Teks pop-up hanya di spesifikasi §12 |
| 4 | Teaser “Get 15% Off” kiri bawah | Tersisa setelah pop-up ditutup | TIDAK ADA di build | Hanya di §12 |
| 5 | Tombol chat widget “Open live chat” | Ada di kanan bawah | TIDAK ADA di build | Hanya di §12 |
| 6 | Carousel Best Sellers | Kontrol Previous/Next ada; perpindahan slide tidak teramati | Semua kartu produk ditampilkan dalam satu baris; tombol Previous/Next inert | Perpindahan slide tidak dikarang |
| 7 | Slideshow Instagram | Kontrol Previous/Next dan “Pause slideshow” ada; perpindahan tidak teramati | Grid Instagram ditampilkan statis; kontrol inert | Perpindahan slide tidak dikarang |
| 8 | Baris ingredients | Tiap bahan tercantum 2× (duplikasi di tampilan) | Tiap bahan ditulis 2×, sama seperti situs | Duplikasi direplika apa adanya |
| 9 | Video hero | Tampak seperti gambar terbelah video/still; tidak ada kontrol play | Placeholder berlabel, statis | Gerakan video tidak diklaim |
| 10 | Render blank-putih load awal | Halaman sempat blank putih, lalu ter-render setelah reload | Build langsung tampil | Perilaku load bukan animasi (§8A No. 8 BELUM TERAMATI) |
| 11 | Hover “Shop” / “Ingredients” | Tidak ada dropdown dan tidak ada perubahan yang terlihat jelas | Tidak ada efek hover | Sama |
| 12 | Kalimat terpotong | Terpotong di tampilan browser (ditandai “…” di laporan) | Tetap terpotong di titik yang sama | Tidak dilengkapi |
| 13 | Halaman About | Halaman kedua lengkap (teks terpotong di beberapa tempat) | Teks kunci dari halaman About ditampilkan sebagai view kedua di file yang sama | Isi lengkap halaman tidak direplika; hanya teks kunci yang tercatat |
| 14 | Warna dan font | Warna dideskripsikan dengan kata-kata; tidak ada nama font yang tercatat | Warna memakai nama warna CSS generik; font keluarga generik sans-serif (serif generik untuk wordmark) | Tidak ada kode hex dan tidak ada nama font yang dikarang |

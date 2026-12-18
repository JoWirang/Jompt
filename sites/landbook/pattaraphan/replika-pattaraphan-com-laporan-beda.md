# Laporan Beda — Arunika Prime (gabungan No. 324)

Perbandingan antara situs asli (laporan inspeksi batch 25 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Foto gelap pasangan di bawah kerudung; load pertama bidang pink kosong beberapa detik, reload langsung muncul | Placeholder berlabel langsung (tanpa efek bidang pink) | Tidak — tampilan load bukan animasi yang didokumentasikan |
| 2 | Homepage | Wordmark hero | Huruf putih raksasa terpotong di tepi kanan ("PATTARAPHA" terlihat); halaman lebih lebar dari viewport (scrollbar horizontal) | Wordmark "Arunika Prime" dalam wadah yang lebih lebar dari viewport sehingga "PATTARAPHA" terlihat dan scrollbar horizontal muncul | Tidak |
| 3 | Homepage | Chevron bawah hero | Ada di tengah bawah hero; efek scroll tidak teramati; animasi CSS-nya 2s ease-in-out infinite (ca3_fade_move_down) | Chevron statis (tanpa gerakan) | Tidak — gerakannya tidak teramati di browser (BELUM TERAMATI) |
| 4 | Homepage | Teks vertikal | "JEWELRY THAT FEELS GOOD ON YOUR SKIN" | Sama, vertikal | Tidak |
| 5 | Homepage | Mega-menu SHOP | Terbuka pada hover pertama (menu putih besar); tidak ada gerakan geser/fade yang teramati | Dibangun saat hover (CSS), tanpa gerakan | Tidak |
| 6 | Homepage | Produk | "STONED BUA SIGNET RING, BLACK ONYX" "$310.00" "SILVER", "BUA LOY NECKLACE (3 CHARMS)" "FROM:$350.00" "SILVER", "BUA LONG EARRINGS" "FROM:$150.00" "SILVER", "BUA HOOP CHAIN BRACELET" "FROM:$450.00" "SILVER" "GOLD" + "THIS PRODUCT HAS MULTIPLE VARIANTS. THE OPTIONS MAY BE CHOSEN ON THE PRODUCT PAGE" | Sama, verbatim ("FROM:$350.00" tanpa spasi) | Tidak |
| 7 | Homepage | Carousel "AS SEEN IN" | "1 / 4"–"4 / 4" dengan 4 kutipan pers (kutipan ke-2 terpotong); pergantian tidak teramati | Kutipan 1 + "1 / 4" statis; kontrol tampil tetapi tidak mengganti slide | Tidak — pergantian tidak teramati |
| 8 | Homepage | Footer | "NEWSLETTERS" "BY SIGNING UP YOU AGREE WITH OUR" "PRIVACY POLICY." "TERMS & CONDITIONS" / "COPYRIGHT 2026 © Arunika Prime ALL RIGHTS RESERVED.SS" | Sama, verbatim (termasuk "SS" di akhir) | Tidak |
| 9 | Homepage | Cookie banner | Panel kanan bawah (hanya §12) | Tidak ada di build | Tidak — banner hanya §12 |
| 10 | About | Teks body | Hanya data halaman, tidak terlihat di layar (hanya §12) | Hanya heading "ABOUT" + placeholder foto kecil hitam-putih | Tidak — teks body hanya data halaman |
| 11 | Semua | Scroll fade-in | Konten muncul saat di-scroll; tidak ada fade atau gerakan yang teramati | Tidak ada efek fade di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto ubin, dan foto produk: diganti placeholder berlabel; tidak ada foto asli di build.
- Bidang pink kosong saat hero memuat lambat: tidak direplika sebagai efek.
- Chevron bawah hero: animasi CSS-nya 2s ease-in-out infinite (terukur), tetapi gerakannya tidak teramati di browser — build menampilkannya statis sesuai status BELUM TERAMATI.
- Cookie banner dan teks body About: hanya §12, tidak direplika di build.
- Pergantian slide carousel "AS SEEN IN": tidak teramati, jadi tampil statis.

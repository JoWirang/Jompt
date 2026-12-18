# Laporan Beda — CIRCLE Kopi Senja Craft (gabungan No. 323)

Perbandingan antara situs asli (laporan inspeksi batch 25 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Marquee pengumuman | Bergerak ke samping, wilayah berulang: "LIVRAISON OFFERTE EN FRANCE DÈS 85€ D'ACHAT*" / "CHAUSSETTES OFFERTES DÈS 150€, CASQUETTE DÈS 250€" / "JUSQU'AU 30/11" | Marquee CSS bergerak (12s linear infinite, moveSlideshow — terukur dari CSS situs via inspeksi terminal) | Tidak |
| 2 | Homepage | Carousel hero "1 de 4" | Slide 1 "PACKS DE NOËL" / "JUSQU'À -30% - CHAUSSETTES OFFERTES DÈS 150€, CASQUETTE DÈS 250€ - JUSQU'AU 30/11" + "DÉCOUVRIR"; tetap di slide 1 pada load, scroll, dan reload | Slide 1 statis; kontrol "Diapositive précédente/suivante" tampil tetapi tidak mengganti slide | Tidak — pergantian tidak teramati |
| 3 | Homepage | Mega-menu HOMME | Terbuka pada kedua hover (menu putih selebar penuh); tidak ada gerakan geser/fade yang teramati | Dibangun saat hover (CSS), tanpa gerakan | Tidak |
| 4 | Homepage | Hover "DÉCOUVRIR" | Tidak teramati (terhalang mega-menu yang terbuka) | Tidak ada efek hover khusus | Tidak |
| 5 | Homepage | Flyout "-10% SUR VOTRE PREMIÈRE COMMANDE" | Muncul setelah load/scroll (hanya §12) | Tidak ada di build | Tidak — pop-up hanya §12 |
| 6 | Homepage | Tombol alat cookie ("Ekookie Main Button") | Hanya tombol kecil di kiri bawah, tanpa teks banner (hanya §12) | Tidak ada di build | Tidak — elemen cookie hanya §12 |
| 7 | Homepage | Foto hero dan ubin kategori | Foto lari gelap, foto kategori | Placeholder berlabel | Tidak — foto asli tidak tersedia |
| 8 | Collection Homme | Produk | "MANCHES LONGUES FEEL GOOD OCTOBRE X CIRCLE" "90€", "LEGGING HOMME - OCTOBRE X CIRCLE" "95€", "T-SHIRT MANCHES LONGUES FEEL GOOD CAF 2.0" "89€" (satu varian "ÉPUISÉ"), "T-SHIRT MANCHES LONGUES HOMME AEROWOOL" "110€" | Sama, verbatim; foto produk placeholder berlabel | Tidak |
| 9 | Collection Homme | Teks bawah | "La collection homme Circle Kopi Senja Craft regroupe l'ensemble des pièces techniques pour courir, s'entra" (terpotong), "Fabriqués au Portugal", "Certification B-Corp" / "Circle Kopi Senja Craft est certifié B-Corp avec un score de 95,3 en 2024 (moyenne : 50,9), évalué sur l'e" (terpotong), "Conçus pour durer — et réparables", "LIRE PLUS" | Sama, verbatim, tetap terpotong | Tidak — tidak dilengkapi |
| 10 | Semua | Scroll fade-in | Konten muncul saat di-scroll; tidak ada fade atau gerakan yang teramati | Tidak ada efek fade di build | Tidak |
| 11 | Semua | Cookie banner | Tidak ada teks banner yang teramati | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto kategori, dan foto produk: diganti placeholder berlabel; tidak ada foto asli di build.
- Flyout -10% dan tombol alat cookie: hanya §12, tidak direplika di build (aturan pop-up/banner).
- Pergantian slide carousel hero dan carousel kartu produk: tidak teramati, jadi kontrol tampil statis.
- Marquee pengumuman memakai durasi terukur 12s linear infinite (moveSlideshow, dari CSS situs) — bukan placeholder.

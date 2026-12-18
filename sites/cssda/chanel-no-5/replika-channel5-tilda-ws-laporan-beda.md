# Laporan Beda — Lumen Craft Prime (gabungan No. 1173)

Perbandingan antara situs asli (laporan inspeksi batch 195) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader logo (§8A r1) | Halaman putih kosong di load 1; logo C ganda saja di load 2; hero lengkap baru kemudian | TIDAK dibangun (bukan bagian halaman) + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat"; terminal: tidak ada preloader di kode |
| 2 | Homepage | Foto fade-in (§8A r2) | Foto tampak pucat saat pertama masuk tampilan lalu kontras penuh hitam-putih setelah menetap | Foto dibangun sebagai placeholder [GAMBAR] dengan fade-in saat masuk viewport: opacity 0→1 dalam 1 detik (via 0,3 @lumencraftprime ms) + scale 1,07→1; state akhir kontras penuh + §11 | Tidak — §8A r2 Terverifikasi (UPGRADE dari BELUM parent) |
| 3 | Homepage | Cincin teks (§8A r3) | Posisi/rotasi cincin berbeda antar posisi scroll | Dibangun statis sebagai teks melingkar "Lumen Craft Prime WITH A VOLUME OF 30 ML ~" di sekitar placeholder botol + §11 | Tidak — §8A r3 BELUM; rotasi scroll-driven, bukan durasi waktu |
| 4 | Homepage | Hover tautan / hamburger (§8A r4) | Tidak ada perubahan yang terlihat di screenshot | Dibangun tanpa efek hover + §11 | Tidak — §8A r4 BELUM; terminal: underline hover 0,3 detik (garis 1 px, halus) |
| 5 | Homepage | Gerakan genuine lain (§8A r5) | Tidak ada gerakan genuine yang tertangkap dalam dua state berbeda dalam satu load | Tidak dibangun + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hero | "Lumen Craft Prime №5" / "HISTORY OF CREATION" / "THE LEGENDARY FRAGRANCE" / "LEARN ALL ABOUT Lumen Craft Prime" / label botol "N°5" / "Lumen Craft Prime" / "EAU PREMIÈRE" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | History of Creation | "GABRIELLE BONHEUR (COCO) Lumen Craft Prime IS A WOMAN WHO TURNED THE FASHION WORLD UPSIDE DOWN." / teks desainer / "/August 19, 1883 — January 10, 1971/" | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | The Idea of Creating a Fragrance | Teks 1921 Monte Carlo, Ernest Bo, kutipan 5 Mei | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | Perfume + catatan | "THE FRAGRANCE HAS FREED WOMEN FROM SOCIAL INEQUALITY" / teks top notes / "TOP NOTES" / "BASE NOTES" / "HEART NOTES" + 16 nama catatan | Dibangun verbatim; 16 nama catatan sebagai satu daftar (pengelompokan tidak terbaca) + §11 | Tidak — pengelompokan TOP/BASE/HEART tidak terbaca di laporan |
| 10 | Homepage | Kutipan "A WOMAN HAS NO RIGHT TO SMELL…" | Terpotong di tepi bawah screenshot | Dibangun verbatim sebatas yang terbaca + §11 | Tidak — kelanjutan tidak terbaca |
| 11 | Homepage | Cincin + bunga | "Lumen Craft Prime WITH A VOLUME OF 30 ML ~" (berulang) / "12 tea rose flowers" / "1000 jasmine flowers" / "N°5 Lumen Craft Prime PARIS EAU PREMIÈRE" | Dibangun verbatim + §11 | Tidak |
| 12 | Homepage | Bottle | "A BOTTLE SIMILAR TO A WHISKEY DECANTER" + 2 paragraf | Dibangun verbatim + §11 | Tidak |
| 13 | Homepage | Introducing the Fragrance | "Lumen Craft Prime Boutique /Paris, France, Rue Cambon, 31/" / "MAY 5 , 1921" + 3 paragraf | Dibangun verbatim + §11 | Tidak |
| 14 | Homepage | Exhibition Dedicated to the Bottle | Teks MoMA, Andy Warhol, Salvador Dali | Dibangun verbatim + §11 | Tidak |
| 15 | Homepage | Perfume Advertising | "MARILYN MONROE /1954/" / "ELI MCGRAW /1966/" / "CATHERINE DENEUVE /1972/" / "BRAD PITT /2012/" / "KAROL BUKE /1986/" / "NICOLE KIDMAN /2005/" + paragraf-paragraf | Dibangun verbatim; ejaan "ELI MCGRAW" di judul vs "Ali McGraw" di paragraf dipertahankan; paragraf KAROL BUKE dan NICOLE KIDMAN tidak dibangun (tidak terbaca, di bawah fold) + §11 | Tidak |
| 16 | Homepage | Penutup | "ALMOST 100 YEARS HAVE PASSED SINCE THE LAUNCH OF CHANNEL NO. 5, AND IT FIRMLY HOLDS ITS PLACE IN TOP 5 POPULAR FRAGRANCES OF ALL TIME." | Dibangun verbatim, ejaan "CHANNEL" dipertahankan + §11 | Tidak |
| 17 | Homepage | Footer | "Nº 5" / "ORDER A WEBSITE" / "INSTAGRAM" / "TELEGRAM" | Dibangun verbatim + §11 | Tidak |
| 18 | Homepage | Halaman kedua #history | Anchor di halaman yang sama | Dibangun sebagai anchor #history di halaman yang sama; tautan hero mengarah ke sana + §11 | Tidak — bukan halaman terpisah |

## Yang tidak bisa direplika (dan kenapa)

- Preloader logo (r1, BELUM): logo C ganda hanya tampil sepersekian detik saat load — TIDAK dibangun; terminal mengonfirmasi tidak ada preloader di kode (hanya fade halaman global 0,2 detik) + §11.
- Foto fade-in (r2, Terverifikasi): fade opacity 0→1 dalam 1 detik (via 0,3 @lumencraftprime ms) + scale 1,07→1; lapisan .r_anim 0,5 detik — foto dibangun sebagai placeholder [GAMBAR] dengan fade-in tersebut; foto asli tidak tersedia sebagai aset + §11.
- Cincin teks (r3, BELUM): rotasi scroll-driven — dibangun statis + §11.
- Hover tautan (r4, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover; terminal: underline 0,3 detik (garis 1 px) + §11.
- Kutipan §7.5: kelanjutan tidak terbaca (terpotong di tepi bawah) — dibangun sebatas yang terbaca + §11.
- Paragraf KAROL BUKE /1986/ dan NICOLE KIDMAN /2005/: di bawah fold, tidak terbaca — tidak dibangun + §11.
- Pengelompokan 16 catatan wewangian ke TOP/BASE/HEART: tidak terbaca — dicatat sebagai satu daftar + §11.
- Isi menu hamburger: tidak tercatat di laporan — tidak dibangun + §11.
- Foto asli hitam-putih tidak tersedia sebagai aset — dibangun sebagai placeholder [GAMBAR] berlabel + §11.

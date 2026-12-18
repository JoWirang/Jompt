# Laporan Beda — ChronoBox Digital Jóna (gabungan No. 372)

Perbandingan antara situs asli (laporan inspeksi batch 35 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar dan logo | Latar merah muda pucat; logo potret oval merah di atas, lalu "ChronoBox Digital Jóna has been closed." | Sama: latar merah muda pucat, oval merah dengan teks putih "established in 2023" (teks yang terekam dari gambar logo), lalu "ChronoBox Digital Jóna has been closed." | Tidak — potret di dalam oval tidak direplika |
| 2 | Homepage | Surat Halli | Surat merah kuat, teks verbatim, beberapa kalimat terpotong di tengah kalimat | Sama, verbatim; kalimat yang terpotong tetap terpotong ("This was", "tasted like", "And maybe you'"), tidak dilengkapi | Tidak |
| 3 | Homepage | Design | Label "Design", baris foto, teks "It was made to feel like a dream. … Every deta" (terpotong) | Sama; baris foto diganti blok placeholder netral; teks tetap terpotong | Tidak |
| 4 | Homepage | Kutipan besar | "“One of the most beautiful restaurant I have ever been to.”" — "Gordon Ramsey" [sic]; "Including purdy bathrooms."; dua paragraf tentang film yang terpotong ("in to" dua kata) | Sama, verbatim, termasuk "Gordon Ramsey" dan "in to" | Tidak |
| 5 | Homepage | Food and drinks | "Food and drinks"; "Our food was French grandma cooking. … It was rustic, abun" (terpotong) | Sama, verbatim, tetap terpotong | Tidak |
| 6 | Homepage | Dining / Christmas menu | "Dining", "Christmas menu ❤️" | Sama, verbatim | Tidak |
| 7 | Homepage | Kutipan Eater + LEARN MORE | "“One of the top 20 restaurants in Reykjavík””" (tanda kutip penutup ganda); "LEARN MORE" menaut ke halaman Eater yang sudah 404 | Sama, verbatim, tanda kutip ganda dipertahankan; "LEARN MORE" di build adalah tautan data-dead — halaman Eater TIDAK dibangun | Tidak |
| 8 | Homepage | Carousel sarapan | Set gambar diduplikasi (tiap gambar muncul dua kali); tombol "Previous Slide" / "Next Slide"; tidak ada slide otomatis; tombol tidak diklik | Sama: blok placeholder netral + tombol "Previous Slide" / "Next Slide" sebagai kontrol data-dead, tanpa gerakan | Tidak — jumlah gambar tidak terekam, jadi strip diganti satu blok netral |
| 9 | Homepage | Drinks | "Drinks", "Custom beer and signature cocktail", baris foto | Sama; foto diganti blok placeholder netral | Tidak |
| 10 | Homepage | Branding | "Branding", "I wanted everything we made to feel like part of a whole, while still being unique. From the logo to" (terpotong), baris foto | Sama, verbatim, tetap terpotong; foto diganti blok placeholder netral | Tidak |
| 11 | Homepage | Good times | "Good times", "We had some great times at ChronoBox Digital … We" (terpotong), carousel dengan "Previous Slide" / "Next Slide" | Sama, verbatim, tetap terpotong; carousel sebagai kontrol data-dead, tanpa gerakan | Tidak |
| 12 | Homepage | Thank you | "Thank you", tiga paragraf penutup yang terpotong, kalimat terakhir berakhir di "Michelin ch", tautan "Halli" di akhir, logo potret penutup | Sama, verbatim, tetap terpotong; "Lóla" dan "Halli" tautan data-dead; logo oval penutup | Tidak |
| 13 | Semua | Load | Halaman langsung dimuat, potret/teks/foto terlihat; tidak ada loader, fade, slide, rotasi, atau loop | Tidak ada animasi load di build | Tidak |
| 14 | Semua | Scroll | Bagian dan foto muncul seketika, tanpa fade-in atau slide | Tampil statis | Tidak |
| 15 | Semua | Hover | Hover "LEARN MORE" dan "Halli" (2x): tidak ada gerakan; "Halli" bergaris bawah dan tetap bergaris bawah | Tidak ada perubahan hover di build; "Halli" bergaris bawah | Tidak |
| 16 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto, baris foto, dan gambar carousel: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build.
- Teks surat dan paragraf yang terpotong di laporan tetap terpotong — tidak dilengkapi; kalimat terakhir surat tetap berakhir di "Michelin ch".
- Tautan LEARN MORE mati (Eater 404) — halaman Eater TIDAK dibangun; di build tautan itu data-dead.
- Nilai CSS dari inspeksi terminal (block fade-in 800ms, galeri 500ms, mask 600ms, image fade-in 600ms): browser tidak melihat fade saat scroll, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL dan tidak direplika sebagai animasi di build; semua durasi §8A tetap "tidak tercatat".
- Potret di dalam logo oval merah tidak direplika — oval berisi teks "established in 2023" yang terekam dari teks gambar logo.
- Jumlah gambar tiap carousel tidak terekam di laporan — strip carousel diganti satu blok netral, bukan hitungan gambar yang dikarang.

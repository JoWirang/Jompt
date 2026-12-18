# Laporan Beda — Alba Botanicals Collective (gabungan No. 1027)

Perbandingan antara situs asli (laporan inspeksi batch 166) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Alba Botanicals Collective", "Buy", "Menu", "Cart (0)"; header tetap di atas saat scroll | Dibangun apa adanya; header sticky (§8A r8 BELUM) | Tidak — §8A r8 BELUM |
| 2 | Homepage | Hero | "The world's first wearable e-reader.", "Learn More", foto produk | Dibangun apa adanya; foto sebagai placeholder berlabel [GAMBAR ...] (§8A r1 BELUM) | Tidak — §8A r1 BELUM |
| 3 | Homepage | Baris logo pers | "E-INK DAILY", "TECH BEAT", "Fortune Weekly", "HOURS" | Dibangun apa adanya sebagai baris statis (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 4 | Homepage | Section produk | "First Edition", "Alba Botanicals Collective Reader", "01 Lightweight" sampai "05 Handheld Remote", "Color:", "Black", "Discontinu" (terpotong oleh panel cookie) | Dibangun apa adanya, termasuk fragmen "Discontinu" apa adanya; carousel dots statis (§8A r6 BELUM) | Tidak — §8A r6 BELUM |
| 5 | Homepage | Hover "Buy" dan "Learn More" | Tidak ada perubahan terlihat setelah hover | Dibangun statis, tanpa perubahan hover | Tidak — §8A r4–r5 BELUM |
| 6 | Homepage | Tiga area video | Kotak hitam, tidak ada video jalan teramati ("Connect your existing e-book library.", "Ask your book a question and get an answer from AI!", "Learn to speed read with Alba Botanicals Collective AutoPilot mode.") | Dibangun sebagai area hitam berlabel "Video placeholder — …", bukan video jalan (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 7 | Homepage | Section aplikasi | "Alba Botanicals Collective App", "Using The App", langkah "01"–"05", teks layar ponsel dan aplikasi | Dibangun apa adanya; layar ponsel/aplikasi sebagai placeholder berlabel [GAMBAR ...] dengan teks verbatim di dalamnya | Tidak |
| 8 | Homepage | Testimonial | Kartu tengah: "The single word I'd use to describe the experience is "immersion." Less "the book comes to life" and" (terpotong di tepi kartu); nama "— Tim B.", "— Kim C.", "— Jon T.", "— Brock B.", "— Ben P.", "— Austin P." | Dibangun apa adanya; kartu statis, tanpa perubahan slide (§8A r7 BELUM) | Tidak — §8A r7 BELUM |
| 9 | Homepage | Tech Specs | "Tech Specs", "01 Speed and Capacity" sampai "04 Languages" | Dibangun apa adanya | Tidak |
| 10 | Homepage | CTA akhir + footer | "When was the last time you got lost in a good boo" (terpotong / tertutup panel cookie), "Shop Alba Botanicals Collective Reader"; footer hitam dengan kolom Products / Company / Support / Connect, "© 2026 Alba Reader Labs, Inc. All Rights Reserved.", "Pr" (terpotong) | Dibangun apa adanya, termasuk fragmen terpotong | Tidak |
| 11 | Produk | Halaman kedua | "Alba Botanicals Collective Reader", "First Edition", fitur "01"–"05", "Color:", "Black", "Discontinued"; tanpa harga terlihat | Dibangun sebagai view terpisah di file yang sama; tanpa harga | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto dan video produk asli — foto dibangun sebagai placeholder berlabel [GAMBAR ...]; tiga area video dibangun sebagai area hitam berlabel placeholder, bukan video jalan, karena tidak ada video jalan yang teramati.
- Panel cookie — panel kecil non-covering di tengah-bawah, teksnya hanya di §12 spec/prompt, TIDAK dibangun. Panel itu menutupi sebagian footer dan teks bawah di beberapa screenshot; fragmen "Discontinu", "When was the last time you got lost in a good boo", dan "Pr" dibiarkan terpotong apa adanya.
- Link privacy dan terms di footer — sebagian tersembunyi di balik panel cookie, hanya fragmen "Pr" yang terlihat.
- Hero (§8A r1, BELUM): foto tampil diam — build menampilkan placeholder diam, tanpa gerak kemunculan.
- Baris logo pers (§8A r2, BELUM): kemungkinan strip bergerak, gerak tidak tertangkap — build menampilkan baris statis. Nilai terminal (marquee `data-marqy`, durasi inline 0 detik) hanya di section INSPEKSI TERMINAL prompt, tidak dipetakan sebagai fill.
- Area video (§8A r3, BELUM): kotak hitam — build memakai area hitam berlabel placeholder.
- Hover "Buy" dan "Learn More" (§8A r4–r5, BELUM): tanpa perubahan terlihat — build tanpa perubahan hover.
- Carousel produk (§8A r6, BELUM) dan testimonial (§8A r7, BELUM): tanpa perubahan slide tertangkap — build statis.
- Header sticky (§8A r8, BELUM): header tetap di atas — build memakai header sticky tanpa durasi.
- Tidak ada stand-in di build situs ini. Semua baris §8A BELUM; tidak ada baris Terverifikasi.

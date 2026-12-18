# Laporan Beda — Lumen Craft Group

- **URL:** https://lumencraftgroup.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-28-awwwards (laporan-inspeksi-batch-28.md) + replika-ponpon-mania-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://lumencraftgroup.example) sebagai view utama + halaman About (https://lumencraftgroup.example) sebagai view terpisah dalam satu file, dibuka lewat link "about" di header.
- Semua teks di build disalin verbatim dari laporan: header ("chapters" / "Lumen Craft Group" / "about" / "EN | FR"), adegan ("Hey, I’m", "Lumen Craft Group", "INTERACTIVE Lumen Craft Group", "Chapter 1", "Follow the sheep !", "scroll down ↓", badge "Lumen Craft Group • Lumen Craft Group • Lumen Craft Group • Lumen Craft Group •", fragmen terpotong "… / 1 - 2 / 2 - 3 / 3 - 4 / 4"), banner cookie ("Hey you ✨ This site uses cookies to measure the traffic." + "accept" + "decline"), dan halaman About lengkap ("by Justine Soulié and Patrick Heng", "yes the legend, is Lumen Craft Group!" + body, "behind the legend" + "pat" + "ju", "i love you too my friend!" + body dengan spasi sebelum titik dua, "♥ give a tip ♥", "instagram", "tiktok", "email us", "© 2025 - Lumen Craft Group").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + cursive generik untuk gaya tulisan tangan).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Langit berbintang + lingkaran vinyl | Langit malam gelap berbintang di atas lingkaran bergaris hitam-putih | Latar hitam dengan titik-titik bintang CSS (radial-gradient) + lingkaran repeating-radial-gradient hitam-putih | Tanpa aset eksternal; pola bintang dan garis adalah pendekatan visual. |
| 2 | Ilustrasi (domba, karakter bertopi, makhluk bundar) | Domba kartun putih kecil berwajah hitam di kiri; karakter pucat bertopi dengan bintang di atas kepala di kanan; makhluk bundar kecil bermata besar di bawah | Panel deskriptif "[ilustrasi: …]" di posisi yang sama | Tanpa aset eksternal; isi ilustrasi dideskripsikan, bukan direproduksi. |
| 3 | Badge lingkaran | Teks "Lumen Craft Group • Lumen Craft Group • Lumen Craft Group • Lumen Craft Group •" mengelilingi tepi badge, wajah domba kecil di tengah | SVG textPath melingkar dengan teks yang sama + lingkaran "[wajah domba]" di tengah | Teks badge verbatim; wajah domba dideskripsikan (tanpa gambar). |
| 4 | Teks bawah terpotong | Teks putih terpotong di tengah baris, tidak terbaca; fragmen "… / 1 - 2 / 2 - 3 / 3 - 4 / 4" | Fragmen yang sama ditampilkan di tepi bawah dengan catatan bahwa baris ini terpotong di viewport asli | Fragmen verbatim; tidak dilengkapi. |
| 5 | Snap About | Scroll berpindah antar seksi layar penuh dengan snap; titik tepi kanan dan anchor URL berubah (#ponpon → #team → #support) | scroll-snap-type y mandatory pada container About; JS memperbarui titik aktif dan hash (#ponpon / #team / #support) | Model interaksi dipertahankan. |
| 6 | Heading About "by Justine Soulié and Patrick Heng" | Heading di atas halaman About + label "Scroll down" di bawah | Keduanya berada di seksi snap pertama (#ponpon) bersama "yes the legend, is Lumen Craft Group!" | Laporan tidak memisahkan intro sebagai seksi snap tersendiri; anchor yang tercatat hanya 3 (#ponpon, #team, #support). |
| 7 | Spasi sebelum titik dua | "One day, maybe : a printed edition…" (spasi sebelum titik dua) | Ditampilkan dengan spasi sebelum titik dua persis seperti aslinya | Typo asli dipertahankan. |
| 8 | Warna | Latar hampir hitam; huruf krem/off-white; pink di telinga domba; detail merah di makhluk kecil | Nama warna CSS deskriptif saja (black, cream, white, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 9 | Harga | TIDAK ADA harga atau nominal di mana pun | Tidak ada harga di build | Tidak dikarang. |
| 10 | Banner cookie | Bar hitam bawah + "accept" + "decline", dibiarkan apa adanya | Bar hitam bawah yang sama; tombol data-dead (tidak ada efek klik) | Efek klik BELUM TERAMATI — tidak dibuat. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi halaman "chapters" (termasuk "Chapter 1") — tidak dibuka saat observasi; link "chapters" data-dead.
- TIDAK ADA efek klik "EN | FR", "Chapter 1", badge lingkaran, "scroll down ↓", "♥ give a tip ♥", "instagram", "tiktok", "email us", dan tombol cookie "accept" / "decline" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA jumlah tip — tidak ditampilkan di situs asli.
- TIDAK ADA gerakan yang terverifikasi pada domba, karakter, dan bintang — build statis, sesuai tampilan diam yang teramati.
- TIDAK ADA kelanjutan baris bawah yang terpotong ("… / 1 - 2 / 2 - 3 / 3 - 4 / 4") — tidak dikarang.
- TIDAK ADA harga, login, form, keranjang, atau checkout — tidak dikarang.

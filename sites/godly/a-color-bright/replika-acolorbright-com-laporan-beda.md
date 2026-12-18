# Laporan Beda — A Color Fieldnotes Two (gabungan No. 359)

Perbandingan antara situs asli (laporan inspeksi batch 32 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "Fieldnotes Two" kiri atas (huruf menyatu); navigasi "Work", "Studio", "Observations" kanan atas; item aktif hitam, yang lain abu-abu | Sama; "Work" aktif hitam di homepage, "Studio" membuka tampilan Studio | Tidak |
| 2 | Homepage | Hero slider | Gambar zaitun kecil di kiri, area video/gambar besar di tengah, gambar ponsel di kanan; caption "Kota" / "Brand, Web" | Sama; zaitun dan ponsel diganti placeholder berlabel, area video diganti placeholder dengan gumpalan abstrak | Tidak — citra asli tidak bisa dipakai di file mandiri |
| 3 | Homepage | Video hero | Bentuk abstrak terus berubah bentuk dan bergeser — gumpalan hijau, cokelat, abu-abu; lingkaran putih bergerak melintasi frame; terus diputar tanpa klik | Gumpalan hijau (olive), cokelat, abu-abu berubah bentuk/posisi dan lingkaran putih bergerak, animasi CSS netral 6s bolak-balik | Tidak — durasi asli tidak tercatat; durasi 6s di build adalah stand-in netral, §8A tetap "tidak tercatat" |
| 4 | Homepage | Kontrol slider | "Next slide" / "Previous slide" (panah kiri/kanan di bawah); slider TIDAK maju otomatis, tetap di "Kota" ~2 menit | Sama; hanya slide "Kota" yang dibangun; kontrol tampil tapi data-dead | Tidak — isi slide lain tidak pernah tercatat |
| 5 | Homepage | Hover nav | Item yang di-hover berubah hitam/tebal instan, tanpa gerakan | Hover mengubah warna hitam/tebal instan, tanpa transisi | Tidak |
| 6 | Homepage | CTA + footer | "Got something to work on? Let's talk." / "Soren Ellsworth" / "Co-Founder" / "Book 30 minutes" / "Send an email"; "Find Us" / "A Color Fieldnotes Two" / "Kanalstrasse 00" / "00000 Rivertown" / "Contact" / "hello@fieldnotestwo.example" / "Instagram" / "LinkedIn" / "Legal Notice" / "Code of Conduct" / "Privacy Policy" | Sama, verbatim | Tidak |
| 7 | Homepage | Animasi | Video hero Terverifikasi, tidak tercatat (1/4); slider tidak maju otomatis, hover nav instan, scroll instan BELUM | Hanya video hero yang bergerak; slider statis di "Kota", scroll tanpa fade-in | Tidak |
| 8 | Studio | Intro | "A Color Fieldnotes Two is a design studio in Rivertown." + 3 paragraf | Sama, verbatim | Tidak |
| 9 | Studio | Foto | Dua foto studio | Dua placeholder abu-abu berlabel "Studio photo 1" / "Studio photo 2" | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 10 | Studio | Our Signatures | "Memorable first products", "Standout challenger brands", "Ecommerce that sells and sticks" (tanpa titik), "Evolve digital icons" + deskripsi masing-masing | Sama, verbatim, termasuk kalimat tanpa titik | Tidak |
| 11 | Studio | Our Capabilities | "Product" (6 item) dan "Brand" (6 item) | Sama, verbatim | Tidak |
| 12 | Studio | Selected Clients | "Loopwerk", "Halle Neun", "Workline WIP", "Fotohalle", "Streetnotes", "Radix", "Wavecloud", "Quickmail", "Tunestream", "Modemarkt", "DIE WOCHE" | Sama, verbatim | Tidak |
| 13 | Studio | Common questions | 8 pertanyaan + jawaban lengkap verbatim | Sama, verbatim | Tidak |
| 14 | Studio | Newsletter | "Sign up for our newsletter" / "We send it at irregular intervals: observations, links, half-formed ideas, and the things we're noticing as we go." / "Email address" / "hello@fieldnotestwo.example" / "Sign Up" / "See our Privacy Policy." | Sama, sebagai section statis; kolom email tidak diisi | Tidak |
| 15 | Studio | Pil Aaron | "Arlo posted in #random" / ", open feed" | Sama, sebagai pil statis "Arlo posted in #random, open feed" | Tidak |
| 16 | Studio | Penutup | CTA + footer sama seperti homepage | Sama, verbatim | Tidak |
| 17 | Semua | Cookie banner | Tidak ada di homepage | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero asli adalah video; build memakai placeholder dengan gumpalan abstrak beranimasi CSS netral. Durasi asli tidak tercatat — durasi 6s di build adalah stand-in netral yang diungkap di §11 spec, bukan nilai terukur; §8A tetap "tidak tercatat". Nilai `content-media-surface-pulse 1.6s` dari CSS adalah elemen lain dan TIDAK dipakai untuk video hero.
- Isi slide selain "Kota" tidak pernah tercatat — build hanya menampilkan slide "Kota"; kontrol "Next slide"/"Previous slide" data-dead.
- Gambar zaitun, gambar ponsel, dan dua foto studio adalah citra asli situs; build memakai placeholder berlabel tanpa gambar eksternal.
- Kartu newsletter dan pil "Arlo posted in #random" dibangun sebagai section statis; kolom email tidak diisi.

# Laporan Beda — Outline (gabungan No. 453, DPS #253)

Perbandingan antara situs asli (laporan inspeksi batch 51) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Slideshow hero | Gambar layar penuh, caption berubah ("Journée" → "Kloo"), "Displaying slide 1 of 7", 7 slide | 7 slide placeholder krem pucat; slide 1 "Journée", slide 2 "Kloo", slide 3–7 tanpa caption (caption belum teramati); "Displaying slide N of 7" mengikuti slide aktif; ganti slide lewat klik titik slide | Tidak — caption slide 3–7 belum teramati, tidak dikarang; interval ganti slide tidak tercatat sehingga tidak ada timer otomatis |
| 2 | Homepage | Gambar hero dan grid | Sebagian besar gambar tidak termuat — persegi panjang beige pucat; hanya gambar kartu "Laureate" (label kuning-hijau pucat) yang ter-render | Semua gambar diganti placeholder krem pucat berlabel, termasuk "Laureate" | Tidak — foto asli tidak tersedia |
| 3 | Homepage | Work grid | 4 kolom, 8 judul (Laureate, Heyday, Journée, Market House, Acre, Omsom, Hop Atomica, Millers All Day); beberapa judul terpotong di tepi kartu | 8 kartu dengan judul yang sama, 4 kolom | Tidak |
| 4 | Homepage | Hover "Studio" / "Type" | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 5 | Homepage | Load paint | Gambar muncul terlambat atau tidak sama sekali | Placeholder tampil langsung (statis) | Tidak — loading bukan gerakan yang bisa direplika |
| 6 | Homepage | Footer | Pernyataan dua baris, "hello@notetypeone.example", Instagram, Pinterest, Are.na, Twitter; tanpa copyright/alamat | Sama seperti situs asli | Tidak |
| 7 | Studio | Teks halaman | Pernyataan spesialisasi, "CAPABILITIES", "TEAM" (6 nama), "SELECT PRESS, AWARDS, SPEAKING" (01 SHOPIFY, 02 CREATIVE BOOM, 07 FAST COMPANY), "CONTACT" + alamat/telepon; kalimat "brand spr[terpotong]" | Sama, tetap terpotong seperti laporan; area gambar atas diganti placeholder krem pucat | Tidak — tidak dilengkapi |
| 8 | Semua | Animasi | 1 Terverifikasi / 3 — slideshow TERVERIFIKASI tidak tercatat; load paint dan hover BELUM | Slideshow berubah lewat klik titik slide; load paint dan hover statis | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto grid: diganti placeholder krem pucat berlabel; foto asli tidak tersedia (sebagian besar bahkan tidak termuat di situs asli selama observasi).
- Caption slide 3–7: belum teramati — tidak dikarang, slide ditampilkan tanpa caption.
- Interval ganti slide: tidak tercatat di CSS maupun observasi — tidak ada timer otomatis di build; pergantian lewat klik titik slide.
- Teks yang terpotong dalam laporan tetap terpotong; tidak dilengkapi.

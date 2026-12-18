# LAPORAN BEDA — Ridgeline 58 (https://ridgeline58.example)

Perbandingan antara replika (build `index.html`) dan situs asli, berdasarkan laporan inspeksi batch 19 DPS.

| No. | Item | Situs asli | Replika (build) | Keterangan |
| 1 | Foto hero dan foto produk | Foto asli (kantong produk, jamur, founder) | Placeholder berlabel, bukan foto asli | Tidak ada aset eksternal; semua gambar diganti placeholder |
| 2 | Video founder (0:35) | Kontrol play/volume/un-mute/full-screen/scrubber ada; video TIDAK diputar | Placeholder video dengan label “total time: 0:35” dan tombol play inert, tanpa playback | Gerakan playback tidak diklaim (§8A No. 1 BELUM TERAMATI) |
| 3 | Carousel “Why a mushroom works?” 1/5 | Kontrol Previous/Next ada; perpindahan tidak teramati | Kelima grup ditampilkan; tombol Previous/Next inert | Perpindahan slide tidak dikarang |
| 4 | Carousel press/blog 1/4 | Kontrol Previous/Next ada; perpindahan tidak teramati | Keempat kartu ditampilkan; tombol Previous/Next inert | Perpindahan slide tidak dikarang |
| 5 | Tab Benefits | “Stress/ Sleep” terpilih; tab lain tidak diklik | Isi tab “Stress/ Sleep” ditampilkan; tab lain inert | Isi tab lain tidak tercatat dan tidak dikarang |
| 6 | Hover nav “About” | Underline muncul di bawah “About” | Underline tampil pada tautan “About” sebagai status | Perubahan status hover direplika statis, tanpa gerakan |
| 7 | Hover nav “Capsules” | Tidak ada perubahan yang terlihat jelas | Tidak ada efek hover | Sama |
| 8 | Pop-up newsletter “Want 15% Off Your First Order?” | Dialog layar penuh muncul saat scroll; ditutup dengan “I'll Shop Full Price” | TIDAK ADA di build | Teks pop-up hanya di spesifikasi §12 |
| 9 | Teaser “Get 15% Off” kiri bawah | Tersisa setelah pop-up ditutup | TIDAK ADA di build | Hanya di §12 |
| 10 | Kalimat terpotong dan spasi hilang | Terpotong di tampilan browser; spasi hilang seperti “ismisleading”, “notrawweight”, “beta-glucansandtriterpenes”, “grams ofmu…” | Ditulis persis seperti di laporan, termasuk spasi hilang dan titik potong | Tidak diperbaiki, tidak dilengkapi |
| 11 | FAQ | Hanya pertanyaan yang tercatat; jawaban tidak tercatat | Hanya pertanyaan yang ditampilkan, tanpa jawaban | Jawaban tidak dikarang |
| 12 | Testimoni | Hanya awal kutipan yang tercatat (terpotong); nama tidak tercatat | Awal kutipan ditampilkan terpotong, tanpa nama | Nama dan lanjutan tidak dikarang |
| 13 | Halaman About | Halaman kedua; hero sebagian blank/putih saat dilihat | Teks kunci dari halaman About ditampilkan sebagai view kedua di file yang sama | Isi lengkap halaman tidak direplika; hanya teks kunci yang tercatat |
| 14 | Loading screen | Tidak terlihat | Tidak ada | Sama |
| 15 | Warna dan font | Warna dideskripsikan dengan kata-kata; tidak ada nama font yang tercatat | Warna memakai nama warna CSS generik; font keluarga generik sans-serif | Tidak ada kode hex dan tidak ada nama font yang dikarang |

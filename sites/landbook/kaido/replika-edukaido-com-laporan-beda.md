# LAPORAN BEDA — Bramble Labs 87 (https://bramblelabs87.example)

Perbandingan antara replika (build `index.html`) dan situs asli, berdasarkan laporan inspeksi batch 19 DPS.

| No. | Item | Situs asli | Replika (build) | Keterangan |
| 1 | Foto hero dan gambar produk | Foto asli (bola Bramble Labs 87, mainan pelangi, balok, botol air) | Placeholder berlabel, bukan foto asli | Tidak ada aset eksternal; semua gambar diganti placeholder |
| 2 | Animasi/video hero | Animasi/video berputar, dengan kontrol pause “Mettre l'animation en pause” | Panel placeholder beranimasi sederhana (bola bergerak pelan) dengan tombol pause yang menghentikan/menjalankan gerakan | Gerakan di build adalah implementasi placeholder; durasi asli “tidak tercatat” |
| 3 | Counter 102 / 1 / 0 | Angka tampil statis di tampilan; gerakan menghitung tidak teramati | Angka ditulis statis (102, 1, 0) | Sesuai §8A No. 3 (BELUM TERAMATI) |
| 4 | Carousel “2 façons d'aider.” | Kontrol Previous/Next dan posisi 1/2/3/4 ada; perpindahan langkah tidak teramati | Langkah 01 ditampilkan; tombol “Précédent” nonaktif, “Suivant” dan posisi inert | Perilaku pindah langkah tidak dikarang |
| 5 | Tombol “Démarrer la démo” | Nonaktif | Nonaktif | Sama |
| 6 | Hover tombol “Tester Bramble Labs 87” / “Être prévenu·e” | Tidak ada perubahan yang terlihat jelas | Tidak ada efek hover | Sama |
| 7 | Banner cookie “Cookies de mesure” | Dialog putih di kiri bawah, dibiarkan utuh | TIDAK ADA di build | Teks banner hanya di spesifikasi §12 |
| 8 | Kalimat terpotong | Terpotong di tampilan browser (ditandai “…” di laporan) | Tetap terpotong di titik yang sama | Tidak dilengkapi |
| 9 | Sakelar harga Mensuel / Annuel−25 % | “Mensuel” ditekan; perubahan harga saat beralih tidak tercatat | “Mensuel” ditampilkan terpilih; sakelar inert | Perilaku beralih tidak dikarang |
| 10 | FAQ | Hanya pertanyaan yang tercatat; jawaban tidak tercatat | Hanya pertanyaan yang ditampilkan, tanpa jawaban | Jawaban tidak dikarang |
| 11 | Halaman À propos | Halaman kedua lengkap (teks terpotong di beberapa tempat) | Teks kunci dari halaman À propos ditampilkan sebagai view kedua di file yang sama, dengan tautan “← Retour à l'accueil” | Isi lengkap halaman tidak direplika; hanya teks kunci yang tercatat |
| 12 | Scroll reveal | Tidak ada fade/slide yang terukur | Tidak ada animasi scroll | Sesuai §8A No. 6 (BELUM TERAMATI) |
| 13 | Loading screen | Tidak terlihat | Tidak ada | Sama |
| 14 | Warna dan font | Warna dideskripsikan dengan kata-kata; tidak ada nama font yang tercatat | Warna memakai nama warna CSS generik; font keluarga generik sans-serif | Tidak ada kode hex dan tidak ada nama font yang dikarang |

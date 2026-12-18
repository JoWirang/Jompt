# Laporan Beda — Lina Bergstrom Craft (gabungan No. 353)

Perbandingan antara situs asli (laporan inspeksi batch 31 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar dan kolase | Latar putih, kolase vertikal panjang dan tersebar dari foto-foto potret dengan berbagai ukuran dan rotasi | Latar putih, kolase blok placeholder netral dengan berbagai ukuran dan rotasi | Tidak — foto diganti blok placeholder netral (tanpa aset eksternal) |
| 2 | Homepage | Wordmark "Lina Bergstrom Craft" | "Lina Bergstrom Craft" raksasa, terpotong di tepi bawah layar, tetap di bagian bawah sementara kolase di-scroll | Sama, huruf besar literal, terpotong di tepi bawah, elemen fixed di bagian bawah layar | Tidak |
| 3 | Homepage | Tombol "Menu" | Kanan atas, dua batang hitam tebal, label tidak ditulis | Sama, dua batang hitam tebal | Tidak |
| 4 | Overlay menu | Isi | Latar oranye terang, teks hitam; "Lina Bergstrom Craft" / "Instagram" / "hello@linabergstromcraft.example" / "(510) 305-0727" / "New" / "Commissions" / "Film" / "Personal" / "About me" / "Lina Bergstrom Craft" (raksasa, bawah) / "© 2026 All Rights Reserved"; kontrol kanan atas kotak hitam dengan X oranye | Sama, verbatim; klik "Menu" menampilkan overlay seketika, klik X menutupnya | Tidak |
| 5 | Homepage | Load | Reload: layar penuh oranye terang dengan "Lina Bergstrom Craft" hitam raksasa, setelah sekitar 5 detik berubah menjadi kolase galeri putih; tidak ada fade atau slide yang terlihat bergerak | Tidak ada animasi load di build; halaman tampil langsung dalam keadaan akhir (kolase putih) | Tidak — perubahan keadaan, tanpa fade/slide teramati |
| 6 | Homepage | Hover foto | Hover dua potret dua kali tidak menghasilkan perubahan terlihat | Hover foto tidak mengubah apa pun di build | Tidak |
| 7 | Halaman About | Isi | Latar biru tua, teks hitam, satu foto di kanan (wanita dengan tracksuit merah bersandar pada pagar di tepi air); "Say Hello" / "(510) 305-0727" / "hello@linabergstromcraft.example" / "Instagram" / bio panjang (termasuk "as an artists") / "Client list" (tautan bergaris bawah) / "*Flying Sola Now*" | Sama, sebagai tampilan kedua di file yang sama (klik "About me" menampilkannya); foto diganti blok placeholder netral; teks verbatim termasuk "as an artists" dan "*Flying Sola Now*" | Tidak — foto diganti blok placeholder netral |
| 8 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto kolase dan foto halaman About: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build.
- Nilai CSS loader swipe-up 1200ms delay 1,5s: browser tidak melihat gerakan slide saat load, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL dan tidak direplika sebagai animasi di build.
- Durasi Fancybox (slide 850ms, spinner 750ms, fade 200ms, interface 350ms) adalah library lightbox, bukan animasi konten situs — hanya tercatat di section INSPEKSI TERMINAL, tidak direplika di build.
- Nama-nama proyek hanya ada di konten halaman dan tidak terlihat sebagai teks di galeri — tidak ditampilkan sebagai teks galeri di build.

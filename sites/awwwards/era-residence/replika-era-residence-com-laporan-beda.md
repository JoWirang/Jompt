# Laporan Beda — Northbound Works

- **URL:** https://northboundworks.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-27-awwwards (laporan-inspeksi-batch-27.md) + replika-era-residence-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://northboundworks.example) sebagai view utama + halaman Apartments (https://northboundworks.example) sebagai view terpisah dalam satu file, dibuka lewat link "Select an Apartment" di header.
- Semua teks di build disalin verbatim dari laporan: header ("Northbound Works" + "Select an Apartment" / "Book a call"), hero ("Northbound Works" + "Northbound Works" + "A PLACE TO RETURN TO."), counter scroll (01 → 100), semua seksi ("THREE REASONS TO CHOOSE ERA", "THE CONCEPT", "THE SPACE TO LIVE IN", "THE ARCHITECTURE", "THE DETAILS", "THE LOCATION", "THE DEVELOPER", "Let’s find your era.", "PERFECT SEA VIEWS"), footer (telepon raksasa "+34 (655) 408-648" + sales office + "©2026 ALL RIGHTS RESERVED" + "MADE BY THEFIRSTTHELAST"), kartu cookie ("THIS WEBSITE USES COOKIES TO ENSURE YOU GET THE BEST EXPERIENCE ON WEBSITE." + "ACCEPT" / "DECLINE"), dan seluruh halaman Apartments (8 contoh kartu listing verbatim + filter + 3 blok intro terpotong).
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Layar plum gelap saat load pertama | Screenshot pertama layar plum gelap solid (gambar hero belum terlukis), lalu render kolam, lalu eksterior siang | Loader plum gelap singkat yang memudar ke adegan hero pertama | Keadaan load dipertahankan; waktu transisi adalah implementasi, bukan durasi teramati. |
| 2 | Adegan hero berganti saat scroll | 5 adegan (kolam pergola senja → eksterior siang → kolam dengan orang + hotspot "+" → interior ruang tamu → fasad putih) | 5 panel adegan deskriptif yang berganti saat scroll, counter scroll naik 01 → 100 | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 3 | Foto hero | Foto render kolam, gedung putih, palem, bougainvillea magenta, interior | Panel deskriptif dengan label adegan ("[render kolam dengan pergola saat senja]", dst.) | Foto asli tidak bisa dipakai ulang; deskripsi menggantikan foto, dicatat di sini. |
| 4 | Marker hotspot "+" | Tiga marker hotspot "+" melingkar di adegan kolam | Tiga tombol "+" melingkar di panel adegan kolam | Perilaku tampil dipertahankan. |
| 5 | Toggle "By Day / By Night" | Toggle ada; teks halaman mendaftar tombol "By Day"; satu adegan menampilkan heading "By Day" | Toggle "By Day / By Night" ditampilkan sebagai data-dead (efek klik BELUM TERAMATI) | Tidak ada perilaku klik yang dikarang. |
| 6 | Galeri foto | Paginasi "< 2 ——— 3 >"; 5 gambar interior kecil di satu tampilan; counter "4 — 5" di tampilan lain | Galeri dengan 5 panel deskriptif + paginasi "< 2 ——— 3 >" dan counter "4 — 5" | Gambar diganti panel deskriptif; paginasi dipertahankan. |
| 7 | Kartu cookie "Cookies" terpotong | Kata script besar "Cookies" terpotong di kedua tepi kartu — hanya "ookie" yang sepenuhnya di dalam kartu | Kata "Cookies" ditampilkan dengan overflow terpotong di kedua tepi (huruf awal/akhir terpotong) | Keadaan terpotong dipertahankan. |
| 8 | Nomor telepon | "+34 (655) 408-648" (dengan spasi) vs "+34 (655)408-648" (tanpa spasi, di teks halaman) | Ditampilkan "+34 (655) 408-648" (versi screenshot) dengan catatan varian teks halaman di spek §7.10 dan laporan ini | Kedua sisi dicatat; tidak direkonsiliasi. |
| 9 | Kontradiksi luas | Homepage 104–244 sq.m. / lantai dasar 178–202 m² vs kartu Apartments 75 m² dan 60 m² | Kedua sisi ditampilkan apa adanya (rentang homepage di seksi THE SPACE TO LIVE IN / THE ARCHITECTURE; 75 m² dan 60 m² di kartu №111 / №131) | Tidak direkonsiliasi. |
| 10 | "privacy,wellbeing" tanpa spasi | "designed around privacy,wellbeing and " (teks halaman Apartments) vs "privacy, wellbeing" (seksi Concept) | Kedua bentuk ditampilkan di tempatnya masing-masing, verbatim | Tidak diselaraskan. |
| 11 | Kartu listing Apartments | 25 kartu total; hanya 8 contoh yang teramati | 8 kartu contoh ditampilkan verbatim + catatan "[17 kartu lainnya — BELUM TERAMATI]" | Tidak ada kartu yang dikarang. |
| 12 | Blok intro Apartments terpotong | "…privacy,wellbeing and ", "…withnatural ma", "…closer to a g" (berakhir di tengah kalimat/kata) | Disalin persis sampai titik potong, dengan penanda "[terpotong di tampilan baca]" | Tidak dilengkapi. |
| 13 | Warna | Latar krem, teks/panel plum gelap dan navy gelap, aksen bougainvillea magenta | Nama warna CSS deskriptif saja (cream, indigo, rebeccapurple, white, black, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 14 | Harga | TIDAK ADA harga jual dalam euro di mana pun | Tidak ada harga di build | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi 17 kartu listing Apartments selain 8 contoh yang teramati — hanya catatan BELUM TERAMATI.
- TIDAK ADA isi menu hamburger (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA efek klik toggle "By Day / By Night", "Book a call", ikon hamburger/menu, "View available apartments", kartu "The architecture" / "Interiors", filter Apartments, "ACCEPT" / "DECLINE" kartu cookie, "TO TOP" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA harga jual dalam euro — tidak dikarang.
- TIDAK ADA foto asli — diganti panel deskriptif (lihat baris 3 di atas).

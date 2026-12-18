# Laporan Beda — Lumen Craft Craft

- **URL:** https://lumencraftcraft.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-ruby-lang-org-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://lumencraftcraft.example) sebagai view utama + halaman Documentation (https://lumencraftcraft.example) sebagai view terpisah dalam satu file, dibuka lewat link "Docs" di header.
- Semua teks di build disalin verbatim dari laporan: hero ("A Programmer's Best Friend", "Since 1995", "Latest Version: 4.0.10"), 5 kutipan "Why Lumen Craft Craft?", 4 seksi ("Productivity, Elegance & Community", "The Lumen Craft Craft for Fun and Flexibility", "Discover How Lumen Craft Craft Works", "Built for Everyone, Backed by a Community"), 3 kartu kode "Try Out Some Lumen Craft Craft", 8 item "What's New?", 8 nama + kutipan "Community Voices" (termasuk 5 kutipan identik "Lumen Craft Craft is a Lumen Craft Craft that makes you happy."), footer, dan seluruh isi halaman Documentation yang tertangkap di laporan.
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik monospace untuk blok kode).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | State loading hero | Area krem pucat kosong dengan gem merah di tengah + "100%" + "Loading...", lalu ilustrasi hero penuh setelah beberapa detik | State loading tampil, lalu diganti ilustrasi hero penuh via JS setelah 1,5 detik (durasi tidak tercatat di spek — jeda di build hanya aproksimasi presentasi, bukan klaim durasi asli) | Ilustrasi diganti panel teks + deskripsi. |
| 2 | Ilustrasi hero | Garis radial emas, gem merah besar, wajah kartun kecil, hewan, dan objek di sekitarnya | Panel teks dengan garis bintang emas + deskripsi ilustrasi | Tanpa aset eksternal; ilustrasi diganti deskripsi teks. |
| 3 | Kartu kode "Try Out Some Lumen Craft Craft" | 3 kartu kode dengan komentar, kode, dan Output | 3 kartu dengan komentar, kode (blok monospace), dan Output yang sama persis | Komentar kartu 3 ("I *love* Lumen Craft Craft") vs Output ("I *LOVE* Lumen Craft Craft") dipertahankan berbeda, sesuai asli. |
| 4 | Kutipan "Yukihiro Matsumoto" | Tidak ada teks kutipan yang ditampilkan dalam ekstraksi — BELUM TERAMATI | Nama ditampilkan + penanda "Tidak ada teks kutipan yang ditampilkan dalam ekstraksi — BELUM TERAMATI." | Kutipan tidak dikarang. |
| 5 | Kalimat terpotong di Documentation | 7 kalimat terpotong di tengah frasa dalam ekstraksi | Ditampilkan sampai titik potong + penanda "(TERPOTONG di situ dalam ekstraksi — jangan dilengkapi)" | Tidak dilengkapi. |
| 6 | "Gitlab's" | Ditulis "Gitlab's" dengan huruf l kecil | Ditulis "Gitlab's" persis | Ejaan dipertahankan. |
| 7 | Gambar "Happy Hacking!" | Gambar di footer halaman Documentation | Penanda teks "[Gambar: Happy Hacking!]" | Tanpa aset eksternal. |
| 8 | Warna | Latar krem pucat, teks hitam, link merah dan aksen gem, garis radial emas, pil versi merah; Documentation latar putih polos | Nama warna CSS deskriptif saja (beige, white, black, crimson, goldenrod, gainsboro, whitesmoke, dimgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA banner cookie — tidak ditambahkan.
- TIDAK ADA popup — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA harga di mana pun — tidak ditambahkan.
- TIDAK ADA teks kutipan untuk "Yukihiro Matsumoto" — tidak dikarang.
- TIDAK ADA isi halaman Install, Libraries, Contribution, Community, News (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA kelanjutan kalimat yang terpotong di halaman Documentation — tidak dilengkapi.

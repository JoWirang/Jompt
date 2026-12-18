# Laporan Beda — Index Weekly West (replika vs situs asli)

- **URL:** https://indexweeklywest.example
- **JENIS SITUS:** Company profile / studio desain & creative coding
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-12-siteinspire (laporan-inspeksi-batch-12.md) + replika-studio-obv-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Info sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Blok proyek | Gambar / video asli tiap proyek (situs Liminal Archive, peta re:arc, ilustrasi kucing Ophelia, foto fashion Studio August, dst.) | Blok placeholder berwarna deskriptif tiap proyek dengan label deskripsi — foto/video asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Blok proyek | Beberapa blok adalah video yang berputar (muted, looping) | Blok media statis (placeholder) — video tidak diputar | Tambahkan video asli bila tersedia | Medium |
| 3 | Homepage | Proyek 1, 2, 4, 7, 11 | Body copy lengkap | Hanya teks yang tercapture yang ditampilkan; ujung yang terpotong ditandai BELUM TERAMATI (tidak dilengkapi) | Baca ujung teks di situs asli dan tambahkan | Medium |
| 4 | Homepage | Foco Gallery | Entri proyek tanpa body copy yang terlihat | Ditampilkan tanpa body copy, dengan catatan "tidak ada body copy yang tercapture" | Cek body copy di situs asli bila ada | Low |
| 5 | Homepage | Paul Jung | Area video tampil sebagai frame hitam polos di live view | Persegi hitam polos (sesuai live view) | Cek apakah video benar-benar berputar di situs asli | Low |
| 6 | Homepage, Info | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Blok proyek | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 8 | Semua | Semua | Homepage + Info sebagai halaman terpisah (URL berbeda) | Satu file index.html; Info sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Homepage | Blok proyek | 21 video-player regions yang bisa diklik | Blok media tidak berfungsi saat diklik (perilaku klik BELUM TERAMATI — tidak diklik saat observasi) | Cek perilaku klik di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar gradien ungu terang tipis di paling atas layar; background hitam, teks putih.
- Nav atas: "Studio O B V" (O, B, V masing-masing di lingkaran putih kecil) kiri, "Work" dan "Info" kanan.
- Tagline verbatim: "Independent design & creative coding studio working worldwide."
- 13 blok proyek dengan urutan, judul, negara, tag, dan body copy persis dari laporan (termasuk "FULL PROJECT COMING SOON" pada Unselected experimentations #1 dan "Aesthetik" pada Aesthetnik).
- TIDAK ADA footer — setelah proyek terakhir halaman berlanjut sebagai ruang hitam kosong; build meniru hal itu.
- Halaman Info: "Hello, I'm Ondine Vermenot.", daftar klien, kontak hello@indexweeklywest.example, sosial, ketersediaan, catatan personal (termasuk apostrof di akhir "gallery" dan kucing bernama Momo), "© 2025 Index Weekly West — All rights reserved", "Site by Index Weekly West".
- Tidak ada animasi entrance saat load — build langsung tampil.
- Tidak ada harga di situs mana pun — tidak dibuatkan.
- Tidak ada form, tidak ada sign-in / login.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Ujung teks yang terpotong di proyek 1, 2, 4, 7, dan 11.
- Body copy proyek Foco Gallery.
- Apakah video Paul Jung benar-benar berputar (tampil sebagai frame hitam).
- Apakah gambar Studio August yang berubah adalah video atau slideshow.
- Perilaku klik blok video (21 video-player regions).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

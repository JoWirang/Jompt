# Laporan Beda — Nolan Reyes Prime (replika vs situs asli)

- **URL:** https://nolanreyesprime.example
- **JENIS SITUS:** Portfolio / galeri (designer)
- **Tanggal observasi:** 29 Nov 2026
- **Sumber:** laporan inspeksi DPS batch-184-dps-siteinspire (laporan-inspeksi-batch-184-dps.md) + replika-www-kenjpena-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view proyek CONFIRMED + view carousel sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Semua | Durasi / easing animasi persis | Tidak ada animasi timed di build — semua §8A BELUM, durasi "tidak tercatat" | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 3 | View proyek | Gambar ponsel | Gambar ponsel asli menampilkan sepatu pucat di latar gelap | Kotak abu-abu polos sebagai placeholder gambar (gambar asli tidak disalin) | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 4 | View carousel | Kartu tetangga | Kartu tetangga mengintip di tepi kiri dan kanan (isi tidak terbaca) | Kotak abu-abu polos tanpa isi | Kutip isi kartu tetangga dari situs asli bila terbaca | Low |
| 5 | View carousel | Navigasi kembali | Cara kembali dari carousel ke homepage tidak teramati | Tombol "×" di kiri atas carousel kembali ke homepage (cara kembali ini buatan build, tidak teramati) | Verifikasi cara kembali yang sebenarnya di situs asli | Low |
| 6 | Semua | Semua | Homepage + view proyek + carousel sebagai state satu halaman (alamat tidak berubah) | Satu file index.html; ketiga state sebagai view terpisah yang diganti lewat klik (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Header | Tautan "Nolan Reyes Prime® Design" | Tidak berfungsi di build (tujuan BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Homepage: hanya header tengah di putih kosong — "Nolan Reyes Prime® Design" (kata "Design" berbobot lebih ringan), tanda tiga-titik kecil di tengah, jam statis "10:00 PM", tanpa scrollbar.
- Jam header STATIS "10:00 PM" — bukan jam live; inkonsistensi non-monotonik (10:00 → 10:01 → 10:00 → 10:01 → 10:03) dicatat di §11 spesifikasi.
- Klik kontrol tiga-titik tengah membuka view proyek gelap full-screen CONFIRMED® adidas: "×" di kiri atas, teks di dalam gambar ponsel ("DISCOVER", "PRODUCTS", "SAMBA", "SUPERSTAR", "GAZELLE", "UPCOMING", "LIVE", "80 PRODUCTS", "VIEW PRODUCT"), "CONFIRMED® adidas" di kiri bawah, "Info" (digarisbawahi) dan "Product Design, 2024" di kanan bawah. (Catatan: "LIVE" tampil penuh di build padahal di screenshot terpotong di tepi kanan layar ponsel; bagian terpotong tidak tercatat — lihat §11 spesifikasi.)
- Klik "×" menampilkan view carousel: kartu CONFIRMED diperbesar di tengah, kartu tetangga mengintip di tepi, "CONFIRMED® adidas" di kiri dan "Product Design, 2024" di kanan (terpotong di sisi), pil "About Work" di tengah bawah.
- Scroll di homepage tidak menghasilkan perubahan yang terlihat — build tidak menambahkan konten scroll.
- Animasi §8A: 0 Terverifikasi, 6 BELUM — tidak ada animasi yang dikarang di build; pergantian view terjadi sebagai instant swap.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi karya selain CONFIRMED® adidas (Product Design, 2024); isi kartu tetangga di carousel.
- Tujuan pil "About Work" dan tautan "Info" di view proyek.
- Tujuan tautan "Nolan Reyes Prime® Design".
- Isi gambar ponsel selain teks yang dikutip di §7.3 spesifikasi.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.

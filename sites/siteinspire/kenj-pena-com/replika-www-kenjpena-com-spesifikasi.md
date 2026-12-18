# Spesifikasi Replika 1:1 — Nolan Reyes Prime

- **URL:** https://nolanreyesprime.example
- **JENIS SITUS:** Portfolio / galeri (designer)
- **Tanggal observasi:** 29 Nov 2026 (live browser Env 1, load 2× + scroll + hover 2× + halaman kedua + reload final)
- **Sumber:** laporan inspeksi DPS batch-184-dps-siteinspire (laporan-inspeksi-batch-184-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Nolan Reyes Prime
- URL: https://nolanreyesprime.example
- Jenis situs: Portfolio / galeri (designer)
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan (alamat tidak berubah saat membuka view proyek).

## 2. PETA SITUS

- Satu halaman (single page) dengan view proyek yang dibuka dari kontrol tengah header.
- Halaman utama: homepage (https://nolanreyesprime.example)
- Halaman kedua: view proyek CONFIRMED® adidas (Product Design, 2024) — dicapai dari homepage dengan mengklik kontrol tiga-titik di tengah; alamat tidak berubah.
- Tujuan tautan "Nolan Reyes Prime® Design" (header): BELUM TERAMATI (tidak diklik sebagai navigasi).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Homepage: latar putih dengan teks hitam kecil dan abu-abu pucat.
- View proyek: sangat gelap, hampir hitam, dengan teks putih dan gambar ponsel yang menampilkan sepatu pucat di latar gelap.
- Teks header: hitam dengan kata "Design" berbobot lebih ringan daripada "Nolan Reyes Prime®".

## 4. TIPOGRAFI

(described, no font names published)

- Teks header: kecil, polos, terasa sans, dengan kata "Design" berbobot lebih ringan daripada "Nolan Reyes Prime®".
- Teks view proyek: putih, kecil, polos.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Homepage: hanya header di tengah layar — "Nolan Reyes Prime® Design", tanda tiga-titik kecil di tengah, "10:00 PM" — di atas putih kosong, tanpa scrollbar yang terlihat.
- View proyek (setelah klik kontrol tengah): tampilan gelap full-screen dengan "×" di kiri atas, gambar ponsel di tengah, "CONFIRMED® adidas" di kiri bawah, "Info" (digarisbawahi) dan "Product Design, 2024" di kanan bawah.
- View carousel (setelah klik "×"): kartu CONFIRMED yang sama diperbesar di tengah, dengan kartu tetangga mengintip di tepi kiri dan kanan; "CONFIRMED® adidas" di kiri dan "Product Design, 2024" di kanan, terpotong di sisi; pil di tengah bawah bertuliskan "About Work".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://nolanreyesprime.example)
1. Header tengah — "Nolan Reyes Prime® Design", tanda tiga-titik kecil di tengah, "10:00 PM"
2. Putih kosong di bawahnya (tidak ada karya yang terlihat, tidak ada scrollbar)

### View proyek CONFIRMED® adidas (alamat tidak berubah)
1. "×" di kiri atas
2. Gambar ponsel di tengah — "DISCOVER", "PRODUCTS", "SAMBA", "SUPERSTAR", "GAZELLE", "UPCOMING", "LIVE" (terpotong di tepi kanan layar ponsel), "80 PRODUCTS", "VIEW PRODUCT"
3. "CONFIRMED® adidas" di kiri bawah
4. "Info" (digarisbawahi) dan "Product Design, 2024" di kanan bawah

### View carousel (setelah klik "×")
1. Kartu CONFIRMED diperbesar di tengah, kartu tetangga mengintip di tepi kiri dan kanan
2. "CONFIRMED® adidas" di kiri dan "Product Design, 2024" di kanan, terpotong di sisi
3. Pil di tengah bawah — "About Work"

## 7. PER SECTION

### 7.1 Homepage — header tengah (load 1, load 2, reload final)
- Load 1, dan lagi setelah menunggu 10 detik: "Nolan Reyes Prime® Design"; tanda tiga-titik kecil di tengah; "10:00 PM". Tidak ada lagi yang terlihat; sisa halaman putih kosong dan tidak ada scrollbar yang terlihat.
- Load 2: sama — "Nolan Reyes Prime® Design"; tanda tiga-titik; "10:00 PM".
- Setelah scroll satu halaman: sama — "Nolan Reyes Prime® Design"; tanda tiga-titik; "10:01 PM". Scroll tidak menghasilkan perubahan yang terlihat.
- Reload final: kembali ke header tengah yang sama — "Nolan Reyes Prime® Design"; tanda tiga-titik; "10:03 PM"; putih kosong di bawahnya.
- Jam header tampil 10:00 → 10:01 → 10:00 → 10:01 → 10:03 antar capture — NON-monotonik (mundur 10:01 ke 10:00), jadi ticking live clock tidak terbukti. Build memakai jam STATIS "10:00 PM" (pertama teramati).

### 7.2 Hover di homepage
- Hover 1, di atas "Nolan Reyes Prime® Design": tiga item yang sama, "10:00 PM" di screenshot itu, dengan kursor di atas teks.
- Hover 2, di atas tanda tiga-titik tengah: tiga item yang sama, "10:01 PM".

### 7.3 View proyek CONFIRMED® adidas (setelah klik kontrol tiga-titik tengah)
- Tampilan proyek gelap full-screen muncul, menampilkan "×" di kiri atas; di dalam gambar ponsel: "DISCOVER", "PRODUCTS", "SAMBA", "SUPERSTAR", "GAZELLE", "UPCOMING", "LIVE" (terpotong di tepi kanan layar ponsel), "80 PRODUCTS", "VIEW PRODUCT"; di kiri bawah "CONFIRMED® adidas"; di kanan bawah "Info" (digarisbawahi) dan "Product Design, 2024".

### 7.4 View carousel (setelah klik "×")
- View carousel menampilkan kartu CONFIRMED yang sama diperbesar di tengah, dengan kartu tetangga mengintip di tepi kiri dan kanan; "CONFIRMED® adidas" di kiri dan "Product Design, 2024" di kanan, terpotong di sisi; dan pil di tengah bawah bertuliskan "About Work".

## 8. KOMPONEN & INTERAKSI

- Klik kontrol tiga-titik tengah membuka view proyek CONFIRMED® adidas (gelap full-screen).
- Klik "×" menutup proyek dan menampilkan view carousel dengan pil "About Work".
- Scroll di homepage tidak menghasilkan perubahan yang terlihat; halaman tampak tidak memiliki konten yang bisa di-scroll dalam state itu.
- Hover pada "Nolan Reyes Prime® Design" dan pada kontrol tiga-titik tengah: tidak ada perubahan yang terlihat.
- Homepage tidak pernah load penuh di screenshot — hanya header tengah di putih kosong, tanpa scrollbar, meski menunggu 10 detik.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Intro/preloader seluruh homepage seharusnya menampilkan karya | Load — homepage | BELUM | tidak tercatat |
| 2 | Perubahan warna/garis bawah pada "Nolan Reyes Prime® Design" | Hover — header | BELUM | tidak tercatat |
| 3 | Perubahan warna/perluasan kontrol tiga-titik tengah | Hover — header tengah | BELUM | tidak tercatat |
| 4 | View proyek terbuka | Klik kontrol tiga-titik tengah — header | BELUM | tidak tercatat |
| 5 | Proyek tertutup / carousel muncul | Klik "×" — view proyek | BELUM | tidak tercatat |
| 6 | Konten bergerak/muncul | Scroll — homepage | BELUM | tidak tercatat |

Terdokumentasi: 0 gerakan Terverifikasi. BELUM: 6 gerakan/elemen.

## 9. ALUR

1. Load halaman → hanya header tengah yang terlihat ("Nolan Reyes Prime® Design", tanda tiga-titik, jam) di atas putih kosong, tanpa scrollbar, meski menunggu 10 detik.
2. Scroll → tidak ada perubahan yang terlihat.
3. Klik kontrol tiga-titik tengah → view proyek gelap full-screen CONFIRMED® adidas muncul ("×" di kiri atas, gambar ponsel, "CONFIRMED® adidas", "Info", "Product Design, 2024").
4. Klik "×" → view carousel muncul (kartu CONFIRMED diperbesar di tengah, kartu tetangga mengintip, pil "About Work" di tengah bawah).
5. Reload final → kembali ke header tengah di putih kosong ("10:03 PM").

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada teks cookie/privacy di screenshot manapun.
- Homepage TIDAK PERNAH load penuh: kedua load dan reload final hanya menampilkan header tengah di putih kosong, tanpa scrollbar dan tanpa karya yang terlihat, bahkan setelah menunggu 10 detik. Scroll tidak berpengaruh. Karya hanya terlihat setelah klik di tengah header, yang membuka view proyek CONFIRMED, dan klik lanjutan menampilkan view carousel. Build mereplika state ini apa adanya.
- Jam header build STATIS "10:00 PM" — waktu tampil non-monotonik 10:00 → 10:01 → 10:00 → 10:01 → 10:03 antar capture; JANGAN dibangun sebagai jam live. Tidak ada baris §8A untuk jam.
- Teks "LIVE" di menu ponsel tampil penuh di build, padahal di screenshot terpotong di tepi kanan layar ponsel; bagian yang terpotong tidak tercatat.
- Tidak ada footer yang terlihat.

## 12. YANG BELUM PASTI

- Isi karya selain CONFIRMED® adidas (Product Design, 2024): BELUM TERAMATI (hanya kartu CONFIRMED yang terlihat; kartu tetangga di carousel mengintip di tepi dan tidak terbaca).
- Tujuan pil "About Work" di view carousel: BELUM TERAMATI (tidak diklik).
- Tujuan tautan "Info" di view proyek: BELUM TERAMATI (tidak diklik).
- Isi gambar ponsel selain teks yang dikutip di §7.3: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

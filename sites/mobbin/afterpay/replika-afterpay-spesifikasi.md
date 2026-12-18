# Spesifikasi Replika 1:1 — PixelDrift Group (iOS Signup)

- **URL Mobbin:** https://pixeldriftgroup.example
- **JENIS:** Layar aplikasi iOS — signup, membuat akun baru (email, password, mobile number)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PixelDrift Group
- URL Mobbin: https://pixeldriftgroup.example
- Jenis: layar aplikasi iOS — signup, membuat akun baru (email, password, mobile number)
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PixelDrift Group iOS Signup Screen"
- Mobbin tags: Signup, Creating Account, Onboarding.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari alur signup: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Teks: hitam (heading, label, nilai field); "Great" abu-abu.
- Field: putih, dengan border tipis abu-abu muda membulat.
- Bar kekuatan password: hijau terang; label "Great" abu-abu.
- Tombol "Continue": hijau terang dengan teks putih.
- Ikon (panah kembali, mata, bendera): hitam / abu-abu gelap.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Create a new account": bold hitam dan besar.
- Label field ("Email address", "Password", "Mobile number"): kecil dan bold hitam.
- Nilai field: hitam, regular.
- Teks "Great": kecil, abu-abu.
- Teks tombol "Continue": regular, putih di atas hijau terang.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Panah kembali kiri di bawah status bar; tanpa judul header di sampingnya.
- Heading besar rata kiri di bawah panah kembali.
- Form vertikal: tiga field berturut-turut, label di atas tiap field, dengan jarak yang jelas antar kelompok field.
- Bar kekuatan password tepat di bawah field password.
- Jarak kosong putih besar (sekitar 40% tinggi layar) antara field mobile number dan tombol.
- Tombol "Continue" pill lebar penuh di paling bawah layar.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Panah kembali "←" (kiri atas, tanpa judul header)
3. Heading — "Create a new account"
4. Field — "Email address" ("hello@pixeldriftgroup.example")
5. Field — "Password" (terlihat kosong, dengan ikon mata)
6. Bar kekuatan password — bar hijau terang + "Great"
7. Field — "Mobile number" ("+1 (650) 213-7552", dengan bendera + chevron)
8. Gap kosong putih besar (sekitar 40% tinggi layar)
9. Tombol — "Continue" (hijau terang)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Panah kembali
- Panah kiri "←" di kiri atas, di bawah status bar.
- Tidak ada judul header di sampingnya.
- Tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.

### 7.3 Heading
- Di bawah panah kembali, rata kiri.
- Heading verbatim, bold hitam, besar: "Create a new account".

### 7.4 Field "Email address"
- Label verbatim di atas field: "Email address".
- Field putih dengan border tipis abu-abu muda membulat.
- Nilai verbatim di dalam field: "hello@pixeldriftgroup.example".

### 7.5 Field "Password"
- Label verbatim di atas field: "Password".
- Field putih dengan border tipis abu-abu muda membulat.
- Field terlihat KOSONG — tidak ada karakter atau titik yang terlihat di dalamnya.
- Ikon mata (tampil / sembunyi password) di kanan dalam field.
- KEANEHAN YANG TERCATAT APA ADANYA: field password terlihat kosong, tetapi bar kekuatan di bawahnya hampir penuh hijau dan berlabel "Great". Jangan "diperbaiki" dengan menambah titik password.

### 7.6 Bar kekuatan password
- Tepat di bawah field password.
- Bar horizontal tipis hijau terang, panjangnya sekitar sembilan persepuluh lebar field.
- Kata verbatim "Great" dalam teks kecil abu-abu, tepat di kanan bar.

### 7.7 Field "Mobile number"
- Label verbatim di atas field: "Mobile number".
- Field putih dengan border tipis abu-abu muda membulat.
- Isi field dari kiri ke kanan: bendera kecil Amerika Serikat, chevron bawah, dan nilai verbatim "+1 (650) 213-7552".
- Nomor telepon ini BERBEDA dari layar Viator di batch yang sama (Viator: "(650) 213-7390") — replika memakai nilai layar ini sendiri, jangan diseragamkan.

### 7.8 Gap kosong dan tombol "Continue"
- Jarak kosong putih besar (sekitar 40% tinggi layar) antara field mobile number dan tombol.
- Di paling bawah: satu tombol pill lebar penuh.
- Teks verbatim, putih di atas hijau terang: "Continue".
- Pada load pertama, tombol bundar putih melayang milik Mobbin menutupi bagian tengah kata "Continue"; setelah reload, kata tersebut terbaca penuh sebagai "Continue" — overlay Mobbin itu TIDAK direplika.

## 8. KOMPONEN & INTERAKSI

- Panah kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Tiga input: Email address, Password (dengan ikon mata tampil/sembunyi), Mobile number (dengan selector negara berupa bendera + chevron).
- Indikator kekuatan password: bar hijau + kata "Great".
- Tombol "Continue" (pill hijau terang).
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Bar kekuatan password terisi saat password diketik | Mengetik — bar kekuatan di bawah field password | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Continue" | Ketuk — tombol Continue | BELUM TERAMATI | tidak tercatat |
| 3 | Toggle tampil / sembunyi password (ikon mata) | Ketuk — ikon mata di field password | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk panah kembali | Ketuk — panah kembali kiri atas | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan state selector negara (bendera + chevron) | Ketuk — field Mobile number | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar signup terbuka dengan heading "Create a new account".
2. Pengguna mengisi Email address, Password, dan Mobile number — nilai demo sudah terisi di capture ("hello@pixeldriftgroup.example", field password terlihat kosong, "+1 (650) 213-7552").
3. Bar kekuatan password menampilkan bar hijau hampir penuh dengan label "Great" — padahal field password terlihat kosong (keanehan tercatat apa adanya).
4. Ketuk "Continue": tujuan BELUM TERAMATI (tidak diklik).
5. Ketuk ikon mata / selector negara / panah kembali: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada field First name / Last name / Phone number terpisah — hanya tiga field: Email address, Password, Mobile number.
- Tidak ada helper password ("8-30 characters…") — tidak ada di laporan inspeksi.
- Tidak ada teks persetujuan ("By continuing, you agree…") — tidak ada di laporan inspeksi.
- Tidak ada titik password di field password (field terlihat kosong).
- Tidak ada judul header di samping panah kembali.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi); tombol bundar putih melayang Mobbin di atas kata "Continue" juga TIDAK direplika.

## 12. YANG BELUM PASTI

- Isi field password yang sebenarnya (field terlihat kosong tetapi bar kekuatan hampir penuh): BELUM TERAMATI — replika apa adanya, tanpa titik password.
- Tujuan panah kembali, ikon mata, selector negara, dan tombol "Continue": BELUM TERAMATI.
- Perilaku bar kekuatan password saat mengetik: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Lebar persis bar kekuatan password (sekitar sembilan persepuluh lebar field): diperkirakan dari capture (lihat laporan beda).

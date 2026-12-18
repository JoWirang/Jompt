# Spesifikasi Replika 1:1 — Metrik Group (iOS Account Setup)

- **URL galeri:** https://metrikgroup.example
- **JENIS:** Layar aplikasi iOS — account setup, langkah "Your details" (nama lengkap sesuai ID), langkah 2 dari 4
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman galeri dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-galeri (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: Metrik Group
- URL galeri: https://metrikgroup.example
- Jenis: layar aplikasi iOS — account setup, langkah "Your details" (nama lengkap sesuai ID)
- Tanggal observasi: 26 Nov 2026
- galeri title: "Metrik Group iOS Account Setup Screen"
- galeri tags: Account Setup, Progress, Progress Indicator, Starting & Completing. Alt text: "Progress Indicator UI element".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman galeri di sekelilingnya.
- Halaman galeri sebagai sumber: header galeri, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome galeri).
- Langkah account setup lain (langkah 1, 3, 4): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman galeri tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Teks: hitam (heading, nilai field, teks checkbox); abu-abu (instruksi, label field, helper text, placeholder).
- Progress indicator: dua segmen pertama hitam solid, dua segmen terakhir abu-abu muda.
- Field: putih, dengan border tipis abu-abu muda membulat.
- Checkbox: kotak hitam solid dengan centang putih.
- Tombol "Continue": hitam dengan teks putih.
- Garis bawah merah bergelombang tipis pada nilai "galeri" di field Last name adalah artefak spellcheck iOS dari capture, BUKAN gaya desain — dicatat sebagai artefak, bukan warna desain.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Your details": bold hitam.
- Instruksi di bawah heading: lebih kecil, abu-abu.
- Label field ("Title", "First name", "Middle name", "Last name"): kecil, abu-abu.
- Nilai field: hitam, regular.
- Placeholder "Middle name": abu-abu muda.
- Helper text ("You must enter your middle name if you have one."): kecil, abu-abu.
- Teks checkbox ("I confirm this name matches my ID."): hitam, regular.
- Teks tombol "Continue": regular, putih di atas hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Progress indicator (4 segmen) terpusat tepat di bawah status bar.
- Heading besar rata kiri, lalu instruksi dua baris rata kiri di bawahnya.
- Form vertikal: empat field berturut-turut, rata kiri, lebar penuh.
- Helper text tepat di bawah field Middle name.
- Jarak kosong putih besar (sekitar setengah tinggi layar) antara field terakhir dan area bawah.
- Baris checkbox rata kiri di dekat bawah layar.
- Tombol "Continue" pill lebar penuh di paling bawah layar.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Progress indicator — 4 segmen (2 hitam, 2 abu-abu muda)
3. Heading — "Your details"
4. Instruksi — "Enter your full name as it appears on your ID, without initials."
5. Field — "Title" ("Mr", dengan chevron)
6. Field — "First name" ("Alex")
7. Field — "Middle name" (kosong, placeholder)
8. Helper text — "You must enter your middle name if you have one."
9. Field — "Last name" ("galeri")
10. Gap kosong putih besar (sekitar setengah tinggi layar)
11. Baris checkbox — "I confirm this name matches my ID." (tercentang)
12. Tombol — "Continue" (hitam)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Progress indicator
- Terpusat, tepat di bawah status bar.
- Empat segmen horizontal pendek berurutan: dua segmen pertama hitam solid (selesai / saat ini), dua segmen terakhir abu-abu muda (belum dicapai).
- Menunjukkan langkah 2 dari 4.

### 7.3 Heading dan instruksi
- Rata kiri, di bawah progress indicator.
- Heading verbatim, bold hitam: "Your details".
- Instruksi verbatim, lebih kecil, abu-abu, rata kiri, dua baris: "Enter your full name as it appears on your ID, without initials."

### 7.4 Field "Title"
- Field putih dengan border tipis abu-abu muda membulat.
- Label kecil abu-abu mengambang (floating label) di kiri atas dalam field: "Title".
- Nilai verbatim di dalam field, hitam, di bawah label: "Mr".
- Chevron bawah di kanan dalam field (dropdown Title).

### 7.5 Field "First name"
- Field putih dengan border tipis abu-abu muda membulat (gaya sama seperti field Title).
- Label kecil abu-abu mengambang di kiri atas dalam field: "First name".
- Nilai verbatim di dalam field, hitam: "Alex".

### 7.6 Field "Middle name" (kosong)
- Field putih dengan border tipis abu-abu muda membulat (gaya sama).
- Field KOSONG — hanya teks placeholder abu-abu muda "Middle name" yang terlihat, terpusat vertikal di dalam field.

### 7.7 Helper text Middle name
- Tepat di bawah field Middle name.
- Teks verbatim, kecil, abu-abu: "You must enter your middle name if you have one."

### 7.8 Field "Last name"
- Field putih dengan border tipis abu-abu muda membulat (gaya sama).
- Label kecil abu-abu mengambang di kiri atas dalam field: "Last name".
- Nilai verbatim di dalam field, hitam: "galeri".
- Pada tampilan yang diperbesar, nilai "galeri" memiliki garis bawah merah bergelombang tipis di bawahnya — itu terlihat seperti garis bawah spellcheck iOS, BUKAN bagian dari desain aplikasi. Dicatat di sini sebagaimana terlihat di capture; jangan diperlakukan sebagai gaya teks yang dirancang.

### 7.9 Gap kosong
- Jarak kosong putih besar (sekitar setengah tinggi layar) antara field Last name dan kontrol bawah.

### 7.10 Baris checkbox
- Dekat bawah layar, rata kiri.
- Kotak checkbox hitam solid dengan centang putih (tercentang).
- Teks verbatim di sampingnya: "I confirm this name matches my ID."

### 7.11 Tombol "Continue"
- Di paling bawah layar: satu tombol pill lebar penuh.
- Teks verbatim, putih di atas hitam: "Continue".
- Tombol bundar putih melayang milik galeri menutupi bagian tengah bawah tombol di capture, tetapi kata "Continue" tetap terbaca — overlay galeri itu TIDAK direplika.

## 8. KOMPONEN & INTERAKSI

- Dropdown Title ("Mr", dengan chevron) — tampak bisa diketuk; isi pilihan tidak terlihat — BELUM TERAMATI.
- Tiga field nama: First name ("Alex"), Middle name (kosong), Last name ("galeri").
- Helper text di bawah Middle name.
- Checkbox tercentang: "I confirm this name matches my ID."
- Tombol "Continue" (pill hitam).
- Tidak ada home indicator yang jelas terlihat di tepi bawah capture.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Transisi progress indicator (segmen 2 → 3) | Pindah langkah — progress indicator | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Continue" | Ketuk — tombol Continue | BELUM TERAMATI | tidak tercatat |
| 3 | Dropdown Title ("Mr") membuka | Ketuk — field Title | BELUM TERAMATI | tidak tercatat |
| 4 | Perubahan state checkbox konfirmasi nama | Ketuk — checkbox "I confirm this name matches my ID." | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Account setup terbuka pada langkah "Your details" (progress indicator: 2 segmen hitam, 2 segmen abu-abu — langkah 2 dari 4).
2. Pengguna mengisi Title, First name, Middle name (jika ada), dan Last name — nilai demo sudah terisi di capture ("Mr", "Alex", Middle name kosong, "galeri").
3. Pengguna mencentang "I confirm this name matches my ID." (sudah tercentang di capture).
4. Ketuk "Continue": tujuan BELUM TERAMATI (tidak diklik).
5. Ketuk dropdown Title / checkbox: BELUM TERAMATI (tidak diklik).
6. Langkah 1, 3, dan 4 account setup: BELUM TERAMATI (tidak dibuka).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman galeri di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada helper "Your legal name. As it appears on your ID." — tidak ada di laporan inspeksi; helper yang benar adalah "You must enter your middle name if you have one." di bawah field Middle name.
- Tidak ada field nama yang hilang — ada EMPAT field: Title, First name, Middle name, Last name.
- Tidak ada home indicator yang jelas terlihat di tepi bawah capture.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer galeri di dalam replika (itu chrome galeri, bukan layar aplikasi); tombol bundar putih melayang galeri di atas tombol "Continue" juga TIDAK direplika.

## 12. YANG BELUM PASTI

- Isi pilihan dropdown Title selain "Mr": BELUM TERAMATI.
- Tujuan dropdown Title, checkbox, dan tombol "Continue": BELUM TERAMATI.
- Isi langkah 1, 3, dan 4 account setup: BELUM TERAMATI.
- Perilaku validasi Middle name (wajib diisi jika punya): hanya helper text yang terlihat — BELUM TERAMATI.
- Garis bawah merah bergelombang pada "galeri": artefak spellcheck iOS dari capture, BUKAN gaya desain — dicatat sebagai artefak.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

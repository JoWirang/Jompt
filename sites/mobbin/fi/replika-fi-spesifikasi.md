# Spesifikasi Replika 1:1 — Fi (iOS Signup)

- **URL Mobbin:** https://voxelforgedigital.example
- **JENIS:** Layar aplikasi iOS — signup / login, langkah memasukkan email, dengan keyboard iOS terbuka
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: Fi
- URL Mobbin: https://voxelforgedigital.example
- Jenis: layar aplikasi iOS — signup / login, langkah memasukkan email, dengan keyboard iOS terbuka
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "Fi iOS Signup Screen"
- Mobbin tags: Signup, Creating Account, Onboarding.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari alur signup / login: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Area keyboard: abu-abu muda; tombol keyboard putih dengan teks gelap.
- Heading dan teks tombol: hitam dan putih; subtext dan label field abu-abu; nilai field hitam.
- Field email: outline persegi panjang membulat dengan border tipis gelap, latar putih.
- Tombol "Continue": hitam dengan teks putih.
- Suggestion bar keyboard: abu-abu muda.
- Chevron kembali: hitam di dalam lingkaran putih dengan bayangan yang sangat lembut.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Enter your email": bold dan besar.
- Subtext: lebih kecil dan abu-abu.
- Label field "Email": kecil dan abu-abu.
- Nilai field: hitam.
- Teks tombol "Continue": regular, putih di atas hitam.
- Tombol keyboard: huruf kecil hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header satu baris: chevron kembali kiri, judul "Signup/Login" terpusat.
- Heading dan subtext rata kiri, dengan jarak jelas di bawah header.
- Satu field email lebar penuh di bawah subtext.
- Jarak kosong putih besar (sekitar sepertiga tinggi layar) antara field dan tombol.
- Tombol "Continue" pill lebar penuh tepat di atas keyboard.
- Keyboard iOS mengisi bagian bawah layar (kira-kira 40% bawah): suggestion bar di atas, lalu baris-baris tombol huruf, lalu baris bawah.
- Tidak ada home indicator yang terlihat; keyboard menempati tepi bawah capture.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Header — chevron kembali + "Signup/Login"
3. Heading — "Enter your email"
4. Subtext — "Create an account or log in using your email address."
5. Field email — label "Email", nilai "hello@voxelforgedigital.example" + kursor
6. Jarak kosong putih besar
7. Tombol — "Continue"
8. Keyboard iOS — suggestion bar "Passwords", baris huruf, baris bawah ("123", spasi, "@", ".", return), baris ikon (emoji, globe, mikrofon)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Satu baris di bawah status bar.
- Kiri: chevron kembali "<" di dalam tombol lingkaran putih kecil.
- Tengah (satu baris yang sama): judul "Signup/Login" dalam teks hitam bold, terpusat.
- Layar ini melayani signup dan login dari langkah email yang sama, sebagaimana dinyatakan header dan subtext.

### 7.3 Heading dan subtext
- Di bawah header, dengan jarak jelas.
- Heading verbatim, bold hitam besar, rata kiri: "Enter your email".
- Subtext verbatim, abu-abu, rata kiri, dua baris, tepat di bawah heading: "Create an account or log in using your email address."

### 7.4 Field email
- Satu field: outline persegi panjang lebar yang membulat (border tipis gelap).
- Label kecil mengambang "Email" di kiri atas di dalam field, abu-abu.
- Nilai field verbatim, hitam, di bawah label: "hello@voxelforgedigital.example" (dengan kursor teks tipis tepat setelah ".com").
- Field ditampilkan dalam state fokus / aktif dengan keyboard terbuka.

### 7.5 Jarak kosong
- Jarak kosong putih besar (sekitar sepertiga tinggi layar) antara field email dan tombol "Continue".

### 7.6 Tombol Continue
- Satu tombol pill lebar penuh, tepat di atas keyboard.
- Teks verbatim, putih di atas hitam: "Continue".
- Tujuan tombol tidak terlihat — BELUM TERAMATI.

### 7.7 Keyboard iOS
- Mengisi bagian bawah layar (kira-kira 40% bawah): latar abu-abu muda, tombol huruf putih dengan huruf kecil hitam.
- Suggestion bar di atas keyboard, abu-abu muda, dengan teks "Passwords" terpusat (dengan ikon kunci kecil di kirinya).
- Baris tombol huruf: "q w e r t y u i o p" / "a s d f g h j k l" / tombol shift, "z x c v b n m", tombol hapus.
- Baris bawah keyboard: "123", spasi, "@", ".", tombol return (panah bengkok).
- Baris paling bawah area keyboard: ikon wajah tersenyum emoji (kiri), ikon globe / ganti keyboard (tengah), ikon mikrofon (kanan).
- Tombol-tombol ini adalah tombol keyboard sistem, bukan kontrol aplikasi.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Field email — ditampilkan dalam state fokus / aktif dengan keyboard terbuka dan kursor setelah alamat.
- Tombol "Continue" (pill hitam) — tujuan tidak terlihat — BELUM TERAMATI.
- Keyboard iOS, termasuk suggestion bar autofill "Passwords", tombol "@" dan ".", "123" (angka/simbol), shift, hapus, return, emoji, ganti keyboard, dan mikrofon — tombol keyboard sistem, bukan kontrol aplikasi; perilaku mengetik di luar yang terlihat BELUM TERAMATI.
- Tidak ada interaksi yang diuji saat observasi (tidak ada field yang diisi, tidak ada tombol aplikasi yang diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Keyboard iOS meluncur naik saat field email fokus | Fokus — field email | BELUM TERAMATI | tidak tercatat |
| 2 | Kursor teks berkedip di field email | Fokus — field email | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "Continue" | Ketuk — tombol Continue | BELUM TERAMATI | tidak tercatat |
| 4 | Transisi ketuk chevron kembali | Ketuk — chevron kembali | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Layar signup / login terbuka pada langkah email, keyboard sudah terbuka, kursor setelah "hello@voxelforgedigital.example".
2. Ketuk "Continue": tujuan BELUM TERAMATI (tidak diklik).
3. Ketuk chevron kembali: tujuan BELUM TERAMATI (tidak diklik).
4. Mengetik di keyboard / memakai suggestion "Passwords": BELUM TERAMATI (tidak diuji).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada home indicator yang terlihat di tepi bawah capture (keyboard menempati tepi bawah).
- Tidak ada field lain selain field email.
- Tidak ada teks lain di layar aplikasi selain yang tercantum di §7.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan tombol "Continue" dan chevron kembali: BELUM TERAMATI.
- Perilaku mengetik, suggestion "Passwords", dan langkah setelah email: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

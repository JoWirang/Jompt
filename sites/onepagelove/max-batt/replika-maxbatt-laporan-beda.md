# Laporan Beda — Oakhaven Studio Two (replika vs situs asli)

- **URL asli:** https://oakhavenstudiotwo.example
- **Tanggal observasi:** Kamis 26 Nov 2026
- **Build:** `index.html` (satu file self-contained, tanpa aset eksternal, tanpa gambar)

## 1. Lima panel hero adalah blok warna, bukan gambar

- Lima panel tegak berwarna (hijau, pink, kuning, abu-abu, biru pucat) dirender sebagai blok warna polos. Di situs asli panel-panel itu berisi gambar/konten visual; warna dideskripsikan dengan kata-kata saja (tanpa kode hex), sesuai aturan keras.

## 2. Animasi load: durasi adalah pilihan implementasi

- Animasi fade/slide-in saat load (viewport pink pucat kosong dulu, lalu heading "Oakhaven Studio Two" + 5 panel muncul) Terverifikasi di situs asli, tetapi durasinya TIDAK tercatat. Di build animasi itu diimplementasikan dengan durasi 0,8 detik — angka ini BUKAN data observasi, hanya pilihan implementasi.

## 3. Animasi scroll: strip tipis adalah pilihan implementasi

- Saat scroll, kelima panel merata menjadi strip berwarna tipis di atas viewport — Terverifikasi di situs asli. Di build, saat scroll melewati 120 px, panel berubah menjadi strip tipis fixed di atas viewport (tinggi 10 px). Ambang scroll 120 px dan tinggi strip 10 px adalah pilihan implementasi, BUKAN data observasi.

## 4. Kutipan Recommended By: 7 kartu dipertahankan, duplikat tidak dideduplikasi

- Ketujuh kartu kutipan dirender berurutan, semuanya dari "CHRIS WILLIAMS, HEAD OF DESIGN AT RAINBIRD" — tiga teks berbeda ("brilliant" 3×, "great" 2×, "exceptional" 2×). Duplikat dipertahankan apa adanya, sesuai laporan.
- Catatan ambiguitas: ringkasan laporan menyebut "brilliant" muncul 4×, tetapi daftar enumerasi di laporan yang sama memuat "brilliant" 3×. Build mengikuti daftar enumerasi 7 kartu; ambiguitas dicatat di spek §12, tidak direkonsiliasi.

## 5. Kesalahan halaman dipertahankan, tidak diperbaiki

- Heading VA diikuti kepanjangan "U.S. AGENCY FOR INTERNATIONAL DEVELOPMENT" (sama seperti USAID) — kesalahan di halaman asli. Di build kepanjangan itu dicatat sebagai catatan di bawah kartu VA, tidak diperbaiki.
- Kepanjangan NRC "NUCLEAR REGULATORY COMMITTEE" (bukan Commission) dicatat apa adanya di bawah kartu NRC.
- Typo "Dowloaded" [sic] di seksi About dipertahankan persis.

## 6. Ambiguitas typo yang tidak direkonsiliasi

- "accross": laporan mencatat typo "accross", tetapi paragraf About yang dikutip lengkap di laporan yang sama menulis "across". Build memakai bentuk yang dikutip lengkap ("across"); ambiguitas dicatat di spek §12.
- "lead to": laporan mencatat "lead to", tetapi langkah 03 yang dikutip lengkap berbunyi "to get to the strongest solution". Build memakai bentuk yang dikutip lengkap; ambiguitas dicatat di spek §12.
- "Technolog": lokasi persis typo ini tidak tercatat di laporan — tidak dirender di build di luar teks yang dikutip lengkap.

## 7. Halaman Privacy Policy: hanya yang tercatat verbatim yang dirender

- Body paragraf-paragraf Privacy Policy selain yang tercatat di spek §7.11 TIDAK tercatat di laporan — di build paragraf-paragraf itu diganti catatan "[Body paragraph not recorded verbatim in the observation report — not reproduced.]", tidak dikarang.
- Heading terakhir ditulis "Embedded content from other" [terpotong di viewport], sesuai tampilan asli; judul lengkapnya ("Embedded content from other websites") tercatat di catatan di bawahnya.
- "Suggested text:" sebelum paragraf dipertahankan persis (template default WordPress).

## 8. Form kontak data-dead, tidak diisi

- Field NAME / EMAIL / MESSAGE + tombol SUBMIT dirender tetapi tidak berfungsi (data-dead); form tidak diisi saat observasi dan tidak ada alur pengiriman yang teramati.

## 9. Tombol lain dibuat data-dead

- "OPEN" (HEIR), "DOWNLOAD" (CV), "CONTACT ↓", "BACK TO TOP ↑": efek kliknya BELUM TERAMATI, jadi di build tidak melakukan apa-apa. Satu-satunya navigasi yang berfungsi adalah "PRIVACY POLICY" di footer (pindah ke view Privacy Policy + judul tab berubah mengikuti judul tab asli).

## 10. Warna dan font dideskripsikan dengan kata-kata

- Tidak ada kode hex warna dan tidak ada nama font di build maupun di spek — sesuai aturan keras. Latar memakai warna generik (mistyrose/pink pucat), heading memakai serif generik, body sans-serif generik.

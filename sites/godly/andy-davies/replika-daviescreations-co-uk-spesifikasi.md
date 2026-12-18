# Spesifikasi Replika 1:1 — Sora Takahashi Co — https://soratakahashico.example

Gabungan No. 370 (DPS-500 #170, DPS batch 34, Godly). Diobservasi live 27 Nov 2026, browser cloud, viewport desktop 1919×998. Homepage dimuat 2× (load awal + reload), di-scroll ke bawah tiga layar, hover 2× pada elemen kunci, satu halaman kedua dibuka (Friends). Tidak ada form yang diisi, tidak ada login, tidak ada banner cookie yang diterima/ditutup.

## 1. Identitas

- Nama situs: Sora Takahashi Co (Sora Takahashi Co Creations).
- URL: https://soratakahashico.example
- Jenis: portofolio.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner cookie yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar biru tua pekat, teks putih seluruhnya, tidak ada warna lain dan tidak ada gambar.
- Hurufnya sans-serif polos, ringan, kecil, rata kiri, dengan jarak baris yang lega; teks kecil relatif terhadap layar dan hanya menempati sudut kiri atas.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tanpa header, tanpa menu, tanpa footer.
- Kanan atas: satu tautan "Friends".
- Kiri atas: tiga paragraf pendek teks putih, dengan tautan "Email" dan "LinkedIn" di bawahnya.

## 4. Hero

- Tidak ada hero terpisah; seluruh homepage adalah tiga paragraf + tautan.

## 5. Isi homepage

- Satu layar tanpa scrolling, tanpa header, tanpa gambar, dan tanpa footer. Layar penuh biru tua pekat.
- Seluruh teks homepage, verbatim:
  - "Hi, I'm Sora Takahashi Co, a designer and art director based in Manchester. I like working with brands, studios and agencies on projects involving identity, digital and print."
  - "I've had the pleasure of working with a wide range of clients, including Niko, Meridian Motors, Squareplot, Montclair, Bang & Orsen, Burnberry, Beatline, New Ballast and LVMX."
  - "I'm currently a Senior Designer at Studio D9 in Amsterdam."
  - "Email"
  - "LinkedIn"
  - "Friends"
- Tidak ada harga, tidak ada heading, tidak ada teks lain.

## 6. Footer

- Tidak ada footer.

## 7. Halaman kedua — Friends (https://soratakahashico.example)

- Judul halaman: "Sora Takahashi Co — Friends". Latar biru tua yang sama, teks putih, tanpa gambar.
- Teks (verbatim) — dua kolom nama (30 nama total), plus "Index" di kanan atas:
  - Kolom kiri: "Jepser Lindqvist" (dieja "Jepser" di halaman, seperti yang ditampilkan), "Joost Halver", "Victoire Dumas", "Raffaele Ferri", "Nolan Rigby", "Jon Wade", "Rafael Ferro", "Luis Bravo", "Marcus Browne", "Thomas Aubert", "Johannes Heller", "Michael Speer", "Miquel Pomar", "Flavien Guerin", "Ken Pardo".
  - Kolom kanan: "Om Nair", "Jordan Wills", "Baptiste Brun", "James Choi", "Jantana Henry", "Hanna Xue", "Margherita Gallo", "Martina Salvi", "Tiffanie Marchal", "Alicia Goodwin", "Jakub Zelenka", "James Warden", "Isabel Morales", "Andrea Matos", "Steve McGraw".
- "Index" (tautan kembali ke homepage).
- Animasi di halaman ini: tidak ada yang teramati — daftar statis saat dimuat; tidak ada gerakan, durasi tidak tercatat.

## 8. Animasi

Tidak ada sama sekali yang teramati.

- (a) Hover "Email" dan "Friends" dua kali masing-masing: tidak ada gerakan yang tertangkap; "Friends" tampak sedikit lebih pucat saat di-hover di satu screenshot — hanya perubahan warna/state instan, durasi tidak tercatat, tidak dihitung sebagai animasi. Status: BELUM.
- (b) Muat, muat ulang, dan scroll: halaman muncul seketika dan tetap sepenuhnya statis; tidak ada fade, slide, rotasi, atau loop. Status: BELUM.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hover "Friends" tampak sedikit lebih pucat (perubahan opacity/state instan) | Hover, tautan "Friends" kanan atas | BELUM TERAMATI (perubahan warna/state instan, bukan animasi) | tidak tercatat |
| 2 | Load / reload / scroll: halaman muncul seketika dan tetap sepenuhnya statis | Load dan scroll, homepage | BELUM TERAMATI (tidak ada fade, slide, rotasi, atau loop) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 2 animasi.

## 9. Alur

- Klik "Friends" — halaman Friends; klik "Index" di halaman Friends — kembali ke homepage.
- "Email" adalah tautan mailto, tetapi alamat tujuannya tidak tercatat di laporan — di build tidak berfungsi (data-dead, alamat tidak dikarang); "LinkedIn" juga tidak diklik saat observasi — di build tidak berfungsi (data-dead, tujuannya tidak tercatat di laporan).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- CSS situs NOL transition/animation/keyframes — situs jujur statis; build sepenuhnya statis, tanpa gerakan apa pun.
- Hover "Friends" di build hanya mengubah opacity menjadi 0.65 secara instan (tanpa transisi), sesuai nilai CSS terukur; itu perubahan state, bukan animasi — §8A tetap BELUM.
- "LinkedIn" tidak diklik saat observasi — di build tidak berfungsi (data-dead).
- Alamat tujuan tautan mailto "Email" tidak tercatat di laporan — tidak dikarang; di build tautan tidak berfungsi (data-dead).
- Font situs ('F') tidak bisa dipakai di file mandiri — build memakai sans-serif generik.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada banner cookie yang teramati di situs ini pada tampilan mana pun.
- Tidak ada `<h1>` di HTML mentah.
- Satu breakpoint mobile `max-width: 768px` (lihat section INSPEKSI TERMINAL pada prompt.md) — tampilan lain not verified.

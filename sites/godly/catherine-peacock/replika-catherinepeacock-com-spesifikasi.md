# Spesifikasi Replika 1:1 — Atelier Nord East — https://ateliernordeast.example

Gabungan No. 1052 (DPS batch 171, Godly; 200-Tambahan-2 #52). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x, scroll penuh homepage sampai footer, hover 2x, halaman kedua LUCASA, reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada teks cookie yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Atelier Nord East
- URL: https://ateliernordeast.example
- Jenis: situs portofolio desainer independen Australia.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada teks cookie terlihat.

## 2. Struktur

- Header: "CP" + "+".
- Hero: headline besar "Atelier Nord East is an independent Australian designer driven by ideas." + gambar lima kubus huruf mengambang (huruf besar terlihat: "S", "U", "C").
- Daftar proyek, masing-masing judul + nama/label + gambar: "Geometric Luxury." / "LUCASA" / "Branding, Strategy"; "More Than a Meal."; "Surprising Conversations."; "The Big Picture."; "Short Run is Still a Run."; "PILGRIM" / "THE STORY OF A PILGRIM"; "Making a Home for the Weekend"; "THE POWER OF SINGLE?"; "The Ultimate Pasta Salad." / "THE POWER OF PASTA" / "Recipe Videos"; "Love is Love." / "The Power of Love."; "Rise and Shine" / "THE STORY OF A SUNRISE".
- Section "FOLLOW": "Instagram" / "LinkedIn" / "Behance".
- Section "EXPLORE": "Work" / "About" / "Contact".
- Footer: "Atelier Nord East" / "Atelier Nord East@" / "Atelier Nord East.com.au" / "© 2025 Atelier Nord East" / "A proud member of the AGDA" (terpotong di tepi bawah screenshot).
- Halaman kedua LUCASA (view terpisah, lihat §9).
- Urutan halaman: header — headline — gambar hero — daftar proyek — FOLLOW — EXPLORE — footer.

## 3. Warna

- Latar beige hangat / krem pucat; teks hitam.
- Headline hitam sangat besar berbobot ringan.
- Label kategori kecil hijau gelap dan abu-abu.
- Foto proyek berwarna muted.
- Saat hover, gambar proyek diganti blok datar hijau gelap, mustard, atau merah gelap dengan panah besar warna krem/putih mengarah ke kanan atas.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final (bukan di spec ini).

## 4. Tipografi

- Headline sangat besar, sans-serif ringan.
- Judul proyek ukuran sedang; label kategori kecil.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final.

## 5. Layout

- Satu kolom lebar; header di atas; hero headline + gambar; proyek-proyek bertumpuk vertikal; footer di bawah.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "CP" di kiri, "+" di kanan.
- Headline hero: "Atelier Nord East is an independent Australian designer driven by ideas."
- Gambar hero: lima kubus huruf mengambang; huruf besar terlihat "S", "U", "C".
- Proyek:
  - "Geometric Luxury." / "LUCASA" / "Branding, Strategy"
  - "More Than a Meal."
  - "Surprising Conversations."
  - "The Big Picture."
  - "Short Run is Still a Run."
  - "PILGRIM" / "THE STORY OF A PILGRIM"
  - "Making a Home for the Weekend"
  - "THE POWER OF SINGLE?" (poster di dalam gambar menampilkan "single?" yang terpotong di tepinya)
  - "The Ultimate Pasta Salad." / "THE POWER OF PASTA" / "Recipe Videos"
  - "Love is Love." / "The Power of Love."
  - "Rise and Shine" / "THE STORY OF A SUNRISE"
- Section "FOLLOW": "Instagram" / "LinkedIn" / "Behance".
- Section "EXPLORE": "Work" / "About" / "Contact".
- Footer: "Atelier Nord East" / "Atelier Nord East@" / "Atelier Nord East.com.au" / "© 2025 Atelier Nord East" / "A proud member of the AGDA".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot, dalam urutan screenshot:

- "CP" / "+" / "Atelier Nord East is an independent Australian designer driven by ideas." / (gambar hero lima kubus huruf mengambang; huruf besar terlihat "S", "U", "C") / "Geometric Luxury." / "LUCASA" / "Branding, Strategy" / "More Than a Meal." / "Surprising Conversations." / "The Big Picture." / "Short Run is Still a Run." / "PILGRIM" / "THE STORY OF A PILGRIM" / "Making a Home for the Weekend" / "THE POWER OF SINGLE?" (poster di dalam gambar menampilkan "single?" yang terpotong di tepinya) / "The Ultimate Pasta Salad." / "THE POWER OF PASTA" / "Recipe Videos" / "Love is Love." / "The Power of Love." / "Rise and Shine" / "THE STORY OF A SUNRISE" / "FOLLOW" / "Instagram" / "LinkedIn" / "Behance" / "EXPLORE" / "Work" / "About" / "Contact" / "Atelier Nord East" / "Atelier Nord East@" / "Atelier Nord East.com.au" / "© 2025 Atelier Nord East" / "A proud member of the AGDA" (terpotong di tepi bawah screenshot).

## 8. Animasi

- Hover gambar kubus hero: gambar diganti blok hijau gelap dengan panah besar krem mengarah ke kanan (BELUM — dua state statis, tanpa frame mid-transition yang tertangkap; didemote parent dari klaim agen Terverifikasi).
- Hover / scroll di atas tile proyek: gambar meredup atau diganti blok warna solid dengan panah putih besar (BELUM — dua state statis; pemicu tidak terisolasi hover vs posisi scroll; didemote parent dari klaim agen Terverifikasi).
- Load halaman: staged reveal headline dan gambar hero — halaman beige kosong, lalu headline, lalu gambar hero masuk dari bawah dengan atas terpotong (Terverifikasi — load kedua menunjukkan halaman beige kosong di satu screenshot lalu headline dengan gambar hero yang baru sebagian masuk di berikutnya; reload akhir mengulang pola staged yang sama).
- Load halaman: kubus hero bergerak/berputar (BELUM — susunan kubus berbeda terlihat di view berikutnya, tapi tidak ada gerakan yang tertangkap antara dua screenshot dalam satu load).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Gambar kubus hero | Gambar diganti blok hijau gelap dengan panah besar krem mengarah ke kanan | BELUM | tidak tercatat | Dua state statis (kubus vs blok panah); tidak ada frame mid-transition yang tertangkap dalam satu load — didemote parent dari klaim agen Terverifikasi |
| 2 | Hover / scroll di atas tile proyek | Tile proyek (mis. LUCASA, PILGRIM) | Gambar meredup atau diganti blok warna solid dengan panah putih besar | BELUM | tidak tercatat | Dua state statis; pemicu tidak terisolasi hover vs posisi scroll — didemote parent dari klaim agen Terverifikasi |
| 3 | Load halaman | Headline dan gambar hero | Staged reveal: halaman beige kosong, lalu headline, lalu gambar hero masuk dari bawah dengan atas terpotong | Terverifikasi | tidak tercatat | Durasi tidak terukur (stand-in di §11) |
| 4 | Load halaman | Gambar kubus hero | Kubus bergerak/berputar | BELUM | tidak tercatat | Susunan kubus berbeda terlihat di view berikutnya, tapi tidak ada gerakan yang tertangkap antara dua screenshot dalam satu load |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- LUCASA — https://ateliernordeast.example (internal).
- Teks yang terlihat di sana hanya "CP", "+" dan huruf "S", "L", "U", "C", "A" pada kubus di gambar fullscreen; semua teks lain di bawah fold dan tidak terlihat di screenshot.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama, dengan konten yang teramati saja (dibuka lewat judul "Geometric Luxury." / tile LUCASA; kembali ke homepage lewat "CP").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Staged reveal hero (§8A r3, Terverifikasi): durasi TIDAK terukur di terminal (tidak terpetakan — lihat INSPEKSI TERMINAL di prompt final); build memakai STAND-IN 0,8 detik (fade + naik dari bawah) untuk headline lalu gambar hero. §8A r3 tetap "tidak tercatat". Jarak naik di build adalah pilihan build, bukan nilai terukur.
- Hover swap (§8A r1–r2, BELUM): dua state statis tanpa frame mid-transition; build memakai pergantian instan (tanpa transisi berdurasi) antara gambar dan blok warna + panah. Warna blok: LUCASA hijau gelap, PILGRIM mustard (teramati); tile lain memakai rotasi hijau gelap / mustard / merah gelap sesuai pola situs — pemetaan warna per tile di luar LUCASA dan PILGRIM tidak dipatok observasi.
- Hover overlay sempat menutupi link: klik heading "Geometric Luxury." pertama ditolak karena overlay hover menutupi link; berhasil setelah kursor digeser — dicatat sebagai anomali; build tidak mereplika penolakan klik (judul tetap bisa diklik).
- View sempat lompat ke atas 2× saat interaksi hover/scroll — anomali observasi; tidak dibangun.
- Halaman kedua LUCASA: hanya "CP", "+" dan huruf kubus S/L/U/C/A yang terlihat; sisa teks di bawah fold, tidak dikutip dan tidak dibangun.
- "THE POWER OF SINGLE?" — poster di dalam gambar menampilkan "single?" yang terpotong di tepinya; dibangun apa adanya.
- "A proud member of the AGDA" terpotong di tepi bawah screenshot; dibangun lengkap seperti dikutip laporan.
- Tidak ada teks cookie di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Gerakan/rotasi kubus hero (§8A r4) — tidak teramati; tidak dibangun.
- Durasi reveal hero — tidak terukur; stand-in 0,8 detik di §11, §8A tetap "tidak tercatat".
- Teks halaman LUCASA di bawah fold — tidak terlihat; tidak dibangun.
- Banner/panel cookie — tidak ada di situs ini; tidak dibangun.

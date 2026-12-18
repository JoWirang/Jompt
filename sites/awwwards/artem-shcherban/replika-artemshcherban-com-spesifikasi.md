# Spesifikasi Replika 1:1 — Loom Works — https://loomworks.example

Gabungan No. 720 (DPS batch 104, Awwwards; Awwwards 300-Tambahan #20). Diobservasi live 29 Nov 2026, browser desktop, homepage dimuat 2× (load pertama dan reload), scroll satu layar, hover 2×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Notice cookie/consent di bawah tengah tidak diklik.

## 1. Identitas

- Nama situs: Loom Works
- URL: https://loomworks.example
- Jenis: portofolio pribadi (situs intro garis menggambar).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; ada notice cookie/consent kecil di bawah tengah (lihat §12).

## 2. Struktur

- Hampir seluruhnya putih polos, satu garis hitam tipis menggambar melintasi tengah halaman, empat kata hitam kecil di sekitar garis.
- Tidak ada header, menu, grid portofolio, atau footer yang terlihat di screenshot.
- Tidak ada halaman kedua yang terlihat (lihat §9).
- Urutan halaman: garis menggambar + 4 kata — notice cookie/consent di bawah tengah (tidak dibangun, lihat §12).

## 3. Warna

- Latar putih polos, garis hitam tipis, kata-kata hitam kecil.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Empat kata kecil hitam, sans-serif.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Halaman penuh putih; garis menggambar melintasi tengah halaman.
- "ideas" di kiri bawah, "concept" di kanan atas, "design" di kanan bawah-tengah, "result" di kiri bawah-tengah.
- Notice cookie/consent kecil di bawah tengah (tidak dibangun).

## 6. Komponen

- Garis hitam tipis yang menggambar melintasi halaman.
- Empat kata: "ideas" / "concept" / "design" / "result".
- Notice cookie/consent di bawah tengah (lihat §12 — teksnya dicatat di sini, tidak dibangun sebagai elemen interaktif).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "ideas" / "concept" / "design" / "result"
- Notice cookie/consent (hanya §12, tidak dibangun): "The site features fun sound effects and animations to enhance your experience." / "By clicking Accept, you agree to our Privacy Policy and the use of cookies." / "ACCEPT >"

## 8. Animasi

- Load / waktu: garis hitam tipis menggambar dan memanjang melintasi halaman; tertangkap dalam bentuk dan panjang berbeda di screenshot berurutan — busur besar, lalu loop turun ke "result".
- Hover "ideas" dan "concept" 2×: tidak ada perubahan terlihat pada kedua kata; kursor di atas "concept" dan kata tidak berubah.
- Notice cookie/consent: tampil statis di bawah tengah; tidak ada gerak tertangkap.
- Scroll satu layar ke bawah: halaman tidak bergerak dan tidak menampilkan konten lebih lanjut; garis terus menggambar.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load / waktu | Garis hitam tipis yang menghubungkan "ideas", "concept", "design", dan "result" | Garis menggambar / memanjang melintasi halaman; tertangkap dalam bentuk dan panjang berbeda: busur besar, lalu loop turun ke "result" | Terverifikasi | 2 detik | NILAI TERUKUR dari inspeksi terminal (GSAP drawSVG, line1 + line2 masing-masing 2 detik, paralel) |
| 2 | Hover | Kata "ideas" dan "concept" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Hover kata, tanpa perubahan tertangkap |
| 3 | Page load | Notice cookie/consent di bawah tengah | Tampil statis; tidak ada gerak tertangkap | BELUM | tidak tercatat | Notice tidak diklik, tidak dibangun |

Terverifikasi: 1 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dikunjungi. Tidak ada tautan halaman kedua yang menonjol (misalnya About/Work/Projects) yang terlihat di screenshot; satu-satunya kontrol yang terlihat adalah "ACCEPT >", yang tidak diklik.
- Tautan menu yang ada di page data tidak terlihat di screenshot, jadi tidak dikutip dan tidak dipakai.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- TIDAK ADA stand-in durasi pada situs ini. §8A r1 terisi nilai TERUKUR dari terminal: garis menggambar 2 detik (GSAP drawSVG, line1 + line2 masing-masing 2 detik, paralel, ease power2.inOut). Stand-in lama "5 detik" dari catatan parent TIDAK dipakai — digantikan nilai terukur 2 detik.
- Efek suara TIDAK dibangun (aturan tanpa audio) — situs menyebut sound effects, tapi build tanpa elemen audio apa pun; lihat §12.
- Notice cookie/consent TIDAK dibangun sebagai elemen interaktif (tidak diklik); teksnya hanya dicatat di §12.
- Load 1 menampilkan halaman putih kosong hanya dengan notice; load 2 (reload) menampilkan garis dengan "concept" dan "ideas", lalu screenshot berikutnya garis makin memanjang dengan "design" dan "result" terlihat. Perbedaan antar load adalah progres gambar garis, seperti dicatat di §8A.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Notice cookie/consent di bawah tengah (tidak diklik, tidak dibangun sebagai elemen interaktif; teksnya dicatat di sini): "The site features fun sound effects and animations to enhance your experience." / "By clicking Accept, you agree to our Privacy Policy and the use of cookies." / "ACCEPT >".
- Efek suara: situs menyebut "fun sound effects" — TIDAK dibangun; tidak ada elemen audio di build.
- Tautan menu yang hanya ada di page data (tidak terlihat di screenshot) — tidak dikutip, tidak dipakai, tidak dibangun.
- Tidak ada halaman kedua yang terlihat; tidak ada pop-up lain yang terlihat.

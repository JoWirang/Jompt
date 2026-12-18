# Spesifikasi Replika 1:1 — klaraholm.example — https://klaraholm.example

Gabungan No. 707 (DPS batch 102, Awwwards; DPS #7 dari 300-Tambahan). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll (halaman tidak bergerak saat End), hover 2×, halaman kedua /about. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login yang diklik. Tidak ada banner cookie.

## 1. Identitas

- Nama situs: klaraholm.example
- URL: https://klaraholm.example
- Jenis: portofolio brand designer (Klara Holm Lind, Northport).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner cookie terlihat.

## 2. Struktur

- Preloader hitam dengan teks putih: "(100)" "Klara Holm Lind" "Brand Designer" "Portfolio" "©2026".
- Homepage settled: satu slide full-screen foto kain merah gelap dan hitam dengan teks putih di atasnya.
- Header: "Featured (06)" "Index (06)" "About" "hello@klaraholm.example" "+(45) 0000 0000".
- Footer: "Brand Designer" "● 03:53 (CET)" "[←] Prev" "Next [→]" "Asterion" "(01)" "©2026" "Linkedin" "Instagram".
- Nama proyek sangat besar di kiri bawah: "Asterion" "(01)".
- Halaman tidak bergerak saat End — tidak ada konten bawah yang terlihat; homepage = satu slide full-screen "Asterion" (01) dari "Featured (06)".
- Halaman kedua /about (internal, dibangun sebagai view kedua).
- Urutan halaman: preloader — slide full-screen "Asterion" (01) dengan header dan footer di atasnya.

## 3. Warna

- Preloader hitam dengan teks putih; slide full-screen foto kain merah gelap dan hitam dengan teks putih di atasnya.
- described, no hex published — tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama proyek "Asterion" sangat besar putih di kiri bawah; teks header dan footer putih kecil.
- described, no font published — tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Full-screen tunggal: satu foto kain memenuhi seluruh layar, header di atas, footer di bawah, nama proyek sangat besar di kiri bawah.
- Tidak ada scroll ke konten bawah — halaman tidak bergerak saat End.
- Halaman About: teks "Hello, I'm Klara" dengan jam live, lalu "[↓] Scroll" dan paragraf-paragraf tentang latar belakang.

## 6. Komponen

- Preloader: "(100)" "Klara Holm Lind" "Brand Designer" "Portfolio" "©2026".
- Header: "Featured (06)" "Index (06)" "About" "hello@klaraholm.example" "+(45) 0000 0000".
- Footer: "Brand Designer" "● 03:53 (CET)" "[←] Prev" "Next [→]" "Asterion" "(01)" "©2026" "Linkedin" "Instagram".
- Slide: "Asterion" "(01)" — foto kain merah gelap dan hitam (video: lipatan kain bergerak, tangan/lengan masuk frame).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Preloader: "(100)" / "Klara Holm Lind" / "Brand Designer" / "Portfolio" / "©2026"
- Homepage: "Featured (06)" / "Index (06)" / "About" / "hello@klaraholm.example" / "+(45) 0000 0000" / "Brand Designer" / "● 03:53 (CET)" / "[←] Prev" / "Next [→]" / "Asterion" / "(01)" / "©2026" / "Linkedin" / "Instagram"
- About: "Hello, I'm Klara" / "03:55 (CET)" / "[↓] Scroll" / "Take a deep dive into my life of layers & Shapes" / "A digital-first brand designer specializing in strategic visual communication and story-driven brand identities." / "About" / "Hello, I'm Klara a Northport-based, award-winning brand designer creating story-driven, digital-first identities." / "My background is rooted in web development and digital design, and that combination still shapes how I think today. It gives me a practical understanding of how a brand needs to live, move, and perform in a constantly evolving digital world." / "A brand can be strategic, expressive, quiet, loud, emotional or simply helpful, depending entirely on the moment and the audience." / "That's why I'm drawn to identities built around a strong core, supported by a flexible brand universe that can shift, adapt, and feel as personal as the people they speak to." / [terpotong — further text below this was cut off]

## 8. Animasi

- Video kain "Asterion": lipatan kain bergerak dan tangan/lengan masuk frame di antara screenshot.
- Jam live "● 03:53 (CET)": menit berubah, tertangkap 03:53, 03:54 dan 03:55.
- Preloader "(100)": indikator loading hitam saat load.
- Hover "About" 2×: tidak ada perubahan yang terlihat.
- Hover "Next [→]" 2×: tidak ada perubahan yang terlihat.
- Kedua load dimulai dengan preloader hitam "(100)" yang sama, lalu settled ke slide "Asterion" "(01)" yang sama; hanya menit jam yang berubah, jadi tidak ada reload ketiga.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | On load / autoplay | Video kain full-screen "Asterion" | Lipatan kain bergerak, tangan/lengan masuk frame | Terverifikasi | tidak tercatat | Kandidat terminal (crossfade antar-slide .6s) DITOLAK sebagai fill — itu fade antar-slide, bukan gerak frame video; tidak ada pergantian slide yang tertangkap |
| 2 | Berjalannya waktu | Jam live "● 03:53 (CET)" | Waktu berubah, tertangkap 03:53 → 03:54 → 03:55 | Terverifikasi | 60 detik (1 menit) — update tiap 60 detik | FILL terminal TERPETAKAN: `setInterval` 6e4 ms, sinkron ke batas menit, zona Europe/Northport |
| 3 | On load | Preloader "(100)" | Indikator loading | BELUM | tidak tercatat | Loading, bukan gerak yang terverifikasi dalam dua keadaan |
| 4 | Hover "About" dan "Next [→]" 2× | Link "About" dan tombol "Next [→]" | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |

Terverifikasi: 2 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- /about — https://klaraholm.example (dibuka dari nav "About").
- Copy yang terlihat: "Hello, I'm Klara" "03:55 (CET)" "[↓] Scroll" "Take a deep dive into my life of layers & Shapes" "A digital-first brand designer specializing in strategic visual communication and story-driven brand identities." "About" "Hello, I'm Klara a Northport-based, award-winning brand designer creating story-driven, digital-first identities." "My background is rooted in web development and digital design, and that combination still shapes how I think today. It gives me a practical understanding of how a brand needs to live, move, and perform in a constantly evolving digital world." "A brand can be strategic, expressive, quiet, loud, emotional or simply helpful, depending entirely on the moment and the audience." "That's why I'm drawn to identities built around a strong core, supported by a flexible brand universe that can shift, adapt, and feel as personal as the people they speak to." [terpotong — further text below this was cut off].
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "About" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video kain "Asterion" (§8A baris 1, Terverifikasi): video asli tidak bisa di-embed; build sebagai placeholder video full-screen dengan frame deskriptif yang berganti (lipatan kain bergerak, tangan/lengan masuk frame) + §11. Siklus 12 detik adalah STAND-IN (preseden 610), BUKAN nilai terukur — §8A tetap "tidak tercatat".
- Jam live (§8A baris 2, Terverifikasi, durasi terisi dari terminal): build jam JS asli zona CET (Europe/Northport), tampil "● HH:MM (CET)", update tiap 60 detik diselaraskan ke batas menit + §11. Interval 60 detik adalah FILL dari terminal (`setInterval` 6e4 ms), BUKAN stand-in.
- Preloader "(100)" (§8A baris 3, BELUM): tampil hitam saat load lalu hilang — build menampilkan preloader hitam dengan copy teramati, lalu settled ke slide; bukan animasi gerak terverifikasi.
- Hover "About" dan "Next [→]" (§8A baris 4, BELUM): tanpa perubahan terlihat — build tanpa efek hover pada keduanya.
- Prev/Next TIDAK diklik saat observasi — hanya slide 01 "Asterion" yang teramati dari "Featured (06)"; slide 02–06 TIDAK dibangun + §11. Tombol "[←] Prev" dan "Next [→]" di build tetap tampil apa adanya tetapi tidak mengganti slide.
- Tidak ada banner cookie di situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Slide 02–06 dari "Featured (06)" — tidak teramati (Prev/Next tidak diklik) — tidak dibangun.
- Teks lanjutan halaman About di bawah "[terpotong — further text below this was cut off]" — tidak terbaca — tidak dikutip, tidak dibangun.
- Video kain asli — diganti label placeholder "Video placeholder — …" sesuai konvensi.
- Tidak ada banner cookie/privacy di situs ini.

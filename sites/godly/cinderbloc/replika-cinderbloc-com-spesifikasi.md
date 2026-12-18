# Spesifikasi Replika 1:1 — Klara Holm Nine — https://klaraholmnine.example

Gabungan No. 791 (DPS batch 119, Godly). Diobservasi live 29 Nov 2026 ~10:50–11:09 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua About, reload 1×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada banner cookie yang diklik. Status: PARTIAL (§8A 2/6).

## 1. Identitas

- Nama situs: Klara Holm Nine
- URL: https://klaraholmnine.example
- Jenis: situs agency branding + desain (portofolio proyek).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie notice yang terlihat.

## 2. Struktur

- Halaman pembuka putih dengan garis persegi konsentris tipis, tanpa teks, lalu halaman abu-abu pucat.
- Daftar vertikal proyek, satu proyek per baris, dengan foto preview di tengah-kanan saat item di-hover/di-scroll.
- Halaman kedua About (internal, dibangun sebagai view kedua).
- Urutan halaman: intro statis — daftar proyek — footer (tidak ada footer terpisah yang terlihat di homepage; footer ada di halaman About).

## 3. Warna

- Halaman pembuka: putih dengan garis persegi abu-abu tipis.
- Halaman utama: abu-abu pucat, teks daftar abu-abu pucat tipis.
- Item yang di-hover/dipilih: putih dengan garis putih tipis di atas dan di bawah.
- Foto preview: berwarna (foto proyek asli).
- Halaman About: putih dengan teks hitam tipis.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Daftar proyek: huruf kapital besar, tipis, sans-serif, abu-abu pucat.
- "CINDER BLOC—" kanan atas: putih.
- "ABOUT — CONTACT": huruf kapital kecil hitam.
- Halaman About: sans-serif hitam tipis.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Kanan atas: "CINDER BLOC—".
- Daftar vertikal proyek di kiri/tengah, satu per baris, huruf besar.
- Foto preview muncul di tengah-kanan saat item di-hover/di-scroll.
- Halaman About: kolom teks besar di kiri, kolom kanan daftar awards, lalu tim, kontak, tautan sosial, copyright.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. Komponen

- Daftar proyek (11 baris terlihat): "2 POST ROAD", "10 PRINCE ARTHUR", "36 BIRCH", "KIRKOR", "VALERA", "BOSS.", "SHER CLUB", "ALTER", "FORM", "X-ARCH", "TRIDEL".
- Item yang di-hover/dipilih berubah putih dengan garis putih tipis di atas dan di bawahnya, dan sebuah foto muncul di tengah-kanan.
- Di satu posisi scroll, tepi atas menampilkan "ABOUT — CONTACT" dalam huruf kapital kecil hitam.
- Halaman About: tombol "CONTACT" kiri atas; pernyataan intro; daftar awards; tim; blok kontak; footer sosial + copyright.
- Hover "hello@klaraholmnine.example" menggarisbawahinya; hover tautan sosial tidak menunjukkan perubahan.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Kanan atas homepage: "CINDER BLOC—"
- Daftar proyek: "2 POST ROAD", "10 PRINCE ARTHUR", "36 BIRCH", "KIRKOR", "VALERA", "BOSS.", "SHER CLUB", "ALTER", "FORM", "X-ARCH", "TRIDEL" (terpotong di tepi bawah di setiap screenshot)
- Tepi atas di satu posisi scroll: "ABOUT — CONTACT"
- Foto preview yang terlihat saat hover (deskripsi gambar, bukan teks di gambar):
  - "10 PRINCE ARTHUR" — angka "10" menyala warna tembaga/emas mawar pada bangunan dengan pintu oranye
  - "36 BIRCH" — buku/kotak hitam dengan tanda garis "36"
  - "KIRKOR" — balkon kaca biru, diagonal
  - "VALERA" — bangunan saat senja dengan tulisan neon hijau "Valera" dan tanda singa "ADI"
  - "BOSS." — huruf "BOSS." menyala oranye
  - "SHER CLUB" — potret hitam-putih pria berjas merapikan dasi
  - "TRIDEL" — kolam rooftop di malam hari, air biru kehijauan dan kursi santai
  - "ALTER" — pola geometris garis hitam-putih
- Halaman About (https://klaraholmnine.example):
  - Tombol kiri atas: "CONTACT"
  - Pernyataan besar: "Klara Holm Nine is an award-winning branding + design agency based in Toronto. Through integrity, commitment and purpose; we are more than just concepts and ideas — we build strategic brands."
  - Kolom kanan: "AWARDS", "Applied Arts", "Awwwards", "BILD", "Communication Arts", "CSS", "Graphis", "HOW", "IdN", "Mindsparkle", "NUARs", "OHBA", "RGD", "Rockport", "Siteinspire", "uVu"
  - Nama tim (hanya tertangkap di dalam transisi scroll yang tumpang tindih/ghosting, sebagian terpotong di tepi bawah): "Ryan Di Leo", "Founder", "Creative Director", "hello@klaraholmnine.example", "Sandra Di Leo", "Partner", "Creative Director", "hello@klaraholmnine.example"
  - Blok kontak: "T — 1 416 777 BLOC", "hello@klaraholmnine.example", "192 Spadina Ave", "Suite 111", "Toronto ON", "M5T 2C2"
  - Footer: "INSTAGRAM", "FACEBOOK", "TWITTER", "© 2026 — Klara Holm Nine INC"
- Urutan layout halaman About dari atas ke bawah: pernyataan intro, awards, tim, kontak, tautan sosial, copyright.

## 8. Animasi

- Hover judul proyek: judul jadi putih dengan garis di atas/bawah dan foto preview berganti — instant swap tanpa gerak (BELUM, preseden hover reveal).
- Scroll: daftar naik dan foto preview berganti per posisi scroll — Terverifikasi.
- Scroll halaman About: layer teks slide/fade saling tumpang tindih (ghosting) — Terverifikasi.
- Hover email: underline muncul — BELUM.
- Intro persegi konsentris: hanya statis yang tertangkap — BELUM.
- Hover "L'UNITA", "HOME", "ABOUT", "CONTACT": tidak terjangkau — BELUM.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Judul proyek | Judul jadi putih + garis atas/bawah + foto preview swap | BELUM | tidak tercatat | Instant swap tanpa gerak, preseden hover reveal |
| 2 | Scroll | Daftar proyek + foto preview | List naik + foto preview ganti | Terverifikasi | list naik 1,3 detik (delay 0,2 detik); foto preview scale 0,5→1 + fade, 1,1 detik masuk / 0,6 detik keluar | Foto ganti per posisi scroll = state diskret |
| 3 | Scroll | Layer teks About | Layer teks slide/fade overlap ghosting | Terverifikasi | slide/fade 1,5 detik, cubic-bezier(0.430, 0.195, 0.020, 1.000) | Dua layer tumpang tindih memakai transisi yang sama |
| 4 | Hover | Link email hello@klaraholmnine.example | Underline muncul | BELUM | tidak tercatat | Underline terlihat saat hover, geraknya tidak terukur |
| 5 | Load | Intro persegi konsentris | Persegi konsentris muncul | BELUM | tidak tercatat | Hanya statis tertangkap |
| 6 | Hover | "L'UNITA", "HOME", "ABOUT", "CONTACT" | Tidak terjangkau | BELUM | tidak tercatat | Tidak bisa di-hover di posisi scroll yang dicapai |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- About — https://klaraholmnine.example
- Isi: lihat §7 (pernyataan, awards, tim, kontak, footer).
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "ABOUT" membuka view About; kembali ke homepage dari view About).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Opening intro (persegi konsentris, layar putih sekitar 10 detik) TIDAK dibangun — hanya statis yang tertangkap.
- Item terakhir "TRIDEL" terpotong di tepi bawah di setiap screenshot dan tidak bisa di-hover (tool hover melaporkan tidak terlihat) — barisnya dibangun apa adanya, preview-nya memakai placeholder berlabel dari deskripsi yang terlihat di laporan.
- Nama tim About hanya tertangkap di transisi ghosting yang terpotong — dikutip hanya seperti terlihat di §7, jangan dilengkapi.
- KOREKSI TERMINAL (wajib): konstanta TRANSITION_DURATION 1.3 di index.js hanya dipakai slide galeri halaman detail proyek, BUKAN preview homepage — jangan dipetakan ke r1/r2. Preview homepage memakai 1,1 detik (masuk) / 0,6 detik (keluar).
- KOREKSI TERMINAL: keyframe homeImageIn hanya definisi, tidak dipakai aturan CSS mana pun.
- §8A 2/6 — fill terminal hanya r2 dan r3. Nilai terminal lain (r1: judul 0,6 detik + garis 1 detik + preview 1,1/0,6 detik; r4: underline scaleXIn 1,6 detik — class 0× di homepage; r5: Lottie 5,04 detik + garis WebGL + grid, total urutan sekitar 9,3 detik) adalah terminal-only, bukan fill, dan TIDAK dipakai sebagai durasi build.
- TIDAK ADA stand-in durasi lain untuk situs ini: semua baris BELUM tetap "tidak tercatat".
- Tidak ada form yang diisi; tidak ada banner cookie yang diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Item page-data-only (bukan teks terlihat di screenshot, TIDAK dibangun, TIDAK dikutip sebagai teks terlihat): "L'UNITA" dan "HOME" — hanya ada di page data, tidak pernah muncul di screenshot mana pun.
- Foto proyek asli tidak bisa dipakai — build memakai placeholder berlabel dengan deskripsi foto dari §7.
- Nama tim About selain yang dikutip di §7: tidak terlihat (hanya tertangkap di transisi ghosting terpotong) — jangan dilengkapi.
- Durasi/easing baris BELUM (§8A r1, r4, r5, r6): tidak tercatat.
- Tidak ada banner cookie di situs ini.

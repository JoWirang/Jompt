# Spesifikasi Replika 1:1 — Cinder Press 55 (cinderpress55.example)

- Nomor gabungan: 416 (DPS-500 #216)
- Sumber: Lapa
- Jenis: Portofolio pengembang lepas (freelance developer).
- URL: https://cinderpress55.example
- Diobservasi live: 27 November 2026 (batch 44). Homepage dimuat 2× (muat awal + muat ulang), digulir dari atas ke bawah dan kembali, tautan/tombol utama di-hover 2×, satu halaman kedua dibuka (About — https://cinderpress55.example). Tidak ada formulir yang diisi, tidak ada login, tidak ada banner cookie yang diterima/ditutup.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Cinder Press 55
- Deskripsi: portofolio pengembang lepas (freelance developer).
- Bahasa tampilan: Inggris.
- Judul halaman: "Cinder Press 55".

## 2. Peta Situs

- Homepage: https://cinderpress55.example
- Halaman kedua yang dibuka: About — https://cinderpress55.example
- Navigasi: "Cinder Press 55", "About", "Contact" (di kiri bawah hero), dan lima judul proyek sebagai tautan.

## 3. Header & Navigasi

- Tidak ada header konvensional di atas; judul raksasa "Cinder Press 55" memenuhi satu layar penuh.
- Di kiri bawah hero ada tautan "About" dan "Contact"; di kanan bawah ada status ketersediaan dan lokasi.
- Tautan: "Cinder Press 55", "About", "Contact", dan lima judul proyek sebagai tautan.
- Hover (masing-masing 2×): hover pada baris proyek membuat judul melengkung/terdistorsi dan berubah warna (lihat §8A #2).

## 4. Hero

- Latar oranye terang satu layar penuh dengan judul raksasa yang terdistorsi.
- Judul raksasa: "Cinder Press 55".
- Di kiri bawah: "About", "Contact".
- Di kanan bawah: "Freelance", "Available from November 10th", "Creative Developer", "Nijmegen, The Netherlands".
- Perilaku pemuatan: muat awal langsung menampilkan hero oranye; pada muat ulang, judul sempat tampil sangat besar, terpotong, dan terdistorsi sebelum kembali normal (bagian dari animasi load §8A #1, bukan cacat).

## 5. Bagian Homepage — Daftar Proyek

- Di bawah hero ada daftar proyek berhuruf besar, satu proyek per baris, dengan nama klien kecil di kanannya.
- Lima proyek yang tercatat dalam laporan, verbatim (judul besar / nama klien kecil):
  - "CLOCK STRIKES 12" / "Max Niblock"
  - "SPOTIFY KAROL G" / "Spotify"
  - "POWERHOUSE COMPANY" / "Powerhouse"
  - "STUDIO JOB" / "Studio Job"
  - "FRANS HALS MUSEUM" / "Frans Hals Museum"
- Huruf kapital pada judul proyek adalah tampilan di layar; di HTML situs judul ditulis dalam title case dan dikapitalkan oleh CSS (`text-transform: uppercase` — lihat section INSPEKSI TERMINAL pada prompt final). Build menulis huruf kapital secara literal, tanpa CSS text-transform.
- Tidak ada teks lain yang terlihat di homepage.

## 6. About (Halaman Kedua)

- URL: https://cinderpress55.example
- Tata letak sama, latar oranye, judul raksasa di atas, lalu riwayat kerja dan penghargaan dalam huruf sedang, lalu paragraf.
- Teks yang terlihat, verbatim:
  - "OK." / "HERE WE GO" [terpotong]
  - "Freelance" / "2024 - present"
  - "Active Theory" / "2019 - 2024"
  - "Build in Amsterdam" / "2016 - 2019"
  - "9" / "Awwwards SOTD"
  - "1" / "Awwwards SOTM"
  - "1" / "Awwwards SOTY"
  - "8" / "The FWA"
  - "1" / "Webby"
  - "By working for industry-leading agencies like Active Theory and Build in Amsterdam, I've been able to craft multiple immersive digital experiences for a variety of clients such as Spotify, Louis Vuitton, Google, Squarespace and many more."
  - "I have a great passion for art, design and creativity, which I bring to every project. I'm inspired by the details that make the difference; details that you might not notice at first glance, but that can have a huge effect."
  - "Besides being a creative developer, I enjoy photography, gaming, football and the occasional party — preferably with" [terpotong]
- Animasi halaman kedua: judul membesar saat gulir, durasi tidak tercatat (lihat §8A #4).

## 7. Footer

- Tidak terlihat footer — jangan dikarang. Tidak ada teks footer yang tercatat dalam laporan.

## 8. Animasi & Interaksi

- Load/muat ulang: judul hero membesar, melengkung, dan terdistorsi — lalu kembali normal. Durasi tidak tercatat.
- Hover pada baris proyek: judul proyek melengkung/terdistorsi dan berubah warna (contoh yang diamati: "POWERHOUSE COMPANY"). Durasi tidak tercatat.
- Klik "About": transisi pembesaran (zoom) ke halaman About. Durasi tidak tercatat.
- Gulir di halaman About: judul "OK. HERE WE GO" membesar sangat besar dan terpotong di tepi layar. Durasi tidak tercatat.
- Semua animasi situs ini digerakkan canvas + JS/GSAP, bukan CSS (lihat section INSPEKSI TERMINAL pada prompt final) — tidak ada durasi yang terukur dari terminal untuk satu pun animasi §8A.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Judul hero membesar, melengkung, dan terdistorsi saat load/muat ulang (sempat tampil sangat besar dan terpotong sebelum kembali normal) | Load/muat ulang, hero homepage | TERVERIFIKASI | tidak tercatat |
| 2 | Judul proyek melengkung/terdistorsi dan berubah warna (contoh: "POWERHOUSE COMPANY") | Hover pada baris proyek | TERVERIFIKASI | tidak tercatat |
| 3 | Transisi pembesaran (zoom) ke halaman About | Klik "About", seluruh halaman | TERVERIFIKASI | tidak tercatat |
| 4 | Judul "OK. HERE WE GO" membesar sangat besar dan terpotong di tepi layar | Scroll, halaman About | TERVERIFIKASI | tidak tercatat |

Terdokumentasi: 4. Belum teramati: 0.

## 9. Warna & Tipografi

- Latar oranye-merah terang; teks hijau pucat yang sangat terang; teks daftar proyek berwarna gelap pekat dan hijau pucat pada baris yang di-hover.
- Huruf judul sangat tebal, rapat, dan melebar; huruf kecil polos dan tipis.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — About

- URL: https://cinderpress55.example (lihat §6 untuk seluruh teks).
- Animasi di sana: judul membesar saat gulir (§8A #4); durasi tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Animasi load judul hero di build memakai distorsi membesar-melengkung dengan durasi 1,5 detik sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada durasi di CSS situs; animasi digerakkan canvas + GSAP di JS).
- Distorsi hover baris proyek di build memakai transform melengkung/terdistorsi + perubahan warna dengan transisi 0,3 detik sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada transisi hover di CSS situs).
- Transisi zoom ke halaman About di build memakai pembesaran skala selama 0,8 detik sebagai stand-in simulasi — nilai asli tidak tercatat (transisi halaman digerakkan JS; tidak ada durasi di CSS).
- Pembesaran judul About saat gulir di build memakai skala yang membesar mengikuti posisi gulir sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada durasi scroll di CSS).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.
- Daftar proyek di build hanya memuat 5 proyek yang tercatat dalam laporan (lihat §12 soal daftar lengkap 11 proyek di situs asli).
- Tidak ada footer di build — tidak ada footer yang terlihat di situs (lihat §12).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada footer yang terlihat — jangan dikarang; build tidak menampilkan footer.
- Paragraf ketiga About [terpotong]: "Besides being a creative developer, I enjoy photography, gaming, football and the occasional party — preferably with" [terpotong] → BELUM TERAMATI, tidak dilengkapi.
- Yang TIDAK diamati: footer, detail kontak, spanduk cookie, dan isi lengkap paragraf ketiga About.
- Daftar proyek asli LEBIH PANJANG dari laporan (11, bukan 5): Buttermax, Spotify K-Pop, SQSP 20th Anni, Spotify Rap UK, GDK.com, Made To Be Found, Clock Strikes 12, Spotify KarolG, Powerhouse Company, Studio Job, Frans Hals Museum — terkonfirmasi dari HTML situs (cek fabrikasi terminal). Laporan hanya mencatat 5 — bukan karangan, tapi tidak lengkap. Build hanya memuat 5 yang tercatat dalam laporan; 6 lainnya tidak dibangun karena tidak ada dalam laporan.
- Perbedaan ejaan: laporan menulis "SPOTIFY KAROL G" — di HTML situs tertulis "Spotify KarolG" (tanpa spasi). Kedua ejaan dicatat di sini; build memakai ejaan laporan ("SPOTIFY KAROL G").
- Satu-satunya durasi CSS situs (garis footer, 450ms) tidak berhubungan dengan §8A mana pun — hanya tercatat di section INSPEKSI TERMINAL pada prompt final.

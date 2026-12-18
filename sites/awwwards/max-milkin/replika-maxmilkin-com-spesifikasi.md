# Spesifikasi Replika 1:1 — Maren Lind Digital

- **URL:** https://marenlinddigital.example
- **JENIS SITUS:** Portfolio / Creative Frontend Developer
- **Tanggal observasi:** 29 Nov 2026, 18:15–18:26 +03 (live browser Env 2, single-site; observasi Env 1 digantikan — homepage tidak ter-render di Env 1)
- **Sumber:** laporan inspeksi DPS batch-164-dps-awwwards (laporan-inspeksi-batch-164-dps.md, laporan observasi ulang Env 2) + terminal-inspeksi-batch-164.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Maren Lind Digital
- URL: https://marenlinddigital.example
- Jenis situs: Portfolio / Creative Frontend Developer
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan (halaman About, https://marenlinddigital.example).

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://marenlinddigital.example)
- Halaman kedua: About (https://marenlinddigital.example) — dicapai dari header "ABOUT".
- Section homepage dicapai dari header: "WORKS" → https://marenlinddigital.example (anchor, teramati); "EXPERTISE" dan "CONTACT" → anchor di homepage (tidak diklik terpisah, tujuannya section di homepage).
- Tujuan tautan header "AWARDS": BELUM TERAMATI (section Awards tidak tertangkap legible; tidak diklik terpisah).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Loader dan hero: latar hijau sage pucat redup, teks putih, batu bertekstur abu-abu gelap di tengah, bayangan lembut di bawahnya, batu-batu kecil gelap di tepi bawah.
- Halaman About dan section Works / Expertise: latar nyaris hitam, teks putih dan abu-abu pucat, batu sangat gelap di tengah Works, foto potret hitam-putih di halaman About.
- Contact dan footer: latar hijau sage pucat redup lagi, dengan teks hitam; nama besar di footer hitam di atas latar pucat itu di homepage, dan pucat di atas hitam di halaman About.

## 4. TIPOGRAFI

(described, no font names published)

- Huruf besar tebal padat uppercase untuk "Maren Lind Digital" dan pernyataan hero; huruf uppercase berjarak lebar untuk heading section; huruf kecil polos uppercase untuk navigasi header; huruf kecil uppercase berjarak lebar untuk label seperti "( WORKS. )" dan "[ N.007 ]"; teks isi gaya sans polos, ditulis uppercase di kolom About.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header atas tetap di atas: "Maren Lind Digital" kiri, navigasi "ABOUT" "AWARDS" "WORKS" "EXPERTISE" "CONTACT".
- Hero full-layar: batu tiga dimensi di tengah, pernyataan hero besar di atasnya, item tepi kecil di tepi layar.
- Section homepage berurutan: About, Works, Expertise, Contact, footer.
- Halaman About: latar nyaris hitam, teks kolom, foto potret, angka statistik, footer pucat di atas hitam.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://marenlinddigital.example)
1. Hero — "MINIMALISM IS NOT EMPTINESS, IT'S ESSENCE."
2. About section — "IN CODE AND IN LIFE, I STRIVE TO KEEP ONLY WHAT MATTERS AND REMOVE THE REST. WHAT STAYS IS STRONGER, CLEARER, AND MORE MEANINGFUL."
3. Works — "( WORKS. )", "[ N.007 ]", 7 nama proyek
4. Expertise — "( EXPERTISE. )", "[ N.005 ]", daftar layanan + strip teknologi
5. Contact — "[ N.006 ]", "( CONTACT FORM. )", "LETS MAKE YOUR PROJECT SPECIAL", form
6. Footer — "Maren Lind Digital", tautan sosial, email, baris hak cipta

### Halaman About (https://marenlinddigital.example)
1. "← BACK"
2. "( ABOUT ME. )"
3. "A CREATIVE FRONTEND DEVELOPER."
4. "Max, future frontend developer"
5. Kolom cerita (Valmarin, musik, ayah, web development)
6. Teks besar tengah — "THE WORLD OF RHYTHM AND FLOW SHAPED MY UNDERSTANDING OF CREATIVITY — AS MOVEMENT, TIMING, AND EMOTION."
7. Statistik — "100 + IMPLEMENTED PROJECTS", "2019" "2025"
8. "FOR ME, A WEBSITE IS NOT JUST CODE ON A SCREEN."
9. "SINCE 2020, I'VE BEEN DEDICATED TO BUILDING DIGITAL EXPERIENCES DEFINED BY SMOOTH ANIMATIONS, MINIMALISTIC INTERFACES, AND IMMERSIVE 3D."
10. Footer (teks sama seperti footer homepage, nama pucat di atas hitam)

## 7. PER SECTION

### 7.1 Header (homepage dan halaman About)
- "Maren Lind Digital"
- "ABOUT" "AWARDS" "WORKS" "EXPERTISE" "CONTACT"
- Header tetap di atas dalam screenshot berurutan saat scroll (perilaku fixed/sticky, §8A r5 BELUM).

### 7.2 Hero homepage
- Pernyataan hero verbatim: "MINIMALISM IS NOT EMPTINESS, IT'S ESSENCE."
- Batu tiga dimensi bertekstur abu-abu gelap di tengah, bayangan lembut di bawahnya, batu-batu kecil gelap di tepi bawah.
- Item tepi (hanya terlihat di screenshot hero Load 1; tidak terlihat di hero Load 2 maupun final reload — konten beda per load, lihat §11): "dev •" + "06:15" di kiri bawah dan "EDITION_2.0" di kanan bawah. Posisi "[ N.001 ]" dan "+" TIDAK dipatok observasi — di build diletakkan kiri-atas dan kanan-atas sebagai perkiraan (lihat §11).

### 7.3 About section homepage
- Teks verbatim: "IN CODE AND IN LIFE, I STRIVE TO KEEP ONLY WHAT MATTERS AND REMOVE THE REST. WHAT STAYS IS STRONGER, CLEARER, AND MORE MEANINGFUL."
- Item tepi di screenshot itu: "[ N.002 ]" dan "06:16" dan "EDITION_2.0".

### 7.4 Works homepage
- "( WORKS. )"
- "[ N.007 ]"
- Nama proyek verbatim: "ELSA VANTERN", "HALLOWAY", "BLOOM IN STEM", "NORA VESTRIN", "TWIN HARBOURS STUDIO", "MOSAIC OF CULTURES", "ROWAN ARCHITECTS".
- Heading tengah, sebagian tersembunyi di balik batu dan terpotong di tepi kiri: "…OME OF THE LATEST PROJECTS" — huruf-huruf pertama tidak terlihat, jadi tidak dilengkapi di sini.

### 7.5 Expertise homepage
- "( EXPERTISE. )"
- "[ N.005 ]"
- Daftar verbatim: "/ UX/UI DESIGN", "/ WEB DESIGN", "/ DEVELOPMENT", "/ 3D GRAPHICS", "/ LANDING PAGES", "/ CORPORATE WEBSITES", "/ PERSONAL BRAND SITES", "/ E-COMMERCE / ONLINE STORES", "/ SHOWCASE / AWARD WEBSITES", "/ NEWS & COMMUNITIES".
- Strip teknologi di tepi atas screenshot berikutnya: "GSAP" "THREE.JS" "REACT" "REACT-THREE-FIBER" "BLENDER" "WORDPRESS".

### 7.6 Contact homepage
- "[ N.006 ]"
- "( CONTACT FORM. )"
- "LETS MAKE YOUR PROJECT SPECIAL" — ditampilkan tanpa apostrof di "LETS" di screenshot.
- Label form verbatim: "YOUR NAME*", "YOUR EMAIL*", "YOUR MESSAGE*", "YOUR BUDGET (USD)".
- Pilihan budget verbatim: "5K - 10K", "10K - 20K", "more".
- Tombol: hanya "CONFIRM" yang legible di screenshot; tidak ada kata kedua yang dikutip.

### 7.7 Footer homepage
- "ABOUT" "AWARDS" "WORKS" "EXPERTISE"
- "Maren Lind Digital"
- "Linkedup" "Signal" "Chatline"
- "EMAIL:hello@marenlinddigital.example"
- "CREATIVE FRONTEND DEVELOPER"
- "2025 .All right reserved. Maren Lind Digital"
- "Any reproduction, distribution, or use of the materials without permission is prohibited."
- "WEBSITE DESIGN - WWW.NORAVESTRIN.EXAMPLE"
- "fnsh •"

### 7.8 Halaman About (https://marenlinddigital.example)
- "← BACK"
- "( ABOUT ME. )"
- "A CREATIVE FRONTEND DEVELOPER."
- "Max, future frontend developer"
- "I WAS BORN IN VALMARIN, NORTHMERE. 'CITY OF IDEAS' IS AN INFORMAL NICKNAME FOR VALMARIN, EMPHASIZING ITS ROLE AS A CENTER OF SCIENCE, EDUCATION, AND INNOVATION."
- "SINCE CHILDHOOD, I WAS DRAWN TO CREATING — THROUGH SKETCHES, RHYTHM, AND LITTLE EXPERIMENTS. LATER, THAT SPARK FOUND ITS VOICE IN MUSIC."
- "MY STORY BEGAN WITH MUSIC: I PLAYED IN CLUBS, PRODUCED ELECTRONIC TRACKS, AND EVEN HAD SOME OF THEM FEATURED ON REGIONAL RADIO FOR EMERGING MUSICIANS."
- "LATER, MY FATHER INTRODUCED ME TO WEB DEVELOPMENT, AND I REALIZED IT WAS THE PERFECT SPACE WHERE TECHNOLOGY MEETS ART."
- Teks besar tengah, sebagian tertutup dalam screenshot: "THE WORLD OF RHYTHM AND FLOW SHAPED MY UNDERSTANDING OF CREATIVITY — AS MOVEMENT, TIMING, AND EMOTION."
- "100 + IMPLEMENTED PROJECTS"
- "2019" "2025"
- "FOR ME, A WEBSITE IS NOT JUST CODE ON A SCREEN."
- "SINCE 2020, I'VE BEEN DEDICATED TO BUILDING DIGITAL EXPERIENCES DEFINED BY SMOOTH ANIMATIONS, MINIMALISTIC INTERFACES, AND IMMERSIVE 3D."
- Foto potret hitam-putih di halaman About (gambar, bukan teks).
- Footer halaman About menampilkan teks footer yang sama seperti footer homepage di atas (nama besar pucat di atas hitam).

## 8. KOMPONEN & INTERAKSI

- Load halaman: loader menampilkan counter, lalu homepage hero ter-render setelah tunggu 30 detik (Env 2, tiap load). Loader TIDAK DIBANGUN di replika.
- Klik "WORKS" di header membuka section Works (anchor "#works").
- Klik "ABOUT" di header memicu transisi halaman: hero memudar ke layar nyaris hitam, lalu halaman About muncul di https://marenlinddigital.example
- Klik "← BACK" di halaman About kembali ke homepage (tombol teramati di layar; animasi kembalinya tidak teramati terpisah).
- Hover "ABOUT" dan hover logo "Maren Lind Digital": tidak ada perubahan terlihat.
- Scroll: section berganti posisi dan batu berubah orientasi antar section; header tetap di atas.
- Form contact: label dan pilihan budget seperti §7.6; pengiriman form tidak dicoba (tidak ada form yang diisi).

### 8A. Tabel per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Counter besar di bawah loader | Counter tampil "0%" lalu halaman ter-render setelah tunggu | BELUM | tidak tercatat | Preloader tidak dibangun; perubahan ke halaman ter-render tidak tertangkap sebagai gerak kontinu dalam satu pasangan screenshot |
| 2 | Page load | Cincin huruf besar mengelilingi tengah loader | Cincin huruf tampil di posisi berbeda antar screenshot loader | BELUM | tidak tercatat | Perbedaan antar load, bukan gerak dalam satu load; konflik Env 1 vs Env 2; loader tidak dibangun |
| 3 | Setelah homepage termuat, tanpa scroll/klik | Batu tiga dimensi di tengah hero + teks hero di atasnya | Batu membesar progresif, teks hero pindah dari samping batu ke tengah di atasnya | Terverifikasi | 3 detik | Fill terminal: GSAP duration:3, ease power3.out, dipicu loadingComplete; kamera z 4.8→3.7, y 0.7→1.01, rotasi x 0.9→-0.25 |
| 4 | Klik "ABOUT" di header | Seluruh halaman | Hero memudar ke layar nyaris hitam, lalu halaman About muncul | Terverifikasi | masuk 1,3 detik / keluar 1,2 detik (huruf 1,1 detik) | Fill terminal: overlay masuk duration:1.3, keluar duration:1.2, huruf transisi duration:1.1, ease power3.inOut / power4.inOut |
| 5 | Scroll | Header "Maren Lind Digital" + navigasi | Header tetap di atas dalam screenshot berurutan | BELUM | tidak tercatat | Perilaku fixed/sticky kategori BELUM |
| 6 | Hover tautan "ABOUT" | Tautan "ABOUT" di navigasi | Tidak ada perubahan terlihat pada tautan | BELUM | tidak tercatat | — |
| 7 | Hover logo "Maren Lind Digital" | Logo kiri atas | Tidak ada perubahan terlihat pada logo | BELUM | tidak tercatat | — |
| 8 | Scroll | Section homepage | Section berpindah posisi dan batu berubah orientasi antar section, tanpa gerak reveal kontinu yang tertangkap | BELUM | tidak tercatat | Stand-in build 0,6 detik untuk reveal section — lihat §11 |
| 9 | Scroll / page load | Teks melingkar di sekitar tengah halaman About | Fragmen teks melingkar terlihat, rotasi jelas antar screenshot dalam satu load tidak terukur | BELUM | tidak tercatat | Teks melingkar tidak dibangun (fragmen tidak tertangkap legible) |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

1. Load halaman → homepage hero ter-render setelah tunggu (loader tidak dibangun di replika; replika langsung menampilkan hero).
2. Zoom batu hero berjalan setelah homepage termuat (3 detik).
3. Scroll ke bawah → section About, Works, Expertise, Contact, footer.
4. Klik "WORKS" di header → section Works (anchor "#works").
5. Klik "ABOUT" di header → transisi halaman (layar nyaris hitam) → halaman About.
6. Klik "← BACK" di halaman About → kembali ke homepage.
7. Alur "AWARDS": BELUM TERAMATI (tidak diklik terpisah).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (screenshot 1919 x 998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada teks cookie / privacy yang terlihat di screenshot manapun di homepage maupun halaman About. Tidak ada yang diklik terkait cookie.
- Loader (counter 0%→100% + spiral huruf) TIDAK PERNAH DIBANGUN di replika — sesuai instruksi tugas.
- Section Awards dan teks "Fundamentals" TIDAK tertangkap legible di screenshot manapun, jadi TIDAK dikutip di spesifikasi ini dan TIDAK dibangun; tautan "AWARDS" di header tidak berfungsi di build.
- Teks melingkar di halaman About TIDAK dibangun — hanya fragmen yang terlihat dan tidak tertangkap legible.
- Stand-in build (nilai placeholder, BUKAN nilai terukur — §8A tetap "tidak tercatat"): reveal section saat scroll memakai 0,6 detik di build. Nilai ini HARUS tercatat juga di prompt final dan laporan-beda.
- Item tepi hero "[ N.001 ]", "+", "dev •", "06:15", "EDITION_2.0" hanya terlihat di hero Load 1 dan tidak terlihat di Load 2 maupun final reload — konten beda per load; di build ditampilkan dalam keadaan Load 1 dan dicatat di sini. Posisi "[ N.001 ]" (kiri-atas) dan "+" (kanan-atas) di build adalah perkiraan — observasi tidak mematok posisinya; "dev •"/"06:15" kiri-bawah dan "EDITION_2.0" kanan-bawah teramati.
- Tidak ada audio di build.

## 12. YANG BELUM PASTI

- Spiral loader: konflik Env 1 vs Env 2 (Env 1 klaim posisi/sudut huruf berubah dalam satu load; Env 2 hanya menemukan perbedaan antar load) → BELUM; loader tidak dibangun.
- Item tepi "[ N.001 ]" + jam + "EDITION_2.0" beda antar load → BELUM (konten beda per load).
- Section Awards + teks "Fundamentals": tidak tertangkap legible → JANGAN dikutip.
- Durasi animasi r1, r2, r5–r9: tidak tercatat.
- Teks tombol form selain "CONFIRM": tidak legible, tidak dikutip.
- Huruf-huruf pertama heading tengah Works ("…OME OF THE LATEST PROJECTS"): tidak terlihat, tidak dilengkapi.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Tablet dan mobile: not verified.

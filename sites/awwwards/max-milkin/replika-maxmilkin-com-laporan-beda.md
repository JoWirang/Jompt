# Laporan Beda — Maren Lind Digital (replika vs situs asli)

- **URL:** https://marenlinddigital.example
- **JENIS SITUS:** Portfolio / Creative Frontend Developer
- **Tanggal observasi:** 29 Nov 2026, 18:15–18:26 +03 (Env 2, single-site)
- **Sumber:** laporan inspeksi DPS batch-164-dps-awwwards (laporan-inspeksi-batch-164-dps.md, laporan observasi ulang Env 2) + replika-maxmilkin-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Loader | Loader counter + spiral huruf (counter "0%" lalu halaman ter-render setelah tunggu 30 detik) | Loader TIDAK DIBANGUN — replika langsung menampilkan hero | Tidak ada — loader sengaja tidak dibangun sesuai instruksi tugas | — |
| 2 | Homepage | Hero | Batu tiga dimensi asli (model GLTF, Three.js) | Blok placeholder batu abu-abu gelap berbentuk lonjong (CSS, tanpa aset eksternal) | Ganti placeholder dengan model/tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Hero | Item tepi "[ N.001 ]", "+", "dev •", "06:15", "EDITION_2.0" hanya di Load 1; tidak ada di Load 2 / final reload | Ditampilkan dalam keadaan Load 1 | Tidak ada — konten beda per load, dicatat di §11 spesifikasi | Low |
| 4 | Homepage | Works | Heading tengah sebagian tersembunyi di balik batu, huruf pertama tidak terlihat ("…OME OF THE LATEST PROJECTS") | Heading ditampilkan apa adanya "…OME OF THE LATEST PROJECTS" di depan batu placeholder | Tidak ada — huruf pertama memang tidak teramati | Low |
| 5 | Homepage | Works | Batu sangat gelap di tengah section Works | Blok placeholder batu gelap (CSS) | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 6 | Halaman About | Foto | Foto potret hitam-putih asli | Blok placeholder abu-abu (CSS, tanpa gambar) | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 7 | Halaman About | Teks melingkar | Fragmen teks melingkar di sekitar tengah halaman (tidak legible) | Tidak dibangun | Kutip fragmen teks dari situs asli bila tertangkap legible | Low |
| 8 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau sage pucat, hitam, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Homepage | Semua section | Durasi reveal section saat scroll persis | Nilai stand-in 0,6 detik di build — durasi persis tidak tercatat di observasi (§8A r8 tetap "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 10 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi + transisi overlay (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 11 | Homepage | Header | Tautan "AWARDS" (tujuan section Awards) | Tautan tidak berfungsi di build (section Awards tidak tertangkap legible — BELUM TERAMATI) | Amati section Awards di situs asli dan tambahkan isinya | Medium |
| 12 | Homepage | Contact | Form contact (pengiriman tidak dicoba di observasi) | Form tampil saja, tidak mengirim ke mana pun | Tidak ada — pengiriman tidak teramati | Low |
| 13 | Halaman About | Kembali | Klik "← BACK" kembali ke homepage (animasi kembalinya tidak teramati terpisah) | Transisi overlay yang sama seperti klik "ABOUT" dipakai untuk kembali | Amati animasi kembali di situs asli bila memungkinkan | Low |
| 14 | Semua | Transisi halaman | Huruf transisi bergerak x "-110%"→"0%"→"110%" selama 1,1 detik per arah (terukur di JS) | Huruf transisi TIDAK dibangun — teks hurufnya tidak tertangkap di observasi, jadi tidak dikarang | Kutip teks huruf transisi dari situs asli bila teramati | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "Maren Lind Digital", "ABOUT" "AWARDS" "WORKS" "EXPERTISE" "CONTACT" persis; header tetap di atas saat scroll.
- Hero "MINIMALISM IS NOT EMPTINESS, IT'S ESSENCE." persis; zoom batu 3 detik setelah homepage termuat (fill terminal: GSAP duration:3, ease power3.out, dipicu loadingComplete).
- About section "IN CODE AND IN LIFE, I STRIVE TO KEEP ONLY WHAT MATTERS AND REMOVE THE REST. WHAT STAYS IS STRONGER, CLEARER, AND MORE MEANINGFUL." persis, dengan item tepi "[ N.002 ]", "06:16", "EDITION_2.0".
- Works: "( WORKS. )", "[ N.007 ]", 7 nama proyek persis ("ELSA VANTERN", "HALLOWAY", "BLOOM IN STEM", "NORA VESTRIN", "TWIN HARBOURS STUDIO", "MOSAIC OF CULTURES", "ROWAN ARCHITECTS").
- Expertise: "( EXPERTISE. )", "[ N.005 ]", 10 layanan persis, strip teknologi "GSAP" "THREE.JS" "REACT" "REACT-THREE-FIBER" "BLENDER" "WORDPRESS" persis.
- Contact: "[ N.006 ]", "( CONTACT FORM. )", "LETS MAKE YOUR PROJECT SPECIAL" (tanpa apostrof), label "YOUR NAME*", "YOUR EMAIL*", "YOUR MESSAGE*", "YOUR BUDGET (USD)", pilihan "5K - 10K", "10K - 20K", "more", tombol "CONFIRM" persis.
- Footer: "Maren Lind Digital", "Linkedup" "Signal" "Chatline", "EMAIL:hello@marenlinddigital.example", "CREATIVE FRONTEND DEVELOPER", "2025 .All right reserved. Maren Lind Digital", "Any reproduction, distribution, or use of the materials without permission is prohibited.", "WEBSITE DESIGN - WWW.NORAVESTRIN.EXAMPLE", "fnsh •" persis.
- Halaman About: "← BACK", "( ABOUT ME. )", "A CREATIVE FRONTEND DEVELOPER.", "Max, future frontend developer", semua paragraf cerita persis, "THE WORLD OF RHYTHM AND FLOW SHAPED MY UNDERSTANDING OF CREATIVITY — AS MOVEMENT, TIMING, AND EMOTION.", "100 + IMPLEMENTED PROJECTS", "2019" "2025", "FOR ME, A WEBSITE IS NOT JUST CODE ON A SCREEN.", "SINCE 2020, I'VE BEEN DEDICATED TO BUILDING DIGITAL EXPERIENCES DEFINED BY SMOOTH ANIMATIONS, MINIMALISTIC INTERFACES, AND IMMERSIVE 3D." persis.
- Transisi halaman klik "ABOUT": overlay nyaris hitam masuk 1,3 detik / keluar 1,2 detik (fill terminal) — diterapkan di build. Huruf transisi 1,1 detik TIDAK dibangun karena teks hurufnya tidak tertangkap di observasi (lihat No. 14 di atas).
- Animasi §8A: zoom batu hero dan transisi halaman diterapkan dengan durasi terukur; counter loader, spiral loader, header sticky, hover, scroll reveal, teks melingkar — ditandai BELUM.
- Tidak ada banner cookie di build (tidak ada teks cookie yang teramati); tidak ada audio di build.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Spiral loader (konflik Env 1 vs Env 2).
- Section Awards + teks "Fundamentals".
- Teks melingkar halaman About (fragmen tidak legible).
- Durasi animasi r1, r2, r5–r9 (tidak tercatat; reveal section memakai stand-in 0,6 detik di build — lihat No. 9 di atas).
- Teks tombol form selain "CONFIRM".
- Huruf-huruf pertama heading tengah Works.
- Tujuan tautan header "AWARDS".
- Tablet dan mobile: not verified.

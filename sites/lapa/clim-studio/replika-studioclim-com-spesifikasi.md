# Spesifikasi Replika 1:1 — Camber Design Group — https://camberdesigngroup.example

Gabungan No. 1086 (DPS batch 178, Lapa; 200-Tambahan-2 #86). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh + hover 2x + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Durasi visual tidak diukur di observasi browser; nilai terukur hanya dari inspeksi terminal (lihat section INSPEKSI TERMINAL di bawah).

## 1. Identitas

- Nama situs: Camber Design Group
- URL: https://camberdesigngroup.example
- Jenis: situs studio motion design.
- Bahasa: Inggris.

## 2. Struktur

- Header: tautan "Projects", "About", "FAQs", "Contact".
- Hero: kalimat "Camber Design Group is the design-led motion house helping leading brands communicate with greater character, clarity and impact." + wordmark besar "Camber Design Group — Studio" + bar gradien di bawah wordmark.
- Strip logo klien di bawah hero: "TRUSTED BY WORLDWIDE BRANDS AND AGENCIES".
- Section Projects: teks pengantar, filter "Project Type", "Clients", "Sectors", 6 proyek.
- Section "What Clients Say".
- Section "How We Work (FAQs)".
- Penutup: "Have a project in mind?", "Let’s talk."
- Halaman kedua: About (https://camberdesigngroup.example).
- Urutan halaman: header — hero — strip logo klien — Projects — What Clients Say — How We Work (FAQs) — Have a project in mind? / Let’s talk.

## 3. Warna

- Latar utama hitam dengan huruf putih besar dan tebal, teks kecil putih polos.
- Item navigasi yang di-hover berwarna hijau terang.
- Bar gradien merah muda-merah-ungu di bawah wordmark besar.
- Logo klien berwarna putih dan abu-abu pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Judul hero dan wordmark huruf putih besar dan tebal.
- Teks isi huruf putih kecil polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Header satu baris: tautan navigasi.
- Hero satu layar dengan kalimat besar dan wordmark besar.
- Strip logo klien satu baris horizontal di bawah hero.
- Daftar proyek tersusun vertikal ke bawah.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "Projects", "About", "FAQs", "Contact".
- Hero: "Camber Design Group is the design-led motion house helping leading brands communicate with greater character, clarity and impact.", "Camber Design Group — Studio".
- Strip logo klien: "TRUSTED BY WORLDWIDE BRANDS AND AGENCIES", logo "T", "Spotify", "Meta", "BBC", "CHRISTIE'S", "logitech", "WPP", "Apple", "SAMSUNG", "amazon", "Ford".
- Projects: "From product launches and brand campaigns to motion systems and digital experiences, we create work" (terpotong di tepi atas screenshot, dibiarkan apa adanya), "Projects", "Project Type", "Clients", "Sectors".
  - "Cactus Digital Language", "CG design and animation for Cactus' digital identity."
  - "Amazon Motion Social Campaign", "Global Marketing Campaign to increase their value perception."
  - "Galaxy Screensaver Animation", "Displayed across 100M+ devices."
  - "Our New Us! Visual Identity", "Studio rebrand and launch film."
  - "Roger&Gallet Product Launch Motion Campaign.", "Global social product campaign around their hero summer range."
  - "Nobjects: Original CG Product Film", "CG and idea-led storytelling short film."
- "What Clients Say".
- "How We Work (FAQs)".
- "Have a project in mind?", "Let’s talk."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Projects" / "About" / "FAQs" / "Contact"
- Hero load 1 dan load 2: "Camber Design Group is the design-led motion house helping leading brands communicate with greater character, clarity and impact." / "TRUSTED BY WORLDWIDE BRANDS AND AGENCIES" / "Camber Design Group — Studio"
- Scroll ke Projects: "From product launches and brand campaigns to motion systems and digital experiences, we create work" (terpotong di tepi atas screenshot itu) / "Projects" / "Project Type" / "Clients" / "Sectors" / "Cactus Digital Language" / "CG design and animation for Cactus' digital identity." / "Amazon Motion Social Campaign" / "Global Marketing Campaign to increase their value perception." / "Galaxy Screensaver Animation" / "Displayed across 100M+ devices." / "Our New Us! Visual Identity" / "Studio rebrand and launch film." / "Roger&Gallet Product Launch Motion Campaign." / "Global social product campaign around their hero summer range." / "Nobjects: Original CG Product Film" / "CG and idea-led storytelling short film." / "What Clients Say" / "How We Work (FAQs)" / "Have a project in mind?" / "Let’s talk."
- Halaman kedua About: "Since 2011, Camber Design Group has helped brands and agencies create motion design for campaigns, products, launches, and digital experiences." / "A studio built around the project."

## 8. Animasi

- Strip logo klien bawah bergeser ke kiri secara otomatis: Terverifikasi (r1), dengan nilai terukur dari inspeksi terminal.
- Video hero dan proyek: BELUM (r2) — tile hitam "Unable to play media.", tidak ada gerak tertangkap.
- Hover "Projects" di navigasi atas: berubah hijau terang — colour swap tanpa gerak (BELUM, r3).
- Hover filter "Project Type": tanpa perubahan tertangkap (BELUM, r4).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis saat load | Strip logo klien bawah | Scroll horizontal, bergerak ke kiri | Terverifikasi | 60 detik/siklus (60000 ms), linear, arah kiri | Strip otonom; posisi screenshot sama dalam satu load, isi strip berbeda ("T, Spotify, Meta, BBC, CHRISTIE'S, logitech" lalu "WPP, Apple, SAMSUNG, amazon, Ford"); data-duration 60000; terukur dari inspeksi terminal (lihat INSPEKSI TERMINAL) |
| 2 | Saat load | Video hero dan proyek | Gerak video | BELUM | tidak tercatat | Tile hitam, tampil "Unable to play media."; tidak ada gerak di dua screenshot mana pun dalam satu load |
| 3 | Hover | "Projects" di navigasi atas | Berubah warna menjadi hijau terang | BELUM | tidak tercatat | Colour swap tanpa gerak |
| 4 | Hover | Filter "Project Type" | Perubahan saat hover | BELUM | tidak tercatat | Tidak ada perubahan tertangkap di screenshot |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Halaman kedua: About (https://camberdesigngroup.example), teks tercantum di §7.
- Halaman kedua dibangun sebagai view terpisah di file `index.html` yang sama (beralih lewat tautan "About" di header; kembali lewat logo/wordmark "Camber Design Group — Studio").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video hero dan video proyek tampil "Unable to play media." (kotak hitam) di semua load. Di build, video dibangun sebagai kotak video hitam berlabel "Unable to play media." + §11 ini.
- Strip logo bergerak SANGAT pelan: tidak ada perubahan setelah 6 detik, baru setelah interval lebih lama dalam load yang sama. Di build, marquee memakai durasi terukur 60 detik/siklus (nilai terukur, bukan stand-in).
- Teks pengantar Projects "From product launches and brand campaigns to motion systems and digital experiences, we create work" terpotong di tepi atas screenshot; di build fragmen dibiarkan apa adanya tanpa marker.
- Kartu cookie kecil kanan-bawah tidak dibangun (lihat §12).
- TIDAK ada stand-in berangka di build ini (strip logo memakai durasi terukur 60 detik/siklus).

## 12. Yang TIDAK direplika / tidak teramati

- Kartu cookie kecil di kanan-bawah, ada di homepage dan di About, termasuk setelah reload final: "Cookies Anyone? 🍪", "They affect your web experience.", "Accept", "Close". Kartu itu tidak menutupi halaman. Tidak ada yang diklik. Teks cookie TIDAK dibangun di build — hanya dicatat di section ini.
- Video hero dan proyek tidak bisa diputar di observasi ("Unable to play media.") — dibangun sebagai kotak hitam berlabel, bukan video sungguhan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~21:30 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 232.368 B. Stack: WordPress + Divi + GSAP 3 + ScrollTrigger. CSS: `et-core-unified-12.min.css` (5.463 B) + `et-core-unified-tb-43-tb-122-deferred-12.min.css` (25.555 B). JS relevan: `cactus.js` (17.523 B), `cactus_custom.js` (47.684 B). File mentah hanya di /tmp/b178-cek, SUDAH DIHAPUS setelah selesai.

- Font: Safiro.
- Warna token: hitam #000000, hijau #1aff00 / #7cf966 (link), ungu #7d39ff, pink #f2b7fb, merah #ff1400 / #ff1d25, putih #ffffff.
- H1: 48px, line-height 1.2em, putih.
- Radius kartu proyek: 12px.
- Breakpoint Divi: 980px / 767px.
- CATATAN PEMETAAN §8A: **r1 — strip logo klien — TERPETAKAN.** Bukti: `<div class="marquee" id="software_brands" data-direction="left" data-duration="60000">` (logo Apple, Samsung, dst, tinggi 28px) + `cactus.js`: `$('.marquee').marquee({ allowCss3Support:true, css3easing:'linear', easing:'linear', delayBeforeStart:0, direction:$(this).data('direction'), duplicated:true, duration:$(this).data('duration'), gap:20, pauseOnCycle:false, pauseOnHover:false, startVisible:true })`. Nilai terukur: **60.000 ms = 60 detik/siklus, easing linear, arah kiri.** Cocok dengan observasi: strip bergerak SANGAT pelan (tidak berubah setelah 6 detik).
- r2 (video hero/proyek) — TIDAK dipetakan. Video berupa file mp4 (asset), tanpa durasi CSS/JS; di observasi tile hitam "Unable to play media."
- r3 (hover "Projects" berubah hijau) — TIDAK dipetakan. Transisi `color 0.2s ease` yang ketemu milik `.csg-job-offers-rainbow h2 a` (judul lowongan kerja), BUKAN nav. Hover nav tetap colour swap tanpa gerak → BELUM.
- r4 (hover filter "Project Type") — TIDAK dipetakan. Filter memakai `data-show`/`data-hide` → `.show()`/`.hide()` instan di `cactus.js`, tanpa durasi.
- Terminal-only (bukan baris §8A, jangan masuk §8A): GSAP scroll — reveal judul `y:100, duration:1.5, stagger:0.03, ease:"expo.out"` (trigger top 90%); clip-path `duration:1.5, ease:"expo.out"`; counter `duration:2, ease:"power1.in", stagger 0.25`. Hover follower: `gsap.to(follower, 0.3, { scale:1, autoAlpha:1, rotation:15, ease:Power4.easeOut })` / leave 0.3s `Back.easeInOut`. Carousel grup Divi: `transition:all 1000ms ease-in-out` (`.et_pb_group_carousel_0`). Divi generik di HTML: `fadeBottom` / `fadeInBottom 1s cubic-bezier(.77,0,.175,1)`, `animation-duration:.2s` modul.

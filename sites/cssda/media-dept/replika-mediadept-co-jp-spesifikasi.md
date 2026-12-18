# Spesifikasi Replika 1:1 — Broadsheet Craft — https://broadsheetcraft.example

Gabungan No. 931 (DPS batch 147, CSSDA). Diobservasi live 29 Nov 2026 ~15:59 local time, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 1/6.

## §1 Ringkasan

- Nama situs: Broadsheet Craft (BROADSHEET CRAFT STUDIO)
- URL: https://broadsheetcraft.example
- Jenis: situs korporat perusahaan media luar ruang (out-of-home) Harbor City.
- Bahasa: Inggris + Jepang.
- Tidak ada login gate atau age gate.
- Homepage: navigasi atas, hero kolase foto dengan headline "Always on Your Side", daftar layanan huruf sangat besar, section Philosophy, blok hitam "BROADSHEET CRAFT STUDIO", footer hitam.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Header/navigasi atas: logo "Broadsheet Craft" + "ABOUT US" + "CONTACT".
- Hero: kolase foto bangunan dan billboard, headline "Always on Your Side".
- Daftar layanan: "Broadsheet Craft Prime", "Digital Billboards", "Wallscapes", "Billboards", "Flags", dengan label-label kecil dan strip transit berulang.
- Section Philosophy: "PHILOSOPHY", "Always on", foto persimpangan sibuk.
- Blok hitam: "BROADSHEET CRAFT STUDIO".
- Footer hitam: "CONTACT" sangat besar, teks Jepang, link navigasi, "Instagram", "PRIVACY POLICY", "© 2024 BROADSHEET CRAFT STUDIO INC."

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): latar putih; teks hitam dan abu-abu pucat; blok merah-oranye terang di belakang logo putih "Broadsheet Craft"; footer hitam dengan teks putih.
- Tipografi (dalam kata-kata saja, tanpa nama font): judul serif elegan besar; "Your Side" dalam huruf tulisan tangan; navigasi dan label sans-serif kecil polos.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Logo "Broadsheet Craft" di kiri atas (di atas blok merah-oranye terang).
- Link navigasi: "ABOUT US", "CONTACT".
- Hover "ABOUT US" / "CONTACT": tidak ada perubahan terlihat — §8A baris 4, BELUM.

## §5 Hero

- Latar: kolase foto bangunan dan billboard, termasuk "ARCADE" dan "ARCADE MUSEUM".
- Headline: "Always on Your Side" — "Always" dalam serif elegan besar, "on" kecil, "Your Side" dalam huruf tulisan tangan.
- Intro huruf "Always on Your Side" mencerah/fade-in saat load, tertangkap mid-transition di beberapa load — §8A baris 1, Terverifikasi.
- Kolase hero: tidak ada gerakan terlihat — §8A baris 2, BELUM.

## §6 Section demi section

- Daftar layanan, huruf serif sangat besar abu-abu pucat: "Broadsheet Craft Prime", "Digital Billboards", "Wallscapes", "Billboards", "Flags".
- Label-label kecil: "STREET", "URBAN", "TRANSIT", "STATION", "TRAIN", "BUS", "AIRPORT", "LIMOUSINE", "POP-UP", "PARK", "UNDERPASS", "EVENT".
- Strip transit berulang: "STATION TRAIN BUS AIRPORT LIMOUSINE" — posisi identik di screenshot 3 detik apart — §8A baris 3, BELUM.
- Philosophy: "PHILOSOPHY", "Always on", dan foto persimpangan sibuk dengan "PLAZA 21", "KNITWORKS" dan "THREADS" terlihat, plus "35.0000000° N , 139.0000000° E".
- Blok hitam: "BROADSHEET CRAFT STUDIO".
- Footer hitam: "CONTACT" dalam serif putih sangat besar, teks Jepang, "BACK TO TOP", "HOME", "ABOUT US", "CONTACT", "Instagram", "PRIVACY POLICY", "© 2024 BROADSHEET CRAFT STUDIO INC."

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (urutan atas-bawah):

- "Broadsheet Craft" / "ABOUT US" / "CONTACT"
- "Always on Your Side"
- "ARCADE" / "ARCADE MUSEUM"
- "Broadsheet Craft Prime" / "Digital Billboards" / "Wallscapes" / "Billboards" / "Flags"
- "STREET" / "URBAN" / "TRANSIT" / "STATION" / "TRAIN" / "BUS" / "AIRPORT" / "LIMOUSINE" / "POP-UP" / "PARK" / "UNDERPASS" / "EVENT"
- "STATION TRAIN BUS AIRPORT LIMOUSINE"
- "PHILOSOPHY" / "Always on"
- "PLAZA 21" / "KNITWORKS" / "THREADS" / "35.0000000° N , 139.0000000° E"
- "BROADSHEET CRAFT STUDIO"
- "CONTACT" / "BACK TO TOP" / "HOME" / "ABOUT US" / "CONTACT" / "Instagram" / "PRIVACY POLICY" / "© 2024 BROADSHEET CRAFT STUDIO INC."
- Teks Jepang di footer dan halaman About tidak tertangkap huruf per huruf di screenshot — dibangun sebagai teks Jepang generik yang menandai keberadaannya, lihat §11.
- Halaman kedua About: lihat §9.

## §8 Animasi & Interaksi

- Intro huruf "Always on Your Side" mencerah/fade-in saat load — §8A baris 1, Terverifikasi.
- Kolase hero: tidak ada gerakan terlihat — §8A baris 2, BELUM.
- Strip transit: posisi identik di screenshot 3 detik apart — §8A baris 3, BELUM.
- Hover "ABOUT US" / "CONTACT": tidak ada perubahan terlihat — §8A baris 4, BELUM.
- Section Philosophy: kemunculan scroll-driven — §8A baris 5, BELUM.
- Transisi ke halaman About lewat layar hitam bertuliskan "Broadsheet Craft" — §8A baris 6, BELUM (instant swap antar load).

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Huruf intro "Always on Your Side" | Huruf mencerah/fade-in, tertangkap mid-transition di beberapa load | Terverifikasi | 0,8 detik per huruf, stagger 0,03 detik, ease quart.out (opacity 0→1, x 30→0) | Nilai dari inspeksi terminal (main.js: stagger .03, duration .8, ease quart.out); elemen + efek cocok persis |
| 2 | Load halaman | Kolase hero | Tidak ada gerakan terlihat | BELUM | tidak tercatat | Rotasi gambar splash 4 detik + clip-path 0,7 detik + scale 4 detik hanya terminal-only (kandidat, belum pasti itu kolase hero); JANGAN isi |
| 3 | Tanpa pemicu | Strip transit "STATION TRAIN BUS AIRPORT LIMOUSINE" | Posisi identik di screenshot 3 detik apart | BELUM | tidak tercatat | Tidak ada marquee/keyframes/animation pada strip transit di CSS; statis |
| 4 | Hover | Link "ABOUT US" / "CONTACT" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Hanya transition color .3s generik di CSS, tidak terpetakan ke link nav spesifik |
| 5 | Scroll | Section Philosophy | Kemunculan scroll-driven | BELUM | tidak tercatat | Pola reveal on-scroll (stagger 0,03 / 0,8 detik) hanya terminal-only (kandidat, belum pasti section Philosophy); JANGAN isi |
| 6 | Klik ke About | Transisi halaman lewat layar hitam "Broadsheet Craft" | Instant swap antar load | BELUM | tidak tercatat | Tirai tampil/hilang via class display:none tanpa transition; blink logo .75s adalah kedip logo, bukan durasi transisi halaman |

Terverifikasi: 1 animasi. BELUM: 5 animasi.

## §9 Halaman Kedua

- Halaman kedua: https://broadsheetcraft.example — INTERNAL (domain sama). Dibangun sebagai view di file yang sama.
- Isi teramati: "We are Broadsheet Craft", teks Jepang, baris Inggris yang diawali "A dedicated team of professionals…", dan menu Jepang vertikal di sisi kanan.
- Baris Inggris "A dedicated team of professionals…" terpotong di screenshot — JANGAN dilengkapi; dibangun apa adanya dengan potongan yang sama.
- Teks Jepang halaman About tidak tertangkap huruf per huruf — dibangun sebagai teks Jepang generik yang menandai keberadaannya, lihat §11.

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Intro "Always on Your Side" dibangun dengan fade-in huruf saat load (0,8 detik per huruf, stagger 0,03 detik, ease quart.out — nilai Terverifikasi §8A baris 1).
- Area putih kosong besar antara section Philosophy dan blok hitam saat scroll naik dari footer: TIDAK direplika — penyebab tidak tercatat, tidak ada mekanisme yang terukur; build menampilkan section berurutan tanpa celah kosong.
- Load 2 mempertahankan posisi scroll setelah kembali dari About (pertama menampilkan daftar layanan, bukan hero): TIDAK direplika — build selalu menampilkan dari atas saat pindah view.
- Kolase hero dibangun sebagai placeholder [GAMBAR] + label (foto bangunan/billboard, "ARCADE", "ARCADE MUSEUM") — satu file, tanpa aset eksternal.
- Foto persimpangan Philosophy dibangun sebagai placeholder [GAMBAR] + label ("PLAZA 21", "KNITWORKS", "THREADS").
- Teks Jepang di footer dan halaman About tidak tertangkap huruf per huruf di screenshot — dibangun sebagai teks Jepang generik penanda, bukan salinan isi asli.
- Strip transit dibangun STATIS (posisi tetap), sesuai observasi — §8A baris 3, BELUM.
- Transisi halaman lewat layar hitam dibangun sebagai instant swap antar view (tanpa layar hitam berdurasi) — §8A baris 6, BELUM.
- Tidak ada stand-in berdurasi lain di build — semua Durasi §8A lain "tidak tercatat".
- Cek silang curl parent: homepage HTTP 200, 227.733 B, "Broadsheet Craft" 6× — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Tidak ada banner cookie, strip, modal, atau teks cookie yang terlihat di screenshot mana pun.
- Link privasi terlihat di footer: "PRIVACY POLICY".
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:15 local time (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 227.733 byte. CSS: 1 file (`/assets/style.css`, 75.086 byte / 75.087 karakter). JS utama: `/assets/main.js` (210.723 byte, bundle situs + Swiper, dibedah untuk durasi intro — relevan karena durasi reveal huruf ada di JS, bukan di CSS).

- Font: `a display serif` (serif, judul "Always" + footer CONTACT) + `a Japanese sans` / `a Japanese system sans` (teks Jepang/body) + `a condensed sans` (label/nav). Sumber: a web font service `css2?family=(display serif, Japanese sans, condensed sans)` di HTML + `font-family` di style.css. Tidak ada file woff2 lokal (font dari a web font service).
- Warna token (hex tersering di style.css): `#f9f8f7` (18×, latar terang), `#262626` (16×, teks/tirai hitam), `#7d7d7d` (13×, abu-abu), `#fffefa` (11×), `#dc0000` (10×, merah blok logo), `#9d9d9d`, `#e0e0e0`. Tirai hitam `.c-curtain` = `#262626`; splash = `#000`.
- Durasi & easing (style.css): `transition:opacity .3s` / `.3s ease-out` / `.3s cubic-bezier(.33,1,.68,1)`; `transition:transform .75s cubic-bezier(.33,1,.68,1)` dan `.75s ease-in-out`; `transition:transform 1.2s cubic-bezier(.45,0,.55,1)` / `1.2s ease-in-out`; `transition:transform 2s ease-out`; `transition:transform 3s ease-out`; `transition:transform 3s,opacity 1s ease-in-out`; `transition:opacity .15s cubic-bezier(.22,1,.36,1)`; `transition:opacity .35s ease-in-out` (0,35 detik, BUKAN 35 detik); `transition:opacity .6s`; `transition:transform .25s ease-out`; `transition:transform .4s cubic-bezier(.26,.67,.55,.98)`; `transition:background-size .3s cubic-bezier(.26,.67,.55,.98)`; `transition:clip-path .7s ease-out`; `transition:grid-template-rows .4s ease-out`; `transition:scale 4s ease-out`. Keyframes: `blink-curtain-logo` (`.75s ease-in-out infinite alternate`), `dot-hover` (`.5s ease-in-out forwards`), `swiper-preloader-spin` (1s linear infinite, library Swiper). Easing tersering: `ease-out` (13×), `ease-in-out` (8×), `cubic-bezier(.26,.67,.55,.98)` (4×).
- Splash / intro (style.css + main.js): `.c-splash` fixed, `background-color:#000`. Tagline: `._rail` `opacity:.2`; `._progress` `clip-path:inset(0 100% 0 0)`. Gambar splash: `.c-splash__image.--running` `clip-path:inset(0)`, `transition:clip-path .7s ease-out`; img di dalamnya `transition:scale 4s ease-out` (scale 1.1 → 1). `.c-splash__bg.--running` `transition:opacity .3s ease-out`. Tirai halaman (`.c-curtain`, `#262626`): logo `animation:blink-curtain-logo .75s ease-in-out infinite alternate`; tampil/hilang lewat class `.--hidden` (`display:none`, tanpa transition).
- JS intro (main.js, komponen splash — refs `tagline` + `image`): huruf tagline dibungkus `<span class="_c" style="opacity: 0">` lalu dianimasikan `opacity:1, x:0` dengan `duration:.8`, `stagger:.03`, `ease:"quart.out"` (panggilan `l({stagger:.03,duration:.8})`; default helper `duration:.3, stagger:.03`). Gambar splash berganti tiap `setInterval(..., 4e3)` = **4000 ms = 4 detik**. Reveal on-scroll (IntersectionObserver, `rootMargin:"0px 0px -25% 0px"`) memakai pola yang sama (`stagger:.03, duration:.8`) di beberapa section.
- Breakpoint: `@media not (min-width: 835px)` (221×, mobile < 835px), `@media (max-width: 1023px)` (8×), `@media (min-width: 600px) and (max-width: 834px)` (5×), `@media (min-width: 835px)` (1×), `@media (hover: hover)` (10×), `@media (prefers-reduced-motion: no-preference)` (2×).
- Radius & ukuran teks: radius hampir tidak dipakai (`100%`/`50%`/`0` saja). `font-size` tersering: `1.4rem` (34×), `1.2rem` (31×), `1.6rem` (17×), `1.5rem` (13×); besar: `11rem` (5×), `9rem` (5×), `7.2rem` (5×), `6.2rem` (6×), `15rem` (1×). Basis: `html{--naive-font-size:.78125vw}` (desktop; 1rem = 10px pada viewport 1280px), mobile `calc(10 / 375 * 100vw)` maks 16px. Jadi `11rem` ≈ 110px, `6.2rem` ≈ 62px pada 1280px.
- H1: `<h1 class="c-pageHeader__title">` berisi logo `<img src="/assets/images/logo.svg" width="90" height="23" alt="Broadsheet Craft">` — bukan teks; tidak ada font-size H1. Hover logo: `.c-pageHeader__title>a{transition:opacity .3s}`, hover `opacity:.7`.
- Container/grid: tidak ada class `max-w`/grid Tailwind; layout memakai `calc(100vw - var(--scrollbar-width))` untuk splash dan grid internal `grid-template-columns:1fr auto` (1×).
- CATATAN PEMETAAN §8A:
  - r1 huruf intro "Always on Your Side" fade-in saat load — TERPETAKAN. Nilai: **durasi 0,8 detik per huruf, stagger 0,03 detik, ease quart.out** (main.js: `l({stagger:.03,duration:.8})` pada tagline splash; helper menganimasikan `opacity:0→1, x:30→0`). Pendukung CSS: `._rail` opacity .2 + `._progress` clip-path (mekanisme mencerah huruf). Elemen + efek cocok persis dengan baris ini.
  - r2 kolase hero — Kandidat (kecocokan belum pasti, tetap BELUM). Gambar splash (kolase foto) berganti tiap **4 detik** (`setInterval 4e3`, main.js) dengan `clip-path .7s ease-out` + `scale 4s ease-out` (style.css). Tapi observasi melihat kolase hero tanpa gerakan — kemungkinan rotasi 4 detik hanya terjadi selama splash intro, bukan pada hero menetap. Nilai terminal-only sampai parent memastikan.
  - r3 strip transit — BELUM — nilai terminal-only, JANGAN isi §8A. Tidak ada marquee/keyframes/animation pada strip transit di CSS (hanya `.c-offerCategory__item.--transit` + label `font-size:10rem` desktop / `4.8rem` mobile, statis). Konsisten dengan posisi identik antar screenshot.
  - r4 hover "ABOUT US" / "CONTACT" — BELUM — nilai terminal-only, JANGAN isi §8A. Ada `transition:color .3s` generik di style.css, tapi tidak terpetakan ke link nav spesifik; tidak ada nilai hover yang pasti untuk elemen ini.
  - r5 Philosophy scroll-driven — Kandidat (kecocokan belum pasti, tetap BELUM). Reveal on-scroll di main.js memakai pola `stagger:.03, duration:.8, ease quart.out` (IntersectionObserver `rootMargin -25%`) di beberapa section (mis. komponen `StrengthEntry`); belum pasti pola itu yang dipakai section Philosophy. Nilai terminal-only.
  - r6 transisi halaman lewat layar hitam — BELUM — nilai terminal-only, JANGAN isi §8A. Tirai `.c-curtain` (`#262626`) tampil/hilang via class `.--hidden` (`display:none`) tanpa transition; satu-satunya durasi terkait adalah blink logo `.75s ease-in-out infinite alternate` (kedip logo, bukan durasi transisi halaman). Tidak ada durasi transisi halaman yang terukur.
- Fill: r1 saja — 0,8 detik per huruf, stagger 0,03 detik, ease quart.out. Semua Durasi §8A lain tetap "tidak tercatat".

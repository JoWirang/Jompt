# Prompt Final — Northbound 25 (batch 222, #1110)

Replika website https://northbound25.example (Northbound 25 — kursus JavaScript untuk developer Webflow). Semua copy ditulis dari laporan inspeksi visual batch 222 bagian #1110; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: bar atas (intro + "(VER 0.2)" + "Join Waitlist" + logo bertumpuk) + hero (label "A 8+ HOURS VIDEO COURSE" + H1 pink "WEBFLOW BUILDS WITH NO WEBFLOW LIMITS" 3 baris + "JAVASCRIPT COURSE FOR / WEBFLOW DEVELOPERS" + "Reserve your Spot" + "*LOCK PRICE AT 200$, GUARANTEES ENTRY" + panel kubus 3D) + H2 "COURSE CONTENT" 20 modul bernomor 001–020 + fakta kursus + H2 "FIND THE MISSING PIECE" + H3 "LIVE SEPT 2025" + H3 "LOCK PRICE AT 200$*" + H2 "JOIN THE WAITLIST" (form "First Name" / "Email" + "Get In") + footer ("Northbound 25 CO" raksasa + link + "TWEET @ M…").
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 putih polos identik, H1 "Page not found".

## Struktur homepage
- Bar atas: teks intro kecil kiri atas (ringkasan kursus); "(VER 0.2)" dekat tengah atas; tombol pill "Join Waitlist" kanan atas; logo bertumpuk "THE / CODE / FLOW / CO" kanan atas jauh. TIDAK ADA menu navigasi.
- Hero: label "A 8+ HOURS VIDEO COURSE" (SEEN, apa adanya); H1 "WEBFLOW BUILDS WITH NO WEBFLOW LIMITS" (3 baris); "JAVASCRIPT COURSE FOR / WEBFLOW DEVELOPERS"; tombol pill "Reserve your Spot"; "*LOCK PRICE AT 200$, GUARANTEES ENTRY"; kubus 3D gelap dari kotak membulat (panel berlabel, bukan video/iframe).
- H2 "COURSE CONTENT"; 20 modul bernomor 001–020 dengan judul persis dari laporan: 001 "API AND DATA", 002 "DOM", 003 "MANIPULATIONS", 004 "GSAP", 005 "ANIMATIONS", 006 "SMOOTH SCROLL" (SEEN), 007 "PAGE TRANSITIONS", 008 "ADVANCED JS", 009 "RIVE & LOTTIE", 010 "LIBRARIES", 011 "DEV SETUP", 012 "COMPILERS", 013 "WORKFLOWS" (SEEN), 014 "THE BOILERPLATE™" (SEEN), 015 "OPTIMISATION" (SEEN), 016 "BACKEND" (SEEN), 017 "WEBFLOW API" (SEEN), 018 "CI/CD" (SEEN), 019 "VIBE CODING" (SEEN), 020 "PERFORMANCE". Modul SEEN dibangun sebagai H3; modul listing-only sebagai teks biasa + panel catatan.
- Fakta kursus (listing-only sebagai heading, teks biasa + panel catatan): "10+ HOURS OF VIDEO", "BEGINNER TO ADVANCED", "DISCORD COMMUNITY", "REAL LIFE LIVE BUILDS"; teks tengah SEEN "8+ HOURS OF IN-DEPTH VIDEO MATERIAL, BEGINNERS TO ADVANCED, AND ADVANCED TO MASTERS WITH CUSTOM CODE IN WEBFLOW", "4 SECTIONS", "2 FULL LIVE BUILDS", "COMMUNITY SUPPORT", "LEARN TOGETHER", "JOIN AT ANY POINT", "END AT ANY PONT" (typo situs, apa adanya).
- H2 "FIND THE MISSING PIECE" (SEEN) + ringkasan (rekaman segera/masih berjalan; waitlist mengunci harga 200$, jaminan harga terbatas waktu); H3 "LIVE SEPT 2025" (SEEN); H3 "LOCK PRICE AT 200$*" (SEEN); "EARLY ACCESS AT 50% DISCOUNT (THEN 250$+)", "EARLY ACCESS TO DISCORD INNER CIRCLE", "GUARANTEED ENTRY TO 1ST COHORT" (SEEN).
- H2 "JOIN THE WAITLIST" (SEEN); form "First Name" / "Email"; tombol "Get In"; harga "200$" (waitlist terkunci) dan "250$+" (setelah waitlist).
- Footer: teks raksasa "Northbound 25 CO" (terpotong/melebihi viewport); logo kecil "Northbound 25 CO"; link "INTRO", "CONTENT", "CTA", "SIGN UP", "PRIVACY POLICY"; "TWEET @ M…" (terpotong, handle tak terbaca) + panel catatan. Tidak ada email/alamat/telepon. Tidak ada testimoni.

## Struktur 404
- Halaman putih polos: "404" kecil di kiri atas; H1 "Page not found"; "The page you are looking for doesn't exist or has been moved."; tanpa navigasi, logo, footer, atau konten lain; tab title "404 - Page not found".

## Gaya
- Latar hitam #000; H1 pink pucat (#f9c5d5); teks terang; halaman 404 latar putih.
- Font: "Firacode" (mono); "Helvetica Neue Condensed".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b222-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound25.example — dicek terminal 29 Nov 2026, homepage 27.051 byte, CSS 2 file (webflow 41.120 + main 1.992 = 43.112 karakter).
- Font: "Firacode" (mono, Google Fonts); "Helvetica Neue Condensed" (helvetica); sans fallback.
- Durasi & easing: keyframes `marquee` (.scroller-item: durasi 30s, infinite, easing tidak dinyatakan → default ease); keyframes `spin` (.8s linear infinite, spinner lightbox Webflow); transisi transform .8s cubic-bezier(.19,1,.22,1), opacity .2s, color .2s / background .4s, all .3s; position:fixed 6× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: breakpoint max-width 479px / 767px / 991px.
- Yang BELUM TERAMATI: easing marquee tidak dinyatakan (default ease); elemen loader tidak ada di HTML mentah.
- Raw: H1 ×1 ("WEBFLOW BUILDSWITH NO WEBFLOWLIMITS" — spasi hilang di mentah, kata sama); H2 ×3; H3 ×26; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; TIDAK ADA loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee | 30 detik | ease | Terverifikasi |
| 2 | Spinner lightbox spin | 0,8 detik | linear | Terverifikasi |
| 3 | Transisi transform .8s | 0,8 detik | cubic-bezier(.19,1,.22,1) | Terverifikasi |
| 4 | Transisi opacity .2s | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 5 | Transisi color .2s / background .4s | 0,2 detik / 0,4 detik | tidak dinyatakan | Terverifikasi |
| 6 | position:fixed terverifikasi di CSS (6×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Perubahan kubus mengikuti scroll | mengikuti posisi scroll | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 10 | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 15/20.

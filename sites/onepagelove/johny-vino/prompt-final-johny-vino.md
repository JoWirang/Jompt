# Prompt Final — Harbor Craft 88 (batch 210, #1048)

Replika website https://harborcraft88.example (Harbor Craft 88 Portfolio — Apple HI Designer). Semua copy ditulis dari laporan inspeksi visual batch 210 bagian #1048; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: header, hero, Across Products, Interaction Library, Thinking in Motion (teks biasa), Sharing the Craft, Kind Words (nama saja), After Hours, footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 situs yang sama: H1 "404" + "This page could not be found on harborcraft88.example." + tautan "← Back to the homepage".

## Struktur homepage
- Header: "MENU" kiri, logo "Harbor Craft 88" tengah, tombol ikon matahari kanan (JS toggle light-mode).
- H1 "Humanize Design" (outline titik); H2 "Human Interface Designer at Apple"; ringkasan intro (9+ tahun, 25+ proyek, Apple Maps); ringkasan Apple/Maps (iPhone, iPad, Mac, Watch, CarPlay, Vision Pro); "Maps are more than routes—they are stories. And I'm the storyteller."
- H2 "Across Products, Across the Globe." + ringkasan (Adobe, Samsung, Meta); panel preview "Interaction Library" + tile SHOPPING, FOCUS, MAP.
- "Thinking in Motion" sebagai teks biasa + panel catatan (listing-only, BUKAN H2); 4 tombol "Play video" berlabel.
- H2 "Sharing the Craft" + H3 "Mobile App and Motion Design Workshop", "Adobe Live — A Designer's Portfolio Talk", "Featured in a Book — Interaction Design Principles", "Interaction Design Workshop — Designing for Play"; "FEDC Taiwan Talk — The Interface Behind Maps" sebagai teks biasa + panel catatan (listing-only, BUKAN H3).
- H2 "Kind Words" + 8 nama listing-only (Michael J, Ashish C, Alex F, Dan D, Kailash M, Ashfaq U, Kunal S, Prashant S) + panel catatan "quote text not verified".
- H2 "After Hours: Volleyball, Camera, and Gardening" + H3 "Volleyball", "Photography", "Favorites", "Well Made".
- Footer: "MESSAGE ME", "hello@harborcraft88.example", "CLICK TO COPY" (JS menyalin email), sosial LINKEDIN, INSTAGRAM, DRIBBBLE, MEDIUM, YOUTUBE, X, "© 2015–2026 Johnyvino. All rights reserved."

## Gaya
- Latar hitam + pola titik putih; teks putih.
- Font: "Harbor Craft 88 Text", "Harbor Craft 88 Mono", "SF Pro Text", Arial, sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b210-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft88.example — dicek terminal 29 Nov 2026, homepage 60.747 byte, CSS 2 file (bundle.css 48.584 byte + reduced-motion.css 518 byte), total 49.088 karakter; 1 blok inline `<style>` (margin/padding/overflow-x: clip, tanpa nilai animasi).
- Font: "Harbor Craft 88 Text", "Harbor Craft 88 Mono", "SF Pro Text", Arial, sans-serif.
- Warna token: tidak tercatat (tidak ada token warna kustom yang diekstrak).
- Durasi & easing: drawSignature 3s cubic-bezier(0.4,0,0.2,1) forwards; tooltip-appear 0.4s ease 2s forwards + tooltip-pulse 2s ease-in-out 2.4s infinite; dotAppear 0.15s ease forwards; galleryFadeIn 0.2s ease; galleryImgIn 0.25s ease; transisi tersering 0.2s ease (6×), 0.3s, 0.18s, 0.5s cubic-bezier(0.23,1,0.32,1), opacity 0.8s ease, opacity 1.5s ease; variabel --duration-fast 0.2s, --duration-base 0.4s, --duration-slow 0.6s; --ease-bounce cubic-bezier(0.23,1,0.32,1), --ease-out cubic-bezier(0.4,0,0.2,1), --ease-spring cubic-bezier(0.34,1.56,0.64,1); easing tersering ease (47×), linear (16×).
- Keyframes: dotAppear, drawSignature, galleryFadeIn, galleryImgIn, tooltip-appear, tooltip-pulse.
- Layout & mobile: class desktop-only/mobile-only (tanpa breakpoint px eksplisit yang diekstrak); `overflow-x: clip` di html/body.
- Yang BELUM TERAMATI: durasi gerakan yang terkonfirmasi dari screenshot diam (pola titik hero dan thumbnail statis di screenshot).
- Raw: 8 `<video>` (autoplay muted loop) vs 0 listing; 25 `<img>`; 0 `<iframe>`; 0 literal "USD". H1 mentah sama dengan listing.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Signature draw (drawSignature 3s cubic-bezier(0.4,0,0.2,1) forwards) | 3 detik | cubic-bezier(0.4,0,0.2,1) | Terverifikasi |
| 2 | Tooltip appear + pulse (0.4s ease 2s forwards; 2s ease-in-out 2.4s infinite) | 0,4 detik (delay 2 detik) + 2 detik | ease + ease-in-out infinite | Terverifikasi |
| 3 | Dot appear (0.15s ease forwards) | 0,15 detik | ease | Terverifikasi |
| 4 | Gallery fade-in / image-in (0.2s ease / 0.25s ease) | 0,2 detik / 0,25 detik | ease | Terverifikasi |
| 5 | Transisi hover/link tersering 0,2s | 0,2 detik | ease | Terverifikasi |
| 6 | Transisi transform/box-shadow 0,5s (var --ease-bounce) | 0,5 detik | cubic-bezier(0.23,1,0.32,1) | Terverifikasi |
| 7 | Transisi opacity 0,8s | 0,8 detik | ease | Terverifikasi |
| 8 | Transisi opacity 1,5s | 1,5 detik | ease | Terverifikasi |
| 9 | 8 <video> di HTML mentah (autoplay muted loop) | 8 <video> di HTML mentah (autoplay, muted, loop) | 8 <video> di HTML mentah (autoplay, muted, loop) | Terverifikasi |
| 10 | Tidak ada @harborcraft88 lain selain 6 yang terukur (terverifikasi) | tidak ada @harborcraft88 lain di CSS | tidak ada @harborcraft88 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

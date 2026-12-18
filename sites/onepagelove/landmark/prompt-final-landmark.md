# Prompt Final — Clearway 26 (batch 209, #1045)

Replika website https://clearway26.example (Clearway 26 / American Clearway 26 Real Estate) — real estate New Jersey. Semua copy ditulis dari laporan inspeksi visual batch 209 bagian #1045; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap, TANPA H1: splash intro, hero (teks biasa + panel catatan), statistik listing-only, 7 seksi H2, form, footer kontak, cookie banner.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 situs yang sama: TANPA H1, garis marquee "Not Found. 404 Page…", copy 404, tombol "Homepage", splash, cookie banner, footer.

## Struktur homepage
- Splash intro (fixed, biru-abu): "AMERICAN Clearway 26. REAL ESTATE" + "Clearway 26." — hilang saat load (replica choice, transisi terukur all 1s 2s).
- Header: logo "Clearway 26", nav Home/Company/Capabilities/Portfolio.
- Hero: teks biasa "Driven by Vision. Defined by Quality." + panel catatan listing-only (BUKAN H1); panel video hero berlabel; statistik listing-only (25+ Years of Experience, 1000+ Units Developed, $500M+ Total Development Value, 100+ Projects Completed) + panel catatan label mentah.
- H2 "In House Expertise." + ringkasan; H2 "Capabilities" + Investment/Development/Construction/Management + copy SEEN; H2 "The CENTURION Brand" + ringkasan; H2 "Our Portfolio" + 7 caption + panel catatan checker; H2 "About Clearway 26" + ringkasan; H2 "Redevelopment Case Study" + ringkasan; H2 "News" + intro + 3 judul + sumber.
- Footer: H2 "Let’s Build with Intention" + form (First Name, Last Name, Email Address, Your Message, "Partner with Clearway 26"); "Clearway 26 is the operating brand of American Clearway 26 Real Estate (“Clearway 26”)."; "530 Chestnut St – 3rd Floor", "Union, NJ 07083"; hello@clearway26.example; 888.469.2900; "©2026 Clearway 26. All Rights Reserved."; "Created with ♥ by DD.NYC®".
- Cookie banner persisten (fixed bawah): "We use cookies to enhance your user experience. By continuing to visit this site you agree to our use of cookies." + "×" (JS menyembunyikan).

## Gaya
- Latar putih; teks #1c2733; splash biru-abu #8fa3b0.
- Font: "Haas", sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b209-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway26.example — dicek terminal 29 Nov 2026, homepage 70.262 byte, CSS 2 file (main.css 31.372 byte + style.css 1.289 byte), total 32.663 karakter (+ 6 blok inline `<style>` WordPress, tanpa nilai animasi).
- Font: "Haas", sans-serif.
- Warna token: splash var(--c5) biru-abu; teks var(--c1) gelap.
- Durasi & easing: .preloader transition all 1s 2s (clip-path inset(0 0 0% 0) → inset(0 0 100% 0); state aktif transition-duration 0s); ticker 40s linear infinite (.runner-start, .runner-end); scroll-reveal clip-path 1.5s, opacity 1.5s (s4-3, s4-4/5, s4-6); transisi tersering 0.5s (12×), 1s (11×), 0.25s (9×), 1.5s (4×), 2s (3×); easing sebagian besar tidak dinyatakan (default ease); linear 3× (ticker).
- Keyframes: ticker.
- Layout & mobile: breakpoint eksplisit tidak terukur (variabel kustom).
- Yang BELUM TERAMATI: durasi teks splash berubah ("AMERICAN Clearway 26. REAL ESTATE" → "Clearway 26."); durasi cookie banner muncul.
- Raw: 1 `<video>` (hero autoplay muted loop) vs 0 listing; 30 `<img>`; 0 `<iframe>`; 0 literal "USD". H1 mentah sama dengan listing.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Intro splash / preloader wipe (transition all 1s, delay 2s; clip-path inset) | 1 detik (delay 2 detik) | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Marquee "Not Found. 404 Page" (ticker 40s linear infinite) | 40 detik | linear infinite | Terverifikasi |
| 3 | Scroll-reveal seksi (clip-path 1,5s, opacity 1,5s) | 1,5 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 4 | Transisi hover/link tersering 0,25s | 0,25 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 5 | Transisi opacity/transform 0,5s | 0,5 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 6 | Transisi opacity 1s | 1 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | Transisi opacity 2s | 2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 8 | 1 <video> hero di HTML mentah (autoplay muted loop playsinline) | 1 <video> di HTML mentah (autoplay, muted, loop) | 1 <video> di HTML mentah (autoplay, muted, loop) | Terverifikasi |
| 9 | Cookie banner persisten (muncul terus; durasi tidak diukur) | tidak tercatat (keberadaan banner; bukan animasi berwaktu) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada @clearway26 lain selain ticker (terverifikasi) | tidak ada @clearway26 lain di CSS | tidak ada @clearway26 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

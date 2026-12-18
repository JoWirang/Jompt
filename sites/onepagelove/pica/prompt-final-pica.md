# Prompt Final — Vespera 16 (batch 218, #1088)

Replika website https://vespera16.example (Vespera 16 — MacOS font management app). Semua copy ditulis dari laporan inspeksi visual batch 218 bagian #1088; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: wordmark + hero + panel screenshot aplikasi.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + H2 "This page could not be found.").

## Struktur homepage
- Latar hitam; wordmark "Vespera 16" (kiri atas); tombol pill hitam "DOWNLOAD" (kanan atas).
- "FONT MANAGEMENT," / "REIMAGINED." (dua baris); H1 "A beautiful home for all your fonts." (SATU-SATUNYA heading); "Search. Organise. Activate."; "CREATED WITH CARE BY JOSH PUCKETT"; tombol pill "DOWNLOAD" kedua.
- Panel screenshot aplikasi: daftar "All Fonts" + preview "Aa" besar; zoom scroll-driven (JS).
- TANPA footer; TANPA harga/testimoni/email.

## Gaya
- Latar hitam; teks putih; tombol pill hitam.
- Font: tidak tercatat (var(--font-sans) tidak terurai — fallback sistem).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b218-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera16.example — dicek terminal 29 Nov 2026, homepage 18.813 byte, CSS 1 file (3.687 karakter).
- Font: tidak tercatat (var(--font-sans) / var(--font-mono) tidak terurai di CSS/HTML).
- Warna token: latar hitam; teks putih.
- Durasi & easing: 1 keyframe keyfx-burst, animasi 2.2s forwards, cubic-bezier(.175,.885,.32,1.275) di 0%, scale .6→1→1.05; transisi opacity .15s ease; .keyfx position:fixed; .hero-wrap position:absolute.
- Layout & mobile: breakpoint 640px / 641–1199px; border-radius 8px; font-size 10px / 16px; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi scroll-restore saat reload; durasi zoom scroll-driven (mekanisme terverifikasi di browser, durasi tidak tercatat); font.
- Raw: 1 H1 ("Better font management for MacOS" — berbeda dari browser, build mengikuti browser); 0 H2; 0 H3; 1 tag `<video>` (pica-demo.mp4, autoplay loop muted, poster pica-poster.jpg — tidak ada di listing); 0 `<iframe>`; 0 `<img>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Keyframe keyfx-burst (scale .6→1→1.05) | 2,2 detik | cubic-bezier(.175,.885,.32,1.275) | Terverifikasi |
| 2 | Transisi opacity .15s | 0,15 detik | ease | Terverifikasi |
| 3 | .keyfx position:fixed | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | Zoom scroll-driven (screenshot membesar saat scroll) | scroll-driven (durasi tidak tercatat) | tidak tercatat | Terverifikasi |
| 5 | 1 `<video>` di HTML mentah (pica-demo.mp4, autoplay loop muted) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 6 | .hero-wrap position:absolute | position:absolute (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Reload kembali ke hero (scroll-restore) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | Tidak ada H2–H6 di HTML mentah | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Font tidak tercatat (var tidak terurai) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

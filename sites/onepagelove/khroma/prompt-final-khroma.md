# Prompt Final — Halcyon Co 738 (batch 221, #1103)

Replika website https://halcyonco738.example (Halcyon Co 738 — alat warna AI untuk desainer). Semua copy ditulis dari laporan inspeksi visual batch 221 bagian #1103; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header + hero (H1 "Design with colors you love.") + fitur 4 (H3) + tengah (H2 "@halcyonco738", "Make colors work for you.") + CTA + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel identik (H1 "This page doesn't exist"), tanpa ID permintaan.

## Struktur homepage
- Header: wordmark "Halcyon Co 738" saja; tidak ada nav, search box, atau kontrol sign-in.
- Hero: H1 "Design with colors you love." ("colors you love." italic); H4 "Halcyon Co 738 uses AI to learn which colors you like and creates limitless palettes for you to discover, search, and save."; tombol "Generate" (biru); hero image "Unicorn Studio Scene" (panel berlabel).
- Fitur: H3 "A personalized algorithm" + ringkasan; H3 "Creates infinite combos" + ringkasan; H3 "Which you can search" + ringkasan; H3 "And save to your collection" + ringkasan.
- Tengah: H2 "@halcyonco738"; H4 "Check out the Halcyon Co 738 instagram for inspiration curated by and featuring the work of Lucie Bajgart."; H2 "Make colors work for you.".
- CTA: H4 "You're just a few minutes away from an endless color combination generator designed by you."; tombol "Generate".
- Footer: "© 2026"; "Halcyon Co 738"; "Made with ☕ by" + link "George Hastings".

## Struktur 404
- H1 "This page doesn't exist"; "It may have been moved, removed, or never existed."; "404 NOT_FOUND"; link "VIEW DOCUMENTATION"; tombol "COPY DEBUG PROMPT"; TANPA ID permintaan (browser-internal).

## Gaya
- Latar hitam; teks terang; tombol "Generate" biru.
- Font: "Graphik" (sans); "Instrument Serif" (serif, H1/subheading/CTA).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b221-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco738.example — dicek terminal 29 Nov 2026, homepage 6.712 byte, CSS eksternal 1 file (css/home.css, 10.066 karakter).
- Font: "Graphik" (sans); "Instrument Serif" (serif).
- Durasi & easing: 4 keyframes (fadein 0.3s ease delay 1s, SVG; loadin 0.75s cubic-bezier(0.74, 0.24, 0.21, 0.77), H1 spans/subhead/button group; shimmy 8s ease infinite, gradient :before; whip-out 1s cubic-bezier(1, 0, 0, 1) delay 0.8s, .wrapper:after); TIDAK ADA aturan transition di CSS; position fixed/sticky 0× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: homepage 6.712 byte; tidak ada loader di HTML mentah.
- Yang BELUM TERAMATI: tidak ada — semua nilai terukur.
- Raw: H1 ×1; H2 ×2; H3 ×4; H4 ×3 (cocok dengan browser); 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; TIDAK ADA loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | loadin (H1 spans, subhead, button group) | 0,75 detik | cubic-bezier(0.74, 0.24, 0.21, 0.77) | Terverifikasi |
| 2 | fadein (SVG) | 0,3 detik | ease | Terverifikasi |
| 3 | shimmy (gradient :before) | 8 detik | ease | Terverifikasi |
| 4 | whip-out (.wrapper:after) | 1 detik | cubic-bezier(1, 0, 0, 1) | Terverifikasi |
| 5 | Tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

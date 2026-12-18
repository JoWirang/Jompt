# Prompt Final — Harbor Craft 74 (batch 217, #1084)

Replika website https://harborcraft74.example (Harbor Craft 74 — net worth tracker & financial independence dashboard Kanada). Semua copy ditulis dari laporan inspeksi visual batch 217 bagian #1084; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: nav fixed + hero H1 + How it works + kalkulator (demo) + Go beyond the spreadsheet + Retire by + FAQ + CTA + footer.
- `pricing.html`, `contact.html`, `careers.html` — halaman Netlify 404 yang sama (H1 "Page not found"); `about.html` — halaman about asli; `blog.html` — halaman blog asli.

## Struktur homepage
- Nav: "Harbor Craft 74" / "How it works" / "Calculator" / "Features" / "FAQ" / "Sign in" / "Start free".
- Eyebrow "Find your financial independence date —"; H1 "When will you reach financial independence?"; "A transparent FI date based on the assumptions you choose. Adjust your inputs, compare scenarios, and see how each choice shapes your path."; tombol "Start free" / "See how it works" / "Try the calculator" / "Create your account"; panel grafik "Projected assets over time" (panel gelap sebagian besar kosong → panel + catatan).
- H2 "How it works"; H3 "Connect your accounts" / "Tell Harbor Craft 74 what matters" / "See your Harbor Craft 74 Date" (dengan copy masing-masing).
- H2 "Run the numbers before you commit"; kalkulator demo: "Current net worth" "$500,000", "Monthly savings" "$8,000", "Annual return" "7%", "Safe withdrawal rate" "4%", "Your FI target" "$2,400,000", "Estimated Harbor Craft 74 Date" "Oct 2047", "You’re 21 years away".
- H2 "Go beyond the spreadsheet"; H3 "A clear number, not a vague feeling" / "A plan that keeps up with life" / "Built for real Canadian finances".
- H2 "Retire by"; H3 "65", "Retire by 60", "Retire by 55", "Retire by 50".
- H2 "Frequently asked questions"; 6 pertanyaan H3 (jawaban "Answer not recorded").
- H2 "Know your Harbor Craft 74 Date."; "Join Harbor Craft 74 free today and see your path to financial independence — no credit card required."
- Footer: "Harbor Craft 74 helps Canadians track net worth, understand their FI number, and build a clear plan for financial independence."; grup Product / Company / Legal; "© 2025 Harbor Craft 74 Financial Technologies Inc. All rights reserved."; "Made with ♥ in Canada"; "English".

## Gaya
- Latar putih; navy #0d1b2e; aksen #5264c8; hijau #139c70.
- Font: "Inter", "Playfair Display".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b217-base` tepat 1× di style.css.
- "Made with ♥ in Canada" dibangun dengan entitas `&hearts;`.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft74.example — dicek terminal 29 Nov 2026, homepage 41.189 byte, CSS 1 file (css/style.css, 52.664 karakter), total 52.665 karakter.
- Font: "Inter", "Playfair Display", ui-monospace / "SF Mono" / Menlo.
- Warna token: --navy #0D1B2E; --navy-mid #152436; --navy-light #1E3250; --white #FFFFFF; --off-white #F4F6F8; aksen #5264c8; hijau #139c70.
- Durasi & easing: fadeUp 0.8s 0.1s forwards; fadeUp 0.9s (delay 0.25/0.4/0.55s) forwards; transisi tersering color 0.2s (6×); width 80ms linear / 280ms ease; opacity/transform 0.7s ease; transform/opacity 0.3s; background/border-color 0.4s.
- Layout & mobile: nav position:fixed (top:0, left:0, right:0, z-index:100, padding 24px 56px); hero min-height:100vh, padding 140px 56px; breakpoint max-width 1024px / 900px / 640px / 480px / 375px; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi panel chart hero yang kosong; durasi slider/input kalkulator.
- Raw: H1 "Find your financial independence date." (BERBEDA dari H1 browser — build mengikuti browser); H2 mentah 6 dan H3 mentah 8, semuanya berbeda dari browser (§12 spesifikasi); 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | fadeUp 0.8s 0.1s forwards | 0,8 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | fadeUp 0.9s (delay 0.25/0.4/0.55s) forwards | 0,9 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 3 | Transisi tersering color 0.2s | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 4 | Transisi width 80ms linear / 280ms ease | 0,08–0,28 detik | linear / ease | Terverifikasi |
| 5 | Transisi opacity/transform 0.7s ease | 0,7 detik | ease | Terverifikasi |
| 6 | Transisi transform/opacity 0.3s | 0,3 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | nav position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Panel chart hero gelap sebagian besar kosong (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Slider/input kalkulator (tidak digerakkan, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

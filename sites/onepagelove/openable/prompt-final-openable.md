# Prompt Final — Kestrel Works 917 (batch 218, #1086)

Replika website https://kestrelworks917.example (Kestrel Works 917 — run AI-generated apps without hassle). Semua copy ditulis dari laporan inspeksi visual batch 218 bagian #1086; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header + hero waiting list + fitur + 4 langkah + FAQ + CTA + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + H2 "This page could not be found.").

## Struktur homepage
- Header: logo "Kestrel Works 917", nav "Overview" / "Features" / "How it works", tombol pill mustard/gold "Join waiting list".
- H1 "Run AI-generated apps without hassle" (bagian "Run AI-generated apps" beraksen amber); form email placeholder "Enter your email" + tombol "Join waiting list"; "Join 30+ others on the waiting list"; panel preview aplikasi gelap proyek "knowledge-forge-md"; panel video hero "Unable to play media.".
- H2 "Everything you need nothing you don't"; H3 "Made for creators, not devops", "GitHub integration", "Open in Cursor instantly", "One-click project setup"; "Zero configuration"; "No need to install Node.js, npm, or any development tools."; "Cursor friendly"; "Built with simplicity and developer experience in mind."
- H2 "From AI to development in four simple steps"; H3 "Import your project", "Kestrel Works 917 set everything up", "Run the app locally", "Edit code in Cursor".
- H2 "FAQ"; "Every question has an answer."; pertanyaan "Is Kestrel Works 917 free?", "What's the difference between AI apps and real apps?", "Do I need coding experience to use Kestrel Works 917?" — jawaban "Answer not recorded".
- H2 "Turn AI-generated code into a real app".
- Footer: H2 "Community" (GitHub, 𝕏 @kestrelworks917, 𝕏 @kestrelworks917), H2 "Product" (Overview, Contact); "© 2026 kestrelworks917.example created by Wunderlabs. All rights reserved."; TANPA email/alamat/telepon.

## Gaya
- Latar putih; teks gelap; tombol pill mustard/gold; preview aplikasi berbingkai gelap.
- Font: Host Grotesk Variable.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b218-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks917.example — dicek terminal 29 Nov 2026, homepage 85.247 byte, CSS 1 file (Next.js, 35.346 karakter).
- Font: Host Grotesk Variable.
- Warna token: latar #fff; tombol pill mustard/gold; preview gelap.
- Durasi & easing: default transition .15s cubic-bezier(.4,0,.2,1) (--default-transition-duration:.15s, --default-transition-timing-function:cubic-bezier(.4,0,.2,1)); duration classes 150/200/300; easing tersering ease (9×); 0 @kestrelworks917; tanpa animation shorthand; transisi .15s (2×), .2s (2×), .3s (1×).
- Layout & mobile: H1 text-3xl (30px) / lg:text-5xl (48px), text-balance; breakpoint 40rem / 48rem / 64rem / 80rem / 96rem; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi kemunculan seksi saat scroll; posisi header; durasi interaksi email field / waiting list.
- Raw: 1 H1; 6 H2; 8 H3; 1 tag `<video>` (autoplay loop muted, poster product-poster); 0 `<iframe>`; 4 `<img>`; 2 literal "USD" (keduanya di JSON-LD "priceCurrency":"USD", price "0" — dicatat di §12 spesifikasi saja). Raw H3 "Made for creators, not just developers." berbeda dari browser ("Made for creators, not devops") — build mengikuti browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Default transition (--default-transition-duration .15s) | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 2 | Duration classes 150/200/300 | 0,15–0,3 detik | ease (tersering, 9× di CSS) | Terverifikasi |
| 3 | 1 `<video>` di HTML mentah (autoplay loop muted) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 4 | Video hero "Unable to play media" (browser) | video tidak dapat diputar (terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Tanpa @kestrelworks917 di CSS | tidak ada @kestrelworks917 di CSS | tidak ada @kestrelworks917 di CSS | Terverifikasi |
| 6 | Tanpa animation shorthand di CSS | tidak ada animation di CSS | tidak ada animation di CSS | Terverifikasi |
| 7 | Seksi muncul saat scroll (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Posisi header (tidak terukur di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Email field / waiting list (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

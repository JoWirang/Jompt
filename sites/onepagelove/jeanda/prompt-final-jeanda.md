# Prompt Final — Ridgeline 62 (batch 219, #1093)

Replika website https://ridgeline62.example (Ridgeline 62 — agency). Semua copy ditulis dari laporan inspeksi visual batch 219 bagian #1093; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage dua kolom: kiri sticky (H1 + "6 slots left this month." + tombol + sosial), kanan scroll (karusel, proses, ownership, bespoke, stack, support, langkah, pricing, testimoni, FAQ, founder, CTA, footer).
- `blog.html` — homepage top (karena /blog redirect ke homepage).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H2 "Page not found" + copy + "Your team" / "Ridgeline 62 Agency" + tombol "Back to home" / "Start your project").

## Struktur homepage
- Header: wordmark "Ridgeline 62" + garis waktu/cuaca "US • <jam>, Foggy" (JS-driven; "Foggy" kondisi teramati 06:47–06:48, bukan data cuaca live); "Loading weather data..." listing-only — TIDAK dibangun.
- Kolom kiri sticky: H1 "Websites, stores, and products built to lead"; H2 "6 slots left this month."; "Custom built websites, online stores, and platforms designed to convert visitors into customers." listing-only (teks biasa); "Let’s build yours." / "Book a free call"; sosial Instagram, X, LinkedIn, YouTube, WhatsApp.
- Karusel: 9 panel proyek (Cecilia Nathal, Unibetas, LAVVA, Fitnesscorp Ticket, Elevate Life, LEOX, Bionote, Fitnesscorp, Logística) + "Scroll"; "See the work" listing-only.
- "Work that leads." listing-only (teks biasa + catatan).
- H2 "Predictable process, zero surprises"; H3 listing-only "01 Kickoff — The Blueprint", "02 Design — Design to Sell", "03 Build — Development & QA", "04 Launch — Go Live & Scale" (teks biasa + catatan); ringkasan proses empat langkah; "No hidden fees. No surprises." listing-only.
- H2 "Your product, your ownership"; ringkasan kepemilikan penuh tanpa lock-in/biaya bulanan.
- "Bespoke design, built for you" listing-only + "Design & Development", "Copywriting & SEO", "Brand identity", "Support & Optimization" listing-only (teks biasa + catatan); ringkasan custom-built; "Your vision, designed to lead. Designed to sell." listing-only.
- "Your stack, connected" listing-only + "Shopify", "Next.js", "React", "Tailwind", "Framer", "Sanity" listing-only (teks biasa + catatan); ringkasan stack terhubung.
- "Support that doesn’t disappear" listing-only + "01 You message me", "02 We resolve it fast", "03 You keep selling" listing-only (teks biasa + catatan); ringkasan dukungan langsung founder.
- H2 "From idea to launch in 3 simple steps"; H3 SEEN "01 Discovery Call", "02 Kickoff & Design", "03 Build & Launch", "04 Launch Day & Growth"; "See how it works" listing-only.
- H2 "Simple, transparent pricing"; H3 SEEN "Website", "E-commerce", "Custom Development"; Website "$1,550 US dollar" + "VAT included"; E-commerce "$2,050 US dollar" + "VAT included"; Custom Development "Custom Pricing" / "Contact Sales"; ringkasan tiga paket; "Get started" listing-only.
- H2 "What founders say"; nama SAJA: Josué Jimenez, Ramiro Ochoa Pages, Claudio, Angel + panel "quote text not verified".
- H2 "Frequently asked questions"; pertanyaan/jawaban TIDAK dibangun (tidak ada di laporan) — panel catatan "Answer not recorded"; "Questions? We’ve got answers." / "Have a question? We’re here to help." listing-only.
- "The founder’s promise" listing-only (teks biasa + catatan); ringkasan catatan founder.
- H2 "Your product is the boss here. Built to lead"; "See your business on a screen that sells. Or lose the client who almost chose you."; "Let’s build yours."; panel embed ridgeline62.example "Book a free call" (BUKAN iframe asli); "Let’s build your next big thing."; chat bubble hitam kanan bawah (panel).
- Footer: hello@ridgeline62.example; +52 441 112 1395; X, LinkedIn; "Privacy Policy", "Terms & Conditions"; "© 2026 Ridgeline 62 | All rights reserved".

## Gaya
- Latar terang; teks gelap; tombol hitam.
- Font: 'Geist' / 'Inter'.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build (harga dibangun deskriptif "US dollar").
- Marker `b219-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 0, about 0, blog 1, contact 0, careers 0.
- Garis waktu/cuaca: JS-driven, nilai tidak di-hardcode.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline62.example — dicek terminal 29 Nov 2026, homepage 779.963 byte, CSS inline 199.545 karakter (tanpa CSS eksternal).
- Font: 'Geist' / 'Inter'.
- Durasi & easing: tanpa @ridgeline62; tanpa animation shorthand; transisi transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) (10×); background-color/border-color 0.1s ease (7×); position:fixed 3× di CSS, sticky 1× (kolom kiri).
- Layout & mobile: `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: interval garis waktu/cuaca live; durasi reload-kembali-ke-posisi-scroll.
- Raw: H1 ×1 (sama dengan browser); H2 ×47 (banyak duplikat varian mobile/desktop, 9 di antaranya berbeda dari browser — build mengikuti browser, varian mentah dicatat di §12 spesifikasi); H3 ×9 ("$1,550", "USD", "$2,050", "USD", "Custom Pricing", "Home", "Website", "E-commerce"); 0 tag `<video>`; 1 `<iframe>` (ridgeline62.example); 143 `<img>`; "weather" TIDAK ADA di HTML mentah, setInterval TIDAK ADA di HTML mentah. FAQ mentah ada di JSON-LD FAQPage (5 pertanyaan + jawaban) — TIDAK dibangun (bukan dari observasi visual), dicatat di §12 spesifikasi menunggu keputusan Moy. Kutipan testimoni mentah di H2 HTML TIDAK dibangun verbatim (nama saja + panel "quote text not verified").

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi transform | 0,5 detik | cubic-bezier(0.2,0.8,0.2,1) | Terverifikasi |
| 2 | Transisi background-color/border-color | 0,1 detik | ease | Terverifikasi |
| 3 | Kolom kiri sticky (pinned) | position:sticky (terverifikasi di CSS + browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | 1 `<iframe>` ridgeline62.example di HTML mentah | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | Tanpa @ridgeline62 di CSS | tidak ada @ridgeline62 di CSS | tidak ada @ridgeline62 di CSS | Terverifikasi |
| 7 | Karusel proyek scroll-driven | scroll-driven (durasi tidak diketahui) | tidak tercatat | Terverifikasi |
| 8 | Garis waktu/cuaca live (interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Reload kembali ke posisi scroll (teramati di browser) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 13/20.

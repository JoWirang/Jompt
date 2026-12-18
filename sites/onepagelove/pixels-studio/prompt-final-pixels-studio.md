# Prompt Final — Kern & Measure House (batch 220, #1100)

Replika website https://kernmeasurehouse.example (Kern & Measure House — Abhishek Kambli, product designer & frontend engineer). Semua copy ditulis dari laporan inspeksi visual batch 220 bagian #1100; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage gelap: header + badge "OPEN For new opportunities" + H1 "Product designer and frontend engineer for AI and SaaS" + 9 proyek + About + Services ($2,500 / $5,000/month) + testimoni (nama saja) + FAQ + CTA + footer + baris tetap "© 2026 Kern & Measure House".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + "Not Found", halaman gelap + header + baris tetap footer).

## Struktur homepage
- Header: logo "Kern & Measure House"; nav "WORK", "INFORMATION", "SERVICES", "CONTACT"; "TWITTER" dan "EMAIL" kanan atas.
- Hero: panel pola piksel/karakter berwarna samar; badge "OPEN For new opportunities"; H1 "Product designer and frontend engineer for AI and SaaS"; tombol "VIEW WORK" / "VIEW RESUME".
- Work: H2 "Origon" — "An enterprise platform for AI agents."; "Samespace" listing-only (teks biasa + catatan) — "Customer management platform for SaaS teams."; H2 "Hub" — "Helpdesk designed for the Agentic AI era."; H2 "Resolve" — "The Full-Stack CX Platform." listing-only; H2 "Tlkn" — "Privacy-first HD voice calling."; H2 "Tribe" — "Chat, calls, and docs in one place for modern teams."; "Prism" listing-only (teks biasa + catatan) — "Photo effects, right in the browser." listing-only; H2 "Rhythm" — "Abstract patterns for design and web." listing-only; H2 "Playground" — "Side experiments and product explorations."; tiap proyek panel preview berlabel.
- About: H2 "A little about me"; panel potret; 3 kalimat SEEN; ringkasan About.
- Services: H2 "From focused product work to ongoing design and frontend support."; H3 "Product design sprint" — "From $2,500" + copy + daftar (New feature or workflow, Product redesign, Interactive prototype, Design system foundations); H3 "Ongoing product support" — "From $5,000/month" + copy + daftar (Product and interaction design, Design system work, Frontend implementation, Ongoing product refinement).
- Testimoni: H2 "Kind words."; nama saja Raja Sandhu + panel "quote text not verified".
- FAQ: H2 "Questions, answered."; 6 pertanyaan; jawaban "Answer not recorded".
- CTA: H2 "Available for new opportunities".
- Footer: tautan Email, Twitter, LinkedIn, Instagram, Behance, Savee, Cosmos, Resume; "© 2026 Kern & Measure House"; baris tetap "© 2026 Kern & Measure House" kiri bawah. TANPA email/alamat/telepon sebagai teks.

## Struktur 404
- H1 "404"; "Not Found"; header + nav yang sama; latar gelap; baris tetap "© 2026 Kern & Measure House".

## Gaya
- Latar gelap; teks terang.
- Font: "Inter Variable"; mono "Fragment Mono".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b220-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kernmeasurehouse.example — dicek terminal 29 Nov 2026, homepage 220.300 byte, CSS eksternal 2 file (0.css 27.648 byte, 2.css 149 byte — total 27.799 karakter).
- Font: "Inter Variable", sans-serif (--font-sans); "Fragment Mono" (--font-mono).
- Durasi & easing: 1 keyframes (blink — tidak ada deklarasi animation yang memakainya di CSS); transisi height .2s ease; transisi default .15s cubic-bezier(.4,0,.2,1) (--default-transition-duration); kelas duration-200; scroll-behavior:smooth (html); section[id] scroll-margin-top:6rem; Lenis smooth scroll (kelas .lenis, transition-duration 1ms pada .lenis-autoToggle); scroll-reveal [data-reveal] opacity 0 → 1, translate3d(0, var(--reveal-y,40px), 0), blur(var(--reveal-blur,12px)) — TIDAK ada durasi transisi di CSS; position:fixed 2×, sticky 1×; `prefers-reduced-motion: reduce` ADA (1 aturan).
- Layout & mobile: H1 text-4xl (HP) / sm:text-6xl / md:text-7xl; breakpoint min-width 40rem / 48rem / 64rem / 80rem / 96rem.
- Yang BELUM TERAMATI: durasi scroll-reveal [data-reveal] (tidak ada di CSS, dipicu JS); durasi keyframes blink (tidak dipakai deklarasi animation di CSS).
- Raw: H1 ×1 (sama dengan browser); H2 ×23 (9 nama proyek duplikat desktop+mobile, teks sama — build mengikuti browser 1× tiap nama); 0 tag `<video>`; 0 `<iframe>`; 35 `<img>`.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi height | 0,2 detik | ease | Terverifikasi |
| 2 | duration-200 (kelas Tailwind) | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 3 | Scroll-reveal [data-reveal] (durasi tidak ada di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 4 | Keyframes blink tanpa deklarasi animation di CSS | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | scroll-behavior:smooth (terverifikasi di CSS) | smooth (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | position:sticky (terverifikasi di CSS) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 10 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

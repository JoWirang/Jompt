# Prompt Final — Ridgeline 877 (batch 205, #1022)

Replika website https://ridgeline877.example (Ridgeline 877) — mockup tool kreatif untuk desainer. Semua copy ditulis dari laporan inspeksi visual batch 205 bagian #1022; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found", tombol "Go to Home".

## Struktur homepage
- Bar pengumuman lime fixed bawah: "Acquired by Primary" + "Learn more".
- Header: logo "Ridgeline 877", nav (listing): Pricing, About, Blog, Contact, Careers, Sign in, Get started.
- Hero: H1 "Ridgeline 877", sub "The Mockup tool, that doesn't exist yet.", "Made with ♥ by Fingers Crossed", tombol "Watch the Film" dan "Get started", panel gambar hero berlabel.
- H2 "No template, no template." — ringkasan: bukan pustaka template, dirancang oleh desainer.
- H2 "A tool designed for the designers." + 12 label seksi sebagai teks.
- H2 "Your design, our expertise."
- H2 "From mood to magic." + 10 tab showcase sebagai teks.
- H2 "Quality of Ridgeline 877." — panel catatan lazy loading.
- H2 "Our pricing." — 4 paket one-time: Personal $129, Commercial $249, Extended $349, Lifetime $1,899, masing-masing "Buy now".
- H2 "What our users think." — 6 nama testimoni saja: Sofie, Jeroen, Max, Jorrit, Yuna, Wouter + panel catatan "quote text not verified".
- H3 "Ridgeline 877's tips" + tombol "Read more", "Show more", "Show less".
- H2 "Get started today." + tombol "Try Ridgeline 877 for free".
- Footer: "Made with ♥ by Fingers Crossed", link Company / Terms / Privacy / Connect / Instagram / Twitter/X / Threads. Tanpa kontak.

## Gaya
- Latar abu-abu pucat; teks hitam; bar lime; tombol 404 kuning.
- Font: Inter + system-ui fallback.
- Animasi terukur dari terminal: hero entrance 0,58 detik cubic-bezier(0.22, 1, 0.36, 1), hero image mask 0,62 detik, showcase fill 6,2 detik linear, marquee 40 detik linear infinite, announcement enter 0,6 detik, notify spinner 0,72 detik linear infinite, skeleton 1,5 detik ease infinite, modal fade 0,15/0,3 detik, transisi default 0,15/0,2 detik ease.
- Breakpoint 900px / 640px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b205-base` tepat 1× di style.css.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero entrance (landing-page-entrance-hero) | 0,58 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 2 | Hero image mask reveal | 0,62 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 3 | Showcase fill (landing-page-showcase-fill) | 6,2 detik | linear | Terverifikasi |
| 4 | Showcase marquee (boardsShowcaseMarquee) | 40 detik (var default) | linear infinite | Terverifikasi |
| 5 | Announcement bar enter ("Acquired by Primary") | 0,6 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 6 | Notify loader spin | 0,72 detik | linear infinite | Terverifikasi |
| 7 | Skeleton loading | 1,5 detik | ease infinite | Terverifikasi |
| 8 | Transisi default (tombol/link) | 0,15 detik (base); 0,2 detik (normal) | ease | Terverifikasi |
| 9 | Modal fade-in | 0,15 detik; 0,3 detik | ease-out; ease | Terverifikasi |
| 10 | Lazy image loading (kartu Quality/kapabilitas) | tidak tercatat (loading behaviour, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 36.333 byte. CSS: 1 file eksternal (main.css), 581.413 karakter.
- Font: Inter, system-ui, -apple-system, "Segoe UI", sans-serif (token `--token-font-family-inter`); display/body memakai token yang sama.
- Token: `--token-transition-base: 0.15s ease`; `--token-transition-normal: 0.2s ease`; `--token-transition-fast: 0.12s ease`; `--token-transition-slow: 0.3s ease`; `--token-motion-onboarding-easing: cubic-bezier(0.22, 1, 0.36, 1)`; `--token-motion-onboarding-duration: 0.32s`; `--token-skeleton-duration: 1.5s`; `--token-announcement-enter-duration: 0.6s`.
- Nilai terukur: landing entrance 0,58 detik (var `--token-motion-landing-entrance-duration`); entrance stagger 0,1 detik, nav delay 0,5 detik; hero image mask 0,62 detik; email reveal 0,28 detik; notify reveal delay 0,74 detik; notify loader spin 0,72 detik linear infinite; showcase fill 6,2 detik linear (`--landing-showcase-ms, 6.2s`); marquee 40 detik linear infinite (`--boards-showcase-marquee-duration, 40s`); lightbox 0,32 detik; onboarding panel 0,32 detik.
- Keyframes: 90 nama tercatat, di antaranya landing-page-entrance-hero, landing-page-entrance-nav, landing-page-hero-image-mask, landing-page-showcase-fill, landing-page-notify-loader-spin, boardsShowcaseMarquee, site-announcement-enter, skeleton-loading, modalFadeIn, fadeIn, creator-spin 0,8 detik linear infinite, editChatPulse 1,4 detik ease-in-out infinite.
- Easing tersering: ease (100), linear (49), ease-out (31).
- Raw: H1 "Professional grade mockup tool for the AI era" (berbeda dari browser); 1 `<video>` (`/kevin-1.mp4`, muted loop); 27 `<img>`; 0 `<iframe>`; literal "USD" 3× (JSON-LD: Freelancer 129, Studio 229, Commercial 329).
- prefers-reduced-motion: 33 aturan.

## §12 Perbedaan dan hal yang menunggu Moy
Lihat §12 di `spesifikasi-kevin.md` (H1 raw vs browser, video raw, harga JSON-LD vs browser).

# Prompt Final — Halcyon Co 28 (batch 215, #1071)

Replika website https://halcyonco28.example (Halcyon Co 28 — AI-native product studio). Semua copy ditulis dari laporan inspeksi visual batch 215 bagian #1071; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: header, hero H1, manifesto, play, 3 proyek, EXPERIENCE / LEADERSHIP, footer wordmark merah.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "Page not found").

## Struktur homepage
- Header: logo "Halcyon Co 28®"; nav STUDIO / PROJECTS / CONTACT / LINKEDIN / MENU; tombol "Mute interaction sound" (listing-only).
- Hero: "Halcyon Co 28® is a design studio founded in 2021."; H1 "EXPERIMENTING WITH NEW METHODS OF CREATION." ("CREATION." merah); "SCROLL"; "SCROLL TO EXPLORE".
- Label "The Studio" (teks biasa, level tidak dinyatakan); H2 "WE ARE AN AI-NATIVE PRODUCT STUDIO EXPERIMENTING WITH NEW METHODS OF CREATION."; H2 "WE ARE TWO DESIGNERS WITH A SHARED OBSESSION FOR DESIGN AND AI."; H2 "A FEW WAYS WE PLAY" + tombol "LET'S PLAY".
- H2 "THE WORK" (label kecil); proyek NOTA ("Your second brain in your pocket."), OVERTURE DS ("A design system for a new era of products."), HEALTH ATLAS ("An index for living.") — panel abu-abu berlabel, tanpa harga.
- H2 "AI MOVES OUR WORK FORWARD."; H2 "VISION STILL EARNS THE BADGE."; H2 "EXPERIENCE"; H2 "LEADERSHIP"; pita kosong besar.
- Footer: wordmark raksasa merah "Halcyon Co 28" (teks biasa); bar "STUDIO", "PROJECTS", "CONTACT", "LINKEDIN", "©2026 Halcyon Co 28"; link listing-only ABOUT / BLOG / PRIVACY POLICY / TERMS OF USE; tombol "LET'S TALK".
- Manifesto diringkas, bukan dikutip. Tanpa email, alamat, telepon, testimoni, harga.

## Gaya
- Latar #f2f1ec; teks #0a0a0a; aksen merah #ff1b00; panel #e4e3e0; garis #dddbd6.
- Font: "Inter", sans-serif (body); "Space Grotesk", sans-serif (display).
- Grid proyek 3 kolom desktop, 1 kolom ≤900px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b215-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco28.example — dicek terminal 29 Nov 2026, homepage 55.706 byte, CSS 1 file (assets/site.css, 111.490 byte / 111.383 karakter).
- Font: "Inter", sans-serif; "Space Grotesk", sans-serif; mono ui-monospace stack (--font-code).
- Warna token: latar #f2f1ec; teks #0a0a0a / #141414; aksen #ff1b00; panel #e4e3e0; garis #dddbd6.
- Durasi & easing: overture-ripple-core 700ms cubic-bezier(0.37, 0, 0.63, 1) 180ms both; overture-ripple-wave 880ms / 908ms cubic-bezier(0.37, 0, 0.63, 1) 420ms / 680ms both; site-meta-fatal-preflash 0.16s steps(1, end) 5; site-meta-min-land 0.32s cubic-bezier(0.4, 0, 0.2, 1); site-meta-term-cursor-blink 0.85s step-end infinite; site-meta-terminal-fatal-shake 0.11s steps(2, end) infinite; site-meta-type-caret 1.06s step-end infinite; third-act-particles-scale-in 0.28s var(--ease-snap-out) both; --third-act-red-iris-duration 3.55s, ease cubic-bezier(0.18, 1, 0.78, 1); transisi tersering opacity 0.15s ease, color 0.2s; easing tersering ease (83×), ease-out (35×).
- Keyframes: overture-ripple-core, overture-ripple-wave, site-meta-fatal-preflash, site-meta-min-land, site-meta-term-cursor-blink, site-meta-terminal-fatal-shake, site-meta-type-caret, third-act-particles-scale-in (8 nama, 12 deklarasi).
- Layout & mobile: breakpoint max-width 600 / 700 / 900 / 380 / 960 / 768 / 640 / 460 / 340 px; `prefers-reduced-motion: reduce` ada (15 aturan).
- Yang BELUM TERAMATI: durasi animasi hero lettering saat load; H1 tidak ada sebagai teks di HTML mentah (JS-rendered, aria-label "Halcyon Co 28").
- Raw: 0 tag `<video>`; 0 `<iframe>`; 7 `<img>`; 0 literal "USD". H2 mentah 7, H3 mentah 3.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Overture ripple core (700ms, 180ms delay, both) | 0,7 detik | cubic-bezier(0.37, 0, 0.63, 1) | Terverifikasi |
| 2 | Overture ripple wave (880ms / 908ms, delay 420ms / 680ms, both) | 0,88 detik | cubic-bezier(0.37, 0, 0.63, 1) | Terverifikasi |
| 3 | Terminal type caret (site-meta-type-caret 1.06s step-end infinite) | 1,06 detik | step-end infinite | Terverifikasi |
| 4 | Terminal cursor blink (site-meta-term-cursor-blink 0.85s step-end infinite) | 0,85 detik | step-end infinite | Terverifikasi |
| 5 | Min-land (site-meta-min-land 0.32s) | 0,32 detik | cubic-bezier(0.4, 0, 0.2, 1) | Terverifikasi |
| 6 | Particles scale-in (third-act-particles-scale-in 0.28s, both) | 0,28 detik | cubic-bezier(0.2, 0.88, 0.12, 1) | Terverifikasi |
| 7 | Red iris transition (clip-path, var --third-act-red-iris-duration) | 3,55 detik | cubic-bezier(0.18, 1, 0.78, 1) | Terverifikasi |
| 8 | Transisi tersering (opacity 0.15s ease) | 0,15 detik | ease | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Hero lettering animated saat load (durasi tidak terukur di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

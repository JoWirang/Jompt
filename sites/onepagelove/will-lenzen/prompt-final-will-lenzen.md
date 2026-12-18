# Prompt Final — Solstice Works 79 (batch 221, #1105)

Replika website https://solsticeworks79.example (Solstice Works 79 — portofolio design partner). Semua copy ditulis dari laporan inspeksi visual batch 221 bagian #1105; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero (H1 "Design partner for ambitious teams") + slider proyek + tab + footer (H2 "Ready to chat?") + player "Burū nōto".
- `about.html` — halaman REAL (gachapon; H1 "About" listing-only).
- `pricing.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 identik (H1 "404" + H2 "This page could not be found.").

## Struktur homepage
- Header: mark "WL" (tulisan tangan); link listing-only "Home", "Email Solstice Works 79" + tombol "Menu".
- Hero: latar bayangan daun (panel berlabel); tombol "Pause video" (listing-only, teks biasa + catatan); H1 "Design partner for ambitious teams"; subheading "I build human experiences that solve challenging problems with thoughtful design."; screenshot proyek miring (panel berlabel); slider "Scrub through projects" (nilai 1).
- Proyek: tab "Design projects" (aktif), "Kind words", "About me"; panel "Kind words" dan "About me" TIDAK dibangun (tidak pernah dibuka — catatan panel, tanpa nama testimoni); kartu Sunbound/Fintech, Lamina1/Creator economy, Northstar/Fintech, Onword/Storytech, Lot2/Storytech, Even Financial/Fintech; "All projects".
- Footer: H2 "Ready to chat?"; "Say hello" (ke /contact); "Writing", "Poetry", "Photos"; "X", "LinkedIn", "Substack" listing-only (teks biasa + catatan); "© 2026 Solstice Works 79".
- Player "Burū nōto" tetap kanan bawah di SEMUA halaman (panel, tanpa audio/autoplay; tombol "Play music" / "Next song" listing-only).

## Struktur /about
- H1 "About" listing-only (teks biasa + catatan); "Studio / Gachapon"; "RESET"; "0 of 12 capsules collected" listing-only (teks biasa + catatan); mesin gachapon putih berkapsul warna + 12 lingkaran kecil (panel berlabel) + tombol "Reset the machine"; link "Home", "Studio", "Email Solstice Works 79" + tombol "Menu" + player "Burū nōto".

## Struktur 404
- H1 "404"; H2 "This page could not be found."; link "Home", "Email Solstice Works 79" + tombol "Menu" + player "Burū nōto"; selebihnya putih kosong.

## Gaya
- Latar pucat #f7f5f0; teks gelap; player gelap.
- Font: GeistSans, GeistMono, av05, Courier New.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b221-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 0, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks79.example — dicek terminal 29 Nov 2026, homepage 99.582 byte (Next.js), CSS eksternal 2 file (total 101.441 karakter).
- Font: GeistSans, GeistMono, av05, Courier New.
- Durasi & easing: 13 keyframes (logo-draw 1.62s linear delay 0.2s; video-glyph 0.65s var(--ease-standard); eq-bounce 1s ease-in-out infinite; gleam-ring-fade 1.3s var(--ease-standard); gleam-spin 1.3s var(--ease-standard); marquee-slide var(--marquee-duration, 90s) linear infinite; status-dot-beat 3s var(--ease-standard) infinite; status-pulse 3s var(--ease-standard) infinite; tw-shimmer var(--shimmer-duration, 2s) linear infinite; enter/exit 0.15s ease; papers-land dan vhs-land ADA sebagai keyframes TANPA deklarasi animation di CSS); --ease-standard: cubic-bezier(.25,.1,.25,1); kelas durasi 75/100/150/200/300; transisi default 0.15s; transisi opacity 1.2s var(--ease-standard); position fixed/sticky 1× di CSS; `prefers-reduced-motion: reduce` ADA.
- Layout & mobile: homepage 99.582 byte; tidak ada loader di HTML mentah.
- Yang BELUM TERAMATI: durasi papers-land dan vhs-land (keyframes ada, tanpa deklarasi animation di CSS).
- Raw: H1 ×1; H2 ×1 (cocok dengan browser); 1 tag `<video>` (/video/homepage-video.mp4, muted loop, preload metadata — vs 0 di listing browser); 0 `<iframe>`; 34 `<img>`; TIDAK ADA loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | logo-draw | 1,62 detik | linear | Terverifikasi |
| 2 | marquee-slide | 90 detik | linear | Terverifikasi |
| 3 | status-dot-beat | 3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 4 | status-pulse | 3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 5 | gleam-ring-fade | 1,3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 6 | gleam-spin | 1,3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 7 | eq-bounce | 1 detik | ease-in-out | Terverifikasi |
| 8 | tw-shimmer | 2 detik | linear | Terverifikasi |
| 9 | video-glyph | 0,65 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 10 | papers-land / vhs-land (keyframes ada, tanpa deklarasi animation di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

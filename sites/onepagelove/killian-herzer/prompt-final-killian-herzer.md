# Prompt Final — Harbor Craft 20 (batch 226, #1127)

Situs: https://harborcraft20.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: portofolio gelap nyaris hitam gaya terminal/investigasi, aksen merah. Preloader otomatis ("INITIALIZING...", "SIGNAL TRACING...", %, "ACCESS GRANTED") — ~30 detik first load; hilang sendiri.
- H1 terlihat: "Harbor Craft 20". Teks SEO Prancis terpisah di listing (H1 sendiri) — listing-only, TIDAK dibangun sebagai H1 terlihat; dicatat di §12.
- Varian bahasa: first load copy hero INGGRIS; reload copy hero PRANCIS (build first load EN; varian §12).
- 6 proyek tanpa harga: Rêverie, Nuit Blanche, Céleste, Les Petits Bilingues, Le Chiffre, Le Ciel Bleu. Statistik 6+ PROJETS, 3 ANS D'EXPÉRIENCE, 14+ TECHNOLOGIES, 100% INTERACTIF.
- 4 nama testimoni saja. Form NOM/EMAIL/MESSAGE + ENVOYER; email hello@harborcraft20.example; tanpa telepon/alamat.
- /pricing, /about, /blog, /contact, /careers: 404 Prancis "SESSION_LOST" yang sama; tab title sama di semua 6 halaman.

## Struktur halaman
- `index.html` — homepage (top bar + hero + evidence board + subject profile + projects + capabilities + testimonials + 3D + kontak + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 "SESSION_LOST".
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Top bar: "W.", "Honors", logo kotak merah, "PORTFOLIO", "PORTFOLIO // 2026", nav HOME/PROJECTS/ABOUT/CONTACT (first load EN), jam live, "FR"/"EN", "MENU".
- Preloader (panel, hilang sendiri): "INITIALIZING...", "SIGNAL TRACING...", counter %, "ACCESS GRANTED" di 100%.
- Hero: H1 "Harbor Craft 20" di atas grafis radar (panel) + portrait kecil (panel); label "TOP SECRET // CASE #2026", "PROJECT EVIDENCE", "ACTIVE - HIRING", "SCROLL TO INVESTIGATE"; koordinat "LAT: 48.8566 N" / "LON: 2.3522 E".
- Sub-copy (EN, first load): "Fullstack Developer. Backend Rigor & Frontend Interactivity. Seeking graduation opportunities."; "Fullstack Developer - Available for hire".
- H2 "EVIDENCE BOARD" (listing-only) + kata-kata: E-COMMERCE, WEB DEVELOPMENT, INTERACTIVE EXPERIENCE, FULL-STACK, DESIGN, CREATIVE, INNOVATION, FRONT-END; H3 "E-COMMERCE" + "ECOMMERCE" ×2 (listing-only).
- H2 "SUBJECT PROFILE" (listing-only) + ringkasan Annecy.
- H2 "PROJECTS" (listing-only) + H2 "DOSSIER D'ENQUÊTE" (listing-only); 6 proyek + ringkasan singkat; tombol "EXPLORE THE PROJECT", "VOIR LE SITE", "VOIR LE PROJET".
- H2 "SYSTEM CAPABILITIES" (listing-only) + 18 teknologi.
- Statistik: "6+ PROJETS", "3 ANS D'EXPÉRIENCE", "14+ TECHNOLOGIES", "100% INTERACTIF".
- H2 "TESTIMONIALS" (listing-only) + 4 nama saja + panel "quote text not verified".
- H2 "This portfolio also exists in 3D" + "IMMERSIVE_MODE 3D VERSION AVAILABLE" + "ENTER 3D MODE".
- H2 "What if we worked together?" + form NOM/EMAIL/MESSAGE + "ENVOYER" + hello@harborcraft20.example + "INITIATE CONTACT" + "[ GITHUB ]", "[ LINKEDIN ]".
- Copy pendek: "2394ème enquêteur à consulter ce dossier", "S.O.S [SOS] [S.O.S]", "TOP SECRET // CASE #2026", "CASE FILE // #2026-01", "Honors", "LIVE FEED", "SECURE LINE ESTABLISHED", "© 2026 Harbor Craft 20".

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 hitam — H1 "404", H2 "SESSION_LOST", "L'entité demandée est introuvable dans ce segment de la base de données. Il est possible que le lien soit rompu ou que l'accès ait été révoqué.", "RECONNEXION AU TERMINAL", "X: 0 Y: 0". Tab title sama dengan homepage.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript). Gambar mentah: 53 `<img>`.
- Animasi terukur (terminal): radarSpin 2s linear; scanScreen 8s linear; scanDown 1.5s ease-in-out; spin 1s linear; spinCursor/rotateCube 10s linear; blinkFast .5s alternate; statusBlink 1.5s; transisi default .15s, all .3s; loader ADA (.cyber-loader).
- Gerakan teramati (browser): preloader ~30 detik; jam hero berdetak; "REC ●" / "LIVE FEED".

## Warna dan tipografi (terukur dari terminal)
- Font: "Inter", "Rethink Sans", "Playfair Display" (Next.js).
- Warna: latar #000 / #020202 / #050505 / #080808; aksen merah (teramati browser).
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader JS-driven (.cyber-loader, ~30 detik first load ke 100%) | ~30 detik (first load, teramati browser) | tidak tercatat (JS-driven) | Terverifikasi |
| 2 | Animasi radarSpin | 2 detik | linear | Terverifikasi |
| 3 | Animasi scanScreen | 8 detik | linear | Terverifikasi |
| 4 | Animasi scanDown | 1,5 detik | ease-in-out | Terverifikasi |
| 5 | Animasi blink/status (blinkFast .5s alternate, statusBlink 1.5s) | 0,5–1,5 detik | ease (default CSS) | Terverifikasi |
| 6 | Transisi default .15s / all .3s | 0,15–0,3 detik | ease (default CSS) | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 1 `<iframe>` di HTML mentah (GTM noscript, hidden) | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 53 `<img>` di HTML mentah | 53 `<img>` di HTML mentah | 53 `<img>` di HTML mentah | Terverifikasi |
| 10 | Animasi spinCursor / rotateCube (10 detik linear infinite) | 10 detik | linear | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 15/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft20.example — dicek terminal 29 Nov 2026, homepage 148.967 byte, CSS: 2 file, total 130.344 karakter.
- Font: "Inter", "Rethink Sans", "Playfair Display" (Next.js).
- Warna token: latar #000 / #020202 / #050505 / #080808; aksen merah (teramati browser).
- Durasi & easing: radarSpin 2s linear infinite; scanScreen 8s linear infinite; scanDown 1.5s ease-in-out infinite; spin 1s linear infinite; spinCursor/rotateCube/scrollStripes 10s linear infinite; blinkFast .5s infinite alternate; statusBlink 1.5s infinite; pulse 2s infinite; cyberGlitch .5s infinite; panicBlink .5s infinite; vhsDistortion .2s infinite; fadeInCursor .3s ease-out; collision-particle-burst .6s cubic-bezier(.165,.84,.44,1) forwards; transisi default .15s; all .3s (27×), opacity .3s, color .3s, transform .3s; easing tersering linear (49×), lalu ease-in-out (11×).
- Layout & mobile: position:fixed 17×, sticky 2×; `prefers-reduced-motion: reduce` TIDAK ADA.
- Raw: H1 ×2 (SEO + "Harbor Craft 20"); H2 ×6; H3 ×63 (slide proyek berulang ×6); 0 `<video>`; 1 `<iframe>` (GTM noscript, hidden); 53 `<img>`; loader ADA (.cyber-loader, .loader-wrap, .loader-curtain); "ACCESS GRANTED" tidak ada di HTML mentah (JS-rendered).
- Yang BELUM TERAMATI: durasi preloader dari CSS (JS-driven; ~30 detik hanya teramati di browser); interval detak jam hero (berdetak real-time, interval tidak dinyatakan).

## Catatan dan perbedaan
- **Varian bahasa (reload):** build memakai first load (EN); varian Prancis + telemetri acak di §12 spesifikasi.
- **Raw vs browser — heading/iframe:** H1 mentah ×2 vs 1 terlihat; H3 mentah ×63 vs 17 listing; 1 iframe mentah (GTM) vs 0 listing — build memakai data browser; menunggu Moy.
- **Tab title:** "Harbor Craft 20 - Développeur Fullstack Interactif" di semua 6 halaman.

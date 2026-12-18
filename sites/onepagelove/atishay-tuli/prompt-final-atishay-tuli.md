# Prompt Final — Vespera 925 (batch 206, #1028)

Replika website https://vespera925.example (Vespera 925) — portofolio personal design engineer. Semua copy ditulis dari laporan inspeksi visual batch 206 bagian #1028; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel yang sama: H1 "This page doesn't exist", "It may have been moved, removed, or never existed.", "Go back", "404 NOT_FOUND".

## Struktur homepage
- Header: pixel-art (matahari, awan, burung kecil), kontrol "Minimal" / "Creative".
- Hero: panel potret berlabel, H1 "Vespera 925", "Design Engineer", tagline "Creativity starts with Code.", ringkasan intro, jam live India (dirender script, zona Asia/Kolkata), tombol "VIEW WORK ↓" dan "LET'S CHAT".
- H2 "SELECTED WORK" — 5 proyek (MakeMyAISite, Woblo, Will You Be My Valentine, AI Best Prompts, RoofBros App) + deskripsi singkat dari laporan.
- H2 "CLIENT WORKS" — 4 klien (Studio Morpheus, Traya International, FBA prep and packaging services, Jufa Architectures).
- Daftar stat homepage (penempatan per proyek tidak tercatat): "1,000+ users", "4.9/5 ★", "1,00,000+ Visits", "1,00,000+ Roses Sent", "10,000+ Partners Convinced", "100+ AI Models", "1,000+ Prompts", "10,000+ Roofing Business", "30,000+ Roofs", "150+ Roofers", "148 contributions in the last year".
- H2 "GITHUB" — "148 contributions in the last year" + panel grid berlabel.
- H2 "FIGMA DESIGN" — RoofBros App, Roadside Coder Redesign.
- H2 "CREATIVE CODING" — DUO Studios, Fishing Adventure, OCHII.
- H2 "VISUALS" — panel berlabel.
- H2 "VIBE CODING" — 3D Bag Customizer, Developer Portfolio.
- H2 "LET'S TALK" — chat simulasi (diringkas; bukan testimoni) + "Book a call".
- H2 "CONTACT" — "Want to work together?", hello@vespera925.example, jam Time in India (live), "Sound on", "Work with me", sosial listing-only.

## Gaya
- Latar krem terang; teks gelap.
- Font: Hanken Grotesk, Bricolage Grotesque, JetBrains Mono.
- Animasi terukur dari terminal: birdGlide 26 detik linear, birdFlap 0,28 detik steps(2), birdBob 1,1 detik ease-in-out, birdOrbit 1,8 detik linear, clock-pulse 1 detik ease-in-out, staggerIn 0,26/0,42 detik, rvFade 0,6 detik ease, rvUp 0,85 detik cubic-bezier(0.16,1,0.3,1), folderIn 0,55 detik, transisi 0,12–0,2 detik ease.
- Breakpoint 600px / 900px / 1600px / 1920px / 2560px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b206-base` tepat 1× di style.css.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Bird glide (birdGlide) | 26 detik (var --glide-dur) | linear infinite | Terverifikasi |
| 2 | Bird flap (birdFlap) | 0,28 detik | steps(2) infinite | Terverifikasi |
| 3 | Bird bob (birdBob) | 1,1 detik | ease-in-out infinite | Terverifikasi |
| 4 | Bird orbit (birdOrbit) | 1,8 detik | linear infinite | Terverifikasi |
| 5 | Clock pulse (clock-pulse) | 1 detik | ease-in-out infinite | Terverifikasi |
| 6 | Stagger-in (staggerIn) | 0,26 detik; 0,42 detik | cubic-bezier(0.23, 1, 0.32, 1); cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 7 | Reveal fade/up (rvFade / rvUp) | 0,6 detik; 0,85 detik | ease; cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 8 | Folder in (folderIn) | 0,55 detik | cubic-bezier(0.22, 1, 0.36, 1) | Terverifikasi |
| 9 | Transisi default (opacity/transform) | 0,12 detik; 0,2 detik | ease | Terverifikasi |
| 10 | GitHub sweep (gh-sweep) | calc(50 × 12ms) ≈ 0,6 detik | steps(50, end) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 214.654 byte. CSS: 3 file (app.css 105.360, fonts.css 2.596, style.css 20.248 karakter), total 128.204 karakter.
- Font: "Hanken Grotesk", "Bricolage Grotesque", "JetBrains Mono", SF Mono.
- Nilai terukur: birdGlide var(--glide-dur, 26s) linear infinite; birdFlap 0,28 detik steps(2) infinite; birdBob 1,1 detik ease-in-out infinite; birdOrbit 1,8 detik linear infinite; clock-pulse 1 detik ease-in-out infinite; staggerIn 0,26 detik cubic-bezier(0.23,1,0.32,1) / 0,42 detik cubic-bezier(0.22,1,0.36,1) both; rvFade 0,6 detik ease (delay 0,5/0,62 detik); rvUp 0,85 detik cubic-bezier(0.16,1,0.3,1) forwards; folderIn 0,55 detik cubic-bezier(0.22,1,0.36,1) backwards; fvIn 0,32/0,4 detik cubic-bezier(0.22,1,0.36,1); kwPing 1,5 detik ease-out; nowPulse 2 detik ease-out; gh-sweep calc(var(--gh-cols, 50) * 12ms) steps(var(--gh-cols, 50), end) both; transisi 0,12–0,55 detik (tersering 0,16/0,18 detik ease).
- Keyframes (39): bfBob, bfFlap, bfFlight, birdBob, birdFlap, birdGlide, birdOrbit, bnFlap, bnLift, bnPeck, bnWiggle, clock-pulse, dogShake, dogWag, folderIn, frogBlink, frogPuff, fvIn, gh-sweep, github-pulse, gmBubble, kwCoderBob, kwCoderTap, kwEq, kwFlow, kwPing, kwSteam, leftEarTwitch, monoDrift, nowPulse, paperOut, rightEarTwitch, rvFade, rvUp, spinner-dash, spinner-move, staggerIn, vt-fade-in, vt-fade-out.
- Easing tersering: ease (52), cubic-bezier(0.22, 1, 0.36, 1) (16), ease-in-out (14).
- Raw: H1 sama dengan browser; 11 `<video>` di HTML mentah vs 0 di listing; 82 `<img>`; 0 `<iframe>`; literal "USD" 0×.
- Breakpoint: 600px, 900px, 1600px, 1920px, 2560px; prefers-reduced-motion: 22 aturan.

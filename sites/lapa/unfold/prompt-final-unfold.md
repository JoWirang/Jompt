# PROMPT FINAL — Kestrel Works 35 (#727, Lapa, batch 146)

Replika 1:1 situs Kestrel Works 35 (https://kestrelworks35.example) — homepage + 5 sub-halaman (3× 404, /about dan /contact halaman nyata). Tulis SEMUA copy dari spesifikasi `spesifikasi-unfold.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: fixed/sticky tanpa latar solid; logo "Kestrel Works 35" (mark setengah lingkaran); nav "Case Studies", "Services ⌄", "Partner with us".
- Hero (latar gelap): carousel case-study (slide pertama "Ripple Markets" / "FINTECH ARCHITECTURE"; slide lain: "Facebook (Libra)" / "BLOCKCHAIN & DIGITAL CURRENCY", "XOTC", "Jukebox", "PayPal / Zettle", "Oura"); H1 "Agency for the Intelligent Era" ("Intelligent" italic serif); subheading "Shaping the next generation of brands."; tombol "VIEW PROJECT →"; kontrol "DEMO REEL" / "EXPAND" (panel berlabel "Kestrel Works 35 Reel 2024", BUKAN video).
- "Selected Works": "A small selection of our favorite work, where ideas became products people love."; Oura — "Redesigning an experience for millions of people around the world", XOTC (catatan: video XOTC menampilkan "Unable to play media."), PayPal / Zettle, Jukebox, Ripple Markets, Facebook (Libra); link "MORE WORK".
- "The Studio": "The studio that feels more like your team." / "We're a design and innovation studio built for the way modern companies work — fast, focused, and AI-forward." / "No layers. No hand-offs. No agency theatre."; stats "10x MORE CONCEPTS EXPLORED", "50% FASTER FROM BRIEF TO DELIVERY", "2x MORE IMPACT" (counter animasi dari 0).
- "Augmented.": AI copy sesuai spesifikasi (ringkasan); item: AI-Enabled Prototyping, Creative Exploration, Rapid Iteration, Creative Direction, Visual Design, Engineering & Development.
- "Every industry. One standard.": FINTECH, SAAS, HEALTHCARE, AI, ENTERTAINMENT, E-COMMERCE, WEB3 / BLOCKCHAIN, EDUCATION, SPORTS, ENERGY.
- "Capabilities": "From first sketch to shipped product — here's what we do, and how we do it differently."; Product Design ("Interfaces that feel invisible. Design that disappears into the experience…"), Illustration, Motion, Content Strategy, Branding, Product Strategy, AI Solutions, Creative Development.
- "They grow up so fast": milestone 2018 Founded, 2019 First Webby Awards — 10x, 2020 Oura — Redesign for millions, 2021 First Webby Awards — 10x, 2022 First Webby Awards — 10x, 2023 PayPal / Zettle — Millions impacted…, 2024 First Webby Awards — 10x, 2025 First Webby Awards — 10x, 2026 — Present; tombol "MORE MILESTONES".
- "Insights": "Unfiltered perspectives from the people building the next era of brands."; artikel "AI Won't Replace Creatives — But Someone Using It Might", "The Business Case for Doing Great Design", "Designers, It's Time to Learn AI"; link "MORE INSIGHTS".
- "Have a project in mind?": "Let's talk about it. It might just be the best decision you make today. Or at least the most fun."; tombol "GET STARTED".
- Marquee berulang: "LET'S CREATE SOMETHING REMARKABLE".
- Footer (hitam): kolom SITEMAP, CONTACT ("hello@kestrelworks35.example"), SOCIALS (Instagram, Dribbble, X, LinkedIn); "©2026 Kestrel Works 35 🍉 — All rights reserved"; jam Sarasota berjalan; wordmark besar "Kestrel Works 35".

## SUB-HALAMAN
- pricing.html, blog.html, careers.html: 404 identik, halaman hitam. H1 "404". Teks: "This page doesn't exist." Link "BACK TO HOME".
- about.html: eyebrow "ESTABLISHED 2018"; H1 "We make things people actually enjoy using."; kolom kanan ringkasan tim sesuai spesifikasi; kolom kiri dimulai "Great design doesn't show off — it just works. We're obsessed with the details that make you go 'oh, that's nice' — and the craft…" (tidak terbaca penuh — catat).
- contact.html: H1 "Begin the conversation."; subtext sesuai spesifikasi; form kalimat "Hello my name is [Your Name] and my email is [Email Address] I represent [Company]."; budget "UNDER $10K", "$10K–$25K", "$25K–$50K", "$50K–$75K", "$75K–$100K", "$100K+"; "Select service", "ADD A NOTE", "SEND INQUIRY". TIDAK ADA H2 di atas.

## ATURAN
- 0 video, 0 gambar, 0 inline script. DEMO REEL dibangun sebagai panel berlabel, BUKAN video/iframe.
- JANGAN mengarang isi dropdown "Services" (tidak terlihat saat observasi).
- JANGAN mengarang teks apa pun. Panel catatan bila perlu.
- Interval putaran carousel di script.js (5 detik) adalah placeholder replika — durasi sebenarnya tidak terukur.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel (slide berputar) | tidak tercatat (slide berputar; durasi tidak tercatat di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Marquee "LET'S CREATE SOMETHING REMARKABLE" | 18s / 40s linear infinite (scroll-left/scroll-right di CSS) | linear | terverifikasi |
| 3 | Stats counter (10x / 50% / 2x) | tidak tercatat (counter animasi dari 0; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 4 | Caret blink | 1.25s ease-out infinite (caret-blink di CSS) | ease-out | terverifikasi |
| 5 | Header (fixed, tanpa latar) | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 6 | DEMO REEL iframe | 0 <video> di HTML mentah; iframe "Kestrel Works 35 Reel 2024" tidak ada di HTML mentah; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Video XOTC ("Unable to play media.") | 0 <video> di HTML mentah; video gagal diputar teramati di browser; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Jam footer (Sarasota, berjalan) | tidak tercatat (jam footer berubah-ubah; interval tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 9 | Accordion / enter-exit | 0.2s ease-out (accordion-down/up); 0.15s ease (enter/exit) di CSS | ease-out / ease | terverifikasi |
| 10 | Hover / transform | transform .6s cubic-bezier(.23,1,.32,1), opacity .3s, filter .3s di CSS | cubic-bezier(.23,1,.32,1) | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks35.example — dicek terminal 28 Nov 2026, homepage 2.448 byte (JS shell), CSS 1 file, total 136.109 karakter.
- Font: Inter + FK Grotesk + Cormorant Garamond (serif).
- Warna token: #1a1a1a (57×), #e6e6e6 (37×), #d4af37 (13×), #f0f0f0, #FF0055, #0a0a0a.
- Durasi & easing: duration classes 300/500ms (3×), 100/200/400/700/1000ms (1×); transition-duration .3s (3×), .5s (3×), .15s, .1s, .2s, .4s, .7s, 1s; default transition duration .15s; transition transform .6s cubic-bezier(.23,1,.32,1), opacity .3s, filter .3s. Animasi: caret-blink 1.25s ease-out infinite; scroll-left/right 18s dan 40s linear infinite; accordion-down/up .2s ease-out; enter/exit .15s ease; pulse; spin. Easing tersering: ease (37×), ease-out (10×), ease-in-out (4×).
- Keyframes: accordion-down, accordion-up, caret-blink, enter, exit, pulse, scroll-left, scroll-right, spin.
- Layout & mobile: breakpoint 640 / 768 / 1024 / 1280 / 1536 px; radius tersering 4px, 2px; ukuran teks tersering 5rem, 6rem, 8rem, 4rem, 3.5rem, 3rem, 2.5rem, 2rem, 1.8rem. prefers-reduced-motion: 1 aturan.
- H1 di HTML mentah: TIDAK ADA (0 <h1> — homepage di-render JS; H1 hanya dari observasi browser).
- 0 <video> di HTML mentah; 0 <iframe> di HTML mentah; 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "Premium design agency merging timeless design principles with intelligent systems. Brand, web, product design, and illustration for the world's most ambitious companies."
- Folder /tmp/unfold-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

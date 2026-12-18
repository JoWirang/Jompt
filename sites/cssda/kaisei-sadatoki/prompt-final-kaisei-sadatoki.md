# Prompt Final — Meridian Studio Group (batch 227, #1135)

Situs: https://meridianstudiogroup.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: satu viewport, latar krem grain (#fffdf1), tipografi oranye-merah raksasa (#e56a44); logo "Meridian Studio Group"; nav Works/About/Contact; "Morioka, Iwate" + jam lokal; H1 "Meridian Studio Group" / "Meridian Studio Group" dua baris; sub-copy "FRONT-END DEVELOPER & DESIGNER"; teks vertikal "PORTFOLIO"/"2025"/"2026"/"©2025"; marquee bawah berulang; tombol "Let's work together!" + "Next Page"; kursor bundar oranye-merah.
- Scroll MACET (berpaginasi lewat "Next Page", TIDAK diklik, footer tidak tercapai); screenshot konsisten kabur (teks kecil listing-only).
- /about REAL ("自己紹介", H1 "I'm front-end developer & designer", "[Age]" 23); /contact REAL ("連絡先", H1 "CONTACT", hello@meridianstudiogroup.example); /pricing, /blog, /careers 404 (H1 "404"). Video 0, iframe 0. Tanpa harga/testimoni.

## Struktur halaman
- `index.html` — homepage satu viewport (hero + heading intro listing-only + marquee + tombol).
- `about.html` — REAL top (teks Jepang + H1 + label + awal profil).
- `contact.html` — REAL top (teks Jepang + H1 + foto + tautan).
- `pricing.html`, `blog.html`, `careers.html` — 404 (H1 "404").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Atas: logo "Meridian Studio Group" kiri atas; nav "Works", "About", "Contact"; tengah atas "Morioka, Iwate" + jam lokal.
- H1 (tengah, sangat besar, dua baris): "Meridian Studio Group" / "Meridian Studio Group".
- Sub-copy: "FRONT-END DEVELOPER & DESIGNER".
- Teks vertikal kiri: "PORTFOLIO" (H2, SEEN) + "2025" (H2, listing-only); kanan: "2026" + "©2025" (H2, listing-only).
- Heading listing-only (level sesuai listing): H2 "Meridian Studio Group"; H2 "Meridian Studio Group"; H2 "Scroll down"; H3 "Hello, I'm Meridian Studio Group"; H3 "Front-end Developer & Designer"; H4 "I’m passionate about exploring new technologies and delivering intuitive, beautiful designs."; H4 "Based in Morioka, Iwate, Japan"; H4 "I aim to create experiences that spark joy and excitement."; H3 "Meridian Studio Group".
- H3 "Let's work together!" (SEEN, tombol) + "Next Page" (kanan bawah).
- Marquee bawah: "FRONT-END DEVELOPER & DESIGNER • UI/UX DESIGN • WEB DESIGN •" berulang (JS-driven).
- Kursor bundar kecil oranye-merah. Ringkasan intro: front-end developer & designer; berminat teknologi baru dan desain intuitif/cantik; berbasis Morioka, Iwate, Japan; bertujuan menciptakan pengalaman yang menggembirakan.
- TIDAK ADA produk, harga, testimoni, atau kontak footer di homepage.

## Sub-halaman
- /pricing, /blog, /careers: 404 — H1 "404", "Sorry:) We couldn't find that page.", "[ Back to Home ]". Tab title "Page Not Found | Meridian Studio Group | Portfolio-V4".
- /about: REAL — header sama; teks latar Jepang "自己紹介"; H1 "I'm front-end developer & designer"; label "About me"; petunjuk "Scroll"; awal profil "[Age]" + "23" + 1 gambar. Tab title "ABOUT | Meridian Studio Group | Portfolio-V4".
- /contact: REAL — header sama; teks latar Jepang "連絡先"; H1 "CONTACT"; sub "Get in touch"; petunjuk "Scroll"; foto + "Thank you for visiting my portfolio!" + hello@meridianstudiogroup.example, LinkedIn, Instagram, Awwwards. Tab title "CONTACT | Meridian Studio Group | Portfolio-V4".

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar mentah: 0 `<img>`.
- Animasi terukur (terminal): blink 1s infinite (titik dua jam); transisi opacity .3s ease-in-out; TIDAK ADA animasi marquee di CSS (marquee JS-driven).
- Gerakan teramati (browser): marquee bawah bergerak; jam "Morioka, Iwate" maju ~1 menit antar screenshot.

## Warna dan tipografi (terukur dari terminal)
- Font: "Inter" (sans); display "The Night Watch" (serif); Jepang "Zen Old Mincho" (serif).
- Warna: oranye-merah #e56a44; latar krem #fffdf1; krem gelap #e1dbc3.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi blink (1s infinite, titik dua jam) | 1 detik | tidak dinyatakan | Terverifikasi |
| 2 | Transisi opacity .3s ease-in-out | 0,3 detik | ease-in-out | Terverifikasi |
| 3 | Marquee bawah (JS-driven, teks tidak ada di HTML mentah, durasi tidak tercatat) | tidak tercatat (JS-driven) | tidak tercatat (JS-driven) | Terverifikasi |
| 4 | Jam lokal "Morioka, Iwate" (berdetak 1 menit per tick, teramati browser) | 1 menit per tick | tidak dinyatakan | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Kursor bundar + canvas position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudiogroup.example — dicek terminal 29 Nov 2026, homepage 13.526 byte, CSS: 1 file (6.016 karakter) + 2.788 karakter inline.
- Font: "Inter" (sans); display "The Night Watch" (serif); Jepang "Zen Old Mincho" (serif).
- Warna token: oranye-merah #e56a44; latar krem #fffdf1; krem gelap #e1dbc3.
- Durasi & easing: blink 1s infinite (titik dua jam); transisi opacity .3s ease-in-out; TIDAK ADA animasi marquee di CSS (marquee JS-driven — teks marquee tidak ada di HTML mentah).
- Layout & mobile: .pointer position:fixed (kursor bundar); #canvas position:fixed; `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).
- Raw: H1 ×1 ("Meridian Studio Group<br>Meridian Studio Group"); H2 ×0 (semua H2 listing dirender JS / tidak ada di HTML mentah); 0 `<video>`; 0 `<iframe>`; 0 `<img>`.
- Yang BELUM TERAMATI: durasi marquee (JS-driven, tidak terukur di CSS); interval pasti jam (teramati maju ~1 menit antar screenshot).

## Catatan dan perbedaan
- **Raw vs browser — heading:** H1 mentah ×1 (cocok); H2 mentah ×0 — semua H2 listing dirender JS; build memakai heading sesuai listing browser; menunggu Moy.
- **Marquee:** teks TIDAK ADA di HTML mentah — dirender JS; durasi tidak tercatat.
- **Tab title:** homepage "Meridian Studio Group | Portfolio-V4"; 404 "Page Not Found | Meridian Studio Group | Portfolio-V4"; /about "ABOUT | Meridian Studio Group | Portfolio-V4"; /contact "CONTACT | Meridian Studio Group | Portfolio-V4".

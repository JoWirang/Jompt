# Prompt Final — Meridian Studio Nine (batch 229, #1143)

Situs: https://meridianstudionine.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: latar hitam penuh; logo "Meridian Studio Nine"; nav About/Work/Blog/Contact; TANPA H1 (hero teks span "Ciao, we are Meridian Studio Nine." / "We create solid strategies for ambitious brands."; kata berputar, durasi tidak diukur).
- Semua H2/H3/H4 listing-only (overlay intro hitam menutupi atas halaman; tangkapan tengah halaman tidak dilampirkan): 6 layanan, statistik 15+/100+/40+/3+, 3 proyek terpilih, 18 nama klien, 6 paket Journey (EUR), 6 butir "WHAT'S INCLUDED", 12 nama testimoni, penutup "GOT A BRAND ON YOUR HANDS?" / "LET'S TALK".
- /pricing redirect ke /contact/; /about REAL (H1 panjang); /blog REAL (artikel unggulan H2 + 6 judul); /contact REAL (H1 + Typeform 1 iframe); /careers 404 (H3 + H1). Video 4 mentah ("Unable to play media." di listing), iframe 0 di homepage. Footer hello@meridianstudionine.example, "Made in Rome, Italy", "© 2009—2026 Meridian Studio Nine".

## Struktur halaman
- `index.html` — homepage hitam (TANPA H1 — hero teks span + layanan + angka + proyek + harga Journey + testimoni + footer).
- `about.html` — REAL top (label "About us" + H1 panjang + 6 tag layanan).
- `blog.html` — REAL top (artikel unggulan H2 + H3 "LATEST ARTICLES" + 6 judul; TANPA H1).
- `pricing.html` — redirect ke /contact/ — dibangun sebagai konten /contact + panel catatan redirect.
- `contact.html` — REAL top (H1 + sub + panel Typeform iframe + label).
- `careers.html` — 404 (H3 "THIS PAGE DOESN'T EXIST" + H1 "It hurts to say it, but nobody's perfect." + tautan).
- `style.css` — gaya (hitam, teks putih).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Header: logo "Meridian Studio Nine" kiri; nav "About", "Work", "Blog", "Contact" kanan. Latar hitam penuh.
- Hero TANPA H1 (teks span): "Ciao, we are Meridian Studio Nine." / "We create solid strategies for ambitious brands." — kata berputar antar tangkapan; durasi tidak diukur; tidak ada tombol di tangkapan hero.
- H2 "BRAND BUILDERS FOR A TOUGH WORLD" + ringkasan; H2 "FROM LOGO TO FULL BRAND" + H4 "OUR SERVICES" + H3 "WHAT WE DO BEST" + 6 layanan; H4 "A FEW NUMBERS" + statistik; H2 "WORK THAT SPEAKS LOUDER THAN WORDS" + H3 "SELECTED WORK" + 3 proyek + 18 nama klien + panel video; H2 "PRICING — STARTING POINTS, NOT FINAL QUOTES" + H3 "PRICING" + 6 paket Journey + H3 "WHAT'S INCLUDED IN EVERY JOURNEY" + 6 butir; H2 "EVERY PROJECT IS CUSTOM. EVERY OUTCOME IS REAL."; H4 "TESTIMONIALS" + H2 "KIND WORDS, REAL RESULTS" + 12 nama; H2 "GOT A BRAND ON YOUR HANDS?" + H2 "LET'S TALK" + tombol.
- Footer: H4 + "GET IN TOUCH" + hello@meridianstudionine.example + "Made in Rome, Italy" + "© 2009—2026 Meridian Studio Nine".
- Semua H2/H3/H4 listing-only — panel catatan listing-only disertakan.

## Sub-halaman
- /pricing: redirect ke /contact/ — dibangun sebagai konten /contact + panel catatan redirect. Tab title "Start a Project · Meridian Studio Nine · Branding Studio in Rome".
- /about: REAL — label "About us" + H1 panjang + 6 tag layanan. Tab title "About Us · Independent Branding Studio · Meridian Studio Nine".
- /blog: REAL — artikel unggulan H2 "Why we say no to clients as a boutique branding studio" (Matteo Modica, 5 min read, 15.11.2026) + H3 "LATEST ARTICLES" + 6 judul. TANPA H1. Tab title "Insights on Brand Strategy & Design | Meridian Studio Nine Journal".
- /contact: REAL — H1 "We are an Italy-based boutique agency, working with selected clients worldwide." + sub + panel Typeform iframe "Tell us about your project." + "Begin here". Tab title "Start a Project · Meridian Studio Nine · Branding Studio in Rome".
- /careers: 404 — H3 "THIS PAGE DOESN'T EXIST" + H1 "It hurts to say it, but nobody's perfect." + "GO BACK HOME" / "OR" / "READ OUR BLOG". Tab title "Page Not Found • Meridian Studio Nine | Brand Strategy & Brand Design".

## Media dan animasi — ringkasan
- Video: 4 mentah (3 di listing saat footer, 1 saat mid-scroll — lazy loading), semua "Unable to play media." di listing. Iframe: 0 di homepage. Gambar mentah: 28 `<img>`.
- Animasi terukur (terminal): circletimer 15s linear; lds-dual-ring 1.2s ease-in-out infinite; transisi .5s ease-out (anim-fade/anim-upFade), .8s ease-out (anim-slow); loader `#preloader` ADA (position:fixed, layar penuh, hitam); menu mobile position:fixed, menu desktop position:absolute.

## Warna dan tipografi (terukur dari terminal)
- Font: "TT Hoves Regular/Medium/DemiBold/Bold".
- Warna: latar hitam #000; teks putih #fefefe; abu-abu #8a8a8a, #5E5E5E; aksen teal #00948C.
- `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi circletimer | 15 detik | linear | Terverifikasi |
| 2 | Animasi lds-dual-ring | 1,2 detik | ease-in-out | Terverifikasi |
| 3 | Transisi .anim-fade / .anim-upFade | 0,5 detik | ease-out | Terverifikasi |
| 4 | Transisi .anim-slow | 0,8 detik | ease-out | Terverifikasi |
| 5 | Transisi 1s ease-in-out | 1 detik | ease-in-out | Terverifikasi |
| 6 | Transisi .5s cubic-bezier(0.84, 0.01, 0.2, 1.01) | 0,5 detik | cubic-bezier(0.84, 0.01, 0.2, 1.01) | Terverifikasi |
| 7 | Elemen loader #preloader di HTML mentah | tidak tercatat | tidak tercatat | Terverifikasi |
| 8 | 4 `<video>` di HTML mentah | 4 `<video>` di HTML mentah | 4 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Menu mobile #menu-mobile position:fixed (terverifikasi di CSS); menu desktop position:absolute | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudionine.example — dicek terminal 29 Nov 2026, homepage 86.749 byte, CSS: 12 file, total 230.743 karakter. File molto-xlarge.css 0 byte setelah 1 retry (gagal diunduh, dicatat).
- Font: "TT Hoves Regular/Medium/DemiBold/Bold".
- Warna token: latar hitam #000; teks putih #fefefe; abu-abu #8a8a8a, #5E5E5E; aksen teal #00948C.
- Durasi & easing: circletimer 15s linear; lds-dual-ring 1.2s ease-in-out infinite; transisi .5s ease-out (anim-fade/anim-upFade), .8s ease-out (anim-slow), 1s ease-in-out, .5s cubic-bezier(0.84,0.01,0.2,1.01); 6 @meridianstudionine (shake-7/spin-ccw-1turn/spin-cw-1turn/wiggle-7deg hanya di framework Foundation, tidak dirujuk di app.css).
- Layout & mobile: #preloader position:fixed, 100vw/100vh, latar #000, z-index 1001 (gaya inline); #menu-mobile position:fixed; #menu-desktop position:absolute; `prefers-reduced-motion` TIDAK ADA (0 aturan).
- Raw: H1 ×5 (BERBEDA dengan listing browser TANPA H1 — lihat §12); H2 ×3; H3 ×4; 4 `<video>`; 0 `<iframe>`; 28 `<img>`; title mentah "Meridian Studio Nine · Boutique Branding Studio in Rome" (cocok).
- Yang BELUM TERAMATI: durasi putaran kata hero tidak diukur di browser; durasi overlay intro tidak tercatat.

## Catatan dan perbedaan
- **Tab title:** homepage "Meridian Studio Nine · Boutique Branding Studio in Rome"; /pricing "Start a Project · Meridian Studio Nine · Branding Studio in Rome"; /about "About Us · Independent Branding Studio · Meridian Studio Nine"; /blog "Insights on Brand Strategy & Design | Meridian Studio Nine Journal"; /contact "Start a Project · Meridian Studio Nine · Branding Studio in Rome"; /careers "Page Not Found • Meridian Studio Nine | Brand Strategy & Brand Design".
- **Redirect:** homepage meridianstudionine.example → meridianstudionine.example; /pricing → /contact/; /about, /blog, /contact hanya penambahan trailing slash.

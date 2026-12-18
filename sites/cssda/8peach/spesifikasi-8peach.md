# Spesifikasi — Vespera Digital (batch 229, #1141)

Situs: https://vesperadigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar putih; logo "Vespera Digital" + nav Home/About us/Services/Projects/Reviews/Contact us; "EN" (bergaris bawah) "UA"; "COLLABORATE ↘"; baris layanan "BRAND STRATEGY"/"BRAND IDENTITY"/"WEB DESIGN"/"DEVELOPMENT"/"PACKAGING DESIGN"; H1 "BRAND MARKETING AGENCY Vespera Digital"; sub-copy "We're a brand marketing agency that builds brands from scratch and guides them through growth, market entry, and transformation."; strip logo klien BRIGHT DESK/HUEFUL HOUSE/L'Atelier Moods/ЗЕЛЕНИЙ ДВІР/ORVEX/KLR studio/DECORA (sebagian terpotong); "( WHERE IT BEGINS )".
- Listing homepage: H1 ×1, H2 ×13, H3 ×16 (sebagian SEEN, sebagian listing-only). H2: "Everything starts with a sketch", "ABOUT US", "Projects", "SERVICES", "WHY CHOOSE US" (listing-only), "Trusted by clients", "Our Awards & Recognitions", "FAQ", "PEACH WITH US", footer "Based in"/"Services"/"Company"/"Industries"/"Contact".
- Scroll: PageDown bergerak teratur sampai footer; header tetap melekat (sticky) dan tampak abu-abu tembus pandang saat di-scroll. Reload: tanpa varian, kecuali karusel review kembali ke "Review 1 / 8".
- /about → /about-us/ REAL (H1 "Vespera Digital", sub "Brand marketing agency.", daftar 5 layanan, paragraf ringkasan, statistik "7+" dan "BUILT TO" sebagian terlihat). /contact → /contact-us/ REAL (H1 "CONTACTS", H2 "WE TURN BUSINESSES INTO STRONG BRANDS, READY FOR NEW MARKETS AND GROWTH", form Name/Phone/Email/Budget + checkbox layanan + "Submit"). /pricing, /blog, /careers: 404 yang sama (H1 "404" + "This page is out of season. The one you are looking for doesn't exist or has been moved." + "BACK HOME").
- Tombol mengambang "Ask AI Assistant" / "Ask AI Assistant about Vespera Digital — opens in a new tab" di kanan bawah semua halaman; tidak diklik.
- Video: jumlah tag tidak tercatat di listing (kontrol "Toggle playback"/"Toggle sound" + "Pause" di slide ORVEX); 1 mentah. Iframe: 1 di listing (widget "Top RateHub..." di footer); 3 mentah.
- TIDAK ADA harga di homepage. Statistik: 77+ proyek / 7+ tahun / 98% loyal / 8+ industri. Testimoni: 8 nama saja.

## §2 Struktur halaman
- `index.html` — homepage (header + baris layanan + H1 + strip klien + proyek + layanan + testimoni + penghargaan + FAQ + footer).
- `about.html` — REAL top (H1 "Vespera Digital" + sub + daftar layanan + ringkasan).
- `contact.html` — REAL top (H1 "CONTACTS" + H2 + form Name/Phone/Email/Budget + Submit).
- `pricing.html` — 404 yang sama (H1 "404" + gambar peach panel + copy + "BACK HOME").
- `blog.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, aksen peach).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header putih: logo "Vespera Digital" kiri; nav tengah "Home", "About us", "Services", "Projects", "Reviews", "Contact us"; kanan "EN" (bergaris bawah) "UA" + "COLLABORATE ↘".
- Main: baris layanan dengan ikon peach ("BRAND STRATEGY", "BRAND IDENTITY", "WEB DESIGN", "DEVELOPMENT", "PACKAGING DESIGN"); H1 besar berlapis "BRAND MARKETING AGENCY Vespera Digital"; sub-copy di kiri bawah H1; strip logo klien di bawah (BRIGHT DESK, HUEFUL HOUSE, L'Atelier Moods, ЗЕЛЕНИЙ ДВІР, ORVEX, KLR studio, DECORA — sebagian terpotong di tepi kanan); teks tengah-bawah "( WHERE IT BEGINS )".
- H2 "Everything starts with a sketch" + statistik 77+ DIGITAL PROJECTS / 7+ YEARS OF EXPERIENCE / 98% LOYAL CLIENT BASE / 8+ INDUSTRIES / WORLDWIDE COLLABORATIONS / FROM STRATEGY TO LAUNCH.
- H2 "ABOUT US" + ringkasan (bukan desain biasa atau pemasaran standar; strategi dulu, lalu produk, brand, dan bisnis yang bertumbuh) + panel video berlabel (kontrol "Toggle playback"/"Toggle sound").
- H2 "Projects" + 8 kartu H3 (ORVEX 2×, L'atelier Moods, BRIGHT DESK, KLR STUDIO, PIK Concept, ORLOV.SOLUTIONS, AIRNEST) + label proyek (Brand identity, Website Design, Brand strategy, Packaging design, Brand book, Website design & development, Brand design, Packaging concept & design, Branding) + panel video ORVEX + penanda "01 / 08" + "More projects".
- H2 "SERVICES" + 5 H3 layanan + ringkasan tiap layanan.
- H2 "WHY CHOOSE US" (listing-only) + 4 H3 listing-only (Strategy Before Creative, Systems, Not Elements, Built to Last, Ideas That Become Assets).
- H2 "Trusted by clients" + 8 nama testimoni + penanda "Review 2 / 8" + "More reviews".
- H2 "Our Awards & Recognitions" + 6 penghargaan (FolioNet Top 1% 2025–2022, RateHub Top 1000 Global, The Ledger Most Reviewed Global Leader, Award Gallery Website of the Day, Web Honours Site of the Day, Site Laurels of the Day).
- H2 "FAQ" + 6 pertanyaan saja (jawaban tidak teramati).
- H2 "PEACH WITH US" + "Email:", "Phone (Ukraine):", "Phone (US, CA):", "Want your business to grow or need more information?", "Contact our care team at hello@vesperadigital.example" + "GET A FREE BRAND CONSULTATION".
- Footer: H2 "Based in"/"Services"/"Company"/"Industries"/"Contact"; "We build brands designed to grow, scale, and enter new markets."; hello@vesperadigital.example; +38 000 555 01 20; +1 555 010 3176; Toronto/Odesa/Warsaw (tanpa alamat jalan); rating 5.0 RateHub + MapRank; widget iframe "Top RateHub..." (panel); "©2024–2026 Vespera Digital"; "Privacy Policy"; "Follow us on social media" (SocialBook, PhotoFeed, CallApp, ChatApp, WireApp).
- Gambar: semua tangkapan menunjukkan gambar terdekod; tidak ada area kosong atau galat loading saat scroll.

## §4 Sub-halaman
- /pricing: 404 — H1 "404", gambar peach di tengah (panel), "This page is out of season. The one you are looking for doesn't exist or has been moved.", tautan "BACK HOME". Tanpa konten pricing. Tab title "Page Not Found - Vespera Digital".
- /about → /about-us/: REAL — H1 "Vespera Digital", sub "Brand marketing agency.", daftar "BRAND STRATEGY", "BRAND IDENTITY", "WEB DESIGN", "DEVELOPMENT", "PACKAGING DESIGN", paragraf ringkasan (tim ahli strategi dan desain berpengalaman), statistik "7+" dan teks "BUILT TO" sebagian terlihat di bawah tampilan atas. Tab title "About Vespera Digital – Brand Marketing Agency Team of Strategists".
- /blog: 404 yang sama dengan /pricing. Tab title "Page Not Found - Vespera Digital".
- /contact → /contact-us/: REAL — H1 "CONTACTS", H2 "WE TURN BUSINESSES INTO STRONG BRANDS, READY FOR NEW MARKETS AND GROWTH", "We are ready to answer all your questions", "Let's book a call. Choose a time", "Or send a message", form Name/Phone/Email/Budget (opsi "2,000$ to 5,000$", "5,000$ to 15,000$", "15,000$ to 30,000$", "More than 50,000$") + checkbox layanan + "Submit". Tab title "Contact Us – Vespera Digital Brand Marketing Agency in Toronto".
- /careers: 404 yang sama dengan /pricing. Tab title "Page Not Found - Vespera Digital".

## §5 Media dan animasi — ringkasan
- Video: jumlah tag tidak tercatat di listing; 1 mentah. Frame video ORVEX berubah antar tangkapan; karusel review bergerak sendiri (2/8 → 4/8); karusel proyek "01 / 08". Durasi tidak diukur di browser.
- Iframe: 1 di listing (widget "Top RateHub..." footer); 3 mentah.
- Gambar mentah: 40 `<img>`.
- Animasi terukur (terminal): 35 @vesperadigital (clients-strip-loop 40s linear infinite; hero-marquee-loop 30s linear infinite reverse; psm-* 4.286s linear / cubic-bezier(.4,0,.2,1); pmd-draft-* 6s linear infinite); transisi transform .4s ease, opacity .3s ease, background 0.2s ease, color .28s; --psm-ease = cubic-bezier(.2,.8,.2,1).
- Loader ADA di HTML mentah (`.hero__loader`, dihapus JS saat hero termuat); durasi tidak tercatat.
- Header sticky teramati di browser; tidak ada aturan position:sticky/fixed untuk header di CSS.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "geometric sans".
- Warna: latar putih #fff; teks #110e0c / #000; aksen peach #f06f2c, #fe813f; abu-abu #555, #9f9c9b.
- `prefers-reduced-motion` ADA di CSS (6 aturan).

## §7 Animasi — ringkasan
- Keyframes: 35 — clients-strip-loop, hero-marquee-loop, pmd-draft-eight/peach/pixel/stem, psm-brand-eight/guides/peach/pixel/stem, psm-browser, psm-carton-seal, psm-click, psm-content, psm-cycle, psm-fold-bottom/front/guides/left/right/top, psm-ink-four/one/three/two, psm-laptop-button, psm-laptop-click-ring, psm-piece-four/one/three/two, psm-route-arrive/draw/travel.
- Durasi terukur: clients-strip-loop 40s; hero-marquee-loop 30s; psm-* 4.286s; pmd-draft-* 6s.
- Transisi: background 0.2s ease; opacity .3s ease; transform .4s ease; transform 0.3s ease; color .28s; opacity .2s, transform .3s.
- Variabel: --psm-ease = cubic-bezier(.2,.8,.2,1).
- Loader: ADA (`.hero__loader` di HTML mentah, dihapus JS saat hero termuat).
- Header: sticky teramati di browser; 0 aturan position:sticky di CSS; position:fixed ×1 di CSS (tombol "Ask AI Assistant").
- `prefers-reduced-motion`: ADA (6 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi clients-strip-loop | 40 detik | linear | Terverifikasi |
| 2 | Animasi hero-marquee-loop | 30 detik | linear | Terverifikasi |
| 3 | Animasi psm-* (brand/pixel/stem) | 4,286 detik | linear / cubic-bezier(.4, 0, .2, 1) | Terverifikasi |
| 4 | Animasi pmd-draft-* | 6 detik | linear | Terverifikasi |
| 5 | Transisi transform | 0,4 detik | ease | Terverifikasi |
| 6 | Transisi opacity | 0,3 detik | ease | Terverifikasi |
| 7 | Elemen loader .hero__loader di HTML mentah | tidak tercatat | tidak tercatat | Terverifikasi |
| 8 | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 9 | ADA `prefers-reduced-motion` di CSS (6 aturan) | ADA (6 aturan) | ADA (6 aturan) | Terverifikasi |
| 10 | Header sticky (teramati browser; tidak ada aturan position di CSS) | header sticky (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: jumlah tag tidak tercatat di listing; 1 mentah. Iframe: 1 di listing (widget "Top RateHub..." footer); 3 mentah. Gambar mentah: 40 `<img>`.

## §10 Testimoni
- 8 nama pemberi testimoni: Anonymous (Executive, PIK CONCEPT), Mira Calloway, Oksana Brill, Nadia Fenwick, Stefan Orlov, Larisa, Олена Мирна, Taras Velyk. Teks testimoni TIDAK dikutip — quote text not verified.

## §11 Harga
- TIDAK ADA harga di homepage. Harga hanya muncul sebagai opsi Budget di form /contact-us/: "2,000$ to 5,000$", "5,000$ to 15,000$", "15,000$ to 30,000$", "More than 50,000$".

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 781.841 byte; H1 ×1 ("BRAND MARKETING AGENCY Vespera Digital" — cocok dengan listing browser); H2 ×20; H3 ×25; 1 `<video>`; 3 `<iframe>`; 40 `<img>`; title mentah "Vespera Digital — Brand Marketing Agency" (cocok dengan tab title browser). CSS inline saja (26 blok `<style>`, 132.941 karakter); tidak ada file CSS eksternal.
- **Raw vs browser — video/iframe:** jumlah tag video tidak tercatat di listing browser (1 mentah); iframe 1 di listing vs 3 mentah (widget footer + 2 lainnya tidak dirinci di listing).
- **Tab title:** homepage "Vespera Digital — Brand Marketing Agency"; /pricing, /blog, /careers "Page Not Found - Vespera Digital"; /about "About Vespera Digital – Brand Marketing Agency Team of Strategists"; /contact "Contact Us – Vespera Digital Brand Marketing Agency in Toronto".
- **Redirect:** /about → /about-us/; /contact → /contact-us/.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.

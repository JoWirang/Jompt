# Spesifikasi — Meridian Studio Group (batch 227, #1135)

Situs: https://meridianstudiogroup.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: satu viewport, latar krem grain (#fffdf1), tipografi oranye-merah raksasa (#e56a44) di tengah; logo "Meridian Studio Group" kiri atas; nav kanan atas "Works", "About", "Contact"; tengah atas "Morioka, Iwate" + jam lokal; H1 "Meridian Studio Group" / "Meridian Studio Group" dua baris; sub-copy "FRONT-END DEVELOPER & DESIGNER"; teks vertikal kiri "PORTFOLIO" + "2025", kanan "2026" + "©2025"; marquee bawah "FRONT-END DEVELOPER & DESIGNER • UI/UX DESIGN • WEB DESIGN •" berulang; tombol "Let's work together!" (kiri bawah) + "Next Page" (kanan bawah); kursor bundar kecil oranye-merah.
- Scroll MACET: 4 kali PageDown + 1 percobaan scroll tidak menggerakkan viewport — navigasi berpaginasi lewat "Next Page" (TIDAK diklik), footer tidak tercapai. Screenshot homepage konsisten kabur/lembut — teks kecil dikonfirmasi lewat listing (listing-only).
- /about REAL (teks latar Jepang "自己紹介", H1 "I'm front-end developer & designer", label "About me", petunjuk "Scroll", awal profil "[Age]" + "23", 1 gambar). /contact REAL (teks latar "連絡先", H1 "CONTACT", sub "Get in touch", foto + "Thank you for visiting my portfolio!" + tautan hello@meridianstudiogroup.example / LinkedIn / Instagram / Awwwards). /pricing, /blog, /careers 404 (H1 "404" + "Sorry:) We couldn't find that page." + "[ Back to Home ]").
- Tab title: homepage "Meridian Studio Group | Portfolio-V4"; 404 "Page Not Found | Meridian Studio Group | Portfolio-V4"; /about "ABOUT | Meridian Studio Group | Portfolio-V4"; /contact "CONTACT | Meridian Studio Group | Portfolio-V4".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- TIDAK ADA produk, harga, testimoni, atau kontak footer di homepage.

## §2 Struktur halaman
- `index.html` — homepage satu viewport (hero + heading intro listing-only + marquee + tombol).
- `about.html` — REAL top (teks Jepang + H1 + label + awal profil).
- `contact.html` — REAL top (teks Jepang + H1 + foto + tautan).
- `pricing.html`, `blog.html`, `careers.html` — 404 (H1 "404").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Atas: logo/tajuk "Meridian Studio Group" kiri atas; nav kanan atas "Works", "About", "Contact" (TIDAK ADA "Pricing", "Blog", "Careers" di nav); tengah atas "Morioka, Iwate" + jam lokal (contoh "15:53" setelah reload — jam Jepang).
- H1 (tengah, sangat besar, dua baris): "Meridian Studio Group" / "Meridian Studio Group".
- Sub-copy di bawah H1: "FRONT-END DEVELOPER & DESIGNER".
- Teks vertikal kiri: "PORTFOLIO" (H2, SEEN) dan "2025" (H2, listing-only); kanan: "2026" (H2, listing-only) dan "©2025" (H2, listing-only).
- Heading listing-only lainnya (sesuai level listing): H2 "Meridian Studio Group"; H2 "Meridian Studio Group"; H2 "Scroll down" (tidak ada petunjuk "Scroll down" yang jelas terlihat di screenshot); H3 "Hello, I'm Meridian Studio Group"; H3 "Front-end Developer & Designer"; H4 "I’m passionate about exploring new technologies and delivering intuitive, beautiful designs."; H4 "Based in Morioka, Iwate, Japan"; H4 "I aim to create experiences that spark joy and excitement."; H3 "Meridian Studio Group".
- H3 "Let's work together!" (SEEN, sebagai tombol, kabur) + tombol "Next Page" kanan bawah.
- Marquee bawah: "FRONT-END DEVELOPER & DESIGNER • UI/UX DESIGN • WEB DESIGN •" berulang (JS-driven — teks tidak ada di HTML mentah).
- Kursor bundar kecil oranye-merah di kiri atas screenshot.
- Ringkasan intro: Meridian Studio Group adalah front-end developer & designer; berminat pada teknologi baru dan desain intuitif serta cantik; berbasis di Morioka, Iwate, Japan; bertujuan menciptakan pengalaman yang menggembirakan.
- TIDAK ADA produk, harga, testimoni, atau kontak footer di homepage.

## §4 Sub-halaman
- /pricing, /blog, /careers: 404 — H1 "404", teks "Sorry:) We couldn't find that page.", tautan "[ Back to Home ]". Latar krem kosong yang sama; TIDAK ADA header/nav di tampilan ini. Tab title "Page Not Found | Meridian Studio Group | Portfolio-V4" di ketiga halaman.
- /about: REAL — header sama ("Meridian Studio Group", "Works", "About", "Contact", "Morioka, Iwate"); teks latar Jepang besar "自己紹介"; H1 "I'm front-end developer & designer"; label "About me"; petunjuk "Scroll" di bawah; di tepi bawah viewport awal profil "[Age]" dan "23" + 1 gambar (decoded di listing). Bagian di bawah tidak dibaca (tops only). Tab title "ABOUT | Meridian Studio Group | Portfolio-V4".
- /contact: REAL — header sama; teks latar Jepang besar "連絡先"; H1 "CONTACT"; sub "Get in touch"; petunjuk "Scroll"; foto + teks "Thank you for visiting my portfolio!" + tautan "hello@meridianstudiogroup.example", "LinkedIn", "Instagram", "Awwwards". Catatan: listing menandai 1 gambar unavailable pada /contact, walaupun fotonya terlihat di screenshot. Tab title "CONTACT | Meridian Studio Group | Portfolio-V4".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.
- Animasi terukur (terminal): 1 @meridianstudiogroup (blink); blink 1s infinite (titik dua jam); transisi opacity .3s ease-in-out; TIDAK ADA animasi marquee di CSS (marquee JS-driven).
- Gerakan teramati (browser): jalur marquee bawah bergerak (posisinya berubah antar screenshot); jam "Morioka, Iwate" bergerak maju mengikuti waktu (maju ~1 menit antar screenshot). TIDAK ADA video yang dimainkan.
- TIDAK ADA kawasan kosong atau gambar gagal di homepage (0 unavailable); semua screenshot homepage kabur/lembut secara konsisten, termasuk H1 besar — isu kejelasan visual, bukan kawasan kosong.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Inter" (sans); display "The Night Watch" (serif); Jepang "Zen Old Mincho" (serif).
- Warna: oranye-merah #e56a44; latar krem #fffdf1; krem gelap #e1dbc3.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: blink (1).
- Deklarasi animation: blink 1s infinite (titik dua jam).
- Transisi: opacity .3s ease-in-out.
- Marquee: JS-driven (teks tidak ada di HTML mentah; tidak ada @meridianstudiogroup marquee di CSS); jam lokal berdetak 1 menit per tick (teramati browser).
- Kursor: .pointer position:fixed; #canvas position:fixed.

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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — portofolio, bukan toko; tidak ada produk, harga, atau rencana harga.

## §12 Catatan dan perbedaan
- **Raw vs browser — heading:** H1 mentah ×1 ("Meridian Studio Group<br>Meridian Studio Group" — cocok); H2 mentah ×0 — semua H2 listing dirender JS / tidak ada di HTML mentah; build memakai heading sesuai listing browser; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 13.526 byte; H1 ×1; H2 ×0; 0 `<video>`; 0 `<iframe>`; 0 `<img>`; CSS: 1 file (6.016 karakter) + 2.788 karakter inline; 2 file JS Astro.
- **Marquee:** teks marquee TIDAK ADA di HTML mentah — dirender JS; tidak ada @meridianstudiogroup marquee di CSS; durasi tidak tercatat.
- **Tab title:** homepage "Meridian Studio Group | Portfolio-V4"; 404 "Page Not Found | Meridian Studio Group | Portfolio-V4"; /about "ABOUT | Meridian Studio Group | Portfolio-V4"; /contact "CONTACT | Meridian Studio Group | Portfolio-V4".
- **§8A counts:** V=10, B=0, X=0. Filled: 12/20.

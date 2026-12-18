# Spesifikasi — Harbor Craft 20 (batch 226, #1127)

Situs: https://harborcraft20.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: portofolio gelap nyaris hitam gaya "investigation / terminal", aksen merah. Preloader otomatis ("INITIALIZING...", "SIGNAL TRACING...", counter %, "ACCESS GRANTED" di 100%) — lambat ~30 detik first load, lebih lambat setelah reload; hilang sendiri tanpa klik.
- H1 halaman terlihat: "Harbor Craft 20". Teks SEO Prancis TERPISAH di listing dengan H1 sendiri ("Harbor Craft 20 - Développeur Fullstack et Creative Technologist à Annecy") — listing-only, TIDAK dibangun sebagai H1 terlihat; dicatat di §12.
- Varian bahasa: first load copy hero BAHASA INGGRIS; setelah reload copy hero BAHASA PRANCIS (build memakai first load EN; varian §12). Telemetri loader acak antar load.
- 6 proyek: Rêverie, Nuit Blanche, Céleste, Les Petits Bilingues, Le Chiffre, Le Ciel Bleu. Statistik "6+ PROJETS", "3 ANS D'EXPÉRIENCE", "14+ TECHNOLOGIES", "100% INTERACTIF".
- 4 nama testimoni saja: JEAN-PIERRE MORIN, SOPHIE LAMBERT, MARC ANTOINE DUBOIS, ELISABETH ROUSSEAU.
- Form kontak NOM/EMAIL/MESSAGE + "ENVOYER"; footer email hello@harborcraft20.example; TIDAK ADA telepon/alamat.
- /pricing, /about, /blog, /contact, /careers: semuanya 404 Prancis bertema (H1 "404" + H2 "SESSION_LOST" + copy Prancis + "RECONNEXION AU TERMINAL" + "X: 0 Y: 0"); tab title "Harbor Craft 20 - Développeur Fullstack Interactif" di SEMUA 6 halaman.
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript, hidden).

## §2 Struktur halaman
- `index.html` — homepage (top bar + hero + evidence board + subject profile + projects + system capabilities + testimonials + 3D + kontak + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 "SESSION_LOST" yang sama.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Top bar: "W." dan "Honors" di tepi kiri (vertikal/kecil), logo kotak merah, "PORTFOLIO", "PORTFOLIO // 2026", nav tengah "HOME" / "PROJECTS" / "ABOUT" / "CONTACT" (first load Inggris; setelah reload label nav Prancis "PROJETS"), jam live di kanan, tombol "FR" / "EN", "MENU".
- Preloader (panel, hilang sendiri): "INITIALIZING...", "SIGNAL TRACING...", counter persentase, "ACCESS GRANTED" di 100%. First load 00% → 79% dalam 15 detik, 98% setelah 15 detik lagi; setelah reload masih 09% setelah ~2 menit, selesai setelah ~30 detik lagi.
- Hero: wordmark putih besar H1 "Harbor Craft 20" di atas grafis radar/lingkaran (panel berlabel) + foto portrait kecil di kanan (panel berlabel). Label: "TOP SECRET // CASE #2026", "PROJECT EVIDENCE", "ACTIVE - HIRING", "SCROLL TO INVESTIGATE". Koordinat hero "LAT: 48.8566 N" / "LON: 2.3522 E" (first load).
- Sub-copy (first load, Inggris): "Fullstack Developer. Backend Rigor & Frontend Interactivity. Seeking graduation opportunities."; "Fullstack Developer - Available for hire".
- H2 "EVIDENCE BOARD" (listing-only) + kata-kata evidence board: "E-COMMERCE", "WEB DEVELOPMENT", "INTERACTIVE EXPERIENCE", "FULL-STACK", "DESIGN", "CREATIVE", "INNOVATION", "FRONT-END"; H3 "E-COMMERCE" + "ECOMMERCE" ×2 (slide berulang, listing-only).
- H2 "SUBJECT PROFILE" (listing-only) + ringkasan (developer full-stack/mahasiswa di Annecy; menggabungkan ketelitian back-end dengan front-end interaktif; mencari peluang akhir studi).
- H2 "PROJECTS" (listing-only, didahului label "[ENQUÊTES & PROJETS]") + H2 "DOSSIER D'ENQUÊTE" (listing-only); 6 proyek (tanpa harga): "Rêverie" (pengalaman 3D imersif), "Nuit Blanche" (e-commerce), "Céleste" (ekosistem interaktif), "Les Petits Bilingues" (aplikasi edukasi), "Le Chiffre" (situs showcase/CMS), "Le Ciel Bleu" (situs showcase/CMS); tombol "EXPLORE THE PROJECT", "VOIR LE SITE", "VOIR LE PROJET".
- H2 "SYSTEM CAPABILITIES" (listing-only) + teknologi: "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind", "Node.js", "PHP", "Laravel", "MySQL", "PostgreSQL", "MongoDB", "Git", "Docker", "Three.js", "GSAP", "Figma".
- Statistik (listing Prancis, pasca-reload): "6+ PROJETS", "3 ANS D'EXPÉRIENCE", "14+ TECHNOLOGIES", "100% INTERACTIF".
- H2 "TESTIMONIALS" (listing-only) + 4 nama testimoni saja (H3, listing-only): "JEAN-PIERRE MORIN", "SOPHIE LAMBERT", "MARC ANTOINE DUBOIS", "ELISABETH ROUSSEAU" + panel "quote text not verified".
- H2 "This portfolio also exists in 3D" (SEEN) + label "IMMERSIVE_MODE 3D VERSION AVAILABLE" + tombol "ENTER 3D MODE".
- H2 "What if we worked together?" (SEEN) + form "NOM", "EMAIL", "MESSAGE" + tombol "ENVOYER" + email "hello@harborcraft20.example" + tombol "INITIATE CONTACT" + tautan "[ GITHUB ]", "[ LINKEDIN ]".
- Copy pendek lain: "2394ème enquêteur à consulter ce dossier", "S.O.S [SOS] [S.O.S]", "TOP SECRET // CASE #2026", "CASE FILE // #2026-01", "Honors", "LIVE FEED", "SECURE LINE ESTABLISHED", "© 2026 Harbor Craft 20".
- H3 "Harbor Craft 20" (footer, listing-only).
- Gerakan teramati (browser): persentase preloader + telemetri berubah terus ("LAT", "LON", "FREQ", "INIT_SEQ", "CAM", "SYS STATUS", timestamp); jam hero berdetak real-time; indikator "REC ●" / "LIVE FEED"; readout "X: 0 Y: 0" di halaman 404.
- TIDAK ADA area kosong setelah loading selesai; screenshot tengah dan footer berupa teks di latar hitam, tanpa gambar proyek yang terlihat di frame itu.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 bertema yang sama, bahasa Prancis, latar hitam: H1 "404" (merah), H2 "SESSION_LOST" (putih), teks "L'entité demandée est introuvable dans ce segment de la base de données. Il est possible que le lien soit rompu ou que l'accès ait été révoqué.", tautan/tombol "RECONNEXION AU TERMINAL", readout "X: 0 Y: 0". Tanpa nav, heading, atau konten pricing/about/blog/contact/careers. Tab title "Harbor Craft 20 - Développeur Fullstack Interactif" di kelima halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript, hidden — TIDAK dibangun sebagai iframe). Gambar mentah: 53 `<img>`; 1 decoded di tampilan atas, 0 decoded di screenshot tengah/footer.
- Animasi terukur (terminal): 37 @harborcraft20; radarSpin 2 detik linear infinite; scanScreen 8 detik linear infinite; scanDown 1,5 detik ease-in-out infinite; spin 1 detik linear infinite; spinCursor/rotateCube/scrollStripes 10 detik linear infinite; blinkFast .5 detik infinite alternate; statusBlink 1,5 detik infinite; pulse 2 detik infinite; cyberGlitch .5 detik infinite; transisi default .15 detik; all .3s (27×).
- Gerakan teramati (browser): preloader ~30 detik; jam hero berdetak; indikator "REC ●" / "LIVE FEED".

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Inter", "Rethink Sans", "Playfair Display" (Next.js).
- Warna: latar #000 / #020202 / #050505 / #080808; aksen merah (teramati browser).
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes (37): radarSpin, scanScreen, scanDown, spin, spinCursor, spinReverse, rotateCube, scrollStripes, blinkFast, statusBlink, pulse, cyberGlitch, panicBlink, vhsDistortion, fadeInCursor, collision-particle-burst, dll.
- Deklarasi animation: radarSpin 2 detik linear infinite; scanScreen 8 detik linear infinite; scanDown 1,5 detik ease-in-out infinite; spin 1 detik linear infinite; spinCursor 10 detik linear infinite; rotateCube 10 detik linear infinite; scrollStripes 10 detik linear infinite; blinkFast .5 detik infinite alternate; statusBlink 1,5 detik infinite; pulse 2 detik infinite; cyberGlitch .5 detik infinite; panicBlink .5 detik infinite; vhsDistortion .2 detik infinite; fadeInCursor .3 detik ease-out; collision-particle-burst .6 detik cubic-bezier(.165,.84,.44,1) forwards.
- Transisi: default .15 detik; all .3s (27×), opacity .3s, color .3s, transform .3s.
- Loader: ADA di HTML mentah (.cyber-loader, .loader-wrap, .loader-curtain; counter % JS-driven).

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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript). Gambar mentah: 53 `<img>`.

## §10 Testimoni
- Nama saja (H3, listing-only): JEAN-PIERRE MORIN, SOPHIE LAMBERT, MARC ANTOINE DUBOIS, ELISABETH ROUSSEAU + panel "quote text not verified". Teks testimoni TIDAK dikutip.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — tidak ada produk untuk dijual; 6 proyek portofolio tanpa harga.

## §12 Catatan dan perbedaan
- **Varian bahasa (reload):** first load copy hero BAHASA INGGRIS ("Fullstack Developer. Backend Rigor & Frontend Interactivity. Seeking graduation opportunities."; "Fullstack Developer - Available for hire"); setelah reload copy hero BAHASA PRANCIS ("Développeur Fullstack. Rigueur Backend & Interactivité Frontend. En recherche d'opportunité de fin d'études."; "Développeur Fullstack - Disponible pour embauche"). Build memakai first load (EN); varian Prancis dicatat di sini. Bahasa tidak bertahan antar reload; telemetri loader acak ("LAT: 48.8566 N" / "FREQ: 12.4 Hz" first load vs "LAT: 47.6854 N" / "FREQ: 18.5 Hz", "INIT_SEQ_99", "BYPASSING_FIREWALL" setelah reload).
- **Raw vs browser — heading:** H1 mentah ×2 ("Harbor Craft 20 - Développeur Fullstack et Creative Technologist à Annecy" SEO + "Harbor Craft 20") vs 1 H1 terlihat di browser ("Harbor Craft 20") — build memakai 1 H1 sesuai browser; teks SEO dicatat di sini, menunggu verifikasi Moy. H2 mentah ×6 vs H2 listing browser (SEO 4 + terlihat 8); H3 mentah ×63 (slide/carousel proyek berulang ×6: "Célia", "J. Pancras", "Voeux 2026", "Ciao", "H.A.N.D.S.", "Apogée", "K. Harbor Craft 20", "HUMAN?") vs 17 di listing browser — build memakai heading listing browser.
- **Raw vs browser — H2 penutup:** H2 mentah "Et si on collaborait ensemble ?" (Prancis) vs H2 browser "What if we worked together?" (Inggris, first load) — build memakai versi Inggris first load.
- **Raw vs browser — iframe:** 1 `<iframe>` mentah (GTM noscript, hidden, 0×0) vs 0 di listing browser — TIDAK dibangun sebagai iframe; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 148.967 byte; H1 ×2; H2 ×6; H3 ×63; 0 `<video>`; 1 `<iframe>`; 53 `<img>`; CSS: 2 file, total 130.344 karakter; loader ADA (.cyber-loader); "ACCESS GRANTED" tidak ada di HTML mentah (JS-rendered).
- **Tab title:** "Harbor Craft 20 - Développeur Fullstack Interactif" di SEMUA 6 halaman.
- **§8A counts:** V=10, B=0, X=0. Filled: 15/20.

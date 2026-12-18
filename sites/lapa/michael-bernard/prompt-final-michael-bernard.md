# PROMPT FINAL — Northbound 33 (#813, Lapa, batch 163)

Replika 1:1 homepage Northbound 33 (https://northbound33.example) + 5 sub-halaman, dari laporan inspeksi visual batch 163 dan nilai CSS terukur inspeksi terminal. Bahasa Prancis/Inggris sesuai laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. H1 browser panjang dalam bahasa Prancis; H1 kedua di footer "Let's Talk." ADA di browser view tetapi TIDAK ADA di HTML mentah — dibangun sebagai H1 per observasi browser. /pricing, /blog, /careers 404 minimal "PAGE NOT FOUND" tanpa navigasi/footer; /contact redirect ke homepage; /about live TANPA H1 berlabel. TIDAK ADA harga, cookie banner, video, atau iframe.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound33.example — dicek terminal 28 Nov 2026, homepage 951.808 byte, Lenis CSS 191 byte + Webflow CSS 290.378 byte + 19 blok &lt;style&gt; inline (20.824 karakter).
- Font: "Ppeditorialold", "Ppneuemontreal", "Ppneuemontreal Book", "Geistmono".
- Warna token (daftar teratas): #000, #fff, #ddd, #222, #f2f2f2, #aaa, #ccc, #999, #fafafa, #eee, #f3f3f3, #3898ec, #0082f3, #ff0, #ffdede, #ea384c.
- Durasi & easing: animation spin .8s linear infinite; menuOpen/menuClose memakai var(--nav--menu-open-duration)/var(--nav--menu-close-duration) ease-in-out forwards — nilai literal TIDAK ditemukan di CSS/HTML; transitions all .2s, all .25s, all .25s cubic-bezier(.445, .05, .55, .95), all .3s, all .35s cubic-bezier(.215, .61, .355, 1), background-color .1s, color .1s, opacity 0.3s linear, visibility 0.3s linear; easing tersering ease (14×), cubic-bezier(.445, .05, .55, .95) (2×), ease-in-out (2×), cubic-bezier(.215, .61, .355, 1) (1×). Keyframes menuClose, menuOpen, spin. Lenis smooth scroll (lenis.css 191 byte; Lenis 10× di HTML).
- Layout & mobile: container Webflow 940px; breakpoint 991/767/479 (max-width), 1024 (min-width); radius tidak tercatat di CSS; ukuran teks tidak tercatat di CSS; prefers-reduced-motion 0 aturan.
- 4 &lt;video&gt; bunny-bg__video (1920×1080, playsinline, muted) di HTML mentah — tidak teramati di browser; tidak dibangun. 0 iframe; 0 "cookie"; 0 "loader"; 0 "USD". H1 HTML mentah menambahkan kata "sincères et" dibanding H1 browser (terverifikasi lewat curl 28 Nov 2026); build mengikuti H1 BROWSER (per preseden Paperclip batch 152), varian mentah dicatat di §12 spec.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar terang #fff, teks hitam #000, aksen biru #3898ec untuk huruf alfabet hero. Font PP Neue Montreal untuk teks, PP Editorial Old untuk display.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Northbound 33 homepage (northbound33.example) plus 5 sub-pages, from the inspection report. French/English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Northbound 33"; button "MENU"; links "Accueil", "À propos", "Contact"; social links "LinkedIn", "Instagram", "Behance", "X", "Dribbble"; "EN", "FR"; button "Let's Talk.".
- Hero: H1 (browser wording) "Designer freelance à Nantes, passionné par la création d'expériences sur-mesure, j'adopte une approche centrée sur l'émotion pour concevoir des projets authentiques." Large display type "Creative Designer" over a labelled greyscale portrait panel: "Image panel — central greyscale portrait. The portrait was pending/unavailable during checks and only faintly visible behind the blue letters (dim, not a clear empty box)." Blue alphabet letters overlaid. Labels "SCROLL DOWN", "FREELANCE DESIGNER", "PARIS, FRANCE", "PORTFOLIO ©2025". Intro copy (summarised): a Nantes-based freelance designer focused on emotion-led, bespoke digital experiences.
- H2 "PROJETS SÉLECTIONNÉS".
- H2 "DISPONIBLE POUR FREELANCE" (availability banner).
- H2 "SÉLECTION DE PROJETS": 7 project cards with years — "AROD" (2025), "TONY BET" (2024), "Les Raptors" (2024), "B2L" (2024), "NOYEE" (2023), "COTE BLEUE" (2023), "MESSIKA" (2023). Buttons/labels "VOIR LE PROJET", "VOIR TOUS LES PROJETS". Note panel: "A large empty pale band was visible between the 'Les Raptors' section and the 'EMOTION FIRST' / awards area."
- H2 "MA VISION" + statistics: "10+ ANNEES D’EXPÉRIENCE", "50+ PROJETS REALISES", "20+ CLIENTS SATISFAITS", "10 RECOMPENSES & DISTINCTIONS". Vision copy (summarised): a decade of work across luxury, fashion and technology, aiming for distinctive, memorable experiences.
- H2 "MES SERVICES" (6 numbered): 1. IDENTITÉ VISUELLE / 2. DESIGN D’INTERFACE / 3. INTERACTION & ANIMATION / 4. ART DIRECTION / 5. MOTION & 3D / 6. CREATIVE DEVELOPER — covering identity, interface and interaction design, art direction, motion/3D and creative development.
- H2 "TEMOIGNAGES": 6 name-only cards — Antoine Rivière, Julie Martin, Marc Dupont, Sophie Laurent, Maxime Girard, Léa Fontaine. Each card carries the note "quote text not verified".
- H2 "RÉCOMPENSES": "Awwwards", "CSSDA", "The FWA", "Behance"; entries "SOTD", "Honorable Mention", "FWA of the Day", "Site of the Month", "Developer Award", "Featured in Design Gallery" / "Featured in Graphic Design".
- Footer: H1 "Let's Talk."; invitation copy (summarised: an invitation to work together); links "Email", "Behance", "Instagram", "Linkedin"; "© 2025 Northbound 33. Tous droits réservés."; "Fait avec ♥ à Nantes, France"; "Retour en haut".
- NO cookie banner, NO prices, NO video, NO iframe on any page.

SUB-PAGES:
- pricing.html — minimal 404. Title "Not Found". H1 "PAGE NOT FOUND"; no H2s. Text: "The page you are looking for doesn't exist or has been moved". Button "HOME". No navigation, footer, prices or other content. Large pale empty area around the heading.
- about.html — live, NO labelled H1. Title "About". Quoted headline (not a heading): "« Indépendant installé à Nantes et passionné par la création d'expériences digitales, j’adopte une approche centrée sur l’émotion pour concevoir des projets authentiques. »" No H2s at the top. Portrait on the left (labelled panel: "Image panel — portrait. One decoded image was present at the top; no loading failure was reported there."), headline on the right. Paragraphs (summarised): ten years of experience, work for luxury, fashion and technology clients, and a focus on emotion, detail and distinctive digital experiences. Further down: H2 "ARCHIVE (2022 - 2025)", "ARCHIVE (2021 - 2022)", "ARCHIVE (2018 - 2020)", with H3s "1. APPROCHE", "2. PHILOSOPHIE", "3. PARCOURS". No footer was recorded for /about — build it without a footer, with a note panel stating that.
- blog.html — minimal 404, identical to pricing.html.
- contact.html — redirects to the homepage; build it as the homepage.
- careers.html — minimal 404, identical to pricing.html.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b163-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Portret hero | 1 pending + 1 unavailable (load pertama); 2 unavailable (cek kedua); potret samar terlihat di balik huruf biru (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Menu | animation menuOpen/menuClose: var(--nav--menu-open-duration)/var(--nav--menu-close-duration) ease-in-out forwards — nilai literal tidak ditemukan di CSS/HTML | tidak tercatat (var(--nav--menu-open-duration), nilai tidak tercatat) | terverifikasi |
| 3 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Transitions | transitions all .2s/.25s/.3s/.35s; all .25s cubic-bezier(.445, .05, .55, .95); all .35s cubic-bezier(.215, .61, .355, 1); opacity 0.3s linear ada di CSS | cubic-bezier(.445, .05, .55, .95) / cubic-bezier(.215, .61, .355, 1) / linear | terverifikasi |
| 5 | Gambar proyek | 6 gambar sempat pending di koordinat sama dengan tinggi nol (placeholder lazy-load); kemudian 7–15 decoded, 0 pending/unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Gerakan halaman | tidak ada gerakan/autoplay/animasi yang terkonfirmasi dari screenshot statis; konten terungkap saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Video background | 4 &lt;video&gt; bunny-bg__video (1920×1080, playsinline, muted) di HTML mentah; tidak teramati di browser (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 8 | Lenis smooth scroll | Lenis smooth scroll (lenis.css 191 byte; Lenis 10× di HTML); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Halaman 404 | halaman 404 minimal dengan area kosong pucat besar di sekitar "PAGE NOT FOUND" (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | /contact redirect | /contact redirect ke homepage (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12. H1 counts: 2/1/0/1/2/1 (index/pricing/about/blog/contact/careers).

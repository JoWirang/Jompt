# PROMPT FINAL — Ridgeline 14 (#789, Lapa, batch 158)

Replika 1:1 homepage Ridgeline 14 (https://ridgeline14.example) + 5 sub-halaman, dari laporan inspeksi visual batch 158 dan nilai CSS terukur inspeksi terminal. Bahasa Prancis (copy situs) + Inggris untuk panel catatan. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline14.example — dicek terminal 28 Nov 2026, homepage 228.284 byte, TIDAK ADA file CSS eksternal; 1 blok &lt;style&gt; inline (17.030 karakter).
- Font: "BebasNeue", "Okomito".
- Warna token: #000, #fff, #c4c4c4, #848484, #ececec.
- Durasi & easing: transform 1.3s cubic-bezier(.19,1,.22,1); transform .8s cubic-bezier(.19,1,.22,1); transform .8s cubic-bezier(.23,1,.32,1) (delay .4s / 1.2s / var(--delay, 1s)); fade-in 1s cubic-bezier(.23,1,.32,1) forwards; rotation 1s linear infinite; slideInUp 1s cubic-bezier(.23,1,.32,1) forwards; slideOut 1s cubic-bezier(.23,1,.32,1) forwards; show var(--total) steps(1) infinite (--total: 9s, halaman 404). Easing tersering: cubic-bezier(.23,1,.32,1) (9×), lalu cubic-bezier(.19,1,.22,1) (3×). Keyframe marquee ada di CSS tapi TIDAK ADA aturan animation yang memakainya.
- Layout & mobile: breakpoint 641px / 961px; ukuran teks tersering 4.8rem, 2rem, 1.4rem, 1.6rem, 3.4rem, 10rem; html font-size base 62.5%; border-radius 50% (spinner), 1rem. Loader: .o-loader fixed full-screen z-9999; spinner .m-loaderSection__loader 30px, border 3px solid, border-radius 50%.
- H1 HTML mentah: "Studio-atelier dédié à la création d'œuvres contemporaines" (class tx-xs) — BERBEDA dari H1 observasi browser; build memakai H1 observasi browser (lihat §12 spec).
- 0 &lt;video&gt; / 0 &lt;iframe&gt; di HTML mentah; 1 hit "cookie" (skrip Matomo, disableCookies); 30 hit "loader" (.o-loader + spinner).
- Folder ~/workspace/b158-work/cek/chd-art-maker/ dihapus setelah build selesai; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam-putih, tipografi besar BebasNeue / Okomito. Latar hitam untuk hero, putih untuk konten.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 14 homepage (ridgeline14.example) plus 5 sub-pages, from the inspection report. French site copy as recorded; English only for note panels. Use the BROWSER-observed H1 on the homepage.

HOMEPAGE (index.html):
- Hero (black): H1 "STUDIO-ATELIER DE CRÉATION CONTEMPORAINE (ÉTUDE, FABRICATION, INSTALLATION)"; links "SCROLLER", "EN SAVOIR PLUS". Labelled panel: "Black-and-white hero photograph: scaffolding / stage structure with light beams and the Rick Owens Sleeping Pod."
- Note panel: "On first load the viewport was entirely black, with 3 images pending; the hero then appeared as black with large white 'Ridgeline 14' lettering, while the browser check repeatedly reported 1 image unavailable at (0, 236), size 331 × 16. After the single reload the hero photograph loaded fully, with 3 images decoded and 0 unavailable."
- Intro: H2 "Ridgeline 14 EST À LA FOIS UN ATELIER DE FABRICATION ET UN STUDIO DE CONCEPTION TECHNIQUE." Summary line: 25 years of experience working with artists, galleries and institutions on technically complex works. Labels "CONCEPTION", "RÉALISATION".
- H2 "NOS EXPERTISES": four groups — "ÉTUDIER" ("CONCEPTION TECHNIQUE", "INGÉNIERIE & PROTOTYPAGE", "CALCULS STRUCTURELS", "MODÉLISATION 3D", "PROTOTYPAGE"), "RÉALISER" ("FABRICATION SUR MESURE", "ASSEMBLAGE", "FINITIONS", "CONTRÔLE QUALITÉ"), "INSTALLER" ("TRANSPORT & LOGISTIQUE", "MONTAGE SUR SITE", "MISE EN SERVICE", "SUIVI & MAINTENANCE"), "RESTAURER" ("DIAGNOSTIC", "CONSERVATION PRÉVENTIVE", "TRAITEMENT DES MATÉRIAUX", "DOCUMENTATION").
- "QUELQUES CHIFFRES" stats: "25+" / "ANNÉES D'EXPÉRIENCE"; "150" / "COLLABORATIONS AVEC DES ARTISTES"; "40" / "PAYS"; "100%" / "PROJETS RÉALISÉS DANS LE MONDE"; "3000 m²" / "SURFACE D'ATELIER"; "500 m²" / "ATELIER MÉTAL"; "1000 m²" / "ATELIER BOIS"; "200 m²" / "ATELIER COMPOSITE"; "25" / "PERSONNES DANS L'ÉQUIPE"; "10" / "PARTENAIRES ET INSTITUTIONS"; "2000" / "VISITEURS PAR AN"; "3" / "SITES"; "30000" / "PIÈCES PRODUITES".
- H2 "NOS PROJETS": project panels (labelled, NOT images): "RICK OWENS — SLEEPING POD" (2025), "KATHARINA GROSSE — STUDIO PAINTINGS" (2024), "SUBODH GUPTA — UNTITLED" (2023), "SUBODH GUPTA — COOKING THE WORLD" (2023 and a second entry, 2022), "CLAUDE LÉVÊQUE — 4", "CLAUDE LÉVÊQUE — D'UN SOLEIL RETROUVÉ". Link "VOIR TOUS LES PROJETS". Note panel: "During the scroll there were large blank white areas in the Projects section between project titles, where project images were not visible until they reached the lower edge of the viewport, and a large blank white area below the intro / 'CONCEPTION → RÉALISATION' block."
- H2 "PARTENAIRES ET INSTITUTIONS": "CENTRE POMPIDOU", "MUSÉE D'ART MODERNE DE PARIS", "PALAIS DE TOKYO", "MUSÉE DU LOUVRE", "FONDATION LOUIS VUITTON", "GALERIES LAFAYETTE", "KANAL", "CENTRE POMPIDOU-METZ", "MUSÉE D'ORSAY", "MUSÉE PICASSO", "BIENNALE DE VENISE", "MOMA", "TATE MODERN", "GUGGENHEIM BILBAO", "CENTRE POMPIDOU MALAGA", "FONDATION CARTIER", "PALAIS DES BEAUX-ARTS DE LILLE", "MUSÉE DES BEAUX-ARTS DE MONTRÉAL", "ART BASEL", "FIAC", "FRIEZE", "MUSÉE D'ART CONTEMPORAIN DE MONTRÉAL", "LAFAYETTE ANTICIPATIONS".
- H2 "LATEST NEWS": "L'EXPOSITION « LUMIÈRES » OUVRE SES PORTES" — "12 NOV. 2025"; "Ridgeline 14 REÇOIT LE LABEL EPV" — "28 OCT. 2025"; "NOUVELLE COLLABORATION AVEC LE MUSÉE DU LOUVRE" — "15 SEPT. 2025". Link "VOIR TOUTES LES ACTUALITÉS". Note panel: "The 'LATEST NEWS' section showed a large black blank area with no news images visible, only a thin green sliver at the left edge in the footer view."
- Labels: "ENTREPRISE DU PATRIMOINE VIVANT", "EPV", "CERTIFICATION ISO 9001", "LABEL EPV", "MEMBRE DE LA FRENCH FAB", "ATELIER D'ART DE FRANCE".
- Footer: H2 "Ridgeline 14"; "500 RUE RAYMOND RECOULY 34070 MONTPELLIER, FRANCE", "TÉL. +33 4 67 99 99 99", "EMAIL hello@ridgeline14.example", "MENTIONS LÉGALES", "POLITIQUE DE CONFIDENTIALITÉ", "CGV", socials "INSTAGRAM", "LINKEDIN", "FACEBOOK", "X", "YOUTUBE", "DISCORD", "BEHANCE", "DRIBBBLE", "VIMEO"; city list "PARIS", "MONTPELLIER", "NEW YORK", "LONDRES", "TOKYO", "SÉOUL", "VENISE", "MILAN", "BERLIN", "BRUXELLES", "GENÈVE", "MADRID", "LOS ANGELES", "SHANGHAI", "DUBAÏ", "SINGAPOUR", "SYDNEY", "TORONTO", "MONTRÉAL", "MEXICO", "SÃO PAULO", "BUENOS AIRES", "LE CAIRE", "JOHANNESBURG", "MUMBAI", "HONG KONG", "PÉKIN", "MOSCOU", "ISTANBUL", "ATHÈNES", "ROME", "AMSTERDAM", "VIENNE", "PRAGUE", "VARSOVIE", "STOCKHOLM", "OSLO", "COPENHAGUE", "HELSINKI", "DUBLIN", "LISBONNE", "BARCELONE", "MARSEILLE", "LYON", "NICE", "BORDEAUX", "NANTES", "STRASBOURG", "LILLE", "TOULOUSE"; "© 2026 Ridgeline 14. TOUS DROITS RÉSERVÉS."; links "DÉCOUVRIR", "CONTACTER L'ÉQUIPE".
- Note panel: "The transparent sticky header repeatedly overlapped body text in screenshots — navigation over the intro paragraph, over 'ÉTUDIER', and project titles overlapping each other (for example 'SUBODH GUPTA' over 'RICK OWENS SLEEPING POD')."
- NO prices, NO cookie dialog, NO video anywhere.

SUB-PAGES:
- pricing.html, about.html, blog.html, careers.html — IDENTICAL "Erreur 404" pages: H1 "C H D A R T M A K E R" (spaced letters); "DÉSOLÉ, LA PAGE DEMANDÉE N'EXISTE PAS.", "RETOUR À L'ACCUEIL", large "404". Labelled panel: "Gallery photograph background with neon signs reading '(R)EVOLUTION', '(W)HIT(E)' and '(T)HERE'." NO navigation or footer. Note panel: "The page first rendered as an entirely black screenshot (0 images decoded), then the photograph appeared after a few seconds."
- contact.html — H1 "NOUS CONTACTER"; H2s "Ridgeline 14 EST À LA FOIS UN ATELIER DE FABRICATION ET UN STUDIO DE CONCEPTION TECHNIQUE." and "NOTRE ATELIER". Navigation "PROJETS", "EXPERTISES", "À PROPOS", "CONTACT", "FR — EN". Summary paragraph: 25+ years of experience and an invitation to discuss a project. Address "500 RUE RAYMOND RECOULY 34070 MONTPELLIER FRANCE". Labelled panel: "Black-and-white workshop photograph at lower right." NO form visible at the top of the page.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b158-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Header letters slideInUp | 1s cubic-bezier(.23,1,.32,1) forwards, delay var(--delay, 0s/1s) | cubic-bezier(.23,1,.32,1) | terverifikasi |
| 2 | Header letters slideOut | 1s cubic-bezier(.23,1,.32,1) forwards, delay .4s | cubic-bezier(.23,1,.32,1) | terverifikasi |
| 3 | Lazy image fade-in | 1s cubic-bezier(.23,1,.32,1) forwards (img[data-lazy].-loaded) | cubic-bezier(.23,1,.32,1) | terverifikasi |
| 4 | Loader spinner rotation | 1s linear infinite (.m-loaderSection__loader, 30px) | linear | terverifikasi |
| 5 | Transform transitions | 1.3s cubic-bezier(.19,1,.22,1); 0.8s cubic-bezier(.19,1,.22,1) / cubic-bezier(.23,1,.32,1), delay .4s/1.2s | cubic-bezier(.19,1,.22,1) / cubic-bezier(.23,1,.32,1) | terverifikasi |
| 6 | 404 image cycling (show) | 9s steps(1) infinite (--total: 9s, .t-error .a-image) | steps(1) | terverifikasi |
| 7 | Keyframe marquee | keyframe marquee ada di CSS; tidak dipakai aturan animation mana pun | tidak tercatat | terverifikasi |
| 8 | First-load black screen / hero | viewport hitam saat load pertama, 3 gambar pending; setelah reload hero termuat penuh, 3 decoded, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Video | 0 &lt;video&gt; di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Cookie | 1 hit "cookie" di HTML mentah (skrip Matomo, disableCookies); tidak ada dialog cookie teramati di browser | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).

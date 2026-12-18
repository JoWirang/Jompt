# PROMPT FINAL — Halftone Studio Systems (#783, Lapa, batch 157)

Replika 1:1 homepage Halftone Studio Systems (https://halftonestudiosystems.example) + 5 sub-halaman, dari laporan inspeksi visual batch 157 dan nilai CSS terukur inspeksi terminal. Bahasa Prancis (situs berbahasa Prancis). Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — tidak ada testimoni di laporan ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halftonestudiosystems.example — dicek terminal 28 Nov 2026, homepage 176.473 byte, CSS 9 file (WordPress), total 72.801 karakter.
- Font: Telegraf.
- Warna token: #141414, #ececec, #767676, #EA5B0C, #f0f0f0, #8b8b8b, #484848.
- Durasi & easing: a-scroll-arrow 1.5s infinite (+ reverse); a-scroll-rotate 10s/20s linear infinite; s-hero-vision-baseline 25s linear infinite; s-hero-vision-title 15s linear infinite; loading-cursor keyframe; clip-path .6s cubic-bezier(0.86, 0, 0.07, 1); --transition-duration: 0.6s; --transition-easing: cubic-bezier(0.19, 1, 0.22, 1). Easing tersering: linear (21x), cubic-bezier(0.215, 0.61, 0.355, 1) (15x), cubic-bezier(0.23, 1, 0.32, 1) (13x).
- Breakpoint: max-width 987px (43x), 767px landscape, 1280px, min-width 1920px. Radius tersering: 50%. Ukuran teks tersering: .625rem, .6666666667rem, .75em, 11px, 14px, 4.4444444444rem, 3.3333333333rem.
- 4 &lt;video&gt; di HTML mentah (autoplay, muted, loop, playsinline); semua "Unable to play media." di browser. 1 &lt;iframe&gt; = GTM noscript tersembunyi. H1 di HTML mentah berisi teks judul situs, bukan H1 observasi browser. 13 hit "loader" (div.site-loader ada di HTML mentah); 73 hit "cookie".
- Folder /tmp/b157-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam-putih dominan, tipe display sangat besar, aksen oranye #EA5B0C. Font Telegraf. Radius 50% untuk elemen melingkar. Header sticky.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halftone Studio Systems homepage (halftonestudiosystems.example) plus 5 sub-pages, from the inspection report. French copy only, taken from the report text.

HOMEPAGE (index.html):
- Sticky header: wordmark "Halftone Studio Systems" top left; links "WORK", "VISION", "L'AGENCE", "CONTACT" and a "Menu" control. Header text white on the black hero, black on the white body.
- Hero (full-screen black): H1 "La Marque au cœur ."; "L'Agence de Halftone Studio Systems pour les marques qui veulent inspirer."; paragraph beginning "Ici, le cœur n'est pas un symbole, c'est une méthode." + note panel "Paragraph continues — full text not recorded in the observation report."; labelled video panels (NOT videos): five hero video panels, each with the note "Unable to play media. — video did not play during observation."
- Vision section: H2 "Une vision, trois expertises"; three numbered items "01 / Stratégie", "02 / Identité", "03 / Communication"; row of figures without labels — "20+", "30+", "2020", "10", "4", "150", "50" — with the note "Figure labels were not legibly captured in the screenshots."; copy "Vous cherchez à (re)donner du sens à votre marque ?" and "Nous sommes une agence de Halftone Studio Systems indépendante et parisienne."; four additional labelled video panels for the vision section videos, each "Unable to play media."
- Work section: very large outlined "WORK" marquee/heading; staggered two-column project grid of labelled panels (NOT images): "Hippy Market" (Brand / Stratégie), "Mitwit" (Stratégie), "Newton Offices" (Stratégie), "Centrakor" (Brand / Stratégie), "Advini" (Brand / Stratégie), "Extia" (Brand / Stratégie); button/link "VOIR TOUS LES PROJETS ↗".
- Note panel: "Blank gap observed: between the last work project (Extia) and the black clients marquee there was a large expanse of blank white space with no visible text or image — recorded as observed, without a cause assigned."
- Clients section: black horizontal marquee repeating client names with "+" separators: "Advini", "Caliceo", "Comet", "Durance", "Extia", "Kilo Shop", "L'Oreal", "Newton Offices", "Les Fermes De Gally", "Tailor Corner", "Revol", "Vignobles De La Vallée Du Rhône", "Wellpharma".
- Footer (black): very large "hello@halftonestudiosystems.example" email link; "Menu" (Work, Vision, L'Agence, Contact); "Nous suivre" (Instagram, LinkedIn); "Adresse" ("50 Rue Sainte-Anne 75002 Paris"); "Téléphone" ("+33 1 42 57 53 47"); "Mentions légales"; "Gestion des Cookies"; "Crédits"; credits "Direction Artistique — Halftone Studio Systems", "Design — Waaark", "Développement — incredibles", "©Halftone Studio Systems"; circular scroll-up control at bottom right.
- Cookie dialog (translucent grey bar, centre-bottom): "Notre site utilise des cookies pour améliorer votre expérience utilisateur et analyser le trafic grâ…" with link "notre utilisation des cookies" and three buttons "REFUSER", "ACCEPTER", "Personnaliser mon choix". NO prices anywhere.

SUB-PAGES:
- pricing.html, about.html, blog.html, careers.html — IDENTICAL 404 pages: H1 "ERREUR 404" (giant, overflowing the viewport); link "RETOUR À L'ACCUEIL ↗"; cookie dialog at centre-bottom; same footer and client marquee structure as the homepage. Title "Page non trouvée - Halftone Studio Systems". NO H2, NO prices/plans (pricing), NO agency content (about), NO blog listing (blog), NO careers content (careers).
- contact.html — black full-screen page: H1 "Mettons votre marque au cœur :"; very large "hello@halftonestudiosystems.example" email link; "Adresse — 50 Rue Sainte-Anne 75002 Paris"; "Téléphone — +33 1 42 57 53 47"; "Instagram" and "LinkedIn". Cookie dialog at centre-bottom. NO H2, NO contact form, NO map, NO opening hours. Note: "The live URL redirects from /contact to /contact/ (trailing slash)."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b157-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (entry) | teks hero tiba terfragmentasi lalu menetap (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Scroll arrow | animation a-scroll-arrow 1.5s infinite (+ reverse) ada di CSS | tidak tercatat | terverifikasi |
| 4 | Scroll rotate | animation a-scroll-rotate 10s/20s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Vision baseline | animation s-hero-vision-baseline 25s linear infinite ada di CSS | linear | terverifikasi |
| 6 | Vision title | animation s-hero-vision-title 15s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Transisi umum | --transition-duration: 0.6s; --transition-easing: cubic-bezier(0.19, 1, 0.22, 1) ada di CSS | cubic-bezier(0.19, 1, 0.22, 1) | terverifikasi |
| 8 | Video | 4 <video> di HTML mentah (autoplay, muted, loop, playsinline); semua "Unable to play media." di browser | tidak tercatat | terverifikasi |
| 9 | Loader | loader ada di HTML mentah (div.site-loader) | tidak tercatat | terverifikasi |
| 10 | Marquee klien | marquee klien bergerak horizontal (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 12. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).

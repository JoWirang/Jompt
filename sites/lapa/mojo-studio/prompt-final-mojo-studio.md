# PROMPT FINAL — Forma Lab Group (#732, Lapa, batch 147)

Replika 1:1 situs Forma Lab Group (https://formalabgroup.example) — homepage + 5 sub-halaman (/pricing, /about, /blog, /careers 404; /contact halaman nyata). Tulis SEMUA copy dari spesifikasi `spesifikasi-mojo-studio.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Loader overlay di tiap halaman: "ON Y EST (PRESQUE)" di atas latar pucat dengan rainbow arcs; menghilang setelah load.
- Header (sticky, blok kiri atas): logo rainbow arcs + "Forma Lab Group"; nav vertikal "NOS PROJETS", "P’TIT COUP DE Forma Lab Group", "L’AGENCE", "NOS CLIENTS", "CONTACT". TIDAK ADA header button terpisah.
- Hero: teks display besar (BUKAN heading) "WE ARE" / "Forma Lab Group" / "ORIGINAL" / "NICE" / "CONTENT", panel gambar abu di kiri "NICE", lalu H1 "AGENCE DE CRÉATION DE CONTENUS", panah bawah. TIDAK ADA hero button.
- Showreel: panel hitam berlabel (BUKAN <video>): status "Video — Unable to play media." + kontrol teks "PAUSE", "PLAY", "00:00", "SOUND OFF", "ON", "CLOSE".
- Latest projects: "DERNIER PROJET" — "NOUVELLES TENUES" (Courir), "ET PUIS, IL Y A 10 ANS." (Les Maisons des Femmes Restart), "L’IDÉE, C’EST VOUS." (LEGAL PLACE); masing-masing "DÉCOUVRIR".
- "NOS PROJETS" (H2): 5 proyek sesuai spesifikasi §5 (01 Chronodrivus Tranquillus / Chronodrive; 02 Hydra / Patyka; 03 35 Min Chrono / Wash Me; 04 Transaswing - Laissez vous porter / Lafuma; 05 Titanesque ! / Brico Dépôt). Link "TOUS NOS PROJETS".
- Agency words: "ÉCLAIRÉE", "CRÉATIVE", "INDÉPENDANTE".
- CTA: "BESOIN DE CONTENUS ? ON EST LÀ POUR ÇA." dan "BESOIN D’UN P’TIT COUP DE Forma Lab Group ?", tombol "Contactez-nous" dan "CONTACTEZ-NOUS".
- Footer: "Forma Lab Group", "AGENCE DE CRÉATION DE CONTENUS", "PARIS"; link "MENTIONS LÉGALES", "CGV 2026", "CONTACT", "COOKIES", "BEAUCOUP CREDITS", "INSTAGRAM", "LINKEDIN" + nav footer berulang. TIDAK ADA copyright line.
- Cookie dialog kiri bawah: heading "Préférences concernant les cookies", teks "Ce site utilise des cookies et vous permet de contrôler ceux que vous souhaitez activer.", tombol "ACCEPTER" dan "PRÉFÉRENCES".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, careers.html: SEMUA 404 identik. Judul tab "Page not found - Forma Lab Group". H1 "ERREUR 404". Stiker "ERREUR 404" dan "OUPS". Link "PAGE D’ACCUEIL" (ke index.html). Loader "ON Y EST (PRESQUE)" di tiap load. Cookie dialog seperti homepage.
- contact.html: judul tab "Contact - Forma Lab Group - Agence de création de contenus à Paris". Teks atas "UN PETIT MOT DOUX" dan "ON EST LÀ POUR VOUS ÉCOUTER…". TIDAK ADA H1 di halaman ini. Detail: "hello@formalabgroup.example", "4, RUE DES ORMEAUX", "75011 PARIS", "01 83 64 76 16", "INSTAGRAM", "LINKEDIN". Form dengan dropdown "VOUS ÊTES ?", "AGENCE DE COM", "JE SUIS…", "UNE MARQUE", "UN INDÉPENDANT", "UN AUTRE STUDIO", catatan reCAPTCHA sesuai spesifikasi §9, tombol "ENVOYER". Cookie dialog seperti homepage.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Video showreel dibangun sebagai panel hitam berlabel (BUKAN <video>); 8 elemen <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 di contact.html (tidak punya H1 live).
- JANGAN mengarang testimoni atau teks apa pun.
- TIDAK ADA harga di situs ini.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader "ON Y EST (PRESQUE)" | loader ada di HTML mentah (loader__title heading-50/md:heading-90); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Video showreel | 8 <video> di HTML mentah (loop, muted, playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Hero display text | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Thumbnail proyek (blank → load saat scroll) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Header (sticky) | tidak tercatat (header sticky teramati; durasi tidak tercatat di CSS) | tidak tercatat | BELUM terverifikasi |
| 6 | Marquee / kata agensi | animation marquee var(--marquee-duration) linear infinite paused di CSS; nilai --marquee-duration tidak tercatat | linear | terverifikasi |
| 7 | Spin | animation spin 2s linear infinite ada di CSS | linear | terverifikasi |
| 8 | Hover tombol/link | transition all 0.3s ease-in ada di CSS | ease-in | terverifikasi |
| 9 | Cookie dialog | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | Kartu proyek (hover) | transition transform .5s var(--back-out) ada di CSS | cubic-bezier(0.34, 1.56, 0.64, 1) | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://formalabgroup.example — dicek terminal 28 Nov 2026, homepage 604.250 byte, CSS 2 file (88.480 + 42.617 karakter), total 131.235 karakter (WordPress, tema beaucoup).
- Font: "Unbounded" (display), "Work Sans" (body).
- Warna token: #ffffff, #4199FD, #1D2939, #3680D3, #F04438, #667085, #EAECF0.
- H1 di HTML mentah: 1 <h1>, class home-cover__subtitle — body-14 (1.4rem, line-height 117%) / md:body-16 (1.6rem, letter-spacing -1px, line-height 125%, uppercase).
- Durasi & easing: 10 aturan transition — all 0.3s ease-in, opacity 0.1s linear, opacity 0.3s ease-in, opacity .5s var(--ease-out), transform .5s var(--back-out); transition-duration .15s (4×), .4s, .5s, .3s. --ease-out: cubic-bezier(0.23, 1, 0.32, 1); --back-out: cubic-bezier(0.34, 1.56, 0.64, 1). Animasi: spin 2s linear infinite; marquee var(--marquee-duration) linear infinite paused (nilai --marquee-duration tidak ada di CSS). Keyframes: fadeIn, marquee, spin. Easing tersering: cubic-bezier(.4, 0, .2, 1) 9×, ease-out 4×, cubic-bezier(.23, 1, .32, 1) 4×, ease-in 4×.
- Breakpoint: min-width 1024px (13×), 1200px (7×), 768px (6×), 1600px, 2560px. Radius tersering: 8px, 9999px, 4px, 50%. Ukuran teks tersering: 1.6rem, 14px, 3rem, 2rem, 5rem. prefers-reduced-motion: 0 aturan.
- 8 <video> di HTML mentah (loop, muted, playsinline; file .mp4: COURIR_LOOP, CHRONODRIVE_PROJET_EDIT-LOOP, PATYKA_HYDRA_LOOP_10SECS, WASHME_EDIT, LAFUMA_TRANSAWING_EDIT, JELLYFISH_TITAN_FILM01_EDIT); 10 "loader" di HTML mentah (div .loader + .loader__sticker + .loader__title heading-50/md:heading-90 + .loader__subtitle heading-20/md:heading-32/lg:heading-50); 11 "cookie" di HTML mentah.
- Meta description: "L’agence imagine, réalise et post-produit des contenus originaux et pertinents, toujours avec une pointe d’audace (c’est plus sympa)."
- Folder /tmp/mojo-studio-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

# PROMPT FINAL — Velora West (#836, Lapa, batch 168)

Replika 1:1 homepage Studio Velora West (https://velorawest.example) + 5 sub-halaman (/pricing, /about, /careers 404 Prancis; /blog dan /contact hidup), dari laporan inspeksi visual batch 168 dan nilai CSS terukur inspeksi terminal. Bahasa Prancis (copy situs). Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. H1 mengikuti browser ("Studio d’expériences interactives et créatives"), BUKAN H1 mentah. JANGAN membangun <video> (iframe "video" dibangun sebagai panel berlabel). JANGAN menulis ulang teks testimoni (nama saja). TIDAK ADA harga di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velorawest.example — dicek terminal 28 Nov 2026, homepage 239.329 byte, 1 file CSS (2.379 byte) + 4 blok <style> inline (95.538 karakter).
- Font: "Cirka" (display) + "PP Neue Montreal" (teks).
- Warna token: latar off-white #fffaf5 (30×); aksen biru terang #0000ff (57×); biru gelap #001887; teks #000012; abu #D8DCDE.
- Durasi & easing: transition transform 0.2s/0.3s/0.5s cubic-bezier(0.23,1,0.32,1); opacity .25s linear, 0.4s, 0.7s cubic-bezier(0.23,1,0.32,1); background-color 0.4s; border-color 0.4s; color 0.3s; fill 0.3s/0.4s. Easing tersering cubic-bezier(0.23,1,0.32,1) (221×). Keyframes: tidak ada.
- Layout & mobile: breakpoint min-width 1200px (200×), 768px (44×); radius 15px (91×), 100%, 50px, 100px; ukuran teks via vw — extra-big 15.267vw mobile / 10vw desktop, big 9.4vw / 5vw, medium 6.4vw / 2.5vw, small 4.8vw / 1.389vw, content 16px / 1.111vw, mini 12px / 0.833vw; padding container 20px / 2.778vw; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 1 ("Création de site internet sur mesure" — span.ridiculous-title); browser membaca H1 "Studio d’expériences interactives et créatives" (span.big-title di dalam <p>). Build mengikuti browser. 1 <iframe> di HTML mentah (embed streamable.com, autoplay, tanpa kontrol, title "video") — panel berlabel, bukan player. 0 <video>; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar off-white #fffaf5; teks hampir-hitam; aksen biru terang #0000ff; radius 15px; font display Cirka, teks PP Neue Montreal.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Studio Velora West homepage (velorawest.example) plus 5 sub-pages, from the inspection report. French copy only, taken from the report text. H1 follows the browser reading.

HOMEPAGE (index.html):
- Header/nav: logo "Velora West.", links "PROJETS", "STUDIO", "SERVICES", "CONTACT", "Recrutement", "Journal", button "CONTACT US".
- Hero: H1 "Studio d’expériences interactives et créatives"; labelled panel for the metallic abstract 3D shape in a rounded-square grid frame; "Nous créons des expériences web uniques, qui captivent les visiteurs et transforment les marques."; link "VOIR NOS RÉALISATIONS". Note panel: "On first load the first screenshot was almost entirely blank off-white, with only a thin blue vertical bar at the top right; the hero appeared only after the first scroll."
- Marquee: large outlined text "Rendre chaque projet mémorable". Circular badge "Velora West ★ 3D".
- Studio (H2 "Le studio"): summary "A Lyon-based team of passionate designers and developers making bespoke, high-performing websites." Stats: "30+ Projets réalisés", "10+ Années d'expérience", "15+ Experts passionnés", "98% Clients satisfaits".
- Projects (H2 "Nos réalisations"): 4 labelled panels — "Anima — 2024", "Caeli Energie — 2025", "Oakame — 2025", "Orage — 2025" (the Orage panel notes the dark video still with "PARSING DATA" and "LOADING PROJECTS [04/20]"). Link "TOUS NOS PROJETS". Note panel: "One iframe labelled “video” was present in the page structure (a streamable.com embed); it is built here as a labelled panel, not a video player."
- Services (H2 "Ce que nous faisons"): 6 items — "01 Création de site internet", "02 Refonte de site internet", "03 Design d'interface", "04 Développement Web", "05 Optimisation SEO", "06 Maintenance & Support", each with a one-line summary. Note panel: "The services 3D panel appeared at one scroll step as a large empty dark-blue gradient rectangle; at a later step the same area showed the metallic abstract 3D shape, so the visual arrived late/on scroll rather than failing persistently."
- Testimonials (H2 "Ils nous font confiance"): names only — Maxime Leconte, Julien Carlier, Guillaume, Thibault Dupont, Nicolas Martin, Marie Dubois, Pierre Laurent, Sophie Bernard. Note panel: "Testimonial names only — quote text not verified, no testimonial text is quoted here."
- CTA (H2 "PARLONS-EN"): "Démarrons votre projet", button "CONTACT US".
- Footer: giant "Velora West" wordmark; "Les belles histoires commencent toujours par un premier échange."; links "Projets", "Services", "Studio", "Recrutement", "Journal", "Contact", "Mentions légales", "INSTAGRAM", "TWITTER", "LINKEDIN", "CONTACT US".
- Cookie banner (bright blue, bottom right, on every page): "Nous utilisons des cookies pour vous garantir la meilleure expérience sur notre site web. Si vous continuez à utiliser ce site, nous supposerons que vous en êtes satisfait." Button "J'ACCEPTE" only. Note: "Only the “J'ACCEPTE” button was visible; no reject/decline button was seen."

SUB-PAGES:
- pricing.html, about.html, careers.html — identical French 404: title "Page non trouvée | Velora West.", large "404" text (not an H1), "La page que vous recherchez n'existe pas", link "RETOUR À L'ACCUEIL". No H1/H2, no prices. Note panel on each stating no H1/H2 and no prices were shown.
- blog.html — title "Studio Velora West | Tous nos articles rédigés avec Velora West d'amour". H1 "BLOG"; large visual headline "JOURNAL"; intro "Un recueil de nos réflexions, nos apprentissages et nos coulisses du studio." Filters: "Tous", "Stratégie", "Design", "Développement", "SEO", "Studio". Articles (titles + dates only): "LES 5 CRITÈRES POUR BIEN CHOISIR VOTRE AGENCE WEB À LYON" — 23.03.26; "POURQUOI FAIRE APPEL À UNE AGENCE DIGITALE À LYON POUR VOTRE SITE INTERNET ?" — 16.03.26; "REFONTE DE SITE WEB : NE PAS PERDRE SON SEO" — 27.02.23.
- contact.html — title "Studio Velora West | Contactez notre agence web". H1 "CONTACT". "Ecrivons ensemble une histoire mémorable". "hello@velorawest.example"; "8 QUAI JULES COURMONT, LYON 69002". Form fields (not filled): "Nom*", "Prénom*", "Entreprise", "Téléphone", "Mail*", "URL Site web", "Votre message*", button "ENVOYER". Recruitment: "hello@velorawest.example", "RETROUVEZ NOS OFFRES".

TECHNICAL:
- 6 HTML files + style.css + script.js. No <img>, no <video>, no inline <script> (external script.js only). CSS marker "b168-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Marquee "Rendre chaque projet mémorable" | marquee outline besar, scrolling (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Scroll-reveal sections | section muncul saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Bentuk 3D metalik hero/layanan | muncul/berubah saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Badge melingkar "Velora West ★ 3D" | badge melingkar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Kartu transisi "Velora West." antar halaman | kartu logo layar penuh menutupi viewport saat pindah halaman (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Bar vertikal biru tepi kanan atas | bar vertikal biru tipis (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Still video kartu "Orage" | still video gelap "PARSING DATA" / "LOADING PROJECTS [04/20]" (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Transitions transform/opacity (CSS) | transition transform 0.2s/0.3s/0.5s; opacity 0.4s/0.7s; background-color 0.4s; border-color 0.4s; color 0.3s; fill 0.3s/0.4s ada di CSS | cubic-bezier(0.23,1,0.32,1) | terverifikasi |
| 9 | Opacity .25s linear (CSS) | transition opacity .25s linear ada di CSS | linear | terverifikasi |
| 10 | Blank saat load + panel 3D terlambat | screenshot pertama hampir seluruhnya kosong off-white, hero muncul setelah scroll pertama; panel 3D layanan sempat gradien biru gelap kosong lalu bentuk metalik muncul (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (3V/7B/0X); sel Durasi/Easing terisi: 5. H1 counts: 1/0/0/1/1/0 (index/pricing/about/blog/contact/careers).

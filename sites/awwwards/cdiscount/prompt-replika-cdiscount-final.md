# FINAL PROMPT — REPLICA 1:1 Kanso Objects 28

- **Website URL:** https://kansoobjects28.example
- **SITE TYPE:** Marketplace / e-commerce (French marketplace)
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 05:48–06:07 +03, batch 4)
- **Source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, section "## 19. Kanso Objects 28" and "Catatan penutup"
- **Note:** all hex values below are **visual estimates**, not values taken from a stylesheet.

---

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website so it matches the original exactly 1:1.

# GOAL

Rebuild the website Kanso Objects 28 (https://kansoobjects28.example) so it is EXACTLY 1:1 like the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a rebuild task, not an audit. Record facts, then rebuild from those facts.
2. Work in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
4. DO NOT FIX ORIGINAL TYPOS/SPELLING. Do not change numbers, prices, or dates. "99,99 €" stays "99,99 €".
5. DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
6. DO NOT CHANGE THE INTERACTION MODEL. If the original is an accordion, do not make it show all rows at once. If it is a click carousel, do not make it scroll-pinned.
7. DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
8. DO NOT MOVE ELEMENTS. A date that belongs to one section stays in that section, not in the footer.
9. DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
10. If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and write it under "YANG BELUM PASTI" / "Uncertain".

---

# 1. IDENTITAS

- **Site name:** Kanso Objects 28
- **URL:** https://kansoobjects28.example
- **Site type:** Marketplace / e-commerce (French marketplace).
- **Observation date:** 26 Nov 2026.
- **Currency:** euro (€) throughout the site.

# 2. PETA SITUS

The site has **MANY PAGES**. Main pages to replicate: homepage + Black Friday, Noël, Help/FAQ, and the product page.

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| Black Friday | /corner/temps-forts/black-friday/v-1415201-1415201.html | Nav pill "Offres Black" |
| Noël | /cadeaux-noel/v-14123-14123.html | Nav pill "Noël" |
| Help/FAQ | kansoobjects28.example | "Besoin d’aide ?" / "Voir la FAQ" / drawer Menu "Foire aux questions" |
| Product — Friteuse sans huile NINJA | /electromenager/petits-appareils-de-cuisson/friteuse-sans-huile-ninja-foodi-af200eu-capaci/f-1102002-aaapp19708.html | Product card (Black Friday / "Inspiré de vos visites") |

Pages behind login / paywall: "Se connecter" / "Espace client" were not entered (no sign-in) during observation.

# 3. PALET WARNA (perkiraan visual)

| Colour | Estimated hex | Used for |
|---|---|---|
| Blue header | #1D4ED8 | Main header (logo, search, "Se connecter", "Mon panier") |
| Red promo strip | #E2001A | Strip "-10€ dès 129€ d’achat avec le code 10DES129" below the header |
| Black | #111111 | Hero carousel ("BLACK FRIDAY WEEK" slide), main text |
| Dark blue hero | #0A1E5E | Second hero slide / hero background |
| Yellow | #FFD800 | Accent of the black/yellow hero slide peeking at the carousel edge |
| Grey skeleton | #E5E7EB | Skeleton placeholder cards under "Inspiré de vos visites" on first load |
| Light grey background | #F5F5F5 | Section / product card background |
| White | #FFFFFF | Page background, text on blue/red/black |
| Green (promo label) | #0E7A3D | "Bon plan" / promo price label (estimate) |

# 4. TIPOGRAFI

- **Display font:** bold sans (bold weight, observed) for the hero headline "BLACK FRIDAY WEEK" and section titles.
- **Body font:** regular sans for product names, prices, and paragraphs.
- **Distinctive style:** hero headline in large bold capitals; large bold prices ("99,99 €"); bold discount labels ("-41%").
- **Alignment:** hero left-aligned (observed); section titles left-aligned; prices left-aligned in product cards.
- **Font weight:** bold for headlines, prices, and discount labels; regular for body. Do not make it extra-bold.

# 5. LAYOUT UMUM

- Full-width with a content container; standard side padding.
- Sections stacked vertically from top to bottom as in §6.
- Nav pill is a horizontal row of pill buttons below the red strip.
- Product cards sit in a horizontal carousel with "Précédent" / "Suivant" buttons.
- Corner radius: small on pills and buttons; product cards almost 0 (observed); no shadow observed.

# 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)
1. Blue header: Kanso Objects 28 logo, search box "Qu’est-ce qui vous ferait plaisir ?", "Se connecter", "Mon panier"
2. Red strip: "-10€ dès 129€ d’achat avec le code 10DES129"
3. Nav pill: "Menu", "Offres Black", "Noël", "Forfait Mobile", "Voyages", "Paiement 10x", "Reconditionné", "Kanso Objects 28 PLUS", "Kanso Objects 28 à volonté", "Assurance Zen"
4. Hero carousel (black/blue): "BLACK FRIDAY WEEK" — "-15€ dès 129€ d’achat avec le code BLACK15" — "sur une sélection de +10 000 produits"; other slide "Jusqu’à -50% + -10€ dès 129€ d’achat avec le code 10DES129"
5. "Inspiré de vos visites" (product carousel; skeleton first on first load)
6. "Les incontournables" (category circles with discounts)
7. "2ème à -50% jouets"
8. "Nos meilleures offres" with tabs "Offres Black 🤍", "TCL", "Jeux 🍀"
9. "Découvrez notre sélection" / "IMBATTABLES"
10. "Nouveautés" ("Nouveautés jeux vidéo", "Nouveautés jouets")
11. "Notre marque Kanso Objects 28"
12. "Pourquoi choisir Kanso Objects 28" — "Paiement sécurisé", "Prix bas toute l’année", "E-commerce engagé", "Livraison sur mesure"
13. "Besoin d’aide ?" (FAQ accordion) + "Voir la FAQ"
14. "Tous nos rayons" ("Top Tendances", "Electroménager", "Téléphonie", "Informatique", "Maison - Literie", "Voir plus")
15. Footer (see §7.13)
16. Persistent consent dialog "Bandeau de consentement" covering the bottom viewport

### 6.2 Black Friday (/corner/temps-forts/black-friday/v-1415201-1415201.html)
1. Title "Black Friday 2026 - Promos immanquables !"
2. "BLACK FRIDAY", "Jusqu’à -50%*", "J’en profite"
3. Products including "Friteuse sans huile NINJA" "99,99 €" "-41%" and "LENOVO Legion 5" "1399,99 €"
4. "Voir plus d’offres"

### 6.3 Noël (/cadeaux-noel/v-14123-14123.html)
1. "Idées cadeaux Noël - Prix givrés sur les tendances 2026"
2. "NOËL", "Jusqu’à -60%*", "LIVRAISON GRATUITE"
3. "Nos idées par univers", "Nos idées par profil", "Cadeaux par prix"

### 6.4 Help/FAQ (kansoobjects28.example)
1. "Espace Client Kanso Objects 28", "Comment pouvons-nous vous aider ?"
2. Topics: "Mon compte", "Ma commande", "Mon paiement", "Ma livraison", "Mes retours et remboursements", "Mes avantages et services"
3. Buttons: "Suivre ma commande", "Suivre mon retour", "Echanger avec un conseiller", "Nous contacter", "Se connecter"

### 6.5 Product (NINJA air fryer)
1. "Friteuse sans huile NINJA - Foodi AF200EU - Capacité 7,6L - Double cuve - 4 programmes de cuisson - 2470W"
2. "4,8 / 5" "835 avis"
3. "99,99 €" (previously "169,99 €", "-41%"), "En 4 fois 25,68 €", "Ajouter au panier"
4. Variants "79,99 €"–"249,99 €"
5. "Kanso Objects 28 à volonté" — "6 jours d’essai gratuit" "puis 29€ par an"
6. Image carousel "1 sur 8"

# 7. PER SECTION

### 7.1 Blue header
- "Kanso Objects 28" logo at top left.
- Search box with placeholder "Qu’est-ce qui vous ferait plaisir ?".
- "Se connecter" and "Mon panier" on the right.
- Search results were **not verified** (no search was performed).

### 7.2 Red strip
- Text: "-10€ dès 129€ d’achat avec le code 10DES129".

### 7.3 Nav pill
- Exact order: "Menu", "Offres Black", "Noël", "Forfait Mobile", "Voyages", "Paiement 10x", "Reconditionné", "Kanso Objects 28 PLUS", "Kanso Objects 28 à volonté", "Assurance Zen".
- "Menu" opens the left drawer (see §7.15).

### 7.4 Hero carousel
- Slide 1 (black/blue): "BLACK FRIDAY WEEK" — "-15€ dès 129€ d’achat avec le code BLACK15" — "sur une sélection de +10 000 produits".
- Other visible slide: "Jusqu’à -50% + -10€ dès 129€ d’achat avec le code 10DES129".
- Clicking the right arrow changes the slide; the adjacent black/yellow slide peeks at the edge.
- Autoplay interval **not verified**.

### 7.5 "Inspiré de vos visites"
- Product carousel. On first load only grey skeleton placeholder cards; product images then appear progressively.
- Products appear only after a product page was opened — examples: "Grand Theft Auto VI - Jeu PS5" "160,00 €", "Manette sans fil DualSense®" "54,99 €".
- **The timing/causality of this personalisation was not separately verified.**
- Carousel buttons: "Précédent" / "Suivant" and "Scroll left" / "Scroll right".

### 7.6 "Les incontournables"
- Category circles, examples: "Téléphonie -25%", "Jeux vidéo -50%", "Jouets -35%", "Literie -53%", "Mode -49%".

### 7.7 "2ème à -50% jouets"
- Section title exactly as written; card details **not recorded** in the report.

### 7.8 "Nos meilleures offres"
- Tabs: "Offres Black 🤍", "TCL", "Jeux 🍀". Content changes per tab.
- Content of each tab **not recorded** in detail in the report.

### 7.9 "Découvrez notre sélection" / "IMBATTABLES" and "Nouveautés"
- "Découvrez notre sélection" with the label "IMBATTABLES".
- "Nouveautés": "Nouveautés jeux vidéo", "Nouveautés jouets".
- Product card content of each block **not recorded** in detail in the report.

### 7.10 "Notre marque Kanso Objects 28" and "Pourquoi choisir Kanso Objects 28"
- "Notre marque Kanso Objects 28" — content **not recorded** in detail in the report.
- "Pourquoi choisir Kanso Objects 28": "Paiement sécurisé", "Prix bas toute l’année", "E-commerce engagé", "Livraison sur mesure".

### 7.11 "Besoin d’aide ?"
- FAQ questions (accordion collapsed/expanded):
  - "Qu’est-ce qu’un petit colis ?"
  - "Après combien de jours mes euros cagnottés sont-ils disponibles ?"
  - "Combien ai-je de temps pour dépenser ma cagnotte ?"
- Link/button "Voir la FAQ".
- The answer to each question **not recorded** in the report.

### 7.12 "Tous nos rayons"
- "Top Tendances", "Electroménager", "Téléphonie", "Informatique", "Maison - Literie", "Voir plus".

### 7.13 Footer
- Trust row: "Paiement sécurisé", "Entreprise Française", "14 jours pour changer d’avis".
- Columns: "Espace client", "Nos services et engagements", "Aide et support", "Informations légales".
- "Téléchargez l’application Kanso Objects 28" (App Store / Play Store).
- "Profiter de nos actus, conseils et bons plans !" (Facebook, Instagram, TikTok, X, Youtube).
- "Le choix du e-commerce français".
- "Appeler le 3979 — Besoin d’aide ? Contactez un spécialiste".
- Content of each footer column link **not recorded** in detail in the report.

### 7.14 Consent dialog ("Bandeau de consentement")
- Persistent dialog, heading "Kanso Objects 28 utilise des cookies".
- Text: "Kanso Objects 28 et ses 83 partenaires (voir nos partenaires) utilisent des traceurs…".
- Buttons: "Continuer sans accepter", "Paramétrer les cookies", "Accepter".
- Remains visible while scrolling the homepage and covers the bottom viewport. No button was clicked during observation.
- No cookie banner was visible in the captured views of the Black Friday, Noël, FAQ, or product pages.

### 7.15 Menu drawer (left)
- Opened from nav pill "Menu", closed again during observation.
- Contents: "Espace client", "Suivi commande", "Bons d’achat", "Kanso Objects 28 à volonté", "Nos rayons", "Promos", "Téléphonie", "Electroménager", "Jeux vidéo", "Informatique", "Jeux - Jouets", "Bricolage", "Meubles - Déco", "Sport", "Voir tous les rayons", "Kanso Objects 28 Mobile", "Voyages", "Billetterie", "La Carte Kanso Objects 28", "Foire aux questions".

### 7.16 Black Friday page
- Title: "Black Friday 2026 - Promos immanquables !".
- "BLACK FRIDAY", "Jusqu’à -50%*", "J’en profite".
- Products: "Friteuse sans huile NINJA" "99,99 €" "-41%", "LENOVO Legion 5" "1399,99 €".
- "Voir plus d’offres".
- Black Friday end date **not verified**.

### 7.17 Noël page
- "Idées cadeaux Noël - Prix givrés sur les tendances 2026".
- "NOËL", "Jusqu’à -60%*", "LIVRAISON GRATUITE".
- Sections: "Nos idées par univers", "Nos idées par profil", "Cadeaux par prix".
- Card content of each section **not recorded** in detail in the report.

### 7.18 Help/FAQ page
- "Espace Client Kanso Objects 28", "Comment pouvons-nous vous aider ?".
- Topics: "Mon compte", "Ma commande", "Mon paiement", "Ma livraison", "Mes retours et remboursements", "Mes avantages et services".
- Buttons: "Suivre ma commande", "Suivre mon retour", "Echanger avec un conseiller", "Nous contacter", "Se connecter" (no sign-in).

### 7.19 Product page — Friteuse sans huile NINJA
- Title: "Friteuse sans huile NINJA - Foodi AF200EU - Capacité 7,6L - Double cuve - 4 programmes de cuisson - 2470W".
- Rating: "4,8 / 5", "835 avis".
- Price: "99,99 €" (previously "169,99 €", "-41%").
- "En 4 fois 25,68 €".
- Button "Ajouter au panier".
- Variant prices "79,99 €"–"249,99 €".
- "Kanso Objects 28 à volonté" — "6 jours d’essai gratuit" "puis 29€ par an".
- Image carousel "1 sur 8".
- Price labels observed on the site: "Prix le + bas sur 30j", "Promo", "Bon plan", "-41%", "-15%", and the comparison line "Prix sur Amazon.fr**".
- Other price examples on the site: "99,99 €", "54,99 €", "160,00 €".

### 7.20 Loader
- **NO loader was observed.** On the first load and on the second reload there was no loader, preloader, logo screen, percentage, or spinner with text.
- Instead the page rendered directly, with grey skeleton placeholder cards under "Inspiré de vos visites" on first load; product images then appeared progressively. Duration not recorded.

### 7.21 Video
- **NO video was observed on the homepage** — no player, controls, autoplay, or duration, and a text search for "video" on the homepage returned no results.
- No video was confirmed on other pages either.

# 8. KOMPONEN & INTERAKSI

- **Loader:** none (see §7.20); grey skeleton placeholders under "Inspiré de vos visites".
- **Hero carousel:** arrow click changes the slide; the neighbouring slide peeks at the edge; autoplay not verified.
- **Product carousel:** "Précédent" / "Suivant" buttons and "Scroll left" / "Scroll right" controls.
- **"Nos meilleures offres" tabs:** content changes per tab ("Offres Black 🤍", "TCL", "Jeux 🍀").
- **Menu drawer:** slides in from the left, opened and closed.
- **FAQ accordion:** collapsed/expanded items ("Besoin d’aide ?").
- **Consent dialog:** stays visible while scrolling, covers the bottom viewport; no button was clicked.
- **Video:** none observed.
- **Scroll-reveal / hover:** no scroll-reveal fade, hover animation, or autoplay interval was measured.

### §8A — Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu placeholder skeleton abu-abu di bawah "Inspiré de vos visites", lalu gambar produk muncul progresif | Load pertama halaman | Kartu abu-abu tampil dulu, gambar produk muncul bertahap | tidak tercatat | V |
| 2 | Hero carousel berganti slide saat panah kanan diklik, slide hitam/kuning bersebelahan mengintip di tepi | Klik panah kanan hero | Slide bergeser, slide berikutnya tampil; slide tetangga mengintip di tepi | tidak tercatat | V |
| 3 | Carousel produk bergeser lewat tombol "Précédent" / "Suivant" | Klik "Précédent" / "Suivant" | Daftar produk bergeser ke produk sebelumnya / berikutnya | tidak tercatat | V |
| 4 | Carousel produk bergeser lewat kontrol "Scroll left" / "Scroll right" | Klik "Scroll left" / "Scroll right" | Daftar produk bergeser ke kiri / ke kanan | tidak tercatat | V |
| 5 | "Nos meilleures offres" berganti konten per tab | Klik tab "Offres Black 🤍", "TCL", atau "Jeux 🍀" | Konten penawaran berganti sesuai tab yang dipilih | tidak tercatat | V |
| 6 | Drawer Menu slide masuk dari kiri | Klik "Menu" di nav pill | Drawer meluncur masuk dari kiri; ditutup kembali saat observasi | tidak tercatat | V |
| 7 | Item FAQ "Besoin d’aide ?" accordion collapsed/expanded | Klik pertanyaan FAQ | Item membuka/menutup (collapsed/expanded) | tidak tercatat | V |
| 8 | Hero carousel berputar otomatis (autoplay) | Otomatis | Interval autoplay tidak diukur dan tidak terverifikasi | tidak tercatat | B |
| 9 | Scroll-reveal fade saat section masuk viewport | Scroll | Tidak ada scroll-reveal fade yang diukur saat observasi | tidak tercatat | B |
| 10 | Animasi hover pada kartu produk / tombol / tautan | Hover | Tidak dites saat observasi | tidak tercatat | B |
| 11 | "Inspiré de vos visites" menampilkan produk hanya setelah halaman produk dibuka (timing/kausalitas personalisasi) | Membuka halaman produk | Produk muncul setelah halaman produk dibuka; timing/kausalitas personalisasi tidak diverifikasi terpisah | tidak tercatat | B |
| 12 | Dialog consent muncul / muncul setelah delay di halaman non-homepage | Load halaman non-homepage | Tidak ada cookie banner yang terlihat di view Black Friday, Noël, FAQ, atau produk; apakah muncul setelah delay tidak terverifikasi | tidak tercatat | B |
| 13 | Loader / preloader dengan teks, logo, persen, atau spinner | — | Tidak ada loader yang teramati di load pertama maupun kedua reload | tidak tercatat | X |
| 14 | Pemutaran video (player, kontrol, autoplay, durasi) | — | Tidak ada video yang teramati di homepage; tidak ada video yang dikonfirmasi di halaman lain | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 7 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kansoobjects28.example — dicek terminal 27 Nov 2026, homepage yang terdownload hanya 13.808 byte.
- **BELUM TERAMATI — terminal diblokir (Cloudflare), nilai CSS tidak bisa diambil.** Respons curl bukan homepage asli melainkan halaman bot-challenge Cloudflare (`__blnChallengeStore`, `checkChallengeParams` dengan `request_fate: "challengejs"`, header `Server: cloudflare`, `cf-cache-status: DYNAMIC`). Tidak ada satu pun href `.css` di halaman itu (0 ditemukan) dan tidak ada file CSS yang bisa didownload. Tidak dilakukan retry atau bypass, sesuai panduan.
- Font: tidak tercatat (CSS tidak bisa diambil).
- Warna token: tidak tercatat (CSS tidak bisa diambil).
- Prompt box / elemen utama: tidak tercatat (CSS tidak bisa diambil).
- Durasi & easing: tidak tercatat (CSS tidak bisa diambil) — semua baris §8A tetap `tidak tercatat`.
- Layout & mobile: tidak tercatat (CSS tidak bisa diambil).
- Yang BELUM TERAMATI: seluruh nilai CSS (durasi, easing, font, warna token, breakpoint, radius, ukuran teks, class H1/container/grid) karena terminal diblokir Cloudflare; observasi browser tetap menjadi satu-satunya sumber, seperti sebelum redo ini.

# 9. ALUR

- **Shopping (product):** open the product page → pick a variant ("79,99 €"–"249,99 €") → "Ajouter au panier" (checkout was not entered during observation; cart and checkout behaviour not verified).
- **Drawer navigation:** click "Menu" → left drawer opens → pick a rayon/link → drawer closes.
- **FAQ:** click a question in "Besoin d’aide ?" → the accordion item opens/closes → "Voir la FAQ" leads to the Help/FAQ page.
- **Search:** search box "Qu’est-ce qui vous ferait plaisir ?" appears in the header; search results not verified.
- **Consent:** the "Bandeau de consentement" dialog stays visible; no button was clicked during observation.
- **Login:** "Se connecter" was not entered (no sign-in).

# 10. RESPONSIF

- **Not verified:** mobile and tablet layouts were not observed.
- Desktop: as described above.

# 11. YANG TIDAK ADA

- No loader / preloader with text, logo, percentage, or spinner.
- No video on the homepage; no video confirmed on other pages.
- No pop-up, newsletter modal, or other form was observed; the only overlay besides the consent dialog is the left "Menu" drawer.
- No cookie banner was visible in the Black Friday, Noël, FAQ, or product views.
- No "Ajouter au panier" button outside the product page as recorded.
- No search results were observed.

# 12. YANG BELUM PASTI

- All animation durations are not recorded (see §8A).
- Hero autoplay interval; any scroll-reveal or hover animation.
- Black Friday end date; delivery times.
- Mobile layout; search results; checkout.
- Whether the cookie banner appears on non-homepage pages after a delay.
- Whether there is any video anywhere on the site beyond the homepage text search.
- Prices/offers are a snapshot at observation time (26 Nov 2026) — examples "99,99 €", "54,99 €", "160,00 €", "1399,99 €".
- Detailed card content of "2ème à -50% jouets", "Découvrez notre sélection" / "IMBATTABLES", "Nouveautés", "Notre marque Kanso Objects 28", each "Nos meilleures offres" tab, the "Besoin d’aide ?" FAQ answers, and each footer column link — not recorded in detail in the report.
- "Inspiré de vos visites" only showed grey placeholders on first load and showed products only after a product page was opened — the timing/causality of that personalisation was not separately verified.
- The consent dialog stays covering the bottom viewport (in the build, show the dialog; clicking a button may close it — that is normal behaviour).
- Product photos are replaced with coloured/descriptive placeholders (not real photos).

---

# BUILD INSTRUCTIONS

Build the site ONLY from this specification. Do not open the original site again to add anything beyond the specification. Use HTML + CSS + JS; all JS in an external script.js file (no inline scripts). Product photos are replaced with coloured/descriptive placeholders, recorded as a difference in the diff report. No preview image is to be generated.

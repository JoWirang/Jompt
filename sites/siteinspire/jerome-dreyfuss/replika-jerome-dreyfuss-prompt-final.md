# Final Replica Prompt 1:1 — Solstice Roasters Prime

- **Site URL:** https://solsticeroastersprime.example
- **Site type:** Online store / e-commerce (luxury leather goods, Shopify, EUR)
- **Observation date:** Thursday, 26 November 2026, 10:02–10:07 UTC, live visual observation on desktop (1919×998)
- **Note:** hex values are visual estimates from screenshots, not values from the stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the website Solstice Roasters Prime (https://solsticeroastersprime.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## SITE IDENTITY

- Luxury leather goods e-commerce store (handbags, pouches, wallets, charms, straps), built on Shopify, currency EUR (US-locale browser shows $).
- Homepage page title: "Solstice Roasters Prime | Site officiel | Solstice Roasters Prime"
- Site language: French (homepage and product pages), with the country pop-up and cookie banner in English.
- No dark/light mode observed.

## SITEMAP (multi-page site)

| Page | Original URL | Reached from | Status |
|---|---|---|---|
| Homepage | https://solsticeroastersprime.example | root | Live |
| La Maison (about equivalent) | /pages/la-maison | Footer "LA MAISON — La Maison" | Live |
| Contact (contact equivalent) | /pages/contact | Footer "SERVICE — Nous contacter" | Live |
| Billy M product page | /products/sac-billy-m-agneau-noir | Direct URL | Live |
| Branded 404 | /pricing, /about, /blog, /careers | Direct URLs (all 404) | Branded 404 |
| Plain Shopify error page | /contact (short URL) | Direct URL | Plain 404 |
| Nos boutiques | (footer "Nos boutiques") | Footer "LA MAISON — Nos boutiques" | Not opened — do not replicate as a page |

- /pricing, /about, /blog, and /careers all return the same branded 404, with no redirect.
- /contact (short URL) returns a plainer Shopify error page — different from the branded 404.
- There is no blog/journal equivalent and no careers equivalent anywhere on the site.
- "Compte", "Rechercher", "Favoris", "Panier" were not clicked — do not replicate them as pages.

## COLOUR PALETTE (hex values are visual estimates)

| Colour | Estimated hex | Used for |
|---|---|---|
| White / off-white | #FFFFFF / #FAF8F5 | Page background, pop-up and banner background |
| Black / near-black | #111111 | Main text, logo, dark buttons |
| Dark grey | #555555 | Secondary text, small notes |
| Light grey (lines) | #DDDDDD | Dividers, field borders |
| Cream / light beige | #F3EFE8 | Labelled image-replacement blocks, section backgrounds |
| Leather brown (accent) | #8A6D4B | Product label accents, bag image blocks |

## TYPOGRAPHY

- **Display font (headings):** elegant serif (visual estimate: classic serif in the Didot/Playfair style — not verified from the stylesheet), regular/medium weight, uppercase for section headings ("NOS SACS", "LA MAISON Solstice Roasters Prime").
- **Body font:** clean sans-serif (visual estimate: grotesque/Helvetica-like), regular weight, small–medium relative size.
- **Label/button font:** sans-serif, all caps for buttons ("AJOUTER AU PANIER", "ENVOYER LE MESSAGE", "DÉCOUVRIR").
- **Alignment:** hero heading left-aligned (observed); section headings left-aligned; footer left-aligned; newsletter text left-aligned.
- **Line-height:** normal to loose (exact numbers not recorded).

## GENERAL LAYOUT

- Full-width with a content container; three-column header (MENU left, logo centre, icons right).
- One-line top banner above the header, on every page.
- Full-width hero carousel.
- Homepage sections in order (see section order below).
- Multi-column footer (SERVICE, LA MAISON, LÉGAL, NOUS SUIVRE) + copyright line + delivery selector.
- Corner radius: small/0 on buttons and fields (sharp, minimal look).
- No prominent shadows observed.
- Country pop-up and cookie banner cover the page on every page (see components).

## SECTION ORDER PER PAGE

### Homepage
1. Top banner
2. Header (MENU, logo, Compte / Rechercher / Favoris / Panier)
3. Hero carousel (6 slides)
4. (b) "Trouvez votre prochain compagnon" + link "Découvrir nos sacs"
5. (c) "L'esprit libre..." (truncated) + button "Découvrir"
6. (d) "NOS SACS" and "NOS ACCESSOIRES" (image links)
7. (e) "Allons plus loin ensemble..." (truncated) + button "Découvrir nos boutiques"
8. (f) Reassurance strip (4 items)
9. (g) Newsletter "Avant-Première"
10. Footer
11. Overlays: country pop-up + cookie banner (on every page)

### La Maison (/pages/la-maison)
1. Top banner, header, footer (same as homepage)
2. H1 "La Maison", H2 "LA MAISON Solstice Roasters Prime", opening text "La Maison Solstice Roasters Prime est créée en 2002..."
3. H2 "Les copines d'abord !" — content below the fold not recorded

### Contact (/pages/contact)
1. Top banner, header, footer (same as homepage)
2. H1 "Contactez-nous", info "SERVICE CLIENT / Ouvert du lundi au vendredi de 9h30 à 18h"
3. Contact form (see per-section)
4. FAQ heading "Questions fréquentes", link "Consulter notre FAQ"

### Billy M product page
1. Top banner, header, footer (same as homepage)
2. H1 "Billy M", "Sac souple en cuir", colour "Agneau Noir", live price "$920"
3. Button "AJOUTER AU PANIER", delivery estimate
4. Accordions: "Description", "Matière et entretien", "Détails signature", "Livraison et retour"
5. Link "Voir toutes les couleurs", video control (labelled panel), related products (catalogue list)

### Branded 404 (/pricing, /about, /blog, /careers)
1. Top banner, header, footer (same as homepage)
2. H1 "Houston, nous avons un problème !", text "Nous ne parvenons pas à trouver la page que vous recherchez.", link "Revenir à l'accueil"

### Plain Shopify error page (short /contact URL)
1. Title "404 Page introuvable", text "Un problème est survenu. Que s’est-il passé? 404 Page introuvable. Que puis-je faire? Retourner à la page précédente." — without the full site header/footer.

## PER SECTION (verbatim text)

### Top banner (every page)
- Exact text: "Une petite attention sera ajoutée à votre panier dès 250 € d’achat, dans la limite des stocks disponibles."

### Header
- Left: "MENU" (collapsed disclosure; contents not visible / could not be opened while the pop-up was present).
- Centre: logo "Solstice Roasters Prime".
- Right: icons/links "Compte", "Rechercher", "Favoris", "Panier".
- No verbatim menu item could be verified — do not invent any.

### Hero carousel (homepage)
- 6-slide carousel; counter seen as "1/6" then "2/6".
- Slide 1 — H1: "Laissez-vous séduire par Hubert", button "Découvrir". No subtext below the H1 was visible in the page text.
- Slide 2 — heading "Idées cadeaux", link "Découvrir nos idées cadeaux".
- Slides 3–6 — not recorded (titles not observed).
- Hero photos are replaced by labelled CSS blocks in the replica (not the original photos).

### Section (b) — Find your companion
- Heading: "Trouvez votre prochain compagnon"
- Link: "Découvrir nos sacs"

### Section (c)
- Heading (truncated on screen): "L'esprit libre..."
- Button: "Découvrir"

### Section (d) — Categories
- "NOS SACS" and "NOS ACCESSOIRES" (image links).
- No prices are shown on the homepage — the homepage text contains no product names or prices.

### Section (e)
- Heading (truncated on screen): "Allons plus loin ensemble..."
- Button: "Découvrir nos boutiques"

### Section (f) — Reassurance strip
- "Paiement sécurisé / dans votre devise locale"
- "Paiement via Klarna / disponible"
- "Retours étendus / jusqu'au 03 janvier 2027"
- "Emballage cadeau / pour toute commande"

### Section (g) — Newsletter
- Heading: "Avant-Première"
- Text: "Inspirations, nouveautés et accès privilégié aux pré-lancements en ligne." / "Découvrez chaque collection en avant-première."
- Field: "E-mail", button: "S’inscrire"
- Notes: "Votre email sert uniquement à la newsletter." / "Vous pouvez vous désinscrire à tout moment."
- The newsletter form was NOT filled during observation; in the replica, submitting only shows a static confirmation message.

### Footer (in order)
- "SERVICE — Livraison, Suivi de commande, Effectuer un retour, Entretien et conseils, FAQ, Nous contacter"
- "LA MAISON — La Maison, Yes Future!, Cœur de forêt, Matières et entretien, Nos boutiques, Questions fréquentes"
- "LÉGAL — Conditions générales de vente, Politique de cookies, Politique de confidentialité, Mentions légales"
- "NOUS SUIVRE — Facebook, Instagram, Pinterest, TikTok"
- "Copyright 2026"
- Delivery selector button: "États-Unis (US) - United States Dollar ($)"
- NO email address or phone number appears in the header, homepage body, or footer as observed.

### Country pop-up (dialog, on every page)
- "Are you in the United States?"
- "Discover a new shopping experience"
- Points: "Pay in USD" (literal on the site), "Free shipping on all orders above $600 USD" (literal on the site), "Pay by credit card, PayPal, or in 3 or 4 installments with Klarna", "Customs duties included"
- Fields: "Country: United States (USD $)" (literal on the site), "Language: English"
- Button: "Shop now"
- No close (×) control was visible. The pop-up did NOT disappear when "Shop now" was clicked twice or when Escape was pressed during the observation session.

### Cookie banner (bottom, on every page)
- Exact text: "Solstice Roasters Prime uses cookies, including third-party cookies, for operational purposes, statistical analyses, personalizing your experience, to offer you targeted advertising content, and to analyze this content. You can accept these cookies by clicking on 'Allow all' or click on 'Cookie settings' to manage your preferences or consult our Cookie Policy for more information."
- Buttons: "Cookies Settings", "Allow all", and link "Reject All" at the bottom left.
- NOT clicked during observation.

### La Maison (/pages/la-maison)
- Page title: "Découvrez l'histoire de la Maison – Solstice Roasters Prime"
- H1: "La Maison"
- H2: "LA MAISON Solstice Roasters Prime"
- Opening text: "La Maison Solstice Roasters Prime est créée en 2002..."
- H2: "Les copines d'abord !"
- Content below the fold not recorded — do not invent it.

### Contact (/pages/contact)
- Page title: "Contactez notre service client – Solstice Roasters Prime"
- H1: "Contactez-nous"
- "SERVICE CLIENT / Ouvert du lundi au vendredi de 9h30 à 18h"
- Contact form (NOT filled): "Nom*" (required), "Prénom*" (required), "Adresse e-mail*" (required), "Téléphone • optionnel", "Numéro de commande • optionnel", "Objet de votre demande*" (dropdown: "Mon compte, Commande eshop, Livraison, Échange, retour et remboursement, Service après-vente & entretien, La Maison Solstice Roasters Prime, Partenariat presse & influence, Carrières, Partenariat commercial, Informations sur les produits, Demande de renseignements"), "Message*" (required), button "ENVOYER LE MESSAGE".
- Consent note: "En envoyant ce message, vous acceptez d’être contacté par Solstice Roasters Prime…" with link "la Politique de confidentialité".
- FAQ heading: "Questions fréquentes", link: "Consulter notre FAQ".
- NO email address or phone number is shown on the contact page as observed.
- In the replica, submitting the form only shows a static confirmation message.

### Billy M product page (/products/sac-billy-m-agneau-noir)
- Page title: "Sac Billy M Agneau Noir – Solstice Roasters Prime"
- H1: "Billy M"
- "Sac souple en cuir", colour "Agneau Noir"
- Live price (US locale): "$920"
- Button: "AJOUTER AU PANIER"
- "Livraison estimée entre le mer. 2 décembre - jeu. 3 décembre"
- Accordions: "Description", "Matière et entretien", "Détails signature", "Livraison et retour" — accordion contents not recorded verbatim; in the replica the accordions show only their titles + a note "isi tidak tercatat".
- Link: "Voir toutes les couleurs"
- Video control: button "Charger la vidéo: Sac Billy M Agneau Noir" with label "Lire la vidéo" — NOT clicked/played, so autoplay and duration are unverified; the replica uses a labelled panel, NOT a video element.

### Branded 404
- Title: "404 Page introuvable – Solstice Roasters Prime"
- H1: "Houston, nous avons un problème !"
- Text: "Nous ne parvenons pas à trouver la page que vous recherchez."
- Link: "Revenir à l'accueil"

### Plain Shopify error page (short /contact URL)
- Title: "404 Page introuvable"
- Text: "Un problème est survenu. Que s’est-il passé? 404 Page introuvable. Que puis-je faire? Retourner à la page précédente."

## COMPONENTS & INTERACTIONS

- **Hero carousel:** advances automatically; counter "1/6" → "2/6"; slides 1–2 recorded, slides 3–6 not recorded.
- **"MENU":** collapsed disclosure; contents not visible and could not be opened while the pop-up was present (overlay in the way).
- **Country pop-up:** dialog on every page; no close button; "Shop now" clicked twice and Escape tried — the pop-up did NOT disappear during the observation session.
- **Cookie banner:** bottom of the page, three controls ("Cookies Settings", "Allow all", "Reject All"); not clicked during observation.
- **Product accordions:** four accordions on the Billy M page; contents not recorded verbatim.
- **Newsletter form:** field "E-mail" + "S’inscrire"; not filled.
- **Contact form:** 8 fields + subject dropdown + button "ENVOYER LE MESSAGE"; not filled.
- **Footer delivery selector:** "États-Unis (US) - United States Dollar ($)".
- **Product video:** only the "Charger la vidéo" / "Lire la vidéo" control; not played.
- **Loader:** NONE observed.
- **Hover/scroll:** not verified (the pop-up overlay blocked testing scroll/hover behind it, and no hover was performed).

## §8A ANIMATION / MOTION TABLE

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel hero homepage maju otomatis | Otomatis saat halaman dimuat | Slide dan counter berubah: slide "1/6", H1 "Laissez-vous séduire par Hubert", pada 10:03, menjadi slide "2/6", citra "Idées cadeaux", pada 10:04–10:05 | tidak tercatat | V |
| 2 | Pop-up negara muncul saat halaman dimuat | Load halaman | Dialog "Are you in the United States?" tampil menutupi halaman di setiap halaman, dengan overlay yang meredupkan konten di belakangnya | tidak tercatat | V |
| 3 | Cookie banner muncul saat halaman dimuat | Load halaman | Banner muncul di bawah halaman di setiap halaman | tidak tercatat | V |
| 4 | Navigasi manual carousel hero (panah/dot) | Klik pengguna | Kontrol navigasi manual tidak terverifikasi; hanya counter "1/6" dan "2/6" yang terlihat | tidak tercatat | B |
| 5 | Menu "MENU" membuka panel navigasi | Klik "MENU" | Isi menu tidak terlihat dan tidak bisa dibuka saat pop-up ada; perilaku buka/tutup tidak terverifikasi | 200ms ease-in-out (menu-drawer-nav-open, --drawer-animation-speed: 0.2s) | B |
| 6 | Accordion produk membuka/menutup | Klik judul accordion | Accordion "Description", "Matière et entretien", "Détails signature", "Livraison et retour" ada di halaman Billy M, tetapi tidak diklik; isi dan perilaku buka/tutup tidak terverifikasi | tidak tercatat | B |
| 7 | Video produk diputar (autoplay) | Load halaman / klik "Lire la vidéo" | Kontrol video "Charger la vidéo: Sac Billy M Agneau Noir" ada, tetapi TIDAK diklik/diputar; autoplay dan durasi tidak terverifikasi | tidak tercatat | B |
| 8 | Efek reveal saat scroll | Scroll halaman | Tidak terverifikasi; overlay pop-up menghalangi pengujian scroll di belakangnya | tidak tercatat | B |
| 9 | Efek hover (tautan, tombol, kartu) | Hover | Tidak terverifikasi; tidak ada hover yang dilakukan | tidak tercatat | B |
| 10 | Umpan balik submit form newsletter | Submit form | Form tidak diisi saat observasi; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 11 | Umpan balik submit form kontak | Submit form | Form tidak diisi saat observasi; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 12 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 13 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 14 | Loader / preloader | — | Tidak ada loader yang teramati; halaman langsung dimuat ke konten dengan pop-up negara sudah ada | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 11 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeroastersprime.example — dicek terminal 27 Nov 2026, homepage 1.474.461 byte, CSS 12 file, total 713.812 karakter + 11 blok <style> inline total 68.610 karakter (berisi definisi variabel tema).
- Font: Helvetica, Arial, sans-serif (heading + body — font sistem; tidak ada file woff2 di CSS/HTML).
- Warna token: --jd-color-bg #ffffff; --jd-color-text-strong #222222; beige #fefdfc–#9f8f5f; --jd-error-500 #cc0e0d; --color-foreground #fff (variabel tema).
- Prompt box / elemen utama: H1 class `jd-heading jd-heading--large`, font-size 3rem (48px) HP / 5rem (80px) @min-width:750px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Menu drawer buka | 200ms | ease-in-out | menu-drawer-nav-open, --drawer-animation-speed: 0.2s |
  | Submenu | 360ms | (variabel) | --submenu-animation-speed: .36s |
  | Modal pencarian slide-in | 300ms | cubic-bezier(0.32,0.72,0,1) | jd-search-modal-slide-in-top, --ease-out-quad |
  | Modal pencarian slide-out | 200ms | cubic-bezier(0.32,0.72,0,1) | jd-search-modal-slide-out-top |
  | Animasi umum | 125ms / 150ms / 62.5ms | ease-in-out | --animation-speed: 0.125s; --animation-speed-medium: 0.15s; --animation-speed-fast: 0.0625s |
  | Konten cart | 464.8ms (spring) | linear(...) spring | cart-contents-new, --spring-d280-b0-duration: 0.4648s |
  | Fade-in | 298.8ms (spring) | linear(...) spring | fade-in, --spring-d180-b0-duration: 0.2988s |
  | Fade slide-in | 300ms | cubic-bezier(0.16,1,0.3,1) | fadeSlideIn, --animation-timing-fade-in |
  | Shimmer drawer | 1.5s infinite | ease-in-out | swym-drawer-shimmer |
  | Spinner Shopify | 1.4s infinite | ease-in-out / linear | shopify-dash / shopify-rotator |
  | Marquee | tidak tercatat (variabel --marquee-speed tidak terdefinisi di CSS/HTML homepage) | — | marquee-motion, marquee-component |
- Layout & mobile: breakpoint min-width 750px / 990px / 1150px / 1400px; radius 50% (29x); prefers-reduced-motion: reduce ada (10 aturan).
- Yang BELUM TERAMATI: interval auto-advance carousel hero (tidak ada di CSS/HTML); durasi buka/tutup accordion produk (tidak ada transisi di CSS); durasi muncul pop-up negara (aplikasi Orbe — tidak ada durasi di CSS tema); durasi muncul cookie banner (tidak ada aturan cookie di CSS); kecepatan marquee (variabel tidak terdefinisi).

## FLOWS

1. **Homepage visit:** top banner → header → hero carousel (automatic) → sections b–g → newsletter → footer; country pop-up + cookie banner cover the page from load.
2. **Footer navigation:** SERVICE / LA MAISON / LÉGAL / NOUS SUIVRE → related pages (only La Maison and Contact verified live; "Nos boutiques" not opened).
3. **Billy M product page:** H1 → live price "$920" → "AJOUTER AU PANIER" → delivery estimate → accordions → "Voir toutes les couleurs" → video control (not played).
4. **Contact form:** fill Nom* → Prénom* → Adresse e-mail* → Téléphone (optional) → Numéro de commande (optional) → Objet de votre demande* → Message* → "ENVOYER LE MESSAGE" (not filled/submitted during observation).
5. **Newsletter form:** fill "E-mail" → "S’inscrire" (not filled during observation).
6. **Dead short URLs:** /pricing, /about, /blog, /careers → branded 404; /contact (short URL) → plain Shopify error page.

## RESPONSIVE

- Observation only on desktop viewport 1919×998.
- Mobile and tablet layouts NOT verified — do not guess; the replica uses generic responsive CSS (footer columns stack on narrow screens) as a replica choice, not as an observed fact.
- Header behaviour on scroll not verified.

## WHAT DOES NOT EXIST

- No loader / preloader.
- No marquee, animated counter, or any other moving element besides the hero carousel.
- No video element on the homepage; on the product page only a video control that was not played.
- No pricing/plan page, billing toggle, free plan, or trial (e-commerce store, not SaaS).
- No blog/journal equivalent; no careers equivalent; no job listings or salaries anywhere.
- No email address or phone number in the header, homepage body, footer, or contact page as observed.
- No product names or prices on the homepage.
- No close (×) button on the country pop-up.
- No sale/discount prices observed anywhere.

## WHAT IS NOT YET CERTAIN

- **Header "MENU" items:** menu contents not recorded — no verbatim menu item could be verified.
- **Carousel slides 3–6:** titles not recorded; only slide 1 ("Laissez-vous séduire par Hubert") and slide 2 ("Idées cadeaux") are recorded.
- **Section (c) and (e) headings:** truncated on screen — "L'esprit libre..." and "Allons plus loin ensemble...".
- **Automatic carousel duration:** not recorded (slide change observed between 10:03 and 10:04–10:05).
- **Billy M accordion contents:** not recorded verbatim.
- **Content below the fold on /pages/la-maison and /pages/contact:** not recorded beyond what is quoted above.
- **"Nos boutiques" page:** not opened; contents not recorded.
- **"Compte", "Rechercher", "Favoris", "Panier":** not clicked; account, search, favourites, and cart/checkout flows not verified.
- **Billy M video playback/duration:** not verified (control not clicked).
- **Mobile/tablet layout:** not verified.
- **Literal currency-code wording on the original site (documented here, NOT in the build):** the site writes the literal currency code in the country pop-up — "Pay in USD", "Free shipping on all orders above $600 USD", field "Country: United States (USD $)" — and on the product page — "Livraison à domicile offerte dès $600 USD". In the build, all of these are written without the standalone currency code (e.g. "Pay in $", "Free shipping on all orders above $600", "Country: United States ($)"), following the project rule (Kontu-class handling). The footer selector label "États-Unis (US) - United States Dollar ($)" is kept as-is in the build because it is not the standalone currency code, but part of the selector label.
- **Catalogue prices (EUR, via the company API — supplement; live prices win on any difference):** Sac Billy M Agneau Noir €660.00; Sac Bobi S Chèvre Noir €480.00; Sac Bobi Chèvre Carmin €710.00; Sac Andy Buffle Noir Brass €780.00; Sac Lulu M Agneau Bubble Burgundy €720.00; Sac Pepito M Chèvre Carmin €940.00; Sac Cabas Léon M Croûte Velours Caramel €590.00; Lino banane Croûte Velours Noir €380.00; Popoche XS €140.00; Popoche M Chèvre Noir €180.00; Porte-monnaie Henri Buffle Avocat €180.00; Charms Michel Multimat Lion €60.00; Charms Michel Multimat Bleu €75.00; Bandoulière chaine Chèvre Noir €140.00 — all in stock; NO sale prices. Catalogue EUR figures: €60.00, €75.00, €140.00, €160.00, €180.00, €380.00, €480.00, €540.00, €570.00, €590.00, €660.00, €670.00, €690.00, €710.00, €720.00, €730.00, €740.00, €780.00, €800.00, €840.00, €940.00.
- **Billy M catalogue conflict:** the Billy M price in the Poppy product list (480.00 EUR) contradicts its own catalogue evidence (€660.00) and the live page ($920) — use €660.00 catalogue and $920 live; do NOT use 480.00 EUR for Billy M.
- **Winning live price:** the Billy M page in the US-locale browser shows "$920" (catalogue €660.00 — same product, different locale/currency; the site footer selector is set to "États-Unis (US) - United States Dollar ($)").
- **Other money figures:** top banner "250 €"; "Livraison offerte à partir de $1,000"; "Livraison à domicile offerte dès $600. Frais de douanes inclus pour toute commande aux USA." (site literal "$600 USD" — written "$600" in the build); Klarna "in 3 or 4 installments" (no amount).

## BUILD RULES (hard rules)

- Copy text verbatim. Do not paraphrase, summarise, change capitalisation, or change punctuation.
- Do not "fix" typos or spelling from the original.
- Do not change numbers, prices, or dates.
- Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in this specification.
- Do not change the interaction model. Accordions stay accordions; the carousel stays an auto-advancing carousel.
- Do not change the page architecture. A multi-page site stays multi-page.
- Do not move elements between sections.
- Do not change font weights.
- Do not freeze a transient animation as final text.
- Original photos are replaced by labelled CSS blocks, not the original photos.
- No preview images. No video element in the build — video is replaced by a labelled panel with the observed title/duration (or an honest note if not observed).
- The standalone currency code word is not used in the build (see "What is not yet certain" above for the literal wording documented there).
- Anything not verified is written as "tidak tercatat" / an honest note.
- The site's 404 page is replicated as the site's own 404 page.

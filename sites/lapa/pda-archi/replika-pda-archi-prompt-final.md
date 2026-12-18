# Final Prompt — Replica of Forma Studio House (#104)

- **URL:** https://formastudiohouse.example
- **SITE TYPE:** Company profile / architecture studio portfolio — multi-page site (in French)
- **Observation date:** Thursday 26 Nov 2026, around 07:56–08:03 UTC (live visual observation by Agot; desktop, viewport 1919×998; no sign-in, purchase, or form filled/submitted; cookie/consent buttons not clicked)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 21 (`inspeksi-visual-batch21-2026-11-26.md`), Forma Studio House section. The only source of facts.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website https://formastudiohouse.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# RULES

- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps. Keep the site's French text in French in the build; do not translate site text into English in the build.
- Do NOT fix typos/spelling in the original.
- Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in this specification. In particular: no cookie banner on the 404 page, no contact form in the #contact panel, no pricing page.
- Do NOT change interaction models. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT change page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weights.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text.
- Do NOT replace photos carelessly. Original photos are replaced with labelled placeholder panels; record that as a difference in the diff report.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it in the "NOT YET CERTAIN" section.
- All durations are "tidak tercatat" (not recorded) — do not invent durations.
- The §8A table below is IDENTICAL byte-for-line to the specification (do not translate it); its heading still uses §.

## 1. IDENTITY

- **Site name:** Forma Studio House (Forma Studio House, Partners & Dalous Architecture)
- **URL:** https://formastudiohouse.example
- **Homepage title:** "Agence d'architecture à Paris : rénovation, réhabilitation — Forma Studio House"
- **Site type:** Company profile / architecture studio portfolio — multi-page site, in French
- **Observation date:** 26 Nov 2026
- **Theme:** Paris architecture studio working on offices, hotels, housing, and retail; focused on rénovation, réhabilitation, and transformation of buildings. Light look (beige/cream and white) with dark (black) panels for the contact panel and the Digital Lab page.

## 2. SITE MAP

A MULTI-PAGE site. The homepage is https://formastudiohouse.example

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| Projets (listing) | /projets | Header "Projets", footer "NAVIGATION", homepage link "Tous les projets" |
| Projet — 49 Champs-Élysées | /projet/49-champs-elysees | Project card on homepage and on /projets |
| Studio (About) | /studio | Header "Studio", footer "NAVIGATION", homepage link "Découvrir le studio" |
| Expertises | /expertises | Header "Expertises", footer "NAVIGATION", homepage link "Découvrez nos expertises" |
| Équipe | /equipe | Header "Équipe", footer "NAVIGATION", /studio link "Découvrir notre équipe" |
| Digital Lab | /digital-lab | Header "Digital Lab", footer "NAVIGATION" |
| Blog / News | /blog | Header "News", footer "NAVIGATION", homepage link "Découvrez tous nos articles" |
| Page introuvable (404) | /pricing, /about, /careers (all 404) | — (no link to these URLs in header/menu/footer) |
| Contact | /contact redirects to homepage | Header button "Nous contacter" and footer "Contact" link open the #contact slide-in panel |

- /about is a 404; the correct equivalent is /studio. /careers is a 404; the closest equivalent is the "Travailler avec nous" section on /equipe. /contact redirects to the homepage (https://formastudiohouse.example). /pricing is a 404 — there is no pricing page.
- The 31 other single project pages besides 49 Champs-Élysées were not opened — their contents are not recorded.
- The "Politique de confidentialité" and "Mentions légales" pages are linked in the footer but were not opened.

## 3. COLOUR PALETTE

- Main background: light beige/cream (visual estimate #EDE8DD) — seen on the loader and page backgrounds.
- Light card/panel background: white/off-white (visual estimate #F7F5F0).
- Main text: black/very dark grey (visual estimate #1A1A1A).
- Secondary text: grey (visual estimate #6B6B6B).
- Dark panel: black (visual estimate #111111) — the slide-in contact panel on the right and the /digital-lab page.
- Accent: black pill button "Nous contacter" (black background, white text).
- All hex values are visual estimates, not values from the stylesheet.

## 4. TYPOGRAPHY

- Display/headline font: grotesque sans-serif, large size; homepage H1 left-aligned, long sentence.
- Body font: sans-serif, regular, medium size.
- Label/eyebrow: all capitals, small size, e.g. "CONTACT", "NAVIGATION", "RÉSEAUX SOCIAUX", "NEWSLETTER", "À PROPOS", "NOTRE VISION", "NOS BUREAUX".
- Font weight: regular for body, medium/bold for headings — do not make extra-bold.
- Alignment: left-aligned for most text; footer "CONTACT" heading large and left-aligned.

## 5. GENERAL LAYOUT

- Homepage hero full-bleed (project image fills the screen width).
- Centred container for content sections with side padding.
- One-row header (logo left, menu centre/right, black pill button "Nous contacter" right) plus a hamburger button "Ouvrir le menu".
- Sections separated by large vertical spacing; thin divider lines between some sections.
- Small corner radius on pill buttons and cards; minimal soft shadow.
- The /digital-lab page is dark-themed; other pages are light-themed.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (/)

1. Header/nav (logo "P:DA", "Projets", "Expertises", "Studio", "Équipe", "Digital Lab", "News", black pill button "Nous contacter", hamburger button "Ouvrir le menu")
2. Hero: carousel of three full-bleed project images, each a button ("Transformer les usages, garder l'identité.", "Réhabiliter plutôt que démolir.", "Construire là où la ville est déjà bâtie."), link "Découvrir", video element (not playing)
3. H1: "Forma Studio House, Partners & Dalous Architecture, agence d'architecture et d'architecture d'intérieur à Paris, spécialisée en rénovation, réhabilitation et transformation d'immeubles."
4. Intro: "Re-Architecture", "5 avenue de l'Opéra / 75001 Paris", link "Découvrir le studio" (intro text summarised in §7.2)
5. Projects — heading "Réhabilitation, transformation, surélévation, changement de destination : nos projets.", 5 cards ("49 Champs-Élysées", "68 Faubourg Saint-Honoré", "118 Champs-Élysées", "Virtuose", "Volney"), link "Tous les projets"
6. Expertises — heading "Conception bioclimatique, sobriété carbone, réemploi : découvrez les expertises que nous mettons au service d'une réhabilitation durable.", links "Réhabilitation", "Architecture", "Architecture d'intérieur & Design", "MOEX", "Engagements RSE", link "Découvrez nos expertises"
7. Testimonial carousel — heading "Foncières, gestionnaires d'actifs, investisseurs et utilisateurs nous confient la rénovation et la transformation de leurs immeubles.", counter "01 — 03", buttons "Prec." / "Suiv.", 3 quotes
8. News — heading "Notre actualité", 5 articles, link "Découvrez tous nos articles"
9. Footer (see §7.9) + slide-in contact panel #contact + cookie banner
10. Loader: pale "P:DA" logo centred on a full-screen beige/cream background while the page loads

### 6.2 Projets (/projets)

1. Header/nav
2. H1 "Réhabiliter et transformer des immeubles à Paris", intro "Chaque projet traduit une réponse spécifique à un usage, un contexte et une manière d'habiter les espaces."
3. "Grille / Liste" switch + "Filtres" button (not clicked)
4. 32 project cards (exact order in §7.4)
5. Footer + cookie banner

### 6.3 Projet — 49 Champs-Élysées (/projet/49-champs-elysees)

1. Header/nav
2. H1 "49 Champs-Élysées", "Réhabilitation d'un immeuble de bureaux prime.", "QCA, Paris 8"
3. Key facts: "CONSOMMATION − 50 %", "SURFACE 4 645 m²", "TYPE Bureaux", "STATUT DU PROJET En cours"
4. "FICHE TECHNIQUE — ADRESSE 49 avenue des Champs-Élysées 75008 Paris", "DATE 2027"
5. "ÉCO-CONCEPTION — NF HQE Très performant, BREEAM Excellent, WiredScore Silver, BBCA Standard, DEET 2040"
6. Section "Réhabiliter un immeuble de bureaux prime sur les Champs-Élysées"
7. Section "Rooftop, jardin suspendu, belvédère : révéler les potentiels cachés", facade image pair "Jour / Nuit"
8. "Nos engagements environnementaux"
9. "PROJETS SIMILAIRES" (118 Champs-Élysées, Valmy, Virtuose)
10. Footer + cookie banner

### 6.4 Studio (/studio)

1. Header/nav
2. H1 "Forma Studio House Architecture est une agence d'architecture et d'architecture d'intérieur à Paris, spécialisée dans…" (truncated — not fully recorded)
3. Section "À PROPOS"
4. Section "NOTRE VISION" (8 items numbered 01–08)
5. Photo gallery of the Opéra office
6. "Une équipe de 33 personnes, réunie avenue de l'Opéra autour de trois pôles complémentaires." + link "Découvrir notre équipe"
7. "Nos pôles d'expertise" (Architecture, Architecture d'intérieur, Suivi de chantier)
8. "Ils nous confient leurs immeubles" + "Clients" list + "Récompenses"
9. "NOS BUREAUX — 5 avenue de l'Opéra, 75001 Paris", "Du lundi au vendredi, 9 h – 18 h"
10. Footer + cookie banner

### 6.5 Expertises (/expertises)

1. Header/nav
2. H1 "Architectes et ingénieurs, nous transformons les immeubles tertiaires et hôteliers de Paris.", "2002 / 2026"
3. 6-step method "Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager" — all accordions closed, not clicked (accordion contents not recorded)
4. 8 expertises "01 Réhabilitation", "02 Architecture", "03 Architecture d'intérieur & Design", "04 MOEX", "05 Approche durable", "06 BIM", "07 Architecture numérique", "08 Engagements RSE"
5. Footer + cookie banner

### 6.6 Équipe (/equipe)

1. Header/nav
2. "L'équipe (32)" + founder Donatien Dalous = 33 people
3. Section "Travailler avec nous" + link "Envoyez-nous votre portfolio (10 Mo max)" (mailto hello@formastudiohouse.example)
4. Footer + cookie banner

### 6.7 Digital Lab (/digital-lab)

1. Header/nav
2. Dark scroll-driven page with numbered section "(03) Architecture paramétrique" and pinned polaroid-style images (Ivan Sutherland's Sketchpad, 1963; 3D-printed tower model; parametric 3D model; BIM axonometric) that shift while scrolling
3. The bottom of the page beyond section "(03)" is not recorded (no standard footer with newsletter was visible in the sections read — whether there is more further down is not recorded)

### 6.8 Blog (/blog)

1. Header/nav
2. H1 "Actualités de l'agence", filter buttons "Tous les posts", "Articles", "Chantier", "Interviews", "Projets", "Récompenses", "Équipe"
3. Intro "Une sélection d'articles, réflexions et sujets qui nourrissent notre approche de l'architecture…"
4. Featured articles (2 articles) + "Lectures recommandées" (3 articles) + "Toutes nos publications (12)" with 5 entries visible + "Voir plus" button
5. Footer + cookie banner

### 6.9 Page introuvable (not-found.html; original URLs /pricing, /about, /careers = 404)

1. Simplified header (no cookie banner)
2. H1 "Page introuvable !", "Nous sommes désolés mais il semble que la page que vous cherchez soit introuvable !", link "Revenir à l'accueil"
3. NO cookie banner on the 404 page

## 7. PER SECTION

### 7.1 Header / navigation (all standard pages)

- Logo: "P:DA" (link to Accueil / homepage).
- Menu: "Projets", "Expertises", "Studio", "Équipe", "Digital Lab", "News" (exact order).
- Black pill button: "Nous contacter" — opens the black slide-in panel on the right (URL becomes /#contact).
- Hamburger button: "Ouvrir le menu" — the menu layer on the page lists "Agence / hello@formastudiohouse.example", "Recrutement / hello@formastudiohouse.example", "Téléphone / +33 1 59 04 10 98", "NAVIGATION", "Instagram", "Linkedin", "Français", "English". The button was not clicked during observation; the menu layer is replicated as a panel opened by the hamburger button.
- Languages: "Français" / "English" (the English version was not opened — not recorded).

### 7.2 Hero + intro homepage

- Hero: rotating carousel of three full-bleed project images, each a button: "Transformer les usages, garder l'identité.", "Réhabiliter plutôt que démolir.", "Construire là où la ville est déjà bâtie." Plus a "Découvrir" link and a video element that read "Unable to play media." in the observation browser.
- H1: "Forma Studio House, Partners & Dalous Architecture, agence d'architecture et d'architecture d'intérieur à Paris, spécialisée en rénovation, réhabilitation et transformation d'immeubles."
- Intro (summarised from observation): the studio works on offices, hotels, housing, and retail in Paris and the inner suburbs for property owners, asset managers, and investors; buildings carry history and a language; architects, interior architects, engineers, and site managers carry each project together.
- Intro label: "Re-Architecture", address "5 avenue de l'Opéra / 75001 Paris", link "Découvrir le studio".

### 7.3 Projects homepage

- Heading: "Réhabilitation, transformation, surélévation, changement de destination : nos projets."
- Cards: "49 Champs-Élysées", "68 Faubourg Saint-Honoré", "118 Champs-Élysées", "Virtuose", "Volney".
- Link: "Tous les projets" (→ /projets).
- The "68 Faubourg Saint-Honoré" card contains a video element ("Unable to play media." in the observation browser).

### 7.4 Projets (/projets) — 32 cards (exact order)

1. 49 Champs-Élysées, 2. 68 Faubourg Saint-Honoré, 3. 118 Champs-Élysées, 4. Virtuose, 5. Cardinet, 6. Marceau, 7. Valmy, 8. Saussure, 9. RaiseLab, 10. Lincoln, 11. Baume, 12. 50 Haussmann, 13. Volney, 14. Auber, 15. Saint-Germain, 16. Clavel, 17. Tribunes, 18. Biopark, 19. Chaussée-d'Antin, 20. Drouot, 21. OCDE, 22. Fontenay, 23. Conservatoire, 24. Gourgaud, 25. 183 Neuilly, 26. Mölkky, 27. Studio cinéma, 28. Pesaro, 29. Verde, 30. Holiday Inn, 31. Rotonde, 32. Vendôme.

- H1: "Réhabiliter et transformer des immeubles à Paris".
- Intro: "Chaque projet traduit une réponse spécifique à un usage, un contexte et une manière d'habiter les espaces."
- "Grille / Liste" switch + "Filtres" button (not clicked).
- Videos in the Cardinet and Baume cards ("Unable to play media." in the observation browser).
- Only the "49 Champs-Élysées" card was opened as a project page; the other 31 project pages were not opened — do not invent their contents.

### 7.5 Projet — 49 Champs-Élysées

- H1: "49 Champs-Élysées".
- "Réhabilitation d'un immeuble de bureaux prime."
- "QCA, Paris 8".
- Key facts: "CONSOMMATION − 50 %", "SURFACE 4 645 m²", "TYPE Bureaux", "STATUT DU PROJET En cours".
- "FICHE TECHNIQUE — ADRESSE 49 avenue des Champs-Élysées 75008 Paris", "DATE 2027".
- "ÉCO-CONCEPTION — NF HQE Très performant, BREEAM Excellent, WiredScore Silver, BBCA Standard, DEET 2040".
- Sections: "Réhabiliter un immeuble de bureaux prime sur les Champs-Élysées" and "Rooftop, jardin suspendu, belvédère : révéler les potentiels cachés".
- Facade image pair "Jour / Nuit".
- "Nos engagements environnementaux".
- "PROJETS SIMILAIRES": 118 Champs-Élysées, Valmy, Virtuose.

### 7.6 Expertises homepage + /expertises

- Homepage heading: "Conception bioclimatique, sobriété carbone, réemploi : découvrez les expertises que nous mettons au service d'une réhabilitation durable."
- Homepage links: "Réhabilitation", "Architecture", "Architecture d'intérieur & Design", "MOEX", "Engagements RSE", link "Découvrez nos expertises".
- /expertises H1: "Architectes et ingénieurs, nous transformons les immeubles tertiaires et hôteliers de Paris."
- "2002 / 2026".
- 6-step method: "Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager" — all accordions closed, not clicked (accordion contents not recorded).
- 8 expertises: "01 Réhabilitation", "02 Architecture", "03 Architecture d'intérieur & Design", "04 MOEX", "05 Approche durable", "06 BIM", "07 Architecture numérique", "08 Engagements RSE".

### 7.7 Testimonial carousel homepage

- Heading: "Foncières, gestionnaires d'actifs, investisseurs et utilisateurs nous confient la rénovation et la transformation de leurs immeubles."
- Counter: "01 — 03" (later seen as "02 — 03").
- Buttons: "Prec." / "Suiv." ("Témoignage précédent" / "Témoignage suivant") — not clicked.
- Quotes:
  1. "Nos collaborations avec l'agence Forma Studio House ont toujours été d'une grande qualité…" — Waiseng Ma, "Swiss Life Asset Managers".
  2. "Un cabinet d'architectes jeune et dynamique : une de nos belles découvertes de 2023 !" — Rouzbeh Badi Arez, "Black Swan Real Estate".
  3. "Je suis très satisfait du travail effectué par l'agence Forma Studio House sur nos différents immeubles." — Anthony Godat, "BNP Paribas Real Estate Investment Management".

### 7.8 News homepage + /blog

- Homepage heading: "Notre actualité". Link: "Découvrez tous nos articles".
- 5 homepage articles:
  1. "Forma Studio House Run Club aux Foulées de l'Immobilier" (ÉQUIPE, SEPTEMBRE 2026, ~ 1 MIN.)
  2. "Elevator Race by Theop Group" (SEPTEMBRE 2026, ~ 1 MIN.)
  3. "115 Cardinet : un projet de bureaux dans le quartier des Batignolles" (FÉVRIER 2026, ~ 2 MIN.)
  4. "187 Valmy : un projet de réhabilitation tertiaire au bord du canal Saint-Martin" (AVRIL 2026, ~ 2 MIN.)
  5. "Livraison du rooftop du 50 Haussmann à Paris" (MAI 2026, ~ 1 MIN., "1 500 m² (rooftop) & 2 700 m² (bureaux), avec vue à 360°.")
- /blog title: "Actualités de l'agence : chantiers, livraisons, prix — Forma Studio House". H1: "Actualités de l'agence".
- Filter buttons: "Tous les posts", "Articles", "Chantier", "Interviews", "Projets", "Récompenses", "Équipe".
- Intro: "Une sélection d'articles, réflexions et sujets qui nourrissent notre approche de l'architecture…"
- Featured articles: "115 Cardinet : un projet de bureaux dans le quartier des Batignolles" (FÉVRIER 2026, ~ 2 MIN.) and "187 Valmy : un projet de réhabilitation tertiaire au bord du canal Saint-Martin" (AVRIL 2026, ~ 2 MIN.).
- "Lectures recommandées": "Classement du magazine d'a" (JANVIER 2026); "Donatien Dalous s'exprime dans Architecture Lab" (JUIN 2026); "Une canopée bioclimatique pour rafraîchir le projet Virtuose" (JUIN 2026, ~ 5 MIN.).
- "Toutes nos publications (12)" with 5 entries visible + "Voir plus" button.
- Individual blog article pages were not opened — their contents are not recorded. The figure "3 900 m²" was recorded for 187 Valmy in the observation.

### 7.9 Footer (all standard pages)

- Heading: "CONTACT".
- Link: "Une idée, un projet ? Discutons-en ensemble !"
- "5 avenue de l'Opéra 75001 Paris", "hello@formastudiohouse.example", "+33 1 59 04 10 98".
- "NAVIGATION": Projets, Expertises, Studio, Équipe, Digital Lab, News, Contact.
- "RÉSEAUX SOCIAUX": Instagram, Linkedin.
- "NEWSLETTER": "Suivez les dernières actualités de l'agence en vous inscrivant à notre newsletter !" + "E-mail" textbox + "S'inscrire" button (not filled in). Messages: "Merci pour votre inscription !" / "L'adresse e-mail n'est pas valide".
- "© 2026 Forma Studio House Architecture", links "Politique de confidentialité", "Mentions légales", "Français" / "English".

### 7.10 Studio (/studio)

- Title: "Le studio : architectes et ingénieurs à Paris — Forma Studio House".
- H1: "Forma Studio House Architecture est une agence d'architecture et d'architecture d'intérieur à Paris, spécialisée dans…" (truncated in the accessibility view — not fully recorded).
- Section: "À PROPOS".
- "NOTRE VISION" (8 items numbered 01–08): "Respect de l'existant", "Sens du détail", "Approche sur mesure", "Valorisation du patrimoine", "Dialogue esthétique & technique", "Durabilité", "Approche collaborative", "Réemploi".
- Photo gallery of the Opéra office.
- "Une équipe de 33 personnes, réunie avenue de l'Opéra autour de trois pôles complémentaires." + link "Découvrir notre équipe".
- "Nos pôles d'expertise": Architecture, Architecture d'intérieur, Suivi de chantier.
- "Ils nous confient leurs immeubles" + "Clients" list starting "AG2R La Mondiale, Alamo, Allianz, Asgard, Assembly, Atland, Black Swan, BNP, Colliers, DWS, Eiffage,…" (full list not recorded).
- "Récompenses": 2025 Virtuose — "Geste & Care d'Argent (Architecture et urbanisme)", "La Nuit de l'Immo : médaille d'argent (Meilleure opération immobilière)"; 2023 Saussure — "Geste d'Argent (Architecture, Urbanisme et Métier)", "S.ARCH Award (Best completed project - Commercial/public building)".
- "NOS BUREAUX — 5 avenue de l'Opéra, 75001 Paris", "Du lundi au vendredi, 9 h – 18 h".
- Two video elements on /studio ("Unable to play media." in the observation browser).

### 7.11 Équipe (/equipe)

- "L'équipe (32)" + founder Donatien Dalous = 33 people.
- Other team members' names are not recorded (not opened/read during observation).
- Section "Travailler avec nous": "Toujours à l'écoute de nouveaux talents, nous lisons chaque candidature avec attention, qu'un poste…" (truncated — not fully recorded) + link "Envoyez-nous votre portfolio (10 Mo max)" (mailto hello@formastudiohouse.example).
- No job listings, job titles, or salaries.

### 7.12 Digital Lab (/digital-lab)

- Dark scroll-driven page with numbered section "(03) Architecture paramétrique" and pinned polaroid-style images (Ivan Sutherland's Sketchpad, 1963; 3D-printed tower model; parametric 3D model; BIM axonometric) that shift while scrolling.
- The bottom of /digital-lab beyond section "(03)" is not recorded (no standard footer with newsletter was visible in the sections read — whether there is more further down is not recorded).
- Numbered sections (01) and (02), if any, are not recorded.

### 7.13 Slide-in contact panel (#contact)

- Opened via the header button "Nous contacter" and the footer "Contact" link; URL becomes https://formastudiohouse.example
- Black panel on the right, heading: "Une idée, un projet, une question ? Discutons-en ensemble !"
- "CONTACT — Agence hello@formastudiohouse.example", "Recrutement hello@formastudiohouse.example", "Téléphone +33 1 59 04 10 98".
- "ADRESSE — 5 avenue de l'Opéra, 75001 Paris", "Du lundi au vendredi, 9 h – 18 h".
- Dark map.
- NO contact form in this panel — no name/email/message/send fields (only a close button "×").

### 7.14 Cookie banner

- Appears on the homepage, /projets, /blog, /equipe, /digital-lab, /projet/49-champs-elysees, bottom left, as a dialog.
- Heading: "Ce site utilise des cookies."
- Text: "Nous utilisons des cookies pour améliorer votre expérience et analyser notre trafic. Vous pouvez choisir d'accepter ou de refuser les cookies non essentiels."
- Buttons: "Tout accepter", "Refuser", "Préférences" — not clicked.
- Does NOT appear on the 404 pages (/pricing, /about, /careers), which use a simplified header.

### 7.15 Prices / currency

- NO prices, fees, rates, salaries, or currency on any page opened. No €, $, £, or other currency symbols.
- NO pricing page and no price matrix. /pricing = 404.
- No plan names, monthly/annual toggle, free plan, or trial.
- No "Pricing" link in the header/menu/footer.
- Non-money figures recorded: areas ("4 645 m²", "1 500 m² (rooftop) & 2 700 m² (bureaux)", "3 900 m²" for 187 Valmy), percentages ("− 50 %", "vue à 360°"), counts ("Une équipe de 33 personnes", "Toutes nos publications (12)", counter "01 — 03", "10 Mo max"), years ("2002 / 2026", "DATE 2027", awards 2025/2023), hours ("9 h – 18 h"), reading times ("~ 1 MIN.", "~ 2 MIN.", "~ 5 MIN.").

## 8. COMPONENTS & INTERACTIONS

- Loader: pale "P:DA" logo centred on a full-screen beige/cream background while loading /studio, /expertises, /equipe (and other pages); content then appears. Duration not recorded.
- Hero carousel rotates automatically (image + headline change without clicks).
- Testimonial carousel advances automatically (counter "01 — 03" → "02 — 03" without clicks); "Prec." / "Suiv." buttons not clicked.
- Digital Lab scroll-driven: pinned polaroid images shift on scroll.
- Black slide-in contact panel on the right (opened by "Nous contacter" / "Contact" link; closed by "×").
- Hamburger menu layer "Ouvrir le menu" (button not clicked; layer contents are in the page markup).
- 6-step method accordion on /expertises — all closed, not clicked.
- "Grille / Liste" switch + "Filtres" button on /projets (not clicked).
- Blog filter buttons + "Voir plus" (not clicked).
- Footer newsletter form: "E-mail" textbox + "S'inscrire" button (not filled in/submitted); messages "Merci pour votre inscription !" / "L'adresse e-mail n'est pas valide" recorded as text.
- Cookie banner with buttons "Tout accepter", "Refuser", "Préférences" (not clicked).
- Video elements exist but do not play ("Unable to play media." [disabled], no play button, controls, or duration).
- NO marquee, animated counter, rotating words, or custom cursor effect.
- Scroll/hover effects, parallax, and exact durations not recorded.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel berputar otomatis (3 gambar proyek full-bleed + headline) | Otomatis saat load | Gambar hero dan headline berubah tanpa klik: "Construire là où la ville est déjà bâtie." → "Transformer les usages, garder l'identité." → "Réhabiliter plutôt que démolir." | tidak tercatat | V |
| 2 | Carousel testimonial maju otomatis (counter "01 — 03" → "02 — 03") | Otomatis saat load | Kutipan testimonial berganti tanpa klik; counter berubah dari "01 — 03" menjadi "02 — 03" | tidak tercatat | V |
| 3 | Digital Lab scroll-driven: gambar polaroid ter-pin bergeser saat scroll | Scroll | Gambar gaya polaroid (Sketchpad d'Ivan Sutherland, 1963; maquette menara 3D-printed; maquette 3D parametrik; axonometri BIM) bergeser saat halaman di-scroll, section "(03) Architecture paramétrique" | tidak tercatat | V |
| 4 | Loader / preloader: logo pucat "P:DA" di tengah latar beige/krem layar penuh | Load halaman | Screenshot pertama hanya menampilkan logo pucat "P:DA" di tengah latar beige/krem, tanpa konten lain; konten kemudian muncul (teramati di /studio, /expertises, /equipe) | 700ms var(--ease-out) cubic-bezier(.23,1,.32,1) (transition-duration-smooth, transisi opacity/visibility/transform overlay; durasi tampil logo tidak tercatat) | V |
| 5 | Elemen video ada tapi tidak diputar ("Unable to play media.") | Load halaman | Elemen video di hero homepage, kartu "68 Faubourg Saint-Honoré", kartu Cardinet dan Baume di /projets, dan dua elemen di /studio — semuanya "Unable to play media." [disabled], tanpa tombol play, kontrol, atau durasi | tidak tercatat | V |
| 6 | Cookie banner muncul kiri bawah | Load halaman | Dialog "Ce site utilise des cookies." dengan tombol "Tout accepter", "Refuser", "Préférences"; muncul di homepage, /projets, /blog, /equipe, /digital-lab, /projet/49-champs-elysees; tidak diklik | 250/350/500ms ease (--cc-modal-transition-duration .25s/.35s/.5s, cookie-consent) | V |
| 7 | Panel kontak slide-in hitam di kanan terbuka | Klik "Nous contacter" / link "Contact" | Panel hitam slide-in di kanan (URL menjadi /#contact) berjudul "Une idée, un projet, une question ? Discutons-en ensemble !"; ditutup tombol "×" | tidak tercatat | V |
| 8 | Lapisan menu fullscreen via tombol hamburger "Ouvrir le menu" | Klik "Ouvrir le menu" | Isi lapisan tercatat di markup halaman ("Agence / hello@formastudiohouse.example", "Recrutement / hello@formastudiohouse.example", "Téléphone / +33 1 59 04 10 98", "NAVIGATION", "Instagram", "Linkedin", "Français", "English"); tombol tidak diklik saat observasi | tidak tercatat | B |
| 9 | Tombol testimonial "Prec." / "Suiv." ("Témoignage précédent" / "Témoignage suivant") | Klik tombol | Tombol terlihat; tidak diklik saat observasi, perilaku pergantian manual tidak terverifikasi | tidak tercatat | B |
| 10 | Accordion metode 6 langkah di /expertises ("Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager") | Klik accordion | Semua accordion tertutup; tidak diklik saat observasi, isi accordion tidak tercatat | tidak tercatat | B |
| 11 | Switch "Grille / Liste" dan tombol "Filtres" di /projets | Klik switch / tombol | Kontrol terlihat; tidak diklik saat observasi, perilaku pergantian tampilan dan filter tidak terverifikasi | tidak tercatat | B |
| 12 | Tombol filter blog ("Tous les posts", "Articles", "Chantier", "Interviews", "Projets", "Récompenses", "Équipe") dan "Voir plus" | Klik tombol | Tombol terlihat; tidak diklik saat observasi, hasil filter dan 7 publikasi sisanya tidak tercatat | tidak tercatat | B |
| 13 | Form newsletter footer (textbox "E-mail" + tombol "S'inscrire") | Isi dan kirim form | Form terlihat; tidak diisi/dikirim saat observasi, pesan "Merci pour votre inscription !" / "L'adresse e-mail n'est pas valide" hanya tercatat sebagai teks | tidak tercatat | B |
| 14 | Pemutaran video: autoplay, suara, durasi | Load halaman / klik play | Video tidak terlihat diputar; autoplay, suara, dan durasi tidak tercatat (tidak bisa diverifikasi dari tampilan live) | tidak tercatat | B |
| 15 | Efek hover dan scroll-reveal / parallax | Hover / scroll | Tidak diuji secara sistematis saat observasi | 150-350ms ease / cubic-bezier(.23,1,.32,1) (transition background-color/border-color/color .15s/.25s/.35s) | B |
| 16 | Interval rotasi hero/testimonial dan durasi loader | Otomatis / load halaman | Interval persis rotasi hero dan testimonial serta durasi loader tidak diukur saat observasi | tidak tercatat | B |
| 17 | Marquee / ticker | Otomatis / scroll | Tidak ada marquee atau ticker yang teramati | tidak tercatat | X |
| 18 | Counter animasi (angka menghitung naik / odometer) | Scroll / load halaman | Tidak ada counter animasi yang teramati (counter "01 — 03" adalah teks statis yang berganti lewat carousel) | tidak tercatat | X |
| 19 | Kata berputar di headline | Otomatis | Tidak ada kata berputar di headline yang teramati | tidak tercatat | X |
| 20 | Efek kursor kustom | Gerakan kursor | Tidak ada efek kursor kustom yang teramati | tidak tercatat | X |
| 21 | Toggle pricing / plan harga | Klik toggle | Tidak ada halaman pricing, matriks harga, nama plan, atau toggle di situs ini | tidak tercatat | X |
| 22 | Form kontak (field nama / email / pesan / kirim) | Buka panel kontak | Tidak ada form kontak di panel #contact — hanya tombol tutup "×"; tidak ada field nama, email, pesan, atau kirim | tidak tercatat | X |

Documented: 7 movement(s). Not observed: 15 movements/elements.

## 9. FLOWS

- **Browsing:** header/footer → Homepage / Projets / Projet 49 Champs-Élysées / Studio / Expertises / Équipe / Digital Lab / Blog / 404.
- **Contact:** click "Nous contacter" (header) or "Contact" (footer) → black slide-in panel on the right opens (URL /#contact) → click "×" to close the panel. NO form is filled in/submitted.
- **Newsletter:** "E-mail" textbox + "S'inscrire" button in the footer (not filled in/submitted during observation; the replica does not send anywhere).
- **Hero/testimonial:** carousels rotate automatically without clicks; "Prec." / "Suiv." buttons not clicked.
- **404:** /pricing, /about, /careers → "Page introuvable !" page → "Revenir à l'accueil" link returns to the homepage. /contact redirects to the homepage.

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout not verified — write "not recorded", do not guess.
- The replica uses a basic responsive layout (columns stack on narrow screens) as a build choice.

## 11. WHAT DOES NOT EXIST

- NO pricing page, price matrix, plan names, prices, currency, monthly/annual toggle, free plan, or trial.
- NO /about page of its own (404) and NO /careers page of its own (404).
- NO /contact page of its own (redirects to the homepage).
- NO contact form (the #contact panel has no fields at all).
- NO job listings, job titles, or salaries on /equipe.
- NO cookie banner on the 404 page.
- NO marquee, animated counter, rotating words, or custom cursor effect.
- NO video element that plays (videos exist but show "Unable to play media.").
- NO sign-in on this site.
- NO individual blog article page opened; NO other 31 project pages opened.

## 12. NOT YET CERTAIN

- Mobile/responsive layout (only desktop observed).
- The English (EN) version of any page (not opened).
- The fullscreen menu layer opened via "Ouvrir le menu" (its contents are in the page markup but the button was not clicked).
- Contents of the closed accordions on /expertises ("Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager").
- Behaviour of the "Filtres" and "Grille / Liste" controls on /projets.
- The "Voir plus" button on /blog (only 5 of 12 publications were visible); individual blog article pages.
- The 31 other single project pages besides 49 Champs-Élysées.
- Newsletter sign-up (the form exists, never submitted) and the cookie "Préférences" panel.
- Anything behind sign-in (none found — the site has no visible sign-in).
- Video playback, autoplay behaviour, and video duration; preloader duration; hero/testimonial rotation intervals.
- The bottom of /digital-lab beyond section "(03) Architecture paramétrique" (no standard footer with newsletter was visible in the sections read — whether there is more further down is not recorded).
- The "Politique de confidentialité" / "Mentions légales" pages (not opened).
- The /studio H1 is truncated in the accessibility view ("…spécialisée dans…") — the full sentence is not recorded.
- The full "Clients" list on /studio (only the start of the list was recorded: "AG2R La Mondiale, Alamo, Allianz, Asgard, Assembly, Atland, Black Swan, BNP, Colliers, DWS, Eiffage,…").
- Team member names on /equipe besides founder Donatien Dalous (not recorded).
- Full text of the "Travailler avec nous" section on /equipe (truncated: "…qu'un poste…").
- Numbered sections (01) and (02) on /digital-lab, if any (not recorded).
- Any animation duration (none was measured during observation).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://formastudiohouse.example — dicek terminal 27 Nov 2026, homepage 282.397 byte, CSS 0 file eksternal — seluruh CSS inline di 2 blok <style> homepage, total 113.344 karakter (blok cookie-consent 32.135 + blok utama 81.209). Tidak ada href .css di homepage.
- Font: SequelSans (font-family "SequelSans", sans-serif). File: /fonts/SequelSans-MediumDisp.woff2 dan /fonts/SequelSans-SemiBoldDisp.woff2.
- Warna token: latar beige #eceae5; #f0f4f7; teks gelap #161616; #d4dae0; #e9eff4; #242c31.
- Prompt box / elemen utama: tidak ada form prompt box; H1 class "lines relative md:-top-10 md:pointer-events-none" (ukuran font H1 tidak tercatat persis — tidak ada aturan font-size langsung untuk H1 di CSS); tidak ada inline style transition di HTML homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Transisi cepat (--transition-duration-fast) | 350ms | var(--ease-out) cubic-bezier(.23,1,.32,1) | CSS inline |
  | Transisi normal (--transition-duration-normal) | 450ms | var(--ease-out) cubic-bezier(.23,1,.32,1) | CSS inline |
  | Transisi halus (--transition-duration-smooth) | 700ms | var(--ease-out) cubic-bezier(.23,1,.32,1) | CSS inline |
  | Overlay/modal/loader (opacity/visibility/transform) | 700ms | var(--ease-out) cubic-bezier(.23,1,.32,1) | transition:opacity .7s var(--ease-out),visibility .7s var(--ease-out),transform .7s var(--ease-out) di CSS inline |
  | Cookie banner/modal (--cc-modal-transition-duration) | 250/350/500ms | ease | CSS inline (blok cookie-consent #cc-main) |
  | Hover/link (background-color/border-color/color) | 150/250/350ms | ease / cubic-bezier(.23,1,.32,1) | transition:background-color .15s/.25s ease, color .35s cubic-bezier(.23,1,.32,1) di CSS inline |
  | Kelas duration-* | 150/300/1000ms | — | CSS inline |
  | Easing tersering | — | ease 57x, ease-out 25x, cubic-bezier(.23,1,.32,1) 4x | CSS inline |
  | Keyframes | tidak tercatat | tidak tercatat | tidak ada @keyframes sama sekali di CSS homepage — semua gerakan memakai transition/JS |
- Layout & mobile: breakpoint 40rem/48rem/64rem/80rem/120rem (640/768/1024/1280/1920px); grid-cols-12/16/2/4/6/7; prefers-reduced-motion ada (1 aturan); radius tersering 100%, .2rem, .5rem; font-size em-based (.9em tersering) plus display 6rem/11rem/16rem.
- Yang BELUM TERAMATI: tidak ada file CSS eksternal (semua CSS inline — nilai di atas dibaca dari blok <style> homepage); tidak ada @keyframes — interval rotasi hero carousel, interval carousel testimonial, dan durasi tampil logo loader tidak ada di CSS (digerakkan JS); durasi slide-in panel kontak dan lapisan menu fullscreen (transisi overlay .7s ada tapi selector-nya tidak terpetakan pasti ke kedua elemen itu); ukuran font H1 persis.

# Final Replica Prompt — ClearLedger One (1:1)

- URL: https://clearledgerone.example
- SITE TYPE: Company profile / landing page for a B2B AI & automation agency (multi-page)
- Observation date: 26 Nov 2026, 05:35–05:41 UTC (desktop, live observation)
- Site language: German. Build ALL text in German, exactly as on the site. This prompt itself is in English; the replica output must be German.
- Single source of truth: the visual inspection report `inspeksi-visual-batch13-2026-11-26.md`, ClearLedger One section. If any other source conflicts with it, the inspection report wins.
- Note: all hex values are visual estimates, not values from a stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website below to be EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Rules

- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all capitals stays all capitals.
- DO NOT FIX TYPOS. Keep the original spelling exactly.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES. "ab 5.000 €" stays "ab 5.000 €". "€4.000/Monat" stays "€4.000/Monat".
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, banner, newsletter, badge, eyebrow label, marquee, arrow icon, or decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is a click carousel, do not make it scroll-pinned.
- DO NOT CHANGE PAGE ARCHITECTURE. A multi-page site stays multi-page.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section.
- DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scroll-reveal content must end as readable final text.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and note it under UNVERIFIED.

## 1. Identity

- Site name: ClearLedger One
- URL: https://clearledgerone.example
- Site type: B2B AI & automation agency company profile / landing page, multi-page
- Language: German. There is NO separate Product/Platform page — the equivalents are the three Services pages, Pricing, About, Blog, Case Studies, and the booking page /demo-buchen.

## 2. Sitemap

Multi-page. Build every observed page with working navigation between pages:

| Page | Original URL | Replica file |
|---|---|---|
| Homepage | https://clearledgerone.example | index.html |
| Pricing | https://clearledgerone.example | preise.html |
| About | https://clearledgerone.example | ueber-uns.html |
| Blog | https://clearledgerone.example | blog.html |
| Case Studies | https://clearledgerone.example | case-studies.html |
| Booking / demo buchen | https://clearledgerone.example | demo-buchen.html |
| Individuelles KI & Automation Projekt | https://clearledgerone.example | individuelles-projekt.html |
| KI & Automation Abo | https://clearledgerone.example | ki-automation-abo.html |
| KI Beratung | https://clearledgerone.example | ki-beratung.html |
| Placeholder for unopened pages | — | not-observed.html |

Pages/links NOT opened (Services / Use Cases / Ressourcen dropdown menus, individual blog articles, individual case-study detail pages, footer links Events & Webinare, 200 AI Tools für euer Marketing, Glossar, Karriere, Medien / Presse, Datenschutz, Impressum, non-German language versions) → link to not-observed.html and mark them "not verified". Do NOT invent their content.

There is no sign-in page — no sign-in link was visible in the header or footer.

## 3. Colour palette (visual estimates)

- Main background: white (#FFFFFF, estimate)
- Main text: black / very dark grey (#111111, estimate)
- Secondary text: dark grey (#555555, estimate)
- Main accent: orange (#FF5C1A, estimate) — "Erstgespräch buchen" button, logo mark, final CTA gradient
- Orange gradient: final CTA and hero accents (orange to darker orange, estimate)
- Footer: black (#0A0A0A, estimate) with white / light-grey text
- Booking widget: white with a small black spinner arc
- Cookie banner: white dialog over the content

## 4. Typography

- Display / heading font: grotesque sans-serif, bold, large H1, left-aligned (visual estimate)
- Body font: sans-serif, regular (visual estimate)
- Section eyebrow/label: all capitals, small, wide tracking, e.g. "UNS VERTRAUEN UNTERNEHMEN WIE", "PROBLEM", "LÖSUNG", "USE CASES", "WARUM ClearLedger One", "KUNDENSTIMMEN", "PROZESS", "FAQ"
- Do not use extra-bold weights — bold for headings, medium/regular for body

## 5. General layout

- Centred container with side padding; clear spacing between sections
- One-row header: logo left, navigation centre, CTA button + language switcher right
- Black footer with several columns + newsletter block + giant "ClearLedger One" wordmark at the very bottom
- Small-to-medium corner radius on cards and buttons (visual estimate)
- Thin divider lines between sections where present in the original (visual estimate)

## 6. Section order per page

### Homepage (index.html)

1. Header (logo "ClearLedger One" + orange mark; nav "Services", "Use Cases", "Ressourcen" (dropdown, not opened), "Preise", "Case Studies", "Über Uns"; orange button "Erstgespräch buchen"; German-flag language switcher)
2. Hero — H1 "Weniger manuell, mehr KI-Power." + subtext + buttons "Erstgespräch buchen" and "Use Cases ansehen" + laptop/dashboard image visual (NOT a video)
3. "UNS VERTRAUEN UNTERNEHMEN WIE" — logo strip
4. "PROBLEM" — "Jedes B2B-Team kennt das gleiche Problem." + 4 cards
5. "LÖSUNG" — "Was ClearLedger One für dich erledigt"
6. "USE CASES" — "Von der Idee zum Umsatz." + carousel "1 / 11"
7. "WARUM ClearLedger One" — "Warum Teams ClearLedger One wählen" + 4 points + statistics
8. "KUNDENSTIMMEN" — "Was unsere Kunden über die Zusammenarbeit sagen" + carousel "1 of 9"
9. Tools section — "Wir haben ein Tool, das zu deinem Workflow passt." + tool cards
10. "PROZESS" — "Vom ersten Gespräch zum laufenden System" + 5 steps
11. Pricing section — "Was dich die Zusammenarbeit mit uns kostet" + 2 price cards
12. "FAQ" — "Eure Fragen, unsere Antworten"
13. Final CTA (orange gradient) — "Weniger manuell, mehr automatisiert?" + slots SLOT 01–06
14. Footer (black) + newsletter + giant wordmark
15. Cookie banner "Datenschutz-Einstellungen" (on every page)

### Pricing (/preise — preise.html)

Header; hero H1 "Starte mit einem Projekt. Oder baue dauerhaft KI-Power auf." + subtext; two price cards (same as homepage); lower sections — not fully scrolled → unverified; footer + cookie banner.

### About (/ueber-uns — ueber-uns.html)

Header; H1 "Über uns" + subtext; personal text starting "Schon früh habe ich angefangen, mich intensiv mit der Frage zu beschäftigen, wie man Zeit besser nutzen kann."; footer + cookie banner. No price.

### Blog (/blog — blog.html)

Header; H1 "Blog" + subtext; filter checkboxes ("Branchenlösungen", "Tools & Integrationen", "KI & Automation"); featured article + "Letzte Artikel"; footer + cookie banner.

### Case Studies (/case-studies — case-studies.html)

Header; H1 "Erfolgsgeschichten" + subtext + buttons "Gespräch vereinbaren" and "Über ClearLedger One"; 6 case cards, each with "View Case Study"; footer + cookie banner.

### Booking (/demo-buchen — demo-buchen.html)

Header; H1 "Potentiale entdecken" + "Jens Bohse", "Geschäftsführer & KI-Experte" + text + bullets + "Bereits umgesetzt bei Unternehmen wie" + slots SLOT 01–05 (ALL "Verfügbar"); white booking widget shown loading (spinner); footer + cookie banner.

### Individuelles Projekt (/services/individuelles-projekt — individuelles-projekt.html)

Header; H1 "Von deinem Use Case zum fertigen KI-Workflow" + "4.8 STERNE · 10+ BEWERTUNGEN"; "WAS WIR BAUEN"; "UNSER PROZESS" (tabs 1–5); "PREISE"; "TOOLSTACK"; "KUNDENSTIMMEN"; "FAQ"; CTA "Bereit, deinen Use Case umzusetzen?"; footer + cookie banner.

### KI & Automation Abo (/services/ki-automation-abo — ki-automation-abo.html)

Header; H1 "Dein KI- & Automation-Team im Abo" + "4.8 STARS 100 REVIEWS" (the English rating line on THIS page — keep it as-is, do not unify it with the German version on other pages); price "€4.000/Monat"; "So läuft euer Abo"; "Was im Abo enthalten ist"; "Womit wir arbeiten"; "Was unsere Kunden über die Zusammenarbeit sagen"; "Häufige Fragen"; CTA "Bereit, eure Workflows im Abo zu skalieren?"; footer + cookie banner.

### KI Beratung (/ki-beratung — ki-beratung.html)

Header; H1 "KI Beratung für Unternehmen – Zukunft gestalten mit künstlicher Intelligenz" + "4.8 Sterne bei 10+ Bewertungen"; "PROBLEM"; "CHANCE"; "FÜR UNTERNEHMEN"; "WIR HELFEN"; "JETZT HANDELN"; "PROZESS"; "TOOLSTACK"; "USE CASES"; "ZUSAMMENARBEIT" (contact form); "KUNDENSTIMMEN"; "FAQ"; footer + cookie banner.

## 7. Per section (verbatim German text)

### Homepage — Hero

- Page title: "KI & Automation Agentur für B2B Marketing & Sales Teams - ClearLedger One"
- H1: "Weniger manuell, mehr KI-Power."
- Subtext: "Als euer externes KI-Automationsteam entwickeln, launchen und betreiben wir die Workflows hinter eurer Pipeline – von Lead Generierung bis hin zu Outreach, Follow-up und Reporting."
- Buttons: "Erstgespräch buchen" and "Use Cases ansehen"
- Hero visual: laptop/dashboard image, NOT a video

### Homepage — "UNS VERTRAUEN UNTERNEHMEN WIE"

- Logo strip: "nuwacom", "hooman", "Trailblazer", "MADE BY HUMANS", "LAURA SEILER", "Roboservice", "PRIVATE MARKETS FORUM" (some logos cut off at the edges)

### Homepage — "PROBLEM"

- Heading: "Jedes B2B-Team kennt das gleiche Problem."
- Cards: "Manuelle Recherche", "Keine klaren Follow-ups", "Datenchaos im CRM", "Überlastung im Team"

### Homepage — "LÖSUNG"

- Heading: "Was ClearLedger One für dich erledigt"
- Text: "Alles, was dein Team heute noch manuell macht, bauen wir in ein System, das selbst läuft."

### Homepage — "USE CASES"

- Heading: "Von der Idee zum Umsatz."
- Text: "Wir helfen B2B-Teams, repetitive Sales- und Marketing-Arbeit in KI-gestützte Systeme zu verwandeln — und so mit weniger Aufwand mehr Pipeline zu generieren."
- Carousel "1 / 11", buttons "Previous slide" / "Next slide"; slide 1: "Die richtigen Kunden identifizieren"

### Homepage — "WARUM ClearLedger One"

- Heading: "Warum Teams ClearLedger One wählen"
- Points: "Keine zusätzlichen Tools nötig", "Workflows mit Übergabe", "Datenschutz & DSGVO", "Praxis statt Theorie"
- Statistics: "40+ Workflows", "120+ Automatisierungen pro Jahr", "10+ Kunden", "4.8 Ø Kundenbewertung"

### Homepage — "KUNDENSTIMMEN"

- Heading: "Was unsere Kunden über die Zusammenarbeit sagen"
- Carousel "1 of 9", tab "Laura Seiler" selected, "Dominique Simon", "CEO" (full quote cut off in the view)

### Homepage — Tools section

- Heading: "Wir haben ein Tool, das zu deinem Workflow passt."
- Text: "200+ AI-Tools" / "Finde das richtige AI-Tool für deinen Workflow" / button "Alle AI-Tools ansehen"
- Cards: "nuwacom" ("25 € pro Nutzer"), "REA (Reverse Engineer Anything)", "Suno", "HeyGen", "Magnific (früher Freepik)", "CapCut", "Higgsfield", "Grammarly"

### Homepage — "PROZESS"

- Heading: "Vom ersten Gespräch zum laufenden System"
- Steps: "1. Erstgespräch", "2. Kickoff & Audit", "3. Workflow Design", "4. Aufbau & Automatisierung", "5. Launch & Übergabe"

### Homepage — Pricing section

- Heading: "Was dich die Zusammenarbeit mit uns kostet"
- Text: "Wir setzen auf transparente Preise – damit du genau weißt, was dich erwartet."
- Cards: "Individuelles KI & Automation Projekt" — "ab 5.000 €"; "KI & Automation Abo" — "€4.000/Monat"

### Homepage — "FAQ"

- Heading: "Eure Fragen, unsere Antworten"
- Questions include: "Was macht ClearLedger One eigentlich?", "Ist ClearLedger One eine Agentur, ein Freelancer oder ein Software Tool?", "Was kostet die Zusammenarbeit mit ClearLedger One?" — recorded answer: "Für einmalige Workflow-Projekte bieten wir individuelle Preise ab 5.000 € netto an. Für laufende Unterstützung arbeiten wir mit monatlichen Subscription-Paketen."

### Homepage — Final CTA (orange gradient)

- Heading: "Weniger manuell, mehr automatisiert?"
- Text: "Lass uns in einem Erstgespräch herausfinden, wo eure größten Bedürfnisse liegen und welches Optimierungspotenzial in euren Prozessen steckt."
- Button: "Erstgespräch buchen"
- Slots: "SLOT 01 Vergeben", "SLOT 02 Vergeben", "SLOT 03 Verfügbar", "SLOT 04 Verfügbar", "SLOT 05 Verfügbar", "SLOT 06 Verfügbar"
- Note: "Pro Quartal arbeiten wir nur mit maximal sechs Unternehmen zusammen, um die besten Ergebnisse zu erzielen."

### Footer (black, all pages)

- Column "Services": "Individuelles KI & Automation Projekt", "KI & Automation Abo", "KI Beratung", "Preise", "Use Cases", "Erfolgsgeschichten"
- Column "Ressourcen": "Blog", "Events & Webinare", "KI Newsletter für Marketing & Sales", "200 AI Tools für euer Marketing", "Glossar"
- Column "Unternehmen": "Über Uns", "Gespräch vereinbaren", "Karriere", "Medien / Presse", "Datenschutz", "Impressum"
- Column "Social": "LinkedIn", "YouTube", "Instagram"
- Newsletter block: "KI Newsletter für Marketing & Sales", field "Deine Email Adresse", button "Jetzt anmelden"
- Address: "ClearLedger One GmbH - Bugenhagenstr. 11 - 10551 Berlin"
- Badge: "make Partner"
- Giant "ClearLedger One" wordmark at the very bottom, partly covered by the cookie banner

### Pricing (/preise)

- Title: "Preise: KI-Projekte & Automation-Abo | ClearLedger One"
- H1: "Starte mit einem Projekt. Oder baue dauerhaft KI-Power auf."
- Subtext: "Ob konkreter Use Case oder laufende Unterstützung: Wir helfen dir, KI und Automationen sauber in eure Prozesse zu bringen."
- Cards: "Einmaliges Projekt" / "Individuelles KI & Automation Projekt", "ab 5.000 €"; "Abo" / "KI & Automation Abo", "Ab €4.000/Monat"
- Lower sections not fully scrolled → unverified

### About (/ueber-uns)

- Title: "Über ClearLedger One – Dein Partner für KI & Automatisierung"
- H1: "Über uns"
- Subtext: "Wir helfen Unternehmen dabei, Prozesse zu automatisieren, Zeitfresser zu eliminieren und wieder Raum für das Wesentliche zu schaffen."
- Personal text starts: "Schon früh habe ich angefangen, mich intensiv mit der Frage zu beschäftigen, wie man Zeit besser nutzen kann."
- No price visible

### Blog (/blog)

- Title: "Blog - Insights, Ressourcen & Tools zu KI und Automatisierung"
- H1: "Blog"
- Subtext: "Auf unserem Blog findet ihr Insights, Ressourcen & Tools zu KI und Automatisierung."
- Featured: "Langdock im Test: Was die KI-Plattform kann, was sie kostet und für wen sie sich lohnt" ("Tools & Integrationen", "September 25, 2026", "23,20 € pro Nutzer/Monat")
- "Letzte Artikel": "Reverse Engineering mit KI…" (November 24, 2026), "nuwacom im Test…" (November 23, 2026, "25 € pro Nutzer"), "Grok Bot Templates…" (November 18, 2026), then many articles down to March 2026
- No ClearLedger One price in the listing

### Case Studies (/case-studies)

- Title: "Case Studies – Erfolgsgeschichten mit ClearLedger One"
- H1: "Erfolgsgeschichten"
- Subtext: "So setzen führende Unternehmen smarte Automationen und KI ein um ihre Prozesse zu vereinfachen und gleichzeitig mehr Umsatz zu generieren."
- Buttons: "Gespräch vereinbaren", "Über ClearLedger One"
- 6 cases, each with "View Case Study": Private Markets Forum ("50.000 LinkedIn-Kontakte und 1.000+ Event-Anmeldungen"), MADE BY HUMANS ("Millionen Likes messbar machte"), RoboService ("seinen Inbound-Flow automatisierte – und keinen Lead mehr verliert"), Refix ("23 neue Kunden durch automatisierte Prospect-Identifikation"), magier ("20.000 € Umsatz im ersten Monat"), BOHSE Heizungsbau ("60% der Anrufe automatisierte")

### Booking (/demo-buchen)

- Title: "Gespräch mit ClearLedger One vereinbaren"
- H1: "Potentiale entdecken"
- "Jens Bohse", "Geschäftsführer & KI-Experte"
- Text: "In 30 Minuten schauen wir gemeinsam, wo in euren Prozessen Automatisierungspotenzial steckt und wie ihr mit den richtigen Tools schneller vorankommt."
- Bullets: "Analyse eurer aktuellen Abläufe", "Erste Ideen für Optimierungen", "Klarheit über die nächsten Schritte"
- "Bereits umgesetzt bei Unternehmen wie" (Trailblazer, MPA, OMR, DELA, magier, hooman)
- Slots here ALL show "Verfügbar" (SLOT 01–05) — DIFFERENT from the homepage where SLOT 01–02 are "Vergeben" → reproduce each page as-is, do not unify them
- The booking widget itself was still loading (spinner) when observed

### Individuelles Projekt (/services/individuelles-projekt)

- Title: "Individuelles KI & Automation Projekt | ClearLedger One"
- H1: "Von deinem Use Case zum fertigen KI-Workflow"
- "4.8 STERNE · 10+ BEWERTUNGEN"
- "WAS WIR BAUEN": "Wir entwickeln und implementieren maßgeschneiderte Lösungen für dein Marketing- und Sales-Team" — "Workflow-Automatisierungen", "Individuelle KI-Agenten", "Interne Tools"
- "UNSER PROZESS": "Ein klarer Prozess für dein individuelles KI-Projekt", tabs "1. Use-Case-Kickoff" through "5. Monitoring"
- "PREISE": "Ein konkreter Use Case. Eine fertige Lösung.", "Einmaliges Projekt"
- "TOOLSTACK": "Wir bauen auf den Tools, die dein Team bereits nutzt"
- "KUNDENSTIMMEN"
- "FAQ": "Häufige Fragen", including "Projekte starten ab 5.000 € netto."
- CTA: "Bereit, deinen Use Case umzusetzen?"

### KI & Automation Abo (/services/ki-automation-abo)

- Title: "KI & Automation Abo für Marketing & Sales | ClearLedger One"
- H1: "Dein KI- & Automation-Team im Abo"
- English rating line on this page: "4.8 STARS 100 REVIEWS" (other pages use German "4.8 STERNE · 10+ BEWERTUNGEN") — reproduce each page as-is, do not unify
- Price: "€4.000/Monat"
- Headings: "So läuft euer Abo", "Was im Abo enthalten ist", "Womit wir arbeiten", "Was unsere Kunden über die Zusammenarbeit sagen", "Häufige Fragen", CTA "Bereit, eure Workflows im Abo zu skalieren?"

### KI Beratung (/ki-beratung)

- Title: "KI-Beratung für Unternehmen | Strategie & Umsetzung – ClearLedger One"
- H1: "KI Beratung für Unternehmen – Zukunft gestalten mit künstlicher Intelligenz"
- "4.8 Sterne bei 10+ Bewertungen"
- "PROBLEM": "Hindernisse auf dem Weg zur KI‑Reife"
- "CHANCE": "Potenziale, die sich mit künstlicher Intelligenz erschließen lassen"
- "FÜR UNTERNEHMEN": "So profitieren Unternehmen vom Einsatz künstlicher Intelligenz" — "Mehr Freiräume", "Optimierte Abläufe", "Umsatzplus", "Einfache Skalierung", "Kostenkontrolle", "Steigende Produktivität", "Bessere Profitabilität", "Fehlerreduktion"
- "WIR HELFEN": "So setzen wir KI-Strategien um" — "AI Strategy & Roadmap", "Technologie‑ und Tool‑Evaluation", "Change‑Management & Upskilling", "Datenanalyse & Machine Learning"
- "JETZT HANDELN": "Warum jetzt?" — "36% der deutschen Unternehmen setzen KI ein", "83% der chinesischen Unternehmen setzen KI ein", "78% der Unternehmen weltweit nutzten 2024 KI", "56% der Unternehmen sagen, KI mindert den Fachkräftemangel durch Routineaufgabe", quotes from Satya Nadella, Bill Gates, and Helena Melnikov
- "PROZESS": "Unser Beratungsprozess: Von der Strategie bis zur Umsetzung" — "01 Entdecken & Inspirieren", "02 Gestalten & Skalieren", "03 Verankern & Transformieren"
- "TOOLSTACK": "Verknüpfe und automatisiere Tausende von Apps"
- "USE CASES": "Von der Idee zum Umsatz."
- "ZUSAMMENARBEIT": contact form (see §8)
- "KUNDENSTIMMEN"
- "FAQ": "Häufige Fragen", including "Was kostet KI Beratung?" with a cut-off answer (see §7 Prices)

### Prices

- Only € (euro); no "EUR" code and no other currency
- ClearLedger One prices: "ab 5.000 €" / "ab 5.000 € netto" (one-off "Individuelles KI & Automation Projekt"); "€4.000/Monat" with "Ab" ("KI & Automation Abo")
- No other tier or plan
- Third-party prices quoted in tool/blog text: "25 € pro Nutzer" (nuwacom), "23,20 € pro Nutzer/Monat" (Langdock), blog quote "Ab ca. 3.000 € Setup und 50–80 € Toolkosten im Monat" (KI-Automatisierung für KMU)
- KI Beratung has NO fixed price; its FAQ answer starts "Eine einmalige KI-Potenzialanalyse oder ein Workshop ist schon ab wen…" — the exact amount was cut off and NOT RECORDED → do not guess, reproduce it as-is with a cut-off note

## 8. Components & interactions

- Use-case carousel: "Previous slide" / "Next slide" buttons, counter "1 / 11", 11 slides (only slide 1 verified: "Die richtigen Kunden identifizieren")
- Testimonial carousel: counter "1 of 9", tabs "Laura Seiler" (selected), "Trailblazer", "hooman", "Dominique Simon", "CEO"
- Logo strip: items repeat/duplicate, consistent with a marquee (11 items listed twice in KI Beratung)
- Scroll reveal: content appears on scroll (not measured)
- Orange gradient hero/CTA background: static
- Small loading spinner in the /demo-buchen widget (small black arc in a white widget)
- Cookie banner "Datenschutz-Einstellungen": heading "Optionale Erfolgsmessung", body "Wir nutzen Conversion-Tracking, um den Erfolg unserer Marketingmaßnahmen und Anzeigen zu messen. Dabei können pseudonyme Klick- und Interaktionsdaten sowie im Browser sicher gehashte Kontaktdaten verarbeitet werden.", link "Mehr erfahren", buttons "Nur notwendige" and "Zustimmen" — neither was clicked, so the banner stays visible on every page
- Footer newsletter form: one required field "Deine Email Adresse" + "Jetzt anmelden" (not filled)
- Blog filter form: checkboxes "Branchenlösungen", "Tools & Integrationen", "KI & Automation" (not clicked)
- KI Beratung contact form: tabs "Kontaktformular" / "Gespräch buchen", fields "Name*", "Email*", "Unternehmensname*", "Was sollten wir noch wissen?", button "Einreichen", contact "hello@clearledgerone.example", "0151 59139433", "Jens Bohse", "Geschäftsführer & KI-Experte" (not filled)
- /demo-buchen shows no form fields — only the loading booking widget
- Header "Ressourcen" dropdown: not opened
- No video, no play button, no video autoplay
- No hover effect was tested

### §8A — Animation table, one row per individual movement

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pergantian slide carousel Use Cases | Klik "Previous slide" / "Next slide" | Slide use-case berganti (slide 1: "Die richtigen Kunden identifizieren") | tidak tercatat | V |
| 2 | Pembaruan penghitung carousel Use Cases | Klik "Previous slide" / "Next slide" | Penghitung berubah mengikuti slide aktif ("1 / 11") | tidak tercatat | V |
| 3 | Pergantian testimoni carousel KUNDENSTIMMEN | Klik tab nama ("Laura Seiler", "Trailblazer", "hooman") | Testimoni yang ditampilkan berganti; tab "Laura Seiler" terpilih di awal | 800ms ease — crossfade latar testimoni `.testimonials_bg-img{transition:opacity 0.8s ease}` (inline `<style>` homepage); durasi geser slide Splide tidak tercatat di CSS | V |
| 4 | Pembaruan penghitung carousel testimoni | Klik tab testimoni | Penghitung berubah mengikuti testimoni aktif ("1 of 9") | tidak tercatat | V |
| 5 | Marquee strip logo | Otomatis saat halaman tampil (strip logo mengulang/menduplikasi item) | Logo bergerak mengulang; 11 item tercantum dua kali di KI Beratung | tidak tercatat | V |
| 6 | Scroll reveal konten | Scroll halaman | Konten muncul saat masuk viewport | tidak tercatat | V |
| 7 | Spinner loading widget booking /demo-buchen | Membuka /demo-buchen | Busur spinner hitam kecil berputar di widget booking putih | tidak tercatat | V |
| 8 | Kecepatan dan autoplay marquee strip logo | Otomatis | Kecepatan marquee dan apakah marquee autoplay | tidak tercatat | B |
| 9 | Autoplay carousel (Use Cases dan testimoni) | Otomatis | Apakah carousel berganti slide sendiri tanpa klik | tidak tercatat | B |
| 10 | Efek hover pada kartu, tombol, dan tautan | Hover kursor | Perubahan visual saat hover | tidak tercatat | B |
| 11 | Buka/tutup dropdown "Ressourcen" di header | Klik "Ressourcen" | Dropdown terbuka dan menampilkan isinya | tidak tercatat | B |
| 12 | State akhir widget booking /demo-buchen setelah loading selesai | Selesai loading widget | Kalender booking tampil dan dapat dipakai | tidak tercatat | B |
| 13 | Buka/tutup jawaban FAQ | Klik pertanyaan FAQ | Jawaban pertanyaan tampil/bersembunyi | tidak tercatat | B |
| 14 | Pergantian tab proses di /services/individuelles-projekt | Klik tab "1. Use-Case-Kickoff" sampai "5. Monitoring" | Konten proses berganti mengikuti tab aktif | 400ms ease — `.w-tab-content{transition:height 0.4s ease}` (inline `<style>` homepage) | B |
| 15 | Filter Blog mengubah daftar artikel | Klik checkbox "Branchenlösungen", "Tools & Integrationen", "KI & Automation" | Daftar artikel tersaring mengikuti filter | tidak tercatat | B |
| 16 | Penutupan cookie banner "Datenschutz-Einstellungen" | Klik "Nur notwendige" atau "Zustimmen" | Banner hilang dari halaman | tidak tercatat | B |
| 17 | Umpan balik pengiriman form newsletter footer | Klik "Jetzt anmelden" | Pesan konfirmasi atau error tampil | tidak tercatat | B |
| 18 | Pergantian tab form kontak KI Beratung | Klik tab "Kontaktformular" / "Gespräch buchen" | Form atau widget booking tampil mengikuti tab aktif | 400ms ease — `.w-tab-content{transition:height 0.4s ease}` (inline `<style>` homepage) | B |
| 19 | Preloader/loader situs | Load halaman | Layar loading tampil sebelum konten | tidak tercatat | X |
| 20 | Pemutaran video (autoplay atau tombol play) | Load halaman / klik tombol play | Video diputar di halaman mana pun | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 13 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgerone.example — dicek terminal 27 Nov 2026, homepage 197.494 byte, CSS 3 file, total 359.292 karakter (`bakedwith-website.webflow.shared.b9f9ac991.min.css` 339.681 + `swiper-bundle.min.css` 14.609 + `splide.min.css` 5.002) + 23 tag `<style>` inline di homepage total 23.524 karakter.
- Font: Overused Grotesk (`Overusedgrotesk` / `Overusedgrotesk Roman`; `OverusedGrotesk-Roman.woff2`, `OverusedGrotesk-Medium.woff2`, `OverusedGrotesk-SemiBold.woff2` di CDN Webflow); H1 memakai class `.heading-style-h1` — `font-size: var(--_responsive---font-size--h1)` = 4.5rem desktop, 3.25rem / 3rem pada breakpoint kecil; catatan: teks H1 hero ("Weniger manuell, mehr KI-Power.") tidak ada di homepage yang terdownload (satu-satunya tag `<h1>` di file itu adalah H1 newsletter), jadi class H1 hero tidak tercatat di HTML mentah.
- Warna token (hex tersering di CSS): `#ff6f43` (oranye, 10x), `#0a0d12` + varian alpha (`#0a0d120d`, `#0a0d122e`), `#d1d8e2`, `#dde2eb`, `#f2f4f8`, `#ffffff1a`, `#0bf`.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: tombol `.button` (hover menggeser `.button_hover-wrapper` dengan `transform: translate(200%)`); menu nav `.navbar_menu.is-page-height-tablet` — `transition: height .5s`; tidak ada inline `style="transition..."` di HTML mentah.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Crossfade latar testimoni (`.testimonials_bg-img`) | 800ms | ease | inline `<style>` homepage (`transition: opacity 0.8s ease`) |
| Konten tab Webflow (`.w-tab-content`) | 400ms | ease | inline `<style>` homepage (`transition: height 0.4s ease`) |
| Entrance wrapper logo testimoni (`.logos_testimonial-wrapper`) | 400ms | ease | inline `<style>` homepage (`transition: opacity 0.4s ease, transform 0.4s ease`, dari `opacity: 0; transform: translateY(-12%)`) |
| Panah link nav (`.nav-bottom-link .icon-arrow`) | 300ms | ease | inline `<style>` homepage (`transition: transform 0.3s ease`) |
| Transisi umum (`transition: all .2s` / `.25s` / `.3s`) | 200ms / 250ms / 300ms | ease (default) | file CSS utama |
| Transisi opacity / transform | 200ms–500ms | ease / ease-in-out / linear / cubic-bezier(.23,1,.32,1) / cubic-bezier(.215,.61,.355,1) | file CSS utama + Splide (`transition: transform .2s linear`) |
| Transisi height (menu nav) | 500ms | tidak tercatat | file CSS utama (`.navbar_menu.is-page-height-tablet`) |
| Spinner library (keyframes `spin` / `splide-loading` / `swiper-preloader-spin`) | 800ms / 1000ms / 1000ms linear infinite | linear | file CSS (bukan spinner widget booking /demo-buchen, jadi §8A baris 7 tetap "tidak tercatat") |
| Progress bar testimoni (`.testimonials_progress-bar.animating`) | tidak tercatat (hanya `transition: width linear`, tanpa durasi di CSS) | linear | inline `<style>` homepage |
| Easing tersering | — | ease (10x), ease-in-out (4x), ease-out (2x) | file CSS utama |
- Layout & mobile: breakpoint `@media screen and (max-width: 991px / 767px / 479px)` dan `@media screen and (min-width: 1280px / 1440px)`; H1 4.5rem desktop / 3.25rem / 3rem (lihat di atas); radius tersering .5rem (49x) lalu .25rem (31x), 50% (28x), 1.5rem (15x); ukuran teks tersering .875rem, .75rem, 1rem, 1.125rem, 14px.
- Yang BELUM TERAMATI: durasi/kecepatan marquee strip logo (tidak ada keyframes/animation marquee di CSS maupun `<style>` inline — kemungkinan diatur via JS); durasi geser slide carousel Use Cases dan testimoni (Splide/Swiper mengatur durasi via JS, bukan CSS); autoplay carousel; durasi scroll-reveal umum; durasi spinner widget booking /demo-buchen; durasi buka/tutup FAQ, dropdown "Ressourcen", dan penutupan cookie banner; durasi hover umum — nilai transisi generik di atas tidak dapat dipetakan ke gerakan-gerakan itu, jadi kolom Durasi/Easing §8A untuk baris-baris tersebut tetap "tidak tercatat"; tidak ada variabel `--default-transition-duration` di CSS situs ini.

## 9. Flows

- Book an intro call: click "Erstgespräch buchen" (header/hero/CTA) → /demo-buchen → booking widget (loading, spinner) → calendar (final state unconfirmed)
- Newsletter: enter "Deine Email Adresse" → click "Jetzt anmelden" (feedback unobserved)
- KI Beratung contact: tab "Kontaktformular" → fill "Name*", "Email*", "Unternehmensname*", "Was sollten wir noch wissen?" → click "Einreichen" (not filled during observation)
- Blog: tick a category filter → article list filters (behaviour untested)

## 10. Responsive

- Observation was desktop only. Mobile/tablet layout is not recorded — unverified, do not guess.
- The build uses a basic responsive layout (single column on narrow screens) as an estimate, not from observation.

## 11. What does NOT exist

- No site loader/preloader (pages load straight to finished content)
- No video element, play button, autoplay, or video duration on any page
- No separate Product/Platform page
- No price other than €; no "EUR" code and no other currency
- No other price tier/plan besides the "ab 5.000 €" project and the "€4.000/Monat" subscription
- No popup/modal other than the "Datenschutz-Einstellungen" cookie banner
- No form fields on /demo-buchen (only the loading booking widget)
- No fixed price for KI Beratung

## 12. Unverified

- All durations (loader, carousel/marquee/scroll-reveal timing, booking widget load time) — not recorded
- Mobile layout — desktop only
- Anything behind sign-in — no sign-in link was visible
- Services / Use Cases / Ressourcen dropdown menus — not opened
- Individual blog articles and case-study detail pages — not opened
- Unopened footer links: Events & Webinare, 200 AI Tools für euer Marketing, Glossar, Karriere, Medien / Presse, Datenschutz, Impressum
- Language switcher — non-German versions not opened
- Lower part of the Pricing page — not fully scrolled
- Full text of many paragraphs, quotes, and FAQ answers cut off in the page view
- Exact KI Beratung price — FAQ answer cut off
- Final state of the /demo-buchen booking widget after loading finished — unconfirmed
- Bottom footer rows and the giant wordmark, partly covered by the unclosed cookie banner
- Hover states
- Whether any carousel autoplays
- Hex colours and fonts: visual estimates, not stylesheet values

## Build requirements

- Build: index.html + preise.html + ueber-uns.html + blog.html + case-studies.html + demo-buchen.html + individuelles-projekt.html + ki-automation-abo.html + ki-beratung.html + not-observed.html + style.css + script.js (external — NO inline script in HTML)
- ALL build text in German, as on the site
- Consistent header/footer/cookie banner on all pages
- Working use-case carousel (1/11) and testimonial carousel (1 of 9)
- The /demo-buchen booking widget is built as a loading widget (spinner) with an honest note on the page
- NO preview images. NO `<video>` tag anywhere. NO "USD" string anywhere in the build.

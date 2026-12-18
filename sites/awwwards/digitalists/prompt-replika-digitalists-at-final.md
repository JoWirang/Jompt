# Tidewater Goods — Web Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold, playful agency sites exactly: pale off-white pages, very bold rounded display headings, a vivid yellow-green accent, black pill buttons and scroll-triggered reveals.

## Goal
Rebuild the fictional Tidewater Goods site (https://tidewatergoods.example), a CMS agency for web design, e-commerce and online marketing (German copy), 1:1. One `index.html` with two views: the home page and the "Branding & Design" page (tab title "Branding & Design - Tidewater Goods"). Copy stays German, verbatim.

## Rules
- Copy text verbatim; capitals stay capitals. Do not fix the original oddities: "kein Kompromiss.Jedes" (no space), "WEBSITES & E-COMMERCE" next to the singular "WEBSITE & E-COMMERCE", "NOCH 4 FREIE PROJEKTPLÄTZE FÜR 2025" with a 2026 copyright, "seit 2017" next to "10+ JAHRE ERFAHRUNG".
- Numbers exactly: counter settles at "223+ Projekte" (a "250+" extraction is an unresolved contradiction, not used); hero shows the mid-count "44+ Projekte"; "01 / 03 / 2026"; "MEHR ALS 600 ABONNENT:INNEN"; "© 2026 Tidewater Goods GMBH"; both phone forms "+43 000 000 00 00" and "+43000000000"; "Hafenstraße 12", "7000 Valmarin".
- Add nothing: no invented FAQ answers, no case descriptions beyond titles, no contact popup (page data only, never seen open). Destinations of "Lösungen", "Cases", the search icon, other "MEHR ZU …" buttons, the colour swatches, "TL;TR" and the footer quicklinks are unobserved: leave them inert.
- Colours and fonts are words only: pale off-white background, near-black text, vivid yellow-green accent (banner, wipe), black pill buttons with light text, dark olive service cards, blue logo, seven swatch dots (orange, yellow, green, light blue, blue, pink, red). Display type: very bold rounded; body: plain sans; small labels: mono-like; handwriting script for "SPREAD LOVE ♥" (not built). Use invented hex values and generic font stacks.
- Hero uses the first load version (pale scene, 3D figure in the centre, "Agentur" / "für digitale" / "Momente"). The yellow-green subway version is documented only and not built.
- 3D scenes and case images are labelled CSS placeholders. No `<video>`, no external resources.
- Desktop only observed.

---

# Replica Specification

## §1 Cookie dialog
Shown on load, closed with "×" (buttons other than × are inert). Title "Einwilligungspräferenzen". Text "Wir benötigen Ihre Zustimmung, bevor Sie diese Website weiter besuchen können." Links "Cookie-Richtlinie", "Datenschutzerklärung", "Impressum". Buttons "Einstellungen verwalten", "Ablehnen", "Alle akzeptieren", "Ich akzeptiere", "Auswahl speichern".

## §2 Top bar (fixed)
Blue logo "Tidewater Goods"; seven colour swatches; "Lösungen", "Leistungen", "Cases"; button "• JETZT ANFRAGEN •"; search icon; button "TL;TR".

## §3 Hero
Placeholder 3D scene on a pale background. Headline words fade/blur in: "Agentur" / "für digitale" / "Momente". "STRONG.DIGITAL.MOMENTS." — "CMS Agentur für Webdesign, E-Commerce & Online Marketing" — "Wir entwickeln Websites, die sich gut anfühlen – und besser verkaufen." Tilted yellow banner "Von nebenan, für nebenan." that parallaxes over the scene on scroll. Buttons "KOSTENLOSES ERSTGESPRÄCH", "LEISTUNGEN ENTDECKEN". Counter "44+ Projekte", "seit 2017".

## §4 Intro
"01 / 03 / 2026 — HEY! WIR SIND Tidewater Goods" / "DIE AGENTUR VON NEBENAN" / "Wir bauen Websites, Shops & Marken – persönlich, direkt und mit Anspruch." / "Websites, Shops und Marken mit Anspruch – direkt aus Valmarin, Nordburg & Nordmark." / "Wir realisieren digitale Projekte mit Erfahrung und einem hohen Anspruch an jedes Detail zu fairen Preisen. Ihr bekommt klare Strukturen, schnelle Websites und Partner auf Augenhöhe. Wir mögen kurze Wege, klare Worte und Ergebnisse, die man messen kann." Buttons "ÜBER UNS", "MEHR ZU UNS". "UNSERE KUNDEN" / "DIE AGENTUR IM ÜBERBLICK" / "+43 000 000 00 00" / "hello@tidewatergoods.example".

## §5 Leistungen
"LEISTUNGEN" / "WAS WIR FÜR EUCH MACHEN". Eight rows with "MEHR ZU …" buttons: "Branding & Design" (MEHR ZU BRANDING & DESIGN), "Websites & E-Commerce" (MEHR ZU WEBSITES & E-COMMERCE), "Online Marketing" (MEHR ZU ONLINE MARKETING), "Plattformen & Entwicklung" (MEHR ZU PLATTFORMEN & ENTWICKLUNG), "KI & Automatisierung" (MEHR ZU KI & AUTOMATISIERUNG), "Strategie & Betreuung" (MEHR ZU STRATEGIE & BETREUUNG), "Tracking & Analyse" (MEHR ZU TRACKING & ANALYSE), "Print & Cross-Media" (MEHR ZU PRINT & CROSS-MEDIA). Hovering a row shows an arrow "→" before the title. Counter counts up to "223+ Projekte" on entering the viewport and restarts on re-entry. "UNSERE KUNDEN". Clicking "MEHR ZU BRANDING & DESIGN" plays a bright yellow full-screen wipe with grey scribble, then opens the Branding & Design view.

## §6 Cases
"CASES" / "ARBEIT, DIE FÜR SICH SPRICHT". Eight cards (four titles twice, in this order): "Website Relaunch für nordlicht-dialog", "Online Erbrechner für Kinderhilfe Nord", "AK Nordmark Fair Fashion Blog", "Marken Webseite für Starovka", then the same four again. Buttons "ALLE CASES ANSEHEN", "MEHR PROJEKTE LADEN", "MEHR PROJEKTE".

## §7 WARUM Tidewater Goods?
"WARUM Tidewater Goods?" / "10+ JAHRE ERFAHRUNG" / "über 10 Jahren Erfahrung" / "KURZE WEGE, KLARE WORTE" / "WIR MÖGEN KURZE WEGE, KLARE WORTE UND ERGEBNISSE, DIE MAN MESSEN KANN." / "WIR HABEN GROSSES VOR" / "UNSERE LEISTUNGEN IM ÜBERBLICK" / "Wir sind für Euch erreichbar, reagieren schnell und arbeiten mit klaren Zeitplänen." / "MEHR ÜBER UNS" / "Tidewater Goods IM ÜBERBLICK" / "UNSERE LEISTUNGEN IM ÜBERBLICK".

## §8 TRACKING & ANALYSE
"TRACKING & ANALYSE" / "Wir machen Online Marketing messbar." / "Von der technischen Einrichtung bis zum Dashboard, das Ihr versteht: Wir bauen Tracking-Setups, die verlässliche Daten liefern – ohne Schnickschnack." / "MEHR ZU TRACKING & ANALYSE" / "TRACKING & ANALYSE".

## §9 Insights
"INSIGHTS" / "NEUES AUS DER AGENTUR". Article 1: "Warum die schönste Website nichts bringt, wenn niemand sie findet" / "Wie man eine Website baut, die verkauft". Article 2: "KI im Unternehmen: sinnvoll einsetzen statt nur darüber reden" / "Wie man KI im Unternehmen wirklich sinnvoll nutzt". Article 3: "Website Relaunch 2025: Warum viele Projekte scheitern – und wie man es richtig macht". Button "MEHR INSIGHTS".

## §10 Contact
"DU HAST EIN PROJEKT FÜR UNS?" / "LASST UNS GEMEINSAM ETWAS AUFBAUEN." / "IHR HABT GENUG VON 0815? DANN SEID IHR BEI UNS RICHTIG." Static form headed "SCHREIB UNS EINE NACHRICHT": fields "Name*", "Firma", "E-Mail Adresse*", "Nachricht*"; checkbox "Hiermit bestätige ich die Datenschutzerklärung gelesen zu haben. Ich willige der Verarbeitung meiner Daten zum Zwecke der Kontaktaufnahme ein."; button "• ABSCHICKEN •". Then "NOCH 4 FREIE PROJEKTPLÄTZE FÜR 2025" and "JETZT PROJEKTPLATZ SICHERN".

## §11 Footer / newsletter
"DU MÖCHTEST UNSERE JÄHRLICHE X-MAS KAMPAGNE ERHALTEN?" Static form: field "E-Mail Adresse", checkbox "Hiermit bestätige ich die Datenschutzerklärung gelesen zu haben.", button "• ANMELDEN •". "Vielen Dank für die Anmeldung! Thank you! Grazie! Merci! Hvala!" / "MEHR ALS 600 ABONNENT:INNEN" / "QUICKLINKS: Über uns / Kontakt / FAQ / Blog / AGB / Datenschutz / Impressum" / "© 2026 Tidewater Goods GMBH" / "THE SCROLL GOES ON" / "NOT.DONE.YET" / "Tidewater Goods" / "Hafenstraße 12" / "7000 Valmarin" / "hello@tidewatergoods.example" / "+43000000000" / image label "One last christmas glow".

## §12 Branding & Design view
Breadcrumb "/ Leistungen / Branding & Design". Hero "BRAND" / "Branding & Design" / "Mehr als schöne Pixel". "INHALTE: Start / Leistungen / Warum Tidewater Goods? / Kontakt / FAQs". Button "TERMIN VEREINBAREN"; "Wir beraten euch gerne bei der Umsetzung euer Ideen. TERMIN VEREINBAREN". "Strategisches Design, das wirkt" — "Design ist keine Dekoration. Design ist Strategie, Psychologie und Handwerk in Einklang. Es ist die Art, wie ihr euch zeigt, wie eure Marke funktioniert, wie eure Nutzer euch erleben. Gutes Design schafft Vertrauen, Differenzierung und emotionale Bindung – auf der Website, in der App, im Logo, in jedem Touchpoint." — "Bei Tidewater Goods ist Design mehr als Ästhetik. Wir arbeiten präzise, denken strategisch und entwickeln individuelle Lösungen – kein Template, kein Kompromiss.Jedes Projekt ist einzigartig." Four sub-services: "Branding & Corporate Identity" (MEHR ZU BRANDING & CI), "UI / UX Design" (MEHR ZU UI/UX DESIGN), "Logodesign" (MEHR ZU LOGODESIGN), "Illustration" (MEHR ZU ILLUSTRATION). "Design als strategisches Werkzeug" — "Gutes Design steigert Conversions, reduziert Reibung, schafft Kundenloyalität und differenziert Ihr…" [truncated]. "Warum Tidewater Goods?": "GANZHEITLICHES DENKEN", "PRÄZISION IM DETAIL", "PARTNERSCHAFTLICHE ZUSAMMENARBEIT", "DESIGN TRIFFT ENTWICKLUNG". "Design-Projekt jetzt starten" — "Ob komplettes Rebranding, Website-Redesign, neues Logo oder UI/UX für eine App – wir sind euer Partn…" [truncated] — button "• JETZT LOSLEGEN •". "FAQs" / "Häufige Fragen zu Branding & Design." Questions only: "Bietet ihr Design auch ohne Website-Entwicklung an?", "Was ist im Branding-Paket enthalten?", "Wie viele Revisionen sind im Design-Prozess inbegriffen?", "Liefert ihr auch Quelldateien, die wir selbst weiter nutzen können?" Cases: "CS 1969 / Screendesign, Brand-Page, Programmierung / FIZZO AT / Fizzo"; "CS 1966 / Technische Umsetzung Online Shop / Zum Grauen Hirsch"; "CS 1920 / OOH, DOOH, Social Media Postings, Werbemittel, HTML5 Banner / Brewmont / BREWMONT Icecafé Kampagne". "KONTAKT", address, "© 2026 Tidewater Goods GMBH", "THE SCROLL GOES ON", "NOT.DONE.YET".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Headline words fade/blur in | Load | Verified | not recorded |
| 2 | Project counter counts up to 223+, restarts on re-entry | Scroll into view | Verified | not recorded (about 10 s visually) |
| 3 | Headings and cards fade/slide in | Scroll | Verified | not recorded |
| 4 | Arrow "→" appears before service title, row padding grows | Hover on service row | Verified | 600 ms cubic-bezier(.175,.885,.32,1.275) |
| 5 | Yellow full-screen wipe with grey scribble, then new hero | Click "MEHR ZU BRANDING & DESIGN" | Verified | not recorded |
| 6 | Tilted yellow banner parallaxes over the hero scene | Scroll | Verified | not recorded |
| 7 | Swatch picker, "TL;TR", case-card hover, contact popup | — | Not observed | — |

## Responsive
Desktop only observed. Under 800px stack all grids.

## What Does Not Exist
Loader, login, contact popup, FAQ answers, the load-2 hero, real 3D scenes and photos.

## Build
One `index.html`, inline CSS and JS, view switch with the wipe, IntersectionObserver for reveals and the counter, scroll handler for banner parallax, `prefers-reduced-motion` disables reveals, wipe and parallax.

## Verify
- German copy and the preserved oddities match.
- Counter reaches 223+ and restarts; row hover shows "→"; wipe plays then Branding & Design opens.
- No `<video>`, no external requests.

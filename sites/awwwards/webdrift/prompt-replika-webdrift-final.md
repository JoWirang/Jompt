# Kern & Measure Nine — AI-First Digital Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, starfield-themed agency sites exactly as observed, keeping the German page copy verbatim.

## Goal
Build a 1:1 replica of the Kern & Measure Nine homepage, a fictional AI-first digital agency based in Elbstadt, Germany that builds websites, business systems, AI agents and automations. The site is in German; keep all page copy in German exactly as listed. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Do not write three-letter currency codes.

## Rules
- Colours (visual estimates): near-black `#0A0A12` background with a subtle starfield and grain, white `#FFFFFF` text, blue `#3B82F6` accents and nebula/glass imagery, grey `#8A8A99` secondary text.
- Type: large sans-serif headlines; the second headline line is outlined (hollow). Generic font stacks only.
- Sticky pill-button nav, centred hero, numbered sections ("01 / DAS ERGEBNIS"), card grids, tabbed panels, a testimonial carousel and a giant footer wordmark.
- A small privacy notice bottom-left ("Keine Cookies von Dritten.", "VERSTANDEN" / "DETAILS") and a chat bubble bottom-right ("CHAT MIT MIR") exist on the source.
- Images become labelled gradient panels. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Kern & Measure Nine, kernmeasurenine.example. German-language multi-page site (Leistungen, Preise, Über uns, Blog, Kontakt).

## §2 Header
Logo "Kern & Measure Nine"; "Leistungen", "Produkte", "Arbeiten", "Über uns", "Blog", "FAQ", "Kontakt"; dark-mode toggle; "ENGLISH"; button "Projekt starten". Dropdown transition 550ms cubic-bezier(.22,.8,.24,1).

## §3 Hero
Eyebrow "WEBSITES & SYSTEME AUF KI-BASIS". Heading "Ihr Geschäft." / "Wir kümmern uns." (second line outlined). Buttons "Projekt besprechen", "Portfolio ansehen". Labels "STUDIO — Elbstadt, Deutschland", "ZUSAMMENARBEIT — Lokal & weltweit", "AUFBAU", "BETRIEB".

## §4 Tools Strip
Moving logo strip with "Logos pausieren": Modelwerk, Promptline, Codeweave, Scriptor, Geminor, Nextframe, Pressbase, Edgeport, Shieldnet, Cloudyard, Searchwell Cloud, Basecamp DB, Flowknot, Paystream, Codehub, Shipbox, Framekit, Hostlane.

## §5 Numbered Sections
- "01 / DAS ERGEBNIS" — "Was sich für Ihr Unternehmen ändert." Cards: "Jede Anfrage landet im CRM.", "Angebotsanfragen schneller beantworten.", "Für Ihre Leistungen gefunden werden.", "Vom Websitebesuch zur Anfrage."
- "02 / DER ANSATZ" — "Ihre Website ist nur die sichtbare Ebene." Tabs "01 / GEWINNEN", "02 / BETREIBEN", "03 / BESCHLEUNIGEN" with a CRM flow illustration.
- "03 / DER KERN-STACK" — "Was wir bauen. Was es für Sie verändert." Services: "Digitale Plattformen", "Geschäftssysteme", "KI-Agenten", "Automatisierung", "Wachstum & Sichtbarkeit", "Marke & Gestaltung".
- "04 / TECHNOLOGIE" — "Moderne Werkzeuge. Passend zur Aufgabe." Groups "WEB & PRODUKT", "KI & AGENTEN", "AUTOMATISIERUNG & CLOUD", "DESIGN & WACHSTUM".
- "05 / WIE ES FUNKTIONIERT" — "Sechs Schritte. Ein klarer Weg." Steps "Erstkontakt", "Projektvorschlag", "Vertrag", "Entwicklung", "Launch", "Laufender Support".
- "06 / WARUM Kern & Measure Nine" — "Warum Kern & Measure Nine?"
- "07 / DIE ZUSAMMENARBEIT" — "Ein Projekt oder ein langfristiger Digitalpartner." Phases "Verstehen", "Entwickeln", "Betreiben", "Verbessern"; models "Monatliche Betreuung / Partnerschaft", "Fokussierte Projekte".
- "08 / WAS WIR BAUEN" — "Gebaut, damit Ihr Unternehmen weiter wächst." Auto-switching tabs "01 Websites" … "06 Social & Brand"; example "Antelope Crossover", "Küstenstadt, Ägypten".

## §6 Testimonials, Blog, Contact
"KUNDENSTIMMEN" — "Was gute Zusammenarbeit verändert." (auto-rotating, with "Animation pausieren"). "RATGEBER" — "Weiterlesen im Blog" (four articles). "11 / DAS GESPRÄCH BEGINNT HIER" — "Was soll in Ihrem Unternehmen besser funktionieren?" Form fields "NAME", "E-MAIL", "TELEFON", "LEISTUNG", "NACHRICHT", button "Anfrage senden"; "E-MAIL hello@kernmeasurenine.example", "STANDORT Elbstadt, Deutschland".

## §7 Footer
"OFFEN FÜR NEUE PROJEKTE", "Bereit, Ihr System zu bauen?", "Projekt besprechen", hello@kernmeasurenine.example, socials (Chatline, Linkline, Codehub, Chirp, Photogram, Facespace, Clipster); columns "LEISTUNGEN", "BRANCHEN", "SCHNELLLINKS", "STUDIO"; "Hey KI, lerne uns kennen", "KI-ZUSAMMENFASSUNG ANFORDERN"; giant wordmark "Kern & Measure Nine"; "©2026 Kern & Measure Nine. Alle Rechte vorbehalten.", "Impressum", "Datenschutz", "AGB", "Cookies", "Nach oben".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Starfield with shooting stars | load | 12s ease-in-out twinkle | Verified |
| 2 | Tools logo strip | auto, pause button | linear loop | Verified |
| 3 | Testimonial auto-rotation | auto, pause buttons | not recorded | Verified |
| 4 | Section 08 tabs auto-switch | auto | not recorded | Verified |
| 5 | Nav dropdowns | click | 550ms cubic-bezier(.22,.8,.24,1) | From CSS |
| 6 | Loader fade-out | load | 300ms cubic-bezier(.4,0,1,1) | Not observed — do not build |

## Responsive
Only desktop observed. Collapse grids to one column under 900px and hide the nav links behind the button.

## What Does Not Exist
No prices on the homepage, no video, no popups or modals beyond the small privacy notice and chat bubble.

## Build
Single `index.html` in the order above. Form submits front-end only. Links to "#".

## Verify
Compare section by section; list differences as No. | Section | Source | Replica | Fix | Priority.

# Spesifikasi Replika — ClearLedger One

- URL: https://clearledgerone.example
- JENIS SITUS: Company profile / landing page agensi (banyak halaman) — agensi AI dan automation untuk tim marketing dan sales B2B
- Tanggal observasi: 26 Nov 2026, 05:35–05:41 UTC (desktop, observasi live langsung oleh Agot)
- Bahasa situs: Jerman (build dalam Bahasa Jerman; prompt final tetap Bahasa Inggris)
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch13-2026-11-26.md`, bagian ClearLedger One
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: ClearLedger One
- URL: https://clearledgerone.example
- Jenis situs: Company profile / landing page agensi AI dan automation B2B, banyak halaman
- Tanggal observasi: 26 Nov 2026, 05:35–05:41 UTC
- Bahasa: Jerman. Tidak ada halaman Product/Platform terpisah — padanannya adalah tiga halaman Services, Pricing, About, Blog, Case Studies, dan halaman booking /demo-buchen.

## 2. PETA SITUS

Banyak halaman. Halaman utama adalah homepage; halaman lain yang teramati dan dibangun:

| Halaman | URL asli | File replika |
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
| Placeholder halaman yang tidak dibuka | — | not-observed.html |

Halaman/link yang TIDAK dibuka (menu dropdown Services / Use Cases / Ressourcen, artikel blog individual, halaman detail case-study, link footer Events & Webinare, 200 AI Tools für euer Marketing, Glossar, Karriere, Medien / Presse, Datenschutz, Impressum, switcher bahasa versi non-Jerman) → mengarah ke not-observed.html dan dicatat "tidak terverifikasi", isinya tidak diinventarisasi.

Tidak ada halaman di balik sign-in — tidak ada link sign-in yang terlihat di header/footer.

## 3. PALET WARNA

Perkiraan visual (bukan nilai dari stylesheet):

- Latar utama: putih (#FFFFFF, perkiraan)
- Teks utama: hitam / abu sangat gelap (#111111, perkiraan)
- Teks sekunder: abu gelap (#555555, perkiraan)
- Aksen utama: oranye (#FF5C1A, perkiraan) — tombol "Erstgespräch buchen", mark logo, gradien CTA akhir
- Gradien oranye: latar CTA akhir dan aksen hero (oranye ke oranye gelap, perkiraan)
- Footer: hitam (#0A0A0A, perkiraan) dengan teks putih/abu muda
- Chip/badge slot: "Vergeben" abu, "Verfügbar" hijau/oranye muda (perkiraan visual; status ditulis verbatim)
- Widget booking: putih dengan busur spinner hitam kecil
- Cookie banner: dialog putih di atas konten

## 4. TIPOGRAFI

- Font display / heading: sans-serif grotesque, bold, ukuran besar untuk H1, rata kiri (perkiraan visual)
- Font isi: sans-serif, regular, ukuran isi normal (perkiraan visual)
- Eyebrow/label section: huruf kapital semua, kecil, tracking lebar, mis. "UNS VERTRAUEN UNTERNEHMEN WIE", "PROBLEM", "LÖSUNG", "USE CASES", "WARUM ClearLedger One", "KUNDENSTIMMEN", "PROZESS", "FAQ"
- Berat font tidak diukur pasti; jangan dibuat extra-bold — pakai bold untuk heading dan medium/regular untuk isi
- Bahasa teks: Jerman di seluruh build

## 5. LAYOUT UMUM

- Container tengah dengan padding sisi; section berjarak jelas satu sama lain
- Header satu baris: logo kiri, nav tengah, tombol CTA + switcher bahasa kanan
- Footer hitam dengan beberapa kolom + blok newsletter + wordmark "ClearLedger One" raksasa di bagian paling bawah
- Radius sudut: kecil–sedang pada kartu dan tombol (perkiraan visual)
- Garis pemisah tipis antar-section bila ada di aslinya (perkiraan visual)

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)

1. Header (logo "ClearLedger One" + mark oranye; nav "Services", "Use Cases", "Ressourcen" (dropdown, tidak dibuka), "Preise", "Case Studies", "Über Uns"; tombol oranye "Erstgespräch buchen"; switcher bahasa bendera Jerman)
2. Hero — H1 "Weniger manuell, mehr KI-Power." + subtext + tombol "Erstgespräch buchen" dan "Use Cases ansehen" + visual gambar laptop/dashboard (BUKAN video)
3. "UNS VERTRAUEN UNTERNEHMEN WIE" — strip logo
4. "PROBLEM" — "Jedes B2B-Team kennt das gleiche Problem." + 4 kartu
5. "LÖSUNG" — "Was ClearLedger One für dich erledigt"
6. "USE CASES" — "Von der Idee zum Umsatz." + carousel "1 / 11"
7. "WARUM ClearLedger One" — "Warum Teams ClearLedger One wählen" + 4 poin + statistik
8. "KUNDENSTIMMEN" — "Was unsere Kunden über die Zusammenarbeit sagen" + carousel "1 of 9"
9. Section tool — "Wir haben ein Tool, das zu deinem Workflow passt." + kartu tool
10. "PROZESS" — "Vom ersten Gespräch zum laufenden System" + 5 langkah
11. Section pricing — "Was dich die Zusammenarbeit mit uns kostet" + 2 kartu harga
12. "FAQ" — "Eure Fragen, unsere Antworten"
13. CTA akhir (gradien oranye) — "Weniger manuell, mehr automatisiert?" + slot SLOT 01–06
14. Footer (hitam) + newsletter + wordmark raksasa
15. Cookie banner "Datenschutz-Einstellungen" (di setiap halaman)

### Pricing (/preise — preise.html)

1. Header, 2. Hero H1 "Starte mit einem Projekt. Oder baue dauerhaft KI-Power auf." + subtext, 3. Dua kartu harga (sama seperti homepage), 4. Section bawah — tidak sepenuhnya di-scroll → tidak terverifikasi, 5. Footer + cookie banner

### About (/ueber-uns — ueber-uns.html)

1. Header, 2. H1 "Über uns" + subtext, 3. Teks personal (dimulai "Schon früh habe ich angefangen, mich intensiv mit der Frage zu beschäftigen, wie man Zeit besser nutzen kann."), 4. Footer + cookie banner. Tidak ada harga.

### Blog (/blog — blog.html)

1. Header, 2. H1 "Blog" + subtext, 3. Filter checkbox ("Branchenlösungen", "Tools & Integrationen", "KI & Automation"), 4. Artikel unggulan + "Letzte Artikel", 5. Footer + cookie banner

### Case Studies (/case-studies — case-studies.html)

1. Header, 2. H1 "Erfolgsgeschichten" + subtext + tombol "Gespräch vereinbaren" dan "Über ClearLedger One", 3. 6 kartu case masing-masing "View Case Study", 4. Footer + cookie banner

### Booking (/demo-buchen — demo-buchen.html)

1. Header, 2. H1 "Potentiale entdecken" + "Jens Bohse", "Geschäftsführer & KI-Experte" + teks + bullet + "Bereits umgesetzt bei Unternehmen wie" + slot SLOT 01–05 (semua "Verfügbar"), 3. Widget booking putih yang sedang loading (spinner), 4. Footer + cookie banner

### Individuelles Projekt (/services/individuelles-projekt — individuelles-projekt.html)

1. Header, 2. H1 "Von deinem Use Case zum fertigen KI-Workflow" + "4.8 STERNE · 10+ BEWERTUNGEN", 3. "WAS WIR BAUEN", 4. "UNSER PROZESS" (tab 1–5), 5. "PREISE", 6. "TOOLSTACK", 7. "KUNDENSTIMMEN", 8. "FAQ", 9. CTA "Bereit, deinen Use Case umzusetzen?", 10. Footer + cookie banner

### KI & Automation Abo (/services/ki-automation-abo — ki-automation-abo.html)

1. Header, 2. H1 "Dein KI- & Automation-Team im Abo" + "4.8 STARS 100 REVIEWS" (baris rating Inggris — tulis apa adanya, jangan disamakan dengan versi Jerman halaman lain), 3. Harga "€4.000/Monat", 4. "So läuft euer Abo", 5. "Was im Abo enthalten ist", 6. "Womit wir arbeiten", 7. "Was unsere Kunden über die Zusammenarbeit sagen", 8. "Häufige Fragen", 9. CTA "Bereit, eure Workflows im Abo zu skalieren?", 10. Footer + cookie banner

### KI Beratung (/ki-beratung — ki-beratung.html)

1. Header, 2. H1 "KI Beratung für Unternehmen – Zukunft gestalten mit künstlicher Intelligenz" + "4.8 Sterne bei 10+ Bewertungen", 3. "PROBLEM", 4. "CHANCE", 5. "FÜR UNTERNEHMEN", 6. "WIR HELFEN", 7. "JETZT HANDELN", 8. "PROZESS", 9. "TOOLSTACK", 10. "USE CASES", 11. "ZUSAMMENARBEIT" (form kontak), 12. "KUNDENSTIMMEN", 13. "FAQ", 14. Footer + cookie banner

## 7. PER SECTION

### 7.1 Homepage — Hero

- Judul halaman: "KI & Automation Agentur für B2B Marketing & Sales Teams - ClearLedger One"
- H1: "Weniger manuell, mehr KI-Power."
- Subtext: "Als euer externes KI-Automationsteam entwickeln, launchen und betreiben wir die Workflows hinter eurer Pipeline – von Lead Generierung bis hin zu Outreach, Follow-up und Reporting."
- Tombol: "Erstgespräch buchen" dan "Use Cases ansehen"
- Visual hero: gambar laptop/dashboard, BUKAN video

### 7.2 Homepage — "UNS VERTRAUEN UNTERNEHMEN WIE"

- Strip logo: "nuwacom", "hooman", "Trailblazer", "MADE BY HUMANS", "LAURA SEILER", "Roboservice", "PRIVATE MARKETS FORUM" (beberapa logo terpotong di tepi)

### 7.3 Homepage — "PROBLEM"

- Heading: "Jedes B2B-Team kennt das gleiche Problem."
- Kartu: "Manuelle Recherche", "Keine klaren Follow-ups", "Datenchaos im CRM", "Überlastung im Team"

### 7.4 Homepage — "LÖSUNG"

- Heading: "Was ClearLedger One für dich erledigt"
- Teks: "Alles, was dein Team heute noch manuell macht, bauen wir in ein System, das selbst läuft."

### 7.5 Homepage — "USE CASES"

- Heading: "Von der Idee zum Umsatz."
- Teks: "Wir helfen B2B-Teams, repetitive Sales- und Marketing-Arbeit in KI-gestützte Systeme zu verwandeln — und so mit weniger Aufwand mehr Pipeline zu generieren."
- Carousel "1 / 11", tombol "Previous slide" / "Next slide"; slide 1: "Die richtigen Kunden identifizieren"

### 7.6 Homepage — "WARUM ClearLedger One"

- Heading: "Warum Teams ClearLedger One wählen"
- Poin: "Keine zusätzlichen Tools nötig", "Workflows mit Übergabe", "Datenschutz & DSGVO", "Praxis statt Theorie"
- Statistik: "40+ Workflows", "120+ Automatisierungen pro Jahr", "10+ Kunden", "4.8 Ø Kundenbewertung"

### 7.7 Homepage — "KUNDENSTIMMEN"

- Heading: "Was unsere Kunden über die Zusammenarbeit sagen"
- Carousel "1 of 9", tab "Laura Seiler" terpilih, "Dominique Simon", "CEO" (kutipan penuh terpotong di tampilan)

### 7.8 Homepage — Section tool

- Heading: "Wir haben ein Tool, das zu deinem Workflow passt."
- Teks: "200+ AI-Tools" / "Finde das richtige AI-Tool für deinen Workflow" / tombol "Alle AI-Tools ansehen"
- Kartu: "nuwacom" ("25 € pro Nutzer"), "REA (Reverse Engineer Anything)", "Suno", "HeyGen", "Magnific (früher Freepik)", "CapCut", "Higgsfield", "Grammarly"

### 7.9 Homepage — "PROZESS"

- Heading: "Vom ersten Gespräch zum laufenden System"
- Langkah: "1. Erstgespräch", "2. Kickoff & Audit", "3. Workflow Design", "4. Aufbau & Automatisierung", "5. Launch & Übergabe"

### 7.10 Homepage — Section pricing

- Heading: "Was dich die Zusammenarbeit mit uns kostet"
- Teks: "Wir setzen auf transparente Preise – damit du genau weißt, was dich erwartet."
- Kartu: "Individuelles KI & Automation Projekt" — "ab 5.000 €"; "KI & Automation Abo" — "€4.000/Monat"

### 7.11 Homepage — "FAQ"

- Heading: "Eure Fragen, unsere Antworten"
- Pertanyaan termasuk: "Was macht ClearLedger One eigentlich?", "Ist ClearLedger One eine Agentur, ein Freelancer oder ein Software Tool?", "Was kostet die Zusammenarbeit mit ClearLedger One?" — jawaban yang tercatat: "Für einmalige Workflow-Projekte bieten wir individuelle Preise ab 5.000 € netto an. Für laufende Unterstützung arbeiten wir mit monatlichen Subscription-Paketen."

### 7.12 Homepage — CTA akhir (gradien oranye)

- Heading: "Weniger manuell, mehr automatisiert?"
- Teks: "Lass uns in einem Erstgespräch herausfinden, wo eure größten Bedürfnisse liegen und welches Optimierungspotenzial in euren Prozessen steckt."
- Tombol: "Erstgespräch buchen"
- Slot: "SLOT 01 Vergeben", "SLOT 02 Vergeben", "SLOT 03 Verfügbar", "SLOT 04 Verfügbar", "SLOT 05 Verfügbar", "SLOT 06 Verfügbar"
- Catatan: "Pro Quartal arbeiten wir nur mit maximal sechs Unternehmen zusammen, um die besten Ergebnisse zu erzielen."

### 7.13 Footer (hitam, semua halaman)

- Kolom "Services": "Individuelles KI & Automation Projekt", "KI & Automation Abo", "KI Beratung", "Preise", "Use Cases", "Erfolgsgeschichten"
- Kolom "Ressourcen": "Blog", "Events & Webinare", "KI Newsletter für Marketing & Sales", "200 AI Tools für euer Marketing", "Glossar"
- Kolom "Unternehmen": "Über Uns", "Gespräch vereinbaren", "Karriere", "Medien / Presse", "Datenschutz", "Impressum"
- Kolom "Social": "LinkedIn", "YouTube", "Instagram"
- Blok newsletter: "KI Newsletter für Marketing & Sales", field "Deine Email Adresse", tombol "Jetzt anmelden"
- Alamat: "ClearLedger One GmbH - Bugenhagenstr. 11 - 10551 Berlin"
- Badge: "make Partner"
- Wordmark "ClearLedger One" raksasa di bagian paling bawah, sebagian tertutup cookie banner

### 7.14 Pricing (/preise)

- Judul: "Preise: KI-Projekte & Automation-Abo | ClearLedger One"
- H1: "Starte mit einem Projekt. Oder baue dauerhaft KI-Power auf."
- Subtext: "Ob konkreter Use Case oder laufende Unterstützung: Wir helfen dir, KI und Automationen sauber in eure Prozesse zu bringen."
- Kartu: "Einmaliges Projekt" / "Individuelles KI & Automation Projekt", "ab 5.000 €"; "Abo" / "KI & Automation Abo", "Ab €4.000/Monat"
- Section bawah tidak sepenuhnya di-scroll → tidak terverifikasi

### 7.15 About (/ueber-uns)

- Judul: "Über ClearLedger One – Dein Partner für KI & Automatisierung"
- H1: "Über uns"
- Subtext: "Wir helfen Unternehmen dabei, Prozesse zu automatisieren, Zeitfresser zu eliminieren und wieder Raum für das Wesentliche zu schaffen."
- Teks personal dimulai: "Schon früh habe ich angefangen, mich intensiv mit der Frage zu beschäftigen, wie man Zeit besser nutzen kann."
- Tidak ada harga

### 7.16 Blog (/blog)

- Judul: "Blog - Insights, Ressourcen & Tools zu KI und Automatisierung"
- H1: "Blog"
- Subtext: "Auf unserem Blog findet ihr Insights, Ressourcen & Tools zu KI und Automatisierung."
- Unggulan: "Langdock im Test: Was die KI-Plattform kann, was sie kostet und für wen sie sich lohnt" ("Tools & Integrationen", "September 25, 2026", "23,20 € pro Nutzer/Monat")
- "Letzte Artikel": "Reverse Engineering mit KI…" (November 24, 2026), "nuwacom im Test…" (November 23, 2026, "25 € pro Nutzer"), "Grok Bot Templates…" (November 18, 2026), lalu banyak artikel sampai Maret 2026
- Tidak ada harga ClearLedger One di listing

### 7.17 Case Studies (/case-studies)

- Judul: "Case Studies – Erfolgsgeschichten mit ClearLedger One"
- H1: "Erfolgsgeschichten"
- Subtext: "So setzen führende Unternehmen smarte Automationen und KI ein um ihre Prozesse zu vereinfachen und gleichzeitig mehr Umsatz zu generieren."
- Tombol: "Gespräch vereinbaren", "Über ClearLedger One"
- 6 case, masing-masing "View Case Study": Private Markets Forum ("50.000 LinkedIn-Kontakte und 1.000+ Event-Anmeldungen"), MADE BY HUMANS ("Millionen Likes messbar machte"), RoboService ("seinen Inbound-Flow automatisierte – und keinen Lead mehr verliert"), Refix ("23 neue Kunden durch automatisierte Prospect-Identifikation"), magier ("20.000 € Umsatz im ersten Monat"), BOHSE Heizungsbau ("60% der Anrufe automatisierte")

### 7.18 Booking (/demo-buchen)

- Judul: "Gespräch mit ClearLedger One vereinbaren"
- H1: "Potentiale entdecken"
- "Jens Bohse", "Geschäftsführer & KI-Experte"
- Teks: "In 30 Minuten schauen wir gemeinsam, wo in euren Prozessen Automatisierungspotenzial steckt und wie ihr mit den richtigen Tools schneller vorankommt."
- Bullet: "Analyse eurer aktuellen Abläufe", "Erste Ideen für Optimierungen", "Klarheit über die nächsten Schritte"
- "Bereits umgesetzt bei Unternehmen wie" (Trailblazer, MPA, OMR, DELA, magier, hooman)
- Slot di sini SEMUA "Verfügbar" (SLOT 01–05) — BERBEDA dengan homepage di mana SLOT 01–02 "Vergeben" → tulis apa adanya per halaman, jangan disamakan
- Widget booking masih loading (spinner) saat diamati

### 7.19 Individuelles Projekt (/services/individuelles-projekt)

- Judul: "Individuelles KI & Automation Projekt | ClearLedger One"
- H1: "Von deinem Use Case zum fertigen KI-Workflow"
- "4.8 STERNE · 10+ BEWERTUNGEN"
- "WAS WIR BAUEN": "Wir entwickeln und implementieren maßgeschneiderte Lösungen für dein Marketing- und Sales-Team" — "Workflow-Automatisierungen", "Individuelle KI-Agenten", "Interne Tools"
- "UNSER PROZESS": "Ein klarer Prozess für dein individuelles KI-Projekt", tab "1. Use-Case-Kickoff" sampai "5. Monitoring"
- "PREISE": "Ein konkreter Use Case. Eine fertige Lösung.", "Einmaliges Projekt"
- "TOOLSTACK": "Wir bauen auf den Tools, die dein Team bereits nutzt"
- "KUNDENSTIMMEN"
- "FAQ": "Häufige Fragen", termasuk "Projekte starten ab 5.000 € netto."
- CTA: "Bereit, deinen Use Case umzusetzen?"

### 7.20 KI & Automation Abo (/services/ki-automation-abo)

- Judul: "KI & Automation Abo für Marketing & Sales | ClearLedger One"
- H1: "Dein KI- & Automation-Team im Abo"
- Rating Inggris di halaman ini: "4.8 STARS 100 REVIEWS" (halaman lain memakai Jerman "4.8 STERNE · 10+ BEWERTUNGEN") — tulis masing-masing apa adanya di halamannya, jangan disamakan
- Harga: "€4.000/Monat"
- Heading: "So läuft euer Abo", "Was im Abo enthalten ist", "Womit wir arbeiten", "Was unsere Kunden über die Zusammenarbeit sagen", "Häufige Fragen", CTA "Bereit, eure Workflows im Abo zu skalieren?"

### 7.21 KI Beratung (/ki-beratung)

- Judul: "KI-Beratung für Unternehmen | Strategie & Umsetzung – ClearLedger One"
- H1: "KI Beratung für Unternehmen – Zukunft gestalten mit künstlicher Intelligenz"
- "4.8 Sterne bei 10+ Bewertungen"
- "PROBLEM": "Hindernisse auf dem Weg zur KI‑Reife"
- "CHANCE": "Potenziale, die sich mit künstlicher Intelligenz erschließen lassen"
- "FÜR UNTERNEHMEN": "So profitieren Unternehmen vom Einsatz künstlicher Intelligenz" — "Mehr Freiräume", "Optimierte Abläufe", "Umsatzplus", "Einfache Skalierung", "Kostenkontrolle", "Steigende Produktivität", "Bessere Profitabilität", "Fehlerreduktion"
- "WIR HELFEN": "So setzen wir KI-Strategien um" — "AI Strategy & Roadmap", "Technologie‑ und Tool‑Evaluation", "Change‑Management & Upskilling", "Datenanalyse & Machine Learning"
- "JETZT HANDELN": "Warum jetzt?" — "36% der deutschen Unternehmen setzen KI ein", "83% der chinesischen Unternehmen setzen KI ein", "78% der Unternehmen weltweit nutzten 2024 KI", "56% der Unternehmen sagen, KI mindert den Fachkräftemangel durch Routineaufgabe", kutipan dari Satya Nadella, Bill Gates, dan Helena Melnikov
- "PROZESS": "Unser Beratungsprozess: Von der Strategie bis zur Umsetzung" — "01 Entdecken & Inspirieren", "02 Gestalten & Skalieren", "03 Verankern & Transformieren"
- "TOOLSTACK": "Verknüpfe und automatisiere Tausende von Apps"
- "USE CASES": "Von der Idee zum Umsatz."
- "ZUSAMMENARBEIT": form kontak (lihat §8)
- "KUNDENSTIMMEN"
- "FAQ": "Häufige Fragen", termasuk "Was kostet KI Beratung?" dengan jawaban terpotong (lihat §7.22)

### 7.22 Harga

- Hanya € (euro); tidak ada kode "EUR" dan tidak ada mata uang lain
- Harga ClearLedger One: "ab 5.000 €" / "ab 5.000 € netto" (proyek sekali "Individuelles KI & Automation Projekt"); "€4.000/Monat" dengan "Ab" ("KI & Automation Abo")
- Tidak ada tier/plan lain
- Harga pihak ketiga di teks tool/blog: "25 € pro Nutzer" (nuwacom), "23,20 € pro Nutzer/Monat" (Langdock), kutipan blog "Ab ca. 3.000 € Setup und 50–80 € Toolkosten im Monat" (KI-Automatisierung für KMU)
- KI Beratung TIDAK punya harga tetap; jawaban FAQ-nya dimulai "Eine einmalige KI-Potenzialanalyse oder ein Workshop ist schon ab wen…" — jumlah persisnya terpotong dan TIDAK TERCATAT → jangan ditebak, tulis apa adanya dengan catatan terpotong

## 8. KOMPONEN & INTERAKSI

- Carousel Use Cases: tombol "Previous slide" / "Next slide", penghitung "1 / 11", 11 slide (hanya slide 1 terverifikasi isinya: "Die richtigen Kunden identifizieren")
- Carousel testimoni: penghitung "1 of 9", tab "Laura Seiler" (terpilih), "Trailblazer", "hooman", "Dominique Simon", "CEO"
- Strip logo: item mengulang/menduplikasi, konsisten dengan marquee (11 item tercantum dua kali di KI Beratung)
- Scroll reveal: konten muncul saat scroll (tidak diukur)
- Gradien oranye hero/CTA: latar statis
- Spinner loading kecil di widget /demo-buchen (busur hitam kecil di widget putih)
- Cookie banner "Datenschutz-Einstellungen": heading "Optionale Erfolgsmessung", body "Wir nutzen Conversion-Tracking, um den Erfolg unserer Marketingmaßnahmen und Anzeigen zu messen. Dabei können pseudonyme Klick- und Interaktionsdaten sowie im Browser sicher gehashte Kontaktdaten verarbeitet werden.", link "Mehr erfahren", tombol "Nur notwendige" dan "Zustimmen" — keduanya tidak diklik, banner tetap terlihat di setiap halaman
- Form newsletter footer: satu field wajib "Deine Email Adresse" + "Jetzt anmelden" (tidak diisi)
- Form filter Blog: checkbox "Branchenlösungen", "Tools & Integrationen", "KI & Automation" (tidak diklik)
- Form kontak KI Beratung: tab "Kontaktformular" / "Gespräch buchen", field "Name*", "Email*", "Unternehmensname*", "Was sollten wir noch wissen?", tombol "Einreichen", kontak "hello@clearledgerone.example", "0151 59139433", "Jens Bohse", "Geschäftsführer & KI-Experte" (tidak diisi)
- /demo-buchen tidak menampilkan field form — hanya widget booking yang sedang loading
- Dropdown header "Ressourcen": tidak dibuka
- Tidak ada video, tidak ada tombol play, tidak ada autoplay video
- Tidak ada efek hover yang diuji

### §8A — Tabel animasi per gerakan individu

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

## 9. ALUR

- Booking Erstgespräch: klik "Erstgespräch buchen" (header/hero/CTA) → halaman /demo-buchen → widget booking (loading, spinner) → kalender (state akhir tidak terkonfirmasi)
- Newsletter: isi "Deine Email Adresse" → klik "Jetzt anmelden" (umpan balik tidak teramati)
- Kontak KI Beratung: tab "Kontaktformular" → isi "Name*", "Email*", "Unternehmensname*", "Was sollten wir noch wissen?" → klik "Einreichen" (tidak diisi saat observasi)
- Blog: centang filter kategori → daftar artikel tersaring (perilaku tidak teruji)

## 10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet tidak tercatat — belum terverifikasi, jangan ditebak.
- Build memakai layout responsif dasar (satu kolom di layar sempit) sebagai perkiraan, bukan dari observasi.

## 11. YANG TIDAK ADA

- Tidak ada loader/preloader situs (load langsung ke halaman selesai)
- Tidak ada elemen video, tombol play, autoplay, atau durasi video di halaman mana pun
- Tidak ada halaman Product/Platform terpisah
- Tidak ada harga selain €; tidak ada kode "EUR" dan tidak ada mata uang lain
- Tidak ada tier/plan harga lain selain proyek "ab 5.000 €" dan abo "€4.000/Monat"
- Tidak ada pop-up/modal lain selain cookie banner "Datenschutz-Einstellungen"
- Tidak ada field form di /demo-buchen (hanya widget booking yang sedang loading)
- Tidak ada harga tetap KI Beratung

## 12. YANG BELUM PASTI

- Semua durasi (loader, timing carousel/marquee/scroll-reveal, waktu load widget booking) — tidak tercatat
- Layout mobile — hanya desktop
- Apa pun di balik sign-in — tidak ada link sign-in yang terlihat
- Menu dropdown Services / Use Cases / Ressourcen — tidak dibuka
- Artikel blog individual dan halaman detail case-study — tidak dibuka
- Link footer yang tidak dibuka: Events & Webinare, 200 AI Tools für euer Marketing, Glossar, Karriere, Medien / Presse, Datenschutz, Impressum
- Switcher bahasa — versi non-Jerman tidak dibuka
- Bagian bawah halaman Pricing — tidak sepenuhnya di-scroll
- Teks penuh banyak paragraf, kutipan, dan jawaban FAQ yang tampilan halaman potong
- Harga persis KI Beratung — jawaban FAQ terpotong
- State akhir widget booking /demo-buchen setelah selesai loading — tidak terkonfirmasi
- Baris bawah footer dan wordmark raksasa, sebagian tertutup cookie banner yang tidak ditutup
- Hover state
- Apakah ada carousel yang autoplay
- Warna hex dan font: perkiraan visual, bukan nilai dari stylesheet

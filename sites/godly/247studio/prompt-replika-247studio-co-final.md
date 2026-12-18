# Axis Collective Press — Branding Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial, black-and-white agency sites exactly, copying every word verbatim.

## Goal
Build a 1:1 replica of the Axis Collective Press homepage (a fictional branding agency from the fictional Polish port town of Portowo) plus its second view "O NAS", as ONE self-contained `index.html` with inline CSS and JS, no external assets and no images. Site language: Polish.

## Rules
1. Copy text VERBATIM as written in this spec, including odd spellings ("Studioy") and truncated paragraphs. Do not complete cut-off text.
2. Generic font families only (sans-serif, serif, monospace). No named fonts.
3. Durations were not measured unless stated. The only verified motion is the rotating hero line; use a neutral, disclosed interval (5000ms) and a 0.5s opacity fade, not presented as measured.
4. No cookie banner (none was observed). No audio or video; the showreel is a labelled neutral placeholder.
5. Write capitals literally; do not use `text-transform`.
6. Project tiles, showreel and the sunburst graphic are neutral blocks (CSS shapes only).
7. Respect `prefers-reduced-motion` (stop the rotation, show the first line).

---

# Replica Specification

## §1 Identity
- Brand: Axis Collective Press (axiscollectivepress.example). Branding agency, homepage + "O NAS" page. No login, no age gate, no cookie banner.
- Palette: white background, black text, black logo block and black top strip, grey for the rotating hero line, neutral grey photo blocks. Accent colours only inside project photography (green, blue, red, orange, pink) — use muted CSS gradients.
- Type: plain upright sans; huge bold headings; small all-caps labels.

## §2 Top strip and header
- Black strip at the very top: "Sprawdź : Brand Growth Workshop".
- Header: black logo block top left; vertically stacked nav in the centre/right: "STRONA GŁÓWNA", "O NAS", "USŁUGI", "PROJEKTY", "INSIGHTS", "INDEX", "AXIS®PLAYGROUND".
- Right column: "POLSKI" / "ENGLISH", "BIURO", "ULICA PRZYKŁADOWA 10", "B25. I PIĘTRO", "PORTOWO 00-000", "+ (48) 500 000 000", "HELLO[AT]axiscollectivepress.example", "KONTAKT +".
- Fixed black vertical tab on the right edge: "POROZMAWIAJMY +".
- Hover on a nav item shows a small "▶" marker instantly (no transition).

## §3 Hero
- Heading line 1: "Zaufany partner w budowaniu".
- Line 2 rotates through: "skutecznych marek." / "wydajnych stron." / "skalowalnych systemów" / "celnych wniosków" / "mądrych strategii." — outgoing line fades to a faint ghost, incoming line appears in grey.
- Link "POZNAJ USŁUGI". Showreel tile labelled "PLAY SHOWREEL".

## §4 Kim jesteśmy
- "Kim jesteśmy" / "Poznaj nas".
- "Pracujemy w oparciu o strategię, badania i doświadczenie. Łączymy te elementy, aby budować marki, które wyróżniają się na tle konkurencji i przyciągają uwagę. Nasza praca opiera się na dogłębnym zrozumieniu rynku i klientów."
- "Zobacz proces".

## §5 Co robimy
- "Co robimy" / "Poznaj usługi".
- Services: "STRATEGIA" — "Strategia i pozycjonowanie"; "IDENTYFIKACJA WIZUALNA" — "Identyfikacja wizualna"; "UX / UI" — "Doświadczenie użytkownika"; "WEB DEVELOPMENT" — "Rozwój webowy".

## §6 Co zrobiliśmy
- "Co zrobiliśmy" / "Zobacz nasze prace" / "Poznaj projekty" / "WYBRANE PROJEKTY".
- Numbered tiles "01"–"06": "NORTH MIND", "NOWE TAKTY", "BOXSUPPLY", "BOXSUPPLY GMBH", "HARTWELL ROWE LTD.".
- "ZOBACZ WSZYSTKIE PROJEKTY".

## §7 Jak pracujemy and Opinie klientów
- "Jak pracujemy" / "Poznaj nasz proces": "01 BADAMY", "02 PROJEKTUJEMY", "03 BUDUJEMY", "04 WSPIERAMY".
- "Opinie klientów" / "Poznaj opinie" / "Opinie klientów mówią same za siebie. Sprawdź, co sądzą o współpracy z nami."
- Quote: "Weź odpowiedzialność za wszystkie usługi jakie wykonujesz, nawet te, których sam nie potrafisz zrobić."
- Big CTA "POROZMAWIAJMY". No prices anywhere.

## §8 Footer
- Address, phone, email, "PORTOWO, POLSKA 00:00:00" (static text, never ticks), "Studioy", "Nawiguj mnie tam", nav, services, "© 2016 — 2026 WSZELKIE PRAWA ZASTRZEŻONE", "AXIS COLLECTIVE STUDIO", "CONNECT", "INSTAGRAM", "BEHANCE", "FACEBOOK", "LINKEDIN", "CLUTCH", "DO GÓRY ↑".

## §9 Second view — O NAS
- Shown when "O NAS" is clicked (same file). Title "O AXIS STUDIO" / "About".
- "Axis Collective Press to niewielki, interdyscyplinarny zespół doświadczonych specjalistów w zakresie budowania marek – od strategii komunikacji, przez design, aż po web development."
- "Z PORTOWA." / "W POLSCE. OD 2016." / "PONAD 15 LAT" / "DOŚWIADCZENIA".
- "Wartości Axis": "TRANSPARENTNOŚĆ", "BULLSHIT FREE DESIGN", "EFEKTY, EFEKTY, EFEKTY", "ŚWIADOMOŚĆ" (each with its all-caps paragraph from the spec file).
- Team (name + role): Alicja Nowak-Przykład SENIOR COMMUNICATION SPECIALIST; Marta Wzorek SENIOR DESIGNER; Nadia Lipiec PROJECT MANAGER; Marcin Brzeg ART DIRECTOR; Piotr Sadek MOTION DESIGNER; Bartosz Kamyk LEAD DEVELOPER / PROJECT MANAGER; Łukasz Polny SENIOR DESIGNER; Bartosz Wierzba WEB DEVELOPER; Bartłomiej Len FRONT-END DEVELOPER; Oskar Dolny CO-FOUNDER, ART DIRECTOR; Karol Iglica CO-FOUNDER, BRAND EXP. DESIGN.
- "Klienci Axis" / "CLIENTS" / "150+" with a list of fictional client names.
- "Nagrody Axis": 2025 ORBIT SUITS GOLD - PRODUCT DESIGN; 2025 ARS NOVELLA BRONZE - BRANDING; 2021 EONIX PROJEKT ROKU 2021; each "ZOBACZ CASE STUDY". Then "Zobacz pozostałe nagrody", "WIĘCEJ NASZYCH PRAC", "INDEKS PROJEKTÓW", "POROZMAWIAJMY".
- Large black-and-white sunburst graphic: static CSS conic-gradient block.

## §8A Motion Table
| No. | Element | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Rotating hero line 2 (five variants, ghost fade) | Auto on load | Verified | not recorded (build: disclosed 5000ms interval, 0.5s fade) |
| 2 | "▶" marker beside hovered nav item | Hover | Instant, no animation | — |
| 3 | Scroll | Scroll | Instant jumps, no reveal | — |
| 4 | Showreel loading ring | Reload | Image loading, not replicated | — |
| 5 | Footer clock "00:00:00" | — | Static | — |

## Responsive
Only desktop was checked. Build: stack header columns and shrink headings under 800px.

## What Does Not Exist
No cookie banner, no loader, no scroll animations, no ticking clock, no prices, no forms.

## Build
One `index.html`, inline CSS/JS, generic fonts, CSS-only imagery, a JS view switch between homepage and "O NAS"; other nav links are dead (`#`).

## Verify
All copy above appears verbatim; the hero line cycles through all five variants; "O NAS" opens the second view; no external requests; reduced motion stops the rotation.

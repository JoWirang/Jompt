# Vespera — Athlete and Business Members Club (1:1 Replica Prompt)

## Role
You are a front-end developer who builds loud sport-brand pages: huge condensed headlines, slanted type reveals and full-width colour blocks.

## Goal
Replicate the home page and members page of Vespera, a fictional club connecting athletes with executives. One `index.html` with two views. English and German copy verbatim.

## Rules
- Copy exactly, including "ATHLET-INNNEN" with three N and the umlaut-free spellings ("FUER", "GESPRAECH").
- Only the "BOOSTER" card is readable; other membership cards stay folded and blank. Athlete names were never visible.
- "Join" does not change on hover. "Sounds" plays nothing.
- No cookie banner, popup or login.
- Photos and graphics are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Palette
Dark purple #23002B, pink #E894FF, mint #94FFE4, orange #FFAC47, dark brown #291900, dark teal #002629, off-white #FBFBFB, near-black #121212.

## §2 Header
"Vespera CLUB", "Members", "Events", "FAQ", "Sounds", button "Join". Its background follows the section under it.

## §3 Sections in order
1. Dark purple hero: "YOUR" "NETWORK" "OF" "GAME CHANGERS", two oval photos of fencers.
2. White: "FINALLY" "NO BORING" "NETWORKING", "SONDERN", "SPORTLICHE EVENTS, ECHTE BEGEGNUNGEN UND NEUE CHANCEN FUER ALLE MITGLIEDER. IN EINER FAMILIAEREN ATMOSPHAERE."
3. Dark teal "COMMUNITY VOICES", then pale grey quote: "„Mit Vespera ist eine Plattform entstanden, die Athlet:innen Zugang zu einem vielseitigen Netzwerk eröffnet und Chancen bietet, sich über den Sport hinaus weiter zu entwickeln und einzubringen. Ich freue mich, Teil davon zu sein."" — "Jana Feldhoff", "Olympiasiegerin Bob-Zweier".
4. Dark brown "UNSER ZIEL" "NEUE CHANCEN" "FUER ATHLETEN", then white: "UNSERE MISSION? DIE REGELN DES KLASSISCHEN SPONSORINGS UND NETWORKINGS NEU DENKEN UND ATHLET-INNNEN DEN ZUGANG ZU WIRTSCHAFTLICHEN CHANCEN EROEFFNEN DIE SIE VERDIENT HABEN."
5. Dark purple "OUR VALUES": "01 OFFENE KOMMUNIKATION", "02 TEAMGEIST", "03 KOLLABORATION", "04 FAIR PLAY", "05 RESPEKT", "06 INTEGRITAET", "07 DIVERSITAET", "08 INKLUSION".
6. White "CLUB MEMBERSHIP": "BOOSTER", "1.020€/Jahr", "Für Freelancer, Berater & Unternehmen bis 2 Mitarbeiter.", "Zugang zu Athlet:innen, Partnern und Geschäftsmöglichkeiten", "Events, Workshops & sportliche Formate", "Persönliches Matchmaking für Kontakte und Kooperationen", "Join".
7. Dark teal "YOUR BENEFITS": "01 KURATIERTES NETZWERK AUS EXECUTIVES UND ATHLET-INNEN", "02 TICKETS ZU EINZIGARTIGEN SPORT-EVENTS", "03 EXKLUSIVE BENEFITS UND RABATTE AUF ANGEBOTE UNSERER CLUB-PARTNER".
8. Near-black "READY TO JOIN?" "VEREINBARE EIN GESPRAECH MIT UNSEREM TEAM UND ERFAHRE MEHR UEBER DEINE MEMBERSHIP BEI Vespera." "Join" and a large black graphic.
9. Footer: "Vespera CLUB"; "Menü": "Members", "Events", "FAQ"; "Links": "Club Platform", "Jobnetz"; "Legal": "Impressum", "Datenschutz"; "© 2026 | Vespera GmbH"; "Website made by Studio Doppelpass".

## §4 Members view
"DIESE ATHLET-INNEN" "SIND DABEI" and three portraits in pink-framed cards.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Title scales .85→1 with a skew settling, 0.7 s; ovals 1.2→1, 0.9 s | load | verified, measured |
| 2 | Section heading letters reveal (0.6 s stand-in) | scroll | verified, not timed |
| 3 | Header colour follows the section | scroll | seen |
| 4 | "Members" text slants | hover | seen |

Ease: cubic-bezier(.19,1,.22,1). With `prefers-reduced-motion`, show everything settled.

## Responsive
Only desktop was checked. On phones the nav keeps "Members" and "Join", and cards stack.

## What Does Not Exist
Audio, cookie banner, popups, forms, athlete names.

## Build
One `index.html`, IntersectionObserver for letter reveals, hash view for members.

## Verify
- Header takes each section's colour.
- No external requests.

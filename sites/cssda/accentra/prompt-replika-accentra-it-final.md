# Vectora Collective — Independent Digital Agency, Rome (1:1 Replica Prompt)

- **URL:** https://vectoracollective.example
- **Site type:** independent digital agency (company profile + case histories), copy in Italian with English hero lines
- **Observed:** desktop only, two loads; colours and fonts described in words only (no hex or font names published).

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites 1:1 — copy, layout, colour, components and motion — without adding, changing or "improving" anything.

## Goal
Rebuild the Vectora Collective homepage (and the top of the case-histories page) exactly as specified. Build only from this specification.

## Rules
1. Copy text verbatim in its original language (Italian stays Italian), including punctuation such as "Le dimensioni non contano,".
2. Keep the client list exactly as captured, duplicates included ("Fizzola" 3×, "Casa Merlo" 2×) — do not dedupe.
3. Do not build the two cookie strips; their text is kept in §8 for reference only.
4. Hero slide dots "01" "02" "03" stay static (no slide change was observed).
5. Do not invent case-history card titles — they were not recorded.
6. Replace the hero video with a dark moving gradient stand-in and note it in the report.

---

# Replica Specification

## §1 Identity
- Name: Vectora Collective. Tab title: "Vectora Collective — We are the dot in .com".
- Palette (described): bright yellow (logo, call box, contact band), black (client section, text), white (services, cards, footer).
- Type (described): large light-weight sans for headings, smaller sans for body.

## §2 Header
Yellow square logo with a black "è" top left; three-line menu icon; bright yellow box "prenota una call" top right. No other menu links.

## §3 Hero
Full-screen video of a person walking, dark overlay, white text bottom left:
- "We are the dot in .com"
- "We are Vectora Collective"
- "Siamo una digital agency indipendente con sede a Roma. Progettiamo strategie digitali integrate per costruire brand solidi, memorabili e pronti a crescere."
- Slide dots "01", "02", "03".

## §4 Services (white)
"Se puoi immaginarlo lo realizziamo." / "Cosa facciamo" / "Sviluppiamo progetti digitali su misura, a partire da un'unica idea: renderti competitivo nel tuo mercato." — list: "Branding", "Brand Positioning e Brand Strategy", "Social & Content", "Sviluppo Web e E-commerce", "Digital Advertising", "Growth & Performance" — link "Scopri i servizi".

## §5 Clients (black)
"Le dimensioni non contano," / "La cura per il dettaglio si." / "I nostri clienti" / "Il filo conduttore dei nostri progetti? Il cliente al centro. Per noi i numeri non sono indicatori astratti, ma la misura della fiducia che i nostri clienti ripongono in noi ogni giorno. Ecco alcuni dei brand che hanno scelto di crescere con noi." / "Le nostre case histories".
Names in columns: "Fizzola", "Danvero", "Lupa", "Voltea", "Riva Crociere", "Casa Merlo", "Nonna mia", "Lagoverde", "Salvetrip", "Gustaly", "Voltea X", "Stridas", "Televa", "Energix", "Bexo", "Fai-da-te Center", "Fizzola HBX", "Fizzola", "Caffetta", "Lindo", "Casa Merlo", "Tealton", "Nocciolo", "Fizzola".

## §6 Case histories
"Ci mettiamo la faccia per quello che facciamo. Ogni progetto, un successo." / "I nostri casi di successo. Se non ti abbiamo convinto al ciao" / "Scopri di più" — white cards with large photos (titles not recorded).

## §7 Call to action (yellow band) and footer
- "Ora è il tuo turno" / "Facciamolo insieme" / "Scrivi un messaggio".
- Footer: "Vectora Collective", "Via dei Fiori 12", "00100 Roma [RM]", "Privacy Policy", "Cookie Policy", "Termini e Condizioni", "Preferenze", "DSAR", "P.Iva: 00000000000"; nav "home", "l'agenzia", "cosa facciamo", "case histories", "lavora con noi", "contatti"; social "SocialBook", "PhotoFeed", "WorkNet".

## §8 Not built (reference)
- White cookie strip in hero (English, "Preferences" / "Accept") and fixed black bottom strip (Italian, "Ok" / "Privacy policy" / "×").
- Second page (case histories): only the top lines "I nostri casi di successo." / "Se non ti abbiamo convinto al ciao".

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | load / time | Hero video (person walking) | plays, autoplay + loop | verified | 13.64s file |
| 2 | time | Hero dots 01/02/03 | no slide change seen (code: 3000ms + .6s ease-in-out) | not observed | not recorded |
| 3 | hover | Call box and logo | no visible change | not observed | not recorded |
| 4 | scroll | Client names | appear as section enters view | not observed | not recorded |
| 5 | scroll | Services / clients / cases | content appears on scroll | not observed | not recorded |

## Responsive
Only desktop observed; tablet and mobile not verified. Stack columns on narrow screens.

## What Does Not Exist
No loader, no modal or popup besides the cookie strips, no marquee, clock or countdown, no prices.

## Build
Self-contained index.html: inline CSS/JS, gradient stand-ins for video and photos, generic font stacks, no external requests, prefers-reduced-motion respected.

## Verify
Compare section by section with the source; confirm the client list order and duplicates; list stand-ins in the difference report.

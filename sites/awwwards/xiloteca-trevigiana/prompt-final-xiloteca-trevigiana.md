# Solstice Works 39 — Digital Wood Museum (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds tactile, material-led museum sites: a full-screen mosaic of wood samples, a carousel, profile cards and a scroll-driven spiral of planks.

## Goal
Build a 1:1 replica of the Solstice Works 39 home page (fictional, https://solsticeworks39.example): "Museo Digitale della Sostenibilità del Legno", a digital wood collection. One `index.html`, home page only. The whole site is in Italian: keep every quoted string in Italian, verbatim; the specification itself is in English.

## Rules
- Palette (estimates): white #FFFFFF, black #111111, pale beige/cream #F2EDE3, many wood browns (tan, cream, reddish brown, dark brown, near-black), dark olive green #3A4426 for "La Collezione", vivid lime green #9BE800 accent.
- Type: large bold sans headings in dark on white/cream; small uppercase monospace/sans UI labels. Generic font stacks.
- The source shows a white cookie banner (~218px) at the bottom of every viewport ("Questo sito web utilizza i cookie", toggles "Necessari" on and disabled, "Preferenze", "Statistiche", "Marketing" off, link "Mostra dettagli", buttons "Accetta tutti", "Accetta selezionati", "Rifiuta"); build it, any button closes it.
- Photos are labelled CSS placeholders; the mosaic is a grid of coloured squares. No `<video>`, no external resources. Carousel is manual (autoplay not determined).

---

# Replica Specification

## §1 Identity
Solstice Works 39, Museo Digitale del Legno (wood sustainability). Italian. Desktop 1919×998.

## §2 Header (fixed)
Top left a white pill with a black-and-white chevron "X" mark and "Solstice Works 39" in bold black capitals, beside a square white hamburger button ("Attiva/disattiva la navigazione"). Top right a small white square with a person/login icon ("Apri pannello utente"). Vertical pale mint tab on the right edge: "W. Honors".

## §3 Hero mosaic
Full-screen grid of hundreds of small square wood samples. Hovering a tile turns it vivid lime green. Below, a white bar: H1 "Solstice Works 39. Legni dal mondo." left; H2 right "Dal cuore delle foreste al futuro delle imprese, il legno racconta storie. Museo Digitale della Sostenibilità del Legno." with a down-arrow button. The hero acts as a button "Approfondisci in pagina".

## §4 L'INIZIATIVA carousel (2 slides)
Slide 1: upright light wood boards of different species. Slide 2: top-down view of a dense conifer forest. White overlay card: "L’INIZIATIVA", "Perché questa collezione è unica.", "SCOPRI DI PIÙ", counter "1 / 2", square "Previous slide" / "Next slide" buttons, thin lime progress line. Slide 2 caption: "Oltre trecento specie provenienti da ogni continente, custodite in tavole autentiche. Una delle collezioni più grandi [del mondo]".

## §5 Esplora secondo il tuo profilo
Cream background. Heading "Esplora secondo il tuo profilo"; intro summary: whether a business, a citizen or a student, Solstice Works 39 opens different routes — tools for those who decide, knowledge for those who want to learn. Two cards:
- Pill "IMPRESE", photo of rectangular wood samples on a cream wall, heading "Trova subito il partner giusto", link "RICHIEDI UNA CONSULENZA →".
- "STUDENTI E CITTADINI", photo of a backlit wall of long vertical boards, heading "Impara giocando col legno", link "SCOPRI IL PERCORSO PUBBLICO →".
Both cards: "Scopri come leggere il legno: venature, colore, origine. Laboratori, visite guidate e materiali didattici."

## §6 La Collezione
Dark olive section with diagonal light rays. Heading "La Collezione"; summary: an extraordinary repertoire of large boards revealing colour, texture and anatomy at first glance, each record covering origin, properties, uses and ecology. Right: "Cerca per nome scientifico, commerciale, area geografica, proprietà o stato di conservazione." and a white pill "Vedi tutta la collezione →". Large planks (pale reddish brown, dark grey-brown, mid brown) in a stepped spiral that rise, rotate and restack on scroll.

## §7 Footer
Black. Chevron logo left. Columns: "ESPLORA" (Collezione digitale, L’iniziativa); "STUDENTI E CITTADINI" (Gioco interattivo, Glossario del Legno); "IMPRESE" (Richieste di consulenza, Partner Network); "INFORMAZIONI" (News & Eventi, Contatti). Below: "Artigiani Uniti Marca Solstice Works 39", "realizzato con il contributo di", "Camera di Commercio Valle Esempio", "Artigiani Uniti". Legal row: "Privacy Policy", "Cookie Policy", "Credits", "Preferenze cookie", "2026 Solstice Works 39. Tutti i diritti riservati."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Header, hamburger, login, "W. Honors" tab | Stay fixed | Verified | — |
| 2 | Scroll | Page | Heavily damped smooth scrolling | Verified | not recorded; use scroll-behavior smooth |
| 3 | Hover | Mosaic tile | Turns lime green | Verified | not recorded; use 0.2 s |
| 4 | Load / scroll / click | Carousel "1 / 2" → "2 / 2" | Slide change | Verified | 600 ms |
| 5 | Scroll | Collection planks | Rise, rotate, restack in a spiral | Verified | scroll-linked |

## Responsive
Only desktop observed; the layout shrinks naturally with overflow-x hidden; cards stack under 900px.

## What Does Not Exist
No loader, no prices, no English version.

## Build
Single self-contained `index.html`, inline CSS/JS, generated mosaic grid, manual carousel, scroll-linked plank spiral, `prefers-reduced-motion` honoured.

## Verify
Italian copy verbatim; no external requests; tile hover, carousel and spiral work; cookie banner closes.

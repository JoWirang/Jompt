# FINAL PROMPT — REPLICA OF SyncHarbor Craft

Rebuild the SyncHarbor Craft website (https://syncharborcraft.example) to match the original 1:1 — appearance, verbatim Italian copy, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything. Build ONLY from this specification. Copy text verbatim (including Italian copy). Do not change numbers or dates. The FAQ mentions fixed-price packages qualitatively without amounts — do not invent numeric prices. Third-party model rate examples on `/blog` must be written descriptively without three-letter currency codes. Do not add sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, or other decorations not in the specification. Render flat line icons and the bright yellow mascot blob in clean CSS/SVG rather than HTML video tags. Do not write three-letter currency codes in the build.

# REPLICA SPECIFICATION — SyncHarbor Craft

- URL: https://syncharborcraft.example
- Site type: company profile / consultancy (AI & automation consultancy for small-to-medium enterprises)
- Observation date: 26 Nov 2026
- Note: hex values are visual estimates.

## §1. IDENTITY

- Site name: SyncHarbor Craft (`SyncHarbor Craft.`)
- URL: https://syncharborcraft.example
- Site type: AI & automation consultancy for SMEs (a brand of Atelier Sync Benefit Corp.)
- Observation date: 26 Nov 2026 19:09–19:14 +03, desktop 1919×998 live browser inspection
- `/blog` page title: `"Blog AI e automazione per aziende | SyncHarbor Craft"`
- Language: Italian (with `"EN"` toggle option)

## §2. SITE MAP

Multi-page site using Italian routes alongside `/blog`. Paths `/pricing`, `/about`, `/contact`, `/careers` display the minimal yellow-blob 404 screen; `/blog` loads 200 showing `"575 articoli"`, `"1–36 di 575 articoli"`, `"Pagina 1 di 16"`.

| Page | URL | Observation Status |
|---|---|---|
| Homepage | / | Loaded |
| Pricing | /pricing | 404 (`"404 \| SyncHarbor Craft"`, `"Questa pagina non esiste."` / `"This page does not exist."`) |
| About | /about | Same minimal 404 |
| Blog | /blog | Loaded (200); `"575 articoli"`, `"1–36 di 575 articoli"`, `"Pagina 1 di 16"` |
| Contact | /contact | Same minimal 404 |
| Careers | /careers | Same minimal 404 |
| Prezzi / Contatti / Studio | footer links | Navigable anchor / view triggers |

- Minimal 404 screen features the yellow blob (no header/footer) with `"Home italiana"` and `"English home"` links.
- Footer nav groups: `"Servizi"`, `"Settori"`, `"Studio"`, `"Legale"`, `"Casi studio"`, `"Dal Lab"`.

## §3. COLOR PALETTE

Hex values are visual estimates complemented by measured stylesheet tokens below.

| Color | Estimated Hex | Used In |
|---|---|---|
| Pale cream / warm yellow | #FBF3DC | Hero background |
| Bright yellow | #FFD400 | Mascot blob, highlights, ecosystem accents |
| Black | #111111 | Primary ink, pill buttons, dark bands |
| White | #FFFFFF | Light section backgrounds |
| Electric yellow on dark | #FFD400 | Text inside dark Ecosystem band |

## §4. TYPOGRAPHY

- Very large bold geometric sans-serif headings (`clamp(3.6rem,9vw,9rem)`, `line-height: 0.9`); clean regular sans-serif body text.

## §5. GENERAL LAYOUT

- Full-width single-column editorial structure alternating crisp white/cream bands with deep black (`#0b0b0b`) bands and electric yellow (`#FFD400` / `#f5f505`) accents.

## §6. SECTION ORDER PER PAGE

Homepage (top to bottom):
1. Header: logo `"SyncHarbor Craft."`, `"Prenota una call"`, `"Attiva tema scuro"`, `"EN"`, `"Menu"`
2. Hero: eyebrow `"CONSULENZA AI & AUTOMAZIONE PER PMI"`, H1 `"Consulenza AI per aziende."`, buttons `"Prenota una call"` and `"Scopri i servizi"`, pills `"Agenti AI"`, `"Automazione"`, `"Software"`, `"Siti web"`, indicator `"01 - STUDIO AI"`, `"Scorri"`, badge `"Design Honors Honorable Mention"`
3. Repeating Marquee (`40s linear infinite`): `"PMI italiane"`, `"Automazione processi"`, `"Integrazioni"`, `"AI audit"`, `"RPA"`, `"Workflow"`
4. `"PERCHÉ SyncHarbor Craft"` — three pillars `"Processi"`, `"Controlli"`, `"Misure"` alongside the bright yellow mascot blob in front of a computer illustration
5. `"ECOSISTEMA"` (dark band with yellow highlights) — `"Tutta l'AI, collegata al tuo lavoro."` connecting AI providers (`Model One`, `Reasoning Core`, `Vision Engine`, `Realtime Mesh`, `Open Weights`, `Edge Agents`)
6. `"COSA FACCIAMO"` — `"Tre modi per liberare tempo."` (`"01 Agenti AI"`, `"02 Automazione processi"`, `"03 AI audit"`, each with `"Scopri"`, plus `"Tutti i servizi"`)
7. `"PRIMA / DOPO"` (scroll-pinned progression) — `"Guarda cosa cambia."`: `"ADESSO"` / `"Tutto a mano."`; `"CON SyncHarbor Craft"` / `"Tutto in automatico."`; `"IL PUNTO"` / `"Il lavoro che non si vede, sparito."`; `"Trova il primo processo"`
8. `"IN AZIONE"` — `"Guarda l'AI al lavoro."`: inputs `"Email"`, `"Documenti"`, `"Gestionale"` → outputs `"Risposta inviata"`, `"CRM aggiornato"`, `"Report pronto"`
9. `"ESPERIENZA"` — `"Entra nel sistema."`
10. `"PROOF, NON PROMESSE"` — `"Progetti da esplorare."`: `"Rial Fleet"` and `"Athlon Studio"`, link `"Esplora il progetto"`
11. `"COME LAVORIAMO"` — `"Dall'idea al flusso che gira, in tre passi."`: `"01 Audit"`, `"02 Build"`, `"03 Misura"`
12. `"SETTORI"` — `"Verticali dove l'AI rende di più."`: `"Commercialisti"`, `"Studi legali"`, `"E-commerce"`, `"PMI"`
13. `"IN SINTESI"` — SyncHarbor Craft (Atelier Sync Benefit Corp.), AI & automation for SMEs, first live workflow in `"2-4 settimane"`
14. `"GUIDE"` — `"Capire l'AI, prima di comprarla."`, `"Tutte le guide"`
15. `"FAQ"` — `"Le domande che fanno tutti."`: `"Quanto costa un progetto?"` (open by default with non-numeric fixed-package summary; exact amounts omitted as unrecorded), `"In quanto tempo vedo risultati?"`, `"Lavori solo con grandi aziende?"`, `"I miei dati restano al sicuro?"`
16. `"PARLIAMONE"` — `"Vediamo da dove partire."`, `"Prenota una call"`
17. Footer: newsletter `"Una email al mese"`, `"La tua email"`, `"Iscriviti"`, `"hello@syncharborcraft.example"`, `"+00 000 000 0678"`, messaging & social links, navigation columns (`Servizi`, `Settori`, `Studio`, `Legale`, `Casi studio`, `Dal Lab`), `"©2026 SyncHarbor Craft, un brand di Atelier Sync Benefit Corp."`, `"P.IVA 00000000000"`, `"PEC hello@syncharborcraft.example"`, `"Via Centrale 10"`, studio `"Via Mercato 31"`, `"Powered by Atelier Web"`, `"Gestisci cookie"`, `"Torna su"`
18. Persistent bottom-left cookie bar: `"Rispettiamo la tua privacy"` with `"Accetta"`, `"Rifiuta"`, `"Preferenze"`.

`/blog` view: `"575 articoli"`, `"1–36 di 575 articoli"`, `"Pagina 1 di 16"` with article excerpts comparing per-token model costs descriptively without pricing SyncHarbor Craft.
`404` view: minimal centered yellow blob screen with `"Questa pagina non esiste."` / `"This page does not exist."` and `"Home italiana"` / `"English home"`.

## §7. PER SECTION

- Scroll progress counter (e.g. `"10"`) updates along the right edge across pinned narrative sections (`PRIMA / DOPO` and `ECOSISTEMA`).
- Theme toggle (`Attiva tema scuro`), `/blog`, `404` test toggle, and interactive `"IN AZIONE"` flow visualizer preserve honest fidelity without invented data.

## §8. COMPONENTS & INTERACTIONS

- Zero initial loader — hero renders immediately.
- Smooth `40s linear infinite` CSS marquee strip.
- Dark theme switch and accordion controls included interactively without invented claims.

## §9. FLOWS

- Homepage → Booking inquiry (`Prenota una call`), Newsletter (`Una email al mese`), `/blog` showcase, and `404` preview.

## §10. RESPONSIVE

- Responsive min-width breakpoints `40/48/64/80/96rem` collapsing multi-column cards cleanly on mobile.

## §11. WHAT DOES NOT EXIST

- No product prices or numeric pricing figures on homepage; no `<video>` elements, autoplay, pop-ups beyond cookie bar, or typing cursor effects.

## §12. NOT YET CERTAIN

- FAQ answers beyond fixed-scope explanation and blog full article bodies remain unverified and labeled honestly.

### §8A. MOVEMENTS (ANIMATION) — PER-MOVEMENT TABLE

| # | Movement | Trigger | Behavior | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | `PRIMA / DOPO` section scroll progression | Scroll | Advances across Before / With / Outcome states | scroll-linked | V |
| 2 | `ECOSISTEMA` section scroll progression | Scroll | Advances AI integration diagram on scroll | scroll-linked | V |
| 3 | Scroll progress indicator | Scroll | Edge progress counter (`10`..`100`) tracks scroll depth | scroll-linked | V |
| 4 | Repeating marquee strip | Page load | Continuous horizontal track of SME automation capabilities | 40s linear infinite | B |
| 5 | Header Menu toggle | Click | Opens drawer/menu links | smooth transition | B |
| 6 | Dark theme toggle (`Attiva tema scuro`) | Click | Switches light hero/bands cleanly to dark surface | 350ms cubic-bezier(.75,0,.25,1) | B |
| 7 | `EN` language switch | Click | Toggles header/tagline English summary state | smooth transition | B |
| 8 | Service / Sector / Guide links | Click | Route/anchor transitions | 300ms cubic-bezier(.76,0,.24,1) | B |
| 9 | `Prenota una call` CTA | Click | Scrolls cleanly to contact section | smooth scroll | B |
| 10 | Newsletter form | Click | Submits `"La tua email"` | instant feedback | B |
| 11 | Cookie dialog buttons | Click | `"Accetta"`, `"Rifiuta"`, `"Preferenze"` dismiss bar | instant | B |
| 12 | FAQ accordions | Click | Question 1 expanded by default; others toggle cleanly | 200ms ease | B |
| 13 | Blog route view | Click | Opens 575-article `/blog` showcase | 300ms | B |
| 14 | Footer routes (`Prezzi`, `Contatti`) | Click | Demonstrates 404/anchor view | 300ms | B |
| 15 | General hover states | Hover | Swiss easing curve transitions | 350ms cubic-bezier(.75,0,.25,1) | B |
| 16 | Scroll/marquee duration parity | Page load | Inline `--marquee-duration: 40s` | 40s linear infinite | B |
| 17 | Responsive stacking | Resize | Adapts across `40/48/64/80/96rem` | responsive CSS | B |
| 18 | Preloader | Page load | None present | none | X |
| 19 | HTML Video | Page load | None present | none | X |
| 20 | Autoplay media | Page load | None present | none | X |
| 21 | Modal pop-ups | Page load | None present beyond cookie bar | none | X |
| 22 | Modals | Page load | None present | none | X |
| 23 | Additional animated counters | Scroll | Scroll progress counter only | none | X |
| 24 | Typing effects | Page load | None present | none | X |

## TERMINAL INSPECTION — MEASURED CSS VALUES

- **Fonts:** Geometric variable sans-serif ("Satoshi", "Inter", fallback). H1: `clamp(3.6rem,9vw,9rem)` (`line-height: 0.9`). Container `max-width: 86rem`.
- **Color tokens:** `#f5f505` (electric yellow 23×), `#000`, `#fff`, `#f4f4ef`, `#0b0b0b`, `#FBF3DC`, `#FFD400`, `#111111`, `#FFFFFF`.
- **Durations & easing:** Marquee `40s linear infinite`; hero title entrance `950ms cubic-bezier(.75,0,.25,1)`; hero field `1.1s`; route transitions `240ms/360ms/300ms cubic-bezier(.76,0,.24,1)`; hero blob `12s ease-in-out infinite alternate`; default transition `150ms cubic-bezier(.4,0,.2,1)`; hover `350ms`; 7 `prefers-reduced-motion` rules.

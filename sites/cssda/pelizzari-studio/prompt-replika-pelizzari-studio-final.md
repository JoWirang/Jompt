# Type & Grid Lab — Architecture & Interior Design Studio (1:1 Replica Prompt)

## Role
Rebuild the Type & Grid Lab website as a self-contained, accessible reference reconstruction: homepage plus Studio, Portfolio, Press, Contacts/Contatti and the 404 state. This is a replica, not a redesign.

## Goal
Reproduce the header, menu overlay, wood-ceiling hero with the giant serif title, press logo marquee, intro, Works, Know/How, press list, Let's Connect newsletter and contact form, the large black cookie panel and the footer. The site is bilingual; Italian is primary, with the English Studio, Portfolio and Contacts pages as observed. Copy stays verbatim (Italian and English as observed), typos included.

## Rules
- Use only this prompt and `replika-pelizzari-studio-spesifikasi.md`; do not browse or copy source assets.
- Do not add sections, pages, text, buttons, forms, popups or decoration that are not specified. Do not change numbers or dates.
- Copyrighted photos become the closest CSS placeholder. No video, audio, image files, external fonts, scripts or network requests.
- The DOM H1 on the homepage is empty but the title "Type & Grid Lab" shows huge; render it as a visual heading.
- The source shows a large black cookie notice on every page; replicate it (its toggles were never tested; buttons may simply close it).
- Forms are never submitted; submit buttons are disabled as observed.
- Colours are visual estimates (the terminal inspection was blocked). Support narrow screens, keyboard use and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Type & Grid Lab — architecture and interior design studio, founded 1991, Milano and Brescia. Page title `Type & Grid Lab – Interior Design & Architettura`. Palette (estimates): white `#FFFFFF`, black `#111111`, grey `#6B7280`, light grey `#E5E5E5`, wood brown `#8A6D4B`. Serif display for the giant hero title; sans-serif for body text.

## §2 Site map
Home `/`; Studio `/en/studio/`; Portfolio `/en/portfolio/`; Press `/press/`; Contacts `/en/contacts/` (`/contact` redirects here); Contatti `/contatti/`; `/pricing`, `/about`, `/blog`, `/careers` are 404. Product Design is in the menu but was never opened.

## §3 Header and menu
Header: `EN`, `Lingua`, centre `Type & Grid Lab®`, right `Menu` plus a `…` button. Menu overlay: `Home`, `Studio`, `Portfolio`, `Product Design`, `Press`, `Contatti`, with `Milano` / `Brescia` below.

## §4 Hero
Wood interior ceiling image; giant title `Type & Grid Lab` entering with a slide/scale on load (seen mid-animation cut as "Typ…"); subtext `Interior design`, `Architecture`, `Product Design`. No CTA.

## §5 Press logo marquee
Each logo doubled, looping: `Martin Andrews Review`, `Hausly`, `Archivo`, `Archiscope`, `Corriere del Lago`, `Il Giornale 24`, `Belle Decor`, `Noi Donna`, `Radiotele`, `Lamina`, `WBC News`, `Archi Fans`, `Skyline TV`, `AD Interni`.

## §6 Intro
`Profondo know-how ed eclettismo, questa la forte distinzione che caratterizza ogni progetto.` / `Una narrazione varia, perché “ripetitivo”, in Type & Grid Lab, non esiste.` Buttons `About`, `VEDI PROGETTI`.

## §7 Works
`Discover` / `Type & Grid Lab 1991 ––– 2026 STUDIO` / `Works`. Projects `2599 Maison Oblique`, `2323 Retrospettiva sul lago`, `2502 Borromei 9`, `2510 Regrub Milano`, each with `View project`; link `Vedi tutti i progetti`. Images reveal on scroll.

## §8 Know / How
`Know` / `How` — `Lo studio si occupa direttamente della progettazione e direzione lavori in cantiere, coordinando le…` / `Nulla lasciato al caso` / `Forze fondanti` / `Scopri il nostro metodo`.

## §9 Press (home)
`Puoi` / `trovarci`: `Martin Andrews Review` 2026 October; `Maison Claire` 2026 September; `Forza International` 2026 September; `Albergo Domani` 2026 April; `Platform` 2026 April; `The Planner` 2026 April; link `Scopri tutte le press`.

## §10 Let's Connect
`Let's` / `Connect`. Newsletter: `Iscriviti alla newsletter per rimanere sempre aggiornato sui nostri progetti` / `Iscrivendoti alla newsletter riceverai al tuo indirizzo email la nostra company presentation`; field `E-mail *`, privacy checkbox, `Invia Richiesta` (disabled). Contact form (Italian): select `Scegli richiesta` — `Richiesta informazioni`, `Invio candidature`, `Proposta fornitori`, `Press`; `Nome e Cognome *`, `Azienda`, `E-mail *`, `Telefono *`, `Messaggio *`, `Allega un file(max 8MB)` with `Choose File` / `No file chosen`; checkbox `Dichiaro di aver preso visione dell'Informativa privacy resa ai sensi dell’Art. 13 Regolamento Europ…`; `Invia Messaggio` (disabled). Offices: `Milano` / `Via Esempio, 12` / `20100 – Milano – Italia` / `Tel. +39 02 0000 0001`; `Brescia` / `Corso Esempio, 8` / `25100 – Brescia – Italia` / `Tel. +39 030 000 0002`.

## §11 Footer
`COMPANY` (`Home`, `Studio`, `Contatti`); `WORKS` (`Portfolio`, `Product Design`); `ALL RIGHTS RESERVED, Type & Grid Lab 2025`; `Made In Italy – Milano / Brescia`; `Instagram`, `Facebook`, `Pinterest`; `Cookie Policy` – `Aggiorna preferenze relative ai cookie` – `Credits` – `Privacy Policy`; wordmark `Type & Grid Lab`.

## §12 Cookie panel
Large black panel covering about 40% of the bottom of the viewport on every page. Text: `Noi (typegridlab.example) e terze parti selezionate (5) raccogliamo informazioni personali come specificato nella privacy policy e utilizziamo cookie o tecnologie simili per finalità tecniche e, con il tuo consenso, anche per le finalità di funzionalità, esperienza, misurazione e “marketing (con annunci personalizzati)” come specificato nella cookie policy.` / `Usa il pulsante “Accetta tutto” per acconsentire. Usa il pulsante “Personalizza” per continuare senza accettare.` Toggles: `Necessari`, `Funzionalità`, `Esperienza`, `Misurazione`, `Marketing`, `Vendita delle mie informazioni personali`, `Condivisione delle mie informazioni personali`, `Trattamento delle mie informazioni personali per la pubblicità personalizzata`. Buttons `Scopri di più`, `Personalizza`, `Accetta tutto`.

## §13 Subpages
- Studio (EN): `Meravigliare`, `Type & Grid Lab 1991 ––– 2026 STUDIO`, `Sbalordire`; `Ogni committente ha esigenze e richieste specifiche.` / `Ciascun progetto, casa, hotel o retail, è tailor made`; points `001 Stile ed eleganza senza tempo`, `002 Rapporto personale e completa trasparenza`, `003 Gestione professionale del tempo`, `004 Aggiornamenti in ogni fase progettuale`, `005 Selezione di materiali esclusivi nel rispetto dell’ambiente`, `006 Riservatezza, garantita da accordi siglati`; `CONTATTACI`; `Il nostro` / `Team`: `GIULIA Type & Grid Lab Founder & Concept Designer`, `MARCO VELLA CEO and Architect` (other members unverified; quotes unverified).
- Portfolio (EN): H1 `Portfolio` with `Product design` beside it; `2599 Maison Oblique`, `2323 Lakeside Retrospective`, `2502 Borromei 9`, `2510 Regrub Milano`, `2131 Il Mansio – Vegan Boutique Hotel`, `2218 Garden Annex – Rastrello Boutique Hotel`, `2419 Roman Vibes`, `2403 The Sea Retreat`.
- Press: H1 `Press`; list from `Martin Andrews Review` 2026 October down to `Belle Decor` 1999 October (only the home items and the earliest item are known).
- Contacts (EN): H1 `Contacts`, `SCROLL DOWN`, offices, English form: `Request Type` — `Info`, `Job`, `Providers`, `Press`; `Name *`, `Company`, `E-mail *`, `Phone *`, `Message *`, `Attach a file(max 8MB)`, `I accept your privacy policy.`, `Send request` (disabled).
- Contatti: H1 `Contatti`, Italian form.
- 404: H1 `Errore 404`; `Siamo spiacenti ma la pagina che cercavi non è qui o è stata spostata. Torna alla home per riprendere la navigazione`; `BACK TO HOME`, `VAI ALLA HOME`.

## §8A Motion Table

| # | Movement | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Hero title slide/scale in | Load | not recorded | Verified |
| 2 | Press logo marquee | Auto | not recorded | Verified |
| 3 | Project/press reveal | Scroll | not recorded | Verified |
| 4 | Menu overlay opens | Click `Menu` | not recorded | Verified |
| 5 | Cookie panel on every page | Load | not recorded | Verified |
| 6 | Loader, video, counters, typing, autoplay carousel, promo popup | — | — | Not present |

## Responsive
Only desktop was observed. Stack the works grid, forms and footer columns on narrow screens.

## What Does Not Exist
No pricing, no careers page, no currency figures, no loader, no video, no promotional popup, no counters, no typing effect, no autoplay carousel.

## Build
One `index.html` with inline CSS and JS. Hash routes: `#/`, `#/studio`, `#/portfolio`, `#/press`, `#/contacts`, `#/contatti`, and `#/pricing`, `#/about`, `#/blog`, `#/careers` (404); `#/contact` shows Contacts. The cookie panel closes on `Accetta tutto` or `Personalizza`.

## Verify
Menu overlay opens and routes; marquee loops and stops under reduced motion; all copy above appears verbatim; forms do not submit; no network requests.

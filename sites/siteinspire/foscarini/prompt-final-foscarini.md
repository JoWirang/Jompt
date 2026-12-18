# Kestrel Works 89 — Italian Lighting Design Brand (1:1 Replica Prompt)

## Role
Rebuild the Italian-language site of Kestrel Works 89 (`https://kestrelworks89.example`), a design lighting brand, as a faithful self-contained replica of what was observed. This is a reference reconstruction, not a redesign.

## Goal
One `index.html` with hash views: the homepage; a shared 404 for `#/pricing`, `#/about`, `#/blog` and `#/careers`; and the contact page at `#/contact` (the source redirects `/contact` to `/contatti/`). Tab title: `Homepage - Kestrel Works 89`.

## Rules
- Use only this prompt and `spesifikasi-foscarini.md`; do not browse or copy source assets.
- Italian copy stays Italian and verbatim for short strings; long paragraphs (product stories, cookie text, privacy consent) are summarised in Italian, not quoted in full.
- Homepage has no H1 and no H2: large section titles are links/plain text. Heading counts per view: home 0 H1; every 404 1 H1; contact 1 H1.
- No `<video>`, `<audio>`, `<img>` or `<iframe>`; imagery is CSS. Inline CSS and JS only, no network requests, generic sans stacks. No prices, no testimonials, no footer email or phone.
- The black cookie banner fixed at the bottom and the top country bar were observed; build both with working buttons. No cookie banner on the contact view's first screen.
- Support keyboard use, narrow widths and `prefers-reduced-motion` (titles appear whole, no slideshow fade).

---

# Replica Specification

## §1 Identity
Premium lighting brand: white and warm-grey ground, black type, a red primary button, full-bleed atmospheric product imagery (glowing lamps in dim interiors). Most common transition 0.3s ease-in-out; slideshow images crossfade (2s opacity, 30s cycle).

## §2 Country bar
Top bar: `Scegli il paese o il territorio in cui ti trovi per vedere i contenuti locali.` + selector `United States | it` + button `CONTINUE`.

## §3 Homepage content (in order)
- Opening slideshow with tagline `L'ESSENZA DELLA LUCE`.
- Product title links: `Greta` (summary: inspired by an ostrich egg), `Fiammetta` (summary: inspired by a flame), `Raggi`, `Rametto`, `Cabochon Duo`, `Rituali`, `Piombo`, `Lanterna`; lines `Un nuovo design che diventa forma` and `La vita oltre la forma: da una nuvola di petali`.
- Projects: `Villa Toscana` (summary: interiors and exteriors lived in total freedom), `Villa K`.
- `NAVIGA PER TIPOLOGIA` (browse by type).
- `La nostra storia: l'azienda senza fabbrica` (summary: the company without a factory).
- Designers named: Renzo & Livia Colomba, Donata e Massimo Fusco, Atelier Oa, Philippe Stern, Marc Sandler, Patrizia Urbina, Ilaria Morelli, Luca Nicchio.
Section titles render letter by letter as they scroll into view (per-letter delay not recorded).

## §4 Footer (read from the page listing; it was hidden behind the cookie banner)
H4 `Iscriviti alla newsletter`; H3 `Customer Care` (Guida alle fonti luminose, Avvisi, FAQ); H3 `Risorse utili` (Store Locator, Cataloghi, Press Area, My Kestrel Works 89); H3 `Kestrel Works 89` (Azienda, Sostenibilità, Designer, Contatti, Lavora con noi, Privacy Policy, Cookie Policy, Whistleblowing, Cookies Preferences); `© Kestrel Works 89 S.p.A. All rights reserved - Kestrel Works 89 S.p.A. Via dei Lumi 1 - 00000 Borgo Luce (XX)`.

## §5 Cookie banner
Black, fixed bottom, covering about a third of the viewport: summarised Italian consent text; toggles `Necessari` (checked, disabled), `Funzionalità`, `Esperienza`, `Misurazione`, `Marketing`; buttons `Scopri di più`, `Rifiuta tutto`, `Accetta tutto`.

## §6 404 view
H2 `PAGE NOT FOUND`; H1 `404`; `Something went wrong.`; `Please, reload your page.`; red button `VAI ALLA HOME PAGE`; a very large pale `404` numeral behind.

## §7 Contact view
H1 `Contattaci`; H2 `Scrivici il messaggio`; fields `Nome`, `Cognome`, `Email`, `Telefono`, `Oggetto`; select `Seleziona un argomento` with options Informazioni Generali, Prodotti e servizi, Servizio Clienti, Manutenzione, Professionisti e Progetti, Ufficio Stampa, Altro; summarised privacy consent checkbox.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Cookie banner fixed at bottom | not recorded | not recorded | Observed |
| 2 | Country bar at top | not recorded | not recorded | Observed |
| 3 | Slideshow fade | 30s infinite; opacity transition 2s | ease-in; ease | Measured in CSS |
| 4 | fadeInUpShort / block fade / pulse | 1s / 1.5s / 1.5s | ease (pulse) | Measured in CSS |
| 5 | Most common transition | 0.3s | ease-in-out | Measured in CSS |
| 6 | Section titles letter by letter | per-letter delay not recorded | not recorded | Observed |

## Responsive
Not verified beyond desktop. On narrow screens stack the editorial split blocks, wrap the country bar, and let the cookie banner scroll internally.

## What Does Not Exist
No H1/H2 on the homepage, no video, no prices, no testimonials, no footer email or phone, no `USD` text.

## Build
Single file; hash router; CSS-only lamp illustrations (radial glows); IntersectionObserver letter reveal; slideshow crossfade; cookie toggles as real checkboxes.

## Verify
Heading counts as listed; strings verbatim; no network requests; reduced motion shows titles immediately; layout holds at 360px.

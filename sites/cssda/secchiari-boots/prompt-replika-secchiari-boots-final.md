# Kopi Senja Two — Handmade Riding Boots E-commerce (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an Italian riding-boot shop homepage as a faithful, self-contained static replica.

## Goal
Recreate the Kopi Senja Two homepage: collection header, 3-slide hero carousel with the giant serif H1, repeating marquee, "New in" product carousel with filters, family brand story, testimonial carousel, footer with newsletter, and the "-5%" newsletter pop-up that appears on every page.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests.
- Copy is in Italian and must stay verbatim. Prices keep the "€" sign exactly as shown; never write a three-letter currency code.
- Photos become CSS placeholders (leather tones). No loader, no video, no cookie banner on load.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Kopi Senja Two — https://kopisenjatwo.example. Page title "Kopi Senja Two".
- Type: online shop for handmade Italian riding boots; family company since 1950, founded by Aldo and Elena.
- Palette: white #fff, near-black #1a1a1a / #111, dark brown #362c25 (H1 and text), grey #6e6e6e, cream #f5f1ea / #fff6ed.
- Type: plain sans for body and nav; serif for headings; H1 in a display serif at clamp(30px, 10vw, 169px), uppercase.

## §2 Header
- Logo "Kopi Senja Two"; nav "JUMPING", "DRESSAGE", "WESTERN", "SPECIAL PRICE", "BORSE", "POLO", "CUSTOM", "ACCESSORI", "GIFT CARD"; right side "Account", "Add to Cart 0", "EN".

## §3 Hero carousel (3 slides)
- Slides: "SPECIAL PRICE", "WESTERN", "JUMPING" (3% parallax).
- H1 "STIVALI DA EQUITAZIONE"; subtext "PRODUZIONI AUTENTICHE CHE CATTURANO L'ECCELLENZA DEI PRODOTTI FATTI A MANO".
- Slide buttons: "Western high Kopi Senja Two", "Stivali alti Western", "Stivali donna classici".
- Controls: "Go to slide 1", "Go to slide 2", "Go to slide 3", "Previous slide", "Next slide".

## §4 Marquee
- Repeating "Kopi Senja Two" / "STIVALI".

## §5 New in
- Filters "Jumping", "Dressage", "Western".
- Products: "KERMIT" — "€ 490,00"; "CISCO" — "€ 120,00"; "YORK" — "€ 369"; "BISBEE" — "€ 199,00"; "PLANO" — "€ 445,00".

## §6 Brand story
- Family company since 1950, founded by Aldo and Elena.
- "La realtà artigianale di Kopi Senja Two è raccontata dalle sue collezioni, produzioni autentiche che catturano l'eccellenza dei prodotti fatti a mano."
- Links "JUMPING", "DRESSAGE", "WESTERN".

## §7 Testimonials
- Marquee "TESTIMONIAL"; names "Silvia Rondi", "Bianca Shore", "Teresa Nilsen", "Anna Giunti"; quote "Lo stile italiano, bellezza confort e resistenza."; heading "ANNA GIUNTI".

## §8 Footer
- "Kopi Senja Two di Vera Lunetti", "Via dei Sellai 12, 00000 Borgoverde (XX)", "+39 0000 555014 - hello@kopisenjatwo.example", "P.iva IT00000000000", "Metodi di pagamento".
- "ISCRIVITI ALLA NEWSLETTER", field "Indirizzo email", buttons "Iscriviti" / "INVIA", "CAMPO OBBLIGATORIO - Accetto i termini e condizioni Privacy Policy di questo sito.", "Iscriviti alla nostra esclusiva mailing list per non perderti tutte le offerte e le novità Kopi Senja Two".
- "Collezioni": "Jumping", "Custom", "Western", "Polo", "Dressage", "Accessori".
- "Servizio Clienti": "Brand", "Contattaci", "Istruzioni per il su misura", "Servizio Riparazioni", "Store locator", "Garanzia", "Termini e Condizioni", "Trasparenza erogazioni pubbliche", "Politica di reso e recesso", "Privacy Policy", "Preferenze cookie".
- "Design with ❤️", "Studio Creativo Nove".

## §9 Newsletter pop-up
- On every page: "-5%", "first order for newsletter subscribers", button "Shop now", close "X". Slides in over 500ms.

## §10 Other pages (documented)
- /pages/brand: H1 "BRAND", "LA STORIA DI Kopi Senja Two", "LA FAMIGLIA", timeline 1950–2021, "SCOPRI LE COLLEZIONI".
- /pages/contact: H1 "CONTATTI", "Siamo a Borgoverde, nella valle", hours "Lunedì - Venerdì, 8:30 - 12:30 | 14:00 - 18:00", form "Nome", "Indirizzo email", "Numero di telefono", "Commenta", "Invia".
- Branded 404: "404", "PAGINA NON TROVATA", "Continua lo shopping". /contact/ shows a plain server 404.

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel, 3 slides | Click / load | not recorded | Verified |
| 2 | Marquee "Kopi Senja Two" / "STIVALI" | Load | not recorded | Verified |
| 3 | "New in" product carousel | Click | not recorded | Verified |
| 4 | Testimonial carousel | Load | not recorded | Verified |
| 5 | Newsletter pop-up slide-in | Load | 500ms forwards | Verified |
| 6 | Scroll reveal of sections | Scroll | 600ms cubic-bezier(0,0,.3,1), 75ms stagger | Verified |
| 7 | Hover on links/buttons | Hover | 300ms ease | Not verified |

## Responsive
- Desktop only observed. Theme breakpoints 750px and 990px: collapse nav and use 2 product columns below 750px.

## What Does Not Exist
- No pricing page, no loader, no video, no cookie banner on load, no counters or typing effects.

## Build
- Single `index.html`; the filter buttons filter the product cards and the pop-up "X" closes it (both behaviours unverified on the source).

## Verify
- Italian copy and "€" prices verbatim; carousel controls work; pop-up closes; no network requests; reduced motion stops marquees and autoplay.

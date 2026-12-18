# Hearth & Mill Lab — Publisher & Risograph Studio Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds small independent e-commerce sites exactly as observed, without redesigning or inventing anything.

## Goal
Build a 1:1 replica of the Hearth & Mill Lab homepage (hearthmilllab.example), a fictional art-book and comics publisher with a risograph studio. White shop layout, thin blue rule, blue asterisk mark, euro prices, and an open crowdfunding pop-up. One `index.html`, copy verbatim (English with some French titles).

## Rules
- Copy text and prices verbatim, euro with decimal comma ("€35,00"); never convert currency. Keep the site's spelling "inquiery".
- Add no pages, products, prices, statistics or testimonials.
- Every photo is a labelled CSS-gradient panel. No `<img>`, `<video>`, `<audio>` or external files.
- Generic font stacks: a grotesk sans for everything, a display serif only for the giant footer wordmark.
- The pop-up appears on the first scroll and dims the page; build it with a working "×" close.
- Respect `prefers-reduced-motion`. No loader and no cookie dialog.

---

# Replica Specification

## §1 Identity
- Name: Hearth & Mill Lab. Tab title "Hearth & Mill Lab". Language: English with French product titles.
- Type: online shop for an art and comics publisher and risograph studio based in Lisle, Valdoria.
- Palette: white #fff and cream #f8f7ee, black text, blue #0066f4 (header rule, footer mark). Radius 4px; pill buttons 100px.

## §2 Announcement and header
- Announcement text "🌐 GET OUR 2027 CALENDAR : CROWDFUNDING UNTIL 18.12.26 🌐" (exact position not verified; place it as a thin bar above the header).
- Header (not sticky): left "Shop", "About", "Journal"; centre wordmark "Hearth & Mill Lab" with "Hearth & Mill" bold; right "English" with arrow, search icon, cart icon. Thin blue line under the header.

## §3 Hero and intro
- Large hero panel: risograph printing — hands holding a sheet with an orange/yellow gradient print beside printing equipment. Visually hidden H1 "Hearth & Mill Lab".
- Intro: "Hearth & Mill is a publishing house and a risograph studio based in Lisle, Valdoria".

## §4 What's on: Latest
Heading "What's on: Latest". Product grid (title — author — price):
"Calendrier Hearth & Mill 2027" — Hearth & Mill Lab — €35,00; "Woven Blanket" — Marin Calvet — €150,00; "Objets trouvés" — Soyun Hah — €19,00; "Au creux de l'oreille" — Lise Perrot — €24,00; "Tote bag — Maison d’édition" — Hearth & Mill Lab — €15,00; "Rondes de nuit" — Zélie — €29,00; "Derrière le soleil" — Jules Garnier — €28,00; "Le sol bougeait [...]" — Vallorin — €10,55.

## §5 Editorial blocks
1. About: "Hearth & Mill publishes contemporary art books and comics—made with care, in close collaboration with artists and authors. Discover our catalog in the shop." then "Distribution: all our books are distributed by BDLX (Les Lettres Bleues), please refer to them about any inquiery and availability. For Asia, please refer to DPX. For any assistance regarding direct orders, please contact us at hello@hearthmilllab.example".
2. "Introducing" / "Zélie: Interview" — "To accompany the release of the book, we spoke with Zelie about his relationship to travel, what led him to develop the world of Calorvia, and what he brings into this imaginary universe. Here is the full interview:" — button "Read interview".
3. "HEARTH & MILL FAIRS" — "September 26: we’re up to lots of fairs for the upcoming months! Here is the list: Paper Hours (Amsterdam), NYPF (New York), Forma Bolla (Lisle), Overprint (Lisle), UK19 (Seoul), CPBF (Cairo), Livre Junior (Montval), TPBF (Tokyo). Info and dates on our Photogram!"
4. "HEARTH & MILL PRINTWORKS TM" — "Introducing PrintWorks — our new line of clothing and objects born from the studio: minimal silhouettes, durable materials, and artist-led graphics, responsibly made in Europe in limited runs, designed for daily use and carrying the Hearth & Mill spirit beyond the page." then "For wholesales, please contact us at hello@hearthmilllab.example".

## §6 Confidens Series
Heading "Confidens Series". Grid: "Passages, Collection Confidens" — Marin Calvet — €22,50; "Passages A4" — Marin Calvet — €20,00; "Another Green World, Collection Confidens" — Paul Laverne — €22,50; "Chantonnements, Collections Confidens" — Gaston Pichard — €22,50.

## §7 Magazine block, wordmark, footer, pop-up
- No heading. Wide panel of rainbow-coloured book covers. Copy "During our Autumn 2025 Asian tour for three fairs in Singapore, Seoul and Tokyo, we were interviewed for an article in the Japanese magazine Quill, available in three languages" — link "Read more".
- Giant blue asterisk "Hearth & Mill" mark.
- Footer: left "Terms and conditions", "Legal notice", "Credits", "Privacy policy", "Cookies preferences", "© Hearth & Mill Lab 2025"; centre "Hearth & Mill is a publishing house and a risograph studio based in Lisle, Valdoria", "Publishing contact: hello@hearthmilllab.example", "For deliveries and wholesale: hello@hearthmilllab.example", "Telephone: +00 1 55 01 23 45", "Design by Now and Then Studio - Development and integration by M.Code"; right "We are open to public on appointments from Monday to Thursday, from 9:00 to 19:00.", "4a Cour des Lavandes, 00010 Lisle, Valdoria"; "Back to top".
- Pop-up (native dialog look, backdrop rgba(0,0,0,.6)): "Help us make our 2027 catalogue" — "Our crowdfunding campaign is live on Fundloom! Support our 2027 catalogue, the launch of our 2027 calendar and the books to come." — button "Support us on Fundloom" — "×" top right.

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Images fade in after grey placeholders | load | .6s cubic-bezier(0,0,.3,1) | verified |
| 2 | Crowdfunding pop-up opens with dim backdrop | first scroll | .3s ease-out | verified |
| 3 | Page behind the open pop-up does not scroll | scroll | — | verified |
| 4 | Product card hover (image fade) | hover | .5s ease | from CSS |
| 5 | Nav, search, cart, language | click | — | not verified — do not build |
| 6 | Loader, cookie dialog | — | — | not present |

## Responsive
Breakpoints 750px and 990px. Product grid 4 columns desktop, 2 under 990px; footer stacks under 750px.

## What Does Not Exist
No loader, no cookie dialog, no sticky header, no statistics or counters, no reviews.

## Build
One `index.html`, inline CSS and JS: gradient panels, two product grids, editorial blocks, footer, pop-up opened on first scroll with scroll lock and close.

## Verify
- Order: announcement, header, hero, intro, Latest grid, about, interview, fairs, PrintWorks, Confidens grid, magazine, wordmark, footer.
- All 12 prices exactly as listed; no external requests.

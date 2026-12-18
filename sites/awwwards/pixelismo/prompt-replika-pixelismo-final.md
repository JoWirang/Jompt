# Monochrome Press Co — Web Agency WebGL Hub (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds single-viewport 3D agency hubs with a central tilting card and a scroll-driven works carousel.

## Goal
Build a 1:1 replica of Monochrome Press Co (fictional, https://monochromepressco.example), a web agency in Valdora for branding, websites, e-commerce and immersive digital experiences. One `index.html` with the home hub, an About view and the 404 view. Copy verbatim; most of the source copy is Italian and stays Italian, the hero line is English.

## Rules
- Copy text verbatim, including Italian labels ("SCRIVICI", "Caricamento esperienza", "TORNA ALLA HOME").
- Light grey page, black ink, pills and central card, white "MENU" pill and "ENTER" circle; 3D accents in bright blue, glossy yellow, purple and green. Hex values are estimates.
- Tight bold sans-serif for headings, smaller sans for tags. Generic font stacks only.
- 3D objects (headphones, yellow hand, blue key, purple balloon dog) and project images are CSS placeholders. No WebGL libraries, no `<video>`, no external resources.
- The source has a loader; keep it. No prices anywhere.

---

# Replica Specification

## §1 Identity
Monochrome Press Co, web agency / WebGL hub. Page title "Monochrome Press Co". Observed on desktop 1919×998.

## §2 Header
Logo "Monochrome Press Co" (stylised X) top left; black pill "SCRIVICI" and white pill "MENU" top right; small green keyhole icon bottom right. Persistent on every view.

## §3 Loader
Black screen, "Caricamento esperienza", counter climbing from 056 to 100, thin progress bar.

## §4 Hero
H3 "When ordinary isn’t enough, we make pixels work harder." H1 "Web agency a Valdora per branding, siti web, e-commerce ed esperienze digitali immersive." The same line repeats bottom left.

## §5 Central 3D card
Black card on the grey page, label "WORKS" then "ABOUT", white circle "ENTER". Preview "Anteprima Works": "BRANDING & GRAPHIC DESIGN", "WEB DESIGN & UX / UI / SEO", "E-COMMERCE". Clicking ENTER grows the card to full screen and opens About.

## §6 Works carousel
Cards slide with scroll: "ORVEA" — "SCULPTED LAND" (perfume bottle in mountains, tag "PERFUME 3D / CGI, WEBGL, IMMERSIVE, E-COMMERCE", button "ENTER"); second ORVEA face "PETAL POP"; cycling photo (two riders hugging, race number "101", red/yellow jerseys); hand holding a phone with an AR view over a snowy street. Progress text "Avanzamento verso Works" / "vedi i progetti" / "continua a scrollare".

## §7 Footer row
"© 2026 Monochrome Press Co", links "Privacy", "Cookie".

## §8 About view
H1 "Studio digitale e creativo a Valdora, dove strategia, branding e tecnologia danno forma a progetti che distinguono i brand. E ne amplificano il valore." Method paragraph starting "Partiamo sempre dall’ascolto e dall’analisi di obiettivi, pubblico, mercato e contesto. Definiamo una strategia chiara e misurabile…". Services "01 BRAND STRATEGY", "02 BRANDING", "03 SITI WEB", "04 WEBGL".

## §9 404 view
Black grid background with the same 3D objects, "404 - PAGE NOT FOUND :(", link "TORNA ALLA HOME". No header or footer.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader | Counter 056 → 100, bar fills | Verified | not timed; use 1.6 s |
| 2 | Idle / pointer | Central card | Tilt and slow rotation | Verified | not timed |
| 3 | Click ENTER | Central card | Scale to full screen, then About | Verified | not timed; use 0.8 s |
| 4 | Scroll | Works cards | Slide past, outlines cross | Verified | scroll-linked |
| 5 | Scroll | Line-art background | Expands | Verified | scroll-linked |

## Responsive
Desktop only observed; scale the card and stack text under 900px.

## What Does Not Exist
No prices, no /pricing, /about, /blog, /contact or /careers pages (all 404), no video, no timed carousel, no pop-up. The cookie notice was closed and is not rebuilt.

## Build
One self-contained `index.html`, inline CSS/JS, `prefers-reduced-motion` respected.

## Verify
Copy verbatim, no external requests, ENTER opens About, 404 view has "TORNA ALLA HOME".

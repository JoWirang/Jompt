# Klara Holm West — Design & Brand Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold editorial studio sites: giant extra-bold sans headings, a running ticker, vivid flat colour panels and dense client walls.

## Goal
Build a 1:1 replica of the Klara Holm West site (fictional, https://klaraholmwest.example): a design and brand studio for retail, hospitality, workplace and exhibition spaces. One `index.html`, two views: the home page and the Work page (opened from "SEE WORK", with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including capitals and truncated lines. Truncated lines stop exactly where the source stops; never complete them.
- The three age claims stay as they are: "For over two decades" (intro), "more than 25 years" (ticker), "past 25 years" (Work page). Do not reconcile them.
- Colour and type in words only: white page, black text, bright blue services panel, red/green hero image (load 1) or purple dotted wall (load 2), round blue "EXPLORE" button. Headings: huge extra-bold tight sans-serif; body: lighter serif. Generic font stacks, invented hex values.
- No cookie banner, no prices, no forms, no login. No `<video>`, no external resources. Imagery is CSS / inline SVG placeholders.
- "+ MENU" was never opened: render the button without menu content.

---

# Replica Specification

## §1 Identity
Klara Holm West, design/brand studio, company profile and portfolio. Tab titles "Klara Holm West | Home" and "Klara Holm West | Work". Desktop observed.

## §2 Header
Wordmark "Klara Holm West." (bold serif, top left), button "+ MENU" (top right). Below it a ticker, left edge cut, reading "uilding brands through experience for more than 25 years".

## §3 Hero
Full-bleed interior image with giant white text "THIS IS Klara Holm West". The image changes per load: load 1 a split red and green washroom interior, load 2 a purple dotted wall with green and red ceiling. A round blue button "EXPLORE" floats over it. Small text below: "Select projects from the diverse range we have had the pleasure of delivering over the past 25 years."

## §4 Introduction
"INTRODUCTION" — "For over two decades we've worked with ambitious brands to define and build business through their environments. As experts in retail, hospitality, workplace and exhibition design we bring brands to life in physical spaces and digital experiences alike. It’s the experience that makes the brand, not the other way around."

## §5 Spirit
"Klara Holm West SPIRIT" — "We don’t believe in one-size-fits-all. Our success comes from understanding each client’s unique challenges and ambitions — and creating experiences that connect with their customers in ways that last. We call it the Klara Holm West Spirit. It’s what sets us apart."

## §6 Core Services and Sectors
Bright blue panel. "CORE SERVICES AND SECTORS" — "We have extensive experience across a range of commercial sectors.We offer a complete end-to-end service, from strategy and brand identity through to interiors, digital and" (cut). Giant words "RETAIL", "HOSPITALITY", "WORKPLACE", "EXHIBITION": pale outline in the upper half of the panel, solid dark blue in the lower half.

## §7 Selected Clients
"SELECTED CLIENTS" — dense multi-column wall of 26 names in mixed sizes and weights, some with "SEE PROJECT": Calloway & Finch, The Desk Collective, Ostrel, Ambrose & Son, Stride Quarter, Hanwol, Tavish Moor, Velorun, Corvane, Brackwell, Ashby & Lorne, Penwrights, Tolland & Ray, Varzetti, QMA, Sunnybee, Otto Brenner, Grill Tonic, Essentia, Halloway PR, Marlowe, Ondine, Fellwalk, Saebyeok, Rebound, Qelta.

## §8 Latest Updates
"LATEST UPDATES", link "News & Insights". Items: "NEWS Klara Holm West X MRLW — Marlowe opens first-ever MRLW fragrance pop-up" and "NEW PROJECT DROP — Ashby & Lorne’s Northgate, Elmshire, is now open. Head down to see our new look b" (cut).

## §9 Footer
"INSTAGRAM", "LINKEDIN", "ABOUT", "SERVICES", "WORK", "NEWS & VIEWS", "CONTACT", "TERMS & CONDITIONS", "SITE BY", "OKV", "+", "TA". Vertical spaced text "F E A T U R E D P R O J E C T S" / "S E E W O R K" (the latter opens Work).

## §10 Work page
Pill "FEATURED PROJECTS" top centre, "+ MENU". Giant "THE WORK", subtext "Select projects from the diverse range we have had the pleasure of delivering over the past 25 years.", toggle "FEATURED / INDEX", blue circle "EXPLORE". 18 projects (category + name — line):
1. INFRASTRUCTURE BRAND IDENTITY ASHFORD FIELD AIRPORT — Helping a busy airport to embrace and express their difference.
2. RETAIL HANWOL SEOHA — Creating a retailtainment destination with three floors of fashion retail.
3. HOSPITALITY HEALTH & LEISURE RIDGE CLIFFHOUSE — Building a world class destination from the rock-face up.
4. RETAIL ASHBY & LORNE — Shaping the next chapter of the great British shoe store.
5. RETAIL HOUSE OF ALBION — A bold new department store for the East Coast celebrating Albion heritage, culture and con (cut)
6. HOSPITALITY SUNNYBEE — Refreshing a brand to put a smile at the heart of everything they do.
7. HOSPITALITY BRAND IDENTITY FULLTIME — Fulltime is a sports bar reimagined through a B-movie lens.
8. BRAND IDENTITY HEALTH & LEISURE PRANA — Reframing an ancient ritual for modern life.
9. RETAIL CALLOWAY & FINCH PLAY KINGDOM — Breaking gender stereotypes with an immersive retail wonderland.
10. RETAIL TAVISH MOOR — Translating the founder’s rich and varied ‘out there’ world into the brand’s first flagsh (cut)
11. HOSPITALITY SOCIAL GAMING REBOUND RIVERSIDE — Staying ahead of the game by playing to sporting origins.
12. RETAIL STRIDE QUARTER — The world’s biggest shoe store, in the world’s mega mall.
13. SOCIAL GAMING HOSPITALITY PUTTWELL CRAZY GOLF — Kaleidoscopic. Luminous. Surreal. Crazy golf just got crazier!
14. EXHIBITION RETAIL HERITAGE BRACKWELL — Bringing seasonal brand campaigns to life at the continent's largest, leading fashion fairs.
15. BEAUTY RETAIL ESSENTIA — Making the exceptional accessible.
16. WORKPLACE MERIDIAN SQUARE — Redefining office space with a design-led approach.
17. RETAIL HERITAGE AMBROSE & SON — An interior befitting the craftsmanship of exquisitely made products.
18. HEALTH & LEISURE BRAND IDENTITY K_FIT — A complete end-to-end service for the next generation smart gym in the Gulf.
Button "THE INDEX" at the foot.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Reload | Hero image | Alternates load 1 / load 2 image | Verified | not recorded |
| 2 | Load | Header ticker | Horizontal loop | Verified | not recorded; use 30 s linear |
| 3 | Scroll | Project images, section headings | Slide/reveal in | Verified | not recorded; use 0.8 s cubic-bezier(.14,1,.34,1) |
| 4 | Scroll | Service words | Outline to solid dark blue fill | Verified | not recorded |
| 5 | Click | "SEE WORK" | Opens Work page | Verified | — |
| 6 | Click | "+ MENU", "EXPLORE", "SEE PROJECT", toggle, "THE INDEX", news links, footer links | Unknown | Not observed | — |

## Responsive
Desktop only observed. Under 1024px stack the client wall into two columns and scale headings with vw.

## What Does Not Exist
Cookie banner, prices, forms, cart, login, menu contents, completions of the cut lines.

## Build
One `index.html`, inline CSS/JS. Hash or class toggle between Home and Work. Random hero variant per load. IntersectionObserver for reveals and the service-word fill. `prefers-reduced-motion` stops the ticker and reveals.

## Verify
- All copy verbatim, the five cut lines stop where they stop, the 26 clients and 18 projects are present.
- Ticker loops, hero alternates between loads, Work view opens from "S E E W O R K" and returns.
- No `<video>`, no external requests, no cookie banner.

# Loom & Field Nine — Artist / Designer Portfolio with Shop (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds artist portfolios where a single full-screen artwork slideshow is the whole homepage.

## Goal
Build a 1:1 replica of the Loom & Field Nine homepage (loomfieldnine.example), the fictional practice of Cal Ardent, an artist, graphic designer and creative director based in Lakeport, working since 2004. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Other pages (Selected Work, Archive, About, Contact, Subscribe, Shop, 404) are documented below for reference.

## Rules
- Copy is verbatim; invent nothing. The homepage has no headline, subtext or hero button.
- Colours: near-black `#0f0f0f` first render and default background, accent red-orange `#ff3812`, olive `#6c873f`, ochre `#978145`, white; cream and white available through the background controls. 404 pages are plain white.
- Type: a blackletter-style wordmark (draw it with a heavy serif or SVG, not a font file) and a neutral sans-serif elsewhere (most common sizes 14–17px); all-caps section headings. Generic stacks only.
- Artwork is CSS / inline SVG: a black circle with a rainbow rim that rotates, and a two-page orange spread of dense chrome-machine collage.
- Background controls are functional: body `transition: background-color .4s`; dot hover scale 1.25 over .15s; link hover .15s.
- No loader, cookie banner, pop-up, video, counters, visible carousel controls, or text scramble effects.
- Respect `prefers-reduced-motion` (stop the ring and the slideshow).

---

# Replica Specification

## §1 Identity
Site "Loom & Field Nine". Tab title "Cal Ardent – Lakeport Artist & Designer | Loom & Field Nine", later "☞ Loom & Field Nine". Multi-page site with an external shop.

## §2 Header
One row: left the "Loom & Field Nine" blackletter logo image; centre "hello@loomfieldnine.example" and "IG @loomfieldnine"; right "Selected Work – Archive – About – Shop↗".

## §3 Hero Slideshow
Full-screen artwork slideshow, three slides, auto-advancing with a fade and no visible controls. Every slide's link / alt text: "Work by Cal Ardent, Lakeport artist and designer". Slides link to /city-hoops-last-season, /eternal-reference-zine-1 and /business-weekly-sports-cover. Behind the artwork a large rainbow ring rotates. The homepage is one fixed viewport; nothing below.

## §4 Footer Controls
Bottom left: "Black background", "Cream background", "White background", "Pick any background color" (colour well showing "#0f0f0f"). Bottom right: "SUBSCRIBE".

## §5 Selected Work (reference)
27 linked entries; 14 verified: "MATERIALS 001", "Cardstock Project 100", "Ironstring - 2026 Expansion Packs Zine", "Portrayal of Guilt", "PALMS - S/T", "Lyle Fennick - ‘Food & Liquor‘", "City League x Hopworth", "Milo Garrow - ‘Overstep’", "Eternal Reference — Zine 2", "City Hoops - The Last Season", "Business Weekly Sports Cover", "Desktop OS 7", "Courtline 23Engineered", "IMAGINED WRECKAGE Catalog".

## §6 Archive (reference)
Diagonal red strip "ARCHIVE (2004-2024)" repeated, moving with scroll. Verified entries: "The Rumble Lakeport", "Trackside Racing", "Driftwood SS2021", "Daily Times - Poems of Gratitude", "SOLAR Footwear", "Sports Monthly Magazine", "WEEK Magazine", "City Hoops NFT Collection".

## §7 About (reference)
"ABOUT": Loom & Field Nine is Cal Ardent's Lakeport-based practice as an artist, graphic designer, and creative director; work since 2004 on record covers, magazines, billboards, athletes' backs, and computer desktops; co-founder of "THE BRILLIANCE!" in 2005 with two collaborators. "PREVIOUSLY": "Design Director @ Northgate Agency (2015–2018)", "Group Creative Director @ Fieldhouse Marketing (2019–2021)". "CURRENTLY": "Creative Director @ Ironstring Music (2024–Present)". "SELECTED CLIENTS": a list of nineteen fictional brands. "SELECTED APPEARANCES" (list not recorded). "SELECTED PRESS": nine fictional publications. "CONTACT": "E hello@loomfieldnine.example", "IG @loomfieldnine", "X @loomfieldnine". Commissions: "Available for select projects, commissions, talks, and creative consulting."

## §8 Contact, Subscribe, 404 (reference)
/contact: header and footer controls only, empty black body, no form. /subscribe-page: "Occasional emails. New work & shop updates.", required "Email address", "SUBSCRIBE". /pricing, /blog, /careers: plain white page with only "Page not found.".

## §9 Shop (reference)
Header "Log in", "Cart". Nine products: "MATERIALS 001 —Layered File Pack" $30.00; "MATERIALS 001.1 FREE SAMPLER —Layered File Pack" $0.00; "ETERNAL REFERENCE — Zine 2 (Ltd Ed.)" from $40.00; "ETERNAL REFERENCE — Zines 1 & 2 Bundle" sale from $70.00 (regular $75.00); "ETERNAL REFERENCE — Zine 1 (Second Edition)" from $35.00; "ETERNAL REFERENCE — Zine 1 (Ltd. Ed.)" SOLD OUT from $50.00; "IMAGINED WRECKAGE — [Special Edition Signed Book & Print]" SOLD OUT $120.00; "IMAGINED WRECKAGE — [Regular Edition Book]" SOLD OUT $65.00; "Surface Threat —[Original Artwork]" SOLD OUT $1,600.00. Footer "Subscribe For Early Access + $5 Off Your First Order", "Email", "Subscribe", policy links, "© 2026,".

## §8A Motion Table
| # | Movement | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Homepage slideshow auto-advances (fade) | Load | Verified | source attributes: autoplay delay 0.1, transition speed 0, fade |
| 2 | Rainbow ring rotates behind the artwork | Load | Verified | not recorded |
| 3 | "ARCHIVE (2004-2024)" strip moves with scroll | Scroll | Verified | scroll-linked |
| 4 | Link, subscribe and product hover | Hover | Not tested | .15s (source CSS) |
| 5 | Background dot hover | Hover | Not tested | .15s, scale 1.25 |
| 6 | Background colour change | Click control | Not clicked | .4s |
| 7 | Loader, counter, carousel controls, video, scramble text, pop-up, page transitions | — | Do not exist | — |

## Responsive
Desktop only observed; mobile and tablet not verified. Source breakpoint at 700px.

## What Does Not Exist
No homepage headline or button, no sections below the hero, no loader, no video, no cookie banner or modal, no contact form, no pricing.

## Build
One `index.html`: header, slideshow with rotating ring, functional background controls, SUBSCRIBE link.

## Verify
- Black first render, three artworks fading in turn, ring rotating, no controls.
- The four background controls change the page colour over .4s.
- No external requests, no `<video>`.

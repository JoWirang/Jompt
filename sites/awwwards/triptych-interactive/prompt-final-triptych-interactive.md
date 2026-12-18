# Pica Collective House — Digital Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds confident, playful agency sites: cream canvas, magenta/purple accents, a floating translucent header and stacked process cards.

## Goal
Build a 1:1 replica of the Pica Collective House homepage (`https://picacollectivehouse.example`), a fictional digital agency (web, AI, interactive 3D) based in the fictional city of Ridgeport. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`: the showreel and city footage become labelled animated panels).

## Rules
- Colours: canvas charcoal `#343434`, bone/cream `#F8F5EE`, white `#FFFFFF`, purple `#AF00F1`, magenta `#D900FF`, lilac `#E29FEB`, mocha `#D1CEC9`, scrim `#252525`. Process and contact cards use a magenta→purple gradient; the CTA has a soft purple/pink blur glow.
- Type (generic stacks): big bold display sans headings (H1 clamp up to ~100px), uppercase monospace nav ("WORK", "SERVICES", "ABOUT", "INSIGHTS"), small uppercase sans eyebrows.
- The only price is "from $300 a month" (write "$", no three-letter currency code).
- No cookie dialog, newsletter popup or chat widget. No homepage loader. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "Pica Collective House". Blog is labelled "INSIGHTS". Subpages (about, contact, careers) show a dark charcoal loader with a pale quarter-circle and a white percentage counter; the homepage has none.

## §2 Header
Fixed floating pill, almost full width (max 1800px, 72px tall, rounded bottom 16px), translucent with backdrop blur; its tint follows the content behind (pale over cream, dark over dark sections, purple over purple images), transition 500ms. Logo left, mono nav "WORK", "SERVICES", "ABOUT", "INSIGHTS" with 300ms underline hover.

## §3 Hero
Eyebrow "Pica Collective House"; H1 "Complex design, web and interactive solutions experts" (staggered word rise 0.7s cubic-bezier(.22,1,.36,1)); button "View Our Work ↗"; round play button "PRESS PLAY — YOU KNOW YOU WANT TO —". Showreel panel cycling scenes: isometric 3D city "Welcome to Main Street", a light-blue 3D circuit chip, a colourful voxel game world with "2/5" and a coin counter.

## §4 Intro
H2 "We make the complex simple."; "We help bring your mission to life through digital platforms, interactive storytelling, and AI-powered experiences that make a real difference."; team photo panel; service rows with "+" expanders: Website Design ("Bespoke, brand-led sites that are fast, accessible, and built to convert."), Platform Development, UI/UX Design, AI Strategy & Development, App Building; link "What is a Pica Collective House anyway?".

## §5 Industries and brands
"Industries We Serve": ADVERTISING AGENCIES, GOVERNMENT & MUNICIPAL, FINANCIAL INSTITUTIONS, REAL ESTATE & GIS, MUSEUMS & EDUCATION, MANUFACTURING & INDUSTRIAL, NON-PROFIT ORGANIZATIONS, HEALTHCARE; "View All". "Brands We've Served" (text logos): The Meridian, Federal Safety Bureau, VPB, Puzzlebox Labs, Cardwise, Metaverse Co, Nimbus Systems, Summit Line, Lumora Electric, Restorall, Deckwright, Autovolk.

## §6 What We Do (accordion)
Strategy open by default (purple rough-draft meetup photo; SKILLSET: Team & Stakeholder Feedback, Customer Analysis / Persona Development, Market Review / Competitive Analysis, AI Integration & Efficiency Analysis, Analytics Performance Analysis, Technical Analysis, Design Analysis & Direction, Product Roadmap Assistance). Design, Development, Platforms collapsed.

## §7 Our Projects (5 large cards)
Summit Line ("Using mobile AR, we brought immersive life to a record-breaking ski descent."); Riverbend Public Power Association (water rushing through a hydroelectric dam); Harbor State Museum of Art (samurai armour in a gallery, interactive touchscreen game); Valley Power Board ("Can the most advanced utility and ISP company also be a great neighbor?"); Nimbus City In The Cloud.

## §8 Our Process (stacked cards that overlap on scroll, 0.5s rise)
01 "Ask The Right Questions" (Discovery, magenta/purple); 02 "Design Collaboratively" (Design, magenta); 03 "Develop Efficiently" (Development, charcoal); 04 "Communicate Relentlessly" (Communication, white).

## §9 Event, goods, city, insights
Event: "PAST EVENT · Pica Collective House SESSIONS", H2 "Rebuild", "Leaders compared notes on where AI saves effort…", "Rebuild is the third session of The Pica Collective House Sessions, our three-part leadership series. It ran 90 minutes…", "OCT 22 / THU / NOON TO 1:30 P.M.", "Pica Collective House HQ / 606 LANTERN AVENUE / RIDGEPORT, WV 00000", "EVENT DETAILS →".
The Goods: "Digital Checklist" ("Download our guide to digital marketing and checklist for 2026.", "Download"); "Website Calculator" ("Want to get a handle on what it would cost to build your next web project? We have a calculator for that.", "See The Cost"); "Affordability" ("A website redesign at a reasonable cost? Built, hosted and kept current from $300 a month, with nothing up front.", "Get Yours").
City: dark panel, H2 "Proudly located in Ridgeport, WV", credit "FOOTAGE BY @LOCALFILMER" (dark labelled panel).
Insights: "Notes from a room of AI power users" (NOVEMBER 3, 2026; AI, STRATEGY); "How to choose an AI platform" (OCTOBER 16, 2026; AI, DEVELOPMENT); "What AI did to website costs" (OCTOBER 6, 2026; AI, STRATEGY); "View All Articles".

## §10 CTA and footer
Pale card "HAVE AN IDEA? / Let's build something." with black "Start a project →" and outline "Get an estimate", huge pale background letters and a purple/pink blur glow. Cream 4-column footer: brand (logo, rotating film-style quote e.g. "FAST IS FINE. ACCURACY IS FINAL." / SKYLINE ACE, socials Prolink, Photogram, X, Longform, Portfolion, Shotboard, "What is a Pica Collective House?"); STUDIO (Work, Services, About, Insights); CONNECT (Contact, Events, Careers, Get an Estimate); OTHER (Industries, Website Calculator, Ridgeport, Privacy Policy). Bottom bar "© 2026 Pica Collective House. ALL RIGHTS RESERVED.", "Add as a preferred source", "COMPLEX MADE SIMPLE.", marquee 26s linear.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Header pill tint follows content | Scroll | 500ms | Verified |
| 2 | Showreel scene change | Auto | scene timing not measured | Verified |
| 3 | Section headings blur → sharp | Scroll | 0.8–0.9s cubic-bezier(.22,1,.36,1) | Verified |
| 4 | Process cards stack/overlap | Scroll | 0.5s, stagger .2s | Verified |
| 5 | H1 word rise | Load | 0.7s cubic-bezier(.22,1,.36,1) | Measured in CSS |
| 6 | Subpage loader counter | Subpage load | 900–1000ms lift | Verified (subpages only) |
| 7 | CTA glow motion | — | — | Not verified — keep still |
| 8 | Cookie dialog, popup, chat | — | — | Do not exist |

## Responsive
Desktop 1919×998 observed. Breakpoints 480/768/992/1280/1440: 2→1 columns, process cards full width.

## What Does Not Exist
No cookie dialog, newsletter popup, chat widget, homepage loader, real video, or footer address/email/phone.

## Build
One `index.html`, inline CSS/JS, CSS/SVG imagery, generic fonts, links `#` or `.example`.

## Verify
Header tint changes, showreel panel cycles, headings sharpen on scroll, process cards stack, "$300" is the only price.

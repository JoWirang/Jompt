# Forma Lab 86 — Branding Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds very minimal, typographic agency sites exactly as observed: white space, a huge serif wordmark, tiny sans-serif details.

## Goal
Build a 1:1 replica of Forma Lab 86 (formalab86.example), a fictional "Global Creative Office" in London and New York. One `index.html` with two views: the home page and About (hash route `#/about`, reached from "Our Philosophy"; title "About — Forma Lab 86 — Global Creative Office"). English copy verbatim.

## Rules
- Copy text verbatim, including "HOSIPITALITY" [sic] in the snap labels (elsewhere "Hospitality").
- Truncated texts end where observed with "..." and are not completed.
- Colours in words: plain white page, black text, a pale light-grey showreel box. Fonts: large elegant high-contrast serif for the wordmark and headings, small sans for footer and CTAs. Generic stacks only.
- The search and navigation toggles were never opened: render the icons only.
- The cookie dialog was rejected and is not built.
- Sector snap images never loaded: build full-screen snap panels with the label as text on a soft grey placeholder.
- Only the hero wordmark fade-in is verified; durations are placeholders. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Forma Lab 86", branding agency, offices London and New York.

## §2 Header
Top left round magnifier button ("Search toggle"); centre wordmark "Forma Lab 86"; top right hamburger ("Navigation toggle").

## §3 Hero
White page. Small centred serif "A Global Creative Office" above a very large black serif wordmark stacked on two lines: "Forma Lab 86" / "Forma Lab 86". The wordmark fades in after a brief blank moment.

## §4 Snap panels
Eight full-screen panels: "BEAUTY", "TASTE", "INNOVATION", "HOSIPITALITY", "MT_ANNA&BENEDIKT", "PLACE", "DESIGN", "CULTURE" (placeholders).

## §5 Call to action
"A Global Creative Office" / "Have an idea? Let's talk about it." / "Our Philosophy" / "We are looking for brilliant people to join us. Explore the People section to find out more about working at Forma Lab 86." / "People".

## §6 Footer
"A Global Creative Office"; "1 Orchard Ln." "LONDON" and "18 Linden St." "NEW YORK", each with a live clock "00:00:00"; "Proudly part of" "Northwind Group Website"; "Ask a Question", "Share a Brief", "The New Standard", "Newsletter"; toggles "Social" (Instagram, LinkedIn), "Legal" (Privacy & Data, Cookies, Responsible Disclosure), "Policies" (Client Privacy, Supplier Privacy, Recruitment Privacy). No copyright line.

## §7 About view
1. Heading: "Forma Lab 86 is a global creative office based in London and New York, driven by an obsession with intelligent creativity."
2. Showreel: pale grey box with a centred pill "Jump to" and a small down chevron.
3. Text: "We see creativity and compassion as essential tools in building a world we want to be a part of, believing design has the power to change the way people think, feel, and behave." then "As a collective of thinkers and makers, we use these tools to give intelligent ideas their most compe..."
4. Sectors: Beauty, Culture, Design, Fashion, Innovation, Hospitality, Place, Taste, each with "View <Sector>".
5. Services: Strategy, Brand Creation, Communications, Production; items "Research & Insights", "Architecture", "Brand Platform", "Positioning & Narrative", "Verbal Identity & Copywriting", "Naming", "Sustainability Strategy", "Visual Identity", "Graphic Charter", "Packaging & Product", "Bespoke Typography", "Editorial & Print Design", "Digital Experience Design", "Global Toolkits & Governance", "Brand Planning", "Communication Platform & Strategy", "Experiential & Activations", "Image & Art Direction", "Campaign & Content Creation", "AI-Briefs & Agents", "AI-Powered Asset Creation", "Photo Production", "Print Production", "3D Visualisations", "Industrial Prototyping".
6. Clients (fictional stand-ins, in order): Stridewell, Harbourmore, Runbrook, Chanteval, Maison Celeste, Corvia, Dalvora, Rossi & Bellandi, Design Coastline, Elise Laurent, Five Horizons, Glenmora, Hallmont, Linden Gallery, Lumeré, MVLH Group, Maison Moreau, Marbury Hotel Group, Lotus Meridian, Coastline Design District, MoCA North, Copper Shoulder, Blank Technologies, Nordtimber, Peter Smythe, Pinboardly, Velora, Ashwood, SKVA, Stella Marlowe, Sunweave, The Media Desk, Tom Dalton, Regent Crest Hotel Group.
7. Awards: "We don't chase awards, but we're always honoured when our work is recognised." Rows: Design Futures Award — Best Design — Fieldly; PackWorks Awards — Best CBD Brand — Juniper; Craft&Ad Black Pencil — Best Identity — G.R Paperworks; Craft&Ad Pencil — Best Campaign — Fieldly.
8. Locations: London — "1 Orchard Lane, London, E0 0AA"; New York — "18 Linden Street, New York, NY 00000"; clocks "00:00:00".
9. Careers: "We're looking for people who are naturally inquisitive, excel at collaboration, and can reduce compl..." / "See People".
10. Work nav: "View Beauty projects" … "View Culture projects", "All Work". Same footer.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero wordmark fade/slide in | load | verified | not recorded |
| 2 | Sector images fade/rise | scroll | not observed | not recorded |
| 3 | Snap transitions | scroll | not observed | not recorded |
| 4 | Showreel load/play | load | not observed | — |
| 5 | Footer clocks ticking | time | not observed | — |

## Responsive
Not verified. Keep one centred column; scale the wordmark with viewport width.

## What Does Not Exist
Visible sector images, menu contents, search panel, forms, login, prices, copyright year.

## Build
One `index.html`, inline CSS/JS, hash routing, CSS scroll-snap panels with text placeholders.

## Verify
Wordmark stacked twice; eight snap labels including "HOSIPITALITY"; About sections in order; truncations kept; no external requests.

# Folio Essays — Coffee Heritage Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial brand-storytelling sites: dark coffee tones, mixed-scale condensed headlines and looping photo strips.

## Goal
Build a 1:1 replica of Folio Essays, a fictional coffee house from Northmere. One `index.html` with the long home view and hash views `#/products` and `#/about`. English copy verbatim.

## Rules
- Copy text, casing and spelling exactly: "SINCE 1961,", "LOTE CHÁVENA", "Timor Lorosae", "ATELIÊ".
- Keep article dates as "2026-01-13", "2025-05-06", "2025-02-13" and the numbers "000 20 06 44", "000 20 41 10".
- Keep both origin strips' different orders; do not unify them.
- No hero CTA, no carousel arrows or dots, no loader, no cookie banner, no newsletter.
- Timeline items are clickable but their details were not recorded; never invent them, nor quiz questions.
- Show all photos as labelled image placeholders; no video or audio tags; generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Folio Essays — https://folioessays.example. "Discover Folio Essays: six decades of Northmerian coffee heritage, culture, sustainability and experience…" Site of the Day 13 Nov 2026, 7.33/10; Developer Award 7.79/10. By Mosaicworks.

## §2 Look
Ground #35221A (published), cream #F2E8D5 display type, red #E30613 triangle mark, sage #A9BC9B lines. Condensed bold uppercase with deliberately mixed sizes; serif italic for "The house of coffee"; rounded pills and soft image corners.

## §3 Header (sticky pill)
Left: "≈" sound pill, "Folio Essays", "COFFEE CULTURE", "PRODUCTS". Centre: red triangle mark. Right: "BUSINESS SOLUTIONS", "SUSTAINABILITY", "JOURNAL", "EN". Hovering a link darkens its pill.

## §4 Hero
Three still slides that cross-fade about every 5 seconds, with a progress line under the active thumbnail "01" "02" "03": "Folio, coffee with heart." / "The first Northmerian coffee." / "There is a lot of Northmere in Folio." H1 "Folio, coffee with heart.", line "The house of coffee".

## §5 Origins strip
LOTE CHÁVENA, ROAST NORTHMERE, COLOMBIA, TIMOR, CUBA, VIETNAM, BRAZIL, ANGOLA, ETHIOPIA, BIO.

## §6 History
"SINCE 1961," small / "COFFEE" huge / "THAT" small / "AWAKENS STORIES" huge. "Folio Essays was born in Vila Serena from a family's dream…" Pill "History of Folio →". Timeline: "Folio cups: a porcelain heritage"; "The calendar craze"; "The creation of the Dromo brand"; "The official coffee of Expo'Mar"; "Wake up every day with Afonso Vale"; "Folio Foundation"; "A café for Timor Lorosae"; "The sugar packets"; "The birth of the children Rui and Clara"; "Innovation through Folio Q Lift"; "1986 — Start of activity in Spain".

## §7 Journey
"THE" / "JOURNEY" / "OF" / "COFFEE" (mixed scale). Chapters "Origins", "Roast", "Blend", "Tasting". "Coffee begins at the origin, finds its soul in the roast, its balance in the blend, and its fullest expression in tasting" (the last words are reconstructed). Link "The Coffee Cycle". A wavy sage line with circular icon nodes and a dashed arc draws on scroll.

## §8 Portraits and magazine
A strip of 12 portraits with no captions. Then "F DE FOLIO": a grid of 12 images (red coffee machine, musicians, signed shirt, woman with basket, stone bridge, vineyard, French press, pastry stall, contest poster, signed barrel, framed portrait, one more), no captions.

## §9 Culture, origin images, quiz
"The Culture of Coffee": cards "Coffee Science Centre" and "Barista Academy", each "Explore". Strip: Colombia, Vietnam, Chávena, Brazil, Timor, Angola, Cuba, Roast Northmere, Ethiopia (repeated). "Folio Quiz — What is your coffee profile?" / "From intensity to balance, find out what flavours best suit your taste." / "Start Quiz". Image of a kraft bag "THE IMPOSSIBLE COFFEE".

## §10 Journal and sustainability
"The Coffee Journal — Stories of people, culture, and places through the lens of coffee", "Explore". Cards: "Folio House on Tour from north to south" (2026-01-13); "Folio Essays launches a range with exclusive Greencanopy Alliance certification for the Horeca channel" (2025-05-06); "Gala Dinner Coffee of the Guia Estrela Northmere is Folio" (2025-02-13). Then "SUSTAINABILITY" / "POSITIVE IMPACT FROM THE ORIGIN TO THE CUP", link "Sustainability", over a monochrome image of three smiling women with farm tools. Giant moving headings "THE AZURE ISLES COFFEE" / "THE FIRST NORTHMERIAN COFFEE".

## §11 Footer
Columns "Folio Essays", "COFFEE CULTURE", "PRODUCTS", "BUSINESS SOLUTIONS", "SUSTAINABILITY", "JOURNAL", "F DE FOLIO", "QUIZ". "EMAIL hello@folioessays.example", "CUSTOMER SUPPORT 000 20 06 44", "TECHNICAL SUPPORT 000 20 41 10". "Facebook", "Instagram", "YouTube", "LinkedIn", "Online Store Folio House", "Recruitment", "Press Centre". "2026 © Folio Essays". "ELECTRONIC COMPLAINTS BOOK", "ETHICS AND CONDUCT CHANNEL", "PRIVACY POLICY", "TERMS AND CONDITIONS", "COOKIE POLICY". "MADE BY ATELIÊ". Button "Mute background music".

## §12 Other views
Products: "FOLIO AT HOME / PRODUCTS", filter pills "GROUND 15 blends", "PODS 2", "BEANS 6", "SOLUBLE 11", "HOT CHOCOLATE 2", pack "SIGNATURE CREMA / INTENSE, COLOMBIA, TIMOR". About: "[Content not captured]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero cross-fade with progress line | auto | verified |
| 2 | Giant heading strip | auto | verified |
| 3 | Journey line draws | scroll | verified |
| 4 | Section reveals and letter-split headings | scroll | verified |
| 5 | Sticky pill header | scroll | verified |
| 6 | Image and origin strips move | auto | unverified (built as slow loops) |
| 7 | Quiz flow, timeline details, music | click | unverified (not built) |

With `prefers-reduced-motion`: no cross-fade, strips still, line already drawn.

## Responsive
Not verified. Under 860px wrap the header into two rows and stack grids.

## What Does Not Exist
Prices, cart, forms, popups, cookie banner, newsletter, login, pagination, search, map, theme toggle, loader.

## Build
One `index.html`, inline CSS and JS, CSS marquees with duplicated tracks, SVG diagram, hash views.

## Verify
- Both strip orders match; the 11 timeline titles are exact.
- No external requests, no media tags.

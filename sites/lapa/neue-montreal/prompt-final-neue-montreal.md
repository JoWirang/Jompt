# Quarry Type Lab — Typeface Microsite "Official Travel Guide" (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds bold, poster-like type-foundry microsites exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the Quarry Type Lab microsite: a promotional site for the fictional typeface "PP Quarry Type Lab" by the fictional foundry Quillbright Type, staged as an "Official Travel Guide" to the fictional city of Harbourvale. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`) with the foundry's product, About, Contact and 404 pages as JS-switched views.

## Rules
- Copy text verbatim; do not paraphrase, shorten, change case or fix typos; do not change numbers or prices. Add no section, page, popup, cookie banner, newsletter, badge or marquee.
- Colours: bright red-orange (about `#F04A2C`) hero and footer, near-black `#1a1a1a` for the loader, Story section, header pill button and footer wordmark, white text on colour, light grey `#ebebeb` / cream `#f0e7d4` neutral sections. Small accents: purple `#6157bd`, pink `#dc3c84`, green `#18bc42`, blue `#4365ff`.
- Type: one generic grotesque sans-serif stack standing in for the typeface; giant black-weight display, wide-tracked small uppercase eyebrows, regular body.
- Photos become labelled CSS blocks. The hero is an automatic image crossfade, not a video.
- The microsite itself shows no price or currency; prices only appear in the product view. Write the configurator subtotal label as "Subtotal" only.
- Measured motion: scroll reveals 400ms cubic-bezier(0.76, 0, 0.24, 1) with 30ms stagger steps; hover transforms 200ms ease-out. Slideshow interval, ring rotation speed and loader length were not recorded: choose natural values (loader about 2 s). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Quarry Type Lab"; logo "NM". A typeface microsite for PP Quarry Type Lab by Quillbright Type, framed as an "Official Travel Guide" to Harbourvale. Not a shop; licences are sold on the foundry product page linked from "Get PP Quarry Type Lab". All other routes (pricing, about, blog, contact, careers) return the same 404 on the microsite.

## §2 Loader
Black screen, then a white "M" ring on black, then the red hero.

## §3 Header
Sticky floating pill. Logo "NM"; centre nav "Story", "In use", "Weights", "Ligatures", "Languages", "Accents", "Variants"; black pill button "Get PP Quarry Type Lab" (opens the product view).

## §4 Hero
Eyebrow "Official Travel Guide". Giant "Quarry Type Lab" over an automatic photo crossfade (city tower with a flag; aerial view of the 1967 world's fair grounds; a highway; a fair crowd). H1 "Everything you need to know to experience PP Quarry Type Lab to its fullest." H2 "Refined, Reworked, Reintroduced." Button "Scroll". Rotating circular ring with the glyph "M" at top right.

## §5 Story
Black section. Heading "Story". Summary text: "PP Quarry Type Lab is a neo-grotesk sans-serif typeface that reflects the design sensibilities of Quarry Type Lab…" Button "Try PP Quarry Type Lab".

## §6 Type Tester
Editable box "Type something…". Tabs "Text" / "Display". Text weights "Thin", "Light", "Book", "Regular", "Medium", "Semibold", "Bold", "+Italics"; Display weights "Hairline" through "Black", "+Italics". Button "Try PP Quarry Type Lab". Functional in the build (original clicks not verified).

## §7 Typeface Evolution
Heading "Typeface Evolution"; range "2018" to "2026". Items: "First Release", "Minor Updates", "Square Punctuations", "V02 Release", "Mono Version", "Squeezed Collection (Off-Type)", "V03 Release" (no per-item years).

## §8 The Universal Font.
Heading "The Universal Font."; sub-heading "From Old Harbourvale to New Harbourvale"; text "Quarry Type Lab is a vibrant city where North American energy meets European charm."

## §9 Must-see Attractions
Heading "Must-see Attractions". 11 cards: "Mount Larkin", "Larkin Plateau", "Museum of Fine Arts", "Theatre Quarter", "Old Harbourvale", "Halloran Market", "Basilica of Saint Wren", "The Sphere", "Gull Island", "Olympic Stadium", "Saint-Leger". Only the first description was recorded: "Rising at the heart of the city, Mount Larkin is Harbourvale's defining landmark." Other cards: "Description not recorded verbatim during observation."

## §10 Display vs Text
Heading "See the difference between display and text"; text "Quarry Type Lab is a contemporary grotesque designed for versatility across sizes."

## §11 Ligatures
Heading "The Art of Letters Coming Together"; text "Where two letters become one." Generic ligature examples, labelled as examples.

## §12 Weights Chart
Heading "Weights Chart". Buttons "Hairline", "Extralight", "Thin", "Light", "Book", "Regular", "Medium", "Semibold", "Bold", "Extrabold", "Black", "Display", "Text". Sample "Jovial Harbourvale fans mix waltz, bringing world's-fair charm to the city." Clicking changes the sample weight.

## §13 Already in Use, Worldwide!
Labels "Languages"; "Language Support (506)". "506 languages, 3.4 billion speakers" ("3.4B people"). Scripts "Latin", "Cyrillic", "Greek", "Arabic". In-use projects: "Office of Atelier Parallel — 7th Anniversary", "Semiprecious", "Coastal Nations Summit", "Summit Year", "Veda", "The Moraine".

## §14 Accents & Diacritics
Heading "Accents & Diacritics"; sub-heading "Every mark, perfectly placed"; summary "Inspired by the multicultural energy of the 1967 world's fair, where 62 nations converged on Quarry Type Lab…"

## §15 Take your ticket
Heading "Take your ticket"; sub-heading "Built for the city, read on the move"; text "From platform signage to pocket-sized tickets, Quarry Type Lab was made for urban life."; "Get from one point, to another!"; "(Square to round dots)".

## §16 Heritage
"Born from the bold visual language of the '67 fair" / "A typeface shaped by the streets and soul of Quarry Type Lab". "Before Quarry Type Lab" / "There was Quarry Type Lab". Headings "Quarry Type Lab Display" and "Quarry Type Lab Text".

## §17 One font fits all.
Heading "One font fits all."; summary "There are also alternative versions: Squeezed tightens the letterforms, while Mono uses fixed-width…"; links "Quarry Type Lab Text", "Quarry Type Lab Mono", "Quarry Type Lab Squeezed", "Quarry Type Lab Display".

## §18 Footer
Red-orange with giant black "Quarry Type Lab" wordmark. Columns "Navigation" (Story, In use, Weights, Ligatures, Languages, Accents, Variants); "Versions of Quarry Type Lab" (Display, Text, Mono, Squeezed); "Quillbright Type" (About us, Our fonts, FAQ, Contact us); "Socials" (Instagram, Twitter, Youtube, Facebook). Bottom: "All rights reserved" / "Quillbright Type" and "Site by" / "Atelier Parallel". No email, phone or year.

## §19 Product View (pricing substitute)
"Try for Free", "Buy Now", "Free to try", "Licenses start at $40". "36 Styles with 1350 Glyphs each", "Including Italics", "Version 3.00", "Latest update: April 2026", "OTF, TTF, WOFF, WOFF2", "Quarry Type Lab is variable". Categories "Cyrillic", "Grotesk", "Sans Serif", "Text", "Variable". Designers Lena Varga, Tomas Ilves; collaborator Atelier Parallel. "1 Choose your font package", default "Complete Collection (36 Styles + Variable including italics - Quarry Type Lab & Quarry Type Lab Text)". Workstation add-ons "1 workstation +$980", "Up to 3 workstations +$2,200", "Up to 5 workstations +$3,200", "Up to 10 workstations +$5,400", "Up to 25 workstations +$10,300", "Up to 50 workstations +$17,100", "Up to 100 workstations +$21,500", "Up to 250 workstations +$26,900"; company size "Up to 10 Employees +$1,960" … "Up to 2500 Employees +$108,000". "Subtotal" $980. "Add to cart →" disabled. One-time licence, no billing toggle.

## §20 About View
"Welcome to Quillbright Type!", "Where the art of typography meets unparalleled craftsmanship.", "Established in 2018 by designer Lena Varga…", "Elevate design through typography.", "A (font) library of excellence.", "Bespoke typography for world-class brands.", "The team makes the dream." Team of 11 fictional names.

## §21 Contact View and 404
Contact: "Get in touch."; "Fill the form below just to say hi or to send us any questions or comments you might have regarding our free-to-try fonts or our commercial licenses."; fields "Enter your name*", "Enter your email*", "Choose a topic*", "Type in your message*"; "Send Message"; "Have you checked our extensive FAQ?" / "See our most frequent answers"; "Email us directly" (hello@quillbright.example). 404: "Page not found", "This page doesn’t exist or has moved.", "Back to home".

## §8A Motion Table
| No. | Motion | Trigger | Duration / Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Hero photo crossfade | Automatic | not recorded | verified |
| 2 | "M" ring rotation | Continuous | not recorded | verified |
| 3 | Sticky pill header | Scroll | — | verified |
| 4 | Section scroll reveal, staggered | Scroll | 400ms cubic-bezier(0.76, 0, 0.24, 1), 0–540ms delays | verified |
| 5 | Loader black → "M" ring → hero | First load | not recorded | verified |
| 6 | Type tester tabs / weights | Click | not recorded | not verified |
| 7 | Weights Chart buttons | Click | not recorded | not verified |
| 8 | Hover on buttons and cards | Hover | 200ms ease-out | not verified |

## Responsive
Only desktop (1919×998) was observed. Fallback: columns shrink, nav wraps, cards stack under 810px.

## What Does Not Exist
No video, no cookie banner or popup, no price on the microsite, no live blog or careers page, no email or phone in the footer, no billing toggle, no loader on 404 pages, no visible "Free Trial" strip, no marquee or animated counter.

## Build
One `index.html`: loader, sticky header, hero crossfade and rotating ring, all homepage sections, footer; product, about, contact and 404 views switched by JS.

## Verify
- All copy verbatim; prices only in the product view; subtotal labelled "Subtotal".
- Type tester and Weights Chart change the sample; hero crossfades; ring rotates (paused under reduced motion).
- No external requests, no `<video>`.

# Clearway Two — Cycling Documentary Story Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds long, editorial, scroll-driven story sites with torn-paper edges, stamp labels and passport-style cards.

## Goal
Build a 1:1 replica of the Clearway Two site (fictional, https://clearwaytwo.example): a documentary about four friends who cycled from Los Angeles to Rio de Janeiro in 2012–13. One `index.html`, one long page. English copy verbatim.

## Rules
- Copy text verbatim; do not change numbers or dates. Do not add sections, pages, buttons, forms, popups, cookie banners or newsletters.
- Video, moving imagery and maps become labelled CSS panels with light CSS motion — never a `<video>` tag. No external resources; generic font stacks only.
- Colours (visual estimates): warm cream paper #F5EEDD, dark navy #14202E, red-orange accent #E8442E, bright yellow #F5C518, gold labels #C9A227, title cream #FFF6E0.
- Type in words: very large heavy slab display for "Clearway Two / RIO"; yellow handwritten script for "The" and "to"; wide-spaced gold small caps for labels; serif body; large thin numerals for stats.
- No prices, currencies, tickets or purchase figures anywhere. No loader, no carousel, no autoplay video, no cookie dialog.
- "CONTACT" in the header is an anchor to "More, and contact", not a separate page.

---

# Replica Specification

## §1 Identity
Clearway Two — cycling documentary / interactive story site, one long page (LA–Rio 2012–13). Observed on desktop 1919×998. The paths /pricing, /about, /blog, /contact, /careers all return a plain white server 404 ("Not Found").

## §2 Header
Pill-shaped bar fixed at top centre: red circular bicycle icon, "TRAILERS", "STORY", "JOURNEY", "FILM", dark pill "CONTACT". A "Skip to the story" link.

## §3 Hero
Full-screen sunset photo of a coastal road (cyclist silhouette right, car, low sun over the sea left), torn cream paper edge at the bottom (labelled panel). Gold caps "LOS ANGELES · RIO DE JANEIRO · 2012–13". Title "Clearway Two" with "The" and "to" in yellow script and the block letters in cream with red and black shadow. Intro: four friends, five by Panama, thirteen countries and ten thousand miles by bicycle, none of them ready, who left anyway. Buttons "Play the trailer 2:17" (red) and "Watch the whole film" (outline).

## §4 Also Showing
"ALSO SHOWING", a static list of four trailer buttons: "2012 The Teaser" "0:50" (made in Los Angeles four months before leaving); "2015 Trailer 3" "1:38" ("Let's just Clearway Two our bikes to Brazil! It's gonna be great!"); "2020 Brothers" "10:33" (ten years later); "2020 The Longest Downhill on Earth" "5:07" (Highway 16 in Peru: 72 miles and 13,388 feet without pedalling, narrated by Bram).

## §5 The Story
"THE STORY", heading "How to cycle to Brazil without really knowing how to cycle, speak Spanish or fix a bicycle". Intro: in autumn 2012 four friends who were not very good at cycling set off on their bikes. Stats: "10,000" "miles, give or take a wrong turn"; "13" "countries, including the one we started in"; "167" "days, door to beach"; "1" "patch kit. It lasted the whole way."; "0" "passport stamps at Tijuana (this was a mistake)"; "3,000" "hours of footage. Sorry."
Sub-sections: "WHAT" (a bike trip; in practice a five-month argument about where to sleep; also a film — guiding question "will this make a good story?"); "WHERE" (down Baja, across mainland Mexico; no road from Panama to Colombia so the bikes were boxed and flown over the jungle; link "Clearway Two it on the map →"; captions "Salar de Uyuni, Bolivia. Day 151." and "The altiplano. Flat for once."); "WHO" (four left Los Angeles, five reached the beach in Rio, the fifth met in a hostel); "WHY" (Arlo and Teo decided at a party, sitting in a bouncy house; Arlo wanted Brazil since a school report on the Amazon; Jules's quote about not being ready); "HOW" (badly at first; Jules's bike broke four times in the first week; most nights they knocked on doors and asked to camp); "AND NOW" (ten years later: some weddings, six kids, other adventures; Arlo in "Brothers (2020)": "I found what I was looking for. My brothers.").

## §6 Who (passports)
Five passport cards headed "PASSPORT · PASAPORTE · PASSAPORTE", portrait placeholder, name, details: Arlo Penrose — "28 (29 by Ecuador)", film-school cinematographer, "Not actually that good at riding bikes. Very good at not stopping.", known for "The ukulele. Deciding things in bouncy houses."; Teo Marsh — from England, filmmaker and co-inventor of the idea, known for "Chocolate milk. Sitting down in the only dog poo for fifty miles, beside Lake Titicaca."; Jules Okafor — "28", from Shelbyville, Indiana, bike "A touring bike with funky handlebars, bought online. It arrived in a box."; Mateo Ruiz — born in Guatemala, raised in Indiana, vet in Seattle, special skills "Spanish. Minor surgery. Dog antibiotics. Pancakes in the shape of bicycles."; Rory "Bram" Bramwell — from Scotland, ex-commando, scuba instructor and guitar-playing wanderer met in a Panama hostel on Christmas Eve, known for "A golden cycling suit. A bicycle called Matilda. 'Fist bumpin' all the way.'" Stamps: "ENTRY LOS ANGELES 01 OCT 2012" and for Bram "FOUND IN A HOSTEL PANAMA DEC 2012".

## §7 A typical day
"5:30 Up, before the heat. Mostly."; "6:00 Four to six hours of riding"; "12:00 Lunch: the cheapest set menu in town"; "13:00 Siesta. Non-negotiable."; "15:00 Back on the bike to wherever we said we'd get to"; "18:00 Revise wherever we said we'd get to"; "19:00 Knock on a door"; "21:00 Asleep, usually somewhere surprising".

## §8 The Journey
"THE JOURNEY", heading "Ten thousand miles in one long scroll". Text: keep scrolling and the map rides with you, from a bouncy house in Los Angeles to a beach in Rio; a list view is offered instead. Controls: "Skip to the film →", "Read it as a list instead →", "Explore freely", compass. Chapter buttons: "CALIFORNIA", "BAJA", "MEXICO", "GUATEMALA", "EL SALVADOR → NICARAGUA", "COSTA RICA & PANAMA", "COLOMBIA", "ECUADOR", "PERU", "BOLIVIA", "BRAZIL". Dark map with red route and moving distance/elevation readout ("Unfolding the map…"). Day cards (only these): "Day 1" ("0 mi", "350 ft"), "Day 5: Beach tacos and a broken crank", "Day 13: A quick jaunt to Cabo", "Day 14", "Days 16–22: Baja", "Day 160: Samba lessons, then the race to Rio", "Day 162: The last week", "Day 166: Life starts now, I guess" ("Ten thousand miles. We rode onto the sand and ran into the sea."). Replicate the inconsistency: on Day 166 the readout shows "8,993 mi" / "100 ft".

## §9 Movie Night / Film
"MOVIE NIGHT", heading "Watch the full film". Text: the whole thing, ninety-seven minutes of sunburn, border crossings and men who should have known better. Field labelled "THE PASSWORD", button "Unlock", button "Need a hint? →". No unlock behaviour.

## §10 More, and contact
"Brothers" — "TEN YEARS LATER", "Play Brothers 10:33"; text asks why a film about cycling across a continent comes with dreamy music and sweeping vistas. Quote from Arlo on the podcast "Long Road Talks", a year after coming home: "Anytime you embark on a significant thing like this, it's because you're either running from something…". "MADE BY": "Marsh Penrose" — Teo Marsh and Arlo Penrose, ten years and a lot of sunscreen later, an award-winning multimedia studio; links "hello@clearwaytwo.example", "(555) 010-3338", "YouTube", "Instagram", "LinkedIn". "VAULTA" — "vaulta.example", the answer to coming home with three thousand hours of footage and no idea where anything was.

## §11 Footer (FINISH)
Golden sunset photo of five friends in silhouette on salt flats reflected in water, yellow "FINISH" stamp (labelled panel). "Thank you for riding along. You did better than we did: you didn't stop in Cabo." Nav "TRAILERS", "STORY", "JOURNEY", "FILM". Small print: "© 2012–2026 Clearway Two · Marsh Penrose. Map data: open terrain tiles and public satellite imagery. No passports were stamped in the making of this website."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Stats | Count up from 0 to final values on entering viewport | Verified | not timed; use 1.2 s |
| 2 | Scroll | Journey map | Route, readout and day cards advance with scroll | Verified | not timed |
| 3 | Load | Hero | Still photo or muted loop (undetermined); replica uses a slow CSS drift | Not verified | — |
| 4 | Click | Trailer / film / chapter buttons | Not clicked during observation | Not verified | — |
| 5 | Load | Film grain texture | Stepped grain | Terminal only | 8 s steps(10) infinite |
| 6 | Hover | Links and buttons | General transition | Terminal only | 0.3 s cubic-bezier(.2,.8,.2,1) |
| 7 | Load | Loader / carousel / autoplay video | Does not exist | Absent | — |

## Responsive
Only desktop 1919×998 was observed. Collapse grids to one column under 900px.

## What Does Not Exist
No prices or purchase figures; no loaded /pricing, /about, /blog, /contact or /careers pages; no separate contact page; no loader, autoplay video or carousel; no day cards beyond the eight listed; no sign-in, checkout or submitted form.

## Build
One self-contained `index.html` with inline CSS and JS, CSS/SVG placeholders for imagery, `prefers-reduced-motion` support.

## Verify
All copy above appears verbatim; stats count up once; Day 166 shows "8,993 mi"; no external requests; no `<video>`.

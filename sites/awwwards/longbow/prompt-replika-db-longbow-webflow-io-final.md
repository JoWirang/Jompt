# Ridgeline Nine — Featherweight Electric Sports Car (1:1 Replica Prompt)

## Role
You are a front-end developer who builds launch sites for low-volume car makers: tall condensed capitals, outline model names, pinned cross-fades and a quiet reservation ladder.

## Goal
Rebuild Ridgeline Nine (ridgelinenine.example), a fictional British maker of an electric sports car, as one `index.html` with two hash-routed views: home and the Speedster reservation page.

## Rules
1. Copy text verbatim, including its contradictions: "Celeritas Levitas" vs "Celeritas levitatis", "0–60" vs "0–62", "VEHICLED", "LIMITED TO 150 LIMITED SPEEDSTERS", "© COPYRIGHT 2025", the "L" before "71".
2. Truncated paragraphs and team roles stop where they were cut; do not complete them.
3. Photos are labelled placeholders. No cookie banner, newsletter, search or forms; reservation buttons only open the reservation view.

---

# Replica Specification

## §1 Colour and type (described)
Dark teal to pale mint loader; dark green-grey forest hero; pale mint, white and black sections; frosted pill header. Very tall narrow bold capitals; widely spaced small capitals; plain small sans body; one slanted script word "by".

## §2 Home
Loader: white archer line mark, ".LOADING". Header: "Ridgeline Nine", "MODELS +".
Hero: car in a forested valley, "THE WORLD'S FIRST FEATHERWEIGHT ELECTRIC SPORTS CAR", giant "Ridgeline Nine" outline then filled, model cards "Speedster" / "Roadster", "1 OF 150", "Reserve Your Speedster +" / "Reserve Your Roadster +".
"FEATHERWEIGHT, ELECTRIC. UNLIKE ANYTHING BEFORE." + "A FEATHERWEIGHT ELECTRIC SPORTS CAR. LIGHTNESS IS NOT A SPECIFICATION; IT IS A DESIGN PHILOSOPHY, ETCHED INTO EVERY LINE OF OUR CARS. IT IS ALSO OUR PURPOSE, OUR FIRST PRINCIPLE, AND OUR OBSESSION."
"Celeritas Levitas", small "Celeritas levitatis", repeated "British Hand-Built Sports Cars".
"01 / 03": "Featherweight electric sports cars hand-built in Britain. Ridgeline Nine cars are defined by their lightness, balancing agility with timeless beauty." "Reserve your Speedster +".
Stats: "0–60 MPH / 3.5 SECONDS", "WEIGHT / 895 KG", "RANGE / UP TO 275 MILES (WLTP)".
Outline words "01 Speedster" / "02 Roadster" pinned and growing.
Pinned ".01 CRAFTSMANSHIP": "At Ridgeline Nine, every curve and every detail is thoughtfully considered — not just for performance but for the pleasure of ownership." ".02 PERFORMANCE": "Ridgeline Nine cars are not built for straight-line speed alone. The thrill of driving comes from a car that feels weightless in your hands — a machine that becomes an extension of you." ".03 DESIGN": "Ridgeline Nine cars are designed with an eye for timelessness. Every detail is considered..."
"Adding Lightness", "THE PURSUIT OF LIGHTNESS": "01. BEAUTY IS BORN FROM PROPORTION" ("The proportions of the Speedster and Roadster were carefully considered to achieve the perfect balance."), "02. Ridgeline Nine CARS ARE LIGHT. THE PURSUIT OF LIGHTNESS IS OBSESSED OVER, FROM EVERY GRAMME TO EVERY CENTIMETRE.", "03. THE POWER OF AN IDEA IS FOUND IN ITS UNADORNED SIMPLICITY.", "04. BEAUTY AT SPEED" ("Beauty at speed. The road. The wind. The car."), "05. NOTHING IS DECORATIVE. EVERYTHING IS EARNED."
"OUR TEAM": "01 Martin Tapley — Co-Founder / Chief Executive ...", "02 Jana Keller — Co-Founder / ...", "03 Dorian Daley — Co-Founder / ...", "04 Declan ...".
"OUR VISION": "A STEADFAST COMMITMENT TO DELIVERING THE ANTIDOTE TO AUTONOMY. A PASSION ANCHORED IN THE IMMUTABLE T..."
Footer: giant "Ridgeline Nine", ".CONTACTS", "L71-75 Fletcher Street, Orchard Market, Ashcombe, AS2 0RN, United Kingdom", "hello@ridgelinenine.example" twice, "Ridgeline Nine Motorcar Company Limited – Company number 00000147", "© COPYRIGHT 2025. POWERED BY CANVASLY", "CLIMATE STATEMENT", "TERMS & CONDITIONS", "PRIVACY POLICY", "MADE IN DIGITAL STEWARDS".

## §3 Speedster page
"Reserve now by selecting your model", giant "RESERVE NOW" over an aerial road photo with a large script "by". "0–62 MPH / 3.5 SECONDS*", "WEIGHT / 895 KG*", "RANGE / 275 WLTP*", "LIMITED / 1 OF 150*", "PRICE / 84,995 £*". "THE PERFORMANCE AND EFFICIENCY FIGURES QUOTED ARE DERIVED FROM SIMULATED AND REAL-WORLD TEST RESULTS" ×4.
".01 Speedster Limited Edition — THE VERY FIRST, 10 NUMBERED EXAMPLES — RESERVATION £125,000"; ".02 Autograph Edition Reservation — LIMITED TO 25 NUMBERED EXAMPLES — RESERVATION £5,000"; ".03 Reservation — LIMITED TO 150 LIMITED SPEEDSTERS — RESERVATION £1,000"; each "Fully refundable reservation payment", "Reserve Your Speedster +".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Gradient loader, then fade | load | verified |
| 2 | Giant wordmark slides and expands, grey overlay lifts | load | verified |
| 3 | Pinned sections cross-fade; model word grows | scroll | verified |
| 4 | Speedster card expands with a glass panel | hover | verified |
| 5 | Photo parallax | scroll | verified |

## Responsive
Only desktop observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loader, no pinning, no parallax.

## Verify
- Hovering the Speedster card reveals its panel; the reservation view lists three tiers.

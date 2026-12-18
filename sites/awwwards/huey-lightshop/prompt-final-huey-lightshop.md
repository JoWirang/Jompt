# Pebble Craft West — Handmade Lighting Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds airy editorial storefronts: parchment texture, an elegant serif, small-capital labels and a flowing script used on single words.

## Goal
Rebuild the shop of Pebble Craft West, a fictional maker of handmade plaster lighting in the fictional Slate Hills (pebblecraftwest.example), as one `index.html`: the home page, a branded 404 (`#/pricing`, `#/about`, `#/blog`, `#/careers`) and a bare server-style 404 (`#/contact`).

## Rules
- Copy text verbatim. Keep prices, counts and "© 2026" exactly. Write "US dollar", never a three-letter currency code.
- The dreaming-mode switch stays on "AWAKE" and does nothing. Hotspots and dinner-party objects are static.
- No cookie dialog, loader, autoplay carousel or video; no sale prices.
- Photos are drawn placeholders. Pale hex values are estimates; use generic serif and script stacks.
- Script accent words: "shopping", "All", "Here", "More", "dreaming".

---

# Replica Specification

## §1 Identity
Handmade lighting store. Colours: parchment cream #FEF8E7, slate ink #374454, wine-dark #36131B, dreaming-mode mauve #957673.

## §2 Header (sticky)
Left: "Shop 50", "Collections", "About", "Journal 04", "Trade". Centre: wordmark "Pebble Craft West". Right: "World:" switch "Toggle dreaming mode" at "AWAKE", then "Search", "Account", "Cart". A "SKIP TO content" link exists.

## §3 Hero
Near full-height image of workshop shelves full of white plaster moulds, jugs and sculptural forms in warm beige, with one large mould in the foreground. Nothing is overlaid. It starts soft and sharpens (blur-up).
Below it: heading "Pebble Craft West" and "An artful approach to lighting — made among the orchards and escarpments of the Slate Hills, our collections find their origins in the gardens, and the fields beyond."

## §4 "OUR BESTSELLERS" (horizontal row, numbered)
01. "ARTIST'S EDITION - NOELLE SCONCE" — "Regular price From $665.00"
02. "ADELE CHANDELIER" — "Regular price From $1,166.00"
03. "MARGOT" — "Regular price $637.00"
04. "ROSALIE TABLE LAMP" — "Regular price $451.00"
05. "CELINE PENDANT" — "Regular price From $737.00"

## §5 "FEATURED EDIT"
A sconce collection designed to bring warmth and character to gathering places; the sconce "leans in", lighting corners, art, mirrors and rooms softly. Link "Shop All". Photo: warm kitchen-dining interior with wooden table, bench, green marble sideboard, plaster pendants and sconces, plants and framed art, with two "Show product" hotspots.

## §6 "THE INDEX"
Centred serif list: "Sconces 24", "Pendants 15", "Flush Mounts 08", "Table Lamps 09", "Floor Lamps 04", "Candlelight 03"; link "View All". A small line drawing of a cat in a basket top right; an ornate empty frame to the right.

## §7 "DINNER PARTY"
"Guests will be arriving in 30 minutes! Let's set the table before they get here. How would you like to decorate it? Simply drag the objects and place them in the room." Scattered small objects (vases, lamps, candelabra, fruit, books, chairs) on cream, above an empty labelled room panel.

## §8 "TRADE PROGRAM"
For interior designers, architects, hoteliers and creative professionals: a direct line to the studio from concept to installation. Link "Learn More". The text is very pale; the large image below is empty cream.

## §9 "JOURNAL"
"A collection of readings, series, and notes exploring the art of lighting." Label "THE LIGHT EDIT", article "A New World of Pebble Craft West" with an opening about the New Year as a time to embrace fresh starts, links "Read Here" and "View More". The article image is a flat grey-cream square.

## §10 Footer
"NEWSLETTER" — "Be the first to discover new collections, studio updates, and stories from behind the scenes." "Enjoy 10% off your first order." Field "Email Address", button "SUBMIT", note "By clicking ‘Submit’ you agree to our Privacy Policy and Terms and Conditions."
Columns: "SHOP" (All Products, Collections, New Arrivals, Finishes, Lighting, Merch, Gift Card); "DISCOVER" (About, Journal, Trade, Contact, Instagram); "CUSTOMER CARE" (FAQ, Pebble Craft West Policy, Warranty, Material & Care).
Strip: "UNITED STATES ( US dollar)", "TERMS & CONDITIONS", "PRIVACY POLICY", "HANDMADE IN SMALL BATCHES", "SLATE HILLS, CANADA", "hello@pebblecraftwest.example", "BY APPOINTMENT ONLY", "© 2026 Pebble Craft West |", "SITE BY NORTHLIGHT STUDIO".

## §11 Persistent bottom panel (about 160px, home and branded 404)
"FROM THE STUDIO", "Occasional letters from our workshop—new collections, behind-the-scenes moments, and thoughtful updates from Pebble Craft West.", field "Your Email", button "SIGN UP" (inactive) and a working "×". It covers the footer strip.

## §12 404 views
Branded: tab "404 Not Found – Pebble Craft West"; header without the world switch; "404", "Page not found", "CONTINUE shopping", footer and panel.
Bare (`#/contact`): tab "404 Not Found"; white page, yellow warning triangle, "Something went wrong.", "What happened?" / "404 Not Found", "What can I do?" / "• Return to the previous page."

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Hero blur-up | load | not timed | verified |
| 2 | Sections reveal | scroll | 0.6s cubic-bezier(0,0,.3,1) | verified |
| 3 | Pale trade text | scroll | same reveal (unconfirmed) | unverified |
| 4 | Dinner party drag | drag | — | unverified (static) |
| 5 | Hotspot pulse | time | 2s infinite ease-out | measured |

## Responsive
Breakpoints 750px and 990px. Columns stack; the bestseller row scrolls sideways; the bottom panel stacks its form.

## What Does Not Exist
Cookie dialog, loader, autoplay carousel, observed hover effects, sale prices, real sub-pages.

## Build
One `index.html`, inline CSS/JS/SVG, hash routes. Reduced motion: no blur-up, reveals or pulses.

## Verify
- Five products with exact prices; six index counts.
- "×" closes the bottom panel and reveals the footer strip.
- `#/contact` is the bare white error, the other four are branded.

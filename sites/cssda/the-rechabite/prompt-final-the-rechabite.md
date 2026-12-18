# Lumen Craft Lab — Multi-level Venue Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold entertainment-venue sites: black fixed header, giant condensed headlines, a looping marquee, event carousels and a scroll-pinned "spaces" section.

## Goal
Build a 1:1 replica of the Lumen Craft Lab homepage (lumencraftlab.example), tab title "Lumen Craft Lab • Multi-level Palace of Surprise and Delight". One `index.html`, one scrolling page.

## Rules
- Copy text verbatim, uppercase as shown. H1 "Meet Me At Lumen Craft Lab" (rendered in capitals).
- No cookie banner, modal, pop-up or sign-in wall. No ticket prices anywhere; events show dates/times and "TICKETS HERE" / "BOOK" only. No testimonials, no phone number.
- Fixed: black header bar (hamburger left, "Lumen Craft Lab" centre, small trident icon right) with a white bar "WHAT'S ON | EAT & DRINK | BOOK" beneath it.
- Colours: black #000, white #fff, light-black #0f0f0f, red-hot #fe2902, peachy #ff8f5f, light purple #9947b7, witchy purple #813d9a, dark purple #2e093c.
- Fonts: a condensed grotesque for headlines, a plain grotesque for body (generic stacks).
- No `<video>`: the hero change from black illustration to a night aerial city photo is drawn with two CSS gradient layers that cross-fade on scroll.

---

# Replica Specification

## §1 Identity
Lumen Craft Lab — a four-floor venue in Harbourton with a rooftop bar, performance hall, eating house and basement club. Est. 2019.

## §2 Header
Fixed black bar + white sub-bar "WHAT'S ON | EAT & DRINK | BOOK".

## §3 Hero
Black background with a colourful bird / honeycomb illustration, giant white "MEET ME AT Lumen Craft Lab", "EST" left, "2019" right. On first scroll it becomes a night aerial photo of the city streets with a small crest bottom-centre.

## §4 Marquee
Horizontal looping strip (30s linear infinite) of venue words.

## §5 WHAT'S ON
H2 "WHAT'S ON" with a horizontal carousel of 12 event cards: "SUNSET LATINO | NOVEMBER 29" (Sat 29 Nov 4:00 PM), "THE PARALLAX" (Sat 29 Nov 7:00 PM), "MILO E. WAKEFIELD" (Fri 12 Dec 7:30 PM), "VITO ARDANE: YOU CAN'T SAY NOTHING ANY MORE (LATE SHOW)", "VITO ARDANE: YOU CAN'T SAY NOTHING ANY MORE", "(EXTRA SHOW ADDED)", "ANDRE ZELLER (CA) + COOL KID", "JUNIPER LOVELL (AU) + MISSBERRY", "TIDALBOY DIGITAL", "SUNSET LATINO | DECEMBER 6", "UNCLE OZONE AND THE DEADBEATS AUS / NZ TOUR". Each card: "TICKETS HERE".

## §6 Promotions
H3 "HEATWAVE: QUENCH YOUR THIRST THIS FRINGE", H3 "EAT AND DRINK", "DOUBLE RAINBOW", "HELLO ROOFTOP", "SILLY SEASON IS ALMOST HERE".

## §7 Spaces (pinned)
Pinned section; graphic, title and copy swap on scroll through H4 "THE ROOFTOP BAR", "THE PERFORMANCE HALL", "THE EATING HOUSE", "THE BASEMENT CLUB" (copy calls it "GOODWILL CLUB").

## §8 About + newsletter
H4 "ABOUT US", H4 "FOUR FLOORS, ALL YOURS", large crest graphic; H5 "NEWS, PRE-SALES, OFFERS ETC." with an email field.

## §9 Footer
H6 "CONTACT" / "EVENTS" / "SPACES" / "EAT & DRINK" / "ABOUT" / "ACKNOWLEDGEMENT OF COUNTRY". "224 Wren Street, Northgate 6000", "hello@lumencraftlab.example", "LICENCE NUMBER: 000000000000 | CLASS OF LICENCE: TAVERN RESTRICTED | LICENSEE: BRIGHT HEARTH PTY LTD.", "© Lumen Craft Lab 2026", "Site by The Outset". Acknowledgement text summarised.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header | none | none | verified |
| 2 | Hero illustration → night photo on scroll | not recorded | not recorded | unverified |
| 3 | Spaces pinned, content swaps on scroll | scroll-bound | none | verified |
| 4 | Marquee | 30s infinite | linear | verified |
| 5 | Icon burst slide | 3s infinite | linear | verified |
| 6 | Accordion max-height | 0.4s | cubic-bezier(.87,0,.13,1) | verified |
| 7 | WHAT'S ON carousel advance | not recorded | not recorded | unverified |
| 8 | prefers-reduced-motion present in source | — | — | verified |

## Responsive
Below 768px event cards become a swipe row of single cards, spaces stack without pinning, footer columns stack.

## What Does Not Exist
Ticket prices, testimonials, phone number, cookie banner, video tags, iframes.

## Build
One `index.html`, inline CSS/JS, scroll cross-fade hero, CSS marquee, scroll-snapping event carousel, sticky spaces section driven by scroll position. Respect prefers-reduced-motion.

## Verify
- Fixed black header + white bar; H1 reads "MEET ME AT Lumen Craft Lab".
- 12 event cards without prices; four spaces swap while pinned; footer licence line present.
- No external requests, no media tags.

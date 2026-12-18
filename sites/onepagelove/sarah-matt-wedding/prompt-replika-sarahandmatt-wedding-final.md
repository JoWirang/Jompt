# Solstice Works 73 — Wedding Invitation One-Pager (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds elegant wedding invitation sites: ivory paper tones, dark green type, soft sage and muted gold accents, script headings and a live countdown.

## Goal
Build a 1:1 replica of the Solstice Works 73 wedding site (solsticeworks73.example) for Sienna Marlowe & Theo Rinaldi. Tab title "Solstice Works 73 — August 28, 2026". One `index.html`, single scrolling page; all nav links are anchors.

## Rules
- Copy text verbatim, keep source typos ("bought new a house Westmoor", "trip the mountains", "RSVP ifyoucan").
- Truncated copy stays truncated (venue address ends at "100 South…", FAQ answer 6 ends at "quite busy!…").
- No cookie banner, pop-up, prices or login. RSVP and "View our Registry" buttons go nowhere.
- Colours: ivory #faf7f5, sand #ebe5df, border #dcd3ca, dark green ink #1f3a2e, sage #9fb39a, muted gold #b8975a, blush overlay #eac5c0. Fonts: an elegant script/serif for headings, a clean sans for body (generic stacks).
- The large hero flower photo becomes a CSS-drawn floral panel.

---

# Replica Specification

## §1 Identity
Solstice Works 73 — wedding of Sienna Marlowe & Theo Rinaldi, August 28, 2026, Larkspur Banquet & Conference Center.

## §2 Header
Nav "Home", "Our Story", "Travel & Stay", "FAQ", "Registry"; button "RSVP".

## §3 Hero
"Sienna Marlowe & Theo Rinaldi", "August 28, 2026", "Larkspur Banquet & Conference Center — 100 South…". Countdown (Days / Hours / Minutes / Seconds, live, e.g. "275 Days", "01 Hours", "19 Minutes", "51 Seconds"). Invitation card in a pale framed panel: "Together with their families Sienna Marlowe & Theo Rinaldi request the honour of your presence at their wedding celebration Friday, August 28, 2026 at four o'clock in the afternoon Larkspur Banquet & Conference Center 100 South…". Large floral image.

## §4 Our Story
"Our winding road" / "From a first hello to forever". Timeline:
- 2017 — The First Hello: "Theo spotted Sienna in the crowd at a friends house party and immediately knew he had to introduce himself. A conversation about travel turned into hours of talking, and neither of them wanted the night to end."
- 2018 — First Date: "Their first official date was at a little Italian restaurant downtown. Theo was nervous, Sienna was early, and they both ordered the same pasta. They've been inseparable ever since."
- 2020 — Moving In Together: "After two years of dating, they found a cosy apartment together and turned it into a home filled with plants, books, and a very spoiled cat named Biscuit."
- 2022 — The Proposal: "On a quiet evening walk along the river, Theo got down on one knee. Sienna said yes before he could even finish the question."
- 2024 — Building a Life: "They adopted a second cat, started a garden, and bought new a house Westmoor."
- 2025 — Adventures Together: "From road trips along the coast to a snowy trip the mountains, every adventure has brought them closer."

## §5 The Celebration
"Join us for a day of love, laughter, and dancing". "Ceremony 4:00 PM", "Cocktail Hour 5:00 PM", "Reception & Dinner 6:00 PM", "Party Until 11:00 PM". "Attire: Formal / Black-Tie Optional". "Children: We love your kids, but this will be an adults-only evening. Thank you for understanding!"

## §6 Travel & Stay
"Everything you need to plan your trip". Airports: "Northfield Regional Airport (NFR)" — "1 hour 15 minutes away"; "Harborview International Airport (HVI)" — "2 hours 15 minutes away". Hotels: "Maple Stay Express & Suites Fairbrook — 20 minutes from venue", "Book By July 28, 2026"; "Elmgate Inn & Suites Fairbrook — 20 minutes from venue", "Book By July 27, 2026".

## §7 FAQ
"Frequently Asked Questions" / "Everything you might be wondering". Eight Q&As (accordion): plus one; arrival time (3:30 PM); parking (free, overflow nearby); attire; kids (adults-only); photos with the couple ("…but we will be quite busy!…"); social media (hashtag #solsticeworks2026); how to RSVP (deadline June 26, 2026).

## §8 Registry
"Registry" — "Your presence is the greatest gift. If you'd like to give something more, we've registered for a few items to help us build our home together." Button "View our Registry", logo "Registria".

## §9 RSVP
"RSVP ifyoucan. We hope you'll join us!" — "Please let us know if you can make it by June 26, 2026. We can't wait to celebrate with you!" Button "RSVP".

## §10 Footer
"Sienna Marlowe & Theo Rinaldi — August 28, 2026", "Made with love".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Countdown ticks | 1s steps (time-based) | none | observed |
| 2 | Intro blush overlay fade | 1.2s | ease | measured in CSS |
| 3 | Hover / colour transitions | 150ms | cubic-bezier(.4,0,.2,1) | measured in CSS |
| 4 | Accordion / section transitions | 300–500ms | ease | measured in CSS |
| 5 | Scroll and anchor motion | not recorded | not recorded | not observed |

## Responsive
Breakpoints 640, 768, 1024, 1280px; max-width containers 640/784/960px. Below 768px the nav collapses into a mobile header, grids go to 1 column.

## What Does Not Exist
Cookie banner, pop-ups, prices, login, second page, verified scroll animations.

## Build
One `index.html`, inline CSS/JS, live countdown to 2026-08-28 16:00, FAQ accordion, blush intro overlay that fades over 1.2s. Respect prefers-reduced-motion.

## Verify
- All sections in order with verbatim copy and typos.
- Countdown updates every second.
- No external requests, no media tags.

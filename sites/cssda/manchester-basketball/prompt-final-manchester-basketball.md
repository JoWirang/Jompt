# Velora Prime — Professional Basketball Club Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold sports-club sites: fixed header, full-bleed player hero, news cards, fixtures list, red action buttons and a fixed cookie notice.

## Goal
Build a 1:1 replica of the Velora Prime site (veloraprime.example), page title "Velora Prime | Premier Hoops League Velora Prime Team", a fictional men's and women's basketball club. One `index.html` with Home plus views About (`#/about`), Contact (`#/contact`) and Careers (`#/careers`). English copy verbatim.

## Rules
- Copy text verbatim. H1 on home is "Velora Prime".
- The source has a fixed cookie notice bottom-right (inset auto 2% 2% auto): "This website uses cookies", "See Policy", red button "Ok fine". Build it; "Ok fine" dismisses it for the session.
- Font: a geometric sans (generic stack). Light theme with near-black sections, red accent for the menu button and "Ok fine".
- Transitions: .3s opacity (most common), .2s transforms, default ease. Hero carousel shows dots but no slide change was observed: keep it static with dots.
- No prices, no testimonials, no video. Images are gradient placeholders.

---

# Replica Specification

## §1 Identity
Velora Prime — a Premier Hoops League club with a men's and a women's team, founded 2024.

## §2 Header (fixed)
Club crest, nav links, red menu button.

## §3 Hero
Large photo of a player in a red kit, H1 "Velora Prime", carousel dots.

## §4 LATEST NEWS
Five cards: "Velora Prime Dominate on the Road with Impressive Win Over Steelford Sharks"; "Velora Prime Suffer Narrow Defeat at Kingsport Lions"; "Velora Prime Men to Face Steelford Sharks in Midweek Fixture"; "Velora Prime's Dominant Victory Over Lestermoor Riders"; "Velora Prime to Host Kingsport Lions in High-Stakes Fixture".

## §5 LATEST RESULTS / WELCOME
H2 "LATEST RESULTS" (score strip), H2 "WELCOME TO Velora Prime" with a short club summary.

## §6 Velora Prime WOMEN & MEN
Two cards: "Meet the Women's Team", "Meet the Men's Team".

## §7 UPCOMING FIXTURES
Kingsport Lions — 28 Nov 2026 19:30; Tynemoor Eagles — 29 Nov 2026 17:30; Steelford Sharks — 02 Dec 2026 19:30; Highland Gladiators — 05 Dec 2026 19:30.

## §8 2025-26 Season Tickets
"Our 2025/26 Season Tickets are on sale now!"

## §9 Footer
"Join our mailing list" (email field), "Proudly sponsored by" (grey logo tiles), "League Partners", "Follow the club" (four social links), "© 2026", "Privacy Policy", "Safeguarding Policy", "Site by Northlight Works".

## §10 Other views
- About: H1 "Rep The City", H2 "Who we are", summary (founded 2024, plays in the national league and the Continental Club Cup), "This is Velora Prime".
- Contact: H1 "Contact Us", H2 "GET IN TOUCH", fields "Your Name", "Email", "Number", "Message", "Submit", an "I'm not a robot" box (static placeholder), then "Join our mailing list" / "Sign Up here".
- Careers: H1 "Careers", "There are currently no openings at Velora Prime, please check back soon."
- 404: H1 "Page Not Found", "Return to the homepage" (not built).

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header | — | — | verified |
| 2 | Fixed cookie notice | — | — | verified |
| 3 | Hero carousel auto-advance | not recorded | — | unverified |
| 4 | Spinner | 0.8s infinite | linear | verified |
| 5 | General transitions | .3s opacity, .2s–.4s all | ease | verified |

## Responsive
Not verified; below 800px grids go to one column and the nav moves into the menu button.

## What Does Not Exist
Prices, testimonials, modal, sign-in, working forms, video, reduced-motion rules in the source (the build adds them).

## Build
One `index.html`, inline CSS/JS, hash routes, cookie notice with session storage, prefers-reduced-motion support.

## Verify
- Five news titles and four fixtures with dates are verbatim.
- Cookie notice sits fixed bottom-right with "Ok fine".
- No external requests or media tags.

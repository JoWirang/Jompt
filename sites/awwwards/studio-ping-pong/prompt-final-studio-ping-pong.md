# Commonplace Systems — Playful Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, collage-like studio sites full of colour, scattered objects and serif wit.

## Goal
Build a 1:1 replica of the Commonplace Systems homepage (https://commonplacesystems.example), a fictional tiny-mighty design studio (branding, packaging, web) based in Bengaluru and Kolkata. One long page in one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim; do not add sections. No conventional top nav, no cookie dialog, no prices.
- Colours (visual estimates): bright yellow `#ffdd00`, cream `#fbf6ec`, black `#111111`, bright blue `#2e6bff`, pale blue `#bfd4ff`, green `#2e7d32`, white `#ffffff`.
- Type: huge condensed black sans for display headings; elegant italic serif for intro, quotes and pill buttons; small mono labels. The footer credits the fictional typefaces "OBVIOUSLY, BRISKLINE & MARGOLD". Generic stacks only.
- Layout: full-bleed sections, a thick yellow frame around cream panels, staggered two-column project cards, scattered and overlapping objects.
- Images are CSS/SVG placeholders. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Commonplace Systems". Small paddle-and-ball logo top right. A dark vertical widget on the right edge, "Switch website colour", with buttons "default", "door", "eye", "beachball".

## §2 Hero
Full-screen bright yellow. White ping-pong balls lettered C, O, M, M, O, N, P, L, A, C, E scattered across it (they appear after a plain yellow first frame and settle in different spots). Bottom right a round pale-blue badge "TAP FOR A BIG WIN" around a blue trophy figure (not rotating); a small down chevron at the bottom centre.

## §3 Intro
Cream panel inside a thick yellow frame. Large serif heading: "A tiny-mighty design studio based in Bengaluru & Kolkata. Working with like-minded people on projects that" (the sentence ends there). A small black mark and a striped tiger bottom right with the label "OH, AND WE LOVE TIGERS."

## §4 Work
Repeating strip "All / BRANDING / PACKAGING / WEBSITES / SOCIAL IMPACT / ILLUSTRATION" with a large "Work" heading on the right. Staggered two-column cards:
- "Food Item — Coffee and community go hand in hand — FOOD & BEVERAGE" (coffee bags on a pink shelf).
- "One man, many tricks — FILM & ENTERTAINMENT" ("LYRICIST • SCREENWRITER • STANDUP • DIRECTOR • AUTHOR").
- "This is how India travels — TRAVEL" (blue backpack in an overhead locker).
- "Toddler Food — The road less travelled — TRAVEL" (tent under stars).
- "Knowledge compounds to trust — FINANCE" with "1386 FAMILIES THAT TRUST US", "2560CR ASSETS UNDER MANAGEMENT", "36.7%* AUM CAGR", "49+ CORPORATE CUSTOMERS SERVED", note "Numbers as of February 2026 * Since 2002".
Below: "ALL PROJECTS", "CURRENTLY: a severe documentation backlog", "IN OTHER NEWS: we won a big blue at a design awards night".

## §5 Some Play
Yellow section "Some [Commonplace Systems in a circle] Play" with four big centred links, each with a tiny inline thumbnail: "YEAR IN REVIEW", "BYE BITTER, HELLO SWEET", "REJECT PILE", "MIGHTY MIGHTIES MARCH".

## §6 People
Full-bleed photo of five people sitting on a wall with sunflowers. "PEOPLE OF COMMONPLACE" and the italic line "We're bright, opinionated, unhealthily talented, who take our work seriously, but never ourselves." Button "Still want to know us?".

## §7 Clients
Yellow section, heading "CLIENTS OF ALL SHAPES, SIZES PERSONALITY TYPES", scattered white pills: "DOSA BREW", "SIMPLEWISE", "KIDSHIELD FUND", "FASHION FORWARD", "MINDFUL FOODS", "PAGEHOUSE BOOKS", "MINDCARE INITIATIVE", "THIRD POUR", "TINKERNEST", "ARCLEASE", "WOMEN'S RIGHTS NETWORK", "RELIEF ALLIANCE", "STREAMBOX VIDEO", "SUSTAINABLE FUTURES COLLECTIVE", "GLOBAL HEALTH BODY". "+Wishlist": "An airline", "A boutique hotel", "An alcohol brand", "More data work", "Climate Change", "Wildlife Conservation".

## §8 Shop
Bright blue section, white heading "Commonplace Systems Shop" with a yellow ball as the letter O. "PRODUCTS THAT WINK BACK" (left), "COULDA WOULDA SHOULDA BUY" (right), overlapping photos of blue metal dinosaur bookends with books and a tiger figure. Button "Empty that wallet".

## §9 Reasons / contact
Two tabs, "99 REASONS TO WORK WITH US" (yellow) and "BUT HERE'S ONE" (cream, selected), heading "We bring the skill and the soul. And a sense of humour." Form fields "HELLO, I AM", "YOU CAN REACH ME AT", "I AM REACHING OUT FOR", button "Make our day!".

## §10 Footer
Giant script "FOOTNOTES", a vinyl record on the left, links "Spot us in Bangalore" and "Spot us in Kolkata" over a sky photo, a box "Thank you for stopping by! write to us at hello@commonplacesystems.example". Bottom bar "TYPEFACES OBVIOUSLY, BRISKLINE & MARGOLD", Instagram and Medium icons, "DEVELOPERS HOUSE OF TALES". Final yellow strip: "Commonplace Systems" (vertical, left), "Let's play a round?" (centre), "Commonplace Systems" (vertical, right).

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Plain yellow first frame, then the balls appear | Load | verified |
| 2 | Balls move; a yellow blob morphs over cream revealing pixel lettering | Load / back to top | verified |
| 3 | Badge rotation | — | verified not rotating |
| 4 | Intro tiger animation (autoplay, loop) | Load | partly verified |
| 5 | Work filter strip scrolling | Load | not verified |
| 6 | Sections reveal on scroll | Scroll | not decided (animation or lazy load) |

## Responsive
Desktop 1919×998 only. Stack cards to one column under 800px.

## What Does Not Exist
No top nav with text links, no standalone contact page, no autoplay video, no carousel, no prices, no cookie dialog, no individual team names. The About page and 404 pages are not part of this build.

## Build
Single `index.html`; balls positioned by JS with a gentle drop-in; colour-switcher widget swaps the palette; forms do nothing on submit.

## Verify
Every heading and pill above appears; the colour widget changes the theme; the form does not send.

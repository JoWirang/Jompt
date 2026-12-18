# Monolith Atelier One — Developer Starter Kit Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial, terminal-flavoured product pages for developer tools.

## Goal
Build a 1:1 replica of the Monolith Atelier One homepage (https://monolithatelierone.example), a fictional paid production kit that pairs the Quarry headless CMS with the Vertex and Orbit web frameworks and ships agent skills. One long page in one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim; do not change numbers or prices. Price: €549 one-time per edition (Vertex and Orbit editions cost the same). Never write a three-letter currency code.
- Colours (visual estimates): cream `#f2ede3`, black `#0a0a0a`, white `#ffffff`, dark text `#111111`. No verified accent colour.
- Type: grotesque sans for headlines and labels (many uppercase), sans body, monospace for small labels, the terminal and the reel dialog. Do not make it extra bold. Generic stacks only.
- No separate preloader (only the hero intro wipe). No cookie banner (cookieless analytics). The newsletter form is display-only.
- Scramble / reveal effects must settle into readable text. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Monolith Atelier One", a kit sold by a solo maintainer. Pages besides the homepage (blog, roadmap, legal) are not part of this build.

## §2 Nav and ticker
Dark pill nav centred at the top: logo "Monolith Atelier One", "FEATURES", "THE REPO", "SHOWCASE", "PRICING", "FAQ", "BLOG" (anchors). Below it a scrolling ticker "NOW AVAILABLE WITH ORBIT".

## §3 Hero (cream)
Labels "AGENT-READY QUARRY KIT", "VERTEX 16.4 + QUARRY", "ORBIT 5.X + QUARRY", "TRUSTED BY 60+ ENGINEERS". Headline "The stack agents can read. The one your editors will love." Sub "Monolith Atelier One is the Quarry + Vertex and Orbit production kit that ships the site, the Studio, and the agent skills — so you stop rebuilding the same foundation." Buttons "GET ACCESS" and "WATCH REEL [01:07]". Right: a rotating spiral of the repeated text "Monolith Atelier One". On load a cream / black split screen wipes into the hero; headline words fade in (400ms ease-in-out).

## §4 Cost
"The page builder alone costs you days. Every single time." Rolling counter settling at "~40" (520ms `cubic-bezier(.23,1,.32,1)`, 28ms stagger per digit) with "HOURS LOST PER PROJECT", "5 FULL DAYS", "ESTIMATE", "NEVER QUOTED". Day breakdown "DAY 01"–"DAY 05", "~8 HRS" each: "PAGE BUILDER SCHEMA + PREVIEW", "TRANSLATING EVERY PAGE BY HAND", "AGENT REDESIGNS THE WHOLE THING", "∞".

## §5 Features
"Every decision already made. So you can skip to the actual work." Ten numbered items from "001 / AGENT-NATIVE" to "010 / WIRED UP, NOT JUST CLONED" (002–009 names unverified: keep numbered placeholders). A large "?" grows out of small text with the label "CLICK".

## §6 Repo explorer
"THIS IS THE ACTUAL REPO." Toggle "Open the Vertex repository" / "Open the Orbit repository". File tree "AGENTS.MD", "README.MD", "PACKAGE.JSON"; README viewer; terminal "get-access# €549 · one-time", "239 COMMITS", "MAIN", "UPDATED 6 DAYS AGO".

## §7 Showcase
"The work that gets remembered." / "Real sites, shipped on Monolith Atelier One." Recognised by three web-design award juries. Eleven sites, including "GOOD FELLOW", "HOUSE OF NECTAR", "ASPENWOOD SEARCH", "ANNECY HOME", "SERVO ROBOTICS", "PRISMATA", "MURALIS", "BLINKLINE".

## §8 Testimonials
Carousel "Slide 1 of 3": "Julian Ferro", "CO-FOUNDER, GOOD FELLOW"; "Elliot Marsh"; "Malik Kerr". "Previous slide" disabled on slide 1, "Next slide".

## §9 Pricing
"Two editions. One Monolith Atelier One. Lifetime updates." Edition toggle Vertex / Orbit. "€549", "ONE-TIME, PER EDITION". "VERTEX 16 + QUARRY V6 REPO", "UNLIMITED COMMERCIAL PROJECTS", "LIFETIME UPDATES", "AGENT-READY: SKILLS, AGENT-BROWSER, LLMS.TXT", "DIRECT SUPPORT FROM THE MAINTAINER". Notes "For Vertex + Quarry engineers, not no-code." / "Sales are final." / "Email me for a code."

## §10 FAQ
"Before you buy", 18 questions, first open: "WHAT STACK IS THIS BUILT ON?", then "DOES IT WORK WITH CODING AGENTS AND AI EDITORS?", "CAN I GET A REFUND?", "WHAT IS THIS NOT?" (the rest unverified).

## §11 Final CTA and footer
"The next 5 days are yours." + "GET ACCESS" (to #pricing). Footer: "Monolith Atelier One", "One short email when the repo changes or a discount goes live.", email field "hello@monolithatelierone.example", buttons "STAY" / "UPDATED", "Resources — BLOG, ROADMAP", "Legal — PRIVACY POLICY, TERMS OF SERVICE", "© 2026 Monolith Atelier One", "BUILT BY MONOLITHATELIERONE.EXAMPLE".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Cream / black intro wipe | Load | verified |
| 2 | Headline fade per word, 400ms | Load | verified |
| 3 | Ticker scroll | Always | verified |
| 4 | Text spiral rotates | Always | verified |
| 5 | Spiral grows to a full-screen transition | Scroll | verified |
| 6 | Cost counter rolls to ~40 | In view | verified |
| 7 | Big "?" grows | In view | verified |
| 8 | Testimonial slide change | Click | verified |
| 9 | Reel dialog: full-screen black CRT, "> CALIBRATING" typed, only "CLOSE X" | Click | verified |
| 10 | Hover, pricing toggle, FAQ, repo toggle transitions | Click / hover | not observed |
| 11 | Separate preloader | — | does not exist |

## Responsive
Desktop only observed. Stack two-column blocks under 860px.

## What Does Not Exist
No preloader, cookie banner, player controls in the reel dialog, discount prices or submitted forms.

## Build
Single `index.html`; spiral as SVG text on a path; JS for the wipe, counter, toggles, carousel, FAQ accordion and reel dialog.

## Verify
Prices read €549 for both editions; counter ends at ~40; carousel disables Previous on slide 1; dialog only closes.

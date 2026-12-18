# Halftone Studio Group — Global Creative Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic studio sites: oversized thin lowercase display headlines, scroll-pinned showreels, small uppercase labels and restrained motion.

## Goal
Build a 1:1 replica of the Halftone Studio Group site (halftonestudiogroup.example), a fictional global creative studio. One `index.html` with two views: home (tab title "Halftone Studio Group — Global Creative Studio") and Case Studies (hash route `#/case-studies`, title "Our Work & Case Studies | Halftone Studio Group — Global Creative Studio"). English copy verbatim.

## Rules
- Copy text verbatim, including lowercase headlines and trailing full stops ("global creative studio.", "a closer look at the work.").
- Truncated paragraphs stay truncated: "…We be…", "redefining the interactive sp…". News dates carry no year: "NOV 16", "OCT 26", "JUN 3".
- The source shows a black "Cookie consent" card bottom right on every view; build it, and let its buttons simply close it.
- Measured tokens: black #000 / #0f0f0f, white #fff, light grey #f2f2f2, silver #bcbec0, red #ea6161, violet #896fff. Easing cubic-bezier(.4,0,.2,1) at 150–300ms for UI, cubic-bezier(.76,0,.24,1) around 666–1000ms for large reveals. Fonts: a thin display face and a plain text sans, generic stacks.
- Showreel and case imagery are pale grey-green CSS gradient stand-ins; the play button is a white circle. No video plays.
- Links "what we do", "who we are", "news", "contact", "FILTER", "Load more" were never opened: keep them inert.

---

# Replica Specification

## §1 Identity and header
Logo "Halftone Studio Group." left; menu right "home", "case studies", "what we do", "who we are", "news", "contact". Mostly black and white.

## §2 Hero / showreel
Giant stacked lowercase "global creative studio." with small underlined lines "we turn aesthetics into experiences" and "tech that's light as air". Large showreel image below with a white circular play button. Scroll-pinned: the headline stays over the showreel while it scrolls; the first frame after load is almost fully black while media loads.

## §3 Case studies (home)
Label "CASE STUDIES" / "OUR WORK". Five cards sliding into view: "Bruno Castellane - Human-Centred AI E-commerce", "Rouvelle - Digital fresco", "Mackay's Course Givrée", "Mackay's Rösti Fall", "Carrow Le Choeur des pierres".

## §4 Showreel 2025
"Showreel 2025" / "OUR SHOWREEL" — "Discover how we craft digital experiences for the world's most ambitious brands." — button "Play showreel".

## §5 Games
"GAMES" / "PLAY. WITH. PURPOSE." — "We design interactive entertainment that sparks emotion, builds worlds, and keeps players coming back for more." — links "Yarrow Labs", "More on games".

## §6 What we do and team
"WHAT WE DO" / "We bring standout immersive experiences to everyone, everywhere." — "Well-made. Well-designed. Packaged in a way people will actually use. And not just use, share. We be…" — "More on what we do". Team: "redefining the interactive sp…" — "More on who we are".

## §7 News and newsletter
"NEWS" / "LATEST INSIGHTS" — "Discover all news"; items "NOV 16 — The future of the web is physical", "OCT 26 — The Halftone Studio Group AI Playbook", "JUN 3 — From pixels to play: how we built the Mackay's universe". Newsletter "Give an email, get the newsletter." with "Subscribe".

## §8 Footer
"Halftone Studio Group", "GLOBAL CREATIVE STUDIO". "OFFICES": "Valmont — 38 rue des Lilas, 00000 Valmont", "Northport — Harbour House, 1 Quay Road, Northport, NP1 0AA". "BUSINESS": France, United Kingdom, United States East Coast, United States Mid West, United States West Coast — each "hello@halftonestudiogroup.example". "SAY HI": "Apply now — hello@halftonestudiogroup.example", "Contact — hello@halftonestudiogroup.example". "CONTACT FORM — Reach out using our cool contact form·". "FOLLOW US — LINKEDIN (OPENS IN A NEW TAB)", "INSTAGRAM (OPENS IN A NEW TAB)", "X (OPENS IN A NEW TAB)", "PORTFOLIO NET (OPENS IN A NEW TAB)".

## §9 Case Studies view
Heading "a closer look at the work." with underlined "projects worth making" and "experiences worth sharing"; button "FILTER". Eight cards (title — line — kicker):
1. "Memory Trust - Bennett's light — A survivor's memory, made present. — A DIGITAL TESTIMONY BY Halftone Studio Group AND THE MEMORY TRUST"
2. "Aurelles Careers Website — Aurelles Careers — A CAREERS WEBSITE FOR AURELLES"
3. "Carrow Le Choeur des pierres — An immersive journey into Carrow High Jewellery — A HIGH JEWELLERY EXPERIENCE FOR CARROW"
4. "Mackay's Rösti Fall — A tasty drop into loyalty gaming — FROM LOYALTY PROGRAM TO ENTERTAINMENT PLATFORM"
5. "Bruno Castellane - Human-Centred AI E-commerce — Intent-led experience — IN PARTNERSHIP WITH CALLISTRA"
6. "Rouvelle - Digital fresco — A fresco reimagined — AN ORIGINAL PROJECT FOR MAISON ROUVELLE"
7. "Bringing Yarrow Labs' worlds to life — One post at a time — NO ADS. JUST VIBES."
8. "Mackay's Course Givrée — Gaming as a loyalty engine — AN ORIGINAL GAME BY Halftone Studio Group"
Then "Load more", footer. The view briefly shows the home hero during the transition.

## §10 Cookie consent card
"We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." Buttons "ALLOW ALL", "DENY", "SHOW DETAILS".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Black first frame, hero media fades in | load | verified |
| 2 | Headline pinned over the showreel | scroll | verified |
| 3 | Case images slide into view | scroll | verified |
| 4 | Route transition flashes the home hero | click "case studies" | verified |
| 5 | Hover states on links and cards | hover | not observed, keep subtle |

## Responsive
Desktop observed; stack cards to one column under 768px; unverified.

## What Does Not Exist
Age gate, login, paywall, playing video, working filter or load-more.

## Build
One `index.html`, inline CSS and JS, hash routing, IntersectionObserver slide-ins, sticky hero headline, cookie card dismissed per session, `prefers-reduced-motion` removes slides and fades.

## Verify
- Lowercase headlines and truncations are intact; news dates have no year.
- Eight case cards on the Case Studies view; no external requests or media tags.

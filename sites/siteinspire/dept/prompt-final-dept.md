# Alder Systems 344 — Growth agency network site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds large agency homepages with a bold centred H1, orange accent words, card grids, a credibility carousel and a consent dialog.

## Goal
Build a 1:1 static replica of the Alder Systems 344 homepage (aldersystems344.example) plus 5 sub-pages (/pricing and /blog 404; /about = /company/; /contact = /contact-us/; /careers with no page-content H1) as one `index.html` with hash views.

## Rules
- English copy only, verbatim from the report. Unrecorded items become note panels. No testimonials and no prices exist on this site.
- The source shows a cookie dialog on every page (fixed, centred, black, over a dimmed page, never dismissed). Replicate it; its buttons only close it in the build.
- Videos and iframes (11 homepage videos, showreel, contact form) are labelled panels — no `<video>` or `<iframe>`.
- Fonts: generic stacks (measured Ilex Variable sans, Parkway-Medium serif).

---

# Replica Specification

## §1 Identity
- Alder Systems 344® — "The Growth Invention Company", 4,000+ people in 30+ locations. Title "The Growth Invention Company | Tech, Marketing, AI Solutions | Alder Systems 344®".
- Colours: #fff, #121212 text, #767676, orange accent #ff4901, #c4c4c4, #f2f2f2, violet #5115f7. H1 2.75rem (4rem from 48rem), line-height .9, weight 900, letter-spacing -.025em, centred. Breakpoints 48/62/75/90/112rem.

## §2 Header
Logo "Alder Systems 344®" + nav "Growth stories", "What we do", "Alderify", "Insights", "Company", "Search", "CONTACT".

## §3 Hero
H1 "THE GROWTH INVENTION COMPANY" ("GROWTH INVENTION" orange) over a faded grey asterisk. Strapline: "We help enterprises find and unlock new sources of growth. Acquire, convert, and retain customers across human and agent-led journeys with the right combination of marketing, tech, and AI." Button "LET’S CONNECT".

## §4 AI transformation
H2 "AI TRANSFORMATION" + summary (AI changes how customers choose, teams work and technology is delivered; Alder Systems 344 helps turn that into growth). Links "FUTURE OF THE CUSTOMER JOURNEY", "FUTURE OF WORK", "FUTURE OF SOFTWARE DEVELOPMENT", "ALDERIFY", "EMPATHY-FIRST FRAMEWORK". Video panel listing Signs., Vita Vane, Searchly-3, Searchly-1, Demo, Searchly-2, Lumi, Cortexa-1, Plexa-1, Raywick, Moorgate (not built as video).

## §5 Growth stories
H2 "GROWTH STORIES", 6 cards: "CONNECTING CUSTOMER EXPERIENCES FOR A WORLD LEADING MARKETPLACE" — EBARTER — Brand & Media, Retail & Commerce; "REIMAGINING THE TRAVEL EXPERIENCE TO UNLOCK GROWTH" — MAJOR AIRLINE — AI Transformation, Travel; "INVENTING HOW GROWTH HAPPENS IN THE AGE OF AI" — AI COMPANY — Brand & Media, Tech, Media & Telecoms; "ENGINEERING THE NEXT WAVE OF GROWTH" — GLOBAL TECH LEADER — AI Transformation, Tech, Media & Telecoms; "TURNING FINANCIAL INTELLIGENCE INTO A GROWTH ADVANTAGE" — FINANCIAL COMPANY — AI Transformation, Banking, Financial Services & Insurance; "TURNING HUMAN CONNECTION INTO NEW ENGINES OF GROWTH" — GLOBAL TECH LEADER — Brand & Media, Tech, Media & Telecoms. Link "VIEW ALL WORK".

## §6 How we invent growth
"01 Lead through brand & media — Build brands that are impossible to ignore, powered by AI"; "02 Enhance customer experience — Turn complex customer journeys into growth systems"; "03 Drive commerce growth — Build agentic commerce strategies that combine marketing, tech, & data"; "04 Scale tech & data — Futureproof your platforms and unlock the full value of your data".

## §7 Credibility carousel
"VANTAGE® GROWTH GRID™ LEADER — For Global Digital Marketing Agencies, 2026"; "FAIR CO CERTIFIED" (100% climate neutral, 37% renewable energy consumption); "AWARD WINNING — Weblume Agency of the Year 2026 / 2024 / 2023 / 2022, Placard Digital Innovation Agency of the Year 2023, Northbeam’s 10 top Commerce Services Providers"; "GLOBAL SCALE. LOCAL EXPERTISE — 4,000+ people, 30+ locations, 5 continents". Dots Item 1 (active)–Item 4, "Pause logo animation" button, "Pause rotation" checkbox.

## §8 On our mind
H3 "ON OUR MIND": "The customer experience metric you might be overlooking: time well spent" (Customer experience); "The empathy test for agentic software delivery" (Tech & Data); "AI search has surfaced a reputation problem for financial companies" (AI Transformation); "Ironvale Rover takes the pit stop off-road with Rory Gale and Nico Marchetti" (News). Link "VIEW ALL INSIGHTS".

## §9 CTA + footer
H2 "READY TO INVENT YOUR NEXT ERA OF GROWTH? LET'S CONNECT" + "LET’S CONNECT". Footer: logo, "CHANGE LOCATION", "PRIMER/Alder Systems 344®", "HOUNDWORKS/Alder Systems 344®", "Alder Systems 344® LABS", "STUDIO DUNMORE/Alder Systems 344®", "ABOUT", "CAREERS", "IMPACT REPORT", "SUBSCRIBE TO OUR NEWSLETTER", "GET IN TOUCH WITH US", "INSTAGRAM", "LINKEDIN", "TIKTOK", "Alder Systems 344® Apparel", "Legal Notices", "© 2026 Alder Systems 344". No email, address or phone.

## §10 Cookie dialog (all pages)
H1 "Personalize your experience". Body: "We use functional cookies to make the website work properly, analytical cookies to measure your behavior and marketing cookies for ads- and content personalization. We collect data on how you use our website to make our website easier to use, but also to tailor or personalize communication in advertisements, on our website or apps. Data collected through marketing cookies is also shared with third parties. By clicking accept you agree to this. More information? Read our cookie policy." Buttons "Deny", "Accept All", "Adjust"; "Powered by ConsentGrid Consent Management". It locks scrolling on the source.

## §11 Sub-pages
- 404 (/pricing, /blog): title "Page not found - Alder Systems 344®"; H1 "404"; H2 "Sorry, we can’t find that page. But don’t worry, if you follow this link we can get you back to the homepage in no time."; "Back to the homepage".
- Company (/about): H1 "HELPING AMBITIOUS COMPANIES GROW FASTER"; H2s "WE'RE THE GROWTH INVENTION COMPANY", "WHAT WE STAND FOR", "Alder Systems 344® APPAREL", "Alder Systems 344® Cares", "Masterclasses", "Alder Systems 344®/PRIDE", "Alder Systems 344®/MOSAIC", "Alder Systems 344®/WOMEN", "Powered by Alderify.", "BUILDING A GOOD COMPANY. OUR FAIR CO MISSION", "WE'RE NOT IN IT FOR THE AWARDS.", "Backed by the Halden Group". Stats "4,000+ Aldersters", "30+ Offices", "85+ Nationalities", "$5B Under media management" (not a price), "30 Acquisitions since 2015", "50/50 Tech+Marketing". Leadership: Dirk Aalders — GLOBAL CEO; Sanne Stroud — GLOBAL CHIEF PEOPLE OFFICER; Anton Demaris — GLOBAL CHIEF CLIENT AND GROWTH OFFICER; Dawson Neale — GLOBAL CHIEF FINANCE OFFICER; Joelle Tripp — CEO EMEA; Carys Quill — CEO AMERICAS. Panel "Alder Systems 344® Showreel 2025".
- Contact (/contact-us/): H1 "LET'S CONNECT"; form panel "Contact Us"; H2 "OUR OFFICES", "EUROPE (18)" with AMSTERDAM, ANTWERP, BARCELONA, BERLIN, BRISTOL, BUCHAREST, COPENHAGEN, DUBLIN, EDINBURGH, HAMBURG, LONDON, MADRID, MANCHESTER, MILAN, MUNICH, PARIS, ROTTERDAM, STOCKHOLM, ZURICH; "NORTH AMERICA (6)", "ASIA (7)", "OCEANIA (2)", "SOUTH AMERICA (2)"; "WHAT ARE YOU WAITING FOR?", "FEATURED VACANCIES", "INTERESTED IN JOINING Alder Systems 344®? CHECK OUT OUR VACANCIES", "LET'S CONNECT".
- Careers: no page-content H1. H2 "Your digital future starts here.", "3 HIGHLIGHTED OPPORTUNITIES" (Paid Media Manager, Media Planner, Media Analyst), "WHAT DOES A DAY LOOK LIKE?", "LEARN FROM THE BEST", "WORK THAT MATTERS", "WE'RE IN IT TOGETHER", "ENJOY WHAT YOU DO", "BE IN CONTROL OF YOUR OWN GROWTH", "TAKE YOUR TIME", "WHY Alder Systems 344®?".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie dialog locks scroll | no scroll movement | not recorded | Verified |
| 2 | Credibility carousel (Item 1–4) | interval not recorded | not recorded | Verified |
| 3 | Footer logo marquee | 40s | linear infinite | Verified |
| 4 | mmfadeIn / mmfadeOut | .3s | cubic-bezier(0,0,.2,1) | Verified |
| 5 | mmslideIn / mmslideOut | .3s | cubic-bezier(0,0,.2,1) | Verified |
| 6 | ald-slide-in-and-fade | .5s | ease-out both | Verified |
| 7 | ald-slide-out-and-fade / fade | .3s | ease-out | Verified |
| 8 | Opacity/transform/filter transitions | .22s / .3s | cubic-bezier(.16,1,.3,1) | Verified |
| 9 | cta-carousel-spin | 180s | linear infinite | Verified |
| 10 | alder-event-program-slide-up | 1s | ease-out both | Verified |

## Responsive
Mobile-first; layouts widen at 48rem and 62rem (cards 1 → 2 → 3 columns).

## What Does Not Exist
Prices, testimonials, blog listing, pricing page content, office addresses/emails/phones, video/iframe elements in the build.

## Build
One `index.html`, inline CSS/JS, hash views (#about, #contact, #careers, #pricing, #blog). No external resources. The dialog closes on any of its buttons (build convenience). Respect `prefers-reduced-motion` (23 rules on the source).

## Verify
Copy verbatim; "GROWTH INVENTION" orange; dialog present on every view; careers view has no content H1; no external URL.

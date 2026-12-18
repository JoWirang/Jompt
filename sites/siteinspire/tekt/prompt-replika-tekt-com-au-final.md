# Clearway 30 — Modular Home Builder Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds architectural builder landing pages exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Clearway 30 (clearway30.example), a fictional Australian modular home builder. One `index.html` with the home page and a "Design" view (hash route `#/design`) that opens scrolled to the Coastal Series card, as observed. English copy verbatim.

## Rules
- Copy every string verbatim, including the typo "Learn more our fixtures & finishes on the design page →".
- Build the hero sharp (gradient placeholder of a glass pavilion house on stilts in a forest with a warm interior). The blur-to-sharp seen on first loads was a low-resolution image placeholder, not a design animation; do not replicate it.
- The header is a thin transparent "blueprint" frame over the hero; on scroll it becomes a white bar.
- Only process stages 01 and 02 were captured; do not invent 03–06.
- The form is labels and controls only; "Submit →" sends nothing.
- The two white "+" hotspots show no tooltip on hover.
- No cookie banner (none seen).
- Colours: pale blue-grey page, very light blue-grey surfaces, dark brown text, a maroon and a beige accent, warm timber and glass photography, a pale blue "Get in Touch" button. Type: a clean plain sans; large white hero heading; small bold section labels. Square corners (radius 0) and round dots only. Generic font stacks only.

---

# Replica Specification

## §1 Identity
Name "Clearway 30™"; site type: Australian modular home builder; language English. No login, age gate or cookie strip.

## §2 Header
Thin blueprint-style frame over the hero containing "Clearway 30™" and "About | Our Process | Design | Contact". Sticky; becomes a white bar after scrolling.

## §3 Hero
Full-bleed photo placeholder (glass house on stilts in a forest, warm interior). White H1 bottom left: "Australian modular home builders".

## §4 Intro and value accordion
- "Clearway 30 is a modular home builder for people who want more than a kit home. We design and manufacture architecturally led homes within our own proven modular system, then deliver and install them across Australia. It's modular construction that looks, feels and performs like a custom build, because that's what it is."
- Accordion: "Value" (open) — "As modular builders, we balance cost efficiency, quality materials and considered design, so your home holds its value long after move-in." / "Quality at Scale" / "Service" / "Fast Delivery" / "Sustainability"; link "Get in Touch →".

## §5 Who We Build For
"Who We Build For" — "Clearway 30's modular solutions are tailored for the private residential and tourism sectors." Accordion "Residential" (open) — "Whether it's a primary residence or a secondary dwelling, our modular homes are architecturally designed with a commitment to design excellence and sustainability, fully customisable within our system, and delivered as a seamless, turnkey solution." / "Learn more →"; "Tourism" (closed).

## §6 Process
"Our Process: A Narrative of Assembly" — "As modular home builders, we combine design thinking with manufacturing discipline to deliver homes in as little as four months. Our six-stage process reduces risk, minimises delays and keeps costs predictable, with one dedicated team guiding you from first conversation through to final handover." Stages: "01 Groundwork" — "During an initial consultation, we learn about your vision and assess the site to determine design possibilities, costings, build timeframes, and next steps." / "Learn more →"; "02 Concept Design".

## §7 Design Series
"Explore our Design Series" — carousel with dots: "Urban Series" — "Through careful planning and flexible living environments, the Urban Series maximises the potential of high-density sites to deliver spacious living and privacy where it is needed." / "Learn More →"; "Rural Series"; "Coastal Series".

## §8 Fixtures & Finishes
"Fixtures & Finishes" — "Clearway 30 offers three tiers of fixtures and finishes: Essentials, Refined, and Signature. Comprising Australian-made products where possible, our three tiers cater to diverse needs and budgets." / "Learn more our fixtures & finishes on the design page →". Interior image with two white square "+" buttons and zone labels "Living", "Dining", "Bathroom".

## §9 Contact form
"Ready to Get Started? Tell us a little about you and your build."
- "I'm a": Homeowner / Developer / Institutional
- "I'm interested in a": New Home / Secondary Dwelling / Studio / Holiday Home / Home Extension
- "Location": Brisbane / Regional Queensland / Regional New South Wales / Sydney / Melbourne / Elsewhere
- "Budget": $250,000+ / $350,000+ / $500,000+ / $650,000+ / $1M+ / $2M+
- "Rooms required": 1 / 2 / 3 / 4 / 5+
- Fields: Name, Surname, Email, Phone, Message; checkbox "Sign me up for the Clearway 30 newsletter"; "By submitting this form you accept our Privacy Policy."; "Submit →".

## §10 Footer
"Clearway 30™" / "Stay Updated →" / "Clearway 30 acknowledges the Traditional Owners of lands on which we operate throughout Australia. We pay our respects to Elders past, present, and emerging." / "12 Example Street, Rivergate Q 4000" / "+61 7 0000 0000" / "hello@clearway30.example" / "Instagram" / "LinkedIn" / "Why Clearway 30" / "About Us" / "Work With Us" / "Our Process" / "Design" / "Contact" / "FAQs" / "Disclaimer & Privacy" / "Credits".

## §11 Design view
Top: "Modular Home Designs & Floor Plans" over a city-view interior photo, with the "Urban Series" card (same copy as §7). Mid-page: "Coastal Series" — "Built to endure harsh conditions, the Coastal Series combines protective design solutions with a restrained material palette and a sense of openness." Clicking "Design" lands scrolled to this Coastal card. Nothing else on this page was captured.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero blurry on first loads, sharp later (low-res placeholder fading out) | load | not verified, not built | code: placeholder fade 500 ms linear |
| 2 | Header: transparent blueprint frame → white bar | scroll | not verified | code candidate: 0.5 s ease |
| 3 | Accordion / series dots / "+" hotspots | hover / click | not verified, no motion seen | code candidates: accordion 0.5 s ease, content 0.4 s ease 0.25 s delay, dots 0.4 s, image zoom 0.65 s |

Code-only keyframes: text fade 0.65 s ease; fade-in 0.45 s ease 0.35 s delay.

## Responsive
Only desktop observed. Measured breakpoints: 500 / 750 / 1000 / 1200 / 1600 px. Stack two-column blocks below 750px.

## What Does Not Exist
Cookie banner, process stages 03–06, hotspot tooltips, other Design-page text, working form submission.

## Build
One `index.html`, inline CSS and JS; hash route `#/design` that scrolls to the Coastal card; header switches to a white bar after scrolling; accordions toggle with a short ease; gradient placeholders; generic sans stack; square corners.

## Verify
- Blueprint header over a sharp hero with the white H1.
- Value accordion (Value open), Who We Build For (Residential open), stages 01–02 only, three series, Fixtures with two "+" buttons, full form, footer.
- Design link opens the Design view at the Coastal Series card.
- No external requests, no `<video>`, reduced motion removes transitions.

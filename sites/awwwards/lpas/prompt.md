# Oakhaven Studio Co — Process-Driven Architecture and Interiors Studio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer building calm, editorial architecture-studio sites: warm photography, quiet large headlines and one distinctive pinned market track.

## Goal
Rebuild Oakhaven Studio Co (oakhavenstudioco.example), a fictional studio with offices in the fictional cities of Alder Ford and Port Linden, as one `index.html` with hash routes: home, About and portfolio project pages.

## Rules
1. Copy text verbatim. "Human Centered" has no hyphen. The process heading is "Listen. Plan. Analyze. Shape.".
2. No loader, cookie banner, "Get in touch" section or contact form.
3. Truncated update rows stay cut off.
4. Photos and the hero footage are labelled placeholders; no video element.
5. Invent no project meta, galleries or text for projects other than "1900 Park Center".
6. The menu traps focus, closes on Escape and returns focus to "Menu".

---

# Replica Specification

## §1 Colour and type (described, no hex published)
White page, black text; warm natural photography (brick red, timber, greenery, warm greys); market panels: warm taupe, rust brown, pale blue-grey, sage green-grey, peach tan; black menu overlay; charcoal footer. Clean geometric sans only; H1 very large, light, white, bottom left; small eyebrow labels.

## §2 Header and menu
Fixed "OH/S" left, "Menu" with hamburger right (label toggles "Close"). Overlay: large left "Housing", "Interiors", "Higher Education", "Civic", "Commercial"; smaller right "Portfolio", "Latest Updates", "About", "Culture", "Careers", "Contact", "Photogram", "Network", "Friendbook"; office blocks "Alder Ford" and "Port Linden" at the bottom.

## §3 Home
1. Hero footage with dark overlay (scenes change: brick kitchen with people at a table; design studio with a colourful mural; workshop with whiteboard and sticky notes): "Architecture + Interiors", "A Market-Focused Approach", "Scroll to explore →", H1 "We're a process driven architecture and interior design studio", "Explore page".
2. Pinned horizontal track over the hero, photo above a coloured panel, "n / 5": "Housing" "Residential" with "Affordable Housing", "Student Housing", "Market Rate Housing", "Senior Housing"; "Interiors" "Design for / everyday life"; "Higher Education" "Architecture for / academic community"; "Civic" "Architecture in / service"; "Commercial" "Design for / business value".
3. "Clear Process. Creative Results. Human Centered. Always Curious.", "Listen. Plan. Analyze. Shape.", "At Oakhaven Studio Co, we design with people at the center and purpose at every turn. We believe great architecture starts by listening, truly listening, to the communities, students, families, and leaders who will live, learn, and grow in the spaces we create. Our process is open, honest, and relentlessly collaborative.", "More about us →".
4. "A selection of our work", "All projects →", "See our focus cases": "Housing 40", "Interiors 18", "Higher Education 13", "Civic 6", "Commercial 14". Asymmetric grid, first and last tiles large with a diagonally clipped corner: "Las Colinas College Academic Support Building" (Larkmoor, CD), "Prosper at Fenton Ranch" (Rosefield, CD), "North Valley Health Fordham Medical Care Clinic" (Fordham, CD), "The Fenwick" (Alder Ford, CD), "State Highway Patrol Tahoma Field Office" (Tahoma, CD), "The Ember" (Emberton, CD).
5. "Latest updates", ruled rows "Photogram: [date]", date right: 30 Oct 2026 "Happy Halloween from Oakhaven Studio Co! Teamwork makes the scream work." "10.30.26"; 28 Oct "We'll see you in Palm Hollow for the CCFB Conference!" "10.28.26"; 24 Sep "It was a big day for Oakhaven Studio Co at the Alder Ford Business Journal's Best Real Estate Projects of the Ye…" "09.24.26"; 21 May "We are proud to share that Pleasant Glen Apartments received the Affordable Housing Development of…" "05.21.26"; 12 May "Oakhaven Studio Co will be at the DBA-West 2026 Education Summit & Awards May 17-20 in Mesa Vista. Please say hell…" "05.12.26"; 26 Mar "We'll be at the Facilityline College & University Facilities 2026 Conference March 30-31. Say hello!" "03.26.26". "All news".
6. Footer photo (timber-slat lounge, fireplace, armchair): "Our Focus" with the five markets, "Explore our" "Portfolio"; secondary links; offices "Alder Ford — 41 Mill Street, Suite 150, Alder Ford, CD 00811 — 000 443 0101" and "Port Linden — 22 Kiln Street, Suite 250, Port Linden, CD 00607 — 000 213 0102", each "E-mail"; "© 2026. All rights reserved.", "Back to top ↑", "Website by Alias".

## §4 About
"With offices in Alder Ford and Port Linden, Oakhaven Studio Co works collaboratively with clients on higher education, civic, mixed-use, housing, commercial, and adaptive-reuse projects that respond to context, community, and purpose. Our philosophy reflects a collaborative process that unites design disciplines and client goals to produce thoughtful, lasting built environments. Our work emphasizes environmental responsibility, sense of place, and design excellence that supports both performance and community value." Studio story: a 12,000 sq ft industrial building from 1925 with its gantry crane and skylights preserved, glass wall systems, a pergola meeting structure and unassigned workstations.

## §5 Project page
"1900 Park Center"; "Familiar gabled and shed roof forms are reimagined through contemporary massing and materials, demonstrating how affordable housing can add a progressive new chapter to the community's architectural character."; "1900 Park Center Apartments brings 140 affordable homes to a vacant 3.5 acre site in Alder Ford, serving households earning between 30 and 70 percent of Area Median Income. Four residential buildings offer a mix of one, two, and three bedroom apartments, with the potential for homes dedicated to individuals and families with intellectual and developmental disabilities. A central clubhouse, resident services, shared amenities, bicycle facilities, landscaped pathways, and extensive electric vehicle infrastructure support an inclusive and connected community."; then the offices.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero footage loops through scenes | load | observed |
| 2 | Market cards slide in, pause centred, leave left; next one peeks | scroll, reversible | observed |
| 3 | Menu overlay, "Menu" ↔ "Close" | click | observed |
| 4 | Dark round "Explore" badge follows the cursor | hover on images | observed |
| 5 | Preview card follows the cursor | hover on update rows | observed |
| 6 | Smooth "Back to top" | click | observed |

No durations or easings were verified; no entrance reveals, parallax or zoom.

## Responsive
Only 1919×998 observed; on phones the market cards stack and cursor badges are off.

## Build
One `index.html`, inline CSS/JS. Reduced motion: stacked cards, static scene, instant menu.

## Verify
- The market track steps through five cards; every project card opens a project page.

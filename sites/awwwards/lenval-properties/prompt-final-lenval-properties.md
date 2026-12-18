# Driftless — Luxury Property Developer (1:1 Replica Prompt)

## Role
You are a front-end developer who builds restrained luxury-property sites: high-contrast serif, long pinned scrolls and a header that changes colour with what is under it.

## Goal
Rebuild Driftless (driftless.example), a fictional developer in the fictional Gulf city of Al Marsa, as one `index.html` with hash routes: home, about, contact and a styled 404 (pricing, blog, careers).

## Rules
1. Copy text verbatim. No prices, forms, carousel or video; every photo and sketch is a labelled placeholder.
2. Process steps 2.0–5.0 show their titles only, with a visible note; never write their descriptions.
3. Cookie panel bottom left on every page with non-functional "ACCEPT" and "DECLINE".
4. Inline nav, no menu button. The 404 header has no "LET'S TALK".

---

# Replica Specification

## §1 Palette and type (visual estimates)
Near black #141210, charcoal #23211E, bronze #8A6B4A, cream #F2EDE4, pale beige #E8E2D6, white, maroon #4A2C2A (cookie). Elegant high-contrast serif headings; small uppercase sans labels and nav.

## §2 Chrome
Header: "ABOUT US", "PROJECTS", "CONTACT"; centred "Driftless"; live Gulf clock and "LET'S TALK" with a black dot.
Loader on every page: "A New Standard Of Living" with a counting percentage.
Cookie: "COOKIES — Driftless uses cookies to deliver a considered browsing experience. No data is shared with third parties."

## §3 Home
1. Hero villa still: "Creators of Refined Living & Iconic Spaces" bottom right, "scroll to explore" bottom left, "Project J — P3, Reed Island, Al Marsa".
2. About (charcoal): "TO CRAFT EXCEPTIONAL Driftless AND REFINED EXPERIENCES.", "Driftless develops timeless landmarks shaped by architecture, design and creative landscapes with a deep understanding of contemporary luxury. Each project begins with a clear vision — to create spaces that balance elegance, privacy and enduring comfort. The result is architecture that is timeless and quietly distinctive.", "LEARN MORE ↗".
3. Projects: "Exceptional" / "Exceptional Spaces for Refined Living"; "Mission": "To deliver a seamless alignment of investment intellect and high-design sophistication — controlling the narrative from conceptual strategy to spatial execution to cultivate global masterpieces of enduring relevance."; cards "Project S — Reed Island, Al Marsa", "Project J — Reed Island, Al Marsa", "The Den — Frond Bay, Port Selene"; full-bleed photo with a round "VIEW PROJECT".
4. "Architecture for a Bespoke Life" (cream, black-and-white sketch), "LEARN MORE ↗".
5. "Creating Generational Spaces" — three words spread over a dusk terrace; "Each project begins with a clear vision to create spaces that balance elegance, privacy, and a strong sense of place. The result is architecture that feels timeless and quietly distinctive."
6. Process: "1.0 THE OPPORTUNITY" ("The Opportunity — Identifying exceptional land and unique opportunities with the potential to become landmark developments.", "LET'S TALK"), "2.0 INVESTMENT ANALYSIS", "3.0 THE PARTNERS", "4.0 PROJECT MANAGEMENT", "5.0 SALE EXECUTION".
7. Integrity: "Every Driftless development begins and ends with the highest standards of integrity", "LET'S TALK".
Footer: giant faint "Driftless"; "EXPLORE": "Home", "About us", "Projects", "Contact"; "Driftless — M. hello@driftless.example", "Driftless GROUP — M. hello@driftless.example"; "©2026. Driftless GROUP. ALL RIGHTS RESERVED", "PRIVACY POLICY, TERMS OF USE", "MADE BY ALPHAOMEGA", round arrow button.

## §4 About
"A Developer Building For Generations", "Driftless GROUP", "Driftless is a privately held property development company based in Al Marsa…"; "OUR VALUES": "At Driftless, integrity, quality, and client focus are the foundation of everything we do…" — "KARIM R. AL NASSER, Founder, Driftless Group"; "WHAT WE DO"; "OUR AMBITION IS TO CREATE TIMELESS, ICONIC DEVELOPMENTS THAT ENRICH LIVES AND ENDURE FOR GENERATIONS."; "OUR CORE / End to End Luxury Developments", "HELPING OUR PARTNERS / Advisory", "BESPOKE SOLUTIONS / Strategic Partnerships"; "Partnership"; "BEGIN THE CONVERSATION"; "P3 PROJECT J — Reed Island, Al Marsa"; the integrity quote.

## §5 Contact and 404
Contact: "GET IN TOUCH", "We Look Forward to Partnering with You", "Write us", "hello@driftless.example", "We do not advertise. We respond. If you have found us, you already know what you are looking for. Every message is read and answered personally, in complete confidence.", "LET'S TALK".
404: "Nothing Found", "The page you're looking for has moved or no longer exists. Allow us to direct you properly.", "RETURN HOME ↗", giant "404".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader count | page load | verified |
| 2 | Header white ↔ black | scroll | verified |
| 3 | Pinned hero and project images pan slowly | scroll | verified |
| 4 | Gulf clock ticks | always | verified |
| 5 | Thin diagonal cursor line | mouse | not verified, omit |

## Responsive
Only desktop observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loader, no pinning.

## Verify
- Header colour flips between dark and light sections; /pricing shows the 404.

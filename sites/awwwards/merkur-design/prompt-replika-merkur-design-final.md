# Type & Grid Press — UX/UI Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, grid-based agency sites with huge condensed uppercase type and a scroll-driven dotted 3D globe.

## Goal
Build a 1:1 replica of Type & Grid Press ("Type & Grid Press · Human-Centered UX/UI & Digital Systems Design Agency"), a fictional UX/UI and digital systems agency. One `index.html` with hash routes: home (one long page), `#/about`, `#/contact`, and any other path (`#/pricing`, `#/blog`, `#/careers`) showing the 404 "YOU'RE LOST". English copy verbatim.

## Rules
- Colours (visual estimates): light off-white `#EDEDEA` background, black `#111111` for text, globe particles, footer and cookie banner, white on black. Type is large uppercase condensed (exact weight unverified); body is plain sans. Use generic stacks.
- Imagery is drawn in CSS: a rotating black dot-sphere (CSS dot pattern), project cards as flat panels, a laptop-dashboard mock with sample figures, an isometric layered illustration. No video, no loader, no marquee, no pop-up.
- Sample numbers in the dashboard mock ("$41.324.123", "$18.345.100", "£5.346.290", "€26.450.020") are mock data, not agency prices. The agency has no prices, plans or pricing page.
- Header shows only a black "IIID" logo on the left and a round black four-dot menu button on the right; the menu overlay was never opened. A vertical black badge "W. HONORS" sits on the right edge.
- Cookie banner, bottom left, black: "We use cookies on our site to provide you with a better service and to improve the user experience." with buttons "DETAILS" and "OK" (do nothing).
- Durations were not recorded except the hover transition (400 ms, cubic-bezier(0.1, 0, 0.3, 1)); use that for reveals. Honour `prefers-reduced-motion`.
- Desktop only observed; stack to two columns on narrow screens.

---

# Replica Specification

## §1 Hero
A black dot-sphere over the light field with "ROTATE" at its centre; a card at bottom right "LAST PROJECT" showing "HARMONSOFT" / "MANAGEMENT DASHBOARD UX/UI DESIGN", which rotates automatically to "ISLAY MATTRESS". On scroll the sphere zooms and the headline "MAKE WORK THAT MATTERS TO YOU" fades in.

## §2 What we do
"UX Research and Design", "Dashboard/HMI", "Mobile/Web App", "Website", "E-Commerce", "Experiential", "Digital Product", "Design System", "No/Low-Code".

## §3 Client strip
"ORBITAL FORGE", "ROYAL KENNEL", "HARBOR UNIVERSITY", "NORTHMERE COUNCIL", "HYDROMARK", "VALMARIN BANK", "HOPS HARBOUR", "NIMBA SLEEP".

## §4 Highlighted works
"THE OUTCOME OF" / "OUR HIGHLIGHTED WORKS". Horizontally scrollable cards with counter "1 / 8", "Previous slide", "Next slide", link "ALL PROJECTS". Projects: "ISLAY MATTRESS", "E-COMMERCE UX/UI", "QUANTIA", "HARMONSOFT", "NIMBA SLEEP", "ROYAL KENNEL", "ORBITAL FORGE", "HYDROMARK", "HOPS HARBOUR", "WHIZZLY", "VOXELL", "ARCA MATTRESS", "Netsure", "PANORAMA ONE".

## §5 Statement
"WE DESIGN, YOU DECIDE. CLARITY IS ALWAYS THE GOAL."

## §6 Dashboard section
"QUANTIA": a laptop-dashboard finance mock with the sample figures above.

## §7 Method
"WHAT IS THE METHOD OF?" / "HUMAN + DIGITAL + SYSTEMS", an isometric layered illustration, "3 STEPS": "01 EMPATHY", "02 STRATEGIC", "03 CREATIVE".

## §8 Closing statements
"YOUR IDEAS, DESIGNED..." / "WE TURN IDEAS INTO SYSTEMS THAT SCALE."; "OUR EXPERTISE"; "WE'RE PART OF A BIGGER ECOSYSTEM"; "WE'RE JUST GETTING STARTED".

## §9 Journal
"NEW AT Type & Grid Press" / "INSIDE OUT", "ALL POSTS", dated "Nov 18, 2025", "Nov 10, 2025", "Oct 28, 2025", "Oct 22, 2025" (article titles were not recorded).

## §10 Footer (black)
"Start with a conversation." / "Build with clarity.", button "Get in Touch", "Valmarin 06:19 pm" and "Port Halden 09:19 pm" (times at observation), "5 Birch Rd, Valmarin, VM1 2AB, Northmere", "+00-555-010-0285", "12 Harbour Plaza, Port Halden, Northmere", "+00-555-010-0481", "hello@typegridpress.example", "Linkedup", "Snapgram".

## §11 About page
"ABOUT US" / "OUR MOLECULES"; counts "20+", "120+", "18", "200", "400+", "7", "12+", "15"; engagement models "Project Based", "Retainer/Ongoing Support", "Startup/MVP to Product".

## §12 Contact page
"We're here."; form "Your name", "E-Mail address", "Phone", "Company name", "Tell us about project", "Send" (does nothing); "Game" with "Score 0 Play"; "Visualizer" with "Open"; "Listening Room" with tabs "Pulse", "LOW TIDE", "Calm" and a track list (track titles not recorded; the player is a stand-in, "Tunebox").

## §13 404
"404", "YOU'RE LOST", links "Works" and "Home".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Dot-sphere rotates and zooms | scroll | verified |
| 2 | Headline fades in | scroll | verified |
| 3 | "LAST PROJECT" card rotates | load | verified |
| 4 | Project carousel scrolls horizontally | scroll | verified |
| 5 | Menu overlay, hover states, cookie buttons, form, game, visualizer, player | click / hover | unobserved |
| 6 | Video, loader, marquee, pop-up | n/a | do not exist |

## Responsive
Not verified; stack to two columns under 800 px.

## What Does Not Exist
Prices or plans, pricing / blog / careers pages (all 404), video, autoplay, loader, marquee, pop-up.

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks.

## Verify
- The sphere zooms and the headline appears while scrolling the hero.
- `#/pricing` shows the 404 page.
- The carousel counter reads "1 / 8" at the start.

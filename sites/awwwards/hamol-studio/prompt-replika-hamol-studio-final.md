# Rule & Space Collective — Venture Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds immersive single-page studio sites with a dark space scene, a draggable orbital project showcase and large sans-serif headlines.

## Goal
Build a 1:1 replica of the Rule & Space Collective site, a fictional creative and venture studio ("We build ideas into companies"). One long scrolling HTML page with a hash-routed 404 view. English copy is kept exactly as written here.

## Rules
- Copy strings verbatim. Keep the hero counter "01/05" even though ten projects are listed — do not "fix" it.
- No loader, no cookie banner, no pop-up, no modal, no marquee, no auto-advancing carousel, no autoplay video, no `<video>` tag. The orbital scene is CSS (faceted meteors drawn with `clip-path`), moved only by scroll, drag or click.
- "Play" buttons and "Watch the story" open nothing: show them as labelled, non-functional panels.
- The only prices are the three service prices in euros as written below. Write no three-letter currency code.
- Respect `prefers-reduced-motion`; below 900px stack all columns.

---

# Replica Specification

## §1 Identity
- Brand: **Rule & Space Collective.** (logo with trailing full stop). Page title "Rule & Space Collective — We build ideas into companies". Fictional studio with fictional products and people.

## §2 Site Map
One page. The nav links "Projects", "Services", "Studio", "Approach", "Contact", "Story" scroll to sections. Hash routes `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` (and any other `#/…`) all show the same 404 view.

## §3 Colour Palette
| Colour | Hex | Use |
|---|---|---|
| Charcoal | `#141414` (scene `#050711`) | main background |
| Cream white | `#F2F0EA` | text and pill buttons |
| Emerald | `#1DBA8A` | glow, large faceted green meteor |
| Deep blue | `#1E3A8A` | second meteor |
| Grey-green | `#6B7A6A` | rocky planet at the foot of the hero |
| Pale accents | `#C5DBE7`, `#8CBDAD` | thin lines, spinner-like details |

## §4 Typography
Single clean geometric sans (stand-in system geometric sans). Very large headings (hero H1 clamp(48px, 4.5vw, 82px), line-height 1.06, letter-spacing -0.057em). Small uppercase labels.

## §5 Layout
Centred pill navigation at the top, left-aligned hero text with a big orbital 3D-looking scene on the right, then full-width stacked sections, a numbered 10-item project list, three-column services and approach rows, people cards and a large footer heading.

## §6 Section Order and Spec
1. **Header** — logo "Rule & Space Collective.", pill nav "Projects", "Services", "Studio", "Approach", "Contact", "Story", language pill "NL", button "Let's talk" (scrolls to the footer).
2. **Hero** — label "CREATIVE & VENTURE STUDIO", H1 "We turn ideas into cool brands.", link "Explore our work", hint "Scroll to explore · Drag to rotate · Click to open", counter "01/05", right-edge label "THE ORBITAL COLLECTION". Dark space scene: a large faceted green meteor with an "R" marked "01 Orbitrank" and "GEO Agency", and a small faceted blue meteor below it; scroll, drag or click changes the featured project and counter ("01/05", "01 Orbitrank"). Opacity transition .65s on the scene surface.
3. **An international vision** — label "AN INTERNATIONAL VISION", H2 "Built here. Connected everywhere.", city buttons "New York", "London", "Valmarin", "Singapore" over a CSS globe, caption "Earth imagery · public satellite archive", links "Build with us" and "Explore our projects".
4. **Projects** — label "A CONSTELLATION OF IDEAS", H2 "Built with intention.", "01 —10", ten numbered rows, each marked "Active":
   01 Orbitrank GEO Agency · 02 Spiderly AI GEO SaaS · 03 BrokerBay Broker Comparison · 04 Hartmoor Concrete Construction · 05 Rime Frozen Bakery · 06 LensList AI Visibility Directory · 07 ThreadVetted Forum Marketing Directory · 08 TagForge AI Naming Tool · 09 Payroute360 Payment Comparison · 10 Glyphmaker QR Design Tool.
5. **Services** — H2 "What we build for others"; three cards: "Websites and web apps" — "from €800", "without VAT (€984 with VAT)"; "Custom software" — "from €490", "without VAT (€602.70 with VAT)"; "AI visibility" — "from €390", "without VAT (€479.70 with VAT)". Link "See all services".
6. **Studio** — "Rule & Space Collective / THE STUDIO", H2 "From possibility to a working business.", link "Meet the people"; three numbered items "01 Strategy", "02 Design", "03 Technology", each with a "Play" button (labelled panel, non-functional); lines "Independent in spirit. Connected by craft." and "10 projects. One studio."; H2 "Different expertise. Shared ambition."; three people: "Tomas Ardent — Co-founder · Technology & Product", "Mira Holloway — Co-founder · Growth & AI Visibility", "Ivo Brandt — Software Engineer · Cloud & Backend"; link "How two friends became a studio." / "Watch the story".
7. **Approach** — label "OUR APPROACH", H2 "Different ideas. The same care.", three steps "01 DISCOVER — Find the right problem.", "02 MAKE — Make the complex feel simple.", "03 EVOLVE — Keep making it better."
8. **Footer** — "START A CONVERSATION", H2 "Let's build what comes next.", three block figures building a rocket (CSS), "hello@rulespacecollective.example", "© 2026 Rule & Space Collective", "Back to top", "Operator", "Privacy policy", "Terms", badges "Design Honorable Mention" and "Builder Expert 2026".
9. **404 view** — title "Page not found — Rule & Space Collective", label "404 / OUT OF ORBIT", H1 "Let's find your way back.", button "Explore our work", line "Deze pagina bestaat niet."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Orbital portfolio | scroll / drag | featured project and counter change, meteors sit around an orbit | 650ms opacity | verified |
| 2 | Scroll-driven section changes | scroll | sections change as the page scrolls | 650ms opacity | verified |
| 3 | Clicks, hovers, city buttons, "Play", "Watch the story", language pill | click / hover | not tested | not timed | unverified |
| 4 | Loader, autoplay video, auto carousel, pop-up, modal, marquee | — | do not exist | — | absent |

## Responsive
Only desktop was observed; below 900px stack the hero, services and approach rows to one column and let the scene sit under the text.

## What Does Not Exist
Loader, autoplay video, auto-advancing carousel, pop-up, modal, marquee, cookie banner, real pages for pricing, about, blog, contact or careers (all 404), prices other than the three service prices. Do not add "EST. 2025", "10 PRODUCTS LAUNCHED", "3 FOUNDERS" or "Start the story": they were not confirmed.

## Build
One `index.html`, inline CSS and JS, CSS-only visuals, hash routing for the 404 view.

## Verify
- Hero counter reads "01/05" and changes on scroll, drag and click; the project list still has ten rows.
- Services show only the three € prices; no other price appears.
- Every `#/…` route shows the 404 view; no `<video>`, no loader, no cookie banner.

# Metrik — Defence Deep-Tech Venture Capital Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds sober, institutional venture-capital sites on deep navy with one bright cyan accent and precise GSAP-style reveals.

## Goal
Build a 1:1 replica of the Metrik homepage, a fictional venture capital firm backed by twenty-four allied nations that invests in deep tech for defence, security and resilience. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Copy text verbatim, including the typo "Innvoation".

## Rules
- Colours: navy `#051230` background, light `#EAF3FD`, cyan-blue accent `#22C7FF` for section labels, links and the portfolio band, grey `#CACACA`, white text. Photos become CSS gradient placeholders.
- Type: one clean upright sans stack; hero H1 very large, thin uppercase (fluid, about max(4.07rem, 5vw)); section headings bold uppercase; mono stack for small figures. Generic font stacks only.
- Almost no border radius. Default transition .25s cubic-bezier(.4,0,.2,1); viewport fade-up .8s from translateY(1.5rem).
- The cookie panel exists on the source but is NOT built. No loader.
- Truncated logo names ("...aerospace", "LAKI...") stay truncated.
- Respect `prefers-reduced-motion` (no word reveal, stats show final values).

---

# Replica Specification

## §1 Identity
Brand "Metrik" (short "Metrik"), English, no login or age gate. Second view "About" exists; only its top was observed.

## §2 Header
Sticky navy bar: logo "Metrik" left; right "ABOUT", "PORTFOLIO", "NEWS & INSIGHTS", "TEAM", "JOBS", "CONTACT".

## §3 Hero
Full-width photo placeholder (people with headsets in front of computers) under the H1 "TWENTY-FOUR ALLIED NATIONS. ONE MISSION" where "ONE MISSION" is the strong part. Load reveal: words rise from yPercent 110 over 1.1s expo-out, stagger .09; strong letters .8s, stagger .035, starting at .55s.

## §4 Mission
Label "OUR MISSION", heading "WE ACCELERATE ALLIED INNOVATION AT PACE AND AT SCALE", text "Metrik is a venture capital firm that sets the direction for the Alliance's defence, security and resilience ecosystem.", link "Learn more about Metrik". Three count-up stats (2.2s expo-out, .15s stagger, digit reels): "30+ Investments", "100+ Adoption Campaigns", "€1.1B Co-Investment Attracted".

## §5 Focus
Label "OUR FOCUS", heading "DEEP TECH FOR DEFENCE, SECURITY, RESILIENCE", text "We invest in and champion scalable technologies built for real-world capability needs, strengthening the Alliance for today and tomorrow.", link "Explore our portfolio".

## §6 Portfolio Companies
Label "OUR PORTFOLIO COMPANIES" over a cyan ticker band of logo names: "...aerospace", "NORTHJOIN CAPITAL", "KELVO", "Fjordline Ferrotech", "TIDEFORGE", "ORBITALIS SPACE", "LAKI...".

## §7 What We Invest In
Label "WHAT WE INVEST IN", tabs "Defence" (active), "Security", "Resilience"; panel "AEGIRA" — "Autonomous systems that protect lives and restore freedom of movement." — counter "1 / 3". Tabs were not clicked on the source; build them static-but-clickable.

## §8 Portfolio Highlights
Label "OUR PORTFOLIO HIGHLIGHTS", heading "FROM INVESTMENT TO REAL WORLD CAPABILITY", card "SKYWARDEN" tagged "DEFENCE" — "Surveillance — 50,000+ operational flight hours, deployed in the field", counter "1 / 5", link "View full Portfolio". No auto-play.

## §9 News & Insights
Label "NEWS & INSIGHTS", heading "WHAT'S HAPPENING ACROSS THE METRIK UNIVERSE". Card 1 "NOVEMBER 21, 2026" — "Six Metrik Innvoation Fund Companies join Allied Edge 2026 in Harbourton". Card 2 "NOVEMBER 12, 2026" — "Our colleague Ulrich Quay". Link "View all Articles".

## §10 Newsletter and Footer
"NEWSLETTER", "STAY AHEAD ON DEEP TECH FOR DEFENCE, SECURITY AND RESILIENCE", field "Your email address...", button "Subscribe Now", consent "Yes, I agree to receive information regarding the latest industry news and trends from the Metrik. I acknowledge that Metrik processes personal data as set out in its Data Protection and Cookie Notice." Columns "EXPLORE" (ABOUT, PORTFOLIO, NEWS & INSIGHTS, TEAM, JOBS), "CONNECT" (CONTACT, LinkedIn), "LEGAL" (Data Protection and Cookie Notice). "© 2026 Metrik", "BACK TO TOP ↑".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Hero word reveal | Load | Words and strong letters rise in | 1.1s expo-out, stagger .09; strong .8s, stagger .035, at .55s (verified) |
| 2 | Stat count-up | Into view (top 85%) | 0 → 30 / 100 / 1.1 | 2.2s expo-out, .15s stagger (verified) |
| 3 | Sticky header | Scroll | Stays at top | — |
| 4 | Hover | Hover | No visible change observed | default .25s |
| 5 | Highlights carousel | Click | Manual only | 600ms (candidate) |
| 6 | Invest tabs | Click | Not observed; built as simple switch | — |
| 7 | Logo ticker | Auto | Band scrolls horizontally | natural value |

## Responsive
Desktop only observed. Collapse columns under 900px; nav wraps under 600px.

## What Does Not Exist
No loader, no built cookie panel, no video, no live links to unobserved pages (TEAM / JOBS / CONTACT are dead labels).

## Build
One `index.html`; JS for the hero split reveal, digit count-up with IntersectionObserver, the tab switch, the About view toggle and back-to-top.

## Verify
- Hero reads "TWENTY-FOUR ALLIED NATIONS. ONE MISSION" after the reveal.
- Stats end at "30+", "100+", "€1.1B"; "Innvoation" typo kept.
- No cookie panel, no external requests; reduced motion respected.

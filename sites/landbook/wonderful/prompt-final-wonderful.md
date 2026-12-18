# Threadline Works — Enterprise AI Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic enterprise landing pages with a full-bleed hero, a long black scroll-driven "OS" section and a black footer with a giant cropped wordmark.

## Goal
Build a 1:1 replica of the Threadline Works homepage ("Threadline Works | The Enterprise AI OS"), a fictional enterprise AI company. One self-contained `index.html`. English copy verbatim.

## Rules
- Do not add pages, prices, statistics, testimonials or content that is not in this specification.
- Photos and the hero video become labelled CSS-gradient panels. No `<video>`, no `<img>`, no external resources; generic font stacks only.
- Do not invent quote text; unread elements (the blurred white pill in the header over the OS section) are built empty.
- Keep the header adaptive: white text over the hero, black over white sections.
- Hex values are visual estimates. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Brand: lowercase wordmark "Threadline Works". Tab title "Threadline Works | The Enterprise AI OS".
- Type: company profile / landing page for an enterprise AI operating system.
- Palette: dark full-bleed hero, white sections, black OS section, black footer; pill buttons (white over dark, black over white). Large light-weight sans headings (weight 300, tight tracking -0.06em, line-height 105%).

## §2 Announcement bar
White bar above the header, centred: small crest + "Official Enterprise AI Partner" + "Read more →". Hidden after scrolling down, returns at the top.

## §3 Header (sticky, colour-adaptive)
Left wordmark "Threadline Works"; centre "Platform", "Industries", "Customers", "Company", "Blog"; right pill "EN" and pill "Get in touch". Translucent blur background over imagery.

## §4 Hero
Full-bleed moving background (city with a telecom tower, then a control room with monitors reading "MOBILE COVERAGE MAP - ZONE 4", "NETWORK OUTFLOW", "TICKET ROUTING SYSTEM", "DATA TRAFFIC & BANDWIDTH"). H1 "Accelerate enterprise AI transformation". Sub-copy "Threadline Works helps enterprises drive AI adoption to unlock their full potential." Buttons "Get in touch" (white pill) and "Explore the platform" (outline pill). Client logo strip at the foot: "NORTHSURE", crest "FC Nordhaven", "T", "A1", "Pireon", "MEOVA", "KERRAN", "PPX" (fictional marks; staggered reveal).

## §5 Customer stories — "Solving the problems that move the business."
4 large cards (first three with photo panels: car, stadium, postal van) then 7 small text tiles:
- "How Corvale Market built an AI-native operation for buying and selling used cars"
- "FC Nordhaven and Threadline Works Announce Enterprise AI Partnership"
- "How Postelia Cut Peak Waiting Times to Zero and Quadrupled Call Capacity in 5 Weeks"
- "How an Argentine emergency care provider moved its contact center to AI in four months"
- "AI resolving issues across a national telecom ↗"
- "Collections and service across 2.5 million clients ↗"
- "The Execution gap no model can close ↗"
- "Internal IT automated across thousands of stations ↗"
- "Billing resolved end-to-end for energy customers ↗"
- "Open by default, competitive by design ↗"
- "91.5% containment rate across millions of customers ↗"

## §6 Black OS section (long, pinned / scroll-driven)
Intro "We bring together the AI platform, the deployment teams, and the strategic partnership to transform how enterprises work." Dotted grid labels in order: "Data", "Alerts", "Permissions", "Skills", "Orchestrator", "CLI", "Evals", "Guardrails", "Workspaces", "Knowledge". Heading "The unified operating layer for the AI-native enterprise", link "Explore the OS". Two blocks: "Deployment teams in every market." / "Local teams who build it with you, then hand it over and move to the next use case." / "See the model"; "Strategy that drives AI transformation." / "Shaping the shift: which problems, what order, how the organization changes." / "Explore the approach".

## §7 Industries — "Deep in regulated, mission-critical industries"
Tabs in order: "Banking", "Telecommunications", "Healthcare", "Retail", "Utilities", "Insurance", "Airlines". Banking open: "Accuracy, Compliance, and Trust", "Explore more", large banking photo panel. Other details were not opened; do not invent them.

## §8 Team — "The team building the future of applied AI."
"A single unified system that compounds the intelligence and execution of the entire workforce, processes, and products. We're early, and we're hiring the people who'll define it." Two big cards: "About us" (light, office photo) and "Careers" (dark, team photo).

## §9 News cards
"Official Enterprise AI Partner — Read more" and "Threadline Works Raises $550M Series C — Read more".

## §10 CTA and footer
CTA "Transform your operating model with Threadline Works." + "Get in touch". Black footer: left wordmark, the same line, "Get in touch", "© 2026 Threadline Works AI B.V.". Columns: Platform — "AI OS Overview", "Threadline Works Agents", "Threadline Works Systems", "Threadline Works AI Gateway", "Wonders", "Deployment", "Strategy"; Industries — the seven industries; Company — "About us", "Customers", "Blog", "Press", "Careers", "Trust Center", "Contact"; Social — "LinkedIn", "X (Twitter)"; Legal — "Legal Policies", "Privacy Policy", "Website Terms of Use", "Candidate Privacy Notice", "Bug Bounty", "AI Safety", "Cookie Settings". Giant cropped watermark "Threadline Works". No address, phone or email.

## §11 Cookie dialog
Fixed bottom-right from first view: "Cookie Settings" / "We use cookies to personalize content, run ads, and analyze traffic." / "Reject" (light grey) and "Accept" (black).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Adaptive sticky header | Scroll | White over hero, black over white sections, blur over imagery | nav panel opacity 240ms cubic-bezier(.22,1,.36,1), blur(10px) | Verified |
| 2 | Hero background scene changes | Load | Scenes cycle (city → control room) | loop | Verified (built as CSS crossfade) |
| 3 | Announcement bar hides on scroll | Scroll | Hidden below the top, returns at top | not timed | Verified |
| 4 | OS section pinned, dot-wave grid | Scroll | Slow progression, labels light up | dot wave ~17s ease-in-out infinite, staggered | Verified |
| 5 | Hero logo stagger reveal | Load | Logos fade/rise one by one | .35s cubic-bezier(.44,0,.56,1), 80ms per slot | Verified |
| 6 | Cookie dialog fixed | Scroll | Stays bottom-right | — | Verified |
| 7 | Loader / other pop-ups | — | None | — | Does not exist |

## Responsive
Breakpoints 809 / 1199px. Under 809px nav collapses to wordmark + "Get in touch", story grid and footer columns stack, logo stagger .15s.

## What Does Not Exist
No loader, no spinner, no pricing page, no testimonials, no other modal besides the cookie dialog, no street address in the footer.

## Build
One `index.html` with inline CSS and JS, gradient/SVG imagery, generic sans stack, links to "#".

## Verify
Section order matches §2–§11; header colour flips over white sections; no external URLs; reduced motion disables the dot wave, crossfade and stagger.

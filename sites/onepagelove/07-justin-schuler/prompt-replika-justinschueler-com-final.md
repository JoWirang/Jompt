# Nolan Reyes 76 — Founder & designer portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://nolanreyes76.example 1:1: a minimal, type-led personal portfolio of a founder and designer in Leipzig who runs the studio tinyfolk and the community folkhaus. Gallery listing published 12 Nov 2026 by Arelo Studio; style Minimal, Scroll Effects, Typographic; white.

## Rules
- Copy text verbatim; keep lowercase company names and truncated titles exactly as captured.
- Add nothing: no hero buttons, search, language switcher, cart, live clock.
- Services are an accordion; Artifacts buttons open dialogs (not pages).
- Uncaptured text (hero middle, accordion bodies, dialog content, signature) stays a placeholder.

---

# Replica Specification

## §1 Identity
Nolan Reyes 76 — https://nolanreyes76.example. Homepage → project case studies (/projects/sonelle …), writing (/thoughts/prompting-naturally), Privacy, Imprint. Socials: ProLink, Chirp, Photogram, Orbitboard. Static, English, white.

## §2 Palette (visual estimates)
White #ffffff; ink #111111; light grey #b5b5b5 (text mid blur-reveal); yellow highlight #fff27a only on "simply know what is good"; white blog cards with soft shadows; green status dot #22c55e.

## §3 Typography
One restrained sans (no published name). The name is the largest type; "Founder & Designer" in small caps; regular–medium weights.

## §4 Layout
Narrow centred editorial column, generous whitespace. Header: small wordmark left, nav right. Fixed bottom bar. Staggered Thoughts cards.

## §5 Header + hero
Wordmark "Nolan Reyes 76". Nav: "About" / "Companies" / "Projects" / "Services" / "Thoughts" / "Artifacts" + "Let's talk". Hero: "Nolan Reyes 76", small caps "Founder & Designer", paragraph fragments: "I am the founder of Tinyfolk and Folkhaus… I love building businesses and making products. In today's world of AI generated everything, I care more than ever about craft, quality and beauty…" with yellow highlight on "simply know what is good".

## §6 Now, Companies, Own products
- "Now": "I lead Daybreak Mechanics as the Head of Design" / "I build Tinyfolk and Folkhaus".
- "Companies": "folkhaus" — "Leipzig's creative home. A community of 200+ freelancers and startups in Leipzig."; "tinyfolk" — "We design and build digital products — focused, fast and beautiful."
- "Own products": "Werka" / "Handbook" / "amae" / "hoova".

## §7 Projects and Services
- "Projects": "Sonelle" — "Design engineer" — "2025–Present"; "Werka" — "2025"; "Handbook" — "2025"; "glimpses.example" — "2025"; "amae" — "2023"; "hoova" — "2018–Present".
- "Services" accordion: "01" Fractional design lead; "02" Brand and product design; "03" AI design engineering; "04" Strategic design partner.

## §8 Thoughts, Artifacts, footer, bottom bar
- "Thoughts": "The taste gap: why our tools are better at making than at judging"; "Let me be bold: We need the new…" (truncated).
- "Artifacts": small buttons opening dialogs: "posters", "motion", "brand trailer", "etc.".
- Footer: "hello@nolanreyes76.example", "tinyfolk", "Contact", "Privacy", "Imprint", socials; signature and photo (stand-in).
- Fixed bottom bar: "Draw on this page (E)" and pill "Open for new projects"; "Available" copies the email and becomes "Email copied".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Blur-to-sharp text | load/scroll | Lines start blurred and grey, sharpen to black line by line | verified |
| 2 | Bottom fade | scroll | Text near the bottom fades to white | verified |
| 3 | Fade-in cards | scroll | Thoughts/Companies cards fade in at the viewport edge | verified |
| 4 | Project hover preview | hover | Collapsed link expands into a large preview card | verified |
| 5 | Services accordion | click | Chevron flips, description opens | verified |
| 6 | Copy email | click | "Available" → "Email copied" | verified |
| 7 | Artifacts dialog | click | Opens a modal | verified |
| 8 | Draw on page | click / "E" | Enables freehand drawing | verified |
| 9 | No preloader, parallax or marquee | — | Not present | verified |

## Responsive
Not recorded; the narrow column simply fits small screens.

## What Does Not Exist
No hero buttons, search, language switcher, cart, live clock, copyright line, cookie banner or embeds.

## Build
One self-contained HTML file, inline CSS/JS (canvas for drawing). Respect prefers-reduced-motion (no blur reveal).

## Verify
Compare side by side; log No. | Section | Source | Replica | Fix | Priority, worst first.

# Note & Type — Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a front-end developer who builds editorial studio sites: a counting preloader, stacked full-screen projects and refined serif-and-mono type.

## Goal
Replicate the home and Studio pages of Note & Type, a fictional design studio. One `index.html` with two views. English copy verbatim.

## Rules
- Copy exactly, including the missing full stop at the end of the Branding paragraph.
- Percepta and Crystal Group have no "EXPLORE →" pill. Only Vektor Corp has tags in the archive.
- "Work", "Contact", "EXPLORE →", "WORK WITH US", "SHOW MORE" and footer links do nothing.
- No cookie banner, prices, forms or login.
- Photographs are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Palette and type
Off-white #FAF9F5, ink #19191A, red accent #B92C2D used sparingly, pale grey archive and footer. A serif with italic cut for headings, mono for small spaced capitals.

## §2 Preloader and header
Off-white: large "Note & Type" centred, "LOADING" and a counter 0%→100% bottom-left. Header: "Work, Studio, Contact" left (current page underlined), "LIST" underlined at centre, a "RU" pill right.

## §3 Stacked projects (one screen each)
1. "HERON VOYAGES": mountain coast at dusk with a cruise ship in a fjord, "EXPLORE →".
2. "ZEPHYR GROUP": white building, pink-red sports car, bright green phone screen, pill.
3. "GLIMMER": pale pink-beige with a small image strip bottom-right, pill.
4. "BEYOND THE ARENA": stadium, pill.
5. "PERCEPTA": dark profile of a woman's face, with "We Build Impact Through Design."
6. "CRYSTAL GROUP": dark photo with a red car, a hand holding a card, a white ring logo.
7. "HANGAR MUSEUM": pale pink with a large orange-red 3D form, "STRATEGY, DIGITAL DESIGN (2022)", pill.

## §4 Archive, wordmark, footer
"ARCHIVE": "Vektor Corp" (tablet image, "BRAND, STRATEGY, DIGITAL DESIGN", "(2025)"), "Plakat Daily", "Norr", "Primer", "Trade Media", "Northbank", "Plakat". A giant outlined "Note & Type" rises, with "WORK WITH US". Footer: "We Build Impact Through Design.", "DEVELOPED BY MILA SOREN", "EMAIL, PHOTOS, FOLIO, NETWORK, CHANNEL", "Note & Type © 2010–2026".

## §5 Studio view
"From Vision to Value." / "By blending design thinking, business insight, and human empathy, we help brands grow through clarity and craft. We build strategies, identities, and digital experiences that connect meaning with performance." Three small project images and a black wordmark bottom-left; text in a narrow right column.

**"1 Our Capabilities"**
- "Research and Strategy": "Every project starts with understanding the market, the audience, and the brand itself. Research and strategic sessions bring clarity around purpose and positioning. From there, we find the words: naming, narrative, and tone of voice." — MARKET AND AUDIENCE RESEARCH; BRAND AND COMPETITIVE ANALYSIS; BRAND PLATFORM (PURPOSE, VISION, VALUES, POSITIONING); NAMING, STRATEGIC NARRATIVE AND KEY MESSAGING; ROADMAP AND ARCHITECTURE
- "Branding": "Grounded in strategy, we translate brand meaning into a coherent visual language — from logo and typography to imagery systems and branded materials — ensuring clarity, confidence, and consistency" — LOGO DESIGN AND VISUAL IDENTITY; TYPOGRAPHY, COLOR AND IMAGERY SYSTEMS; KEY VISUALS AND BRANDED MATERIALS; BRAND GUIDELINES AND IMPLEMENTATION; ART DIRECTION AND LAUNCH SUPPORT
- "Digital Design": "We craft digital experiences with structure and sensitivity. From websites to mobile apps and interactive platforms, each design is rooted in purpose, refined in execution, and built to adapt." — UX/UI AND PRODUCT DESIGN; PROTOTYPING AND USER TESTING; INTERACTIONS, 3D AND MOTION DESIGN; DESIGN SYSTEMS AND DOCUMENTATION; ACCESSIBILITY AND RESPONSIVE DESIGN
- "Development": "Our development team ensures every digital experience performs seamlessly — fast, accessible, and easy to maintain. We translate visual ideas into stable, high-performing products." — FRONT-/BACK-END AND MOBILE DEVELOPMENT; CMS AND CUSTOM INTEGRATION; PERFORMANCE OPTIMIZATION; QA, TESTING, AND ACCESSIBILITY COMPLIANCE; ONGOING MAINTENANCE AND SUPPORT
- "Corporate Retainer": "We work as an extension of in-house teams, providing ongoing strategic and creative support. This partnership model allows our clients to move faster, stay consistent, and maintain the same level of quality across every touchpoint." — CONTINUOUS DESIGN SUPPORT; ART DIRECTION AND CONTENT CREATION; CAMPAIGN AND COMMUNICATION DESIGN; PRODUCT DESIGN CONSULTING; WORKSHOPS AND CREATIVE SESSIONS

**"2 Studio Principles"**: "Clarity First" ("We make complex ideas simple and meaningful, shaping design that feels intuitive and refined."), "Care for Craft" ("Excellence comes through precision. We pay attention to every detail, creating design that feels effortless and lasting."), "Built on Trust" ("Our process is transparent and collaborative. We move with clients as partners, building relationships grounded in mutual respect."), "Open to Evolve" ("We stay curious and adaptive, always exploring new ways design can move ideas and businesses forward.").

**"3 Awards & Recognition"**: "2026 — Pixel Prize 2, Page Muse 1"; "2025 — Midweek Festival 1, Byline 1, Page Muse 1"; "2024 — The Web Cup 1, Stylesheet Awards 1, Midweek Festival 1, Byline 2, Page Muse 1"; "SHOW MORE". Same footer.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Counter 0→100, then home | load | verified |
| 2 | Next project slides up over the last; its title grows and drifts | scroll | verified |
| 3 | Giant wordmark rises | scroll | verified |
| 4 | "Studio" opens the Studio view | click | verified |

No durations were recorded. With `prefers-reduced-motion`, skip the preloader and scaling.

## Responsive
Only desktop was checked. On phones the Studio column takes the full width.

## What Does Not Exist
Cookie banner, prices, forms, cart, login.

## Build
One `index.html`; sticky stacked sections; hash view for Studio.

## Verify
- Projects cover one another in order.
- No external requests.

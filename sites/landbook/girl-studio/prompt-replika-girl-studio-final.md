# Sable & Co House — Design Studio Portfolio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, typographic design-studio portfolios: a near-black charcoal page, huge off-white block capitals, small plain uppercase sans labels and a glossy dark metallic 3D shape overlapping the wordmark.

## Goal
Build a 1:1 replica of the Sable & Co House homepage (https://sablecohouse.example), a fictional design studio. Copy, numbers, colours, layout, components and behaviour must match the specification below exactly, without adding, changing or "fixing" anything. Build ONLY from this specification. One `index.html`, homepage only; "STUDIO" is an on-page anchor (`#studio`) to the hero, not a separate page.

## Rules
- Copy every text verbatim, including capitalisation and punctuation. Text that is all capitals stays all capitals. Text cut off at a screenshot edge stays cut off exactly as quoted.
- Do not fix original oddities: "Open Field Documentary Festival 2020 2020" (double year as observed) and the lower-case "velae".
- Keep numbers exactly: "+99(0)1700 555 452", "+99(0)110 555 4004", "© 2024", and every work year.
- The site contradicts itself: the hero contact block says "BASED IN HOLLOW DALES, ESTERLAND" / "+99(0)1700 555 452" while the footer says "BASED IN BRANWICK, ESTERLAND" / "+99(0)110 555 4004". Reproduce both; do not reconcile them.
- Add nothing: no extra section, page, text, button, cookie banner, newsletter, badge, eyebrow, marquee, arrow icon or decoration. There is no cookie text on this site.
- No hover motion was observed; do not invent any. The metallic 3D shape is built in ONE static orientation (the large central looping form seen after the final reload); do not rotate, morph or mouse-follow it.
- The "GET IN TOUCH" form is visual only, with no submit function (it was not filled during observation).
- Colours and fonts are described in words only (no hex published from observation). Use generic sans-serif stacks. Measured terminal values are listed under §9 for reference.
- Animation durations only where observed; here none were — every §8A row is unverified.
- Images become CSS gradients or inline SVG panels; no `<video>`, no external requests.

---

# Replica Specification

- URL: https://sablecohouse.example
- Site type: Agency / design studio (portfolio)
- Observation date: 29 Nov 2026 (live browser, loaded twice)
- Observation status: fully observed (homepage + on-page "STUDIO" anchor)

## §1 Identity
- Site name: Sable & Co House
- URL: https://sablecohouse.example
- Homepage tab title: not recorded in the report.
- Language: English.

## §2 Site Map
- Main page: homepage.
- The "second page" opened, "STUDIO", is an ON-PAGE ANCHOR: clicking scrolls to the hero and the URL stays on the same domain.
- Nav links "WORK", "CONTACT", "INDEX" and the work filter "ALL, BRAND, DIGITAL, PRINT": destinations NOT OBSERVED (not clicked).

## §3 Colour and Type
- Page: very dark charcoal-black background; white and pale grey text.
- The huge "Sable & Co House" lettering is off-white block capitals.
- A glossy dark metallic abstract 3D shape overlaps the letters, with blue-grey and warm reflections.
- Small labels and lists are plain uppercase sans-serif.
- Work images are mixed colours (pale green packaging, bright blue hoarding, warm photography).
- No font names or weights published from observation; weights are not guessed.

## §4 Header
- Top bar nav: "STUDIO", "WORK", "CONTACT", "INDEX".

## §5 Hero (`#studio`)
- Intro paragraph: "Sable & Co House is a design studio fuelled by curiosity, fearlessness, and a commitment to meaningful concepts. We invest in innovation and new approaches to design, ensuring that ideas seamlessly filter through to the finer details of our work. Our diverse skill set and the collaborative environment that we foster with clients, enable us to deliver exceptional results that exceed expectations and empower brands."
- "Sable & Co House" in very large letters with a copyright symbol "©" beside it.
- Glossy dark metallic abstract 3D shape overlapping the letters, blue-grey and warm reflections (large central looping form).
- Bottom of the hero, five columns:
  - "SERVICES" / "BRAND IDENTITY" / "STRATEGY" / "NAMING" / "PRINT" / "DIGITAL" / "ART DIRECTION"
  - "SELECT CLIENTS" / "LARK & SHAW" / "NORTHBANK" / "GRAND VELO TOUR" / "THE ASHWORTH GALLERY" / "THE ANATOMY MUSEUM" / "HAZELMERE HOUSE"
  - "CONTACT" / "hello@sablecohouse.example" / "+99(0)1700 555 452"
  - "FOLLOW" / "INSTAGRAM" / "BEHANCE"
  - "LOCATION" / "BASED IN HOLLOW DALES, ESTERLAND" / "AVAILABLE GLOBALLY"

## §6 WORK
- Heading "WORK".
- "FILTER" / "ALL, BRAND, DIGITAL, PRINT".
- Work grid, name and year per item:
  - "Lark & Shaw 2024"
  - "velae 2025" (packaging text "velae" / "CLEANSING HAND WASH" / "500ML" / "GREEN TEA EXTRACT" / "100% NATURAL ORIGIN" / "NATURAL")
  - "Mire Architects 2024" (hoarding text "Designed by" / "mir" [cut off at the screenshot edge])
  - "The Copper Loaf 2024"
  - "Merchant Hall 2023"
  - "Form Method 2023"
  - "Open Field Documentary Festival 2020 2020"
  - "The Ashworth Prize for Sculpture 2018"
  - "The Anatomy Museum 2020"
  - "KOVA House 2019"
  - "Octave Nine 2020"
  - "Half-Truth 2020"

## §7 Footer / Contact
- "CONTACT" / "hello@sablecohouse.example" / "+99(0)110 555 4004"
- "FOLLOW" / "INSTAGRAM" / "BEHANCE"
- "LOCATION" / "BASED IN BRANWICK, ESTERLAND" / "AVAILABLE GLOBALLY"
- "ALL RIGHTS RESERVED © 2024"
- "GET IN TOUCH" form: "Name" / "Email" / "Phone" / "Subject" / "Message" / "SUBMIT" / "I'm not a robot" (captcha label). No field was filled.

## §8 Components and Interaction
- The metallic shape's orientation differed BETWEEN loads (small grey form on the first load, large central looping form after the final reload); no motion was captured between screenshots within one load.
- Hover on nav "WORK": no visible change captured.
- Hover on the "Lark & Shaw" work image: image unchanged after hover.
- Work grid images appear on scroll (scroll-driven).
- No login attempted.

## §8A Motion Table
| # | Motion / element | Trigger / location | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Metallic shape over "Sable & Co House" — possible rotation / mouse-follow / morph | Load / scroll — hero | Unverified — orientation differed between loads only | not recorded |
| 2 | "WORK" nav link hover | Hover — header | Unverified — no visible change | not recorded |
| 3 | "Lark & Shaw" work image hover / zoom | Hover — WORK | Unverified — unchanged after hover | not recorded |
| 4 | Work grid scroll reveal | Scroll — WORK | Unverified — scroll-driven change | not recorded |

Documented: 0 motions. Unverified: 4.

## §9 Terminal Inspection (reference only)
- Homepage 200, 75,009 B; one shared site-builder stylesheet (161,889 B) plus 3 inline style blocks.
- Fonts: a grotesque sans, a neo-grotesque sans and a pixel display face (plus a rounded cut). Build with generic sans-serif.
- Colour tokens: background `#282829` (charcoal), text `#fff`, greys `#ddd` / `#ccc` / `#999`.
- Radii `50%`, `100px`, `4px`, `3px`; breakpoints 479 / 767 / 991 px; body text 12–18 px, headings 1.5–2em.
- Transitions 100–800 ms, mostly 200 ms and 300 ms on links and buttons; easing `cubic-bezier(.165,.84,.44,1)`. The only keyframe is a generic lightbox spinner (0.8 s linear) — NOT the hero shape; do not map it to row 1.
- The metallic shape is an image element (no 3D library, canvas or video); its per-load difference is not explained by CSS.

## Responsive
- Only desktop was observed; tablet and mobile are not verified. Stack the hero columns and work grid naturally on narrow screens without inventing new content.

## What Does Not Exist
- No separate second page ("STUDIO" is the `#studio` anchor).
- No cookie text or banner, no loader, no verified animation, no 3D runtime.
- No submit function on the form.
- Do not reconcile the hero and footer contact blocks; do not complete cut-off text.

## Build
One self-contained `index.html` with inline CSS and JS: charcoal page, off-white huge wordmark with "©", static CSS/SVG metallic loop shape overlapping it, five hero columns, WORK filter row and twelve gradient image tiles with name and year (velae packaging and Mire Architects hoarding text included), footer contact block, copyright line and the visual-only form. Generic font stacks, no external requests, `prefers-reduced-motion` respected.

## Verify
- Nav reads "STUDIO, WORK, CONTACT, INDEX"; "STUDIO" jumps to `#studio`.
- Both contact blocks show their own location and phone, unreconciled.
- Twelve work items with years in the given order, including "Open Field Documentary Festival 2020 2020".
- The metallic shape does not move; no hover motion; no cookie banner; no `<video>`; no external URLs.

# Beacon Labs 736 — One-Page Event Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, atmospheric one-page event sites: a near-black canvas, a glowing aurora behind a faint map, a huge lowercase wordmark, a ticket card and calm, well-spaced information blocks.

## Goal
Build a 1:1 replica of the Beacon Labs 736 site, the one-page event site for the first official Beacon Labs 736 CSS meet-up (a fictional developer conference held at the fictional Loomworks Hall in Halden, Westmark). One `index.html`, a single page, English copy verbatim.

## Rules
- Copy every text verbatim, including "FAQS" in capitals and the phrase "over last 5+ years" (no "the"). Do not fix or extend copy.
- Keep all numbers exactly: "JUNE 20, 2023 · 6PM", "150 guests", "$50 per person", "5:30 PM - 11:00 PM EDT", "5:30 PM - 6:30 PM", "6:30 PM - 8:00 PM", "8:00 PM - 11:00 PM", "15 minutes away".
- There is no navigation menu, no header bar and no footer. Do not add them.
- No cookie or privacy banner exists. No form, no login.
- The ticket card is STATIC: no tilt or mouse-follow was observed (see §8A row 2).
- Colours are described in words: near-black background, white headings, dim grey body text, bright cyan/sky accent for labels, times and ticket text, a purple highlight inside the aurora; the ticket card is white on top and black below. Measured tokens: background `rgb(9 9 11)`, body grey `rgb(161 161 170)`, sky accent `rgb(125 211 252)` and `#38BDF8`.
- Typography: plain sans-serif for everything; the wordmark is very large, bold and lowercase; labels and dates are small uppercase with wide letter-spacing (about 0.2em); a monospace face for small ticket details. Use generic font stacks only.
- The wordmark and the faint map are SVG in the source; render the wordmark as large bold lowercase text and the map/aurora as CSS gradients or inline SVG.
- Only desktop was observed; stack to one column on narrow screens.

---

# Replica Specification

## §1 Identity
- Name: Beacon Labs 736 (event site for "Beacon Labs 736 CSS").
- Type: one-page conference/event landing page.
- Language: English. No login gate or age gate.
- Page title: "Beacon Labs 736 | Beacon Labs 736 CSS Live Event".
- Overall: a dark hero with wordmark, ticket card and a "sold out" pill over an aurora with a faint map; then an intro, an event details table, a three-item schedule timeline and five FAQs.

## §2 Hero
- Background: near-black with a purple/cyan aurora glow and a faint dotted map behind it; the hero sits inside a large rounded backdrop (radius about 40px).
- Small uppercase line: "JUNE 20, 2023 · 6PM" and "HALDEN, WESTMARK" (wide tracking, small size, cyan/white).
- Wordmark: "beacon labs 736" — very large, bold, lowercase, white.
- Ticket card (max width about 24rem, radius 1rem), static:
  - Top half white: "Loomworks Hall" / "12 Mill Lane S".
  - Details: "In-person", "150 guests".
  - Text: "Come hang out with us for the night and see what we've been working on."
  - Bottom half black (`rgba(9,9,11,0.97)`) with a barcode.
- Pill below the ticket: "Beacon Labs 736 is sold out".

## §3 Intro
- Label: "Beacon Labs 736"
- Heading: "Be a part of the first official Beacon Labs 736 CSS event."
- Paragraph 1: "Come hang out with over 150 fellow developers and designers to talk shop, enjoy a few drinks, and get a preview of all the new stuff the Beacon Labs 736 CSS team has been working on."
- Paragraph 2: "Live from beautiful Loomworks Hall in our hometown of Halden, Westmark, Beacon Labs 736 is going to be the ultimate celebration of Beacon Labs 736 CSS for anyone who's fallen in love with making a huge mess of their HTML over last 5+ years."
- Intro column max width about 36rem.

## §4 Event details
Heading "Event details", three rows (label left, values right):
- "Location": "Loomworks Hall" (linked, white, underline on hover) / "12 Mill Lane South, Halden, WM"
- "Date and time": "Tuesday, June 20, 2023" / "5:30 PM - 11:00 PM EDT"
- "Admission": "$50 per person" / "Registration limited to 150 guests"

## §5 Schedule
Heading "Schedule", a vertical timeline with three items (time in cyan, title in white, description in grey):
1. "5:30 PM - 6:30 PM" — "Opening reception" — "Settle in, grab some swag, and enjoy a drink with other members of the community before the keynote."
2. "6:30 PM - 8:00 PM" — "Keynote presentation + demos" — "Featuring a keynote presentation from Avery Lund and live demos from community members like Sami Keller."
3. "8:00 PM - 11:00 PM" — "Evening social" — "Spend the rest of the evening making connections with other community members over canapés, snacks, and refreshments."

## §6 FAQS
Heading "FAQS", five question/answer pairs, all open (no accordion):
1. "Is this an online event?" — "No, Beacon Labs 736 is an in-person event that will be held in Halden, Westmark, with no online component."
2. "Will the event be live streamed?" — "The event will not be live streamed, but we'll be recording the presentations and publishing them online the week after the event."
3. "Are there any recommended accommodations near the venue?" — "The Linen Rooms is a beautiful brand new hotel right next to the venue. There's also the Halden Hotel which is another great option about 15 minutes away." ("The Linen Rooms" and "Halden Hotel" are underlined by default.)
4. "Are tickets refundable?" — "Sorry no, ticket purchases are non-refundable."
5. "I have a question about my ticket, who can I contact?" — "You can reach us at hello@beaconlabs736.example." (email link: white, underline only on hover, instant).

## §7 External venue page (documented only)
"Loomworks Hall" links to the venue's own site (external, new tab). It is not built. Observed text there: nav "VENUES", "GALLERY", "CORPORATE", "ABOUT", "CONTACT"; "VENUES AT LOOMWORKS HALL"; "KM Photography"; "GRAND HALL"; "Welcome to Loomworks Hall's Grand Hall, a venue named for its expansive size and scenic location along the Silver River. This extraordinary event space spans 20,500 square feet, featuring cathedral-like timber ceilings that" [truncated — rest not observed].

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Timing |
|---|---|---|---|---|---|
| 1 | Page load | Hero text, wordmark, aurora, ticket | Fade in from full black to full brightness | Verified | Intro + wordmark: 3s, delay 1s; beam overlay: 3s, delay 0.75s; aurora: 5s, delay 1s, ease-out, also moves from y -25% to 0; ticket/backdrop: 1.5s ease-in-out (ticket from y 32px, scale 0.96) |
| 2 | Hover over ticket | Ticket card | Tilt / mouse-follow | Not observed | Configured in code (max 5°, 500ms) but card angle identical on hover — build static |
| 3 | Hover | Email link | Underline appears | Not observed (instant) | No transition |

Code-only loops (orbs on the map, barcode scan line, glow line under the ticket) were not observed and are not built.

## Responsive
Only desktop was checked. Collapse the event details rows and the ticket/wordmark to one column under about 768px; keep the wordmark scaling with viewport width.

## What Does Not Exist
Navigation menu, header, footer, cookie banner, forms, login, ticket purchase flow, ticket tilt, any second built view.

## Build
One `index.html` with inline CSS and JS only. Black body so the first frame is black; CSS keyframe fade-ins with the delays above. Aurora and map as CSS gradients / inline SVG dots, barcode as inline SVG bars. Generic font stacks. Honour `prefers-reduced-motion` by showing everything at full opacity immediately. No external requests.

## Verify
- The first frame is black and the hero fades in (text after 1s, aurora after 1s over 5s, ticket within 1.5s).
- Ticket shows "Loomworks Hall", "12 Mill Lane S", "In-person", "150 guests" and the invitation line, and does not tilt.
- Event details, three schedule items and five FAQs appear verbatim; no nav, no footer, no `<video>`, no external requests.

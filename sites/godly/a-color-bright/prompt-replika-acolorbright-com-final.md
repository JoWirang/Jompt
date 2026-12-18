# Fieldnotes Two — Design Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal studio sites exactly, keeping every word verbatim and every motion honest.

## Goal
Build a 1:1 replica of the "A Color Fieldnotes Two" studio site (a fictional brand-and-product design studio in the fictional city of Rivertown): a very short homepage (header, hero slider, footer CTA) plus a second "Studio" view, in ONE self-contained `index.html` with inline CSS and JS and no external assets. Language: English.

## Rules
1. Copy text verbatim, including the missing full stop after "…community, and commerce".
2. Generic font families only. Colours are described, not measured.
3. Only one motion is verified: the morphing abstract shapes in the hero video. Build it as a neutral CSS animation; its real duration was not recorded.
4. No cookie banner, no audio, no video element — the hero video is a labelled placeholder with CSS blobs.
5. Write capitals literally; no `text-transform`.
6. "Next slide", "Previous slide", "Book 30 minutes" and "Send an email" are present but do nothing (never clicked during observation).
7. Respect `prefers-reduced-motion` (blobs freeze).

---

# Replica Specification

## §1 Identity
- Brand wordmark "Fieldnotes Two" (tight, bold, letters joined). Full name "A Color Fieldnotes Two". Domain fieldnotestwo.example.
- Palette: white background, black text and logo, grey inactive nav; hero imagery in green, brown, grey and olive.
- Type: plain upright sans, medium weight; small 14px body, 24px statements.

## §2 Header
- Logo top left; nav "Work", "Studio", "Observations" top right. Active item black, others grey; hover switches to black instantly.

## §3 Hero slider (homepage)
- Full-width slide: small olive image on the left, large video area in the centre, phone image on the right.
- Caption top left: "Kota" / "Brand, Web".
- Arrow controls "Previous slide" / "Next slide" below. The slider does not auto-advance; only the "Kota" slide is built.
- Centre video: green, brown and grey blobs morph and drift, a white circle moves across the frame.

## §4 Footer CTA (all views)
- "Got something to work on? Let's talk." — "Soren Ellsworth" / "Co-Founder" / "Book 30 minutes" / "Send an email".
- "Find Us" / "A Color Fieldnotes Two" / "Kanalstrasse 00" / "00000 Rivertown"; "Contact" / "hello@fieldnotestwo.example"; "Instagram", "LinkedIn", "Legal Notice", "Code of Conduct", "Privacy Policy". No prices.

## §5 Studio view — intro
- Page title "Studio · A Color Fieldnotes Two"; two studio photos (grey labelled placeholders).
- "A Color Fieldnotes Two is a design studio in Rivertown."
- "We do brand and product. Preferably together, because brands that don't shape the product are decoration and products without brand thinking won't stick."
- "We’re industry-agnostic, with a sweet spot for complex stuff: new technologies, crowded markets, hard-to-get audiences."
- "We work with small, senior teams, fast iterations, and zero overhead. No layers between you and the people doing the work."

## §6 Our Signatures
- "Memorable first products" — "We help early-stage teams go beyond minimum viable and design first products that leave a mark."
- "Standout challenger brands" — "We nail your positioning, sharpen the story, and design identities that cut through without being off."
- "Ecommerce that sells and sticks" — "We build shopping experiences people actually want to come back to blending content, community, and commerce"
- "Evolve digital icons" — "Not everything needs to be new. We preserve what works, rethink what's broken, add what's missing."

## §7 Our Capabilities and Selected Clients
- Product: End-to-end Product Development, UX & UI Design, Design Systems, Frontend and Backend Development, Product Discovery, Prototyping.
- Brand: Brand Positioning and Strategy, Brand Design, Tone of Voice Development, Naming, Copywriting, Website Design and Development.
- Selected Clients (fictional): Loopwerk, Halle Neun, Workline WIP, Fotohalle, Streetnotes, Radix, Wavecloud, Quickmail, Tunestream, Modemarkt, DIE WOCHE.

## §8 Common questions
Eight Q&As verbatim: "We already have a design team. Can you work with them?", "Do we need a full rebrand?", "Can you just do the website?", "Who will actually work on our project?", "How do you price projects?", "We have a launch date. Can you work towards it?", "What do you hand over at the end of a project?", "What if we don’t have a brief yet?" — answers exactly as in the spec file.

## §9 Newsletter card and pill (Studio, bottom right)
- "Sign up for our newsletter" / "We send it at irregular intervals: observations, links, half-formed ideas, and the things we're noticing as we go." / "Email address" / "Sign Up" / "See our Privacy Policy."
- Pill: "Arlo posted in #random" / ", open feed". Static.

## §8A Motion Table
| No. | Element | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Hero video blobs morph, white circle drifts | Auto on load | Verified | not recorded (build uses a neutral 6s alternate loop) |
| 2 | Slider auto-advance | Auto | Not observed (manual controls) | — |
| 3 | Nav hover colour | Hover | Instant state change | — |
| 4 | Scroll reveal | Scroll | Not observed | — |

## Responsive
Desktop only was checked. Build: hero columns stack under 800px.

## What Does Not Exist
No cookie banner, no loader, no auto-advancing slider, no scroll reveals, no prices, no working forms.

## Build
One `index.html`; JS switches between the homepage and the Studio view via the nav; dead controls prevent default.

## Verify
All copy present verbatim; only the hero blobs move; Studio view reachable from the nav; no external requests.

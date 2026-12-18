# Henrik Solberg Plus

- **URL:** https://henriksolbergplus.example
- **Gallery:** Pagefolio
- **Type:** Agency portfolio. Published palette: #EEF2F1, #3680B2, #C1C1C2, #9DC1DE, #3286B4, #121628, #6E4C51, #342A43, #9ECCE5, #AD5A5D (pale mint-grey, sky blue, navy, muted mauve/red). No font names published — type by observed style only
- **Author:** agot
- **Source:** DPS/prompt-library (09-henriksolbergplus)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Henrik Solberg Plus" agency portfolio exactly as described below.

COLOURS: #EEF2F1, #3680B2, #C1C1C2, #9DC1DE, #3286B4, #121628, #6E4C51, #342A43, #9ECCE5, #AD5A5D — pale mint-grey, sky blue, navy, muted mauve/red.

TYPOGRAPHY: a large elegant serif for the hero client names (set as a sentence, with commas in lighter grey); small sans for nav and details.

LAYOUT:
1. A small sun logo + "Henrik Solberg Plus Inc." top-left (the home link) and a bottom "Site" navigation bar (Toggle lights — a light/dark mode switch with aria-pressed and a label — Home, About us, Companies, Book a call) plus a live weather widget ("Henrik Solberg Plus is currently Clear 72°" — with a text alternative).
2. A hero: the studio's client names set in large elegant serif as a sentence — "Northlight, Cognitio, Hebbrook, Appliedline, Pokey, Babel, Fulcra, Runlane, Playfield, Unova, Futura" — with commas in lighter grey; each name a real button that swaps the featured case study below (Northlight shown first: "Product", 2026, video, northlight.example), with a "Next case study" link and a black pill "Work with Henrik Solberg Plus". The hero serif text loads heavily blurred and sharpens into focus (a blur-to-sharp reveal — rendered sharp in the DOM; skipped on reduced-motion). On a phone the sentence wraps gracefully.
3. "Our services" — Product / Brand / GTM, each introduced by oversized alternating-case letterforms (B/b, R/r, A/a).
4. Testimonials from Northlight, Cognitio and Hebbrook.
5. "Working with Henrik Solberg Plus" (a small number of companies at a time).
6. "In person — 100 Shoreline Avenue, Seaside, California 90000" and "Online — @henriksolbergplus, ProNet", a studio photo and a "Signed by the Henrik Solberg Plus team" row of handwritten signatures (Felix, Jon, Arlo, Mika, Jules, Kaia, Pia, Yuri, Milo, Rhea, Ari) — decorative, hidden from screen readers.
7. "Selected work" — 11 case-study articles (Cognitio 2026, Appliedline 2026, Pokey 2025, Babel 2026, Fulcra 2024–2026, Runlane 2025, Playfield 2024, Unova 2026, Futura 2026, Northlight 2026, Hebbrook 2025), each with a "Work by Henrik Solberg Plus: Brand / Website / GTM / Product" tag line and a client quote. No pricing (agency — the CTA is "Book a call" / "Work with Henrik Solberg Plus").

ANIMATIONS & INTERACTIONS (required):
- The blur-to-sharp hero reveal (skipped on reduced-motion); clicking a client name swaps the featured case study; "Next case study" advances it; the Toggle lights switch switches light/dark mode.

RESULT: one agency portfolio page (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.

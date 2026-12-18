# Papertrail — Global Design & Technology Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, type-led agency sites with a dark gradient hero, word-by-word headline reveals and bright work cards.

## Goal
Build a 1:1 replica of the Papertrail studio site (observed 29 Nov 2026 on desktop, homepage loaded twice and scrolled, hover tested twice, second page /work/ opened): a home page and a second view for "Our work", both inside one `index.html`. English copy, verbatim.

## Rules
- Copy text verbatim from the observation. Truncated texts stay truncated and are marked as such; never complete them.
- One self-contained `index.html`: inline CSS and JS only, no external resources of any kind, generic font stacks. No `<video>` or `<audio>` tag; logos and thumbnails are CSS or inline SVG.
- The cookie panel (a small white rounded panel bottom right with "Reject" and "Accept") is not replicated.
- No form is filled; no sign-in. No fixed clock values in the footer (the local-time lines were not verified).
- Hover colour changes are instant (no transition). Respect `prefers-reduced-motion` (headline appears with a plain fade).
- Desktop only was checked.

---

# Replica Specification

## §1 Identity
- Site: Papertrail (papertrail.example), a global design and technology studio: branding, product and web. English. No login or age gate.

## §2 Structure (page order)
Top navigation -> hero -> intro -> clients -> work -> process -> news -> newsletter / closing -> footer. A sticky pill at bottom centre stays visible while scrolling. A second page "/work/" is built as a second view.

## §3 Colour
Hero: a dark brown-to-blue gradient with white type. Then white pages with black type. Work cards are bright, including a red-orange "Ledgerline" card (#E40014 measured). The closing section is an orange gradient with white type. Other measured tokens: #FFFFFF, #000000, #CCCCCC, #1E1310, #F7F3F0, #EDE8E3, and a blue family #C1D3E6 / #87A1C4 / #5A769F / #182644.

## §4 Typography
Large elegant hero headline in mixed case; the header wordmark and section titles bold and plain; footer small and plain. Two families were measured (a grotesque sans and a serif face, names unknown); use generic stacks.

## §5 Layout
One-row top nav; full-width hero with a big headline (the hero block is 240vh tall and scroll-driven); a logo strip for clients; large work cards side by side (3-column grid at 490px tall on desktop); four process steps in a row; a list of news titles; an orange closing section; footer; sticky bottom pill.

## §6 Components and copy
- **Navigation:** "NEW Papertrail", "Work", "Services", "News", "About", "Join", button "Work with us". Hover on "Work" and "Services" gives an instant dark pill background.
- **Hero:** "New Papertrail is a global design & technology studio accelerating tomorrow's ideas." and a link "Our work".
- **Intro:** "A branding, product and web design studio in London and San Francisco, for the world's most disruptive" [the word "thinkers." was not visible in the capture; do not complete it]. Secondary text sits at 40% opacity.
- **Clients:** "Our trusted partners, from bold startups to global icons." Logo strip: "Apex Ventures", "Echo Voices", "KNOTWELL", "Sylvane", "TESSARA", "DESIGN QUARTER", "zeed", "Ellis", "Lightbarrow", "Northmere Research Council", "AdShield", "Quorra" (the last partly hidden by the cookie panel).
- **Work:** "Our work, from petal to planet.", "See all →", card "Ledgerline" — "A brand identity, product animation system, tone of voice and website for Ledgerline, the AI-native CRM." with tags "Artificial Intelligence", "SaaS"; card "Tavo" — "Creator marketing, run like performance". A dark pill "See work" appears in the centre of a card on hover, with no motion.
- **Process:** "Our process, crafted through decades of exp…" [truncated by the sticky pill in the capture; keep truncated], steps "Think", "Create", "Build", "Scale".
- **News:** "Thoughts from our world, to yours.", "Read all", then: "New Papertrail launches Odeon"; "New Papertrail builds brand and website for Tavo"; "Creator marketing, run like performance. A new identity, voice and website for Tavo — neither software nor agency, and built to explain a…" [truncated at the edge]; "New Papertrail builds brand and website for Jaunt Capital"; "A business magazine profiles our client Overtone"; "Overtone Featured in Brand Review"; "Can AI teach a 6-year-old?"; "On Designing for the Overtone Brand"; "Clem joins New Papertrail as Growth Manager"; "Bea and Jo join the New Papertrail team".
- **Newsletter / closing:** "Get dispatches from the edge of unknown"; "Every month, we promise to share what we're seeing, making, and thinking. Sign up if you dare."; "All our constellations, under one sky."
- **Footer:** "London" with hello@papertrail.example, +44 20 7946 0100 and "14 Wharf Yard, Quay Walk, Riverton, Northmere"; "San Francisco" with hello@papertrail.example and +1 650 555 0142; "Linknet", "Instagram", "X", "Join Us", "Newsletter". No clock values.
- **Sticky pill:** bottom centre, "Clients", "Work" and so on with a search icon; it hides the bottom line of some sections, which are still built in full.

## §7 Second view — /work/
"Our work", "From idea to exit", filters "All", "Strategy", "Design", "Technology", "Experience", cards "Ledgerline", "Tavo", "Ellis", "Overtone", "Apex Ventures", "J.A. Zedland", and "Space to think. Time to change." Clicking "Work" in the header or "See all →" opens this view; a link returns to the home page.

## §8 Motion
The hero headline appears word by word on load: each of the 11 words fades from 0 to 1 and rises 0.25em, 0.6s per word with easing cubic-bezier(.455,.03,.515,.955), 50ms stagger, no initial delay (the last word starts at 500ms; the whole sequence takes about 1.1s). The secondary intro text appears after about 550ms. Section headlines are expected to fade in as words on scroll (unverified). Elsewhere: nav hover is an instant colour change, header pills use a 0.15s ease-out hover, and a work-card marquee runs at 60s linear infinite in the original (not observed on screen).

## §8A Motion Table
| # | Trigger | Element | Animation | Status | Timing |
|---|---|---|---|---|---|
| 1 | Load | Hero headline | Words fade in from 0 and rise 0.25em, repeated on every load | Verified | 0.6s per word, 50ms stagger, delay 0, about 1.1s total |
| 2 | Scroll | Section headlines | Words appear dim, then brighter while scrolling | Unverified | not recorded |
| 3 | Hover | "Work" in the header | Dark pill background | Unverified | instant |
| 4 | Hover | "Services" in the header | Dark pill background | Unverified | instant |
| 5 | Pointer over card | "See work" pill on the Ledgerline card | Pill appears, no motion captured | Unverified | instant |

## §9 Responsive
Only desktop was checked; other sizes are not verified. Stack cards, steps and footer columns on narrow screens.

## §10 Notes and contradictions
- The footer shows local times for London and San Francisco in the original, but they were not verified and are not built.
- The cookie panel is a corner panel, not a full overlay; page content stays visible around it.

## What Does Not Exist
A cookie banner in the replica; a form; a sign-in; a fixed footer clock; any completion of the truncated texts.

## Build
One `index.html` with two views (home and work), inline CSS and JS, word-by-word hero reveal, sticky bottom pill, hover pills, CSS-drawn gradients.

## Verify
- The hero headline has 11 words and reveals in about 1.1s.
- Truncated strings end with the ellipsis exactly as listed.
- The footer has no time values and the page has no cookie panel.

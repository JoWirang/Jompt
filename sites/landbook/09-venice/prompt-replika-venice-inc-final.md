# Henrik Solberg Plus — Design studio portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the Henrik Solberg Plus homepage (henriksolbergplus.example), a fictional independent design studio, "The Design Company of California". White, editorial, almost chrome-free, navigated by a bottom "Site" bar. One self-contained `index.html`, inline CSS and JS.

## Rules
- Copy text verbatim; client names are fictional stand-ins and must stay as given.
- Large elegant serif for the hero client list and display lines, editorial sans for body, oversized alternating-case letters for services, a handwritten-style cursive for signatures. Generic stacks only.
- Light theme by default with a working "Toggle lights" dark mode.
- The weather widget is a static snapshot. Studio photo and case-study media are CSS gradients/shapes; no `<video>`, no external assets.
- No top menu: navigation lives in the bottom "Site" bar. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Henrik Solberg Plus Inc." with a small sun logo, top-left. Published palette: #EEF2F1, #3680B2, #C1C1C2, #9DC1DE, #3286B4, #121628, #6E4C51, #342A43, #9ECCE5, #AD5A5D. Near-black text, lighter grey commas in the hero, black "Work with Henrik Solberg Plus" pill with white text.

## §2 Weather widget
"Henrik Solberg Plus is currently Clear 72°".

## §3 Hero
Serif client list: "Northlight, Cognitio, Hebbrook, Appliedline, Pokey, Babel, Fulcra, Runlane, Playfield, Unova, Futura" with lighter commas; each name is clickable and swaps the featured case study below. First featured: Northlight — "Product", 2026. Link "Next case study". Black pill "Work with Henrik Solberg Plus". Serif text loads heavily blurred and sharpens into focus.

## §4 Our services
"Our services" — Product / Brand / GTM, each introduced by an oversized alternating-case letter pair (B/b, R/r, A/a).

## §5 Testimonials
Quotes from Northlight, Cognitio and Hebbrook.

## §6 Working with Henrik Solberg Plus
"Working with Henrik Solberg Plus" — a small number of companies at a time.

## §7 Contact
"In person — 100 Shoreline Avenue, Seaside, California 90000" and "Online — @henriksolbergplus, ProNet". Studio photo panel. "Signed by the Henrik Solberg Plus team" with handwritten signatures: Felix, Jon, Arlo, Mika, Jules, Kaia, Pia, Yuri, Milo, Rhea, Ari.

## §8 Selected work
"Selected work" — 11 articles, each tagged "Work by Henrik Solberg Plus: Brand / Website / GTM / Product" with a client quote: Cognitio 2026, Appliedline 2026, Pokey 2025, Babel 2026, Fulcra 2024–2026, Runlane 2025, Playfield 2024, Unova 2026, Futura 2026, Northlight 2026, Hebbrook 2025.

## §9 Bottom "Site" bar (fixed)
"Toggle lights", "Home", "About us", "Companies", "Book a call".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Blur-to-sharp hero | load | Serif text goes from blurred to crisp |
| 2 | Client switch | click | Featured case study swaps |
| 3 | Next case study | click | Advances to the next client |
| 4 | Toggle lights | click | Light/dark theme swap |
| 5 | Section reveal | scroll | Soft fade-in |
Durations not measured.

## Responsive
Desktop observed. Under 900px the client list wraps smaller, articles stack, the Site bar stays fixed at the bottom.

## What Does Not Exist
No pricing, forms, popups, cookie banner, newsletter, login, cart, language switcher, pagination, video player, audio, map or 3D. No top navigation menu.

## Build
One `index.html`, sections in order, inline CSS/JS.

## Verify
Check the hero client list and swap, blur reveal, verbatim contact lines, the 11 article entries and the working light toggle.

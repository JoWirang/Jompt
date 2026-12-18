# Bramble Labs Press — Real Estate Agency Homepage (1:1 Replica Prompt)

- **URL:** https://bramblelabspress.example (no redirect; tab title "bramblelabspress.example")
- **Site type:** real estate agency ("IMMOBILIER"), copy in French
- **Observed:** 29 Nov 2026 (visual + partial terminal inspection)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites 1:1 — copy, layout, colour and motion — without adding, changing or "improving" anything.

## Goal
Rebuild the Bramble Labs Press homepage: header, aerial hero with fading logo, H1, "Une question ?" contact form and the pinned horizontal category strip. The footer was never reached — do not build one.

## Rules
1. Copy French text verbatim, including the space before "?" and "!".
2. No properties, services, prices or testimonials exist — do not add them.
3. No cookie banner, modal, popup or sign-in wall.
4. The empty listing-only H1 stays empty (visually hidden).
5. Do not submit or prefill the form.
6. Replace photos with gradient stand-ins and note it in the report.

---

# Replica Specification

## §1 Identity
- Colours (measured): white, dark green #254 (primary), #376 (hover), category panel rgb(55,61,55), greys #6c757d / #212529.
- Type: geometric sans for headings, plain sans body, display sans accents (names not reproduced).

## §2 Header (first load)
Logo "Bramble Labs Press"; nav "Accueil", "Immobilier", "Services", "Qui sommes-nous ?", "Contact"; "fr"; phone "06 00 00 00 15"; button "Estimer mon bien". After Home/reload the top shows a full-width aerial photo with the centred logo "Bramble Labs Press IMMOBILIER" instead.

## §3 Hero
Full-width aerial photo: starts very dark, background fades in, image scales slowly, then the logo fades in.

## §4 Headline and form
- H1 "Plus qu'une maison, votre foyer !"
- Copy invites visitors with a property project — moving, investing, valuing an asset, becoming an owner or tenant — to leave a message; an answer awaits and they will be called back.
- H3 "Une question ?" — required fields "Nom", "Email", "Téléphone", "Message"; button "Envoyer"; social links socialbook, chirp, pinboard, worknet, photofeed, videohub.

## §5 Category strip (horizontal, pinned)
"IMMEUBLES DE RAPPORT", "DEMEURES D'EXCEPTION", "HÔTELS", "HABITATIONS", "PROGRAMMES NEUFS", "TERRAINS À DÉVELOPPER", "ZONES D'ACTIVITÉS". The centre panel "HABITATIONS" widens and brightens as you scroll. Height 30vw, gap 1rem; below 840px the panels stack vertically (min-height 240px).

## §6 Sub-pages
/pricing, /about, /blog, /contact, /careers: identical plain server error — H1 "Not Found", "The requested URL was not found on this server.", tab title "404 Not Found".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero clip reveal | 1.25s | cubic-bezier(0.29,0.8,0.8,0.98) | verified |
| 2 | Hero background fade-in | 1.75s | linear | verified |
| 3 | Hero image scaling | 4s, delay .25s | cubic-bezier(0,0.71,0.4,0.97) | verified |
| 4 | Hero logo fade-in | 2.75s, delay 1.5s | linear | verified |
| 5 | Category panel widens/brightens | scroll-driven | — | verified |
| 6 | Category card transition | .8s | cubic-bezier(.25,.4,.45,1.4) | verified |
| 7 | Button hover | 400ms | ease | measured |

## Responsive
Only desktop observed; CSS stacks the category strip below 840px. The source has 7 prefers-reduced-motion rules — honour them.

## What Does Not Exist
No footer (never reached: scrolling sticks on the category strip), no video, no iframe, no prices, no listings, no testimonials, no cookie banner.

## Build
Self-contained index.html, inline CSS/JS, gradient imagery, generic font stacks, no external requests.

## Verify
Check hero timing against §8A, the French copy, and that the HABITATIONS panel expands on scroll.

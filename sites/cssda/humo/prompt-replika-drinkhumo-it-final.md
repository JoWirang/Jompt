# Harbor Craft Press — Umami Drink Product Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, scroll-driven single-product beverage sites: a cream paper background, a giant rounded wordmark, a bottle that drops in on load and tilts with scroll, overlapping orange headlines, yellow pill buttons and a wavy yellow sticker that travels with the page.

## Goal
Build a 1:1 replica of the Harbor Craft Press home page, a fictional Italian umami drink (one bottle product). One `index.html`. Italian copy verbatim, never translated; one English line "We build the unseen.". The only second view is internal: "Scopri di più ↓" scrolls (same URL) to the intro.

## Rules
- Copy every quoted string verbatim, keep truncated strings truncated (marked below), and write capitals literally; do not use text-transform.
- No cookie banner, pop-up, chat widget or audio. The bottle is a labelled placeholder drawn in CSS/SVG ("[IMAGE] Harbor Craft Press bottle").
- Implement only Verified motion: bottle drop on load (0.9s stand-in), bottle tilt/rotate/move and the sticker following scroll (JS, scroll-linked), headlines sliding across on scroll. Hover stays static (Unverified).
- FAQ, testimonials and footer were never legible on the source: do not build them.
- Colours: paper #fffdf3, orange #ff6300, yellow #ffbe00, ink #3b140f. A thin orange grid on the cream background. Fonts: a heavy rounded sans for display, a plain sans for body; generic stacks only. Sizes scale with `--u: calc(100vw / 1512)` (hero wordmark 134.397u; ≤1023px `--u: min(calc(100vw / 390), .08125rem)`).
- A yellow diagonal award ribbon "AWD" sits in the top-left corner.

---

# Replica Specification

## §1 Identity
- Harbor Craft Press; umami drink with protein and collagen; Italian.

## §2 Hero
- Small centred line "We build the unseen.".
- Giant wordmark "Harbor Craft Press" with the bottle dropping onto it and settling tilted.
- "LE PAUSE HANNO QUASI SEMPRE LO STESSO SAPORE. DOLCE."; "Harbor Craft Press NO."; yellow pill "Scopri di più ↓".
- Yellow pill "Contatti" at top right (visible after scrolling).

## §3 Bottle label
- "UMAMI DA BERE" / "Harbor Craft Press" / "ACQUA DI POMODORO • FONDO DI POLLO ZAFFERANO • PEPE TIMUT" / "RICCO DI PROTEINE" / "SENZA ZUCCHERI" / "6 g DI COLLAGENE".

## §4 Intro (second view target)
- Orange wordmark centred at the top, "Contatti" at the right.
- "IL GUSTO HA CAMBIATO FORMATO." / "LA NUOVA BEVANDA UMAMI, CON PROTEINE E COLLAGENE" / "BUONA PRIMA, FUNZIONALE POI."

## §5 Ingredients (sticky bottle)
- "ACQUA DI POMODORO DATTERINO, FONDO DI POLLO, ZAFFERANO E PEPE T" [truncated]
- "OGNI INGREDIENTE HA UN RUOLO." / "NIENTE È LÌ PER CASO."
- "Limpido, leggero e pulito. Un formato essenziale, pensato per rendere semplice qualcosa che semplice non è."
- "Comprala ora! →"; "PROFONDITÀ" [truncated]; "LEGGEREZZA".

## §6 Perché (orange section)
- "Perché Harbor Craft Press": "SENZA CONSERVANTI", "MENO DI 50 CALORIE", "CON COLLAGENE", "SENZA Z" [truncated], "DI PRO" [truncated].

## §7 Floating bottle (orange)
- Orange section with the floating bottle and "… AVERE IL SAPORE DI UN COMPROMESSO." [truncated at the start].

## §8A Motion Table
| # | Trigger | Element | Duration | Easing | Status |
|---|---|---|---|---|---|
| 1 | Load | Bottle drops onto the wordmark and settles tilted | not recorded (0.9s stand-in) | stand-in | Verified |
| 2 | Scroll | Bottle tilts/rotates/moves; big headlines slide and overlap | scroll-linked (JS) | n/a | Verified |
| 3 | Scroll | Wavy yellow sticker moves with scroll | scroll-linked (JS) | n/a | Verified |
| 4 | Hover | "Scopri di più" / "Contatti" — no colour change (CSS has scale 1.045, .6s cubic-bezier(.2,.8,.2,1), and text roll .55s; conflict left open) | not recorded | not recorded | Unverified |

Ambient values measured but not mapped: curtain-wave .8s linear infinite, curtain-drift 5s linear infinite, pattern-drift 30s linear infinite.

## Responsive
- Only desktop was checked. Use the ≤1023px `--u` rule so the layout scales on small screens.

## What Does Not Exist
- No FAQ, testimonials or footer in the build; no visible H1 (the source H1 is screen-reader only); no cookie modal, video, audio or counter.

## Build
- One self-contained `index.html`, inline CSS and JS, bottle drawn with CSS gradients; prefers-reduced-motion removes the drop and scroll motion; no external requests.

## Verify
- The bottle drops on every load; scrolling tilts it and moves the sticker; "Scopri di più ↓" scrolls to the intro; truncated strings stay truncated.

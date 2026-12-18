# OrbitDesk West — AI Model Marketplace Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a single-screen marketing landing page as a faithful, self-contained static replica.

## Goal
Recreate the OrbitDesk West homepage (an AI model marketplace pitch) exactly as observed: black dotted canvas, giant geometric wordmark, pill button, fixed bottom bar and a same-page case-study card opened by "Enter App".

## Rules
- One `index.html` with inline CSS and JS only; no external fonts, images, scripts or requests.
- Use the copy below verbatim. Do not invent sections that were not observed.
- Imagery is drawn with CSS or inline SVG (wireframe grid, dotted grid, logo, icons).
- Respect `prefers-reduced-motion`.
- Durations marked "not recorded" are not animated with invented timings.

---

# Replica Specification

## §1 Identity
- Name: OrbitDesk West — https://orbitdeskwest.example
- Type: one-screen landing page for an AI model marketplace: "AI MODEL MARKETPLACE FOR ANYONE TO UPLOAD THEIR CUSTOM MODELS AND MONETIZE THEM".
- Language: English. No login gate, no age gate, no cookie banner.
- Palette: background #000, text and lines #fff, translucent whites #ffffff80 / #ffffff4d / #fff6, greys #9ca3af and #e5e7eb, gold only on the loader coin.
- Type: a heavy geometric display sans for the wordmark (cut by horizontal bars), a blocky pixel-style uppercase for small labels, a rounded plain sans for buttons. Use generic stacks (sans-serif, monospace).

## §2 Loader (documented, not rebuilt)
- Black screen, spinning 3D gold coin, percentage counting up (0% → 23% → 96% seen), "OrbitDesk West ®" and the tagline "AI MODEL MARKETPLACE FOR ANYONE TO UPLOAD THEIR CUSTOM MODELS AND MONETIZE THEM".
- Duration not recorded, so the replica shows the hero already loaded.

## §3 Header
- Top centre: white logo of two stacked circles, one striped.
- Top right: thin empty circle outline.
- Both stay fixed while scrolling.

## §4 Hero (100vh)
- Background: white wavy wireframe grid plane (first observed state).
- Above the wordmark: label "OWN THE FUTURE OF AI" in a dashed outline pill, and label "NO TECHNICAL EXPERTISE REQUIRED".
- Wordmark: "OrbitDesk West" — huge white geometric letters crossed by horizontal bars (no ® here).
- Below: black pill button "Enter App", white text; on hover it becomes white fill with black text.

## §5 Fixed bottom bar
- Bottom left: three thin circular icon buttons (X, Medium, Telegram paper plane).
- Bottom centre: vertical pill with four white dots.
- Bottom right: pill "Site by OrbitDesk West" with an "F" mark (no hover colour change) and a round button showing five vertical bars (pulse animation, 2s infinite ease-in-out, staggered delays 0s/.4s/.2s/.6s/.8s).
- Footer line, centred above the bar: "© 2026 Quillmark Labs & Website by OrbitDesk West Studio".

## §6 Below the hero
- Scrolling moves the hero content up and out; what remains is empty black space with a fine white dot grid (radial-gradient dots, 20px × 20px). Header and bottom bar stay fixed.

## §7 Case-study card (same page)
- Opened by clicking "Enter App", on the right side of the page.
- Pill: "This button is part of the case study"
- Title: "Want a site like this?"
- Text: "OrbitDesk West is our build: the brand, the glass token and the wireframe world you just scrolled through. Answer 1 question to see where a site like yours starts."
- Button: "See the price" (external in the source; rendered as a button with no outbound link).
- Foot: "OrbitDesk West Studio®  5 Design Award Honorable Mentions"
- A close control hides it again.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader | Spinning gold coin + counting percentage | Not verified | not recorded |
| 2 | Load/scroll | Hero background | Wavy wireframe → dotted grid | Verified | not recorded |
| 3 | Scroll | Hero content | Moves up and away; header and bottom bar fixed | Not verified | not recorded |
| 4 | Hover | "Enter App" | Black fill/white text → white fill/black text | Not verified | not recorded |
| 5 | Hover | "Site by OrbitDesk West" | No visible colour change | Not verified | not recorded |
| 6 | Click | Case-study card | Opens on the right of the same page, no observed slide/fade | Not verified | not recorded |

## Responsive
- Only desktop was checked. Scale the wordmark with viewport width; keep the bottom bar usable on narrow screens.

## What Does Not Exist
- No cookie banner, no further sections, no internal second page, no forms.
- The flow after the case-study question was not observed.

## Build
- Single `index.html`: fixed header, hero with SVG wireframe, fixed bottom bar, dotted empty space below, hidden case-study card toggled by "Enter App".

## Verify
- Copy matches verbatim; "Enter App" hover inverts colours; card opens and closes; no network requests; reduced motion stops the bar pulse.

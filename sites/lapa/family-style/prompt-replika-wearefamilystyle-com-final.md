# Tessa Mercer One — Brand Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal, typographic studio portfolios exactly as observed, without redesigning or inventing content.

## Goal
Build a 1:1 replica of Tessa Mercer One (tessamercerone.example), a fictional branding studio: the home page and the About page as two views in one `index.html`. All site copy is English and stays verbatim.

## Rules
- Copy text verbatim; do not translate or rephrase.
- Only the Duneflare work card was readable; do not add other work cards.
- Colours were described in words only: white page, black text, black pill buttons, a red "READ MORE →" pill, very pale grey footer wordmark. Use generic CSS colours and a generic sans-serif stack.
- The raw HTML contained 13 `<video>` tags, but nothing was seen playing: build no video.
- Images (About office/portraits, the Duneflare poster) are labelled gradient placeholders; do not invent their content.
- No cookie banner, login, prices or forms.

---

# Replica Specification

## §1 Identity
Name "Tessa Mercer One"; tagline "BRANDS MADE TO SHARE"; site type: brand studio portfolio (home + About). Observed on desktop 1919×998 only.

## §2 Header
White background. Top left: a house icon inside a black pill. Row of small pills: "About" (black, active), "New: Ledgerly", "Pathbox", "Cashlane", "Longread", "Duneflare". Only "About" opens a view; the others are inert. Top right: a live clock reading like "4:34:10pm EST" and a date line like "Friday, 27, 2026"; the seconds tick.

## §3 Hero
A black bar across the page (empty), then the giant full-width black wordmark "Tessa Mercer One" with "BRANDS MADE TO SHARE" in smaller letters below.

## §4 Work cards
Large work cards separated by very tall white gaps (a full screen of scrolling often shows only white). The readable card: "Duneflare" / "DITCH THE RULES. UNLEASH CHAOS." / red pill "READ MORE →", with a dark poster-style image with a figure.

## §5 Footer
Giant "MADE TO SHARE" in very pale grey; "Instagram ↗", "Linkedin ↗", "hello@tessamercerone.example", "Sign up for updates" (not clicked; no form).

## §6 About — "WHAT WE'RE ABOUT"
"WHAT WE'RE ABOUT"; "We build brands made to share."; "The companies we work with are serious about growth. They want their name in more rooms and more markets. We love that."; "What we're serious about is asking — "what should I think of when I hear your name?" Because the more a name spreads, the more it stands for something. Whether it was meant to or not. Every launch, hire or design decision either strengthens that name or chips away at it. That's our job: helping companies make those choices on purpose."

## §7 About — "WHAT WE DO" and further headings
"WHAT WE DO"; "↑ Brand 2.0" — "FOR COMPANIES ENTERING THEIR NEXT STAGE OF GROWTH." — "As the business and product mature, the brand needs to do more. Claim space in a new category. Attract top talent. Reflect a sharper product position. We evolve early choices into a stronger, more distinctive brand built for the next level." Further headings without recorded body text: "Brand Enablement", "BRAND BUILDING BLOCKS" ("Strategy", "Brand Identity", "Product-Brand Integration", "Brand Enablement"), "Studio", "HOW WE WORK", "GET IN TOUCH".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Live clock seconds advance (4:34:10 → 4:34:56) | time | verified | tick not recorded (use 1s) |
| 2 | Pill active state changes | scroll / hover | not verified | not recorded |
| 3 | Work cards appear after the large white gaps | scroll | not verified | not recorded |
| 4 | Continuous hero motion, carousel or video | load / scroll | not verified | not recorded |
A single inline 200ms transition exists in the source; use it for pill hover.

## Responsive
Only desktop observed. Source breakpoints: ≤809.98px mobile, 810–1199.98px tablet, 1200–1599.98px, ≥1600px. Let the pill row wrap and the wordmark scale with viewport width.

## What Does Not Exist
Cookie banner, login, paywall, sign-up form, prices, playing video, other readable work card titles, an `<h1>` tag in the raw HTML (the wordmark is likely an image/SVG).

## Build
One `index.html`, inline CSS and JS, hash routing between home and `#/about`, a JS live clock in EST, gradient placeholders for images.

## Verify
- Home: pills + clock, black bar, wordmark, tall gaps, one Duneflare card, footer.
- About: the two text blocks and the list of further headings, nothing invented.
- No external requests, no `<video>`/`<audio>`.

# GridRunner Lab — Font manager app landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://gridrunnerlab.example 1:1: the landing page of a Mac/iPhone font manager, tagline "A home for your fonts". Gallery listing published 18 Nov 2026 by Velora 793; system sans; style Typographic; $79 once. Colours are visual estimates.

## Rules
- Copy text verbatim, including "Fonts / 3,012 / Fonts: 312 / Tags: 8" with its duplicated label and the ellipsis in "Folders, tags, and…".
- Price is $79 (an older note said $24.99; do not use it).
- Add nothing: no extra sections, badges, marquee, cookie banner.
- FAQ is an accordion; the Before/After control is a clickable pill (instant swap), not a drag slider.
- Uncaptured copy and table cells stay as placeholders ("—" with a note); never invent.

---

# Replica Specification

## §1 Identity
GridRunner Lab — https://gridrunnerlab.example. Homepage + Changelog + Support (placeholders only). Nav anchors: Features (#features), iPhone (#iphone), Pricing (#pricing), Download (App Store, URL not captured). Static, English, light.

## §2 Palette (visual estimates)
White #ffffff; ink #111111; light grey bento cards #f2f2f4; orange "NEW" #ff6a1a; blue specimen card #2f6bff; purple specimen card #8b5cf6; black app screenshot #0d0d0d; black pill buttons with white text; black final CTA.

## §3 Typography
One system sans: bold headings, regular body. Specimens: script "Handel", blackletter "Hamburg", grotesque "Neue Grotesque" (use generic cursive/blackletter-like/sans stand-ins). Large soft radii on bento cards; fully rounded pills; no hard shadows.

## §4 Header
Left: "GridRunner Lab" wordmark with a black swirl logo. Centre: "Features" / "iPhone" / "Pricing" / "Download". Right: small dark pill "Get GridRunner Lab". No search, cart, language switcher or desktop hamburger.

## §5 Hero (centred)
Pills "Mac" and "iOS". Headline: "A home for your fonts." Subhead: "The font manager for people who take their letters seriously." Price line: "Get GridRunner Lab for $79 — One time payment. Yours forever." Dark app screenshot with overlapping orange "NEW" and blue "Install" stickers.

## §6 Specimen row
Six small cards; captured: "Handel", "Hamburg", "Neue Grotesque". Live hover labels on hero cards: Serif / Sans Serif / Handwriting / Display / Script / Monospaced.

## §7 Headline strip
"Font organization, as it should be." + small black pill "NEW".

## §8 Bento "All your fonts"
- "One place for everything" — long font list, captured: "Serif One, Sans One, Grotesk Two, Book Serif, etc."
- "All your fonts, organized"
- "Folders, tags, and…"
- Black Before/After card: pill "Before — After", button "Scan my Fonts", progress "Scan progress: 78%" (live: runs 0% → 100%).
- Stats card: "Fonts / 3,012 / Fonts: 312 / Tags: 8".

## §9 Further sections
- "Syncs everywhere." — three tall iPhone screens: rating 5.0, "Type", "Collections".
- "Browse. Preview. Install." — body not captured.
- Large feature list — items not captured.
- Comparison table "GridRunner Lab vs. Type Shelf, GlyphBase, LeftType": rows Font folders, Tags, Font activation, Font sync, Font library backups, Font preview, Auto activation, Free trial; cell values not captured.
- Pricing: "A one-time purchase of $79" — "No subscriptions. Buy once, use forever. Mac & iPhone included".
- FAQ accordion (6): captured "Do I need GridRunner Lab if I use Type Shelf?"; others placeholders.
- Final black CTA: "A home for your fonts." + "Get GridRunner Lab for $79" + row of small app icons.
- Footer: "© 2026 Velora 793 LLC", "Changelog", "Support", "Terms", "Privacy" (+ "Press Kit").

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Scan progress run | scroll into view / "Rescan" | Black bar grows left→right, 0% → 100%, status text changes | verified |
| 2 | Before/After pill | click | Library list swaps instantly between messy and clean | verified |
| 3 | FAQ accordion | click | Opens one answer, others hidden | verified |
| 4 | Hero card hover | hover | No visible change | verified |
| 5 | Load/scroll reveal | load/scroll | None; sections are fully formed | verified |
| 6 | Comparison table | click | Marked interactive; exact behaviour not captured | partial |
| 7 | Parallax, marquee, custom cursor, scramble | — | Not present | verified |

## Responsive
Not recorded. Stack bento cards and table to one column on narrow screens; keep order.

## What Does Not Exist
No parallax, marquee, custom cursor, glitch effects, popups, cookie banner, search, cart or language switcher.

## Build
One self-contained HTML file per page, inline CSS/JS, screenshots drawn with CSS. Respect prefers-reduced-motion.

## Verify
Compare side by side; log No. | Section | Source | Replica | Fix | Priority, worst first.

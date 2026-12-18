# Meridian Studio 45 — Indie App Maker Personal Site (1:1 Replica Prompt)

## Role
Rebuild the Meridian Studio 45 homepage (recorded as https://meridianstudio45.example, visual observation and terminal inspection 29 Nov 2026) as a faithful, self-contained replica. All copy comes from the inspection report; none is invented.

## Goal
One `index.html` reproducing the plain white personal page: theme toggle, wordmark panel with a red circle logo, H1 and intro, then three labelled lists (WRITING, AWARDS & RECOGNITION, CONNECT) and a small footer.

## Rules
- Copy text verbatim; invent nothing.
- Inline CSS and JS only; no video, audio, iframes, external images, fonts, scripts or network requests. Logo and wordmark are CSS / inline SVG placeholders.
- Generic sans-serif body stack and generic monospace stack; the named source fonts are not available.
- No H2/H3 headings: the three list labels are plain text, not headings. One H1.
- No prices, testimonials, email address, street address or phone number as text.
- Respect `prefers-reduced-motion` (source has 5 such rules).

---

# Replica Specification

## §1 Identity
Meridian Studio 45 — indie app maker. Tab title: `Meridian Studio 45`. Plain white background, dark text, blue links.

## §2 Header
Fixed `Toggle theme` button (moon icon) top right. A thin progress bar is fixed at the top (terminal: `position: fixed` ×6 for the theme button, top progress bar and overlays).

## §3 Hero
Large `Meridian Studio 45` wordmark panel beside a large red circle containing a white logo. H1 `Meridian Studio 45` (fades up on load). Intro: `Indie app maker. Tinkering with Glowly, Tallyo and Coinvert. Writing to discover.` — `Glowly`, `Tallyo`, `Coinvert` are links.

## §4 WRITING
Label `WRITING` (plain text). Rows:
- `Designing an App Icon That Feels Like an Album Cover` — `LATEST` — `2 Jun 2026`
- `Mono no aware` — `7 Apr 2026`
- `Designing for the Aliens` — `18 Mar 2026`
- `Designing a Slider for Feeling` — `18 Feb 2026`
- `RSS`

## §5 AWARDS & RECOGNITION
Label `AWARDS & RECOGNITION` (plain text). Rows:
- `App Market Award / Glowly` — `2024`
- `Featured in Platform Keynote / Glowly` — `2020`
- `Platform Design Award / Tallyo` — `2018`
- `Featured in UI Showcase Gallery / Pennix` — `2017`
- `MORE`

## §6 CONNECT
Label `CONNECT` (plain text). Rows: `Email` — `Say Hi`; `Chirp` — `Follow`; `App Market` — `Check`; `Photography` — `See`; `RSS` — `Add`.

## §7 Footer
`↑ Top`; `© Lantern Works Studios`. No email, address or phone as text.

## §8 Sub-pages
`/pricing`, `/about`, `/blog`, `/contact`, `/careers` show the same homepage at their own URL (not different pages, not 404).

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | `cherry-petal-fall-a` falling petals | 18 s (`var(--dur, 18s)`) | linear, infinite | Verified |
| 2 | `fadeUp` on H1 (`.animate-in`) | 0.6 s | ease-out, forwards | Verified |
| 3 | color / border-color transitions | 0.2 s | ease | Verified |
| 4 | opacity transition | 0.45 s | ease-in-out | Verified |
| 5 | transform transition | 1.55 s | cubic-bezier(.22,1,.36,1) | Verified |
| 6 | Theme button + progress bar | position: fixed | — | Verified |
| 7 | Video | none | — | Verified |
| 8 | Loader | none | — | Verified |
| 9 | Other motion | none observed (static page) | — | Verified |
| 10 | `cherry-petal-fall-b` keyframes | no duration declared | — | Not observed |

## Responsive
Breakpoints at max-width 640 px and 600 px: single narrow column, wordmark panel scales down, list rows wrap.

## What Does Not Exist
No H2/H3, no prices, no testimonials, no video, no iframes, no forms, no cookie banner.

## Build
One self-contained `index.html` with a working light/dark theme toggle, scroll progress bar, faint falling petals (off under reduced motion), and the three lists as aligned label/value rows.

## Verify
Copy matches verbatim; exactly one H1; labels are not headings; no external requests; reduced motion stops petals and fade.

# Ridgeline 40 — UI Sound Kit Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a UI sound-asset site as a faithful, self-contained static replica.

## Goal
Recreate the Ridgeline 40 homepage: a full-screen intro gate (blue tagline, huge white outlined "Ridgeline 40", "Please unmute the sound to explore." and a blue square play button) in front of the listing-only content: three sound kits, code examples, the Playground and the research section.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts, audio or requests.
- Copy verbatim. The homepage has no H1. No prices (kits are "Free to use."), no testimonials, no contact details.
- The gate was never passed in observation: keep it in front on load; the replica's play button reveals the listing-only content below, which is clearly built from the page listing, not from screenshots.
- No sound plays. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Ridgeline 40 — https://ridgeline40.example. Title "Ridgeline 40: Crafted UI sound assets for UX developers".
- Type: free UI sound kits for UX designers and developers.
- Palette: blue #32f (#3322ff), white #fff, light grey #f0f0f0, black.
- Type: neutral grotesk sans with a Japanese gothic fallback (generic stacks).

## §2 Intro gate (fixed, full screen)
- Blue tagline "Crafted UI sound assets for UX developers."
- Huge white outlined "Ridgeline 40" in the centre.
- "Please unmute the sound to explore." and a blue square play button; a disabled "Toggle sound" control. Wire button transition .5s cubic-bezier(0.075,0.82,0.165,1).

## §3 Intro copy (listing only, summarised)
- Sound matters more with smart speakers and wireless earphones; Ridgeline 40 is a simple sound kit for UX designers and developers; three kits; use audio files or the "rl40-lib" library.

## §4 Sound kits
- 'SND01 "sine"' (Yasu Tanabe), 'SND02 "piano"' (Aya Tanizawa), 'SND03 "industrial"' (FACTORY SOUND JP). Each: "TRY", "DOWNLOAD", "Free to use.".

## §5 How to use
- H4 "HTML + CSS", "sh", "JavaScript" with short code examples (npm install, JavaScript usage).

## §6 Playground
- Try or download sounds: button tap, disabled button, toggle, tap, swipe, select, open/close, processing, typing, notification, caution, celebration, alarm. H3 "Check me all.". Side arrows bounce (1s ease-in-out infinite).

## §7 Research and footer
- Research by the Kanto Creative Experience Center; "CONTACT" link. Footer "KANTO CREATIVE INC.". No address, phone or email.

## §8 Other pages (documented)
- /pricing, /about, /blog, /contact, /careers: faint outlined "40" and "The requested URL was not found on this server.".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Gate fixed | n/a | n/a | Verified |
| 2 | Header arrow bounce | 1s infinite | ease-in-out | Verified |
| 3 | Playground arrow left | 1s infinite | ease-in-out | Verified |
| 4 | Playground arrow right | 1s infinite | ease-in-out | Verified |
| 5 | Gate wire button | .5s | cubic-bezier(0.075,0.82,0.165,1) | Verified |
| 6 | General transitions | .2s | cubic-bezier(0.215,0.61,0.355,1) | Verified |
| 7 | Hover transitions | .1s | cubic-bezier(0.55,0.055,0.675,0.19) | Verified |

## Responsive
- Desktop observed. Kits stack on narrow screens.

## What Does Not Exist
- No H1, no cookie banner, no modal, no video, no iframe, no prices, no testimonials.

## Build
- Single `index.html`; gate fixed on top; play button hides it.

## Verify
- Gate shows on load; play reveals content; Playground chips react visually; no network requests; reduced motion stops arrow bounces.

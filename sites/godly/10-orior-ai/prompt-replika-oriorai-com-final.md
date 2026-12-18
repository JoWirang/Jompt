# Stackline One — AI Character Content SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer experienced with clean, large-type SaaS landing pages. You rebuild faithfully; you never redesign.

## Goal
Rebuild the Stackline One homepage (stacklineone.example), a generator for consistent photorealistic AI characters, 1:1: one-row header, centred hero with a large cropped portrait, a logo marquee, numbered steps, short video-promo sections, an app download section and the footer.

## Rules
- Copy text verbatim; keep the full stops in headlines.
- White page, black bold tight grotesque type (generic stack), soft rounded pill buttons.
- The hero has no button; the only top CTA is "Start creating" in the header (black, as live).
- Sections whose content was not captured ("See them in motion.", "Any vibe", "Showcase") keep only their titles and neutral image placeholders. Do not add step 03 or extra copy.
- The portrait is a gradient stand-in with the observed composition (black bob, pearl drop earring, gold necklace, cream background).

---

# Replica Specification

## §1 Identity
Stackline One — SaaS landing page for an AI character / UGC content generator. Style: minimal, clean, large type; interaction: transitions. Light theme only, English only.

## §2 Header
Top-left black asterisk/flower logo. Menu: "Community" / "Pricing" / "MCP" / "API" / "Blog". Right: black pill "Start creating".

## §3 Hero (centred)
- Title: "The new era of influencing."
- Subline: "Create a photorealistic character, consistent in every photo and video."
- One large cropped portrait filling the lower hero on cream (~#F2EAD9).

## §4 Logo marquee
Label "Trusted by teams at". Names as text: Codewave, Northpass, Vibely, Fiora, Atomly, Velora, Hydra, Naturo, Meleo, Rideshore, Feedfield, Trabo. Control "Pause logos".

## §5 "One character. Endless content."
- "01 Create with a prompt" — example prompt: "Sitting with legs crossed, hand under chin, near broken bricks."
- "02 Create with a reference scene"

## §6 Video promos
"See them in motion." / "Any vibe" / "Showcase" / "Dance" with "any move, any beat".

## §7 App section and footer
- "Create anywhere. Post everywhere." with a "Download on the App Shelf" button.
- Footer: About, Blog, MCP, API, Privacy, Terms, Guidelines; Chirper link; "Download on the App Shelf"; "© 2026 Stackline One".

## §7B Colour and Type
White #FFFFFF, ink #000000 / #111111, cream #F2EAD9 / #EFE6D2. Bold tight grotesque sans; centred hero.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Logo marquee | continuous | Names scroll horizontally in a loop |
| 2 | Pause logos | click | Toggles the marquee between running and paused |
| 3 | Section transitions | scroll | Headlines and media fade/slide up on entering view |
| 4 | Pill hover | hover | Buttons darken/lighten subtly |

## Responsive
Under 800px the menu collapses behind a button, the hero title scales with viewport width, steps stack.

## What Does Not Exist
No live prices, feeds, maps, audio, 3D, dark toggle, language switcher, loader or cookie banner. No buttons in the hero.

## Build
One self-contained HTML file, inline CSS/JS, gradient image stand-ins, no video, generic fonts; prefers-reduced-motion stops the marquee.

## Verify
Compare header items, hero copy, marquee names and pause control, steps 01–02, section titles, app section and footer against this spec; report differences ordered by severity.

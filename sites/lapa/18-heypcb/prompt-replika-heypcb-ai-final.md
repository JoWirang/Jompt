# MetricFlow Two — SaaS Landing for an AI PCB Designer (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild MetricFlow Two (metricflowtwo.example), a fictional AI PCB design tool, exactly 1:1: layout, copy, numbers, colours, components, motion and behaviour, without adding, changing or "improving" anything.

## Goal
Build a self-contained replica: homepage (`index.html`) plus Pricing and Circuit World views (Circuit World is a shell: header + title + footer). English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim; do not fix typos; do not change numbers or prices ("$20 /mo", "$2,000", "Nov 30, 2026").
- Add nothing: no loader, cookie banner, newsletter, badges, tickers or arrows beyond this spec. Store and Blog are not built.
- The hero carousel auto-advances with dot indicators; do not invent dot-click behaviour. "Claim" is disabled while its textbox is empty.
- Keep the multi-page architecture. Keep the red tilted badge top right of the hero, "GET STARTED FOR FREE" under the prompt card and "Build the future." above the username section.
- Headline bold serif with "real." in italic serif; body regular sans. Never bold the body.
- The hero headline distorts on load and resolves to "Build something real."; never freeze scrambled glyphs.
- The hero figure did not render: use a drawn CSS/SVG figure placeholder.
- The language picker lists six languages, but the page stays English; do not build translations.

---

# Replica Specification

## §1 Identity
MetricFlow Two — metricflowtwo.example — SaaS AI PCB designer with a Store. Description: "AI PCB design tool: describe a board in plain language and MetricFlow Two designs the schematic, layout, and fab files as real BoardCAD files you keep." Categories: Artificial Intelligence, Software, Development Tools, SaaS. Colour: black. Colours (estimates): white #FFFFFF with a very faint light grey dot grid #E5E5E5, black text #111111, grey body #666666, black buttons with white text, white rounded prompt card with a soft shadow, bright red challenge badge #E5484D with white text, black "RECOMMENDED" label, light grey lines #E5E5E5. Type: huge bold serif headline, regular sans body, small all-caps mono-style labels (generic stacks).

## §2 Header
Left: "Dashboard", "Circuit World". Centre: black square logo + "MetricFlow Two". Right: "Store", "Pricing", globe icon + language picker "English" (options: English, 日本語, 简体中文 · Beta, ไทย · Beta, Español · Beta, Русский · Beta). No login, search, cart or hamburger on desktop.

## §3 Hero
Red tilted badge top right: "HARDWARE CHALLENGE $2,000" / "CLOSES NOV 30" (a later capture read "This is a $2,000 value. Free."). Headline: "Build something real." Subcopy: "From idea to hardware. Schematic, board, case and firmware, all in one place." Figure area, caption "FIG. 01 · TWIN-ENGINE JET", six dots with the first filled black. The carousel advances through FIG. 01–04 (desktop arm, handheld console, motor driver, wideband software radio) and the prompt text changes per slide ("An autopilot for a twin-engine jet", "A handheld console for my own games"…). No CTA in the hero other than the prompt card.

## §4 Prompt card and challenge link
White rounded card with shadow. Textbox placeholder "Describe your board". Left "+ Blank board"; right black pill "Start building →". Below inside the card: "Import a project — BoardCAD · Layora · Hawk · QuickEDA" with buttons "Folder" and ".zip or single file". Under the card: "GET STARTED FOR FREE".
Challenge link ("#"): "Join the MetricFlow Two Hardware Challenge: $2,000 in prizes, entries close November 30, 2026 · 11:59 PM PT."

## §5 Pipeline "How one sentence becomes hardware"
Pinned while scrolling: the prompt bar sticks at the top while stages advance: 01 Schematic (parts list, sheet tabs MCU / Baseband / RF, "Export Gerbers"), 02 PCB (layer toggles, "Export PCB files", "Run DRC"), 03 CAD, 04 Firmware (a terminal types shell commands), 05. Clicking "02 PCB" swaps the stage, the progress underline fills to 02 and 01 shows ✓. Circuit World cards arrive as an overlapping stack that fans out on scroll.

## §6 Pricing
"Build your hardware today." — "Pick a plan, switch anytime, cancel whenever." All "Billed monthly":
- Starter: "Build an MVP or a demo." — "$20 /mo" — "$20 of AI work a month, refilled weekly", "Unlimited projects and downloads", "Multiplayer: invite up to 5 people to each board", "Low and High effort", "Enclosures and 3D product design", "Firmware and scripts in the Code tab" — "Get Starter".
- Pro, label "RECOMMENDED": "For a steady stream of boards." — "$60 /mo" — "Everything in Starter, plus: $60 of AI work a month, refilled weekly", "Multiplayer: invite up to 10 people to each board", "Adds Max effort", "Adds a Python sandbox: Inky runs exact calculations". Offer: "A free Ember dev board, shipped to you — Until Nov 30, 2026." — "Get Pro".
- Max: "For teams shipping multiple products." — "$200 /mo" — "Everything in Pro, plus: $200 of AI work a month, refilled weekly", "Multiplayer: invite up to 20 people to each board", "Adds Ultra effort", "More work in one message before it pauses". Offer: "Choose a free Ember, Obelisk, or Cinder dev board, shipped to you — Until Nov 30, 2026." — "Get Max".
- Ultra: "For all-day building, every day." — "$500 /mo" — "Everything in Max, plus: $500 of AI work a month, refilled weekly", "More work in one message before it pauses" — "Get Ultra".
Below: "Need more for your team?" — link "Enterprise".

## §7 "Build the future.", username claim, footer
"Build the future." — "The boards you design here leave the screen. They fly, drive, and launch."
"Your name on MetricFlow Two" — prefix "metricflowtwo.example/" + textbox (hint "Lowercase letters, numbers and hyphens.") + "Claim" (disabled when empty, enabled with input).
Footer: "Site" — Editor, Circuit World, Pricing, Multiplayer, Comment, Blog, Contact. Tagline "Schematic to fab files, in a workspace you keep." "Legal" — Privacy, Terms. No copyright line, address, phone or socials.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Headline distortion | load | Warped, then crisp serif |
| 2 | Hero carousel | auto | FIG. 01–04 advance, prompt text changes |
| 3 | Pinned pipeline | scroll | Prompt bar sticks, stages advance |
| 4 | Firmware terminal | scroll | Types shell commands |
| 5 | Circuit World cards | scroll | Stack fans out |
| 6 | Stage "02 PCB" | click | Stage swaps, underline fills, 01 ✓ |
| 7 | Claim button | input | Disabled when empty |

## Responsive
Desktop only observed. Basic fallback (assumption): pricing cards stack on narrow screens, header collapses to logo + links in two rows.

## What Does Not Exist
No loader, contact form, search, newsletter, popups or cookie banner; no login/register in the header; no copyright, address, phone or socials in the footer; no pagination, filters, video, audio, maps or dark mode; no cart or checkout on the homepage. Not observed: carousel figures 05–06, Circuit World body, Store and Blog content, link destinations (use "#").

## Build
HTML + CSS + JS, self-contained, no external requests. Drawn figure placeholders. Prices and dev-board offers are a 22 Nov 2026 snapshot. Respect prefers-reduced-motion.

## Verify
Check the HTML parses cleanly and key strings are present ("Build something real.", "FIG. 01 · TWIN-ENGINE JET", "$60 /mo", "RECOMMENDED", "HARDWARE CHALLENGE $2,000"). Then compare side by side and report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low).

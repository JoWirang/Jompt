# SyncHarbor 15 — Developer Tools Landing + Docs (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds developer-tools marketing sites: warm off-white panels, heavy condensed uppercase headlines, monospace labels, orange ASCII-art and tree-style footers.

## Goal
Build a 1:1 replica of SyncHarbor 15 (syncharbor15.example), a fictional developer-tools platform for the fictional "Basechain" layer network and its "Strata" chain. One `index.html` with two views: the home page and the Docs page (hash route `#/docs`, opened from "Docs ↗"). Observed on a desktop browser on 28 Nov 2026; CSS measured by terminal. Tab titles were not recorded: use "SyncHarbor 15" and "SyncHarbor 15 Docs".

## Rules
- Copy text verbatim; do not complete truncated text (the Strata Blockchain API card description stays cut).
- Unobserved click effects stay inert (`data-dead`, `href="#"`): "Start building →", "Sign in", "View the Blog →", tool and post cards, footer links, "[ SUBSCRIBE ]", "Get API keys ↗", BENTO/TREE tabs.
- The pale green newsletter pop-up with its bot-check and consent checkbox is NOT built (recorded only).
- No cookie banner, no copyright line, no images in post/tool cards (they were still loading).
- The real "Docs ↗" link was broken (blank page, then "Page not found"); the replica opens the working Docs view instead.
- The hero ASCII-art fills from sparse to dense on load (verified; duration not recorded). Use generic stacks: condensed bold sans for headlines, monospace for labels. Support `prefers-reduced-motion` (render the dense state immediately).

---

# Replica Specification

## §1 Identity
Palette (measured): off-white #f2f0ed / #efeff2 panels, black #000 text, orange #ff4800 accent (Sign in button, ASCII art), greys #cfc9c2 / #8c877d, dark #242629. Radius mostly 4–12px. H1: uppercase, 700, letter-spacing -.04em, line-height .8em, font-size 10vw in the hero. Body 14px sans; logo and labels monospace.

## §2 Header (home)
Logo "//sh15" left. Right: "APIs & Tools", "Build" (hover dropdown: "SyncHarbor 15 Docs", "Guides", no observed transition), "Resources", "Blog", "Docs ↗" (outlined button), "Sign in" (solid orange button).

## §3 Hero
Large rounded warm off-white panel. H1 "BUILD ON BASECHAIN LAYERS." Subtext "Building on Basechain is hard. SyncHarbor 15's developer tools make it easier." Grey button "Start building →". Lower half: dense orange ASCII art (slashes, hashes, asterisks, letter-like marks) rising like a skyline; sparse on first paint, denser on later views.

## §4 Developer tools
Label "DEVELOPER TOOLS FOR BASECHAIN LAYERS". "VIEW:" tabs "BENTO" / "TREE"; "MODE:" "FEATURED". Cards:
- "Eventhook →" — "Build smarter apps with webhook-like triggers that react to onchain events in real time."
- "Strata Blockchain API →" — "The foundation for every Strata app. Get onchain data, interact with smart contracts, and broadcast" (truncated).

## §5 Latest posts & videos
Heading "Latest posts & videos". Two large cards then two small:
1. "August 11, 2026" / "Introducing Free API Access for Every Strata Builder"
2. "February 6, 2026" / "Eventhooks v2 Is Now Generally Available"
3. "June 10, 2025" / "A Breakdown of Strata' Proof of Transfer Smart Contract"
4. "June 10, 2025" / "Building Faster Payment Solutions for Basechain"
Link "View the Blog →".

## §6 Call to action
Large heading "Let's get building." Nothing else recorded.

## §7 Footer
Newsletter: "STAY UP TO DATE WITH PRODUCT UPDATES, LEARNING RESOURCES, AND MORE." / field "YOUR EMAIL" / "[ SUBSCRIBE ]". Column headings "APIs /", "Tools /", "Build /", "Company /", "Resources /", "Social /". Tree links in listed order (column mapping unknown, render as one list): "├── Strata Blockchain API", "├── Token Metadata API", "├── Eventhooks", "├── Documentation", "├── Guides", "├── Careers # we're hiring", "├── About us", "└── Press", "├── Blog", "├── Videos", "└── Newsletter", "├── X", "├── Join Discord", "├── Github", "└── YouTube". Bottom row: "Patent Pledge", "Terms of Service", "Privacy", "Status All systems normal".

## §8 Docs view
Header: "Tools", "APIs", "Resources", "Search ⌘ K", light/dark toggle, "EN", orange "Get API keys ↗". Heading "Welcome to SyncHarbor 15 Docs"; intro "Find all the guides and resources you need to build on Strata." Cards "Strata API Reference" — "Explore API endpoints for interacting with the Strata Blockchain."; "Guides" — "Explore guides for building on Strata." "TOOLS": "Eventhooks BETA" — "Create custom event streams and triggers for real-time blockchain data processing." "APIS": "Strata Blockchain API", "Strata Node RPC API", "Eventhooks API NEW", "Token Metadata API", "Signer Metrics API". "RESOURCES": "Guides", "SyncHarbor 15 Archive". The home footer is reused for navigation back.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero ASCII art fills sparse → dense | load / scroll back to top | Verified | not recorded (no keyframes in CSS) |
| 2 | "Build" dropdown shows "SyncHarbor 15 Docs", "Guides" | hover | Not observed (no transition seen) | not recorded |
| 3 | Hover on "Start building →" / nav items | hover | Not observed (no visible change) | not recorded |
Measured in CSS but not mapped: .2s dominant, .25s on the hero button background, easing mostly linear / ease-in-out.

## Responsive
Desktop only observed. Source breakpoints: max-width 991, 767, 479px. Collapse nav and stack cards below 767px.

## What Does Not Exist
Cookie banner, copyright line, extra CTA copy, hover effects, the newsletter pop-up (not built), login use.

## Build
One `index.html`, inline CSS/JS, hash routing, ASCII art generated by script into a `<pre>`, no external requests.

## Verify
- ASCII art densifies once on load (instant under reduced motion).
- Strata Blockchain API description ends at "broadcast".
- `#/docs` shows the Docs header and lists; no pop-up anywhere.

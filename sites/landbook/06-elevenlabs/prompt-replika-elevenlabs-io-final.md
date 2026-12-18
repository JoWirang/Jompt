# Ledgerly House — AI voice SaaS landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the Ledgerly House homepage (ledgerlyhouse.example), a fictional AI voice platform (Text to Speech, Voice Agents, Dubbing, Music). One self-contained `index.html`, inline CSS and JS. Prices and promos are a 22 Nov 2026 snapshot.

## Rules
- Copy text verbatim, including prices and promo lines.
- White page, black text, orange/red accents, floating bordered pill header, black "Sign up" pill. The hero headline is serif; everything else is sans-serif. Generic stacks only.
- Audio cannot be reproduced: voice orbs and Play buttons are visual only (no `<audio>`), with a small "sample unavailable" state on press.
- Do not invent copy for sections whose text was not recorded; use short neutral placeholders.
- No external assets, no `<video>`. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Ledgerly House. Published palette: #413734, #D9B8E3, #7A4A3F, #FCB971, #E4865D, #D04825, #F7B57E, #F57142, #989ADF, #FFD89A. Large radii on header and buttons; segmented pill tabs.

## §2 Promo bar (above header)
"Get your first month for only $1" + "Subscribe".

## §3 Header (floating pill, sticky)
Logo left. "Products" / "Solutions" / "Resources" / "Customers" / "Enterprise" / "Pricing". Right: "Log in", black pill "Sign up".

## §4 Hero
Serif headline "Bringing technology to life". Voice carousel: five iridescent gradient orbs in a row, the centre one largest with a play button, side orbs fading; "Previous" / "Next". Voice categories: "Characters" / "Narration" / "Conversational" / "Social Media" / "Advertisement". Segmented tabs: "LedgerCreative" / "LedgerAgents" / "LedgerAPI". Sub-tabs: "AI Voice Generator" / "Text to Speech" / "Music" / "Speech to Text" / "Voice Cloning" / "Dubbing".

## §5 Trusted by
Logo row of fictional wordmarks: Northwire, Castlewood, Kepler Net, Stripeline, Telvo, Ciscorp, Epicforge, Voltaic, Revo, Metaline, Zoomly, Rampart, Ibex Systems, Telekon, Klarvo, Harbor Legal, Salesloft One, Adelio.

## §6 LedgerCreative / LedgerAgents
Two platform sections with app-interface mockups (CSS panels).

## §7 Text-to-speech demo
Editable textbox prefilled with a short Eldoria fantasy story, language and voice pickers, "Play" button.

## §8 Black Friday banner
"Up to 55% off annual plans" + "Claim now" with product cover tiles.

## §9 LedgerAPI
Code snippet with "Copy" button; model cards "Ledger Flash 75ms", "Multilingual", "v4".

## §10 Case studies (tabs)
Tabbed case-study panel.

## §11 Research timeline
Horizontal history tab strip from "Aug 2023" to "Sep 2026"; selected item "Ledger v4".

## §12 Safety is built in
Title "Safety is built in"; items "Moderation" / "Accountability" / "Provenance".

## §13 Latest updates
Article cards, Nov 2026.

## §14 Footer
"AI Communication Platform", "Talk to sales" / "Create an AI agent". Columns — Products: AI Voice Generator, Text to Speech, Speech to Text, Voice Cloning, Voice Library, Dubbing, Music, Conversational AI, Voice Agents, LedgerAPI. Resources: Blog, Docs, API Reference, Guides, Help Center, Status. Company: About, Careers, Customers, Enterprise, Contact, Press. "Cookie Settings" link.

## Pricing reference (snapshot)
Free $0/mo 10k credits; Starter $1 first month then $6/mo 30k; Creator (Popular) $11 first month then $22/mo 121k; Pro $99/mo 600k; Scale $299/mo 1.8M 3 seats; Business $990/mo 6M 10 seats; Enterprise custom. Startup Grants: 12 months free, 33M characters.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Voice orb carousel | click | Previous/Next shifts orbs; centre grows |
| 2 | Orb shimmer | auto | Slow iridescent gradient drift |
| 3 | Segmented tabs | click | Pill moves, sub-tabs swap |
| 4 | Timeline strip | click | Selected item highlights |
| 5 | Case tabs | click | Panel swaps |
| 6 | Copy button | click | Shows "Copied" briefly |
| 7 | Section reveal | scroll | Soft fade-up |
Durations not measured.

## Responsive
Desktop observed. Under 900px: header collapses, orbs scale down, grids stack.

## What Does Not Exist
No preloader, no contact/newsletter form on the homepage, no popups or cookie banner (only a "Cookie Settings" link), no cart or checkout, no language switcher, no dark mode, no map, 3D or hero video, no pagination. The logged-in app is not built.

## Build
One `index.html`, sections in order, inline CSS/JS.

## Verify
Check the serif hero, orb carousel, tab labels, promo snapshot text, footer columns and reduced-motion behaviour.

# Metrik 41 — AI Foundation Model Lab Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds austere, research-lab product sites: a fixed left navigation column instead of a top header, a terminal hero, model spec cards, an article list and a giant footer wordmark.

## Goal
Build a 1:1 replica of Metrik 41 (https://metrik41.example, tab title "Metrik 41"), a fictional lab shipping open-weight agentic coding models (Marina XS 2.1 and Marina S 2.1). One `index.html` with hash views: Home (`#/`), Blog (`#/blog`), Careers (`#/careers`) and one shared blue 404 view for `#/pricing`, `#/about` and `#/contact`. English copy verbatim.

## Rules
- Copy text verbatim. Do not add pages, prices, statistics or testimonials. Truncated blurbs are built up to the cut with a visible "[truncated]" note; never complete them.
- All imagery is labelled panels; no `<img>`, no `<video>`. Write real Unicode characters.
- Do not add an `h1` to views that have none (Blog has none). The 404 H1 "page not found" exists in the markup but is not visually legible (three groups of thin white lines on the blue panel): build it as an `h1` rendered as line glyphs, with a note.
- Tokens (measured): background mono-100 (white), primary mono-900 (near-black); model colours Marina XS `#4137ff`, Marina S `#a900f4`, Marina M `#ff0005`; model accents orange `#ff7c00`, yellow `#ffb908`, green `#01d516`. Blue CTA button; large solid blue 404 panel (visual estimates).
- Type: a neutral grotesque sans (regular, medium, bold), a companion serif, a monospace for the terminal, and a pixel bitmap display face for accents. H1 24 / 28 / 32px (desktop 32px), line-height 1.3, letter-spacing -.04em, max-width 20em. Generic stacks only.
- Motion values: caret blink 1s step-start infinite; fade-in 0.15s ease-in-out; menu enter 0.12s ease-out; reveal 0.28s ease-out; slide-in 0.15s ease-out; wipe 1s steps(32); spinner 1s steps(8); thinking shimmer 2.2s linear; default transition 150ms. Breakpoints 640 / 720 / 768 / 1024 / 1440px. Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Metrik 41. URL: https://metrik41.example (no redirect). Language: English.
- Type: landing page of an AI lab — open-weight foundation models and agentic coding.
- Site map: `/pricing`, `/about`, `/contact` → one identical blue 404 (tab "Not found — Metrik 41"); `/blog` loads (no H1, tab "Blog — Metrik 41"); `/careers` loads (H1 "Roles", tab "Careers — Metrik 41").

## §2 Left navigation column (sticky)
No conventional top header and no announcement bar. A left column stays visible at every scroll step: "Metrik 41" at the top, then "Models", "Research", "Government", "Blog", "Careers"; bottom links "Vision", "Docs", "Events", "Press kit", "Newsroom", "Legal"; a "toggle site theme" control with three options (not clicked).

## §3 Home — Hero
- H1: "Build with our open-weight agentic coding models, Marina XS 2.1 and Marina S 2.1 today."
- Blue button "Get the weights on ModelHub"; two toggle buttons "Show m41" (pressed) and "Show Metrik 41 Desktop Assistant".
- Terminal panel (static image, not video) titled "m41 — website": "m41 v1.0.6", "shift+tab Cycle mode", "ctrl+m Select model", "ctrl+t Toggle tool grouping", "ctrl+g Open prompt in editor", "? Show all keyboard shortcuts", "/ Show available slash commands", "• Connected to agent server: Metrik 41 v1.0.6", prompt "Implement a r" (cut mid-typing, with a blinking caret), "Always ask ~/Apps/website", "feature/api-retries (PR #297) metrik41/marina-s-2.1". Two small app icons centred under the terminal (pending on first load, then decoded).

## §4 Home — Models
Heading "We're building open-weight foundation models and the systems that refine and improve them."
- "Marina S 2.1" — "Frontier-class reasoning at mid-size cost." / "Optimized for quality, speed, and efficiency." Stats "118B params", "8B active", "1M context".
- "Marina XS 2.1" — "Our lightest and fastest agentic coding model." / "Small enough to run on-device." Stats "33B params", "3B active", "256K context".
- Link "Discover Marina". No prices.

## §5 Home — We work in the open.
Heading "We work in the open." Sub "A closer look at the research, the engineering, and the ideas behind our models".
- "The Model Factory series" — "A six-part blog series on how we train, evaluate, and iterate on foundation models. From GPU-to-GPU" [truncated].
- "Through the looking glass of benchmark hacking", "2026-05-11" — "Outlining some of the reward hacks we've encountered and what strategies we are exploring to resolve them."
- "Marina XS.2 and M.1: A Deeper Dive", "2026-04-28" — "We've released the first two models in the Marina family, Marina M.1 and Marina XS.2, alongside the" [truncated].
- "Tools of the Trade: C2C Activation Offloading on Granite Bolt", "2026-03-18" — "We demonstrate the potential of Vector Dynamics' LinkBus C2C on Granite-based superchips as a high-performance" [truncated].
- Link "All articles".

## §6 Home — Go further with us.
Heading "Go further with us." Sub "From real-world missions to the path to AGI, and the people building it." Three cards: "Bring frontier AI to your mission." (Government); "Our vision—the fastest path to AGI runs through software." / "Our path to AGI"; "Join the forefront of applied research and engineering." / "Open roles". (One card holds a muted looping clip that fades in over 500ms — build a labelled panel.)

## §7 Footer
Huge "Metrik 41" wordmark; links "Vision", "Docs", "Events", "Press kit", "Newsroom", "Legal"; theme toggle. No address, email, phone or copyright line.

## §8 404 view (/pricing, /about, /contact)
Large solid blue panel; only "← BACK TO HOME" is legible; H1 "page not found" present but rendered as thin white line groups; left nav and footer links remain. No prices, plans, About content or contact details.

## §9 Blog view (no H1)
Three large featured cards with floppy-disk style illustrations: "Introducing Metrik 41 Desktop Assistant, for macOS" ("Metrik 41 Desktop Assistant is a macOS app for running multiple coding agents across projects and repositories."), "Introducing Marina S 2.1", "Introducing Marina XS 2.1". Below, lists "Research", "Announcements", "Product", "Vision".
- Research: "Through the looking glass of benchmark hacking" (2026-05-11), "Marina XS.2 and M.1: A Deeper Dive" (2026-04-28), "Tools of the Trade: C2C Activation Offloading on Granite Bolt" (2026-03-18).
- Announcements: "Introducing Marina S 2.1" (2026-07-21), "Announcing our $500 million fundraise to make progress towards AGI" (2024-10-02).

## §10 Careers view
H1 "Roles" shown as separate large letters R-o-l-e-s in panels. Copy: "Join our mission at Metrik 41 and work alongside some of the world's top talent, at the forefront of applied research and engineering at scale." "The Next Commit. Where ideas become experiments—and experiments become breakthroughs." — "A series of unscripted conversations between Metrik 41 engineers." Pairs: "Fiona & Teo", "Karim & Nina", "Jonas & Ali". Roles under "Engineering", "G&A", "People": "Member of Engineering (Inference Infrastructure)", "Member of Engineering (Infrastructure)", "Finance Manager", "Workplace & People Experience Manager". No locations, salaries or closing dates.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Sticky left nav column | Scroll | Visible at every scroll step | position: sticky | Verified |
| 2 | Hero icons finish loading | Load | Pending on first load, then decoded | not timed | Verified |
| 3 | Hero prompt typing "Implement a r" | Load | Looked mid-typing but did not change between screenshots | caret 1s step-start infinite; typing by script | Not verified |
| 4–6 | Three truncated article blurbs | Load | Copy cut in view | — | Not verified |
| 7 | 404 H1 legibility | Load | Only thin white line groups visible | — | Not verified |
| 8 | Lower Blog / Careers content | Scroll | Only the top views were observed | — | Not verified |
| 9 | Hero terminal media | Load | No video controls; hero is a still; one clip in a "Go further" card fades in 500ms | — | Not verified |
| 10 | Loader / spinner | Load | None shown (an unused loader element exists) | — | Does not exist |
| 11 | Cookie dialog / banner | Load | None | — | Does not exist |
| 12 | Announcement bar | Load | None | — | Does not exist |

## Responsive
Only desktop 1919×998 was observed. Below 768px the left column becomes a top strip.

## What Does Not Exist
Top header, announcement bar, prices anywhere, an H1 on Blog, address/email/phone/copyright, loader, cookie dialog, confirmed hero video.

## Build
One self-contained `index.html`, inline CSS and JS, sticky left column layout, hash routing, monospace terminal panel with blinking caret, generic font stacks, no external requests.

## Verify
- No top header; the left column stays put while scrolling.
- `#/pricing`, `#/about`, `#/contact` show the same blue 404 with "← BACK TO HOME".
- Blog has no `h1`; Careers shows "Roles" as separated letters; no `<video>`, no external requests.

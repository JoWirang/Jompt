# SyncHarbor — Intelligence System Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, atmospheric single-page product sites with rotating dial graphics and scroll-driven card carousels.

## Goal
Build a 1:1 replica of the SyncHarbor site (fictional, https://syncharbor.example): an intelligence-system platform that unifies signals across markets, technology, human performance and research. One `index.html`, two views: the home page and a second view "Platform" (opened from the "PLATFORM" link, with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including capitals: "MENU", "[ PARTNER ]", "©2026 ALL RIGHTS RESERVED.", "THEFIRSTTHELAST".
- Colour and type are described in words only: near-black page, pale grey-white text, thin ring and dial lines, a dark central disc, pale case cards. Headlines: large pale serif on dark; body: sans-serif. Use generic font stacks and invented hex values.
- No cookie modal, no login gate, no forms. No `<video>`, no external resources.
- Imagery (disc, case cards) is drawn with CSS / inline SVG as labelled placeholders.
- Hover on "MENU" and "SUPPORT" has no visible change (not verified). Desktop only was observed; collapse to one column under 1024px.
- The unreadable circular text on the disc rim is not quoted; the disc carries the readable ring of numbers "0 1 2 3 5 13 21 34 55 89".

---

# Replica Specification

## §1 Identity
SyncHarbor, an intelligence-system platform (markets, technology, human performance, research). Language: English. Observed on desktop, full page, plus the second view /platform.

## §2 Header
"MENU", "[ PARTNER ]", logo mark "SYNCHARBOR", "©2026 ALL RIGHTS RESERVED.", "SUPPORT". The logo is a drawn mark, not rotating.

## §3 Hero
A large dark disc centred on screen with a thin rotating ring of text/numbers above it. H1 "Where Intelligence Becomes Living" (the word "Intelligence" italic). Text: "SyncHarbor unifies signals across markets, technology, human performance, and research into a single intelligence system." Button "Join SyncHarbor".

## §4 Our Quest
"Our Quest" — "SyncHarbor exists to bring order to complexity. As information fragments and conditions shift, the ability to see clearly becomes the defining edge. We transform what is scattered into structured understanding revealing patterns, aligning focus, and enabling decisions that move with clarity and intent." Link "Explore More".

## §5 Signal Domains
"Signal Domains" — "SyncHarbor unifies multiple domains — markets, technology, human performance, and research — into a single intelligence layer for continuous awareness and opportunity recognition." / "Each domain contributes distinct inputs that, when combined, create a more complete and adaptive understanding of changing conditions."

## §6 Our Features
"Our Features": "Intelligence System", "Intelligence Engine", "Signal Platform".

## §7 Case Studies
"Case Studies", link "ALL CASES". Pale cards pinned in a carousel that expand on scroll: "Case 01" / "Northwind Ledger"; "Case 05" / "Halcyon Row"; "Case 06" / "Tessel Park". Thumbnails are round placeholders.

## §8 Enter the System
"Enter the System" — "Access follows alignment. Submit your details to initiate connection." Button "Request Access".

## §9 Footer
Number row "0 1 2 3 5 13 21 34 55 89". Navigation: "HOME", "PLATFORM", "ESSENCE", "PORTFOLIO", "CONTACT". Social: "X", "INSTAGRAM", "TELEGRAM", "DISCORD", "YOUTUBE". Legal: "PRIVACY POLICY", "DISCLAIMER", "FAQ", "SyncHarbor WHITEPAPER". Line "TECHNOLOGY DETAILS, LIVING INTELLIGENCE SYSTEM" and a scrolling ticker "THEFIRSTTHELAST".

## §10 Second view: Platform
"Built Across Domains" — "Structured systems for capital, signals, and execution" — label "Platform". A back link returns to the home view.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero text ring and number ring | Continuous rotation | Verified | 30 s linear, infinite |
| 2 | Load | Hero | Fade in | Verified | not measured; use 0.6 s |
| 3 | Scroll | Case carousel | Cards expand (scale 0.915 to 1) as Case 05 and 06 appear | Verified | 0.8 s ease-in-out |
| 4 | Hover | "MENU" / "SUPPORT" | No visible change | Not verified | — |
| 5 | Load | Footer ticker | Horizontal loop | Terminal only | 10 s linear, infinite |

## Responsive
Desktop observed only. Under 1024px stack sections into one column and shrink the disc.

## What Does Not Exist
Cookie modal, login, forms, video, real photography, readable rim text.

## Build
One `index.html`, inline CSS and JS, view switching with a hash or class toggle, IntersectionObserver for the card expansion, `prefers-reduced-motion` disables rotation, ticker and fades.

## Verify
- All copy matches, including "THEFIRSTTHELAST" and the number row.
- Ring rotates in 30 s; cards expand over 0.8 s; Platform view opens and returns.
- No `<video>`, no external requests, no cookie banner.

# Halcyon Co 32 — Mac Notes App Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds product landing pages exactly as observed, copying text verbatim and inventing nothing.

## Goal
Build a 1:1 replica of Halcyon Co 32 (halcyonco32.example), a fictional native Mac app for notes, tasks and drawings on one spatial canvas. One `index.html` with the homepage and a Changelog view (hash route `#/changelog`), plus a fixed promo card at the bottom right.

## Rules
- Copy text verbatim; keep capitals as written (no `text-transform`).
- FAQ shows only the numbers 01–10; question text was not recorded, so do not invent questions or answers.
- "v1.2.0 OCT 14, 2026 … 6 fixes" stays cut off.
- The demo video is a static thumbnail with the label "0:53"; no video element.
- No cookie banner, loader or forms. White page, tall condensed black headlines, monospace body, yellow-orange download button, blue closing panel, dark green promo card with a yellow ticker strip. Generic font stacks only.

---

# Replica Specification

## §1 Identity
Name "Halcyon Co 32"; site type: Mac app landing page (Tech & SaaS); English; observed 29 Nov 2026 at 1919×998. No login or age gate.

## §2 Navigation
Plain row: "Home", "Changelog", "Halcyon Co 32", "Blog", "Download". After scrolling it becomes a floating white pill (0.45s cubic-bezier(.22,1,.36,1)).

## §3 Hero
Mac dock graphic (icons bounce once on load, 2.33s). H1 "Notes, tasks and drawing on one canvas". Subhead "Halcyon Co 32 is a native Mac app that replaces sticky notes and task lists with a single spatial workspace." Button "DOWNLOAD 1.3.2"; link "Watch demo (0:53)" with thumbnail time "0:53". Note "Free · macOS 14+ · No account required".

## §4 Interactive canvas
Card "Daily Tasks"; markdown card "yo! this card supports markdown" / "you can create to dos / unordered lists / or just write your thoughts"; handwritten note "Click & drag to create"; hint "Click and drag to create a card"; button "Clear canvas". Dragging on the canvas creates a new card; "Clear canvas" removes them.

## §5 In their words
Horizontal row of cards cut off at both edges, draggable: "love it!" — LikeBluePine, Feb 11, 2026; "also, amazing app btw" — tomas, Aug 17, 2026; "Perfect for me!" — A Gal by the lake, Nov 18, 2026; "got access to halcyonco32.example and wow the attention to detail" — @r__vale, Feb 13, 2026, "326 likes", "24.6K views"; "Love this app!" — quillory, May 18, 2026; "So well-crafted!" — n0va4, Aug 22, 2026; "It's the first time in a long time that I've immediately fell in love with a concept!" — pellmar, Feb 11, 2026; "Nice app" — Corin881, Jul 8, 2026; "Love the product!" — ash9e, May 25, 2026.

## §6 The visual notes app for Mac
Heading "The visual notes app for Mac"; items "Canvas-based 01", "Marker tool 02", "Productivity Chart 03", "Cards with markdown 04".

## §7 The canvas is your oyster
Heading "The canvas is your oyster"; boards "Trip planning", "Home office setup", "Candle-making boards".

## §8 Feature tiles
"Beautifully designed", "Snap to grid", "Shortcuts you'll use", "No card will get lost", "…and a million other small delights."

## §9 Frequent questions
Heading "Frequent questions"; rows numbered 01 to 10, collapsed.

## §10 Closing panel and footer
Blue panel: "One place to take notes, track tasks, keep up with projects and doodle on calls"; "DOWNLOAD 1.3.2 • FREE • MACOS 14+". Footer: "Halcyon Co 32", "© 2026 MILO VERAN", "NEWS — Changelog / Blog", "FEEDBACK — Contact / Chatroom", "BORING — Privacy / Support".

## §11 Promo card (fixed, bottom right)
Yellow ticker strip "BLACK FRIDAY • CYBER MONDAY • …" scrolling left (26s linear infinite); "-47%"; "Ends Dec 1st"; "Get Halcyon Co 32 Pro for half the price in this single yearly sale."; "REDEEM OFFER ↗"; "$14.99 $7.99 / Lifetime!"; "Price depends on your region". Enters with fade/rise 0.7s after 0.6s delay.

## §12 Changelog view
"Changelog"; "Halcyon Co 32 launched on Nov 26, 2025 and is under active development, with new features and improvements shipping regularly. It has received 9 updates since launch, that's 1 update every ~5 weeks."; "v1.3.2 NOV 12, 2026 Dark mode"; "v1.3.1 NOV 10, 2026 7 new themes"; "v1.3.0 NOV 9, 2026 Introducing Halcyon Co 32 Pro"; "v1.2.0 OCT 14, 2026 … 6 fixes"; "v1.1.0 SEP 9, 2026". Flat header row.

## §8A Motion Table
| # | Element | Animation | Status | Duration |
|---|---|---|---|---|
| 1 | Promo ticker | Continuous left marquee | Verified | 26s linear infinite |
| 2 | Testimonial row | Cut off at edges, drag-driven | Not yet | not recorded |
| 3 | Navigation | Row to floating pill on scroll | Not yet | 0.45s cubic-bezier(.22,1,.36,1) (terminal) |
| 4 | Promo card | Delayed appearance | Not yet | 0.7s, delay 0.6s (terminal) |
| 5 | Dock icons | One bounce on load | Terminal only | 2.33s |
| 6 | FAQ / loader / button hover | — | Not observed | not recorded |

All motion off under `prefers-reduced-motion`.

## Responsive
Desktop only observed. Build: under 768px testimonial cards 300px, columns stack, promo card full width at the bottom.

## What Does Not Exist
Cookie banner, loader, forms, FAQ question text and answers, playable video.

## Build
One self-contained `index.html`; inline CSS/JS; CSS-drawn dock and thumbnail; hash routing; no external requests.

## Verify
- Copy matches §2–§12; FAQ numbers only.
- Ticker loops; nav turns into a pill on scroll; canvas drag creates cards.
- No external URLs or media tags.

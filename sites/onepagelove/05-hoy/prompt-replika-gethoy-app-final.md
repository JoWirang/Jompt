# Ridgeline 382 — Menu-bar file-sharing app landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://ridgeline382.example 1:1: the landing page of a Mac menu-bar app for small teams to drop files to anyone, built on the user's cloud with no sign-up. Gallery listing published 17 Nov 2026 by Dario Kent; system sans; style Minimal, Scroll Effects; white. Colours are visual estimates.

## Rules
- Copy text verbatim; keep prices exactly ("Free $0", "Pro $29", "$39 was, for a limited time").
- Add nothing: no separate "How it works" section, no copyright line, no cookie banner.
- Caption copy in the scroll demo and uncaptured FAQ answers stay as placeholders.
- Avatars and the central photo are stand-ins (coloured initial discs, gradient circle).

---

# Replica Specification

## §1 Identity
Ridgeline 382 — https://ridgeline382.example. Homepage + Changelog (/changelog) + Terms (/terms) + Privacy (/terms#privacy). Nav: "follow on Chirp" (external), "what's new 1.0.1", "Buy Pro" (#pricing). Contact: "Say hello: hello@ridgeline382.example". Dynamic only: live clock in the menu-bar mockup ("14:53" observed) and scroll-driven motion.

## §2 Palette (visual estimates)
White #ffffff; ink #000000; grey body #6b6b6b; avatar yellow #ffd400; cyan #22d3ee; red #ef4444; wordmark dot orange #ff9f0a; black pills with white text; white cards with soft shadows.

## §3 Typography
One system sans. Very large bold headline; small regular grey body; medium white text on black pills. Full circles, pills, softly rounded cards.

## §4 Header + banner
Left: wordmark — black circle with "Ridgeline 382" and a small orange dot. Right: black pill "Download". Banner: "Try Ridgeline 382 1.0 — download the app for macOS 26 or later." with "Download for Mac" and "iPhone and iPad coming soon".

## §5 Hero
Floating field of circular avatars with initials: yellow "SF", cyan "ME", red "LG", yellow "BG", yellow "BI", cyan "EH", plus photo portraits; a large central circular photo (blue sky). Headline: "Drop anything to anyone from your Mac menu bar". Sub-text: "No sign-up. Just your CloudVault." Live headline rotates with "Drop anything to anyone. From your menu bar. No sign-up. Just your CloudVault."

## §6 Scroll-driven menu-bar demo
Floating UI fragments (menu-bar icon, live clock, battery icon, toggle) and captions appear in sequence with scroll position. Caption text not captured.

## §7 "Your people, right in your menu bar"
Small search/face panel. Other body copy not captured.

## §8 "Drop anything to anyone." feature cards
"Your people" — "One place for all the people you drop stuff to"; "Groups"; "Recents"; "Drop zones"; "Files, links, notes, and more"; actions "Drop a file" / "Paste a link" / "Write a note" / "Make a checklist".

## §9 Pricing, FAQ, footer
- Title "Free for 3 people, $29 for everyone else". Free: "Free $0" — "For trying it out" — "Up to 3 channels". Pro: "Pro $29" — "$39 was, for a limited time" — "Unlimited channels". "Works on: Mac, iPhone, iPad".
- FAQ accordion (7). Captured: "How does it work?" → "Ridgeline 382 is built completely around the platform's cloud kit… Create a channel and it lives in your CloudVault, so you're the host…"; "Will it fill up my CloudVault?"; "Does it work with ChatHub, TextApp, Android or Windows?". Others placeholders.
- Footer: "Built by Dario" (also Monolith), "What's new", "Terms", "Privacy", "Follow @ridgeline382 on Chirp", "Say hello: hello@ridgeline382.example", "macOS 26+ · iOS & iPadOS 26+".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | No preloader | load | Usable on first paint | verified |
| 2 | Hero headline rotation | auto | Alternates between headline variants | verified |
| 3 | Avatar field drifts up and fades | scroll | Faces float upward and fade; central photo shrinks | verified |
| 4 | Menu-bar demo | scroll | Fragments and captions change with scroll | verified |
| 5 | Live clock | time | Shows current time | verified |
| 6 | "Download for Mac" hover | hover | Label becomes "It's free" | verified |
| 7 | FAQ accordion | click | "+" turns "×", answer opens | verified |
| 8 | Marquee, autoplay video, counters, custom cursor | — | Not present | verified |

## Responsive
Not recorded; keep a single centred column that stacks.

## What Does Not Exist
No search, cart, language switcher, desktop hamburger, copyright line, cookie banner, video or embeds.

## Build
One self-contained HTML file per page, inline CSS/JS. Respect prefers-reduced-motion (show final states statically).

## Verify
Compare side by side; log No. | Section | Source | Replica | Fix | Priority, worst first.

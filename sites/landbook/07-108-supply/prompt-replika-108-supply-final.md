# Stillwater Goods 40 — Template store e-commerce (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the Stillwater Goods 40 homepage (stillwatergoods40.example), a fictional dark-themed shop selling website and motion templates. One self-contained `index.html`, inline CSS and JS. Prices and the sale banner are a 22 Nov 2026 snapshot.

## Rules
- Copy text and prices verbatim; struck-through original prices stay struck through.
- Dark page (#0A0707), off-white text, brown/tan tones, one lime-yellow accent on "Get All Access". Big radii, rounded-full pills. Generic sans-serif and monospace stacks only (the footer names fictional fonts).
- The hero photo (laptop on a wooden desk, red mug) is rebuilt with CSS shapes and gradients.
- Pricing is a section on the homepage, not a separate page.
- No `<video>`, no external assets. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Stillwater Goods 40, templates for website builders and motion tools. Published palette: #0A0707, #FEFDFD, #342F2F, #4B281D, #26110E, #595350, #704839, #976F5F, #311408, #BC9482. Accent lime ~#D7F74A (estimate).

## §2 Floating nav (fixed)
Black rounded-full bar. Logo "Stillwater Goods 40". Web / Motion / Mockups / Visuals / Tools / Freebies. "Sign in". Lime button "Get All Access $399 $199.50" ("$399" struck through).

## §3 Hero
Full-bleed image inside a large-radius frame with page margins. Switcher buttons: "Show Bailey Hart" / "Show Mockup Gem" / "Show People Work" / "Show Grainwash" swap the showcased template. H1 animates letter by letter.

## §4 News rail
"Sweep Carousel" — motion template — Nov 19 2026; "A New Chapter" — Nov 13; "Radio Stillwater Goods 40 Vol. 1" — Nov 11.

## §5 Black intro
"Stillwater Goods 40 makes templates and tools for designers…" revealed word by word from grey to white on scroll, above category pill buttons.

## §6 Most loved
Title "Most loved". Tabs Web / Motion / Mockups; Previous / Next. Cards with platform tag, price, View / Buy: "Bailey Hart" $49 → $24.50; "Human Home" Free; "Helios Solar" $49 → $24.50; "People Work" $49 → $24.50.

## §7 Mockup Gem
Title "Mockup Gem". "Your design in a real photo".

## §8 It's all about the details…
Four cards, each with its own Pause button: "Built as a system" / "Made for the next person" / "Calm over clever" / "Who makes it".

## §9 Testimonials
"Kind words. 3,700+ templates in good hands." Badges "12 Featured on Siteflow" and "25 Featured on Pagefolio".

## §10 Pricing (on page)
"One payment. Own it all." All Access, one-time $399 → $199.50: every template, Mockup Gem Pro, everything released later. Payment badges shown as generic card/wallet icons.

## §11 Footer
Email subscribe, link columns, Notes, FAQ. "© 2026 Made in Poland". Social handle "@stillwatergoods40". "Fonts used: Stillgrot, Stillmono". Playful button "Your device Linux · 1919x998 — Show me the grid" (rendered live from the viewer's device) toggles a grid overlay.

## §12 Sale banner (fixed bottom pill)
"Black Friday · Everything 50% off Until Dec 1" with a × close button.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | H1 letter reveal | load | Letters animate in, end readable |
| 2 | Hero switcher | click | Showcased template cross-fades |
| 3 | Intro word reveal | scroll | Grey to white word by word |
| 4 | Most loved carousel | click | Tabs filter, Previous/Next slide |
| 5 | Detail cards | auto | Loop until its Pause is pressed |
| 6 | Grid overlay | click | Column grid toggles over the page |
| 7 | Sale banner close | click | Banner dismisses |
Durations not measured.

## Responsive
Desktop observed (1919×998). Under 900px the nav collapses, carousels show one card, sections stack.

## What Does Not Exist
No separate pricing page, no loader, no video, audio, map, 3D or embeds, no language switcher, no light mode, no popups or cookie banner, no nav search, no comments, chat or back-to-top button. Sign in / downloads are not built.

## Build
One `index.html`, sections in order, inline CSS/JS.

## Verify
Check verbatim prices, struck-through values, tab labels, the word reveal, the grid toggle and that the banner closes.

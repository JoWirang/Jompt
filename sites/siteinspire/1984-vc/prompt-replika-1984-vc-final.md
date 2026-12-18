# Henrik Solberg Co — Venture Capital Firm Site (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the homepage and one sector page of an AI-focused venture capital firm.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) reproducing the homepage and the "Vertical AI" view below, with verbatim copy.

## Rules
1. Copy text verbatim; leave cut-off text cut off.
2. Colours in words only in the spec; generic font families only (sans-serif, serif, monospace).
3. Durations are "not recorded"; no row in §8A is verified, so reveals are instant.
4. No cookie banner, pop-up, loader, audio or video. Photos become labelled placeholders.
5. Weather values in the footer are static: SF 59°F, NY 39°F.

---

# Replica Specification

## §1 Identity
- Name: Henrik Solberg Co — https://henriksolbergco.example
- Type: investment / venture capital firm site (portfolio + writing).
- Pages: homepage and a second page, Vertical AI. Other links (About, Team, Founders Handbook, Cap Table Worksheet, Apply, AI Infra, AI Health) were not followed.

## §2 Colour and Type
- Pale off-white page, black text, black footer.
- Focus cards: one bright yellow-green, one dark purple, one white.
- Vertical AI page: dark background, small bright yellow-green monospace line.
- Large plain sans headline; smaller sans body and nav; card titles in small capitals.

## §3 Header
- Logo stacked "H S" / "C O" at left.
- Nav: "Portfolio ∨" "About" "Team" "Founders Handbook" "Cap Table Worksheet" "Apply".
- Hover "Portfolio": menu "Vertical AI" "AI Infra" "AI Health" drops over the headline; label becomes "Portfolio ∧".

## §4 Hero and Focus Cards
- Headline: "No Buzzwords. No Hype. We invest in founders solving real problems with AI"
- Three cards: "Vertical AI" "AI Infra" "AI Health".
- Hover "Vertical AI": "We believe AI is turning every sector of the economy into an opportunity (and it won't be captured by the LLMs)" and "→".
- Hover "AI Infra": "We believe software developers aren't going anywhere, and we invest in products developers (and their agents) love." and "→".

## §5 Articles
Each with title, excerpt (when observed) and "Read more →":
1. "How to Nail Your Series A" / "Deck" — "As every vertical gets crowded, it's never been harder to raise a Series A. Cutting through the noise requires telling a compelling story in your pitch deck. Below, I lay out some slide-by-slide advice on what investors look for in a deck"
2. "The Great AI Capital Misallocation" — "There has never been more capital chasing so few names"
3. "What We Learned Backing Ravel from Pre-seed to Acquisition" — photo with "RAVEL" on a T-shirt.
4. "PathPilot Raises $75M Series E at $1.4B Valuation" — "Our portfolio company PathPilot continues its open-source product analytics dominance with a massive new round."
5. "How to Sell Your Startup" — "Build something people want--and network with your prospective buyers well before you need to sell"
6. "Should I raise via Safe or a Priced Round?" — "Spoiler: Either is fine. What's more important for a founder is having the right investors around the table, and not selling too much of the company upfront." Photo T-shirt: "ARCLIGHT" "THINK DIFFERENTLY AGAIN".
7. "Long AI Short AGI" — "The model providers want you to believe they will capture all the value from AI. Our founders beg to differ."

## §6 Testimonial
- "Henrik Solberg Co has the superpower of being my first ChatApp if everything is going well or badly."
- "Jonah Hartley" "CEO of PathPilot", pager "1 2 3 4 5".

## §7 Footer (black)
- "Portfolio": Vertical AI, AI Infra, AI Health
- "Company": About, Team, General Enquiries
- "For Founders": Founders Handbook, Cap Table Worksheet, Apply, Track your app, Resources for Portfolio
- "For Limited Partners": Fund Panel
- "© Henrik Solberg Co"
- "12 Harbor Row, Bay City, CA ☀️ 59°F" and "8 Lantern Lane, Port City, NY ☁️ 39°F"

## §8 Vertical AI Page
- Header: "Vertical AI ∨" replaces "Portfolio ∨"; other nav unchanged.
- Headline: "Every sector of the economy is now a vertical AI opportunity."
- Line: "Find the industries hidden in the grid. (0 of 12 found)"
- Large grid of dark squares with a horizontal scrollbar. Industry labels were not observed: do not invent them; clicking a square may advance the counter.

## §8A Motion Table
| No. | Element | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Portfolio menu appears over headline | Hover, header | Not yet verified | not recorded |
| 2 | Vertical AI card body text + arrow appear | Hover, card | Not yet verified | not recorded |
| 3 | AI Infra card body text appears | Hover, card | Not yet verified | not recorded |
| 4 | Vertical AI page blank, grid after reload | Click, nav | Not yet verified | not recorded |

Verified: 0 of 4. Terminal-only reference: card description opacity 0.2s, card flex 0.4s.

## Responsive
Only desktop observed (reference breakpoint 1440px). Stack cards and footer columns on narrow screens.

## What Does Not Exist
- No cookie banner, no form, no login.
- Grid industry names and link destinations were not observed.
- The blank dark state before reload is not built; the grid view is shown directly.

## Build
Single `index.html`; homepage and Vertical AI as two views; hover reveals on cards; static footer weather; prefers-reduced-motion respected.

## Verify
All copy verbatim; no external requests; Portfolio menu opens on hover; Vertical AI view shows the grid and counter.

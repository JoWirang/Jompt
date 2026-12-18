# Threadline Plus — Venture Capital Firm Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites 1:1: an editorial venture-capital site with a full-screen illustrated hero (tall towers and mountains above pink clouds under a deep blue sky), a white body, an elegant large serif for headings and a small clean uppercase sans for navigation and labels.

## Goal
Build a 1:1 replica of the Threadline Plus site (threadlineplus.example), a fictional venture capital firm. One `index.html` with two views: the homepage and the essay "Debuting Threadline Plus" (hash route `#/essay`, opened from that row in ESSAYS). English copy verbatim. Page title "Threadline Plus". Build only from the specification below; do not add, change or "improve" anything.

## Rules
- Copy text verbatim: no paraphrasing, no shortening, no case changes, no punctuation changes. Do not fix original typos.
- Do not change numbers, prices or dates ("$10M", "August 7, 2025", "I"–"VI").
- Add nothing that is not in the specification: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges, eyebrow labels, marquee/ticker, arrow icons or decoration.
- "Stealth" appears 4× as a portfolio name, each with a different description — keep all four exactly as listed; do not merge or distinguish them.
- Truncated text stays truncated: the start of the testimonial quote, the TJ Marlow sentence and the essay quote are copied up to the cut and not completed.
- The hero fade on load is a loader, not an animation: load normally with no hero fade-in. Testimonial carousel arrows were never clicked: build the first quote static with its arrows; do not build slides between quotes.
- No motion was verified (0 of 6 rows in §8A). Do not build hover fills, scroll fades, cloud drift or carousel slides. Measured terminal values (Notes under §8A) are documentation only and must not be used as animation durations.
- Colours and type are described in words: deep blue sky fading to turquoise at the horizon, pink clouds, pale blue-grey navigation, white body, bright blue buttons, pale blue card hover fill (unverified). Measured tokens exist (primary blue #2448bf, #0082f3, #f6f5ff) and may be used as the palette. Fonts: generic serif for headings, generic sans for navigation and body.
- Imagery (hero and footer landscape, team photos) is drawn with CSS gradients / inline SVG; no real images.
- Navigation items and "Read More." links are non-functional (click behaviour not observed). Only the essay row "Debuting Threadline Plus" routes to the essay view.

---

# Replica Specification

## §1 Identity
- Site name: Threadline Plus. Type: venture capital firm. Address: threadlineplus.example.
- Observed 29 Nov 2026 on desktop: homepage loaded twice, full scroll, second page opened, hover twice, final reload once.
- Multi-page: homepage + essay page "Debuting Threadline Plus" (internal, built as a view).
- Layout: header with the Threadline Plus mark and uppercase navigation; full-screen hero illustration; sections in order intro → PORTFOLIO grid → Prior Investments → testimonial carousel → team → Philosophies of Threadline Plus (I–VI) → ESSAYS → PROJECTS → footer above the hero illustration. Radius, max width and side padding were not recorded visually (terminal: `.container.medium` 75rem, `.container.small` 55rem).

## §2 Header
- Verbatim: "Threadline Plus" / "ABOUT" / "PORTFOLIO" / "TEAM" / "PHILOSOPHY" / "ESSAYS" / "PROJECTS".
- Pale blue-grey bar; navigation is small uppercase sans with wide letter spacing.

## §3 Hero
- Full-screen illustration: tall towers and mountains above pink clouds, deep blue sky fading to turquoise at the horizon.
- Verbatim: "To miracles shaping humanity." / "Parables create the future."

## §4 Intro
- Verbatim: "Since the beginning of time, humanity has progressed based on stories. Stories become history. They become myths and legends. They inspire and begin movements."
- Verbatim: "Threadline Plus is a venture capital firm that partners with technology founders building generational companies: parables-in-the-making."

## §5 PORTFOLIO grid
- Heading verbatim: "PORTFOLIO" / "Parables in the making".
- Cards verbatim (name / description):
  - "Mindvault" / "AI digital minds"
  - "Peekaboo Lens" / "The learning camera for kids, starting with languages"
  - "Shopsight" / "Visual commerce search"
  - "Clashcast" / "Livestream battles"
  - "Voxbridge" / "Speech-to-speech AI language translation"
  - "Stealth" / "AI friends to network for you"
  - "Bulwark Security" / "Security for GenAI attacks"
  - "Mythweave" / "Interactive GenAI fantasy worlds"
  - "Adloom" / "Ad exchange for gen AI"
  - "Stealth" / "AI creation for everyone"
  - "Stealth" / "Fanfiction games with AI characters"
  - "Forgeline AI" / "Autonomous AI agents for software development"
  - "Roboharbor" / "Train robots that work"
  - "Canvasly" / "AI creative suite for images and videos"
  - "Bidcast" / "Live shopping marketplace"
  - "tapmate" / "AI assistant for your mac"
  - "Chatterbird AI" / "AI language tutor"
  - "Stealth" / "Consumer biotech"

## §6 Prior Investments
- Heading verbatim: "Prior Investments".
- Cards verbatim:
  - "Bidcast" / "Current Stage: Growth" / "Partnered: Series A" / "Live shopping marketplace"
  - "Hearthswap" / "Current Stage: Growth" / "Partnered: Seed" / "Home exchange network"
  - "Quickthread" / "Current Stage: Growth" / "Partnered: Pre-seed" / "Digital fast fashion"
  - "Spatialis" / "Partnered: Seed" / "Spatial learning platform"
  - "Metricore (NASDAQ: MCOR)" / "Product analytics and event tracking platform"
  - "Creatorkit" / "Business suite for creators"
  - "Talentloop" / "Current Stage: Growth" / "AI-first recruiting platform"
  - "Labframe" / "Current Stage: Growth" / "Cloud-based platform for biotech R&D."

## §7 Testimonial carousel
- Quote verbatim (start cut off in the screenshot — keep the visible fragment): "…pushing us to be our best. She's got your back, but won't let you slack. She hears you out, cares for your project, but she also knows how to give you that kick when you need it. It's not everyday you find an investor who rolls up their sleeves and really digs in with you on everything from product strategy to analytics to team composition. With Wren, you're getting more than just money - you're getting a true partner in your corner."
- Attribution verbatim: "NOVA ARKHIP, TELLURA".
- Two arrows (previous / next), never clicked: static.

## §8 Team
- "Wren Halvorsen" / "Founder & General Partner" / "Wren is the founder and GP of Threadline Plus, complemented by relationships across the old and new guard of Harbor Valley, as well as industry insiders in power centers around the world. Prior to Threadline Plus, she invested in legendary consumer technology companies at Northgate Partners, including Bidcast, Hearthswap and Quickthread. She's had a front row seat to the founder journey, supporting her husband in building Metricore (NASDAQ: MCOR) from 0 to IPO." / "WREN ON X.COM"
- "TJ Marlow" / "Investor & Research" / "TJ is both a personal and professional connoisseur of global consumer culture, passionate about cutting-edge behavioral shifts. A former founder of an anime e-commerce company and most recently a strategist behind" [truncated] / "fastest-growing consumer platforms. Earlier, she was a Calder & Finch consultant and began her career in investment banking, covering growth-stage technology companies, at Helvane Bank." / "TJ ON X.COM" / "LINKEDIN"
- The TJ Marlow text is cut mid-sentence in the screenshot: keep both fragments, do not complete them.

## §9 Philosophies of Threadline Plus
- Heading verbatim: "Philosophies of Threadline Plus".
- Items verbatim (numeral / principle / story / link):
  - "I" / "Not here to play games; here to win championships." / "Ada Merrow and the Harbor Memorial." / "Read More."
  - "II" / "Head in the sky vision, feet on the ground execution. Befriend discomfort; move with intent and velocity." / "The Origins of Port Severin." / "Read More."
  - "III" / "Insist on your distinctiveness. This is how you'll make a positive dent in the universe." / "David and Goliath." / "Read More."
  - "IV" / "Certainty lacks opportunity. Embrace constraints and uncertainty." / "Fun fact, did you know..." / "Read More."
  - "V" / "Beauty is core to enduring businesses. Beauty = craft x creativity x coherence x conscientiousness." / "Elias Varn on beauty." / "Read More."
  - "VI" / "Keep the main thing the main thing." / "Odysseus and the Sirens." / "Read More."

## §10 ESSAYS and PROJECTS
- Heading verbatim: "ESSAYS". Rows (title / date):
  - "Debuting Threadline Plus" / "August 7, 2025" (opens the essay view)
  - "Trusted Recommenders" / "January 9, 2025"
  - "Miracles from "The Struggle"" / "August 18, 2024"
  - "Life's work" / "August 18, 2024"
  - "The "Small Problem" with Harbor Valley" / "July 5, 2024"
- Heading verbatim: "PROJECTS". Project: "Forge" / "Hackathon for your life's work" — "Coming Soon".

## §11 Footer
- Verbatim: "Say hello if you've made it this far" / "WREN ON X.COM" / "WREN ON LINKEDIN".
- The footer repeats the hero landscape (towers and mountains above pink clouds) with the Threadline Plus mark at the very bottom.

## §12 Essay view — "Debuting Threadline Plus"
- Verbatim: "ESSAYS" / "Debuting Threadline Plus" / "ORIGINALLY POSTED ON X" / "Today I'm debuting Threadline Plus." / "Successful companies make the impossible, inevitable. Their stories live long enough to become parables that inspire generations." / "We write up to $10M checks to founders progressing humanity. You create the category, and we go all in to help you lead it." / "Threadline Plus has led five rounds, and is actively investing in pre-seed, seed, and series A's with a focus on Consumer and Prosumer AI. We love co-leading and leading. We are also happy to be creative in partnering with founders we believe in." / "Ideas precede invention, and ideologies govern Harbor Valley. Here's what I believe:" / ""We are in extraordinary times."" [truncated] — further down: "We live in a new world." / "We do outstanding work when we pursue our life's work."
- The essay is cut mid-way in the screenshot: keep the fragments, do not complete them.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / reload | Hero illustration and headline | Fade-in (blank white, then hero) — a loader | unverified | not recorded |
| 2 | Hover | Navigation ABOUT / PORTFOLIO | Colour change to white, no motion | unverified | not recorded |
| 3 | Hover | Portfolio, philosophy and essay cards | Pale blue fill appears | unverified | not recorded |
| 4 | Scroll | Portfolio / philosophy / essay rows | Suspected fade-in | unverified | not recorded |
| 5 | Load / time | Hero clouds and towers | Suspected slow drift | unverified | not recorded |
| 6 | Click (not tested) | Testimonial carousel arrows | Suspected slide between quotes | unverified | not recorded |

Documented: 0 verified motions. Not observed: 6.

### Notes — measured terminal values (documentation only, never used to fill §8A)
- Stack: a no-code site builder with its interaction engine, a JS animation library (scroll-trigger and split-text plugins) and a smooth-scroll library.
- Fonts in the source CSS: a display serif for headlines (stand-in name "Eidolon Serif") and a geometric sans (stand-in name "Gridline Sans"), Arial/Helvetica fallback.
- Colour tokens: `--primary` #2448bf, #0082f3, #f6f5ff; alpha variants #2448bf80 / #2448bfb3 / #2448bf26.
- `.nav-link`: color .5s and opacity .3s `cubic-bezier(.19,1,.22,1)`, hover opacity .7 → 1. Card overlays (portfolio, philosophy, essay): scale in 500 ms / out 300 ms, outExpo. Carousel: lines out 0.6 s / in 0.8 s, source 0.3 s, stagger 0.1, blur 10px, autoplay every 9 s. Stagger text: words blur(1rem) → 0 and opacity 0 → 1, stagger 0.02, power4.out. Hero layers: scroll-linked parallax (y −20%), not time-based drift. Only CSS keyframe: `spin` .8s (loader).
- Breakpoints 991 / 767 / 479 px. Radius 50%, .25rem, .5rem, 3px. Headings 2.5–3rem; body 1–1.125rem; nav 0.75rem, letter-spacing .1em, uppercase.

## Responsive
- Only desktop was observed; tablet and mobile: not verified. Stack grids to fewer columns under the measured breakpoints (991 / 767 px) without inventing new content.

## What Does Not Exist
- No cookie banner or modal; no video on the visited pages.
- No slides between testimonial quotes (other quotes not observed).
- No completion of truncated text (testimonial start, TJ Marlow sentence, essay quote).
- Other essays ("Trusted Recommenders", "Miracles from "The Struggle"", "Life's work", "The "Small Problem" with Harbor Valley") are title + date only; their content was not observed.
- No hero fade-in, no hover fills, no scroll reveals, no drift.

## Build
- One `index.html`, inline CSS and JS only, generic font stacks, CSS/SVG landscape for hero and footer, hash route `#/essay` for the essay view (back to `#/` via the mark).
- `prefers-reduced-motion` respected (nothing animates anyway). No external requests.

## Verify
- All copy matches §2–§12 verbatim, including the four "Stealth" cards and the truncated fragments.
- Clicking "Debuting Threadline Plus" shows the essay view; the mark returns home.
- No loader, no cookie banner, no motion, no `<video>`, no external URLs.

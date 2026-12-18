# Mintline One — Micro-investing homepage + pricing view (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured investing-app homepage, plus its pricing page as a second view, as a static web replica.

## Goal
Rebuild the Mintline One homepage (auto-rotating three-slide hero, green ticker, "Why Mintline One", potential calculator, customer stories, "Grow your oak!", disclosures, floating "Get started" box) and the "Plans & Pricing" view.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Phone shots, chart and customer photos are CSS shapes; no `<img>`, `<video>` or `<audio>`.
- Display headings use a condensed system stack; body uses a humanist system sans. Source typefaces are not reproduced.
- The pricing page is a second view inside the same file ("Plans & Pricing" opens it, a back link returns).
- The hero autoplay interval is a declared stand-in of 5 seconds; it stops under `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Site: Mintline One (fictional stand-in), https://mintlineone.example
- Type: investing / savings app (invest spare change, IRA, money manager). Language: English. No cookie banner.
- Palette: green #74c947, dark green #38860e, ink #191919, slate #363f41, muted #6f6f6f, pale #f5f5f5, line #cccfcf, light green #bceaa3, lilac #cdc1ff.

## §2 Navigation
- Green acorn-shaped logo mark + "Mintline One".
- "For You ∨" / "For Your Family ∨" / "Plans & Pricing" / "Our Pledge" / "Learn" / "Support" / "Log in" / green pill "Get started". Dropdowns are built closed.

## §3 Hero carousel (3 slides, dots, prev/next arrows)
- Slide 1: "Mintline One helps you save and invest" / "Start investing your spare change today." / phone "$491,395" / "INVESTED" / "4.8 ★★★★★" / "based on 1.1M+ AppMarket ratings".
- Slide 2: "Mintline One MONEY MANAGER" / "Your money on autopilot" / "The smarter way to automatically split every paycheck across investing, saving, and spending — starting with $1."
- Slide 3: "Mintline One LATER" / "We’ll put our money into your future" / "Get up to a 3% IRA match on new contributions — for your first year with Mintline One Gold."

## §4 Ticker
- Full-width green band: "HELPING EVERYDAY PEOPLE GROW THEIR OAK!®", clipped at the right edge; static.

## §5 Why Mintline One
- "A BETTER WAY TO INVEST" / "Why Mintline One" / "Money tools for every stage of life".

## §6 Calculator
- "SHOW YOUR POTENTIAL" / "Your money, your future"; pale panel with range sliders and a rising bar chart. Projection figures were unreadable and are not shown.

## §7 Customer stories and close
- Customer section as placeholder tiles (no quotes recorded).
- "Grow your oak!"
- Footer: "Investing involves risk, including the loss of principal." / "© 2026 Mintline One Grow Incorporated | Accessibility" / "Over 16 million all-time customers and over $33 billion invested since inception as of 8/26/2026."
- Fixed dark box bottom-right: "Mintline One" / "Invest Spare Change®" / "Get started".

## §8 Second view — Plans & Pricing
- "Mintline One SUBSCRIPTIONS" / "Simple, transparent plans."
- "Whether you’re new to investing or planning ahead for your family’s future, we bundle our products, tools, and education into subscription plans – each curated to meet you at whichever stage of life you’re in. No hidden costs or transaction fees – just one, transparent monthly payment to start growing your oak."
- "Not sure which subscription is right for you? Let us help you decide!" / "I want Mintline One to help me..." / "(select all that apply)"
- Toggle chips: "invest easily" / "invest for my retirement" / "invest for my family". Plan cards were below the fold and are not built.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel | Load | auto-rotates; interval not recorded, stand-in 5s; .3s ease fade | V |
| 2 | Green ticker | Scroll | scrolling observed; duration not recorded; built static | V |
| 3 | Nav "For You" dropdown | Hover | not recorded; built closed | B |
| 4 | "Get started" button | Hover | no visible change; transition all 300ms | B |
| 5 | Sections | Scroll | white gaps / sticky panels; motion not observed | B |
| 6 | Calculator sliders | Drag | not observed animating | B |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Breakpoints 767 / 1024 / 1200px. At 767px and below headings shrink (hero 40px) and side padding drops to 16px. Only desktop was verified.

## What Does Not Exist
- No open dropdown items, no calculator numbers, no testimonial text, no plan prices, no cookie banner.

## Build
- Single index.html; inline CSS and JS; carousel with dots and arrows; view switch for pricing.

## Verify
- Carousel rotates every 5s (not under reduced motion); "Plans & Pricing" opens the second view and back returns; no external requests.

# VergeCloud 42 — SaaS Footwear Design Platform Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds dark, product-led SaaS sites exactly 1:1, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of VergeCloud 42 (vergecloud42.example), the fictional VergeCloud 42 SPECTRE footwear design platform — "The most complete footwear design software." — a sketch-native platform with an agentic design apprentice, sold on credit-based subscriptions. Homepage plus /product, /pricing, /updates, /about, /waitlist and the plain 404 page. Observed on desktop (1919×998) on 26 November 2026.

## Rules
- Copy text verbatim; do not paraphrase, fix typos or change numbers, prices or dates.
- Add nothing that is not in this specification: no extra section, button, popup, cookie banner, newsletter, marquee or decoration. Do not change the interaction model.
- Photos become labelled CSS blocks. No `<video>` element anywhere.
- Currency: the pricing page literally reads "Prices in USD, plus applicable tax." In the build write "Prices plus applicable tax." — the standalone word "USD" must not appear in the build.
- Fonts: a grotesque sans (regular/medium), a monospace for labels, a light display grotesque. Generic stacks only.
- Colours: black page #000 / #030404, white text, orange #ff4615 (logotype, "H" logo, Request Access pill and band), greys #c5c6c6 / #e9eaea / #454545, panels ≈#1a1a1a.

---

# Replica Specification

## §1 Identity
- VergeCloud 42 INC., headquartered in Portland, OR. Invite-only; "Available now on desktop and tablet."
- No `<h1>` in the desktop homepage DOM; the hero heading is an H2. (A mobile-only H1 "The most complete footwear design software." exists in the raw HTML, 32–41.6px, weight 600.)

## §2 Header
- Orange "H" logo ("VergeCloud 42 home") left. Nav: "Product", "Updates", "About", "Log in", orange pill "Request Access".
- Announcement bar (seen on /about, /updates, /waitlist only): "INTERPLAY™" / "Private beta now open for designers." / "We're inviting a limited group of designers to join our private beta and shape what comes next." / link "fill out form". No close control.

## §3 Hero
- Full-width panel: large orange logotype "VergeCloud 42 SPECTRE" above a white halftone-dot shoe on black; the dot field moves.
- H2 "The most complete footwear design software."
- "Taking you from idea to technical 3D with a built-in agentic design apprentice that learns from your direction, automates complex geometry, and helps bring your ideas to life."
- Link "Request Access".

## §4 Community statement
- "We believe the best creative tools are built with small communities of pioneers and early innovators shaping what comes next."

## §5 Product feature carousel (6 items, arrows "‹" "›" and 6 dots)
1. "Library" — "Your inspiration, research, and body of work all in one place. Where boards, references, and past projects live."
2. "Studio Canvas" — "Everything you need to explore, refine, and dress your concept in two dimensions."
3. "3D Studio" — "Sculpt, carve, stamp, and texture in high-fidelity 3D. Upload your last or use our library, then fit your 3D. Separate components, finalize cut sections, prep for hand-off."
4. "Compose" — "Composer memorializes a project — boards, sketches, redlines, and 3D — into a single shareable presentation, public or private, on your terms."
5. "Production" — "Your model leaves SPECTRE as a production-ready 360 output — every angle resolved, every component accounted for, ready to spin for a client or hand straight to a factory."
6. "Gallery" — "Before the first sketch. Inspiration, research, and exploration. Get invites to private galleries or wander the public ones."

## §6 Activate
- "Activate VergeCloud 42 SPECTRE and take your design practice anywhere."
- "VergeCloud 42 SPECTRE is a sketch-native design platform with an AI apprentice that helps turn ideas into manufacturable form."
- "Built to keep designers in flow, SPECTRE removes the friction between inspiration, iteration, and making. Sketch, refine, and move seamlessly between 2D and editable 3D with your AI apprentice working alongside you."
- "Available now on desktop and tablet." Link "Learn More". A dotted sphere rotates/morphs beside it.

## §7 Creator spotlight
- "Designed in SPECTRE" / "Owen Marsh" — "Los Angeles creative director and Pixelden Studio founder Owen Marsh brings a technical edge to the classic loafer through etched leather, a chrome-split sole, and a one-click buckle closure." Link "Explore This Project".
- Tabs: "Owen Marsh" (selected), "Hana Seo-Lim", "Everett Rowe", "Ingvar" (other tabs not recorded).

## §8 Founding Designer Program and Just flow
- "APPLICATIONS OPEN" / "Become a Design Fellow. You Design It. We Print It."
- "The Founding Designer program is for pioneering creatives setting a new standard for design. Design a shoe end to end in VergeCloud 42 SPECTRE, document your process and share it with your audience. In return you get six months of SPECTRE free, your own gallery on vergecloud42.example, a printed pair of your design, and a direct line to our studio team." Link "Apply to be a Design Fellow".
- "Just flow." / "Justflow." — "Production is full of handoffs that break a designer's flow and no tool has ever carried an idea all the way to production. VergeCloud 42 lives in that gap. We encode manufacturing knowledge into the software, so you stay in flow while we handle the precision: geometry fitted to your last, validated, print-ready. Idea to 3D production in hours, not months." Link "Get Started".

## §9 Footer
- Large centre links "About", "Updates", "Product"; orange band "Request Access"; bottom bar "©2026 VergeCloud 42 INC. ALL RIGHTS RESERVED." / "PORTLAND, OR" / "PRIVACY POLICY" / "TERMS & CONDITIONS". No email or phone.

## §10 /pricing
- Title "VergeCloud 42 SPECTRE — Pricing". Heading "Pricing". "Every plan includes the whole platform — from SPECTRE to galleries, your studio canvas and full collaboration suite. Plans differ only by the credits you use each month."
- Toggle "MONTHLY" / "ANNUAL", label "SAVE 15% YEARLY".
- "Start" — "Get into flow — try the whole canvas, free." — "$0 / forever", "No card required.", "100 credits / mo", "Community support".
- "Creator" — "MOST POPULAR" — "For creators and emerging designers beginning to build their practice." Monthly "$20 / mo"; annual "$17 / mo", "$204 billed yearly"; "200 credits / mo", "Everything in Start, plus", "Priority support".
- "Scale" — "For established designers, studios, and scale-ups." — "Everything in Creator, plus" / "600–8,000 credits / mo — you set the ceiling" / "Best per-credit pricing as you scale up". Credits "600", "1,200", "4,000", "8,000". Monthly: "$49 / mo" (≈ $0.082 / cr), "$98 / mo" (≈ $0.082 / cr), "$297 / mo" (≈ $0.074 / cr), "$496 / mo" (≈ $0.062 / cr). Annual 600: "$41.65 / mo", "$499.80 billed yearly", "≈ $0.069 / cr"; other annual Scale prices not recorded.
- "Need more than 8,000 credits a month?" / "Studios and brands with heavier volume get a plan shaped to them — talk to us directly." / "TALK TO US →". "No lock-in — cancel anytime"; "Access at any volume".
- Note: "Prices plus applicable tax. Your local currency and taxes are applied at checkout. Credits reset monthly and don't roll over."
- Closed accordions "Compare Studios." and "FAQs" (contents not recorded).

## §11 /updates
- Title "Updates — VergeCloud 42". "LATEST": "3D Refine: Exploring lasts, midsoles, and tech packs". Tabs "All" (selected), "Release Notes", "News", "Events".
- Items: "12 02 2026 EVENT DIGITAL Working from a Brief: designing a season in SPECTRE chat"; "11 10 2026 EVENT DIGITAL 3D Refine: Exploring lasts, midsoles, and tech packs"; "11 09 2026 NEWS AWARD VergeCloud 42 SPECTRE named a Expo Innovation Awards® 2027 Honoree" ("nearly 4,000 entries across 37 product categories"); "11 06 2026 RELEASE NOTE What's new in VergeCloud 42"; "10 29 2026 EVENT DIGITAL Sketch to Silhouette". Pagination "1"–"6".

## §12 /about
- "VergeCloud 42 Studio" — "VergeCloud 42 builds software that understands matter — materials, manufacturing, and the realities between idea and object…"; "Team"; "VergeCloud 42 Lab".
- "News" press logos: "TechLedger", "The Market Journal", "Bridgeport News", "PrintLayer", "Mode Business", "Apparel Daily". Items: "Meet VergeCloud 42: A Human-Centered AI for Design." ("June 10, 2025", "A note from our co-founders."); "The Story of VergeCloud 42" ("From our first 3D-printed shoe to the AI we are building today.").
- "Headquarters" — "VergeCloud 42 is headquartered in Portland, Oregon at 100 Example Ave. Portland, OR 00000."
- "Make with VergeCloud 42" — hello@vergecloud42.example (partnerships/production, press, general). Links "Careers", "Contact Us".

## §13 /product, /waitlist, 404
- /product: "Design for the future."; "VergeCloud 42 SPECTRE What design should be with AI"; "SPECTRE is expanding beyond footwear." ("SPECTRE Footwear", "SPECTRE Creator"); "Studios" slider "1 of 6" — "SPECTRE is your personal apprentice"; closed accordions "Your IP, Your Data.", "Compare Studios.", "Pricing.", "FAQs".
- /waitlist: "Join the Waitlist — VergeCloud 42"; embedded form "Request Access": first name*, last name*, email* ("name@example.com"), "How would you describe yourself?*" (Student / Creative / Independent Designer / Enterprise Designer), company*, role, "What's your favorite shoe ever?", "Link to something you are proud of:", feedback Yes/No, "Submit answers".
- /blog, /contact, /careers: plain white page "404" / "This page could not be found." with no site chrome.

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero halftone-dot field shifts | not recorded (canvas) | not recorded | verified |
| 2 | Dotted sphere rotates/morphs | not recorded | not recorded | verified |
| 3 | /about 3D shoe colour panels change | not recorded | not recorded | verified |
| 4 | Feature carousel slides | not recorded (JS) | not recorded | verified |
| 5 | Creator spotlight tabs | not recorded | not recorded | not verified |
| 6 | MONTHLY/ANNUAL toggle | 150ms (color, background) | not recorded | verified |
| 7 | Scale credit selector | instant | — | verified |
| 8 | Waitlist form loading line | ≈15s (observed) | not recorded | verified |
| 9 | "Activate" blurb fade | .5s | not recorded | verified |
| 10 | Updates tab content fade | .3s | ease | verified |
| 11 | Hover on buttons/links | 300ms | ease | not verified |
| 12 | Marquee, counters, loader, video autoplay | none observed | — | does not exist |

## Responsive
Only desktop observed. Stylesheet breakpoints max-width 768 / 860 / 900 / 991 / 1100px. Below 768px the nav collapses and grids stack; mobile otherwise not verified.

## What Does Not Exist
No loader, no `<video>`, no cookie banner or modal, no contact form, no newsletter, no shoe purchase prices, no phone number, no desktop `<h1>`, no marquee, no counters.

## Build
One self-contained `index.html` (inline CSS and JS, no external requests); sub-pages may be in-page views. Halftone shoe and sphere as CSS/SVG dot patterns. Respect prefers-reduced-motion (stop the dot field, sphere and fades).

## Verify
Section order matches §2–§9; every price matches §10; "USD" never appears; no network request; no `<video>`.
